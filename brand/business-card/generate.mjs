#!/usr/bin/env node
/**
 * Business card generator for Melody's Babysitting.
 *
 *   npm run build    → writes the print files and previews
 *   npm run check    → same, but fails if placeholders remain, text doesn't
 *                      fit, or the QR code doesn't scan (run before ordering)
 *
 * Reads card.json and writes:
 *   front.svg, back.svg        96 × 61 mm artboards (90 × 55 mm + 3 mm bleed),
 *                              all text converted to outlines (no fonts needed)
 *   business-card.pdf          2 pages, 96 × 61 mm, vector, exact Trim/Bleed boxes.
 *                              This is the print file (page 1 front, page 2 back).
 *   business-card-front.pdf    the same pages as single files, for printers that
 *   business-card-back.pdf     ask for one upload per side
 *   preview/front.png          trimmed 90 × 55 mm, as the finished card looks
 *   preview/back.png
 *   preview/front-proof.png    full artboard with bleed, trim and safe-zone guides
 *   preview/back-proof.png     (placeholders are boxed in amber)
 *   preview/mockup.png         both sides together, for sharing
 *
 * Design tokens mirror src/app/globals.css (eucalyptus teal accent, Apple
 * HIG greys) and the music-note mark from src/components/Logo.tsx. Type is
 * Inter (SIL OFL), the closest freely licensed match to Apple's SF Pro, shaped
 * with HarfBuzz so kerning matches what a browser or InDesign would do.
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import * as hb from "harfbuzzjs";
import QRCode from "qrcode";
import jsQR from "jsqr";
import { PNG } from "pngjs";
import { PDFDocument } from "pdf-lib";

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const STRICT = process.argv.includes("--strict");

/* -------------------------------------------------------------------------- */
/* Print geometry (mm)                                                        */
/* -------------------------------------------------------------------------- */

const MM_PER_PT = 25.4 / 72;
const TRIM = { w: 90, h: 55 }; // Australian standard business card
const BLEED = 3;
const SAFE = 5; // keep all text and the QR code this far inside the trim
const ART = { w: TRIM.w + 2 * BLEED, h: TRIM.h + 2 * BLEED }; // 96 × 61
const SAFE_BOX = {
  left: BLEED + SAFE, // 8
  top: BLEED + SAFE, // 8
  right: ART.w - BLEED - SAFE, // 88
  bottom: ART.h - BLEED - SAFE, // 53
};

/* -------------------------------------------------------------------------- */
/* Colour (from src/app/globals.css, light theme)                             */
/* -------------------------------------------------------------------------- */

function mix(a, b, t) {
  // t = share of b. Solid mixes instead of opacity, so the PDF has no transparency.
  const pa = a.match(/\w\w/g).map((h) => parseInt(h, 16));
  const pb = b.match(/\w\w/g).map((h) => parseInt(h, 16));
  return "#" + pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("");
}

const C = {
  teal: "#0a7468", // --accent
  tealDeep: "#075e54", // --accent-strong
  tealText: "#0a6c61", // --accent-text
  ink: "#1d1d1f", // --label
  ink2: "#515154", // --label-secondary
  paper: "#ffffff",
  white: "#ffffff",
};
C.tealSoft = mix(C.teal, C.white, 0.9); // --accent-soft (10 % teal) on paper
C.onTeal2 = mix(C.white, C.teal, 0.16); // secondary text on teal
C.onTeal3 = mix(C.white, C.teal, 0.3); // tertiary text on teal
C.tealDark = "#0a5c53"; // share-image gradient start
C.tealLight = "#128a7c"; // share-image gradient end

/* -------------------------------------------------------------------------- */
/* Small helpers                                                              */
/* -------------------------------------------------------------------------- */

const warnings = [];
const problems = []; // fail `npm run check`
const fmt = (n) => String(Math.round(n * 1000) / 1000);
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Join bits of copy into sentences for SVG <desc> (accessibility, search). */
const sentences = (items) => items.map(str).filter(Boolean).map((t) => t.replace(/\.+$/, "")).join(". ") + ".";

const PLACEHOLDER = /X{2,}|your-domain|example\.(com|org|net)|TODO|TBC|\[[^\]]*\]/i;
const isPlaceholder = (s) => typeof s === "string" && PLACEHOLDER.test(s);

function melbourneToday() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Australia/Melbourne" }).format(new Date());
}

/* -------------------------------------------------------------------------- */
/* Card data                                                                  */
/* -------------------------------------------------------------------------- */

const card = JSON.parse(fs.readFileSync(path.join(HERE, "card.json"), "utf8"));
const str = (v) => (typeof v === "string" ? v.trim() : "");

const today = melbourneToday();
const offer = card.offer && card.offer.enabled ? card.offer : null;
const offerLive = offer && (!offer.expires || today <= offer.expires);
if (offer && !offerLive) {
  warnings.push(`The offer expired on ${offer.expires}, so it has been left off the card.`);
}

const required = ["brand", "name", "qrUrl"];
for (const k of required) if (!str(card[k])) problems.push(`card.json: "${k}" is empty.`);
if (!str(card.phone) && !str(card.email)) problems.push("card.json: add at least a phone number or an email.");

const placeholderFields = [];
for (const k of ["brand", "tagline", "location", "name", "role", "phone", "email", "url", "instagram", "qrUrl", "price", "trustLine"]) {
  if (isPlaceholder(card[k])) placeholderFields.push(k);
}
(card.lines || []).forEach((l, i) => isPlaceholder(l) && placeholderFields.push(`lines[${i}]`));
if (offerLive && (isPlaceholder(offer.title) || isPlaceholder(offer.terms))) placeholderFields.push("offer");
if (placeholderFields.length) {
  problems.push(`Placeholders still in card.json: ${placeholderFields.join(", ")}.`);
}

/* -------------------------------------------------------------------------- */
/* Fonts: Inter (WOFF from @fontsource/inter) → sfnt → HarfBuzz               */
/* -------------------------------------------------------------------------- */

/** WOFF 1.0 is zlib-compressed sfnt tables; HarfBuzz wants the plain sfnt. */
function woffToSfnt(buf) {
  if (buf.toString("ascii", 0, 4) !== "wOFF") return buf;
  const flavor = buf.readUInt32BE(4);
  const n = buf.readUInt16BE(12);
  const tables = [];
  for (let i = 0; i < n; i++) {
    const o = 44 + i * 20;
    const off = buf.readUInt32BE(o + 4);
    const comp = buf.readUInt32BE(o + 8);
    const orig = buf.readUInt32BE(o + 12);
    const raw = buf.subarray(off, off + comp);
    tables.push({ tag: buf.subarray(o, o + 4), sum: buf.readUInt32BE(o + 16), data: comp < orig ? zlib.inflateSync(raw) : raw });
  }
  const es = Math.floor(Math.log2(n));
  const sr = 2 ** es * 16;
  const head = Buffer.alloc(12 + 16 * n);
  head.writeUInt32BE(flavor, 0);
  head.writeUInt16BE(n, 4);
  head.writeUInt16BE(sr, 6);
  head.writeUInt16BE(es, 8);
  head.writeUInt16BE(n * 16 - sr, 10);
  const parts = [head];
  let off = head.length;
  tables.forEach((t, i) => {
    const r = 12 + i * 16;
    t.tag.copy(head, r);
    head.writeUInt32BE(t.sum, r + 4);
    head.writeUInt32BE(off, r + 8);
    head.writeUInt32BE(t.data.length, r + 12);
    const pad = (4 - (t.data.length % 4)) % 4;
    parts.push(t.data, Buffer.alloc(pad));
    off += t.data.length + pad;
  });
  return Buffer.concat(parts);
}

function loadFont(weight) {
  const file = require.resolve(`@fontsource/inter/files/inter-latin-${weight}-normal.woff`);
  const sfnt = woffToSfnt(fs.readFileSync(file));
  const face = new hb.Face(new hb.Blob(sfnt.buffer.slice(sfnt.byteOffset, sfnt.byteOffset + sfnt.byteLength)));
  return { font: new hb.Font(face), upem: face.upem, cache: new Map() };
}

const FONTS = { regular: loadFont(400), medium: loadFont(500), semibold: loadFont(600) };
const CAP = 1490 / 2048; // Inter cap height (em)

/** Map every x,y pair in a HarfBuzz glyph path (font units, y-up) into card mm. */
function placePath(d, ox, oy, s) {
  return d.replace(/([MLQCZ])([^MLQCZ]*)/g, (_, cmd, args) => {
    const nums = args.trim() ? args.trim().split(/[\s,]+/).map(Number) : [];
    const out = [];
    for (let i = 0; i < nums.length; i += 2) out.push(fmt(ox + nums[i] * s), fmt(oy - nums[i + 1] * s));
    return cmd + out.join(" ");
  });
}

function shape(weight, text, trackingEm) {
  const f = FONTS[weight];
  const buf = new hb.Buffer();
  buf.addText(text);
  buf.guessSegmentProperties();
  hb.shape(f.font, buf);
  const infos = buf.getGlyphInfos();
  const pos = buf.getGlyphPositions();
  const glyphs = [];
  let pen = 0;
  infos.forEach((g, i) => {
    if (g.codepoint === 0) warnings.push(`"${text}" has a character Inter's Latin set can't draw.`);
    glyphs.push({ gid: g.codepoint, x: pen + pos[i].xOffset, y: pos[i].yOffset });
    pen += pos[i].xAdvance + (i < infos.length - 1 ? trackingEm * f.upem : 0);
  });
  return { glyphs, advance: pen, f };
}

const runs = []; // every text run, for proofs and checks

/**
 * One line of outlined text.
 * size is in points; x/y/maxWidth in mm; y is the baseline.
 */
function text(content, o) {
  // Typographer's apostrophes and quotes: Melody's → Melody’s.
  const value = str(content)
    .replace(/(\w)'(\w)/g, "$1\u2019$2")
    .replace(/(^|\s)"(\S)/g, "$1\u201C$2")
    .replace(/(\S)"/g, "$1\u201D");
  if (!value) return { svg: "", width: 0 };
  const { x, y, weight = "regular", fill = C.ink, align = "left", tracking = 0, maxWidth = Infinity, label } = o;
  let size = o.size;
  const minSize = o.minSize ?? size;
  const shaped = shape(weight, value, tracking);
  let width = (shaped.advance * size * MM_PER_PT) / shaped.f.upem;
  while (width > maxWidth && size > minSize + 1e-6) {
    size = Math.max(minSize, Math.round((size - 0.1) * 10) / 10);
    width = (shaped.advance * size * MM_PER_PT) / shaped.f.upem;
  }
  if (width > maxWidth + 0.01) {
    problems.push(`"${value}" is too long for its space (${fmt(width)} mm wide, ${fmt(maxWidth)} mm available). Shorten it in card.json.`);
  } else if (size < o.size) {
    warnings.push(`"${value}" was reduced from ${o.size}pt to ${size}pt to fit.`);
  }
  const s = (size * MM_PER_PT) / shaped.f.upem;
  const x0 = align === "center" ? x - width / 2 : align === "right" ? x - width : x;
  let d = "";
  for (const g of shaped.glyphs) {
    let gp = shaped.f.cache.get(g.gid);
    if (gp === undefined) {
      gp = shaped.f.font.glyphToPath(g.gid);
      shaped.f.cache.set(g.gid, gp);
    }
    if (gp) d += placePath(gp, x0 + g.x * s, y - g.y * s, s);
  }
  const capH = CAP * size * MM_PER_PT;
  const run = { value, x: x0, y, width, capH, size, label, placeholder: isPlaceholder(value) };
  runs.push(run);
  return { svg: `<path fill="${fill}" d="${d}"/>`, width, capH, run };
}

/* -------------------------------------------------------------------------- */
/* Artwork pieces                                                             */
/* -------------------------------------------------------------------------- */

// The site's mark (src/components/Logo.tsx): a music note in a soft rounded square.
const NOTE = "M13.5 21.5a3 3 0 1 1-3-3c1 0 2 .5 3 1.2V9.6l9-2v10.9a3 3 0 1 1-3-3c1 0 2 .5 3 1.2v-5.2l-9 2";

function mark({ x, y, size, tile, note }) {
  const s = size / 32;
  return (
    `<g transform="translate(${fmt(x)} ${fmt(y)}) scale(${fmt(s)})">` +
    `<rect width="32" height="32" rx="9" fill="${tile}"/>` +
    `<path d="${NOTE}" fill="none" stroke="${note}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>` +
    `</g>`
  );
}

// SF-Symbols-style icons from src/components/icons.tsx (24 × 24, 1.75 stroke).
const ICONS = {
  phone:
    "M20 16.6v2.6a1.8 1.8 0 0 1-2 1.8 17.8 17.8 0 0 1-7.8-2.8 17.5 17.5 0 0 1-5.4-5.4A17.8 17.8 0 0 1 2 5a1.8 1.8 0 0 1 1.8-2h2.6a1.8 1.8 0 0 1 1.8 1.6c.1.9.3 1.7.6 2.5a1.8 1.8 0 0 1-.4 1.9L7.3 10.1a14.4 14.4 0 0 0 5.4 5.4l1.1-1.1a1.8 1.8 0 0 1 1.9-.4c.8.3 1.6.5 2.5.6a1.8 1.8 0 0 1 1.6 1.8Z",
  mail: "M5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9A2.5 2.5 0 0 1 5.5 5ZM3.5 7l8.5 6 8.5-6",
  globe:
    "M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0ZM3.5 12h17M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.2-3.5-8.5S9.7 5.9 12 3.5Z",
  instagram: "M7.5 3.5h9a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4ZM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0ZM17 7h.01",
  checkCircle: "M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0ZM8.5 12.2l2.4 2.4 4.6-4.8",
  sparkle:
    "M12 3.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5ZM18.5 15.5c.3 1.6 1 2.3 2.5 2.5-1.5.2-2.2.9-2.5 2.5-.3-1.6-1-2.3-2.5-2.5 1.5-.2 2.2-.9 2.5-2.5Z",
};

function icon(name, { x, y, size, color, stroke = 1.75 }) {
  const s = size / 24;
  return (
    `<path transform="translate(${fmt(x)} ${fmt(y)}) scale(${fmt(s)})" d="${ICONS[name]}" fill="none" ` +
    `stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"/>`
  );
}

function qr(url, { x, y, size, color }) {
  const code = QRCode.create(url, { errorCorrectionLevel: "M" });
  const n = code.modules.size;
  const m = size / n;
  let d = "";
  for (let r = 0; r < n; r++) {
    let c = 0;
    while (c < n) {
      if (!code.modules.get(r, c)) {
        c++;
        continue;
      }
      const start = c;
      while (c < n && code.modules.get(r, c)) c++;
      const w = (c - start) * m;
      d += `M${fmt(x + start * m)} ${fmt(y + r * m)}h${fmt(w)}v${fmt(m)}h${fmt(-w)}z`;
    }
  }
  return { svg: `<path fill="${color}" d="${d}"/>`, modules: n, moduleMm: m, version: code.version };
}

function svgDoc({ title, desc, background, body }) {
  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="${ART.w}mm" height="${ART.h}mm" viewBox="0 0 ${ART.w} ${ART.h}" role="img" aria-labelledby="title desc">`,
    `<title id="title">${esc(title)}</title>`,
    `<desc id="desc">${esc(desc)}</desc>`,
    `<!-- ${ART.w} × ${ART.h} mm artboard = ${TRIM.w} × ${TRIM.h} mm trim + ${BLEED} mm bleed. Keep content ${SAFE} mm inside the trim (x ${SAFE_BOX.left}–${SAFE_BOX.right}, y ${SAFE_BOX.top}–${SAFE_BOX.bottom}). All text is outlined. -->`,
    `<rect width="${ART.w}" height="${ART.h}" fill="${background}"/>`,
    body,
    `</svg>`,
    ``,
  ].join("\n");
}

/* -------------------------------------------------------------------------- */
/* Front: brand side                                                          */
/* -------------------------------------------------------------------------- */

function buildFront() {
  runs.length = 0;
  const L = SAFE_BOX.left;
  const parts = [];

  // The site's share image gradient (src/app/opengraph-image.tsx), dark to light.
  parts.push(
    `<defs><linearGradient id="tealWash" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${ART.w}" y2="${ART.h}">` +
      `<stop offset="0" stop-color="${C.tealDark}"/><stop offset="0.55" stop-color="${C.teal}"/><stop offset="1" stop-color="${C.tealLight}"/>` +
      `</linearGradient></defs><rect width="${ART.w}" height="${ART.h}" fill="url(#tealWash)"/>`,
  );
  parts.push(mark({ x: L, y: SAFE_BOX.top, size: 10, tile: C.white, note: C.teal }));

  const wordY = 44.4;
  const word = text(card.brand, {
    x: L, y: wordY, size: 16.5, minSize: 12, weight: "semibold", fill: C.white, tracking: -0.022,
    maxWidth: SAFE_BOX.right - L, label: "brand",
  });
  parts.push(word.svg);

  parts.push(
    text(card.tagline, {
      x: L, y: wordY + 5.3, size: 7.8, minSize: 6.5, weight: "regular", fill: C.onTeal2,
      maxWidth: SAFE_BOX.right - L, label: "tagline",
    }).svg,
  );

  // Location, top right, optically centred on the mark.
  const locSize = 6;
  parts.push(
    text(str(card.location).toUpperCase(), {
      x: SAFE_BOX.right, y: SAFE_BOX.top + 5 + (CAP * locSize * MM_PER_PT) / 2, size: locSize, minSize: 5.5,
      weight: "semibold", fill: C.onTeal3, tracking: 0.12, align: "right", maxWidth: 50, label: "location",
    }).svg,
  );

  const frontRuns = [...runs];
  const svg = svgDoc({
    title: `${card.brand} business card, front`,
    desc: sentences([card.brand, card.tagline, card.location]),
    background: C.tealDark,
    body: parts.join("\n"),
  });
  return { svg, runs: frontRuns };
}

/* -------------------------------------------------------------------------- */
/* Back: details side                                                         */
/* -------------------------------------------------------------------------- */

function buildBack() {
  runs.length = 0;
  const { left: L, right: R, top: T, bottom: B } = SAFE_BOX;
  const parts = [];

  // With both the offer panel and a trust line there's less room, so the
  // QR code and the gaps tighten slightly.
  const trust = str(card.trustLine);
  const compact = Boolean(trust && offerLive);

  // QR code, top right. Its quiet zone is the blank paper around it.
  const qrSize = compact ? 17 : 18;
  const qrX = R - qrSize;
  const code = qr(card.qrUrl, { x: qrX, y: T, size: qrSize, color: C.tealDeep });
  parts.push(code.svg);
  const quiet = 4 * code.moduleMm;
  const colW = qrX - quiet - L; // usable width left of the QR

  const capTop = (size) => CAP * size * MM_PER_PT;

  // Identity
  const nameSize = 15;
  const nameY = T + capTop(nameSize) + 0.25;
  parts.push(text(card.name, { x: L, y: nameY, size: nameSize, minSize: 12, weight: "semibold", fill: C.ink, tracking: -0.02, maxWidth: colW, label: "name" }).svg);
  parts.push(text(card.role, { x: L, y: nameY + 4.3, size: 7, minSize: 6.5, weight: "medium", fill: C.tealText, maxWidth: colW, label: "role" }).svg);

  // QR caption shares a baseline with the price line.
  const priceY = T + qrSize + 3.3;
  parts.push(text(card.qrCaption, { x: qrX + qrSize / 2, y: priceY, size: 6.3, minSize: 5.5, weight: "medium", fill: C.tealText, align: "center", maxWidth: qrSize + 4, label: "qrCaption" }).svg);

  // Services
  const lines = (card.lines || []).map(str).filter(Boolean);
  const lineGap = 3.25;
  let y = priceY - 4.4 - (lines.length - 1) * lineGap;
  for (const l of lines) {
    parts.push(text(l, { x: L, y, size: 7, minSize: 6.2, weight: "regular", fill: C.ink2, maxWidth: colW, label: "lines" }).svg);
    y += lineGap;
  }
  parts.push(text(card.price, { x: L, y: priceY, size: 7.6, minSize: 6.5, weight: "semibold", fill: C.ink, maxWidth: colW, label: "price" }).svg);

  // Contact rows, anchored to the bottom of the safe zone, in two columns:
  // phone | email on the first row, website | Instagram (if any) on the second.
  const rowGap = 4.1;
  const row2 = B - 0.9; // leave room for descenders
  const row1 = row2 - rowGap;
  const iconSize = 2.75;
  const iconGap = 1.3;
  const colGap = 3.5;
  const perPt = (v) => (str(v) ? (shape("regular", str(v), 0).advance * MM_PER_PT) / FONTS.regular.upem : 0);
  const extra = str(card.instagram);
  const leftItems = [card.phone, extra ? card.url : ""].filter((v) => str(v));
  const rightItems = [card.email, extra].filter((v) => str(v));
  const colWidth = (items, size) => (items.length ? Math.max(...items.map((v) => perPt(v) * size)) + iconSize + iconGap : 0);
  let contactSize = 7.2;
  const textRoom = R - L - colGap - 2 * (iconSize + iconGap);
  const textNeed = colWidth(leftItems, contactSize) + colWidth(rightItems, contactSize) - 2 * (iconSize + iconGap);
  if (rightItems.length && textNeed > textRoom) {
    contactSize = Math.max(6.3, Math.floor(((contactSize * textRoom) / textNeed) * 10) / 10);
    warnings.push(`Contact details set at ${contactSize}pt (instead of 7.2pt) so both columns fit.`);
  }
  // Second column on the centre line, nudged left if long details need the room.
  const colB = Math.max(L + colWidth(leftItems, contactSize) + colGap, Math.min(ART.w / 2, R - colWidth(rightItems, contactSize)));
  const contact = (name, value, x, yBase, maxW, label) => {
    if (!str(value)) return;
    const cy = yBase - capTop(contactSize) / 2;
    parts.push(icon(name, { x, y: cy - iconSize / 2, size: iconSize, color: C.teal, stroke: 1.9 }));
    parts.push(text(value, { x: x + iconSize + iconGap, y: yBase, size: contactSize, minSize: 6.3, weight: "regular", fill: C.ink, maxWidth: maxW - iconSize - iconGap, label }).svg);
  };
  contact("phone", card.phone, L, row1, colB - L - colGap, "phone");
  contact("mail", card.email, colB, row1, R - colB, "email");
  contact("globe", card.url, L, row2, extra ? colB - L - colGap : R - L, "url");
  if (extra) contact("instagram", extra, colB, row2, R - colB, "instagram");

  // Optional trust line (only real, held credentials) sits above the contacts.
  let contactTop = row1 - capTop(contactSize) - 0.2;
  if (trust) {
    const ty = row1 - (compact ? 4.0 : 4.3);
    parts.push(icon("checkCircle", { x: L - 0.15, y: ty - capTop(6.2) / 2 - 1.4, size: 2.8, color: C.teal, stroke: 1.9 }));
    parts.push(text(trust, { x: L + 3.8, y: ty, size: 6.2, minSize: 5.6, weight: "medium", fill: C.ink2, maxWidth: R - L - 3.8, label: "trustLine" }).svg);
    contactTop = ty - capTop(6.2);
  }

  // Founding Families offer: a soft teal panel like the site's accent card.
  if (offerLive) {
    const top = priceY + (compact ? 2.7 : 3.6);
    const bottom = contactTop - (compact ? 2.6 : 3.4);
    const h = bottom - top;
    if (h < 7.2) problems.push("Not enough room for the offer panel; shorten the trust line or switch the offer off.");
    const pad = 2.5;
    parts.push(`<rect x="${fmt(L)}" y="${fmt(top)}" width="${fmt(R - L)}" height="${fmt(h)}" rx="1.6" fill="${C.tealSoft}"/>`);
    const titleSize = 6.8;
    const termsSize = 6.2;
    const leading = 3.15;
    const block = capTop(titleSize) + leading; // cap top → terms baseline
    const t1 = top + (h - block) / 2 + capTop(titleSize);
    parts.push(icon("sparkle", { x: L + pad - 0.2, y: t1 - capTop(titleSize) / 2 - 1.35, size: 2.7, color: C.tealText, stroke: 1.8 }));
    parts.push(text(offer.title, { x: L + pad + 3.3, y: t1, size: titleSize, minSize: 6, weight: "semibold", fill: C.tealText, maxWidth: R - L - 2 * pad - 3.3, label: "offer.title" }).svg);
    parts.push(text(offer.terms, { x: L + pad + 3.3, y: t1 + leading, size: termsSize, minSize: 5.8, weight: "regular", fill: C.ink2, maxWidth: R - L - 2 * pad - 3.3, label: "offer.terms" }).svg);
  }

  const backRuns = [...runs];
  const svg = svgDoc({
    title: `${card.brand} business card, back`,
    desc: sentences([
      card.name, card.role, ...lines, card.price,
      offerLive ? `${offer.title}. ${offer.terms}` : "",
      card.trustLine, card.phone, card.email, card.url, card.instagram,
      `QR code: ${card.qrUrl}`,
    ]),
    background: C.paper,
    body: parts.join("\n"),
  });
  return { svg, runs: backRuns, code };
}

/* -------------------------------------------------------------------------- */
/* Proof overlay (previews only, never in the print files)                    */
/* -------------------------------------------------------------------------- */

function proofOverlay(cardRuns) {
  const magenta = "#e6007e";
  const cyan = "#0098d8";
  const amber = "#d98200";
  const o = [];
  const bleedRing = `M0 0H${ART.w}V${ART.h}H0Z M${BLEED} ${BLEED}V${ART.h - BLEED}H${ART.w - BLEED}V${BLEED}Z`;
  o.push(
    `<path fill-rule="evenodd" fill="#ffffff" fill-opacity="0.7" d="${bleedRing}"/>`,
    `<path fill-rule="evenodd" fill="${magenta}" fill-opacity="0.12" d="${bleedRing}"/>`,
    `<rect x="${BLEED}" y="${BLEED}" width="${TRIM.w}" height="${TRIM.h}" fill="none" stroke="${magenta}" stroke-width="0.15"/>`,
    `<rect x="${SAFE_BOX.left}" y="${SAFE_BOX.top}" width="${SAFE_BOX.right - SAFE_BOX.left}" height="${SAFE_BOX.bottom - SAFE_BOX.top}" fill="none" stroke="${cyan}" stroke-width="0.15" stroke-dasharray="0.9 0.6"/>`,
  );
  const label = (t, x, y, fill, align = "left") => text(t, { x, y, size: 4.2, weight: "semibold", fill, align }).svg;
  o.push(label("BLEED 3 mm", 0.8, 2.2, magenta));
  o.push(label(`TRIM ${TRIM.w} × ${TRIM.h} mm`, ART.w / 2, 2.2, magenta, "center"));
  o.push(label("SAFE ZONE 5 mm", ART.w - 0.8, 2.2, cyan, "right"));
  for (const r of cardRuns.filter((r) => r.placeholder)) {
    o.push(
      `<rect x="${fmt(r.x - 0.6)}" y="${fmt(r.y - r.capH - 0.8)}" width="${fmt(r.width + 1.2)}" height="${fmt(r.capH + 1.9)}" rx="0.5" fill="none" stroke="${amber}" stroke-width="0.22" stroke-dasharray="0.7 0.4"/>`,
    );
  }
  if (cardRuns.some((r) => r.placeholder)) o.push(label("AMBER = PLACEHOLDER, EDIT card.json", 0.8, ART.h - 0.9, amber));
  return o.join("\n");
}

const withOverlay = (svg, overlay) => svg.replace("</svg>", `${overlay}\n</svg>`);
const inline = (svg) => svg.replace(/^<\?xml[^>]*>\s*/, "");
const trimmed = (svg) => inline(svg).replace(`viewBox="0 0 ${ART.w} ${ART.h}"`, `viewBox="${BLEED} ${BLEED} ${TRIM.w} ${TRIM.h}"`);

/* -------------------------------------------------------------------------- */
/* Render                                                                     */
/* -------------------------------------------------------------------------- */

function loadPlaywright() {
  try {
    return require("playwright");
  } catch {
    console.error(
      "\nPlaywright isn't installed. In this folder run:\n  npm install\n  npx playwright install chromium\nthen run npm run build again.\n",
    );
    process.exit(1);
  }
}

async function main() {
  const front = buildFront();
  const back = buildBack();

  fs.writeFileSync(path.join(HERE, "front.svg"), front.svg);
  fs.writeFileSync(path.join(HERE, "back.svg"), back.svg);

  const previewDir = path.join(HERE, "preview");
  fs.mkdirSync(previewDir, { recursive: true });

  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();

    // 1. Print PDF: two 96 × 61 mm pages, vector. Chromium snaps page sizes
    //    to 1/300 inch, so it renders onto a slightly larger sheet and pdf-lib
    //    then sets exact Media/Bleed/Trim boxes around the artwork.
    const over = 0.3; // mm of spare sheet on the right and bottom, cropped away below
    await page.setContent(
      `<!doctype html><html><head><meta charset="utf-8"><style>
        @page { size: ${ART.w + over}mm ${ART.h + over}mm; margin: 0 }
        html, body { margin: 0; padding: 0 }
        .page { width: ${ART.w + over}mm; height: ${ART.h + over}mm; overflow: hidden; break-after: page }
        .page:last-child { break-after: auto }
        svg { display: block; width: ${ART.w}mm; height: ${ART.h}mm }
      </style></head><body>
        <div class="page">${inline(front.svg)}</div>
        <div class="page">${inline(back.svg)}</div>
      </body></html>`,
    );
    const rawPdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    const pdf = await PDFDocument.load(rawPdf);
    const pt = (mm) => (mm / 25.4) * 72;
    const [wPt, hPt, bPt] = [pt(ART.w), pt(ART.h), pt(BLEED)];
    for (const p of pdf.getPages()) {
      const H = p.getMediaBox().height; // artwork is anchored to the top-left
      const y0 = H - hPt;
      p.setMediaBox(0, y0, wPt, hPt);
      p.setCropBox(0, y0, wPt, hPt);
      p.setBleedBox(0, y0, wPt, hPt);
      p.setTrimBox(bPt, y0 + bPt, wPt - 2 * bPt, hPt - 2 * bPt);
    }
    pdf.setTitle(`${str(card.brand)} business card`);
    pdf.setSubject(`${TRIM.w} × ${TRIM.h} mm business card with ${BLEED} mm bleed. Page 1 front, page 2 back.`);
    pdf.setCreator("brand/business-card/generate.mjs");
    pdf.setProducer("Chromium (Playwright) + pdf-lib");
    const pdfPath = path.join(HERE, "business-card.pdf");
    fs.writeFileSync(pdfPath, await pdf.save());
    // Single-sided copies for printers that want one file per side.
    for (const [i, side] of [[0, "front"], [1, "back"]]) {
      const one = await PDFDocument.create();
      const [copied] = await one.copyPages(pdf, [i]);
      one.addPage(copied);
      one.setTitle(`${str(card.brand)} business card, ${side}`);
      one.setCreator("brand/business-card/generate.mjs");
      fs.writeFileSync(path.join(HERE, `business-card-${side}.pdf`), await one.save());
    }
    back.pdfPages = pdf.getPageCount();
    back.pdfSize = pdf.getPages().map((p) => p.getMediaBox());

    // 2. PNG previews. 20 px per mm (≈ 508 dpi) keeps every edge on a whole pixel.
    const shot = async (svg, wMm, hMm, pxPerMm, file) => {
      const w = Math.round(wMm * pxPerMm);
      const h = Math.round(hMm * pxPerMm);
      await page.setViewportSize({ width: w, height: h });
      await page.setContent(
        `<!doctype html><html><head><style>html,body{margin:0;background:#fff}svg{display:block;width:${w}px;height:${h}px}</style></head><body>${svg}</body></html>`,
      );
      const buf = await page.screenshot({ path: file, clip: { x: 0, y: 0, width: w, height: h } });
      return buf;
    };
    await shot(trimmed(front.svg), TRIM.w, TRIM.h, 20, path.join(previewDir, "front.png"));
    const backPng = await shot(trimmed(back.svg), TRIM.w, TRIM.h, 20, path.join(previewDir, "back.png"));
    await shot(inline(withOverlay(front.svg, proofOverlay(front.runs))), ART.w, ART.h, 14, path.join(previewDir, "front-proof.png"));
    await shot(inline(withOverlay(back.svg, proofOverlay(back.runs))), ART.w, ART.h, 14, path.join(previewDir, "back-proof.png"));

    // 3. Mockup: both sides on a soft neutral ground.
    const cw = 1000;
    const ch = Math.round((cw * TRIM.h) / TRIM.w);
    await page.setViewportSize({ width: 2400, height: 1300 });
    await page.setContent(
      `<!doctype html><html><head><style>
        html,body{margin:0;width:2400px;height:1300px}
        body{display:flex;align-items:center;justify-content:center;gap:120px;
          background:radial-gradient(120% 90% at 50% 0%, #fbfaf8 0%, #f1efec 60%, #e9e6e2 100%)}
        .card{width:${cw}px;height:${ch}px;border-radius:7px;overflow:hidden;
          box-shadow:0 1px 2px rgb(0 0 0/.06),0 10px 24px rgb(0 0 0/.08),0 40px 80px rgb(0 0 0/.10)}
        .card svg{display:block;width:${cw}px;height:${ch}px}
      </style></head><body>
        <div class="card">${trimmed(front.svg)}</div>
        <div class="card">${trimmed(back.svg)}</div>
      </body></html>`,
    );
    await page.screenshot({ path: path.join(previewDir, "mockup.png") });

    // 4. Prove the QR code scans and opens the right page.
    const png = PNG.sync.read(backPng);
    const found = jsQR(new Uint8ClampedArray(png.data.buffer, png.data.byteOffset, png.data.length), png.width, png.height);
    if (!found) {
      problems.push("The QR code on the back didn't scan in the test render.");
    } else if (found.data !== card.qrUrl) {
      problems.push(`The QR code scans as ${found.data}, not ${card.qrUrl}.`);
    }
    back.scanned = found?.data;

    // 5. Check the PDF page size.
    for (const box of back.pdfSize) {
      if (Math.abs(box.width - wPt) > 0.05 || Math.abs(box.height - hPt) > 0.05) {
        problems.push(`PDF page is ${fmt(box.width)} × ${fmt(box.height)} pt, expected ${fmt(wPt)} × ${fmt(hPt)} pt.`);
      }
    }
  } finally {
    await browser.close();
  }

  /* Report */
  const rel = (p) => path.relative(process.cwd(), path.join(HERE, p)) || ".";
  console.log("\nMelody's Babysitting business card");
  console.log(`  ${rel("front.svg")}, ${rel("back.svg")}  (96 × 61 mm with 3 mm bleed, text outlined)`);
  console.log(`  ${rel("business-card.pdf")}  (${back.pdfPages} pages, 96 × 61 mm, trim box 90 × 55 mm) ← send this to the printer`);
  console.log(`  ${rel("business-card-front.pdf")}, ${rel("business-card-back.pdf")}  (one side each, if the printer asks)`);
  console.log(`  ${rel("preview")}/front.png, back.png, front-proof.png, back-proof.png, mockup.png`);
  console.log(
    `  QR: version ${back.code.version}, ${back.code.modules} modules, ${fmt(back.code.moduleMm)} mm each → ${back.scanned ? `scans as ${back.scanned}` : "DID NOT SCAN"}`,
  );
  console.log(`  Offer: ${offer ? (offerLive ? `included (until ${offer.expires})` : "expired, left off") : "off"}`);
  for (const w of new Set(warnings)) console.log(`  note: ${w}`);
  if (problems.length) {
    console.log(`\n  ${STRICT ? "NOT READY TO PRINT" : "Before you print"}:`);
    for (const p of problems) console.log(`   - ${p}`);
  } else {
    console.log("\n  Ready to print. Scan the QR on a printed proof before ordering a full run.");
  }
  console.log("");
  const qrBroken = problems.some((p) => p.startsWith("The QR code"));
  if (qrBroken || (STRICT && problems.length)) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
