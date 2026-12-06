ALTER TABLE "transcriptions" ALTER COLUMN "model" DROP DEFAULT;--> statement-breakpoint
CREATE TYPE "public"."transcription_mode_new" AS ENUM('fast', 'balanced', 'accurate');--> statement-breakpoint
ALTER TABLE "transcriptions" RENAME COLUMN "model" TO "mode";--> statement-breakpoint
ALTER TABLE "transcriptions"
  ALTER COLUMN "mode" TYPE "public"."transcription_mode_new"
  USING (
    CASE "mode"::text
      WHEN 'small' THEN 'fast'
      WHEN 'medium' THEN 'balanced'
      WHEN 'turbo' THEN 'balanced'
      WHEN 'large' THEN 'accurate'
      ELSE "mode"::text
    END
  )::"public"."transcription_mode_new";--> statement-breakpoint
DROP TYPE "public"."transcription_mode";--> statement-breakpoint
ALTER TYPE "public"."transcription_mode_new" RENAME TO "transcription_mode";--> statement-breakpoint
ALTER TABLE "transcriptions" ALTER COLUMN "mode" SET DEFAULT 'balanced';