import { auth } from "@/lib/auth";
import { db } from "@/db";
import { transcriptions } from "@/db/schema";
import { redis } from "@/lib/redis";
import { NextRequest } from "next/server";
import { and, eq } from "drizzle-orm";

const sseHeaders = {
  "Content-Type": "text/event-stream",
  "Cache-Control": "no-cache, no-transform",
  Connection: "keep-alive",
  "X-Accel-Buffering": "no",
};

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id: transcriptionId } = await params;

  if (!transcriptionId || typeof transcriptionId !== "string") {
    return new Response("Invalid transcription ID", { status: 400 });
  }

  const session = await auth.api.getSession({ headers: request.headers });
  if (!session?.user?.id) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const transcription = await db.query.transcriptions.findFirst({
    columns: { status: true },
    where: and(
      eq(transcriptions.id, transcriptionId),
      eq(transcriptions.userId, session.user.id),
    ),
  });
  if (!transcription) {
    return Response.json({ error: "Transcription not found" }, { status: 404 });
  }

  if (transcription.status === "completed" || transcription.status === "failed") {
    const data = {
      id: transcriptionId,
      status: transcription.status === "failed" ? "error" : "completed",
      progress: transcription.status === "failed" ? 0 : 100,
      message:
        transcription.status === "failed"
          ? "Transcription failed"
          : "Processing complete",
    };
    return new Response(`data: ${JSON.stringify(data)}\n\n`, {
      headers: sseHeaders,
    });
  }

  const encoder = new TextEncoder();
  let cancelStream: (closeController?: boolean) => void = () => {};
  const customReadable = new ReadableStream({
    async start(controller) {
      let isClosed = false;
      let isInitializing = true;
      const pendingMessages: string[] = [];
      const channel = `transcription:progress:${transcriptionId}`;
      const subscriber = redis.duplicate();
      let keepAlive: ReturnType<typeof setInterval> | undefined;

      const cleanup = (closeController = true) => {
        if (isClosed) return;
        isClosed = true;
        if (keepAlive) clearInterval(keepAlive);
        if (closeController) controller.close();
        void subscriber
          .unsubscribe(channel)
          .then(() => subscriber.quit())
          .catch((error) =>
            console.error("Error closing SSE Redis subscriber:", error),
          );
      };
      cancelStream = cleanup;

      const sendMessage = (message: string) => {
        if (isClosed || request.signal.aborted) return;
        try {
          controller.enqueue(encoder.encode(`data: ${message}\n\n`));
          const data = JSON.parse(message);
          if (data.status === "completed" || data.status === "error") {
            cleanup();
          }
        } catch (error) {
          console.error("Error processing SSE message:", error);
        }
      };

      const handleMessage = (_channel: string, message: string) => {
        if (isClosed || request.signal.aborted) return;
        if (isInitializing) {
          pendingMessages.push(message);
          return;
        }
        sendMessage(message);
      };

      request.signal.addEventListener("abort", () => cleanup(), { once: true });
      subscriber.on("message", handleMessage);
      subscriber.on("error", (error) => {
        console.error("SSE Redis subscriber error:", error);
        cleanup();
      });

      try {
        await subscriber.subscribe(channel);
        const initialStatus = await redis.get(
          `transcription:progress:${transcriptionId}:last`
        );

        if (isClosed || request.signal.aborted) return;
        if (initialStatus) sendMessage(initialStatus);

        isInitializing = false;
        for (const message of pendingMessages) {
          sendMessage(message);
          if (isClosed) return;
        }

        keepAlive = setInterval(() => {
          if (!isClosed && !request.signal.aborted) {
            controller.enqueue(encoder.encode(": keepalive\n\n"));
          }
        }, 15_000);
      } catch (error) {
        console.error("Error setting up transcription SSE:", error);
        cleanup();
      }
    },
    cancel() {
      cancelStream(false);
    },
  });

  return new Response(customReadable, {
    headers: sseHeaders,
  });
}
