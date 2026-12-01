import { CheckList } from "@/components/content/CheckList";
import { Steps } from "@/components/content/Steps";
import { ArrowLink } from "@/components/content/TextLink";
import { exampleBase, WorkedExamples } from "@/components/pricing/WorkedExamples";
import { PricingTable } from "@/components/PricingTable";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { aud, isDateNightClubFull, perHour, plans, pricing, rates } from "@/data/pricing";
import { numberWord } from "@/lib/format";

const steps = [
  {
    title: "Handover at the door",
    body: "I arrive about 10 minutes early to go over tonight: dinner, any medicines (in writing), bedtime and when you'll be home.",
  },
  {
    title: "Dinner and play",
    body: "Dinner you've left or a simple kids' meal, then play: games, books, building, whatever they're into.",
  },
  {
    title: "Bath and teeth",
    body: "If you'd like a bath, I stay right beside it the whole time and empty it straight after.",
  },
  {
    title: "Stories and lights out",
    body: "Your bedtime order, your comfort items, your words. I let you know when they're asleep.",
  },
  {
    title: "Quiet checks",
    body: "I check on sleeping children at the times we agree, and tidy up the kids' mess.",
  },
  {
    title: "Your note",
    body: "When you're home you get a short note: what they ate, when they slept and anything you should know.",
  },
];

/** /services/date-night: the H2s from seo-geo.md §3. */
export function DateNightBody() {
  return (
    <>
      <Section
        id="evening"
        title="What an evening with me looks like"
        intro="Every family's night is a little different. This is the shape most evenings take, and we set yours together in the handover."
      >
        <Steps steps={steps} columns={3} />
      </Section>

      <Section
        id="bedtime"
        tone="alt"
        title="Your bedtime routine, kept"
        intro="Your routine, not mine. Children settle best when the night goes the way it always does, so I follow your order of things and your house rules."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <Card>
            <h3 className="text-title-3 font-semibold text-label">What we write down first</h3>
            <CheckList
              className="mt-4"
              items={[
                "Dinner, snacks and anything that's off-limits",
                "Bath or no bath, teeth, stories and lights-out time",
                "Comfort items, night lights and how they like to be settled",
                "Screen rules, if any",
                "What helps when they're upset, and what doesn't",
                "How often you'd like updates",
              ]}
            />
          </Card>
          <Card>
            <h3 className="text-title-3 font-semibold text-label">Rules I keep every night</h3>
            <CheckList
              className="mt-4"
              icon="shield"
              items={[
                "Babies sleep on their back in their own cot, with nothing loose in it (Red Nose safe sleep).",
                "I never leave a bath, even for a second.",
                "My phone is for your updates and emergencies, not scrolling.",
                "Medicines only with your written instructions, and I note every dose.",
                "I don't open the door to anyone who isn't on your list.",
              ]}
            />
          </Card>
        </div>
      </Section>

      <Section
        id="regular"
        title="Regular date nights"
        intro={`The Date Night Club is for parents who want a standing night out. You pay monthly, use your hours any day from 7am to midnight, and get first pick of Friday and Saturday nights, up to ${pricing.memberships.priorityWeeksAhead} weeks ahead.`}
      >
        <PricingTable planIds={["dnc_monthly", "dnc_fortnightly"]} columns={2} />
        <p className="mt-6 text-callout text-label-secondary">
          There are only so many Friday and Saturday nights in a month, so I keep the club to{" "}
          {pricing.memberships.dateNightClubCap} families.
          {isDateNightClubFull ? " It's full right now, and you can join the membership waitlist." : ""} If I
          can&apos;t offer you a suitable time in a month, your hours roll over or I refund them, your choice.
        </p>
      </Section>

      <Section
        id="pricing"
        tone="alt"
        title="Evening pricing"
        intro={`${perHour(rates.standard)} until midnight for up to ${numberWord(pricing.childrenIncluded)} children, then ${perHour(rates.afterMidnight)} after midnight. Members pay ${perHour(rates.member)} for extra hours. These totals come straight from my price list.`}
      >
        <WorkedExamples
          caption="Date night worked examples"
          examples={[
            { label: "Saturday, 7–11pm, 2 children", input: exampleBase },
            { label: "Friday, 7pm to 12:30am, 3 children", input: { ...exampleBase, end: "00:30", children: 3 } },
            { label: "Weeknight, 6–9pm, 1 child", input: { ...exampleBase, start: "18:00", end: "21:00", children: 1 } },
          ]}
        />
        <p className="mt-4 text-footnote text-label-tertiary">
          New Year&apos;s Eve from 5pm is {perHour(rates.peak)}. The Monthly Date Night plan works out at{" "}
          {aud(plans.dnc_monthly.price / plans.dnc_monthly.hours)} an hour.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-6">
          <ArrowLink href="/pricing#calculator">Work out your own total</ArrowLink>
          <ArrowLink href="/pricing">Full price list</ArrowLink>
        </div>
      </Section>
    </>
  );
}
