"use client";

import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/ui/Button";
import { aud, noFeesLine, perHour, plans, rates } from "@/data/pricing";
import { getService } from "@/site.config";

interface BarContext {
  price: string;
  sub: string;
  label: string;
  href: string;
}

const standard: BarContext = {
  price: perHour(rates.standard),
  sub: noFeesLine,
  label: "Check my dates",
  href: "/book?type=booking",
};

const travel: BarContext = {
  price: `Week Away from ${aud(plans.week_away.price)}`,
  sub: `${plans.week_away.hours} hrs · ${noFeesLine}`,
  label: "Check trip dates",
  href: "/book?type=booking&service=holiday_cover",
};

const hotel: BarContext = {
  price: perHour(plans.hotel.ratePerHour),
  sub: `${plans.hotel.minHours}-hr min · ${noFeesLine}`,
  label: "Check my dates",
  href: "/book?type=booking&service=hotel_babysitting&plan=hotel",
};

const schoolHolidays: BarContext = {
  price: `Holiday Day ${aud(plans.holiday_day.price)}`,
  sub: `${plans.holiday_day.hours} hrs · ${noFeesLine}`,
  label: "Hold my dates",
  href: "/book?type=booking&service=school_holidays&plan=holiday_day",
};

const afterSchool: BarContext = {
  price: `${aud(plans.after_school.pricePerAfternoon)}/afternoon`,
  sub: `${plans.after_school.hoursPerAfternoon} hrs · ${noFeesLine}`,
  label: "Ask about spots",
  href: "/book?type=membership&service=after_school&plan=after_school",
};

/** The bar matches the page: the hotel page never says $40/hr when hotels are $45. */
function contextFor(pathname: string): BarContext {
  const slug = (id: string) => `/services/${getService(id)?.slug}`;
  if (pathname.startsWith(slug("hotel_babysitting")) || pathname.startsWith("/guides/visiting-melbourne")) {
    return hotel;
  }
  if (
    pathname.startsWith(slug("holiday_cover")) ||
    pathname.startsWith("/guides/leaving-kids-with-grandparents") ||
    pathname.startsWith("/printables")
  ) {
    return travel;
  }
  if (pathname.startsWith(slug("school_holidays")) || pathname.startsWith("/guides/victorian-school-holidays")) {
    return schoolHolidays;
  }
  if (pathname.startsWith(slug("after_school"))) return afterSchool;
  if (pathname.startsWith(slug("date_night"))) return { ...standard, href: "/book?type=booking&service=date_night" };
  return standard;
}

/**
 * Sticky bottom "Book" action on small screens. Hidden on /book (the form is
 * already there), on /review, on md+ screens (the nav has a Book button) and
 * while the mobile menu is open.
 */
export function MobileBookBar() {
  const pathname = usePathname() ?? "/";
  if (pathname.startsWith("/book") || pathname.startsWith("/review")) return null;
  const ctx = contextFor(pathname);

  return (
    <div
      data-print="hide"
      data-mobile-book-bar=""
      className="fixed inset-x-0 bottom-0 z-40 border-t border-separator bg-material pb-[env(safe-area-inset-bottom)] backdrop-blur-xl backdrop-saturate-150 md:hidden"
    >
      <div className="flex items-center justify-between gap-3 px-5 py-3">
        <p className="min-w-0 text-footnote leading-tight text-label-secondary">
          <span className="block text-callout font-semibold text-label">{ctx.price}</span>
          {ctx.sub}
        </p>
        <ButtonLink href={ctx.href} className="shrink-0">
          {ctx.label}
        </ButtonLink>
      </div>
    </div>
  );
}
