import type { ReactNode } from "react";
import { CheckList } from "@/components/content/CheckList";
import { DataTable } from "@/components/content/DataTable";
import { GuideCta } from "@/components/content/GuideCta";
import { PrintButton } from "@/components/content/PrintButton";
import { TextLink } from "@/components/content/TextLink";
import { schoolHolidayDatesAnswer } from "@/content/faqs";
import {
  breakStats,
  focusYearTerms,
  schoolBreaks,
  schoolCalendar,
  weeksOfBreak,
  workingDaysBetween,
} from "@/data/calendar";
import { aud, minimumHours, perHour, plans, rates } from "@/data/pricing";
import { formatLongDate, formatWeekdayDate } from "@/lib/format";
import { capabilities } from "@/site.config";
import type { Guide } from "./types";

const H = ({ id, children }: { id: string; children: ReactNode }) => <h2 id={id}>{children}</h2>;

const year = schoolCalendar.focusYear;
const fullBreaks = schoolBreaks.filter((b) => !b.tbc);
const working = fullBreaks.map((b) => breakStats(b).workingDays);
const minWorking = Math.min(...working);
const maxWorking = Math.max(...working);

/** Working days of school holidays that fall inside the focus year. */
const yearStart = `${year}-01-01`;
const yearEnd = `${year}-12-31`;
const daysInYear = schoolBreaks.reduce((sum, b) => {
  const from = b.from < yearStart ? yearStart : b.from;
  const to = b.to > yearEnd ? yearEnd : b.to;
  return from <= to ? sum + workingDaysBetween(from, to) : sum;
}, 0);
const annualLeaveDays = 20; // 4 weeks under the National Employment Standards (full-time)

const autumn = schoolBreaks.find((b) => b.id === `autumn-${year}`);
const autumnDays = autumn ? breakStats(autumn).workingDays : minWorking;

const summerFirst = schoolBreaks.find((b) => b.id.startsWith("summer") && !b.tbc);
const term1 = focusYearTerms.find((t) => t.term === 1);

/** The mid-year breaks get a printable week grid. */
const plannerBreaks = schoolBreaks.filter((b) => b.from.startsWith(String(year)) && !b.tbc && !b.id.startsWith("summer"));

const dayMonth = (iso: string) => formatLongDate(iso).replace(/ \d{4}$/, "");
const breakPhrases = schoolBreaks.map((b, i) =>
  i === 0 ? `to ${dayMonth(b.to)}` : b.tbc ? `from ${dayMonth(b.from)}` : `${dayMonth(b.from)} to ${dayMonth(b.to)}`,
);
const quickDates = `${breakPhrases[0]}, then ${breakPhrases.slice(1, -1).join(", ")}, and ${breakPhrases[breakPhrases.length - 1]}`;

const fmtRange = (from: string, to: string) =>
  `${formatWeekdayDate(from)} ${from.slice(0, 4)} to ${formatWeekdayDate(to)} ${to.slice(0, 4)}`;

const optionRows = [
  {
    header: "School-holiday program (OSHC or vacation care)",
    cells: [
      "A daily fee",
      "Set hours at a school or venue; you still do drop-off and pick-up",
      "Usually primary-school age",
      "Can apply if it's an approved service and you're eligible",
    ],
  },
  {
    header: "Grandparents and family",
    cells: ["Free, but a big ask", "Depends on their health and plans", "Any age", "No"],
  },
  {
    header: "Swapping days with other families",
    cells: ["Free", "Needs families with matching gaps", "Similar ages work best", "No"],
  },
  {
    header: "Babysitter at home",
    highlight: true,
    cells: [
      "Hourly or a day rate",
      "Your hours, your home; brothers and sisters together",
      "Any age, including toddlers",
      "No, private babysitting isn't an approved service",
    ],
  },
  {
    header: "A mix of the above",
    cells: ["Varies", "Most families end up here", "Any age", "Only for the approved-service days"],
  },
];

const sampleDay = [
  "8:30am: arrive, breakfast tidy-up, and a plan for the day everyone agrees on",
  capabilities.localOutings
    ? "Morning: something active, outside if the weather plays along (a park, a scooter loop, the library)"
    : "Morning: something active, like a backyard obstacle course or a dance-off",
  "Midday: lunch, then a quiet hour with books, puzzles or a rest",
  "Afternoon: a small project to finish by home time (baking, a cubby, a show to perform)",
  "4:00pm: tidy-up together and a short note on how the day went",
];

function Planner() {
  return (
    <div className="space-y-6">
      {plannerBreaks.map((b) => (
        <DataTable
          key={b.id}
          caption={`${b.name} planner`}
          captionVisible
          columns={["Week of", "Mon", "Tue", "Wed", "Thu", "Fri"]}
          minWidth="40rem"
          rows={weeksOfBreak(b).map((week) => ({
            key: week[0].date,
            header: formatWeekdayDate(week[0].date).replace(/^\w+,? /, ""),
            cells: week.map((d) =>
              !d.inBreak ? (
                <span key={d.date} className="text-label-tertiary">
                  School day
                </span>
              ) : d.publicHoliday ? (
                <span key={d.date} className="font-medium text-label">
                  {d.publicHoliday.name}
                  {d.publicHoliday.tbc ? " (TBC)" : ""}
                </span>
              ) : (
                <span key={d.date} className="block min-h-10">
                  <span className="sr-only">{formatWeekdayDate(d.date)}: </span>
                  <span aria-hidden="true" className="text-footnote text-label-tertiary">
                    Who&apos;s covering?
                  </span>
                </span>
              ),
            ),
          }))}
        />
      ))}
    </div>
  );
}

function Body() {
  return (
    <>
      <H id="dates">When are the {year} Victorian school holidays?</H>
      <p>
        These are the government school dates from{" "}
        <TextLink href={schoolCalendar.sourceUrl}>{schoolCalendar.sourceLabel}</TextLink>, checked on{" "}
        {formatLongDate(schoolCalendar.checkedOn)}. {schoolCalendar.note}
      </p>
      <div className="not-prose">
        <DataTable
          caption={`Victorian school holidays around ${year}`}
          columns={["Holidays", "Dates", "Weekdays", "Public holidays", "Working days to cover"]}
          minWidth="44rem"
          rows={schoolBreaks.map((b) => {
            const s = breakStats(b);
            return {
              key: b.id,
              header: b.name,
              cells: [
                b.tbc ? `From ${formatLongDate(b.from)} (end to be confirmed)` : fmtRange(b.from, b.to),
                b.tbc ? "–" : String(s.weekdays),
                s.publicHolidays.length
                  ? s.publicHolidays.map((h) => `${h.name}${h.tbc ? " (TBC)" : ""}`).join(", ")
                  : "None",
                b.tbc ? "–" : String(s.workingDays),
              ],
            };
          })}
        />
      </div>
      <div className="not-prose">
        <DataTable
          caption={`${year} term dates`}
          columns={["Term", "Starts", "Ends"]}
          minWidth="28rem"
          rows={focusYearTerms.map((t) => ({
            key: `t${t.term}`,
            header: `Term ${t.term}`,
            cells: [
              `${formatWeekdayDate(t.start)}${t.studentsStart ? ` (students ${formatWeekdayDate(t.studentsStart)})` : ""}`,
              formatWeekdayDate(t.end),
            ],
          }))}
        />
      </div>

      <H id="how-many-days">How many days of cover do you actually need?</H>
      <p>
        Count working days, not weeks. Public holidays don&apos;t need cover if you&apos;re off work too, so take
        those out first. By my count, there are <strong>{daysInYear} working days of school holidays in {year}</strong>{" "}
        (the January end of the summer break, the three mid-year breaks and the December start of the next summer).
      </p>
      <p>
        Full-time employees get four weeks ({annualLeaveDays} days) of paid annual leave under the{" "}
        <TextLink href="https://www.fairwork.gov.au/leave/annual-leave">National Employment Standards</TextLink>.
        Even if two parents take every leave day at different times, that&apos;s {annualLeaveDays * 2} days, still{" "}
        {Math.max(0, daysInYear - annualLeaveDays * 2)} short of {daysInYear}, and nobody gets a holiday together.
        That&apos;s why most families end up mixing options.
      </p>
      <p>For each break, work it out like this:</p>
      <ol>
        <li>Start with the working days in the table above.</li>
        <li>Take away the days you and your partner are on leave.</li>
        <li>Take away days family or friends have firmly offered.</li>
        <li>What&apos;s left is what you need to book.</li>
      </ol>
      <p>
        For example, the autumn break has {autumnDays} working days. If each parent takes three days of leave, there
        are {Math.max(0, autumnDays - 6)} days left to cover.
      </p>

      <H id="options">What are your options?</H>
      <p>
        There&apos;s no single right answer. Here&apos;s how the usual options compare. Check your own Child Care
        Subsidy eligibility with{" "}
        <TextLink href="https://www.servicesaustralia.gov.au/dont-forget-about-child-care-subsidy-for-vacation-care-and-oshc">
          Services Australia
        </TextLink>
        .
      </p>
      <div className="not-prose">
        <DataTable
          caption="School-holiday childcare options compared"
          columns={["", "Cost type", "Flexibility", "Ages", "Child Care Subsidy"]}
          minWidth="48rem"
          rows={optionRows}
        />
      </div>
      <p>
        Holiday programs suit children who love a busy day with friends. Days at home suit younger children, siblings
        of different ages, and children who are worn out after a long term. Plenty of families do both in the same
        week.
      </p>
      <GuideCta
        compact
        title="Hold your days at home"
        body={`Holiday Days are ${aud(plans.holiday_day.price)} for ${plans.holiday_day.hours} hours, and a Holiday Week is ${aud(plans.holiday_week.price)}. I look after one family per day, so days go first-come.`}
        primary={{ label: "Hold my holiday week", href: "/book?type=booking&service=school_holidays&plan=holiday_week" }}
        secondary={{ label: "See school holiday care", href: "/services/school-holidays" }}
      />

      <H id="summer">What about the summer holidays?</H>
      <p>
        Summer is the long one.{" "}
        {summerFirst
          ? `The ${summerFirst.from.slice(0, 4)}–${summerFirst.to.slice(2, 4)} summer break has ${breakStats(summerFirst).workingDays} working days to cover, and it`
          : "It"}{" "}
        lands on top of Christmas, New Year and the end-of-year workplace shutdown. A few things to plan for:
      </p>
      <ul>
        <li>
          <strong>Shutdown weeks.</strong> If your workplace closes between Christmas and New Year, that week may
          already be covered. Check whether your holiday program runs that week too, because some close.
        </li>
        <li>
          <strong>Public holidays.</strong> Christmas Day, Boxing Day and New Year&apos;s Day (and the extra days when
          they fall on a weekend) need no cover if you&apos;re off, but cost more if you do need a sitter.
        </li>
        <li>
          <strong>January fatigue.</strong> By the third week, children are often tired of programs and parents are
          out of leave. A few quiet days at home can be a relief for everyone.
        </li>
        <li>
          <strong>Back to school.</strong> Term 1 starts for students on{" "}
          {term1?.studentsStart ? formatWeekdayDate(term1.studentsStart) : "the date on vic.gov.au"}, a day after
          teachers return, so check which day your child actually starts.
        </li>
      </ul>

      <H id="planner">A week-by-week planner</H>
      <p>
        Print these and fill in who&apos;s covering each day: a parent, family, a program, a swap or a sitter.
        Public holidays are marked.
      </p>
      <div className="not-prose">
        <div className="mb-5">
          <PrintButton label="Print this planner" />
        </div>
        <Planner />
      </div>

      <H id="when-to-book">When should you book?</H>
      <p>
        As soon as your leave is approved. Everyone needs cover at the same time, so holiday programs, sitters and
        even grandparents get booked up. A few tips:
      </p>
      <ul>
        <li>Find out when your school&apos;s holiday program opens bookings, and put a reminder in your calendar.</li>
        <li>Lock in family help early and in writing, even if it&apos;s just a group text with dates.</li>
        <li>Book sitters for whole days or weeks, which are usually cheaper per hour than odd hours.</li>
        <li>
          Watch the public holidays: the autumn break includes Easter, and the spring break includes the AFL Grand
          Final Friday holiday (date to be confirmed).
        </li>
      </ul>

      <H id="good-day">What does a good day at home look like?</H>
      <p>
        Long holidays go better broken into good days. A loose rhythm beats a packed timetable, and it helps to
        decide screen time before the day starts, not halfway through it. Here&apos;s a day that works for most
        primary-school children:
      </p>
      <div className="not-prose">
        <CheckList items={sampleDay} icon="clock" />
      </div>
      <p>
        Melbourne weather can change by the hour, so have an indoor plan B ready: a blanket cubby, a cardboard-box
        city, a baking project or a family show.
      </p>
    </>
  );
}

export const schoolHolidaysGuide: Guide = {
  slug: "victorian-school-holidays-2027-childcare",
  title: `Victorian School Holidays ${year}: Childcare Planner`,
  description: `Victorian school holiday dates for ${year} and a practical plan for covering them: holiday programs, family help, swaps and at-home babysitting.`,
  h1: `Victorian school holidays ${year}: dates and a childcare plan`,
  shortTitle: `School holidays ${year}`,
  topic: "school-holidays",
  summary: `Every ${year} Victorian school holiday date in one place, how many working days each break really needs covering, and a printable week-by-week planner to fill in.`,
  quickAnswer: `The ${year} Victorian government school holidays run ${quickDates}. Each break needs about ${minWorking} to ${maxWorking} working days of cover. Book programs and sitters as soon as your leave is set.`,
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
  readingMinutes: 7,
  toc: [
    { id: "dates", title: `${year} holiday dates` },
    { id: "how-many-days", title: "How many days to cover" },
    { id: "options", title: "Your options" },
    { id: "summer", title: "Summer holidays" },
    { id: "planner", title: "Week-by-week planner" },
    { id: "when-to-book", title: "When to book" },
    { id: "good-day", title: "A good day at home" },
  ],
  Body,
  faqs: [
    { question: `When are the ${year} Victorian school holidays?`, answer: schoolHolidayDatesAnswer() },
    {
      question: "Do Catholic and independent schools have the same holidays?",
      answer:
        "Often similar, but not always. The dates here are for Victorian government schools, so check your own school's calendar.",
    },
    {
      question: "Can I use the Child Care Subsidy for school holiday care?",
      answer:
        "Only for approved services, such as many outside school hours care and vacation care programs, and only if you're eligible. Private babysitting at home isn't an approved service. Check with Services Australia.",
    },
    {
      question: "How much does school holiday care at home cost?",
      answer: `It depends on the sitter. With me, a Holiday Day is ${aud(plans.holiday_day.price)} for ${plans.holiday_day.hours} hours, a Holiday Week is ${aud(plans.holiday_week.price)} for ${plans.holiday_week.days} days, and shorter days are ${perHour(rates.standard)} with a ${minimumHours.standard}-hour minimum.`,
    },
  ],
  sources: [
    { label: "Victorian Government: School term dates and holidays", url: schoolCalendar.sourceUrl, note: `checked ${formatLongDate(schoolCalendar.checkedOn)}` },
    { label: "Services Australia: Child Care Subsidy for vacation care and OSHC", url: "https://www.servicesaustralia.gov.au/dont-forget-about-child-care-subsidy-for-vacation-care-and-oshc" },
    { label: "Department of Education: Child care service types", url: "https://www.education.gov.au/early-childhood/about/service-types" },
    { label: "Fair Work Ombudsman: Annual leave", url: "https://www.fairwork.gov.au/leave/annual-leave" },
  ],
  cta: {
    title: "Hold your school-holiday days",
    body: `Holiday Days at home are ${aud(plans.holiday_day.price)} for ${plans.holiday_day.hours} hours, and Holiday Weeks ${aud(plans.holiday_week.price)}.`,
    primary: { label: "Hold my holiday week", href: "/book?type=booking&service=school_holidays&plan=holiday_week" },
    secondary: { label: "See school holiday care", href: "/services/school-holidays" },
  },
};
