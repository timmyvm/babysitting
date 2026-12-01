"use client";

import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

/** Stores first-touch UTM/landing page/referrer for the booking form. Renders nothing. */
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
