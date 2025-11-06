import type { LedgerRow } from "@/data/journalEntry";

type Props = {
  rows: LedgerRow[];
};

export function LedgerExample({ rows }: Props) {
  return (
    <section className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 p-8 shadow-lg shadow-indigo-200/40">
      <header className="space-y-3 text-center sm:text-left">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-600">
          Hands-on Example
        </p>
        <h2 className="text-3xl font-semibold text-slate-900">
          Sample Journal Entry
        </h2>
        <p className="text-base text-slate-700">
          Explore a cash receipt posted against an open customer invoice. The
          format mirrors the lecture so you can map each data point back to your
          own general journal template.
        </p>
      </header>

      <div className="mt-6 overflow-hidden rounded-2xl border border-indigo-100 bg-white">
        <div className="grid grid-cols-12 bg-indigo-900 px-6 py-3 text-xs font-semibold uppercase tracking-widest text-indigo-100">
          <span className="col-span-5">Account</span>
          <span className="col-span-3 text-right">Debit</span>
          <span className="col-span-3 text-right">Credit</span>
          <span className="col-span-1 text-right">Ref</span>
        </div>
        <ul className="divide-y divide-indigo-100">
          {rows.map((row, index) => (
            <li
              key={`${row.account}-${index}`}
              className="grid grid-cols-12 px-6 py-4 text-sm text-slate-800"
            >
              <span className="col-span-5 font-medium">{row.account}</span>
              <span className="col-span-3 text-right tabular-nums">
                {row.debit ?? "—"}
              </span>
              <span className="col-span-3 text-right tabular-nums">
                {row.credit ?? "—"}
              </span>
              <span className="col-span-1 text-right text-xs uppercase tracking-wide text-slate-400">
                {index < 2 ? "INV-2045" : "—"}
              </span>
              <div className="col-span-12 pt-2 text-xs text-slate-500">
                {row.note}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
