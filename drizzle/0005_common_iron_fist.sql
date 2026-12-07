ALTER TABLE "segments" ADD COLUMN "position" integer DEFAULT 0 NOT NULL;
--> statement-breakpoint
WITH "ordered_segments" AS (
  SELECT
    "id",
    ROW_NUMBER() OVER (
      PARTITION BY "transcription_id"
      ORDER BY "start_time", "created_at", "id"
    ) - 1 AS "position"
  FROM "segments"
)
UPDATE "segments"
SET "position" = "ordered_segments"."position"
FROM "ordered_segments"
WHERE "segments"."id" = "ordered_segments"."id";