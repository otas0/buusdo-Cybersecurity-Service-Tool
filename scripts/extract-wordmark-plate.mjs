#!/usr/bin/env node
/**
 * Soft-matte extract of the designer CST wordmark plate → light/dark transparent assets.
 *
 *   node scripts/extract-wordmark-plate.mjs
 *   npm run extract:wordmark-plate
 *
 * Reads (first hit):
 *   shared/brand/source/designer/buusdo-cst-wordmark-reference.png
 *   shared/brand/source/buusdo-wordmark-light-plate.png
 *
 * Writes:
 *   - cropped light plates under shared/brand/source/
 *   - wordmark / logo PNG+SVG under public/brand, shared/brand, china-pages,
 *     desktop-app/public/brand, survey-cloudflare/site/assets
 *
 * Does **not** touch favicon / mark / tray icons (black + Halt orange stay on
 * sync:brand-web mark path only).
 *
 * After running, bump survey-cloudflare/site/index.html wordmark ?v= (see docs/SURVEY_ROUND2.md).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, "shared/brand/source");
const designerDir = path.join(sourceDir, "designer");

const TEXT = [0xf3, 0xf1, 0xea];
const MUTED = [0x8d, 0x89, 0x7f];
const CHARCOAL = [0x54, 0x54, 0x54];
const SCALE = 3;

function clamp(n) {
  return n < 0 ? 0 : n > 255 ? 255 : n | 0;
}

function lum(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function isCharcoal(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const L = lum(r, g, b);
  return max - min <= 18 && L >= 55 && L <= 120;
}

function near(r, g, b, t, tol = 16) {
  return Math.abs(r - t[0]) <= tol && Math.abs(g - t[1]) <= tol && Math.abs(b - t[2]) <= tol;
}

function extract(data, w, h, c, mode) {
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0, j = 0; i < data.length; i += c, j += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const L = lum(r, g, b);

    if (L >= 250 || Math.min(r, g, b) >= 248) {
      out[j] = out[j + 1] = out[j + 2] = out[j + 3] = 0;
      continue;
    }

    // Solid charcoal u-card first — never treat #545454 as black@alpha.
    if (near(r, g, b, CHARCOAL) || (isCharcoal(r, g, b) && Math.min(r, g, b) >= 70)) {
      if (mode === "light") {
        out[j] = CHARCOAL[0];
        out[j + 1] = CHARCOAL[1];
        out[j + 2] = CHARCOAL[2];
      } else {
        out[j] = MUTED[0];
        out[j + 1] = MUTED[1];
        out[j + 2] = MUTED[2];
      }
      out[j + 3] = 255;
      continue;
    }

    if (Math.max(r, g, b) <= 18) {
      if (mode === "light") {
        out[j] = out[j + 1] = out[j + 2] = 0;
      } else {
        out[j] = TEXT[0];
        out[j + 1] = TEXT[1];
        out[j + 2] = TEXT[2];
      }
      out[j + 3] = 255;
      continue;
    }

    const paper = Math.min(r, g, b);
    let a = 255 - paper;
    if (a < 6) {
      out[j] = out[j + 1] = out[j + 2] = out[j + 3] = 0;
      continue;
    }
    const af = a / 255;
    const ir = clamp(Math.round((r - 255 * (1 - af)) / af));
    const ig = clamp(Math.round((g - 255 * (1 - af)) / af));
    const ib = clamp(Math.round((b - 255 * (1 - af)) / af));

    if (mode === "light") {
      if (isCharcoal(ir, ig, ib) || isCharcoal(r, g, b)) {
        out[j] = CHARCOAL[0];
        out[j + 1] = CHARCOAL[1];
        out[j + 2] = CHARCOAL[2];
      } else {
        out[j] = out[j + 1] = out[j + 2] = 0;
      }
      out[j + 3] = a;
    } else if (isCharcoal(ir, ig, ib) || isCharcoal(r, g, b)) {
      out[j] = MUTED[0];
      out[j + 1] = MUTED[1];
      out[j + 2] = MUTED[2];
      out[j + 3] = a;
    } else {
      out[j] = TEXT[0];
      out[j + 1] = TEXT[1];
      out[j + 2] = TEXT[2];
      out[j + 3] = a;
    }
  }
  return out;
}

function bboxOfAlpha(raw, w, h, thr = 10) {
  let minX = w;
  let minY = h;
  let maxX = 0;
  let maxY = 0;
  let hit = false;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (raw[(y * w + x) * 4 + 3] > thr) {
        hit = true;
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
      }
    }
  }
  return hit
    ? { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 }
    : { left: 0, top: 0, width: w, height: h };
}

function svgWrap(pngBuf, w, h) {
  const b64 = pngBuf.toString("base64");
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="buusdo Cybersecurity Service Tool">
  <title>buusdo Cybersecurity Service Tool</title>
  <image width="${w}" height="${h}" href="data:image/png;base64,${b64}" />
</svg>
`;
}

function resolveSource() {
  const candidates = [
    path.join(designerDir, "buusdo-cst-wordmark-reference.png"),
    path.join(designerDir, "buusdo-cst-full-lockup.png"),
    path.join(sourceDir, "buusdo-wordmark-light-plate.png"),
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error(
    "No designer plate found. Place shared/brand/source/designer/buusdo-cst-wordmark-reference.png",
  );
}

const srcPath = resolveSource();
const { data, info } = await sharp(srcPath).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: w, height: h, channels: c } = info;
const lightRaw = extract(data, w, h, c, "light");
const darkRaw = extract(data, w, h, c, "dark");
const box = bboxOfAlpha(lightRaw, w, h);
const pad = 8;
const crop = {
  left: Math.max(0, box.left - pad),
  top: Math.max(0, box.top - pad),
  width: Math.min(w - Math.max(0, box.left - pad), box.width + pad * 2),
  height: Math.min(h - Math.max(0, box.top - pad), box.height + pad * 2),
};

async function finish(raw) {
  const cropped = await sharp(raw, { raw: { width: w, height: h, channels: 4 } })
    .extract(crop)
    .png()
    .toBuffer();
  const m = await sharp(cropped).metadata();
  return sharp(cropped)
    .resize(m.width * SCALE, m.height * SCALE, { kernel: sharp.kernel.lanczos3 })
    .png({ compressionLevel: 9 })
    .toBuffer();
}

const lightPng = await finish(lightRaw);
const darkPng = await finish(darkRaw);
const lightMeta = await sharp(lightPng).metadata();
const darkMeta = await sharp(darkPng).metadata();
const lightSvg = svgWrap(lightPng, lightMeta.width, lightMeta.height);
const darkSvg = svgWrap(darkPng, darkMeta.width, darkMeta.height);

const plate1x = await sharp(srcPath).extract(crop).removeAlpha().png().toBuffer();
const plateMeta = await sharp(plate1x).metadata();
const square = Math.max(plateMeta.width, plateMeta.height);
const logoPlate = await sharp(plate1x)
  .extend({
    top: Math.floor((square - plateMeta.height) / 2),
    bottom: Math.ceil((square - plateMeta.height) / 2),
    left: Math.floor((square - plateMeta.width) / 2),
    right: Math.ceil((square - plateMeta.width) / 2),
    background: { r: 255, g: 255, b: 255, alpha: 1 },
  })
  .png()
  .toBuffer();

fs.mkdirSync(designerDir, { recursive: true });
fs.writeFileSync(path.join(sourceDir, "buusdo-wordmark-light-plate.png"), plate1x);
fs.writeFileSync(path.join(sourceDir, "buusdo-logo-light-plate.png"), logoPlate);

const targets = [
  "survey-cloudflare/site/assets",
  "public/brand",
  "shared/brand",
  "china-pages/assets",
  "desktop-app/public/brand",
];

for (const t of targets) {
  const dir = path.join(root, t);
  if (!fs.existsSync(dir)) continue;
  fs.writeFileSync(path.join(dir, "buusdo-wordmark.svg"), darkSvg);
  fs.writeFileSync(path.join(dir, "buusdo-wordmark-on-light.svg"), lightSvg);
  fs.writeFileSync(path.join(dir, "buusdo-wordmark.png"), darkPng);
  fs.writeFileSync(path.join(dir, "buusdo-wordmark-on-light.png"), lightPng);
  if (t !== "survey-cloudflare/site/assets") {
    fs.writeFileSync(path.join(dir, "buusdo-logo.svg"), darkSvg);
    fs.writeFileSync(path.join(dir, "buusdo-logo-on-light.svg"), lightSvg);
    fs.writeFileSync(path.join(dir, "buusdo-logo.png"), darkPng);
    fs.writeFileSync(path.join(dir, "buusdo-logo-on-light.png"), lightPng);
  }
}

console.info("[extract:wordmark-plate] source:", path.relative(root, srcPath));
console.info("[extract:wordmark-plate] crop:", crop);
console.info(
  `[extract:wordmark-plate] wrote light ${lightMeta.width}×${lightMeta.height}, dark ${darkMeta.width}×${darkMeta.height}`,
);
console.info(
  "[extract:wordmark-plate] favicon/mark/tray untouched — bump survey wordmark ?v= in survey-cloudflare/site/index.html",
);
console.info(
  "[extract:wordmark-plate] exhibit/ + public/og.png not updated (deferred — see docs/SURVEY_ROUND2.md)",
);
