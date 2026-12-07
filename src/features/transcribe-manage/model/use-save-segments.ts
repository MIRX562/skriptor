import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Speaker } from "./use-transcription";

export interface SegmentUpdate {
  id?: string;
  text: string;
  startTime: number;
  endTime: number;
  speakerIndex: number | null;
}

export interface SaveSegmentsPayload {
  segments: SegmentUpdate[];
  speakers?: Speaker[];
}

export interface SavedSegment extends SegmentUpdate {
  id: string;
}

async function saveSegments(
  id: string,
  payload: SaveSegmentsPayload
): Promise<SavedSegment[]> {
  const res = await fetch(`/api/transcription/${id}/segments`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? "Failed to save segments");
  }
  const body = await res.json();
  return body.data as SavedSegment[];
}

export function useSaveSegments(transcriptionId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: SaveSegmentsPayload) =>
      saveSegments(transcriptionId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["transcription", transcriptionId],
      });
    },
  });
}
