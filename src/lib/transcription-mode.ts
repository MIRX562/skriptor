import { z } from "zod";

export const transcriptionModes = ["fast", "balanced", "accurate"] as const;

export const transcriptionModeSchema = z.enum(transcriptionModes);

export type TranscriptionMode = (typeof transcriptionModes)[number];
