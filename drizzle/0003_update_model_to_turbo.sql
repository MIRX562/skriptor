ALTER TYPE "public"."transcription_mode" RENAME VALUE 'medium' TO 'turbo';--> statement-breakpoint
ALTER TABLE "transcriptions" ALTER COLUMN "model" SET DEFAULT 'turbo';
