import type { JournalStep } from "@/data/journalEntry";

type Props = {
  steps: JournalStep[];
};

export function ProcessMap({ steps }: Props) {
  return (
    <section className="space-y-10">
      <header className="space-y-3 text-center sm:text-left">
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-600">
          End-to-End Flow
        </p>
        <h2 className="text-3xl font-semibold text-slate-900">
          Journal Entry Blueprint
        </h2>
        <p className="text-base text-slate-600">
          Follow this repeatable checklist to move confidently from initial
          evidence gathering to the post-entry review. Each stage mirrors the
          lecture so you can pause, apply, and continue.
        </p>
      </header>
      <ol className="relative space-y-6 border-l border-dashed border-slate-200 pl-6 sm:grid sm:grid-cols-5 sm:gap-6 sm:border-none sm:pl-0">
        {steps.map((step, index) => (
          <li
            key={step.id}
            className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-900/5 transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-2xl">
                <span aria-hidden>{step.icon}</span>
              </div>
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                Step {index + 1}
              </span>
            </div>
            <h3 className="mt-4 text-xl font-semibold text-slate-900">
              {step.title}
            </h3>
            <p className="mt-2 text-sm text-slate-600">{step.description}</p>
            <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-800">
              Pro Tip: {step.tip}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
