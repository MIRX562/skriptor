import { APIError } from "better-auth/api";
import type { JobType } from "bullmq";
import { eq, or } from "drizzle-orm";

import { db } from "@/db";
import { transcriptions, verification } from "@/db/schema";

import { transcriptionQueue } from "./queue";
import { redis } from "./redis";
import { deleteAudio } from "./storage";

const queueStates: JobType[] = [
  "active",
  "completed",
  "delayed",
  "failed",
  "paused",
  "prioritized",
  "waiting",
  "waiting-children",
];

const deletionRetryMessage =
  "Account deletion could not finish. Please try again; cleanup is safe to retry.";

export async function deleteUserData(userId: string, email: string) {
  let userTranscriptions: { id: string; audioUrl: string }[];
  try {
    userTranscriptions = await db
      .select({
        id: transcriptions.id,
        audioUrl: transcriptions.audioUrl,
      })
      .from(transcriptions)
      .where(eq(transcriptions.userId, userId));
  } catch (error) {
    console.error("Failed to load account transcription records", error);
    throw new APIError("INTERNAL_SERVER_ERROR", {
      message: deletionRetryMessage,
    });
  }

  const transcriptionIds = new Set(userTranscriptions.map(({ id }) => id));

  if (transcriptionIds.size > 0) {
    try {
      const jobs = await transcriptionQueue.getJobs(queueStates, 0, -1);
      const userJobs = jobs.filter((job) =>
        transcriptionIds.has(job.data.transcriptionId),
      );

      for (const job of userJobs) {
        if ((await job.getState()) === "active") {
          throw new APIError("BAD_REQUEST", {
            message:
              "A transcription is still processing. Wait for it to finish, then try deleting your account again.",
          });
        }
      }

      for (const job of userJobs) {
        await job.remove();
      }
    } catch (error) {
      if (error instanceof APIError) throw error;
      console.error("Failed to remove account transcription jobs", error);
      throw new APIError("INTERNAL_SERVER_ERROR", {
        message: deletionRetryMessage,
      });
    }

    try {
      const progressKeys = userTranscriptions.map(
        ({ id }) => `transcription:progress:${id}:last`,
      );
      for (let index = 0; index < progressKeys.length; index += 500) {
        await redis.del(...progressKeys.slice(index, index + 500));
      }
    } catch (error) {
      console.error("Failed to remove account transcription progress", error);
      throw new APIError("INTERNAL_SERVER_ERROR", {
        message: deletionRetryMessage,
      });
    }
  }

  let audioDeletionFailures = 0;
  for (let index = 0; index < userTranscriptions.length; index += 10) {
    const batch = userTranscriptions.slice(index, index + 10);
    const results = await Promise.allSettled(
      batch.map(({ audioUrl }) => deleteAudio(audioUrl)),
    );
    audioDeletionFailures += results.filter(
      (result) => result.status === "rejected",
    ).length;
  }

  if (audioDeletionFailures > 0) {
    console.error("Failed to remove account audio objects", {
      userId,
      failedCount: audioDeletionFailures,
    });
    throw new APIError("INTERNAL_SERVER_ERROR", {
      message: deletionRetryMessage,
    });
  }

  try {
    const userVerificationWhere = or(
      eq(verification.value, userId),
      eq(verification.identifier, email),
    );
    const userVerifications = await db
      .select({ identifier: verification.identifier })
      .from(verification)
      .where(userVerificationWhere);

    for (let index = 0; index < userVerifications.length; index += 500) {
      const keys = userVerifications
        .slice(index, index + 500)
        .map(({ identifier }) => `verification:${identifier}`);
      if (keys.length > 0) await redis.del(...keys);
    }
    await db.delete(verification).where(userVerificationWhere);
  } catch (error) {
    console.error("Failed to remove account verification data", error);
    throw new APIError("INTERNAL_SERVER_ERROR", {
      message: deletionRetryMessage,
    });
  }
}
