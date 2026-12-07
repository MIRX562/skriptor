import type { Metadata } from "next";
import { Suspense } from "react";
import { getLocale } from "@/i18n/locale";
import { publicContent } from "@/features/legal/content";
import {
  LegalDocument,
  PublicDocumentFallback,
} from "@/features/legal/ui/public-document";

export const metadata: Metadata = {
  title: "Terms of Service | Skriptor",
  description: "Terms for using Skriptor's audio transcription service.",
};

export default function TermsPage() {
  return (
    <Suspense fallback={<PublicDocumentFallback />}>
      <TermsPageContent />
    </Suspense>
  );
}

async function TermsPageContent() {
  const locale = await getLocale();
  return <LegalDocument locale={locale} document={publicContent[locale].terms} />;
}
