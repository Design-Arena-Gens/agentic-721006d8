type Props = {
  items: string[];
};

export function Checklist({ items }: Props) {
  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-900/10">
      <header className="space-y-2 text-center sm:text-left">
        <p className="text-xs font-semibold uppercase tracking-wide text-purple-600">
          Control Review
        </p>
        <h2 className="text-2xl font-semibold text-slate-900">
          Final Quality Checklist
        </h2>
        <p className="text-sm text-slate-600">
          Tick through these control points before moving the entry forward for
          approval or locking the period.
        </p>
      </header>
      <ul className="mt-6 space-y-4">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 rounded-2xl border border-purple-100 bg-purple-50/60 p-4 text-sm text-slate-700"
          >
            <span className="mt-1 inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-purple-500 font-semibold text-white">
              ✓
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
