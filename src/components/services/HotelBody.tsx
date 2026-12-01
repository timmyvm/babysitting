import { CheckList } from "@/components/content/CheckList";
import { Notice } from "@/components/content/Notice";
import { ServiceAreas } from "@/components/content/ServiceAreas";
import { Steps } from "@/components/content/Steps";
import { ArrowLink } from "@/components/content/TextLink";
import { exampleBase, WorkedExamples } from "@/components/pricing/WorkedExamples";
import { PlanCardView } from "@/components/PricingTable";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { hotelSendList } from "@/content/hotel";
import { aud, hotelParkingLine, paymentMethodsLine, planCards, plans, pricing, travelFeeApplies } from "@/data/pricing";
import { getCredentialStatuses } from "@/lib/credentials";
import { capabilities, location, offers } from "@/site.config";

const steps = [
  {
    title: "Tell me your dates",
    body: `Send your dates, the suburb you're staying in and the children's ages. I'll confirm personally${capabilities.replyWindowHours ? ` within ${capabilities.replyWindowHours} hours` : ""}.`,
  },
  {
    title: "Video hello before you travel",
    body: `About ${offers.meetAndGreet.minutes} minutes on video. You see who's coming, the children can say hi, and you can ask anything.`,
  },
  {
    title: "Send me the details",
    body: "Your hotel, routine, food and sleep set-up. The checklist below covers it all.",
  },
  {
    title: "I arrive early",
    body: "I sign in at the front desk if your hotel asks visitors to, and show you my photo ID at the door.",
  },
  {
    title: "Same sitter, every night",
    body: "Staying a few nights? If I'm free, it's me each time, which helps children settle in a new place.",
  },
];


/** /services/hotel-babysitting: the H2s from seo-geo.md §3. */
export async function HotelBody() {
  const { insurance } = await getCredentialStatuses();
  return (
    <>
      <Section
        id="how-it-works"
        title="How it works for visiting families"
        intro="You don't know anyone in Melbourne yet, so you meet me before you get here."
      >
        {!insurance.isVerified ? (
          <Notice tone="notice" className="mb-8">
            <strong className="font-semibold">Public liability insurance is still being arranged.</strong> Hotels and
            concierges often ask about it, so ask me where it&apos;s up to before you book. Until it&apos;s in place,
            I&apos;ll say so in writing before you confirm.
          </Notice>
        ) : null}
        <Steps steps={steps} columns={5} />
      </Section>

      <Section
        id="what-to-send"
        tone="alt"
        title="What to send me before you arrive"
        intro="A few details before your stay means the evening starts calmly instead of with twenty questions at the door."
      >
        <Card>
          <CheckList items={hotelSendList} columns={2} icon="clipboard" />
        </Card>
        <Notice className="mt-5" icon="lock">
          Please don&apos;t put room numbers or children&apos;s names in the booking form. I&apos;ll ask for what I
          need privately once we&apos;ve confirmed.
        </Notice>
      </Section>

      <Section
        id="where"
        title="Where I can come"
        intro={`Hotels, serviced apartments and holiday rentals in central ${location.city}. Further out, ask me and I'll tell you straight away.`}
      >
        <ServiceAreas show="hotels" />
      </Section>

      <Section
        id="parking-and-rules"
        tone="alt"
        title="Parking, travel and hotel rules"
        intro="No surprises on the night: here's what's included and how I work with your hotel."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <h3 className="text-title-3 font-semibold text-label">Travel and parking</h3>
            <CheckList
              className="mt-4"
              items={[
                `In central ${location.city}: ${hotelParkingLine.charAt(0).toLowerCase()}${hotelParkingLine.slice(1)}`,
                travelFeeApplies
                  ? `Outside my usual area there's a ${aud(pricing.travelFeeOutsideArea)} travel fee per booking.`
                  : "Staying further out? Ask me first and I'll tell you straight away.",
                "You see the total before you confirm. Nothing is added on the night.",
              ]}
            />
          </Card>
          <Card>
            <h3 className="text-title-3 font-semibold text-label">In your room</h3>
            <CheckList
              className="mt-4"
              icon="shield"
              items={[
                "I follow the hotel's visitor rules and sign in if asked.",
                "Balcony doors stay locked. Pools and spas only if we've agreed in writing.",
                "Babies sleep on their back in a cot with a firm, flat mattress and nothing loose in it.",
                "No guests, ever, and I don't open the door to anyone who isn't on your list.",
              ]}
            />
          </Card>
        </div>
      </Section>

      <Section
        id="pricing"
        title="Pricing for hotel bookings"
        intro={`Hotel and holiday-let bookings are ${aud(plans.hotel.ratePerHour)} an hour with a ${plans.hotel.minHours}-hour minimum, paid up front. Extra children and late finishes are priced as on my pricing page.`}
      >
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4">
            <PlanCardView plan={planCards.hotel} />
            <Notice icon="tag">{paymentMethodsLine}</Notice>
          </div>
          <div className="min-w-0">
            <WorkedExamples
              caption="Hotel babysitting worked examples"
              examples={[
                {
                  label: "Tuesday, 6–9pm, 1 child (4-hour minimum)",
                  input: { ...exampleBase, start: "18:00", end: "21:00", children: 1, setting: "hotel" },
                },
                {
                  label: "Saturday, 6–11pm, 2 children",
                  input: { ...exampleBase, start: "18:00", end: "23:00", setting: "hotel" },
                },
                {
                  label: "Friday, 7–11pm, 3 children",
                  input: { ...exampleBase, children: 3, setting: "hotel" },
                },
              ]}
            />
            <p className="mt-4 text-footnote text-label-tertiary">
              Paid before the booking. {pricing.cardPayments ? "Card, PayID or bank transfer, at the same price." : "PayID or bank transfer."}
            </p>
            <ArrowLink href="/pricing#calculator" className="mt-2">
              Work out your own total
            </ArrowLink>
          </div>
        </div>
      </Section>
    </>
  );
}
