import { CheckList } from "@/components/content/CheckList";
import { Steps } from "@/components/content/Steps";
import { ArrowLink } from "@/components/content/TextLink";
import { PricingTable } from "@/components/PricingTable";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { aud, plans, pricing, rates } from "@/data/pricing";
import { numberWord } from "@/lib/format";
import { capabilities } from "@/site.config";

const p = plans.after_school;
const exampleAfternoons = 3;
const weekly = exampleAfternoons * p.pricePerAfternoon;
const casualWeekly = exampleAfternoons * p.hoursPerAfternoon * rates.standard;

const steps = [
  {
    title: capabilities.schoolPickupOnFoot ? "Pick-up or arrival" : "Arrival",
    body: capabilities.schoolPickupOnFoot
      ? "I collect them from school or kinder on foot or by public transport, or meet them at home."
      : "I'm at your home when the children get back.",
  },
  { title: "Afternoon tea", body: "Something from what you've left, and a chat about the day." },
  { title: "Homework and reading", body: "Reading, spelling and whatever the school has set, the way you like it done." },
  { title: "Play", body: "Outside if the weather's kind, or a quiet activity if it's been a big day." },
  {
    title: "Dinner prep and handover",
    body: "Dinner started or ready as agreed, bath if you'd like, and a short note when you walk in.",
  },
];

/** /services/after-school: the H2s from seo-geo.md §3. */
export function AfterSchoolBody() {
  return (
    <>
      <Section
        id="afternoon"
        title="A typical afternoon"
        intro="Afternoons work best when they're predictable. Same person, same rhythm, and your rules."
      >
        <Steps steps={steps} columns={5} />
      </Section>

      {capabilities.schoolPickupOnFoot ? (
        <Section
          id="pick-ups"
          tone="alt"
          title="School pick-ups"
          intro="I can collect children from school or kinder on foot or by public transport, if it's close enough to get everyone home safely."
        >
          <Card className="max-w-3xl">
            <CheckList
              items={[
                "You add me to the school or kinder's list of people allowed to collect your children.",
                "I text you when we leave and when we're home.",
                "Walks and public transport only, with your OK.",
                capabilities.drivesChildren
                  ? "Driving only as agreed in writing, using your correctly fitted car seats."
                  : "I don't drive children unless we've agreed it in writing, using your correctly fitted car seats, as Victorian law requires for under-7s.",
              ]}
            />
          </Card>
        </Section>
      ) : null}

      <Section
        id="weekly-spots"
        tone={capabilities.schoolPickupOnFoot ? "default" : "alt"}
        title="Weekly spots"
        intro="I can only be in one place at 3pm, so after-school spots are limited. Tell me the afternoons you need and I'll tell you honestly what's free."
      >
        <Card tone="plain" className="max-w-3xl">
          <h3 className="text-title-3 font-semibold text-label">How After-School Regular works</h3>
          <CheckList
            className="mt-4"
            items={[
              `${p.minAfternoons} to ${p.maxAfternoons} afternoons a week, ${p.hoursPerAfternoon} hours each`,
              "Term time only. It pauses in the Victorian school holidays, when you can book Holiday Days instead.",
              "Not charged on public holidays or on any day I cancel",
              `Billed ${p.billing} in advance`,
              `${p.noticeWeeks} weeks' notice to change or stop`,
            ]}
          />
        </Card>
      </Section>

      <Section
        id="pricing"
        tone={capabilities.schoolPickupOnFoot ? "alt" : "default"}
        title="Pricing for regular care"
        intro={`Regular afternoons are ${aud(rates.afterSchoolRegular)} an hour instead of ${aud(rates.standard)}. For example, ${exampleAfternoons} afternoons a week costs ${exampleAfternoons} × ${aud(p.pricePerAfternoon)} = ${aud(weekly)} a week (${aud(weekly * 2)} a fortnight), compared with ${aud(casualWeekly)} a week booked casually.`}
      >
        <PricingTable planIds={["after_school", "casual"]} columns={2} />
        <p className="mt-6 text-footnote text-label-tertiary">
          Up to {numberWord(pricing.childrenIncluded)} children included; each extra child is {aud(pricing.extraChildPerHour)}/hr.
        </p>
        <ArrowLink href="/pricing#calculator" className="mt-2">
          Compare plans for your family
        </ArrowLink>
      </Section>
    </>
  );
}
