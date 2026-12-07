import type { Metadata } from "next";
import { PresentationDeck } from "@/features/presentation/ui/presentation-deck";

export const metadata: Metadata = {
  title: "Skriptor Product Presentation",
  description:
    "A visual introduction to Skriptor's transcription workflow and architecture.",
};

export default function SlidesPage() {
  return <PresentationDeck />;
}
