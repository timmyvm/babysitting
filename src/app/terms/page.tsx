import Link from "next/link";
import { DraftNotice } from "@/components/content/Notice";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/ui/Section";
import {
  addOns,
  aud,
  gstLine,
  minimumBookingSentence,
  perHour,
  plans,
  policies,
  pricing,
  rates,
} from "@/data/pricing";
import { formatLongDate, numberWord } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { brand, location, melody, offers, seo } from "@/site.config";

export const metadata = pageMetadata({
  title: "Booking Terms",
  description:
    "Plain-English booking terms for Melody's Babysitting: prices, minimum bookings, payment, cancellations, plans, packages and your consumer rights.",
  path: "/terms",
});

const updated = formatLongDate(seo.contentUpdated);
const policy = (title: string) => policies.find((p) => p.title === title)?.body ?? "";
const m = pricing.memberships;
const f = offers.foundingFamilies;

/**
 * Booking terms in plain English, built from the pricing config so they
 * always match the prices page. DRAFT: have them reviewed before launch
 * (pricing.md §3.10: unfair contract terms, subscriptions, gift cards).
 */
export default function TermsPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Terms", path: "/terms" }]}
        eyebrow="Terms"
        title="Booking terms"
        intro={
          <p>
            The deal between us, in plain English. Nothing is booked until we&apos;ve both confirmed in writing, you
            see the total before you agree, and nothing here takes away your rights under Australian Consumer Law.
          </p>
        }
        meta={`Last updated ${updated}.`}
      />

      <Container width="narrow" className="py-12 sm:py-16">
        <DraftNotice updated={updated} />

        <div className="prose mt-10">
          <h2>Who you&apos;re booking</h2>
          <p>
            {brand.name} is an independent babysitting business in {location.city}, {location.regionName}, run by{" "}
            {melody.firstName}. When you book, you&apos;re booking me personally. I don&apos;t send stand-ins.
          </p>

          <h2>Requests and confirmations</h2>
          <ul>
            <li>Sending a request through this website doesn&apos;t book anything and doesn&apos;t cost anything.</li>
            <li>A booking is confirmed only when I&apos;ve confirmed it in writing with the date, times and total.</li>
            <li>
              New families start with a{offers.meetAndGreet.free ? " free" : ""} meet-and-greet of about{" "}
              {offers.meetAndGreet.minutes} minutes, by video or in person at the start of the first booking, one per
              family. There&apos;s no obligation either way.
            </li>
          </ul>

          <h2>Prices</h2>
          <ul>
            <li>
              The standard rate is {perHour(rates.standard)} for up to {numberWord(pricing.childrenIncluded)} children from one
              family, any day from 7am to midnight.
            </li>
            <li>Minimum booking: {minimumBookingSentence}</li>
            <li>After the minimum, time is booked in {pricing.incrementMinutes}-minute blocks.</li>
            <li>
              Hotel and holiday-let bookings are {perHour(plans.hotel.ratePerHour)} with a {plans.hotel.minHours}-hour
              minimum, including travel and up to {aud(pricing.hotelParkingIncludedUpTo)} of parking in central{" "}
              {location.city}. If parking costs more, I tell you before you confirm.
            </li>
            {addOns.map((a) => (
              <li key={a.item}>
                {a.item}: {a.price}.
              </li>
            ))}
            <li>{pricing.bookingFee === 0 ? "There are no booking or agency fees." : `Booking fee: ${aud(pricing.bookingFee)}.`}</li>
            <li>Outing costs you&apos;ve agreed to, such as entry fees or fares, are paid at cost.</li>
            <li>{gstLine}</li>
          </ul>
          <p>
            Full prices and a calculator are on the <Link href="/pricing">pricing page</Link>. Before you confirm,
            you&apos;ll see the total, including any extras.
          </p>

          <h2>Paying</h2>
          <p>{policy("Paying")}</p>
          <ul>
            <li>Every payment gets a receipt.</li>
            <li>If a payment is more than 7 days overdue, new bookings pause until it&apos;s sorted. There are no late fees.</li>
            <li>
              I&apos;ll never ask you to pay into new bank details by text message. If that ever happens, it isn&apos;t
              me: call me before you pay.
            </li>
          </ul>

          <h2>Cancelling and changes</h2>
          <h3>Casual, member and hotel bookings</h3>
          <p>{policy("Cancelling")}</p>
          <h3>Packages (Holiday Days and Weeks, Week Away, Fortnight Away)</h3>
          <p>
            {policy("Packages")} If I can&apos;t provide the service, you get a full refund of anything not
            delivered.
          </p>
          <h3>Memberships</h3>
          <p>{policy("Memberships")}</p>

          <h2>Running late</h2>
          <p>{policy("Running late?")}</p>

          <h2>Plans and packs</h2>
          <h3>Date Night Club</h3>
          <ul>
            <li>
              {plans.dnc_monthly.name}: {aud(plans.dnc_monthly.price)} a month for {plans.dnc_monthly.hours} hours.{" "}
              {plans.dnc_fortnightly.name}: {aud(plans.dnc_fortnightly.price)} a month for{" "}
              {plans.dnc_fortnightly.hours} hours.
            </li>
            <li>
              Members can book Friday and Saturday nights up to {m.priorityWeeksAhead} weeks ahead (everyone else{" "}
              {m.standardWeeksAhead}), don&apos;t pay the short-notice fee, and pay {perHour(rates.member)} for extra
              hours.
            </li>
            <li>
              Your price is locked for {m.priceLockMonths} months. Unused hours roll over {m.rolloverMonths} month.
              You can pause once a year for up to a month.
            </li>
            <li>
              Included hours can be used any day from 7am to midnight. On a public holiday or peak date you pay the
              difference between the standard rate and that rate.
            </li>
            <li>
              Membership is limited to {m.dateNightClubCap} families, because there are only so many Friday and
              Saturday nights. When it&apos;s full, you can join a waitlist.
            </li>
            <li>
              If I can&apos;t offer you a suitable time in a month, your hours roll over or I refund them, your
              choice.
            </li>
          </ul>
          <h3>After-School Regular</h3>
          <ul>
            <li>
              {aud(plans.after_school.pricePerAfternoon)} per afternoon ({plans.after_school.hoursPerAfternoon} hours),{" "}
              {plans.after_school.minAfternoons}–{plans.after_school.maxAfternoons} afternoons a week, term time only.
            </li>
            <li>
              Billed {plans.after_school.billing} in advance. {plans.after_school.noticeWeeks} weeks&apos; notice to
              change or stop. Not charged on public holidays or any day I cancel.
            </li>
          </ul>
          <h3>Hour Packs</h3>
          <ul>
            <li>
              {plans.pack_10.hours} hours {aud(plans.pack_10.price)}, {plans.pack_20.hours} hours{" "}
              {aud(plans.pack_20.price)}, {plans.pack_40.hours} hours {aud(plans.pack_40.price)}. Valid{" "}
              {plans.pack_10.validMonths} months.
            </li>
            <li>
              Use them for any standard-rate booking (the {pricing.minimumHours.standard}-hour minimum still applies).
              Your household, and grandparents or relatives looking after the same children, can book with them.
            </li>
            <li>Unused hours are refundable at any time: what you paid, minus hours used × {aud(rates.standard)}.</li>
          </ul>
          <h3>While You&apos;re Away</h3>
          <ul>
            <li>
              Week Away {aud(plans.week_away.price)} ({plans.week_away.hours} hours) and Fortnight Away{" "}
              {aud(plans.fortnight_away.price)} ({plans.fortnight_away.hours} hours): daytime and after-school visits
              of {pricing.away.visitHoursMin}–{pricing.away.visitHoursMax} hours. No overnight care.
            </li>
            <li>
              Includes a free {pricing.away.handoverMinutes}-minute handover with you and the carers before you
              leave (at the start of a paid session before you fly, or by video), and a short update after every
              visit. Photos only with your written consent.
            </li>
            <li>
              A {pricing.packages.depositPct}% deposit holds your dates. Unused hours become Hour Pack credit, valid{" "}
              {pricing.away.unusedHoursCreditMonths} months.
            </li>
          </ul>

          <h2>Offers</h2>
          {f.active ? (
            <>
              <h3>Founding Families</h3>
              <ul>
                <li>
                  For the first {f.householdsCap} households to complete a paid booking made by{" "}
                  {formatLongDate(f.closesOn)}, whichever comes first. New families only, one per household.
                </li>
                <li>
                  {aud(f.discount)} off your first booking of {f.minHours} hours or more, including Holiday Days,
                  Holiday Weeks and While You&apos;re Away packages. Not hotel, public holiday or peak rates.
                </li>
                <li>
                  Your {aud(f.lockedRate)}/hr standard rate and the listed add-on prices are locked until{" "}
                  {formatLongDate(f.lockUntil)}; public holiday, peak and hotel rates aren&apos;t included.
                </li>
                <li>It doesn&apos;t combine with referral credit on the same booking.</li>
                <li>It never depends on leaving a review, sharing or referring anyone.</li>
              </ul>
            </>
          ) : null}
          <h3>Referrals</h3>
          <p>{offers.referral.body}</p>
          <h3>Gift vouchers</h3>
          <p>
            A Gift a Date Night voucher is {aud(pricing.giftVoucher.price)} for {pricing.giftVoucher.hours} standard
            hours, paid up front. It&apos;s valid for {pricing.giftVoucher.expiryYears} years, the expiry date is printed
            on it, and the household named on it books like any other family, subject to my availability.
          </p>

          <h2>Safety and care</h2>
          <ul>
            <li>
              I follow the rules on my <Link href="/safety">safety page</Link> on every booking, including never
              leaving children alone and never bringing anyone into your home.
            </li>
            <li>I won&apos;t come if I&apos;m unwell, and I&apos;ll tell you as early as I can. You pay nothing if I cancel.</li>
            <li>
              If no one is home at the end of a booking and I can&apos;t reach you or your emergency contacts, I stay
              with the children, keep trying, and ask the police for advice if I need to.
            </li>
          </ul>

          <h2>Your rights</h2>
          <p>
            Nothing in these terms limits your rights under the Australian Consumer Law. My services come with
            consumer guarantees, including that they&apos;ll be provided with due care and skill. If something
            isn&apos;t right, tell me and I&apos;ll put it right.
          </p>
          <p>
            If we can&apos;t sort out a problem together, Consumer Affairs Victoria can help:{" "}
            <a href="https://www.consumer.vic.gov.au/" target="_blank" rel="noopener noreferrer">
              consumer.vic.gov.au
            </a>
            .
          </p>

          <h2>Changes to these terms</h2>
          <p>
            The terms that apply are the ones on this page when you confirm a booking. Members get{" "}
            {m.priceChangeNoticeDays} days&apos; notice of any price change.
          </p>
        </div>
      </Container>
    </>
  );
}
