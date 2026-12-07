import type { Metadata } from "next";
import { Suspense } from "react";
import { getLocale } from "@/i18n/locale";
import { publicContent } from "@/features/legal/content";
import {
  LegalDocument,
  PublicDocumentFallback,
} from "@/features/legal/ui/public-document";

export const metadata: Metadata = {
  title: "Privacy Policy | Skriptor",
  description: "How Skriptor handles account, audio, and transcription data.",
};

export default function PrivacyPage() {
  return (
    <Suspense fallback={<PublicDocumentFallback />}>
      <PrivacyPageContent />
    </Suspense>
  );
}

async function PrivacyPageContent() {
  const locale = await getLocale();
  return (
    <LegalDocument locale={locale} document={publicContent[locale].privacy} />
  );
}
