import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

/** A calm, deep-teal call-to-action panel. Same colours in light and dark mode. */
export function CtaBanner({
  title,
  body,
  primary,
  secondary,
  note,
}: {
  title: ReactNode;
  body?: ReactNode;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  note?: ReactNode;
}) {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-[linear-gradient(135deg,#0a5c53_0%,#0a7468_55%,#128a7c_100%)] px-6 py-14 text-center text-white shadow-raised sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-white/10 blur-3xl"
          />
          <h2 className="relative mx-auto max-w-2xl text-title-2 font-semibold sm:text-title-1">{title}</h2>
          {body ? <div className="relative mx-auto mt-4 max-w-xl text-body text-white/85">{body}</div> : null}
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={primary.href} variant="inverse" size="lg">
              {primary.label}
            </ButtonLink>
            {secondary ? (
              <ButtonLink href={secondary.href} size="lg" variant="inverseGhost">
                {secondary.label}
              </ButtonLink>
            ) : null}
          </div>
          {note ? <p className="relative mt-6 text-footnote text-white/80">{note}</p> : null}
        </div>
      </Container>
    </section>
  );
}
