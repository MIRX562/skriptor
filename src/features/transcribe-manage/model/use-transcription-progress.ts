import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

export interface ProgressEvent {
  id: string;
  status: "pending" | "processing" | "completed" | "error";
  progress: number;
  message: string;
}

export function useTranscriptionProgress(
  transcriptionId: string,
  initialStatus: string
) {
  const [progressState, setProgressState] = useState<ProgressEvent | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (initialStatus === "completed" || initialStatus === "failed") {
      setProgressState(null);
      return;
    }

    const eventSource = new EventSource(
      `/api/transcription/${transcriptionId}/sse`
    );
    let refetchTimeout: ReturnType<typeof setTimeout> | undefined;

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as ProgressEvent;
        if (data.id !== transcriptionId) return;
        setProgressState(data);

        // If the worker has finished processing, close SSE and refetch data
        if (data.status === "completed" || data.status === "error") {
          eventSource.close();
          // Wait a moment for backend to settle (e.g. database updates)
          refetchTimeout = setTimeout(() => {
            queryClient.invalidateQueries({ queryKey: ["transcriptions"] });
            queryClient.invalidateQueries({
              queryKey: ["transcription", transcriptionId],
            });
          }, 1000);
        }
      } catch (err) {
        console.error("Error parsing SSE data:", err);
      }
    };

    eventSource.onerror = (err) => {
      console.error("SSE connection error:", err);
      // EventSource reconnects automatically; keep it open for server restarts.
    };

    return () => {
      eventSource.close();
      if (refetchTimeout) clearTimeout(refetchTimeout);
    };
  }, [transcriptionId, initialStatus, queryClient]);

  return progressState;
}
