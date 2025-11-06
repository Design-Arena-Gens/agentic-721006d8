import Link from "next/link";
import { Checklist } from "@/components/journal/Checklist";
import { LedgerExample } from "@/components/journal/LedgerExample";
import { LectureVideo } from "@/components/journal/LectureVideo";
import { ProcessMap } from "@/components/journal/ProcessMap";
import { Quiz } from "@/components/journal/Quiz";
import {
  checklistItems,
  ledgerRows,
  quizQuestions,
  segments,
  steps,
} from "@/data/journalEntry";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-slate-100 via-white to-blue-50 pb-24">
      <header className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-20" />
        <div className="absolute top-24 left-24 hidden h-40 w-40 rounded-full bg-blue-400/30 blur-3xl lg:block" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-6 py-24 text-white sm:px-10 lg:flex-row lg:items-center">
          <div className="space-y-6 lg:w-3/5">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-blue-200">
              Guided Lecture
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Journal Entry Masterclass: From Source Document to Ledger
            </h1>
            <p className="max-w-2xl text-lg text-blue-100">
              Watch the lecturer-led walkthrough, follow the blueprint, and
              complete the checklist to post airtight journal entries every
              time.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg shadow-blue-900/30 transition hover:bg-slate-100"
                href="/lecture.mp4"
                download
              >
                Download Video
              </a>
              <a
                className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                href="#curriculum"
              >
                View Curriculum
              </a>
              <a
                className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                href="/journal-entry-template.csv"
                download
              >
                Journal Template (CSV)
              </a>
            </div>
          </div>
          <div className="lg:w-2/5">
            <div className="grid gap-4 rounded-3xl border border-white/20 bg-white/5 p-6 text-sm text-blue-100 backdrop-blur-md">
              <div>
                <p className="text-xs uppercase tracking-wide text-blue-200">
                  You&apos;ll Learn
                </p>
                <ul className="mt-2 list-disc space-y-2 pl-5">
                  <li>How to dissect transactions before posting.</li>
                  <li>Proven narration techniques auditors love.</li>
                  <li>Controls that keep debits and credits balanced.</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-xs uppercase tracking-wide text-blue-200">
                  Included Downloads
                </p>
                <p className="mt-2 font-semibold text-white">
                  Entry checklist, CSV template, and time-coded transcript.
                </p>
              </div>
              <Link
                href="/journal-entry-checklist.txt"
                download
                className="inline-flex items-center justify-center rounded-full bg-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/40 transition hover:bg-blue-400"
              >
                Download Closeout Checklist
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="-mt-14 space-y-20 px-6 sm:px-10">
        <section className="mx-auto max-w-6xl">
          <LectureVideo src="/lecture.mp4" segments={segments} />
        </section>

        <section
          id="curriculum"
          className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-5"
        >
          <div className="lg:col-span-3">
            <ProcessMap steps={steps} />
          </div>
          <div className="lg:col-span-2">
            <LedgerExample rows={ledgerRows} />
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Checklist items={checklistItems} />
          </div>
          <div className="lg:col-span-3">
            <Quiz questions={quizQuestions} />
          </div>
        </section>

        <section className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-white p-10 shadow-xl shadow-slate-900/5">
          <div className="grid gap-8 lg:grid-cols-[2fr,3fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Transcript Highlights
              </p>
              <h2 className="mt-4 text-3xl font-semibold text-slate-900">
                Reinforce what you learned
              </h2>
              <p className="mt-4 text-sm text-slate-600">
                Each segment of the lecture includes a time-coded summary,
                takeaway bullets, and worksheet prompts. Use them as a script to
                deliver the session to your own team or to document new
                procedures.
              </p>
              <a
                href="/lecture.mp4"
                download
                className="mt-6 inline-flex items-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-900/30 transition hover:bg-slate-700"
              >
                Save Offline Copy
              </a>
            </div>
            <div className="space-y-4">
              {segments.map((segment) => (
                <article
                  key={segment.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {segment.title}
                    </h3>
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
                      {formatTime(segment.start)} - {formatTime(segment.end)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">
                    {segment.summary}
                  </p>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-xs text-slate-500">
                    {segment.takeaways.map((takeaway) => (
                      <li key={takeaway}>{takeaway}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto flex max-w-6xl flex-col items-center gap-6 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-500 to-indigo-500 p-12 text-center text-white shadow-xl shadow-blue-900/30">
          <h2 className="text-3xl font-semibold">
            Ready to teach journal entries with confidence?
          </h2>
          <p className="max-w-3xl text-base text-blue-100">
            Share the lecture, remix the assets, and empower your learners to
            post compliant entries without second-guessing the process.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="/journal-entry-template.csv"
              download
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-blue-700 shadow-lg transition hover:bg-slate-100"
            >
              Download CSV Template
            </a>
            <a
              href="/journal-entry-checklist.txt"
              download
              className="rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              Checklist Text File
            </a>
            <Link
              href="https://nextjs.org/learn"
              className="rounded-full border border-white/60 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              Continue Learning
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, "0");
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${secs}`;
};
