"use client";

import { useEffect, useRef, useState } from "react";
import type { RevealApi } from "reveal.js";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Presentation } from "lucide-react";
import "reveal.js/reveal.css";
import "reveal.js/theme/black.css";
import styles from "./presentation-deck.module.css";

export function PresentationDeck() {
  const revealElement = useRef<HTMLDivElement>(null);
  const [initializationError, setInitializationError] = useState(false);

  useEffect(() => {
    let isMounted = true;
    let deck: RevealApi | null = null;
    let handleResize: (() => void) | null = null;
    let handleMotionPreferenceChange:
      | ((event: MediaQueryListEvent) => void)
      | null = null;
    let motionPreference: MediaQueryList | null = null;
    const element = revealElement.current;

    const initialize = async () => {
      try {
        const { default: Reveal } = await import("reveal.js");
        if (!isMounted || !element) return;

        motionPreference = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        );
        deck = new Reveal(element, {
          center: true,
          controls: true,
          controlsLayout: "bottom-right",
          controlsTutorial: true,
          hash: true,
          help: true,
          keyboard: true,
          keyboardCondition: "focused",
          margin: 0.08,
          maxScale: 1.2,
          minScale: 0.2,
          navigationMode: "linear",
          progress: true,
          scrollActivationWidth: 0,
          slideNumber: "c/t",
          transition: motionPreference.matches ? "none" : "fade",
          width: window.innerWidth,
          height: window.innerHeight,
        });
        await deck.initialize();

        if (!isMounted) {
          deck.destroy();
          return;
        }

        handleResize = () => {
          deck?.configure({
            width: window.innerWidth,
            height: window.innerHeight,
          });
          deck?.layout();
        };
        handleMotionPreferenceChange = (event) => {
          deck?.configure({ transition: event.matches ? "none" : "fade" });
        };
        window.addEventListener("resize", handleResize);
        motionPreference.addEventListener(
          "change",
          handleMotionPreferenceChange,
        );
      } catch (error) {
        console.error("Failed to initialize the Skriptor presentation:", error);
        if (isMounted) setInitializationError(true);
      }
    };

    void initialize();

    return () => {
      isMounted = false;
      if (handleResize) {
        window.removeEventListener("resize", handleResize);
      }
      if (handleMotionPreferenceChange) {
        motionPreference?.removeEventListener(
          "change",
          handleMotionPreferenceChange,
        );
      }
      deck?.destroy();
    };
  }, []);

  return (
    <main className={styles.presentation}>
      <nav aria-label="Presentation navigation" className={styles.topbar}>
        <Link href="/architecture" className={styles.backLink}>
          <ArrowLeft aria-hidden="true" />
          <span>Architecture</span>
        </Link>
        <div className={styles.keyboardHint}>
          <span>← → navigate</span>
          <span aria-hidden="true">·</span>
          <span>? help</span>
          <span aria-hidden="true">·</span>
          <span>Esc overview</span>
        </div>
      </nav>

      {initializationError && (
        <p role="alert" className={styles.initializationError}>
          The slide controls could not be loaded. You can still read the
          presentation, or open the architecture overview.
        </p>
      )}

      <div
        ref={revealElement}
        className={`reveal ${styles.reveal}`}
        role="region"
        aria-label="Skriptor product presentation"
        tabIndex={0}
      >
        <div className="slides">
          <section aria-labelledby="slide-title">
            <p className={styles.eyebrow}>SKRIPTOR / PRODUCT OVERVIEW</p>
            <h1 id="slide-title" className={styles.heroTitle}>
              From spoken words
              <br />
              to <span className={styles.accent}>usable transcripts.</span>
            </h1>
            <p className={styles.heroLead}>
              A clear path from recorded audio to a transcript people can
              review, refine, and share.
            </p>
            <div className={styles.heroFooter}>
              <span className={styles.signalDot} />
              <span>Capture</span>
              <ArrowRight aria-hidden="true" />
              <span>Transcribe</span>
              <ArrowRight aria-hidden="true" />
              <span>Refine</span>
              <ArrowRight aria-hidden="true" />
              <span>Share</span>
            </div>
          </section>

          <section aria-labelledby="overview-title">
            <p className={styles.eyebrow}>01 / THE SYSTEM</p>
            <h2 id="overview-title" className={styles.slideTitle}>
              One audio file. A connected system.
            </h2>
            <p className={styles.slideLead}>
              The browser, web app, queue, storage, and worker each have a
              focused role.
            </p>
            <ol className={styles.cardGrid}>
              <li className={styles.flowCard}>
                <span className={styles.cardNumber}>01</span>
                <strong>Browser</strong>
                <span>Choose audio and follow processing progress.</span>
              </li>
              <li className={styles.flowCard}>
                <span className={styles.cardNumber}>02</span>
                <strong>Web app</strong>
                <span>Handles identity, API requests, and transcript records.</span>
              </li>
              <li className={styles.flowCard}>
                <span className={styles.cardNumber}>03</span>
                <strong>Queue + worker</strong>
                <span>Redis schedules jobs for Python-based audio processing.</span>
              </li>
              <li className={styles.flowCard}>
                <span className={styles.cardNumber}>04</span>
                <strong>Transcript</strong>
                <span>Results return to the web app and are saved for review.</span>
              </li>
            </ol>
            <p className={styles.note}>
              Audio is uploaded directly from the browser to S3-compatible
              storage using a presigned URL.
            </p>
          </section>

          <section aria-labelledby="lifecycle-title">
            <p className={styles.eyebrow}>02 / JOB LIFECYCLE</p>
            <h2 id="lifecycle-title" className={styles.slideTitle}>
              Keep the interface responsive while work runs.
            </h2>
            <ol className={styles.numberedFlow}>
              <li>
                <span>Upload</span>
                <p>Browser sends audio to object storage.</p>
              </li>
              <li>
                <span>Queue</span>
                <p>Web app records the job and enqueues it in Redis/BullMQ.</p>
              </li>
              <li>
                <span>Process</span>
                <p>Python worker retrieves the audio and transcribes it.</p>
              </li>
              <li>
                <span>Track</span>
                <p>Redis progress events reach the browser through web SSE.</p>
              </li>
              <li>
                <span>Complete</span>
                <p>Web verifies the signed callback and saves transcript segments.</p>
              </li>
            </ol>
          </section>

          <section aria-labelledby="modes-title">
            <p className={styles.eyebrow}>03 / TRANSCRIPTION MODES</p>
            <h2 id="modes-title" className={styles.slideTitle}>
              A simple choice for a nuanced tradeoff.
            </h2>
            <p className={styles.slideLead}>
              Users choose a mode. The worker decides which model to run.
            </p>
            <div className={styles.modeGrid}>
              <article className={styles.modeCard}>
                <span className={styles.modeLabel}>FAST</span>
                <h3>Prioritize turnaround</h3>
                <p>For a quicker first pass through the audio.</p>
              </article>
              <article className={`${styles.modeCard} ${styles.modeFeatured}`}>
                <span className={styles.modeLabel}>BALANCED</span>
                <h3>A practical default</h3>
                <p>For everyday transcription workloads.</p>
              </article>
              <article className={styles.modeCard}>
                <span className={styles.modeLabel}>ACCURATE</span>
                <h3>Prioritize recognition quality</h3>
                <p>For recordings where detail matters most.</p>
              </article>
            </div>
            <p className={styles.note}>
              The web sends the mode, not a model name. Model selection stays
              explicit on the worker.
            </p>
          </section>

          <section aria-labelledby="pipeline-title">
            <p className={styles.eyebrow}>04 / WORKER PIPELINE</p>
            <h2 id="pipeline-title" className={styles.slideTitle}>
              Turn audio into timed, structured segments.
            </h2>
            <ol className={styles.cardGrid}>
              <li className={styles.flowCard}>
                <span className={styles.cardNumber}>01</span>
                <strong>Transcribe</strong>
                <span>WhisperX runs the selected transcription model.</span>
              </li>
              <li className={styles.flowCard}>
                <span className={styles.cardNumber}>02</span>
                <strong>Align</strong>
                <span>Word-level timing is aligned when the language supports it.</span>
              </li>
              <li className={styles.flowCard}>
                <span className={styles.cardNumber}>03</span>
                <strong>Identify speakers</strong>
                <span>Optional diarization assigns speaker labels.</span>
              </li>
              <li className={styles.flowCard}>
                <span className={styles.cardNumber}>04</span>
                <strong>Build segments</strong>
                <span>Text, timestamps, and speaker data form the saved transcript.</span>
              </li>
            </ol>
            <p className={styles.note}>
              If word alignment fails, the worker continues with unaligned
              segments rather than dropping the transcription.
            </p>
          </section>

          <section aria-labelledby="editor-title">
            <p className={styles.eyebrow}>05 / TRANSCRIPT EDITOR</p>
            <h2 id="editor-title" className={styles.slideTitle}>
              The transcript is a starting point, not a dead end.
            </h2>
            <ol className={styles.numberedFlow}>
              <li>
                <span>Review</span>
                <p>Correct transcript text and speaker assignments.</p>
              </li>
              <li>
                <span>Refine</span>
                <p>Edit timestamps; add, remove, or reorder segments.</p>
              </li>
              <li>
                <span>Save</span>
                <p>Persist the revised segments back to the transcription.</p>
              </li>
              <li>
                <span>Share</span>
                <p>Export TXT, DOCX, PDF, SRT, CSV, or XLSX.</p>
              </li>
            </ol>
          </section>

          <section aria-labelledby="boundaries-title">
            <p className={styles.eyebrow}>06 / RESPONSIBILITIES</p>
            <h2 id="boundaries-title" className={styles.slideTitle}>
              Separate records, audio, and background work.
            </h2>
            <div className={styles.boundaryGrid}>
              <article className={styles.boundaryCard}>
                <strong>PostgreSQL</strong>
                <p>Accounts, transcription state, and transcript segments.</p>
              </article>
              <article className={styles.boundaryCard}>
                <strong>S3-compatible storage</strong>
                <p>Audio objects uploaded and retrieved through signed URLs.</p>
              </article>
              <article className={styles.boundaryCard}>
                <strong>Redis / BullMQ</strong>
                <p>Background job scheduling and transient progress events.</p>
              </article>
              <article className={styles.boundaryCard}>
                <strong>Web + Python worker</strong>
                <p>The web app owns API/auth; the worker owns model execution.</p>
              </article>
            </div>
            <p className={styles.note}>
              Worker completion uses a signed callback that the web app verifies
              before saving results.
            </p>
          </section>

          <section aria-labelledby="benchmark-title">
            <p className={styles.eyebrow}>07 / BENCHMARKS</p>
            <h2 id="benchmark-title" className={styles.slideTitle}>
              Evaluate quality and cost together.
            </h2>
            <div className={styles.metricGrid}>
              <article className={styles.metricCard}>
                <strong>WER / CER</strong>
                <span>Compare generated text with reference transcripts.</span>
              </article>
              <article className={styles.metricCard}>
                <strong>Runtime</strong>
                <span>Measure elapsed time and real-time factor.</span>
              </article>
              <article className={styles.metricCard}>
                <strong>Resources</strong>
                <span>Track CPU, memory, and available accelerator usage.</span>
              </article>
            </div>
            <p className={styles.note}>
              Results are written to JSON for comparison in the Streamlit
              dashboard.
            </p>
          </section>

          <section aria-labelledby="closing-title">
            <p className={styles.eyebrow}>SKRIPTOR</p>
            <Presentation aria-hidden="true" className={styles.closingIcon} />
            <h2 id="closing-title" className={styles.heroTitle}>
              Clear signals in.
              <br />
              <span className={styles.accent}>Useful transcripts out.</span>
            </h2>
            <p className={styles.heroLead}>
              Explore the system in detail, or try Skriptor with your own audio.
            </p>
            <div className={styles.closingLinks}>
              <Link href="/architecture" className={styles.secondaryLink}>
                Architecture overview
              </Link>
              <Link href="/sign-up" className={styles.primaryLink}>
                Create an account
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
