import { z } from "zod";
import { transcriptionModeSchema } from "@/lib/transcription-mode";

export const transcriptionUploadOptionsSchema = z.object({
  title: z.string(),
  language: z.string(),
  mode: transcriptionModeSchema,
  isSpeakerDiarized: z.boolean(),
  numberOfSpeaker: z.number().min(1).max(10),
});

export const transcriptionUploadSchema = transcriptionUploadOptionsSchema
  .extend({
    file: z.instanceof(File).refine((file) => file.size < 50 * 1024 * 1024, {
      message: "File size must be less than 50MB",
    }),
  })
  .refine(
    (data) =>
      !data.isSpeakerDiarized ||
      (data.isSpeakerDiarized && data.numberOfSpeaker !== undefined),
    {
      message: "Speaker count is required when speaker is true",
      path: ["numberOfSpeaker"],
    }
  );
