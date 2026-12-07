import Link from "next/link";
import type { Locale } from "@/i18n/dictionaries";
import {
  publicContent,
  type LegalDocumentContent,
} from "../content";

export function PublicDocumentFallback() {
  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <p role="status" className="text-sm text-muted-foreground">
          Loading document…
        </p>
      </div>
    </main>
  );
}

export function PublicDocumentLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const navigation = publicContent[locale].navigation;

  return (
    <main
      lang={locale}
      className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 lg:py-16"
    >
      <div className="mx-auto max-w-3xl">
        <nav
          aria-label={locale === "id" ? "Navigasi dokumen" : "Document navigation"}
          className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
        >
          <Link href="/" className="font-semibold hover:underline">
            Skriptor
          </Link>
          <Link href="/" className="text-muted-foreground hover:underline">
            {navigation.home}
          </Link>
          <Link href="/tos" className="text-muted-foreground hover:underline">
            {navigation.terms}
          </Link>
          <Link
            href="/privacy"
            className="text-muted-foreground hover:underline"
          >
            {navigation.privacy}
          </Link>
          <Link
            href="/contact"
            className="text-muted-foreground hover:underline"
          >
            {navigation.contact}
          </Link>
        </nav>
        {children}
        <footer className="mt-12 border-t pt-6 text-sm text-muted-foreground">
          © {new Date().getFullYear()} Skriptor
        </footer>
      </div>
    </main>
  );
}

export function LegalDocument({
  locale,
  document,
}: {
  locale: Locale;
  document: LegalDocumentContent;
}) {
  const contactLabel = publicContent[locale].navigation.contact;

  return (
    <PublicDocumentLayout locale={locale}>
      <article>
        <header className="mb-10 flex flex-col gap-3">
          <p className="text-sm text-muted-foreground">{document.lastUpdated}</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {document.title}
          </h1>
          <p className="text-base leading-7 text-muted-foreground">
            {document.intro}
          </p>
        </header>
        <div className="flex flex-col gap-8">
          {document.sections.map((section) => (
            <section key={section.heading} className="flex flex-col gap-3">
              <h2 className="text-xl font-semibold">{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="leading-7 text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && (
                <ul className="list-disc space-y-2 pl-6 leading-7 text-muted-foreground">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <section className="flex flex-col gap-3">
            <h2 className="text-xl font-semibold">{contactLabel}</h2>
            <p className="leading-7 text-muted-foreground">
              {document.contactPrompt}
            </p>
            <Link
              href="/contact"
              className="w-fit text-primary underline underline-offset-4"
            >
              {contactLabel}
            </Link>
          </section>
        </div>
      </article>
    </PublicDocumentLayout>
  );
}
