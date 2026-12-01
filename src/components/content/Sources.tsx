import { Icon } from "@/components/icons";

export interface Source {
  label: string;
  url: string;
  /** e.g. "checked 1 Dec 2026" */
  note?: string;
}

/** A list of official sources, opened in a new tab. */
export function Sources({ sources, title = "Sources", headingId }: { sources: Source[]; title?: string; headingId?: string }) {
  return (
    <section aria-labelledby={headingId} className="rounded-card bg-canvas-alt p-6 sm:p-7">
      <h2 id={headingId} className="text-title-3 font-semibold text-label">
        {title}
      </h2>
      <ul className="mt-4 space-y-2 text-callout">
        {sources.map((s) => (
          <li key={s.url} className="flex gap-2">
            <Icon name="external" className="mt-1 size-4 shrink-0 text-label-tertiary" />
            <span>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-text underline-offset-4 hover:underline"
              >
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              {s.note ? <span className="text-label-tertiary"> · {s.note}</span> : null}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
