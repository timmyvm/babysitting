import { ImageResponse } from "next/og";
import { perHour, rates } from "@/data/pricing";
import { defaultOgImage } from "@/lib/metadata";
import { brand, location } from "@/site.config";

export const alt = defaultOgImage.alt;
export const size = { width: defaultOgImage.width, height: defaultOgImage.height };
export const contentType = "image/png";

/** Brand share image: calm teal, the music-note mark, name, tagline and the headline facts. No photos. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0a5c53 0%, #0a7468 55%, #128a7c 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <svg width="88" height="88" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="9" fill="#ffffff" />
            <path
              d="M13.5 21.5a3 3 0 1 1-3-3c1 0 2 .5 3 1.2V9.6l9-2v10.9a3 3 0 1 1-3-3c1 0 2 .5 3 1.2v-5.2l-9 2"
              fill="none"
              stroke="#0a7468"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: "-0.02em" }}>{brand.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.03em", maxWidth: 1060 }}>
            {`${brand.tagline}.`}
          </div>
          <div style={{ fontSize: 34, opacity: 0.88, maxWidth: 980 }}>
            {`Babysitting in ${location.city}: date nights, school holidays, hotels and help while you travel.`}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 28, fontWeight: 600 }}>
          {[perHour(rates.standard), `${location.city}, ${location.region}`, "Meet first"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "12px 24px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.14)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
