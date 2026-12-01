import type { ReactNode } from "react";
import { CheckList } from "@/components/content/CheckList";
import { DataTable } from "@/components/content/DataTable";
import { GuideCta } from "@/components/content/GuideCta";
import { TextLink } from "@/components/content/TextLink";
import { exampleBase } from "@/components/pricing/WorkedExamples";
import { hotelSendList } from "@/content/hotel";
import { aud, perHour, plans, pricing } from "@/data/pricing";
import { calculateQuote } from "@/lib/calculator";
import { formatMonthYearLong } from "@/lib/format";
import { credentials, location, offers } from "@/site.config";
import type { Guide } from "./types";

const H = ({ id, children }: { id: string; children: ReactNode }) => <h2 id={id}>{children}</h2>;

const m = pricing.market;
const checkedMonth = formatMonthYearLong(m.checkedOn);
const wwccUrl =
  credentials.find((c) => c.key === "wwcc")?.howToVerify.url ??
  "https://service.vic.gov.au/services/working-with-children-check-status-checker/home";

const hotelEvening = calculateQuote({ ...exampleBase, start: "18:00", end: "22:00", setting: "hotel" });
const hotelEveningTotal = hotelEvening.ok ? hotelEvening.total : plans.hotel.minHours * plans.hotel.ratePerHour;

const optionRows = [
  {
    header: "Hotel concierge",
    cells: [
      "Usually not until they arrive",
      "Ask the hotel; often not published",
      "Ask when you book your room",
      "Whoever is available",
    ],
  },
  {
    header: "Babysitting agency",
    cells: [
      "Sometimes a profile beforehand",
      `Hourly rate plus a booking or service fee`,
      "Extra fees are common for late notice",
      "Same sitter where possible",
    ],
  },
  {
    header: "App or platform",
    cells: [
      "You browse profiles and message",
      "Sitter's rate plus platform or membership fees",
      "Depends on who's free",
      "You choose, if they're free",
    ],
  },
  {
    header: "Independent sitter",
    cells: [
      "Yes, by video before you travel",
      "Hourly rate; often no booking fee",
      "Book early for weekends and events",
      "The same person, if they're free",
    ],
  },
];

function Body() {
  return (
    <>
      <H id="options">What are your options for a hotel babysitter?</H>
      <p>
        Whether you&apos;re in {location.city} for a wedding, a conference, the footy or a family holiday, there are
        four usual ways to get a sitter to your hotel room, serviced apartment or holiday rental:
      </p>
      <ul>
        <li>
          <strong>The hotel concierge.</strong> Some hotels will arrange a local babysitter if you ask ahead. Easy,
          but you usually won&apos;t know who&apos;s coming or the full price until you ask.
        </li>
        <li>
          <strong>A babysitting agency.</strong> The agency matches you with a sitter from its pool and adds a
          booking or service fee to each booking.
        </li>
        <li>
          <strong>An app or platform.</strong> You browse sitters, message them and book. Usually there&apos;s a
          membership or platform fee as well as the sitter&apos;s rate.
        </li>
        <li>
          <strong>An independent sitter.</strong> You deal with the sitter directly, can usually meet them by video
          before you travel, and often pay no booking fee.
        </li>
      </ul>
      <div className="not-prose">
        <DataTable
          caption="Ways to get a babysitter at your hotel"
          columns={["", "Meet them beforehand?", "Typical fees", "Notice needed", "Same sitter each night?"]}
          rows={optionRows}
          minWidth="48rem"
        />
      </div>

      <H id="cost">What does hotel babysitting cost in Melbourne?</H>
      <p>
        Melbourne agencies we checked in {checkedMonth} publish hourly rates of about{" "}
        {aud(m.agencyHourly.min)}–{aud(m.agencyHourly.max)}, plus a booking or service fee of roughly{" "}
        {aud(m.agencyBookingFee.min)}–{aud(m.agencyBookingFee.max)} per booking. Three-hour minimums are standard,
        and some providers charge extra for hotel parking, travel, public holidays or late-notice bookings. Prices
        change, so always ask for the total.
      </p>
      <p>Questions that get you a real number:</p>
      <ul>
        <li>What&apos;s the hourly rate, and how many children does it cover?</li>
        <li>Is there a booking, service or app fee on top?</li>
        <li>What&apos;s the minimum booking?</li>
        <li>Is hotel parking or travel included, or extra?</li>
        <li>Are public holidays, New Year&apos;s Eve or late finishes charged differently?</li>
        <li>What happens if our flight is delayed and we have to cancel?</li>
      </ul>
      <p>
        For comparison, my hotel and holiday-let rate is {perHour(plans.hotel.ratePerHour)} with a{" "}
        {plans.hotel.minHours}-hour minimum, with travel and up to {aud(pricing.hotelParkingIncludedUpTo)} of parking
        in central {location.city} included. A four-hour dinner out, 6 to 10pm with two children, comes to{" "}
        {aud(hotelEveningTotal)}.
      </p>
      <GuideCta
        compact
        title="Visiting soon? Check my dates"
        body="Tell me your dates, where you're staying and the children's ages. We have a video hello before you travel."
        primary={{ label: "Check my dates", href: "/book?type=booking&service=hotel_babysitting&plan=hotel" }}
        secondary={{ label: "See hotel babysitting", href: "/services/hotel-babysitting" }}
      />

      <H id="when-to-book">How far ahead should you book?</H>
      <p>
        As soon as your accommodation is booked. Hotel babysitting demand follows the visitors, so the busy times
        are predictable: Friday and Saturday nights, the school holidays, public holidays, New Year&apos;s Eve, and
        big event weeks like the tennis in January, the Grand Prix in autumn, the footy finals in September and
        Melbourne Cup week in November. Weddings and conferences cluster on the same weekends.
      </p>
      <ul>
        <li>
          <strong>Staying several nights?</strong> Book every evening you might want in one go, with the same sitter.
          It&apos;s easier to cancel one night than to find someone new mid-trip.
        </li>
        <li>
          <strong>Coming from overseas?</strong> Ask how you can pay before you arrive. Some local payment methods,
          like PayID, need an Australian bank account.
        </li>
        <li>
          <strong>Flights can change.</strong> Read the cancellation terms with delays in mind, and send the sitter
          your flight number so they know if you&apos;re running late.
        </li>
      </ul>

      <H id="checks">What should you check before you book?</H>
      <p>
        You can&apos;t pop round to meet a sitter when you live in another city or country, so do your checks before
        you arrive:
      </p>
      <ul>
        <li>
          <strong>Working with Children Check.</strong> These are state-based, so a sitter working in Victoria should
          hold a Victorian clearance. You can check one yourself in about 30 seconds on the{" "}
          <TextLink href={wwccUrl}>Service Victoria status checker</TextLink> with the first 8 characters of the card
          number and the sitter&apos;s surname.
        </li>
        <li>
          <strong>First aid.</strong> Ask which course and when. HLTAID012 (first aid in an education and care
          setting) covers CPR for babies and children, asthma and anaphylaxis.
        </li>
        <li>
          <strong>Who is actually coming.</strong> Ask for the sitter&apos;s name, then check their photo ID at the
          door.
        </li>
        <li>
          <strong>Insurance.</strong> Ask whether they have public liability insurance and if you can see the
          certificate of currency.
        </li>
        <li>
          <strong>The cancellation policy</strong>, in writing, before you pay.
        </li>
        <li>
          <strong>A video call.</strong> Even ten minutes lets you, and your children, see who&apos;s coming.
        </li>
      </ul>

      <H id="hotel-rules">What are the hotel&apos;s rules?</H>
      <p>Every hotel is different, so check these when you book your room:</p>
      <ul>
        <li>
          <strong>Visitors.</strong> Some hotels ask visitors to sign in at the front desk or be added to your
          booking. Tell the hotel your sitter is coming.
        </li>
        <li>
          <strong>Parking.</strong> Hotel parking in the city can be expensive. Ask whether your sitter&apos;s price
          includes it.
        </li>
        <li>
          <strong>Balconies.</strong> Keep balcony doors locked and move chairs and tables away from railings so
          children can&apos;t climb.
        </li>
        <li>
          <strong>Pools and spas.</strong> Decide in advance whether swimming is allowed. If it is, the sitter should
          be within arm&apos;s reach the whole time, as{" "}
          <TextLink href="https://www.royallifesaving.com.au/about/campaigns-and-programs/keep-watch/keep-watch-actions">
            Royal Life Saving&apos;s Keep Watch
          </TextLink>{" "}
          advises.
        </li>
        <li>
          <strong>Cots and safe sleep.</strong> Ask for a cot when you book. Babies should sleep on their back in a
          cot with a firm, flat mattress and nothing loose in it, following{" "}
          <TextLink href="https://rednose.org.au/article/red-nose-six-safe-sleep-recommendations">
            Red Nose safe sleep advice
          </TextLink>
          .
        </li>
        <li>
          <strong>In-room hazards.</strong> Kettles, blind cords, minibar snacks, and medicines or button batteries in
          your luggage: put them up high before you go out.
        </li>
      </ul>

      <H id="what-to-send">What should you send your sitter before you arrive?</H>
      <p>
        A short message a day or two before your stay means the evening starts calmly. Here&apos;s my list; it works
        for any sitter:
      </p>
      <div className="not-prose">
        <CheckList items={hotelSendList} columns={2} icon="clipboard" />
      </div>
      <p>
        Keep children&apos;s names and room numbers out of online forms. Send those privately once the booking is
        confirmed.
      </p>

      <H id="the-night">How do you make the night work?</H>
      <p>
        Children who are happy at home can still wobble in a strange room, especially with jet lag. A few things make
        a big difference:
      </p>
      <ul>
        <li>
          <strong>Overlap for a few minutes.</strong> Have the sitter arrive before you leave, so the children see you
          together and you can walk through the room and the routine.
        </li>
        <li>
          <strong>Bring home with you.</strong> Their own sleeping bag, pillowcase, comfort toy or night light. A white
          noise app helps with corridor noise.
        </li>
        <li>
          <strong>Keep the routine.</strong> Same bedtime order as at home: bath, teeth, stories, lights out.
        </li>
        <li>
          <strong>Tell them the plan.</strong> &quot;We&apos;re going to dinner and we&apos;ll be back after you&apos;re
          asleep&quot; is better than slipping out.
        </li>
        <li>
          <strong>Leave the essentials out.</strong> Pyjamas, nappies, milk, snacks, medicines and any action plans,
          all in one spot.
        </li>
      </ul>
      <p>
        Staying more than one night? Book the same sitter each time if you can. Children settle faster with a face
        they already know.
      </p>
    </>
  );
}

export const hotelGuide: Guide = {
  slug: "visiting-melbourne-with-kids-hotel-babysitting",
  title: "Visiting Melbourne With Kids: Hotel Babysitting",
  description:
    "How hotel babysitting works in Melbourne: your options, typical costs, what to check, and what to send your sitter before you arrive.",
  h1: "Visiting Melbourne with kids: how hotel babysitting works",
  shortTitle: "Hotel babysitting in Melbourne",
  topic: "travel",
  summary:
    "Coming to Melbourne for a wedding, a conference or a holiday and want a night out? Here's how to find a sitter for your hotel or holiday rental, what it typically costs, what to check, and what to send before you arrive.",
  quickAnswer: `You can book a hotel babysitter in Melbourne through your hotel's concierge, an agency, an app or directly with an independent sitter. Melbourne agencies we checked in ${checkedMonth} publish about ${aud(m.agencyHourly.min)}–${aud(m.agencyHourly.max)} an hour plus a booking fee. Whoever you choose, check their Victorian Working with Children Check online and send your routine before you arrive.`,
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
  readingMinutes: 7,
  toc: [
    { id: "options", title: "Your four options" },
    { id: "cost", title: "What it costs" },
    { id: "when-to-book", title: "When to book" },
    { id: "checks", title: "What to check" },
    { id: "hotel-rules", title: "Hotel rules" },
    { id: "what-to-send", title: "What to send your sitter" },
    { id: "the-night", title: "Making the night work" },
  ],
  Body,
  faqs: [
    {
      question: "How much does hotel babysitting cost in Melbourne?",
      answer: `Melbourne agencies we checked in ${checkedMonth} publish about ${aud(m.agencyHourly.min)}–${aud(m.agencyHourly.max)} an hour plus a booking or service fee of roughly ${aud(m.agencyBookingFee.min)}–${aud(m.agencyBookingFee.max)}. Ask whether parking and travel are included. My hotel rate is ${perHour(plans.hotel.ratePerHour)} with a ${plans.hotel.minHours}-hour minimum, with travel and up to ${aud(pricing.hotelParkingIncludedUpTo)} of parking included in central ${location.city}.`,
    },
    {
      question: "Do Melbourne hotels provide babysitters?",
      answer:
        "Some hotel concierges will arrange a local babysitter if you give them notice. Booking a sitter directly means you can meet them by video before you travel and know the total in advance.",
    },
    {
      question: "Is it safe to leave kids with a babysitter in a hotel?",
      answer:
        "It can be, if you check the basics: a current Victorian Working with Children Check you can look up yourself, first aid training, photo ID at the door, and a plan for the room (balcony doors locked, no pool unless you've agreed).",
    },
    {
      question: "Can a babysitter take my kids to the hotel pool?",
      answer:
        "Only if you've agreed it beforehand. If swimming is allowed, the sitter should stay within arm's reach of the children the whole time. If you're not sure, say no pool.",
    },
  ],
  sources: [
    { label: "Service Victoria: Working with Children Check status checker", url: wwccUrl },
    { label: "Victorian Government: Working with Children Check explained", url: "https://www.vic.gov.au/WWC-Check-explained" },
    { label: "training.gov.au: HLTAID012 Provide First Aid in an Education and Care Setting", url: "https://training.gov.au/Training/Details/HLTAID012" },
    { label: "Red Nose: Safe sleep recommendations", url: "https://rednose.org.au/article/red-nose-six-safe-sleep-recommendations" },
    { label: "Royal Life Saving: Keep Watch actions", url: "https://www.royallifesaving.com.au/about/campaigns-and-programs/keep-watch/keep-watch-actions" },
    { label: "Raising Children Network: Babysitters", url: "https://raisingchildren.net.au/grown-ups/work-child-care/nannies-and-babysitters/babysitters" },
  ],
  cta: {
    title: "Book before you arrive",
    body: `Hotel and holiday-let babysitting in central ${location.city}, with a ${offers.meetAndGreet.free ? "free " : ""}video hello before you travel.`,
    primary: { label: "Check my dates", href: "/book?type=booking&service=hotel_babysitting&plan=hotel" },
    secondary: { label: "See hotel babysitting", href: "/services/hotel-babysitting" },
  },
};
