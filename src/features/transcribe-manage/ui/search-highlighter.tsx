import { cn } from "@/lib/utils";

interface SearchHighlighterProps {
  text: string;
  searchTerm?: string;
  isCurrentSearchMatch?: boolean;
  showSearch?: boolean;
}

export function SearchHighlighter({
  text,
  searchTerm,
  isCurrentSearchMatch = false,
  showSearch = false,
}: SearchHighlighterProps) {
  if (!showSearch || !searchTerm) {
    return <>{text}</>;
  }

  const escapedSearchTerm = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const parts = text.split(new RegExp(`(${escapedSearchTerm})`, "gi"));

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === searchTerm.toLowerCase() ? (
          <mark
            key={index}
            className={cn(
              "rounded px-0.5 font-medium transition-colors",
              isCurrentSearchMatch
                ? "bg-yellow-400 text-slate-900 dark:bg-yellow-500 shadow-sm"
                : "bg-yellow-200/80 text-slate-900 dark:bg-yellow-600/50 dark:text-slate-100",
            )}
          >
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}
