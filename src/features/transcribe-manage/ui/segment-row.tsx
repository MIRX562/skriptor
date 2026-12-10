"use client";

import { memo } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { DirectionProvider } from "@/components/ui/direction";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { cn, formatTimeMMSS } from "@/lib/utils";
import { isRtlLanguage } from "@/features/transcibe-upload/const/supported-languages";
import type { Speaker } from "../model/use-transcription";
import type { TranscriptionSegment } from "../store/transcription-view-store";
import { useTranscriptionStore } from "../store/transcription-view-store";
import { SearchHighlighter } from "./search-highlighter";

interface SegmentRowProps {
  segment: TranscriptionSegment;
  index: number;
  speakers: Speaker[];
  language?: string;
  isEditing: boolean;
  isActive: boolean;
  isSearchMatch: boolean;
  isCurrentSearchMatch: boolean;
  isSpeakerDiarized: boolean;
  searchTerm?: string;
  showSearch?: boolean;
  labels: {
    text: string;
    start: string;
    end: string;
    moveUp: string;
    moveDown: string;
    remove: string;
    invalidTime: string;
    invalidText: string;
  };
  showValidation: boolean;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onSegmentClick: (index: number) => void;
  onTextChange: (index: number, value: string) => void;
  onSpeakerChange: (index: number, speakerIndex: number | null) => void;
  onTimestampChange: (
    index: number,
    field: "start" | "end",
    value: number,
  ) => void;
  onMove: (index: number, direction: -1 | 1) => void;
  onRemove: (index: number) => void;
}

export const SegmentRow = memo(function SegmentRow({
  segment,
  index,
  speakers,
  language,
  isEditing,
  isActive,
  isSearchMatch,
  isCurrentSearchMatch,
  isSpeakerDiarized,
  searchTerm,
  showSearch,
  labels,
  showValidation,
  canMoveUp,
  canMoveDown,
  onSegmentClick,
  onTextChange,
  onSpeakerChange,
  onTimestampChange,
  onMove,
  onRemove,
}: SegmentRowProps) {
  const addSpeaker = useTranscriptionStore((state) => state.addSpeaker);
  const direction = isRtlLanguage(language) ? "rtl" : "ltr";
  const speakerLabel =
    segment.speakerIndex !== null
      ? (speakers.find((speaker) => speaker.index === segment.speakerIndex)
          ?.label ?? `Speaker ${segment.speakerIndex}`)
      : null;
  const hasInvalidTime =
    !Number.isInteger(segment.start) ||
    !Number.isInteger(segment.end) ||
    segment.start < 0 ||
    segment.end <= segment.start;
  const hasInvalidText = segment.text.trim().length === 0;
  const showInvalidTime = showValidation && hasInvalidTime;
  const showInvalidText = showValidation && hasInvalidText;
  const invalidTimeId = `segment-${index}-time-error`;
  const invalidTextId = `segment-${index}-text-error`;

  const rowClass = cn(
    "group relative overflow-hidden rounded-xl border-2 transition-all duration-200",
    isEditing
      ? "border-slate-300 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900"
      : isActive
        ? "border-teal-500/40 bg-teal-50/70 shadow-md ring-1 ring-teal-500/10 dark:border-teal-400/30 dark:bg-teal-900/30"
        : isCurrentSearchMatch
          ? "border-yellow-500/50 bg-yellow-50/80 shadow-sm dark:border-yellow-400/40 dark:bg-yellow-900/30"
          : isSearchMatch
            ? "border-transparent bg-slate-50 dark:bg-slate-800/30"
            : "border-transparent hover:border-slate-200/70 hover:bg-slate-50/80 dark:hover:border-slate-700 dark:hover:bg-slate-800/40",
  );

  return (
    <DirectionProvider dir={direction}>
      <div
        id={`segment-${index}`}
        dir={direction}
        className={cn(
          rowClass,
          !isEditing && "cursor-pointer active:scale-[0.995]",
        )}
        onClick={() => !isEditing && onSegmentClick(index)}
      >
        {isActive && (
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-teal-600 dark:bg-teal-500 shadow-[0_0_10px_rgba(13,148,136,0.5)]" />
        )}
        {isCurrentSearchMatch && !isActive && (
          <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-yellow-500 dark:bg-yellow-600 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
        )}
        <div
          className={cn(
            "flex flex-col p-3 sm:flex-row sm:items-start sm:gap-4 sm:p-4",
            isEditing ? "gap-4" : "gap-1",
          )}
        >
          <div
            className={cn(
              "flex shrink-0 items-center gap-2 sm:flex-col sm:items-start sm:gap-1",
              isEditing ? "w-full sm:w-56" : "w-28",
            )}
          >
            {isEditing ? (
              <div className="w-full">
                <FieldGroup className="grid grid-cols-2 gap-3">
                  <Field data-invalid={showInvalidTime || undefined}>
                    <FieldLabel
                      htmlFor={`segment-${index}-start`}
                      className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {labels.start}
                      <span className="ml-1 text-destructive" aria-hidden="true">
                        *
                      </span>
                    </FieldLabel>
                    <Input
                      id={`segment-${index}-start`}
                      aria-invalid={showInvalidTime}
                      aria-describedby={
                        showInvalidTime ? invalidTimeId : undefined
                      }
                      type="number"
                      required
                      min="0"
                      step="0.001"
                      inputMode="decimal"
                      className="h-12 border-slate-300 bg-white px-3 font-mono text-base text-slate-950 shadow-sm focus-visible:border-teal-600 focus-visible:ring-teal-600/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 sm:h-10 sm:text-sm"
                      value={segment.start / 1000}
                      onChange={(event) =>
                        onTimestampChange(
                          index,
                          "start",
                          Math.round(Number(event.currentTarget.value) * 1000),
                        )
                      }
                    />
                  </Field>
                  <Field data-invalid={showInvalidTime || undefined}>
                    <FieldLabel
                      htmlFor={`segment-${index}-end`}
                      className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {labels.end}
                      <span className="ml-1 text-destructive" aria-hidden="true">
                        *
                      </span>
                    </FieldLabel>
                    <Input
                      id={`segment-${index}-end`}
                      aria-invalid={showInvalidTime}
                      aria-describedby={
                        showInvalidTime ? invalidTimeId : undefined
                      }
                      type="number"
                      required
                      min="0"
                      step="0.001"
                      inputMode="decimal"
                      className="h-12 border-slate-300 bg-white px-3 font-mono text-base text-slate-950 shadow-sm focus-visible:border-teal-600 focus-visible:ring-teal-600/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 sm:h-10 sm:text-sm"
                      value={segment.end / 1000}
                      onChange={(event) =>
                        onTimestampChange(
                          index,
                          "end",
                          Math.round(Number(event.currentTarget.value) * 1000),
                        )
                      }
                    />
                  </Field>
                </FieldGroup>
                {showInvalidTime && (
                  <FieldDescription
                    id={invalidTimeId}
                    aria-live="polite"
                    className="mt-1 text-destructive"
                  >
                    {labels.invalidTime}
                  </FieldDescription>
                )}
              </div>
            ) : (
              <span
                className={cn(
                  "rounded px-1.5 py-0.5 font-mono text-[11px] tabular-nums",
                  isActive
                    ? "bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300"
                    : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400",
                )}
              >
                {formatTimeMMSS(segment.start)}–{formatTimeMMSS(segment.end)}
              </span>
            )}

            {isSpeakerDiarized && (
              <div className="mt-1 flex h-6 items-center sm:h-5">
                {isEditing ? (
                  <Select
                    value={segment.speakerIndex?.toString() ?? "none"}
                    onValueChange={(value) => {
                      if (value === "add-new") {
                        onSpeakerChange(index, addSpeaker());
                      } else {
                        onSpeakerChange(
                          index,
                          value === "none" ? null : Number(value),
                        );
                      }
                    }}
                  >
                    <SelectTrigger
                      className={cn(
                        "h-5 w-full gap-1.5 border-0 bg-transparent p-0 text-[10px] font-bold uppercase tracking-wider shadow-none transition-colors focus:ring-0 sm:w-auto",
                        segment.speakerIndex === null
                          ? "text-muted-foreground/40 hover:text-muted-foreground/60"
                          : "text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300",
                      )}
                    >
                      <div className="flex items-center gap-1.5 truncate">
                        <span
                          className={cn(
                            "size-1.5 shrink-0 rounded-full",
                            segment.speakerIndex === null
                              ? "bg-muted-foreground/20"
                              : "bg-teal-500/50",
                          )}
                        />
                        <SelectValue placeholder="No speaker" />
                      </div>
                    </SelectTrigger>
                    <SelectContent align="start" className="min-w-[140px]">
                      <SelectItem value="none" className="text-[11px]">
                        No speaker
                      </SelectItem>
                      {speakers.map((speaker) => (
                        <SelectItem
                          key={speaker.index}
                          value={speaker.index.toString()}
                          className="text-[11px]"
                        >
                          {speaker.label}
                        </SelectItem>
                      ))}
                      <Separator className="my-1" />
                      <SelectItem
                        value="add-new"
                        className="text-[11px] font-bold text-teal-600 focus:bg-teal-50 focus:text-teal-600 dark:text-teal-400 dark:focus:bg-teal-900/30"
                      >
                        <div className="flex items-center gap-2">
                          <Plus className="size-3" />
                          <span>Add Speaker</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                ) : speakerLabel ? (
                  <span className="flex w-full items-center gap-1.5 truncate text-[10px] font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                    <span className="size-1.5 shrink-0 rounded-full bg-teal-500/50" />
                    {speakerLabel}
                  </span>
                ) : (
                  <span className="flex w-full items-center gap-1.5 truncate text-[10px] font-bold uppercase tracking-wider text-muted-foreground/30">
                    <span className="size-1.5 shrink-0 rounded-full bg-muted-foreground/20" />
                    No Speaker
                  </span>
                )}
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            {isEditing ? (
              <Field
                data-invalid={showInvalidText || undefined}
                className="gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <FieldLabel
                    htmlFor={`segment-${index}-text`}
                    className="text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {labels.text}
                    <span className="ml-1 text-destructive" aria-hidden="true">
                      *
                    </span>
                  </FieldLabel>
                  <div className="flex shrink-0 items-center gap-1">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-12 text-muted-foreground hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 sm:size-7"
                      aria-label={labels.moveUp}
                      title={labels.moveUp}
                      disabled={!canMoveUp}
                      onClick={() => onMove(index, -1)}
                    >
                      <ArrowUp />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-12 text-muted-foreground hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 sm:size-7"
                      aria-label={labels.moveDown}
                      title={labels.moveDown}
                      disabled={!canMoveDown}
                      onClick={() => onMove(index, 1)}
                    >
                      <ArrowDown />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="size-12 text-destructive hover:bg-red-50 hover:text-destructive dark:hover:bg-red-950/40 sm:size-7"
                      aria-label={labels.remove}
                      title={labels.remove}
                      onClick={() => onRemove(index)}
                    >
                      <Trash2 />
                    </Button>
                  </div>
                </div>
                <textarea
                  id={`segment-${index}-text`}
                  value={segment.text}
                  required
                  aria-invalid={showInvalidText}
                  aria-describedby={
                    showInvalidText ? invalidTextId : undefined
                  }
                  onChange={(event) =>
                    onTextChange(index, event.currentTarget.value)
                  }
                  rows={Math.max(1, Math.ceil(segment.text.length / 80))}
                  className="min-h-28 w-full resize-y rounded-md border border-slate-300 bg-white px-3 py-2 text-base leading-6 text-slate-950 shadow-sm outline-none placeholder:text-slate-500 transition-colors focus-visible:border-teal-600 focus-visible:ring-2 focus-visible:ring-teal-600/30 dark:border-slate-600 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 sm:text-sm"
                  placeholder="Enter segment text..."
                  spellCheck={false}
                />
                {showInvalidText && (
                  <FieldDescription
                    id={invalidTextId}
                    aria-live="polite"
                    className="text-destructive"
                  >
                    {labels.invalidText}
                  </FieldDescription>
                )}
              </Field>
            ) : (
              <p
                className={cn(
                  "text-sm leading-relaxed text-foreground transition-colors sm:text-base",
                  isActive ? "font-medium" : "text-foreground/90",
                )}
              >
                <SearchHighlighter
                  text={segment.text}
                  searchTerm={searchTerm}
                  isCurrentSearchMatch={isCurrentSearchMatch}
                  showSearch={showSearch}
                />
              </p>
            )}
          </div>
        </div>
      </div>
    </DirectionProvider>
  );
});
