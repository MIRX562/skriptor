import type { Metadata } from "next";
import { Suspense } from "react";
import { getLocale } from "@/i18n/locale";
import { publicContent, supportEmail } from "@/features/legal/content";
import {
  PublicDocumentFallback,
  PublicDocumentLayout,
} from "@/features/legal/ui/public-document";

export const metadata: Metadata = {
  title: "Contact | Skriptor",
  description: "Contact Skriptor support.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={<PublicDocumentFallback />}>
      <ContactPageContent />
    </Suspense>
  );
}

async function ContactPageContent() {
  const locale = await getLocale();
  const content = publicContent[locale].contact;

  return (
    <PublicDocumentLayout locale={locale}>
      <article className="flex flex-col gap-5">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          {content.title}
        </h1>
        <p className="leading-7 text-muted-foreground">{content.intro}</p>
        <p className="rounded-md border border-amber-500/30 bg-amber-500/10 p-4 text-sm leading-6">
          {content.mockNotice}
        </p>
        <p>
          <span className="mr-2 font-medium">{content.emailLabel}:</span>
          <a
            href={`mailto:${supportEmail}`}
            className="text-primary underline underline-offset-4"
          >
            {supportEmail}
          </a>
        </p>
      </article>
    </PublicDocumentLayout>
  );
}
