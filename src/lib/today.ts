/**
 * Today's date in Melbourne for date-dependent content (the seasonal strip,
 * the Christmas gift card). Reading the clock needs a cache boundary under
 * Cache Components, so it's cached and refreshed hourly: content switches
 * on and off by itself, without a redeploy.
 */
import { cacheLife } from "next/cache";
import { location } from "@/site.config";

export async function getMelbourneToday(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return new Intl.DateTimeFormat("en-CA", { timeZone: location.timeZone }).format(new Date());
}
