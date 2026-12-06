import { initiateJob } from "@/features/transcibe-upload/server/initiate-job";
import { NextRequest, NextResponse } from "next/server";
import {
  transcriptionUploadOptionsSchema,
  transcriptionUploadSchema,
} from "@/features/transcibe-upload/schema/transcription-upload-schema";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const storageKey = formData.get("storageKey");
    const title = formData.get("title");
    const language = formData.get("language");
    const mode = formData.get("mode");
    const isSpeakerDiarized = formData.get("isSpeakerDiarized");
    const numberOfSpeaker = formData.get("numberOfSpeaker");

    // If it's a direct file upload (proxying), validate using schema
    if (file && typeof file === "object" && "arrayBuffer" in file) {
      const parsed = transcriptionUploadSchema.safeParse({
        file,
        title,
        language,
        mode,
        isSpeakerDiarized: isSpeakerDiarized === "true",
        numberOfSpeaker: Number(numberOfSpeaker),
      });

      if (!parsed.success) {
        return NextResponse.json(
          { success: false, error: parsed.error.flatten() },
          { status: 400 },
        );
      }

      await initiateJob({
        ...parsed.data,
        file,
      });
    } else if (storageKey) {
      // Fallback for storageKey (presigned upload)
      const parsed = transcriptionUploadOptionsSchema.safeParse({
        title,
        language,
        mode,
        isSpeakerDiarized: isSpeakerDiarized === "true",
        numberOfSpeaker: Number(numberOfSpeaker),
      });

      if (!parsed.success || typeof storageKey !== "string" || !storageKey) {
        return NextResponse.json(
          {
            success: false,
            error: parsed.success
              ? "A storage key is required."
              : parsed.error.flatten(),
          },
          { status: 400 },
        );
      }

      const fileSize = formData.get("fileSize");
      const fileType = formData.get("fileType");
      await initiateJob({
        ...parsed.data,
        storageKey,
        fileSize: Number(fileSize) || 0,
        fileType: (fileType as string) || "audio/mpeg",
      });
    } else {
      return NextResponse.json(
        { success: false, error: "No file or storage key provided." },
        { status: 400 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("API error:", error);

    if (error instanceof Error && error.message === "Not authenticated") {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 },
      );
    }

    return NextResponse.json(
      { success: false, error: "Internal server error." },
      { status: 500 },
    );
  }
}
