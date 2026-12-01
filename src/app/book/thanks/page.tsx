import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { ShareCard } from "@/components/thanks/ShareCard";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Section";
import { aud, isDateNightClubFull, plans, pricing } from "@/data/pricing";
import { parsePlanParam, parseServiceParam, parseTypeParam } from "@/lib/booking-options";
import { pageMetadata } from "@/lib/metadata";
import { capabilities, contact, offers } from "@/site.config";

export const metadata = pageMetadata({
  title: "Thanks, your request is in",
  description: "Thanks for your babysitting request. Melody will reply personally to confirm the details.",
  path: "/book/thanks",
  noIndex: true,
});

interface Step {
  icon: IconName;
  title: string;
  body: ReactNode;
}

const replyFrom = contact.email
  ? `Watch for a reply from ${contact.email}, and check your spam folder if you don't see it.`
  : "Watch for my reply by email or text, and check your spam folder if you don't see it.";

const link = (href: string, label: string) => (
  <Link href={href} className="font-semibold text-accent-text underline underline-offset-2">
    {label}
  </Link>
);

function stepsFor(type: string, service?: string, plan?: string): Step[] {
  const videoHello: Step = {
    icon: "chat",
    title: offers.meetAndGreet.free ? "A free video hello first" : "A video hello first",
    body: contact.meetAndGreetCalendarUrl ? (
      <>
        About {offers.meetAndGreet.minutes} minutes, no obligation.{" "}
        <a
          href={contact.meetAndGreetCalendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-accent-text underline underline-offset-2"
        >
          Pick a time that suits you
        </a>
        .
      </>
    ) : (
      `About ${offers.meetAndGreet.minutes} minutes, no obligation. I'll suggest a couple of times when I reply.`
    ),
  };

  if (type === "waitlist") {
    return [
      {
        icon: "bed",
        title: "You're on the list",
        body: "Overnight and live-in care isn't available yet and I can't promise when it will be. You'll hear before anyone else.",
      },
      {
        icon: "plane",
        title: "Meanwhile, daytime help for your trip",
        body: (
          <>
            Week Away ({aud(plans.week_away.price)}) or Fortnight Away ({aud(plans.fortnight_away.price)}) gives
            whoever&apos;s minding the children regular breaks. {link("/services/holiday-cover#packages", "See how it works")}
          </>
        ),
      },
    ];
  }

  if (type === "membership") {
    if (plan === "gift_date_night") {
      return [
        {
          icon: "gift",
          title: "Your gift voucher",
          body: `I'll confirm, send payment details, then email the voucher with its ${pricing.giftVoucher.expiryYears}-year expiry date printed on it.`,
        },
      ];
    }
    return [
      {
        icon: "calendar",
        title: "I check I can really give you the times",
        body: "Before anything is charged, I make sure I can offer the nights or afternoons you need.",
      },
      {
        icon: "tag",
        title: "What billing looks like",
        body:
          plan === "after_school"
            ? `After-School Regular is billed ${plans.after_school.billing} in advance, with ${plans.after_school.noticeWeeks} weeks' notice to change.`
            : plan?.startsWith("pack_")
              ? `Hour Packs are paid up front and valid ${plans.pack_10.validMonths} months. Your hours balance is on every receipt.`
              : "The Date Night Club is billed monthly in advance. Cancel any time before your next billing date, no exit fees.",
      },
      videoHello,
    ];
  }

  if (type === "meet_and_greet") {
    return [
      videoHello,
      {
        icon: "list",
        title: "Bring your questions",
        body: <>Anything at all. My {link("/safety#questions-to-ask", "questions to ask any babysitter")} are a good start.</>,
      },
    ];
  }

  if (service === "holiday_cover") {
    return [
      {
        icon: "chat",
        title: "Next: a free plan call",
        body: `${offers.meetAndGreet.minutes} minutes on video. Have your flight dates and the carers' availability handy.`,
      },
      {
        icon: "clipboard",
        title: "Start the handover pack",
        body: <>Routines, contacts and the medical checklist, filled in together. {link("/printables/handover-pack", "Open the printable pack")}</>,
      },
      {
        icon: "moon",
        title: "A trial run before you fly",
        body: "One paid session while you're still home, like a date night, so the children and the carers get to know me.",
      },
    ];
  }

  if (service === "hotel_babysitting") {
    return [
      {
        icon: "lock",
        title: "Don't send your room number yet",
        body: "I'll ask for what I need privately once we've confirmed.",
      },
      videoHello,
    ];
  }

  const steps: Step[] = [
    videoHello,
    {
      icon: "list",
      title: "Start thinking about your routine",
      body: "Bedtimes, food, allergies and emergency contacts. We'll write it down together.",
    },
  ];
  if (!isDateNightClubFull) {
    steps.push({
      icon: "moon",
      title: "Going out monthly?",
      body: (
        <>
          The Date Night Club is {aud(plans.dnc_monthly.price)} for {plans.dnc_monthly.hours} hours a month, capped
          at {pricing.memberships.dateNightClubCap} families. {link("/pricing#plans", "See the plans")}
        </>
      ),
    });
  }
  return steps;
}

async function NextSteps({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const type = parseTypeParam(first(sp.type)) ?? "booking";
  const steps = stepsFor(type, parseServiceParam(first(sp.service)), parsePlanParam(first(sp.plan)));

  return (
    <ul className="mt-4 space-y-5 text-callout">
      {steps.map((step) => (
        <li key={step.title} className="flex gap-3">
          <Icon name={step.icon} className="mt-0.5 size-5 shrink-0 text-accent-text" />
          <span className="text-label-secondary">
            <strong className="block font-semibold text-label">{step.title}</strong>
            {step.body}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function ThanksPage({ searchParams }: PageProps<"/book/thanks">) {
  return (
    <Container width="narrow" className="py-16 sm:py-24">
      <div className="text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent-soft text-accent-text">
          <Icon name="checkCircle" className="size-8" />
        </span>
        <h1 className="mt-6 text-title-1 font-semibold text-label sm:text-display">Thanks, your request is in</h1>
        <p className="mx-auto mt-5 max-w-xl text-body text-label-secondary sm:text-[1.1875rem]">
          I&apos;ll read it myself and reply personally
          {capabilities.replyWindowHours ? ` within ${capabilities.replyWindowHours} hours` : ""}. {replyFrom} Nothing
          is booked or charged until we&apos;ve both said yes.
        </p>
      </div>

      <Card className="mt-12 sm:p-9">
        <h2 className="text-title-3 font-semibold text-label">What happens next</h2>
        <Suspense fallback={<div className="mt-4 h-24 animate-pulse rounded-tile bg-fill" aria-hidden="true" />}>
          <NextSteps searchParams={searchParams} />
        </Suspense>
        {contact.phone || contact.email ? (
          <p className="mt-6 text-callout">
            <a
              href="/melody.vcf"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-accent-text underline-offset-4 hover:underline"
            >
              <Icon name="phone" className="size-4" />
              Save my number to your contacts
            </a>
          </p>
        ) : null}
      </Card>

      <div className="mt-6">
        <ShareCard />
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <ButtonLink href="/safety" chevron>
          Safety and checks
        </ButtonLink>
        <ButtonLink href="/pricing" variant="secondary">
          Prices and policies
        </ButtonLink>
      </div>
    </Container>
  );
}
