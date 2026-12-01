import { aud } from "@/data/pricing";
import { calculateQuote, type QuoteInput } from "@/lib/calculator";

/** Base input for worked examples: an ordinary day, two children, at home. */
export const exampleBase: QuoteInput = {
  date: "",
  start: "19:00",
  end: "23:00",
  children: 2,
  secondFamily: false,
  setting: "home",
  shortNotice: false,
  member: false,
  foundingFirstBooking: false,
  outsideArea: false,
};

export interface WorkedExample {
  label: string;
  input: QuoteInput;
}

/**
 * Worked totals priced live by the calculator, so they can never drift from
 * the price list (seo-geo.md §3: "3-hour date night = 3 × $40 = $120").
 * Below `sm` each example is a stacked row with the total on the right, so the
 * number parents care about is never off-screen; wider screens get a table.
 */
export function WorkedExamples({ examples, caption }: { examples: WorkedExample[]; caption: string }) {
  const rows = examples
    .map(({ label, input }) => ({ label, q: calculateQuote(input) }))
    .filter((r): r is { label: string; q: Extract<ReturnType<typeof calculateQuote>, { ok: true }> } => r.q.ok);
  const addsUp = (q: (typeof rows)[number]["q"]) =>
    q.lines
      .map((l) => `${l.label}${l.amount < 0 && !l.label.includes(aud(-l.amount)) ? ` (−${aud(-l.amount)})` : ""}`)
      .join(" + ");

  return (
    <>
      <ul className="divide-y divide-separator rounded-card bg-surface shadow-card sm:hidden" aria-label={caption}>
        {rows.map(({ label, q }) => (
          <li key={label} className="px-5 py-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-medium text-label">{label}</span>
              <span className="text-title-3 font-semibold text-label tabular-nums">{aud(q.total)}</span>
            </div>
            <p className="mt-1 text-footnote text-label-secondary">{addsUp(q)}</p>
          </li>
        ))}
      </ul>
      <div className="relative hidden overflow-x-auto rounded-card bg-surface shadow-card sm:block">
        <table className="w-full text-left text-callout">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-fill/60 text-footnote font-semibold text-label-secondary">
            <tr>
              <th scope="col" className="px-5 py-3 sm:pl-7">
                Booking
              </th>
              <th scope="col" className="px-5 py-3">
                How it adds up
              </th>
              <th scope="col" className="px-5 py-3 text-right sm:pr-7">
                Total
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-separator">
            {rows.map(({ label, q }) => (
              <tr key={label}>
                <th scope="row" className="px-5 py-4 font-medium text-label sm:pl-7">
                  {label}
                </th>
                <td className="px-5 py-4 text-label-secondary">{addsUp(q)}</td>
                <td className="px-5 py-4 text-right font-semibold text-label tabular-nums sm:pr-7">{aud(q.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
