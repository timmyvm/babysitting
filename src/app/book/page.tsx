import Link from "next/link";
import { Suspense } from "react";
import { RequestForm, type RequestInitial } from "@/components/forms/RequestForm";
import { Icon } from "@/components/icons";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Section";
import { noFeesLine, perHour, pricing, rates } from "@/data/pricing";
import { parseOfferParam, parsePlanParam, parseServiceParam, parseTypeParam } from "@/lib/booking-options";
import { isIsoDate, parseTime } from "@/lib/calculator";
import { isEmailConfigured, isSupabaseConfigured } from "@/lib/env";
import { pageMetadata } from "@/lib/metadata";
import { capabilities, contact, hasContact, offers, serviceAreaLine } from "@/site.config";

export const metadata = pageMetadata({
  title: "Book a Babysitter in Melbourne",
  description:
    "Request a babysitting booking with Melody in a few minutes. Share your dates, suburb and children's ages, and she'll confirm with you personally.",
  path: "/book",
});

type SearchParams = Record<string, string | string[] | undefined>;

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

/** Turns ?type=&service=&plan=&date=&start=&hours=&children= into safe initial values. */
function initialFromParams(sp: SearchParams): RequestInitial {
  const date = first(sp.date);
  const start = first(sp.start);
  const hours = Number(first(sp.hours));
  const children = Number(first(sp.children));
  const plan = parsePlanParam(first(sp.plan));
  const service = parseServiceParam(first(sp.service));
  return {
    type: parseTypeParam(first(sp.type)) ?? (plan && !service ? "membership" : "booking"),
    service,
    plan,
    date: date && isIsoDate(date) ? date : undefined,
    start: start && parseTime(start) !== null && /^\d{2}:(00|30)$/.test(start) ? start : undefined,
    hours: Number.isFinite(hours) && hours > 0 ? hours : undefined,
    children: Number.isInteger(children) && children >= 1 && children <= 4 ? children : undefined,
    offer: parseOfferParam(first(sp.offer)),
  };
}

/**
 * "open": requests arrive somewhere (Supabase or email), or the fallback can
 * hand them to Melody's email or phone.
 * "preview": nothing is set up, outside a production deploy: show the form
 * with a notice so it can be reviewed.
 * "closed": nothing is set up on a production deploy (the launch checks
 * normally stop that build): hide the form so no parent fills it in for nothing.
 */
function formMode(): "open" | "preview" | "closed" {
  if (isSupabaseConfigured() || isEmailConfigured() || hasContact) return "open";
  return process.env.VERCEL_ENV === "production" ? "closed" : "preview";
}

async function RequestFormFromParams({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const sp = await searchParams;
  return <RequestForm initial={initialFromParams(sp)} preview={formMode() === "preview"} />;
}

function BookingClosed() {
  return (
    <div className="space-y-4 text-body text-label-secondary">
      <p className="text-title-3 font-semibold text-label">Online booking opens soon.</p>
      <p>
        I&apos;m finishing my checks before I take bookings, so this form isn&apos;t switched on yet. Nothing you
        type here would reach me, so I&apos;ve hidden it.
      </p>
      <p>
        Meanwhile, you can see{" "}
        <Link href="/pricing" className="font-semibold text-accent-text underline underline-offset-2">
          every price
        </Link>{" "}
        and{" "}
        <Link href="/safety" className="font-semibold text-accent-text underline underline-offset-2">
          how I keep children safe
        </Link>
        .
      </p>
    </div>
  );
}

function FormSkeleton() {
  return (
    <div aria-hidden="true" className="space-y-6">
      <div className="h-14 animate-pulse rounded-[0.875rem] bg-fill" />
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className="space-y-2">
          <div className="h-4 w-32 animate-pulse rounded bg-fill" />
          <div className="h-12 animate-pulse rounded-field bg-fill" />
        </div>
      ))}
    </div>
  );
}

const replyLine = capabilities.replyWindowHours ? ` within ${capabilities.replyWindowHours} hours` : "";

const nextSteps = [
  {
    title: "I reply personally",
    body: `I'll check my calendar and reply${replyLine}${contact.email ? ` from ${contact.email}` : ""} to confirm the details and the price.`,
  },
  {
    title: offers.meetAndGreet.free ? "We meet first, free" : "We meet first",
    body: `A ${offers.meetAndGreet.minutes}-minute video hello before your first booking, or in person when I arrive ${offers.meetAndGreet.minutes} minutes early for it. No obligation.`,
  },
  {
    title: "We confirm in writing",
    body: "You get the date, times and total in writing. Nothing is charged until then.",
  },
];

export default function BookPage({ searchParams }: PageProps<"/book">) {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Book", path: "/book" }]}
        eyebrow="Book"
        title="Check Melody's availability"
        intro={`Tell me your dates, suburb and children's ages, and I'll reply personally${replyLine} to confirm. It's ${perHour(rates.standard)} for up to ${pricing.childrenIncluded} children. ${noFeesLine} New families start with a ${offers.meetAndGreet.free ? "free " : ""}${offers.meetAndGreet.minutes}-minute video hello, and nothing is booked or charged until we've both confirmed.`}
      />

      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          <section aria-labelledby="form-title">
            <h2 id="form-title" className="mb-6 text-title-2 font-semibold text-label">
              Tell me about your booking
            </h2>
            <Card className="sm:p-9">
              {formMode() === "closed" ? (
                <BookingClosed />
              ) : (
                <Suspense fallback={<FormSkeleton />}>
                  <RequestFormFromParams searchParams={searchParams} />
                </Suspense>
              )}
            </Card>
          </section>

          <aside className="space-y-10 lg:pt-14">
            <section aria-labelledby="next-title">
              <h2 id="next-title" className="text-title-3 font-semibold text-label">
                What happens next
              </h2>
              <ol className="mt-4 space-y-4">
                {nextSteps.map((step, i) => (
                  <li key={step.title} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-footnote font-semibold text-accent-text"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-callout font-semibold text-label">{step.title}</h3>
                      <p className="mt-0.5 text-footnote text-label-secondary">{step.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="talk-title">
              <h2 id="talk-title" className="text-title-3 font-semibold text-label">
                Prefer to talk first?
              </h2>
              {contact.phone || contact.email ? (
                <ul className="mt-3 space-y-1 text-callout">
                  {contact.phone ? (
                    <li>
                      <a
                        href={`tel:${contact.phone.replace(/\s/g, "")}`}
                        className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent-text"
                      >
                        <Icon name="phone" className="size-4" />
                        {contact.phone}
                      </a>
                    </li>
                  ) : null}
                  {contact.email ? (
                    <li>
                      <a
                        href={`mailto:${contact.email}`}
                        className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent-text"
                      >
                        <Icon name="mail" className="size-4" />
                        {contact.email}
                      </a>
                    </li>
                  ) : null}
                </ul>
              ) : (
                <p className="mt-3 text-callout text-label-secondary">
                  Choose &ldquo;{offers.meetAndGreet.free ? "Free video hello" : "Video hello"}&rdquo; above
                  and I&apos;ll arrange a quick video chat before anything else.
                </p>
              )}
              {capabilities.replyWindowHours ? (
                <p className="mt-2 text-footnote text-label-tertiary">
                  I reply within {capabilities.replyWindowHours} hours.
                </p>
              ) : null}
              {serviceAreaLine() ? (
                <p className="mt-2 text-footnote text-label-tertiary">{serviceAreaLine()}.</p>
              ) : null}
            </section>

            <section aria-labelledby="privacy-title" className="rounded-card bg-canvas-alt p-6">
              <h2 id="privacy-title" className="flex items-center gap-2 text-title-3 font-semibold text-label">
                <Icon name="lock" className="size-5 text-accent-text" />
                How your details are used
              </h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-footnote text-label-secondary">
                <li>Only to reply to you and arrange care. Never sold, shared or used for advertising.</li>
                <li>I ask for children&apos;s ages, not names. Names, routines and medical details come later, privately, at the handover.</li>
                <li>Stored securely, and deleted when you ask.</li>
              </ul>
              <Link
                href="/privacy"
                className="mt-3 inline-flex min-h-11 items-center gap-1 text-footnote font-semibold text-accent-text underline-offset-4 hover:underline"
              >
                Read the privacy policy
                <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
              </Link>
            </section>
          </aside>
        </div>
      </Container>
    </>
  );
}
