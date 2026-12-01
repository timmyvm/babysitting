/**
 * /melody.vcf: "Save my number" from the thanks page. Built from
 * src/site.config.ts; 404 until Melody has added a phone or email.
 */
import { brand, contact, melody } from "@/site.config";

const esc = (v: string) => v.replace(/([,;\\])/g, "\\$1");

export function GET() {
  if (!contact.phone && !contact.email) {
    return new Response("Not found", { status: 404 });
  }
  const name = melody.displayLastName ? `${melody.firstName} ${melody.displayLastName}` : melody.firstName;
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${esc(`${name} (${brand.name})`)}`,
    `N:${esc(melody.displayLastName)};${esc(melody.firstName)};;;`,
    `ORG:${esc(brand.name)}`,
    `TITLE:${esc(melody.role)}`,
    ...(contact.phone ? [`TEL;TYPE=CELL:${contact.phone.replace(/\s/g, "")}`] : []),
    ...(contact.email ? [`EMAIL:${contact.email}`] : []),
    `URL:${brand.siteUrl}`,
    "END:VCARD",
    "",
  ];
  return new Response(lines.join("\r\n"), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="melody.vcf"',
    },
  });
}
