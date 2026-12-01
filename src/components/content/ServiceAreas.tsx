import { Icon } from "@/components/icons";
import { Card } from "@/components/ui/Card";
import { aud, hotelParkingLine, perHour, plans, pricing, travelFeeApplies } from "@/data/pricing";
import { location } from "@/site.config";

function Chips({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {items.map((area) => (
        <li key={area} className="rounded-full bg-fill px-3 py-1.5 text-footnote font-medium text-label">
          {area}
        </li>
      ))}
    </ul>
  );
}

const base = pricing.serviceArea.baseSuburb.trim();

/**
 * "Where I babysit" from config (seo-geo.md §8.4). Lists only areas Melody
 * really covers. While the lists are empty it says so plainly instead of
 * guessing suburbs.
 */
export function ServiceAreas({ show = "both" }: { show?: "homes" | "hotels" | "both" }) {
  return (
    <div className={show === "both" ? "grid gap-5 md:grid-cols-2" : "grid gap-5"}>
      {show !== "hotels" ? (
        <Card>
          <div className="flex items-center gap-3">
            <Icon name="home" className="size-6 text-accent-text" />
            <h3 className="text-title-3 font-semibold text-label">Family homes</h3>
          </div>
          {location.serviceAreas.length ? (
            <>
              <p className="mt-3 text-callout text-label-secondary">I babysit in these {location.city} suburbs:</p>
              <Chips items={location.serviceAreas} />
            </>
          ) : (
            <p className="mt-3 text-callout text-label-secondary">
              Family homes in {location.city}. Tell me your suburb when you enquire and I&apos;ll say straight away
              whether I can come.
            </p>
          )}
          {travelFeeApplies ? (
            <p className="mt-4 text-footnote text-label-tertiary">
              No travel fee within about {pricing.serviceArea.freeRadiusKm} km of {base}. Further out there&apos;s a{" "}
              {aud(pricing.travelFeeOutsideArea)} travel fee per booking, shown before you confirm.
            </p>
          ) : null}
        </Card>
      ) : null}
      {show !== "homes" ? (
        <Card>
          <div className="flex items-center gap-3">
            <Icon name="building" className="size-6 text-accent-text" />
            <h3 className="text-title-3 font-semibold text-label">Hotels and holiday rentals</h3>
          </div>
          {location.hotelAreas.length ? (
            <>
              <p className="mt-3 text-callout text-label-secondary">
                Hotels, serviced apartments and holiday rentals in:
              </p>
              <Chips items={location.hotelAreas} />
            </>
          ) : (
            <p className="mt-3 text-callout text-label-secondary">
              Hotels, serviced apartments and holiday rentals in central {location.city}. Tell me where you&apos;re
              staying and I&apos;ll confirm before you book.
            </p>
          )}
          <p className="mt-4 text-footnote text-label-tertiary">
            {perHour(plans.hotel.ratePerHour)} with a {plans.hotel.minHours}-hour minimum. {hotelParkingLine}
          </p>
        </Card>
      ) : null}
    </div>
  );
}
