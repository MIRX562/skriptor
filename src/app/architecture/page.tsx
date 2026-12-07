import Link from "next/link";
import { ArrowLeft, ArrowRight, Presentation } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ArchitectureDiagram } from "@/features/architecture/ui/architecture-diagram";
import { AuthFlow } from "@/features/architecture/ui/auth-flow";
import { BenchmarkFlow } from "@/features/architecture/ui/benchmark-flow";
import { CopyLinkButton } from "@/features/architecture/ui/copy-link-button";
import { JobQueueFlow } from "@/features/architecture/ui/job-queue-flow";
import { WhisperXFlow } from "@/features/architecture/ui/whisperx-flow";

export const metadata = {
  title: "How Skriptor Works | Skriptor",
  description:
    "Follow audio through Skriptor's transcription, editing, and export flows.",
};

const editorSteps = [
  {
    number: "01",
    title: "Correct",
    detail: "Edit transcript text and speaker labels.",
  },
  {
    number: "02",
    title: "Adjust timing",
    detail: "Change each segment's start and end timestamps.",
  },
  {
    number: "03",
    title: "Reshape",
    detail: "Add, remove, and reorder transcript segments.",
  },
  {
    number: "04",
    title: "Export",
    detail: "TXT, DOCX, PDF, SRT, CSV, or XLSX.",
  },
];

export default function ArchitecturePage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-teal-500/30">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[25%] -left-[10%] w-[50%] h-[50%] bg-teal-500/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[25%] -right-[10%] w-[50%] h-[50%] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1700px] px-6 py-12">
        <header className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="space-y-5">
            <Link
              href="/"
              className="-ml-3 inline-flex min-h-10 items-center gap-2 rounded-md px-3 text-sm font-medium text-white/55 transition-colors hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to Home
            </Link>

            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-4xl font-black tracking-tighter md:text-5xl">
                  How <span className="text-teal-400">Skriptor Works</span>
                </h1>
                <Badge
                  variant="outline"
                  className="border-teal-500/20 bg-teal-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-teal-400"
                >
                  SYSTEM OVERVIEW
                </Badge>
              </div>
              <p className="max-w-2xl text-lg font-medium leading-relaxed text-white/50">
                Follow one audio file from browser upload through processing,
                transcript editing, and export.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/slides"
              className="inline-flex min-h-9 items-center gap-2 rounded-md border border-teal-400/30 bg-teal-400/10 px-3 text-sm font-medium text-teal-100 transition-colors hover:bg-teal-400/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
            >
              <Presentation aria-hidden="true" className="size-4" />
              View slide deck
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <CopyLinkButton />
          </div>
        </header>

        <div className="space-y-20">
          <section aria-labelledby="system-overview" className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="system-overview"
                className="text-2xl font-black tracking-tighter md:text-3xl"
              >
                System <span className="text-teal-400">overview</span>
              </h2>
              <Badge
                variant="outline"
                className="border-teal-500/20 bg-teal-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-teal-400"
              >
                Browser + Web + Postgres + Redis + S3 + Worker
              </Badge>
            </div>
            <p className="max-w-3xl text-sm font-medium leading-relaxed text-white/50">
              See how audio, jobs, progress, and completed transcript data move
              between the primary services. Select a stage to highlight its
              path.
            </p>
            <ArchitectureDiagram />
          </section>

          <section aria-labelledby="job-lifecycle" className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="job-lifecycle"
                className="text-2xl font-black tracking-tighter md:text-3xl"
              >
                From upload to{" "}
                <span className="text-orange-400">transcript</span>
              </h2>
              <Badge
                variant="outline"
                className="border-orange-500/20 bg-orange-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-orange-400"
              >
                ASYNC JOB LIFECYCLE
              </Badge>
            </div>
            <p className="max-w-3xl text-sm font-medium leading-relaxed text-white/50">
              Audio upload and transcription run asynchronously. Redis/BullMQ
              schedules the worker, while the browser receives live progress
              and the web app persists the verified result.
            </p>
            <JobQueueFlow />
          </section>

          <section aria-labelledby="worker-pipeline" className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="worker-pipeline"
                className="text-2xl font-black tracking-tighter md:text-3xl"
              >
                Inside the <span className="text-blue-400">worker</span>
              </h2>
              <Badge
                variant="outline"
                className="border-blue-500/20 bg-blue-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-blue-400"
              >
                WHISPERX PIPELINE
              </Badge>
            </div>
            <p className="max-w-3xl text-sm font-medium leading-relaxed text-white/50">
              The worker resolves Fast, Balanced, or Accurate to its configured
              model, transcribes audio, aligns word timestamps when possible,
              and can optionally identify speakers.
            </p>
            <WhisperXFlow />
          </section>

          <section aria-labelledby="transcript-review" className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="transcript-review"
                className="text-2xl font-black tracking-tighter md:text-3xl"
              >
                Review, refine, <span className="text-teal-400">share</span>
              </h2>
              <Badge
                variant="outline"
                className="border-teal-500/20 bg-teal-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-teal-400"
              >
                TRANSCRIPT EDITOR
              </Badge>
            </div>
            <p className="max-w-3xl text-sm font-medium leading-relaxed text-white/50">
              Editing is part of the workflow: refine text and timing, reshape
              segments, then save and export the result.
            </p>
            <ol className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {editorSteps.map((step) => (
                <li
                  key={step.number}
                  className="flex min-h-32 flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <span className="font-mono text-xs font-bold text-teal-300">
                    {step.number}
                  </span>
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-white/50">
                    {step.detail}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="auth-architecture" className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="auth-architecture"
                className="text-2xl font-black tracking-tighter md:text-3xl"
              >
                Identity and <span className="text-emerald-400">sessions</span>
              </h2>
              <Badge
                variant="outline"
                className="border-emerald-500/20 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-emerald-400"
              >
                BETTER AUTH
              </Badge>
            </div>
            <p className="max-w-3xl text-sm font-medium leading-relaxed text-white/50">
              Better Auth handles email/password and optional Google sign-in.
              Account data is stored in PostgreSQL, Redis backs secondary
              storage and rate limiting, and Resend delivers account emails.
            </p>
            <AuthFlow />
          </section>

          <section aria-labelledby="benchmark-pipeline" className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <h2
                id="benchmark-pipeline"
                className="text-2xl font-black tracking-tighter md:text-3xl"
              >
                How quality is{" "}
                <span className="text-purple-400">evaluated</span>
              </h2>
              <Badge
                variant="outline"
                className="border-purple-500/20 bg-purple-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-purple-400"
              >
                BENCHMARK PIPELINE
              </Badge>
            </div>
            <p className="max-w-3xl text-sm font-medium leading-relaxed text-white/50">
              The separate benchmark app compares model output with reference
              transcripts, records accuracy and resource metrics, and prepares
              results for analysis.
            </p>
            <BenchmarkFlow />
          </section>
        </div>

        <footer className="mt-20 border-t border-white/5 pt-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/20">
          <div>© 2026 Skriptor Infrastructure</div>
        </footer>
      </div>
    </main>
  );
}
