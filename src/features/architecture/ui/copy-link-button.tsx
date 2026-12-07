"use client";

import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

export function CopyLinkButton() {
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Architecture link copied to clipboard.");
    } catch (error) {
      console.error("Failed to copy architecture link:", error);
      toast.error(
        "Could not copy the link. Check clipboard permissions and try again.",
      );
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="bg-white/5 border-white/10 hover:bg-white/10 gap-2"
      onClick={handleCopyLink}
    >
      <Copy />
      Copy link
    </Button>
  );
}
