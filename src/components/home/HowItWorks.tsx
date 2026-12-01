import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { getCredentialStatuses } from "@/lib/credentials";
import { offers } from "@/site.config";

export async function HowItWorks() {
  const c = await getCredentialStatuses();
  const checkLine = c.wwcc.isVerified
    ? "You can check my ID and Working with Children Check, and I meet the kids."
    : "You'll check my ID and WWC Check before the first booking, and I meet the kids.";

  const steps = [
    {
      title: "Tell me your dates",
      body: "Send your dates, suburb and children's ages (no names needed). You see an estimate straight away, and I reply personally.",
    },
    {
      title: offers.meetAndGreet.free ? "Meet me first, free" : "Meet me first",
      body: `A ${offers.meetAndGreet.minutes}-minute video hello, or in person when I arrive ${offers.meetAndGreet.minutes} minutes early for your first booking. ${checkLine}`,
    },
    {
      title: "We write the handover together",
      body: "Your routine, food, allergies and action plans, emergency contacts and house rules. Everything extra is off unless you say yes.",
    },
    {
      title: "Enjoy your time out",
      body: "I arrive a little early for a quick catch-up, keep you posted the way you like, and leave a short note on how it went.",
    },
  ];

  return (
    <Section
      id="how-it-works"
      eyebrow="Simple and personal"
      title="How booking works"
      intro="No app, no agency, no stranger at the door. Just four steps, and nothing is booked or charged until we've both confirmed."
    >
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <li key={step.title} className="relative rounded-card bg-surface p-6 shadow-card sm:p-7">
            <span
              aria-hidden="true"
              className="flex size-9 items-center justify-center rounded-full bg-accent text-callout font-semibold text-on-accent"
            >
              {i + 1}
            </span>
            <h3 className="mt-4 text-title-3 font-semibold text-label">
              <span className="sr-only">Step {i + 1}: </span>
              {step.title}
            </h3>
            <p className="mt-2 text-callout text-label-secondary">{step.body}</p>
          </li>
        ))}
      </ol>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/book?type=booking" chevron>
          Check my dates
        </ButtonLink>
        <ButtonLink href="/book?type=meet_and_greet" variant="secondary">
          {offers.meetAndGreet.free ? "Free video hello first" : "Video hello first"}
        </ButtonLink>
      </div>
    </Section>
  );
}
