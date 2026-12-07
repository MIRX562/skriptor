import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { transcriptions, segments } from "@/db/schema";
import { and, eq, inArray, sql } from "drizzle-orm";
import { randomUUID } from "node:crypto";
import { z } from "zod";

const speakerSchema = z.object({
  index: z.number().int().nonnegative(),
  label: z.string().min(1).max(100),
});

const segmentUpdateSchema = z
  .object({
    id: z.string().uuid().optional(),
    text: z.string().refine((text) => text.trim().length > 0, {
      message: "Segment text cannot be empty.",
    }),
    startTime: z.number().int().nonnegative(),
    endTime: z.number().int().nonnegative(),
    speakerIndex: z.number().int().nonnegative().nullable(),
  })
  .superRefine((segment, context) => {
    if (segment.endTime <= segment.startTime) {
      context.addIssue({
        code: "custom",
        path: ["endTime"],
        message: "Segment end time must be after its start time.",
      });
    }
  });

const segmentsUpdateSchema = z.object({
  segments: z.array(segmentUpdateSchema).superRefine((updates, context) => {
    const ids = updates.flatMap((segment) => segment.id ? [segment.id] : []);
    if (new Set(ids).size !== ids.length) {
      context.addIssue({
        code: "custom",
        message: "A segment may only appear once.",
      });
    }
  }),
  // Optionally update speaker labels (full replacement)
  speakers: z.array(speakerSchema).optional(),
});

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await params;

    // Verify ownership
    const record = await db.query.transcriptions.findFirst({
      where: and(
        eq(transcriptions.id, id),
        eq(transcriptions.userId, session.user.id)
      ),
    });

    if (!record) {
      return NextResponse.json(
        { success: false, error: "Transcription not found" },
        { status: 404 }
      );
    }

    const body = await request.json();
    const parsed = segmentsUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          error: parsed.error.issues.map((issue) => issue.message).join(" "),
        },
        { status: 400 }
      );
    }

    const updates = parsed.data.segments;
    const speakersUpdate = parsed.data.speakers;

    const savedSegments = await db.transaction(async (tx) => {
      const existing = await tx
        .select({ id: segments.id })
        .from(segments)
        .where(eq(segments.transcriptionId, id))
        .for("update");
      const existingIds = new Set(existing.map((segment) => segment.id));
      const updateIds = new Set(
        updates.flatMap((segment) => segment.id ? [segment.id] : [])
      );

      if ([...updateIds].some((segmentId) => !existingIds.has(segmentId))) {
        return null;
      }

      const removedIds = [...existingIds].filter(
        (segmentId) => !updateIds.has(segmentId)
      );
      if (removedIds.length > 0) {
        await tx
          .delete(segments)
          .where(
            and(
              eq(segments.transcriptionId, id),
              inArray(segments.id, removedIds)
            )
          );
      }

      const now = new Date();
      const orderedUpdates = updates.map((update, position) => ({
        id: update.id ?? randomUUID(),
        transcriptionId: id,
        text: update.text,
        startTime: update.startTime,
        endTime: update.endTime,
        speakerIndex: update.speakerIndex,
        position,
        createdAt: now,
        updatedAt: now,
      }));

      if (orderedUpdates.length > 0) {
        await tx
          .insert(segments)
          .values(orderedUpdates)
          .onConflictDoUpdate({
            target: segments.id,
            set: {
              transcriptionId: sql`excluded.transcription_id`,
              text: sql`excluded.text`,
              startTime: sql`excluded.start_time`,
              endTime: sql`excluded.end_time`,
              speakerIndex: sql`excluded.speaker_index`,
              position: sql`excluded.position`,
              updatedAt: now,
            },
          });
      }

      if (speakersUpdate !== undefined) {
        await tx
          .update(transcriptions)
          .set({ speakers: speakersUpdate })
          .where(eq(transcriptions.id, id));
      }

      return orderedUpdates.map((segment) => ({
        id: segment.id,
        text: segment.text,
        startTime: segment.startTime,
        endTime: segment.endTime,
        speakerIndex: segment.speakerIndex,
      }));
    });

    if (!savedSegments) {
      return NextResponse.json(
        { success: false, error: "One or more segments are invalid." },
        { status: 400 }
      );
    }

    return NextResponse.json({ success: true, data: savedSegments });
  } catch (error) {
    console.error("Error updating segments:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
