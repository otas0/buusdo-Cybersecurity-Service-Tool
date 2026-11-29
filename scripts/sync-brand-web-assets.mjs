/**
 * Build transparent dark-field brand assets + chrome icons from light-plate sources.
 *
 * Usage: node scripts/sync-brand-web-assets.mjs
 *
 * Also rebuilds: favicon, apple-touch, extension icons, Safari AppIcon set,
 * desktop tray PNG/ICO, OG, store FRAME. Does not invent a fake path-wordmark —
 * wait for designer SVG under shared/brand/source/buusdo-wordmark-paths.svg.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, "shared/brand/source");
const targets = [
  "public/brand",
  "shared/brand",
  "china-pages/assets",
  "extension/icons",
  "desktop-app/public/brand",
];

const BG = "#0e0e0e";
const TEXT = "#f3f1ea";
const HALT = "#ff4d00";
const MUTED = "#8d897f";
const label = "buusdo Cybersecurity Service Tool";
/** Regenerate wordmark/mark from path SVGs instead of live website goldens. */
const forcePaths = process.argv.includes("--force-paths");
/**
 * Wordmark source priority:
 *   1. designer/buusdo-cst-full-lockup.png present (or --from-plate)
 *        → soft-matte from buusdo-wordmark-light-plate.png
 *   2. --force-paths    → buusdo-wordmark-paths.svg vectors
 *   3. live/ goldens    → only with --keep-live (CST lockup wins by default)
 *   4. paths.svg / light plate fallbacks
 * Favicon/mark/tray always come from the mark path (black+#ff4d00), never the plate.
 */
const designerLockupPath = path.join(
  sourceDir,
  "designer/buusdo-cst-full-lockup.png",
);
const fromPlate =
  process.argv.includes("--from-plate") ||
  (fs.existsSync(designerLockupPath) && !process.argv.includes("--keep-live"));

/**
 * Wordmark u-card on light plates is charcoal #545454 — never Halt orange, never invert to cream.
 * REMOVE this heuristic when `shared/brand/source/buusdo-wordmark-paths.svg` ships
 * (vector fills carry charcoal/muted explicitly — see docs/BRAND_U_CARD.md).
 */
function isCharcoalUCard(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  return max - min <= 18 && lum >= 55 && lum <= 120;
}

function parseHex(hex) {
  const h = hex.replace("#", "");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

const MUTED_RGB = parseHex(MUTED);
const TEXT_RGB = parseHex(TEXT);

function clampByte(n) {
  return n < 0 ? 0 : n > 255 ? 255 : n | 0;
}

function pixelLum(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

/**
 * Soft white-matte extract (micrometer-smooth AA).
 * Charcoal u-card is detected as solid ink first — never treat #545454 as
 * “black at partial alpha” (that collapses the card to black).
 */
async function toLightTransparent(pngBuf) {
  const { data, info } = await sharp(pngBuf)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0, j = 0; i < data.length; i += c, j += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const L = pixelLum(r, g, b);
    if (L >= 250 || Math.min(r, g, b) >= 248) {
      out[j] = out[j + 1] = out[j + 2] = out[j + 3] = 0;
      continue;
    }
    if (isCharcoalUCard(r, g, b) && Math.min(r, g, b) >= 70) {
      out[j] = 0x54;
      out[j + 1] = 0x54;
      out[j + 2] = 0x54;
      out[j + 3] = 255;
      continue;
    }
    if (Math.max(r, g, b) <= 18) {
      out[j] = out[j + 1] = out[j + 2] = 0;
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
    const ir = clampByte(Math.round((r - 255 * (1 - af)) / af));
    const ig = clampByte(Math.round((g - 255 * (1 - af)) / af));
    const ib = clampByte(Math.round((b - 255 * (1 - af)) / af));
    if (isCharcoalUCard(ir, ig, ib) || isCharcoalUCard(r, g, b)) {
      out[j] = 0x54;
      out[j + 1] = 0x54;
      out[j + 2] = 0x54;
      out[j + 3] = a;
    } else {
      out[j] = out[j + 1] = out[j + 2] = 0;
      out[j + 3] = a;
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

async function toDarkTransparent(pngBuf) {
  const { data, info } = await sharp(pngBuf)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  const out = Buffer.alloc(w * h * 4);
  for (let i = 0, j = 0; i < data.length; i += c, j += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const L = pixelLum(r, g, b);
    if (L >= 250 || Math.min(r, g, b) >= 248) {
      out[j] = out[j + 1] = out[j + 2] = out[j + 3] = 0;
      continue;
    }
    if (isCharcoalUCard(r, g, b) && Math.min(r, g, b) >= 70) {
      out[j] = MUTED_RGB[0];
      out[j + 1] = MUTED_RGB[1];
      out[j + 2] = MUTED_RGB[2];
      out[j + 3] = 255;
      continue;
    }
    if (Math.max(r, g, b) <= 18) {
      out[j] = TEXT_RGB[0];
      out[j + 1] = TEXT_RGB[1];
      out[j + 2] = TEXT_RGB[2];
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
    const ir = clampByte(Math.round((r - 255 * (1 - af)) / af));
    const ig = clampByte(Math.round((g - 255 * (1 - af)) / af));
    const ib = clampByte(Math.round((b - 255 * (1 - af)) / af));
    if (isCharcoalUCard(ir, ig, ib) || isCharcoalUCard(r, g, b)) {
      out[j] = MUTED_RGB[0];
      out[j + 1] = MUTED_RGB[1];
      out[j + 2] = MUTED_RGB[2];
      out[j + 3] = a;
    } else {
      out[j] = TEXT_RGB[0];
      out[j + 1] = TEXT_RGB[1];
      out[j + 2] = TEXT_RGB[2];
      out[j + 3] = a;
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
}

function svgWrap(pngBuf, w, h) {
  const b64 = pngBuf.toString("base64");
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">
  <title>${label}</title>
  <image width="${w}" height="${h}" href="data:image/png;base64,${b64}" preserveAspectRatio="xMidYMid meet"/>
</svg>
`;
}

/** Drop paper / fringe paths from the traced path SVG (keep ink + u-card). */
function stripPaperPaths(svg) {
  return svg.replace(/<path\b[^>]*>/gi, (tag) => {
    const fill = (tag.match(/\bfill="([^"]+)"/i) || [])[1] || "";
    const f = fill.toLowerCase().replace(/\s+/g, "");
    if (
      f === "#ffffff" ||
      f === "#fff" ||
      f === "#00000000" ||
      /^rgb\(25[0-5],/.test(f) ||
      /^rgb\(22[0-9],/.test(f) ||
      /^rgb\(23[0-9],/.test(f) ||
      /^rgb\(24[0-9],/.test(f)
    ) {
      return "";
    }
    // Full-bleed plate (any fill) covering the viewBox — remove.
    if (/d="M\s*0\s+0\s+L\s*405/i.test(tag) && /L\s*0\s+138/i.test(tag)) return "";
    return tag;
  });
}

/**
 * True vector wordmarks (not PNG-in-SVG). Dark field uses cream ink + muted u-card;
 * on-light keeps charcoal u-card + near-black ink.
 */
function vectorWordmarksFromPaths(pathSvg) {
  const cleaned = stripPaperPaths(pathSvg)
    .replace(/^\uFEFF/, "")
    .replace(/^<\?xml[^?]*\?>\s*/i, "")
    .replace(/\swidth="405"/, "")
    .replace(/\sheight="138"/, "")
    .trim();
  const header = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  const withLabel = /aria-label="/i.test(cleaned)
    ? cleaned.replace(/\baria-label="[^"]*"/i, `aria-label="${label}"`)
    : cleaned.replace(/<svg\b/i, `<svg aria-label="${label}"`);
  const darkBody = withLabel
    .replace(/\bfill="#000000"/gi, `fill="${TEXT}"`)
    .replace(/\bfill="#000"/gi, `fill="${TEXT}"`)
    .replace(/\bfill="rgb\(0,0,0\)"/gi, `fill="${TEXT}"`)
    .replace(/\bfill="#545454"/gi, `fill="${MUTED}"`);
  const lightBody = withLabel
    .replace(/\bfill="#000000"/gi, 'fill="#1a1916"')
    .replace(/\bfill="#000"/gi, 'fill="#1a1916"')
    .replace(/\bfill="rgb\(0,0,0\)"/gi, 'fill="#1a1916"');
  return {
    darkSvg: header + darkBody,
    lightSvg: header + lightBody
  };
}

/** Hi-DPI raster from vector — 3× master so retina / zoom stay smooth. */
const WORDMARK_SCALE = 3;
const WORDMARK_W = 405;
const WORDMARK_H = 138;

async function pngFromWordmarkSvg(svg) {
  return sharp(Buffer.from(svg))
    .resize(WORDMARK_W * WORDMARK_SCALE, WORDMARK_H * WORDMARK_SCALE, {
      fit: "fill",
      kernel: sharp.kernel.lanczos3
    })
    .png()
    .toBuffer();
}

/**
 * U-card from shared/brand/source/buusdo-wordmark-paths.svg — same fold @ 153.74, not a fake quad.
 * Scaled into 64×64 with padding; rear drawn under front (cream peek + muted face on dark field).
 */
const UCARD_REAR_SRC = [
  [102.2, 21.36],
  [188.83, 14.88],
  [188.83, 81.89],
  [102.2, 79.93],
];
const UCARD_FRONT_SRC = [
  [102.2, 21.51],
  [153.74, 22.58],
  [188.83, 81.6],
  [102.2, 79.47],
];

function uCardIconPoints(rear, front, size = 64, pad = 6) {
  const all = [...rear, ...front];
  const minX = Math.min(...all.map((p) => p[0]));
  const maxX = Math.max(...all.map((p) => p[0]));
  const minY = Math.min(...all.map((p) => p[1]));
  const maxY = Math.max(...all.map((p) => p[1]));
  const w = maxX - minX;
  const h = maxY - minY;
  const inner = size - pad * 2;
  const scale = Math.min(inner / w, inner / h);
  const ox = (size - w * scale) / 2;
  const oy = (size - h * scale) / 2;
  const fmt = (pts) =>
    pts
      .map(([x, y]) => {
        const sx = ox + (x - minX) * scale;
        const sy = oy + (y - minY) * scale;
        return `${sx.toFixed(2)},${sy.toFixed(2)}`;
      })
      .join(" ");
  return { rear: fmt(rear), front: fmt(front) };
}

const { rear: MARK_REAR, front: MARK_FRONT } = uCardIconPoints(
  UCARD_REAR_SRC,
  UCARD_FRONT_SRC,
);

/**
 * Canonical mark (favicon / tray / toolbar) — designer ref:
 * shared/brand/source/designer/buusdo-mark-favicon-reference.png
 * Black rear + Halt-orange front on dark plate. Never cream / muted fav faces.
 * Prefer shared/brand/source/live/favicon.svg only when it already matches that rule.
 */
const liveFaviconPath = path.join(sourceDir, "live/favicon.svg");
const markFromPaths = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="buusdo">
  <title>buusdo</title>
  <rect width="64" height="64" fill="#0e0e0e"/>
  <polygon fill="#000000" points="${MARK_REAR}"/>
  <polygon fill="${HALT}" points="${MARK_FRONT}"/>
</svg>
`;
function isCanonicalMarkSvg(svgText) {
  const s = String(svgText || "");
  return (
    /fill="#000000"/i.test(s) &&
    new RegExp(`fill="${HALT}"`, "i").test(s) &&
    !/fill="#f3f1ea"/i.test(s) &&
    !/fill="#8d897f"/i.test(s)
  );
}
const liveFav =
  fs.existsSync(liveFaviconPath) ? fs.readFileSync(liveFaviconPath, "utf8") : "";
const markCanonical =
  !forcePaths && isCanonicalMarkSvg(liveFav) ? liveFav : markFromPaths;
if (markCanonical === liveFav) {
  console.info(
    "[sync:brand-web] Using live favicon/mark from shared/brand/source/live/favicon.svg",
  );
} else {
  console.info(
    "[sync:brand-web] Using black+#ff4d00 canonical mark (live favicon missing or non-canonical)",
  );
  fs.mkdirSync(path.dirname(liveFaviconPath), { recursive: true });
  fs.writeFileSync(liveFaviconPath, markFromPaths);
}

const markDark = markCanonical;
const markHalt = markCanonical;

/** Favicon / tray / toolbar = same live mark. */
const faviconSvg = markCanonical;

/** Extension toolbar — same canonical mark. */
const extensionIconSvg = faviconSvg;

const templateSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <polygon fill="#ffffff" points="${MARK_REAR}"/>
  <polygon fill="#ffffff" fill-opacity="0.55" points="${MARK_FRONT}"/>
</svg>
`;

/** Build a multi-size ICO that embeds PNG payloads (Vista+). */
function buildPngIco(pngBuffers) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);
  const entries = [];
  let offset = 6 + count * 16;
  for (const png of pngBuffers) {
    const meta = sharpMetaSize(png);
    const entry = Buffer.alloc(16);
    entry.writeUInt8(meta.width >= 256 ? 0 : meta.width, 0);
    entry.writeUInt8(meta.height >= 256 ? 0 : meta.height, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += png.length;
  }
  return Buffer.concat([header, ...entries, ...pngBuffers]);
}

function sharpMetaSize(png) {
  // Width/height are encoded in IHDR; read without async for known buffers we just wrote.
  const w = png.readUInt32BE(16);
  const h = png.readUInt32BE(20);
  return { width: w, height: h };
}

async function pngFromSvg(svg, size) {
  return sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();
}

/** Canonical ship lockup = live website (workers.dev). Do not regenerate unless --force-paths. */
const liveDir = path.join(sourceDir, "live");
const liveWordLight = path.join(liveDir, "buusdo-wordmark-on-light.svg");
const liveWordDark = path.join(liveDir, "buusdo-wordmark.svg");
function isLiveWebsiteWordmark(svgText) {
  return /Full path export\. u-card fill #545454 only/i.test(String(svgText || ""));
}

const designerPath = path.join(sourceDir, "buusdo-wordmark-paths.svg");
let wordDark;
let wordLight;
let wordDarkSvg;
let wordLightSvg;
const keepLive =
  !forcePaths &&
  !fromPlate &&
  fs.existsSync(liveWordLight) &&
  fs.existsSync(liveWordDark) &&
  isLiveWebsiteWordmark(fs.readFileSync(liveWordLight, "utf8")) &&
  isLiveWebsiteWordmark(fs.readFileSync(liveWordDark, "utf8"));

if (keepLive) {
  // Hard rule: ship the same wordmark as https://buusdocst.mtsu.workers.dev/brand/*
  wordLightSvg = fs.readFileSync(liveWordLight, "utf8");
  wordDarkSvg = fs.readFileSync(liveWordDark, "utf8");
  const lightPng = path.join(liveDir, "buusdo-wordmark-on-light.png");
  const darkPng = path.join(liveDir, "buusdo-wordmark.png");
  wordLight = fs.existsSync(lightPng)
    ? fs.readFileSync(lightPng)
    : await pngFromWordmarkSvg(wordLightSvg);
  wordDark = fs.existsSync(darkPng)
    ? fs.readFileSync(darkPng)
    : await pngFromWordmarkSvg(wordDarkSvg);
  console.info(
    "[sync:brand-web] Using live website Full path export wordmarks from shared/brand/source/live/ (pass --force-paths to regenerate).",
  );
} else if (fromPlate || !fs.existsSync(designerPath)) {
  if (fs.existsSync(designerLockupPath)) {
    console.info(
      "[sync:brand-web] Designer CST lockup → soft-matte plates:",
      path.relative(root, designerLockupPath),
    );
  }
  const wordSrc = fs.readFileSync(path.join(sourceDir, "buusdo-wordmark-light-plate.png"));
  console.info(
    "[sync:brand-web] Soft-matte extract from light plate:",
    path.relative(root, path.join(sourceDir, "buusdo-wordmark-light-plate.png")),
  );
  const meta = await sharp(wordSrc).metadata();
  const hi = await sharp(wordSrc)
    .resize((meta.width || WORDMARK_W) * WORDMARK_SCALE, (meta.height || WORDMARK_H) * WORDMARK_SCALE, {
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toBuffer();
  wordDark = await toDarkTransparent(hi);
  wordLight = await toLightTransparent(hi);
  const wordMeta = await sharp(wordDark).metadata();
  wordDarkSvg = svgWrap(wordDark, wordMeta.width, wordMeta.height);
  wordLightSvg = svgWrap(wordLight, wordMeta.width, wordMeta.height);
} else if (fs.existsSync(designerPath)) {
  // Prefer path SVG (frozen charcoal #545454 u-card) — true vectors + 3× PNG.
  const pathSvg = fs.readFileSync(designerPath, "utf8");
  const vectors = vectorWordmarksFromPaths(pathSvg);
  wordDarkSvg = vectors.darkSvg;
  wordLightSvg = vectors.lightSvg;
  wordDark = await pngFromWordmarkSvg(wordDarkSvg);
  wordLight = await pngFromWordmarkSvg(wordLightSvg);
  console.info(
    "[sync:brand-web] Using designer path wordmark (vector + 3× PNG):",
    path.relative(root, designerPath),
  );
} else {
  const wordSrc = fs.readFileSync(path.join(sourceDir, "buusdo-wordmark-light-plate.png"));
  console.info(
    "[sync:brand-web] No designer path wordmark yet — place shared/brand/source/buusdo-wordmark-paths.svg when available.",
  );
  const hi = await sharp(wordSrc)
    .resize(WORDMARK_W * WORDMARK_SCALE, WORDMARK_H * WORDMARK_SCALE, {
      kernel: sharp.kernel.lanczos3
    })
    .png()
    .toBuffer();
  wordDark = await toDarkTransparent(hi);
  wordLight = await toLightTransparent(hi);
  const wordMeta = await sharp(wordDark).metadata();
  wordDarkSvg = svgWrap(wordDark, wordMeta.width, wordMeta.height);
  wordLightSvg = svgWrap(wordLight, wordMeta.width, wordMeta.height);
}
/** Full lockup logo — same CST plate as wordmark when fromPlate (tagline + wordmark). */
let logoDark;
let logoLight;
let logoDarkSvg;
let logoLightSvg;
if (fromPlate) {
  logoDark = wordDark;
  logoLight = wordLight;
  logoDarkSvg = wordDarkSvg;
  logoLightSvg = wordLightSvg;
  console.info("[sync:brand-web] Logo = CST lockup (same soft-matte as wordmark)");
} else if (wordDarkSvg && !/<image[\s>]/i.test(wordDarkSvg)) {
  logoDark = wordDark;
  logoLight = wordLight;
  logoDarkSvg = wordDarkSvg;
  logoLightSvg = wordLightSvg;
  console.info("[sync:brand-web] Logo SVG = true vector (same paths as wordmark)");
} else {
  const logoSrc = fs.readFileSync(
    path.join(sourceDir, "buusdo-logo-light-plate.png"),
  );
  const logoMeta0 = await sharp(logoSrc).metadata();
  const logoHi = await sharp(logoSrc)
    .resize(
      (logoMeta0.width || WORDMARK_W) * WORDMARK_SCALE,
      (logoMeta0.height || WORDMARK_H) * WORDMARK_SCALE,
      { kernel: sharp.kernel.lanczos3 },
    )
    .png()
    .toBuffer();
  logoDark = await toDarkTransparent(logoHi);
  logoLight = await toLightTransparent(logoHi);
  const logoMeta = await sharp(logoDark).metadata();
  logoDarkSvg = svgWrap(logoDark, logoMeta.width, logoMeta.height);
  logoLightSvg = svgWrap(logoLight, logoMeta.width, logoMeta.height);
  console.info("[sync:brand-web] Logo fallback: PNG-in-SVG from light plate");
}

for (const rel of targets) {
  const dir = path.join(root, rel);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "buusdo-wordmark.png"), wordDark);
  fs.writeFileSync(path.join(dir, "buusdo-wordmark.svg"), wordDarkSvg);
  fs.writeFileSync(path.join(dir, "buusdo-logo.png"), logoDark);
  fs.writeFileSync(path.join(dir, "buusdo-logo.svg"), logoDarkSvg);
  fs.writeFileSync(path.join(dir, "buusdo-wordmark-on-light.png"), wordLight);
  fs.writeFileSync(path.join(dir, "buusdo-wordmark-on-light.svg"), wordLightSvg);
  fs.writeFileSync(path.join(dir, "buusdo-logo-on-light.png"), logoLight);
  fs.writeFileSync(path.join(dir, "buusdo-logo-on-light.svg"), logoLightSvg);
  fs.writeFileSync(path.join(dir, "buusdo-mark.svg"), markDark);
  fs.writeFileSync(path.join(dir, "buusdo-mark-halt.svg"), markHalt);
  // Drop geometric fake wordmark if present
  const fake = path.join(dir, "buusdo-wordmark-vector.svg");
  if (fs.existsSync(fake)) fs.unlinkSync(fake);
}

// Mirror CST lockup into live goldens so later syncs stay on this art.
if (fromPlate) {
  fs.mkdirSync(liveDir, { recursive: true });
  fs.writeFileSync(path.join(liveDir, "buusdo-wordmark.png"), wordDark);
  fs.writeFileSync(path.join(liveDir, "buusdo-wordmark.svg"), wordDarkSvg);
  fs.writeFileSync(path.join(liveDir, "buusdo-wordmark-on-light.png"), wordLight);
  fs.writeFileSync(path.join(liveDir, "buusdo-wordmark-on-light.svg"), wordLightSvg);
  console.info("[sync:brand-web] Updated shared/brand/source/live/ from CST lockup");
}

// Favicons
for (const p of [
  "public/favicon.svg",
  "china-pages/assets/favicon.svg",
]) {
  fs.writeFileSync(path.join(root, p), faviconSvg);
}
const fav32 = await pngFromSvg(faviconSvg, 32);
fs.writeFileSync(path.join(root, "public/favicon.png"), fav32);
fs.writeFileSync(path.join(root, "china-pages/assets/favicon.png"), fav32);
fs.writeFileSync(path.join(root, "desktop-app/public/favicon.png"), fav32);
fs.writeFileSync(
  path.join(root, "public/brand/apple-touch-icon.png"),
  await pngFromSvg(faviconSvg, 180),
);

// Extension toolbar icons — same SVG as public/favicon.svg (cream + muted u-card).
for (const [name, size] of [
  ["icon16.png", 16],
  ["icon48.png", 48],
  ["icon128.png", 128],
]) {
  fs.writeFileSync(
    path.join(root, "extension/icons", name),
    await pngFromSvg(extensionIconSvg, size),
  );
}
// Halt toolbar — identical geometry, Halt orange front face (website favicon palette).
const haltIconSvg = extensionIconSvg.replace(/#8d897f/gi, "#ff4d00");
for (const [name, size] of [
  ["icon-halt16.png", 16],
  ["icon-halt48.png", 48],
  ["icon-halt128.png", 128],
]) {
  fs.writeFileSync(
    path.join(root, "extension/icons", name),
    await pngFromSvg(haltIconSvg, size),
  );
}
fs.writeFileSync(
  path.join(root, "extension/icons", "buusdo-mark-field.svg"),
  extensionIconSvg,
);

// Desktop tray — 64px masters stay sharp on Retina / 200% (systray scales down).
const TRAY_PX = 64;
fs.writeFileSync(
  path.join(root, "desktop-app/assets/tray-icon.png"),
  await pngFromSvg(faviconSvg, TRAY_PX),
);
fs.writeFileSync(
  path.join(root, "desktop-app/assets/tray-icon-template.png"),
  await pngFromSvg(templateSvg, TRAY_PX),
);
const icoSizes = [16, 32, 48, 256];
const icoPngs = [];
for (const size of icoSizes) {
  icoPngs.push(await pngFromSvg(faviconSvg, size));
}
fs.writeFileSync(
  path.join(root, "desktop-app/assets/tray-icon.ico"),
  buildPngIco(icoPngs),
);
// Do not also ship tray-icon-32.png / @2x aliases (breaks pack basename set).

// Safari mac AppIcon set (dark field + Halt)
const safariIconDir = path.join(
  root,
  "safari/Preventive Shield/Preventive Shield/Assets.xcassets/AppIcon.appiconset",
);
const safariMap = [
  ["mac-icon-16@1x.png", 16],
  ["mac-icon-16@2x.png", 32],
  ["mac-icon-32@1x.png", 32],
  ["mac-icon-32@2x.png", 64],
  ["mac-icon-128@1x.png", 128],
  ["mac-icon-128@2x.png", 256],
  ["mac-icon-256@1x.png", 256],
  ["mac-icon-256@2x.png", 512],
  ["mac-icon-512@1x.png", 512],
  ["mac-icon-512@2x.png", 1024],
];
if (fs.existsSync(safariIconDir)) {
  for (const [name, size] of safariMap) {
    fs.writeFileSync(
      path.join(safariIconDir, name),
      await pngFromSvg(faviconSvg, size),
    );
  }
  fs.writeFileSync(
    path.join(
      root,
      "safari/Preventive Shield/Preventive Shield/Resources/Icon.png",
    ),
    await pngFromSvg(faviconSvg, 1024),
  );
}

// Safari LargeIcon.imageset (toolbar / about chrome) — dark field + Halt
const largeIconDir = path.join(
  root,
  "safari/Preventive Shield/Preventive Shield/Assets.xcassets/LargeIcon.imageset",
);
if (fs.existsSync(largeIconDir)) {
  const large1 = await pngFromSvg(faviconSvg, 128);
  const large2 = await pngFromSvg(faviconSvg, 256);
  const large3 = await pngFromSvg(faviconSvg, 384);
  fs.writeFileSync(path.join(largeIconDir, "LargeIcon.png"), large1);
  fs.writeFileSync(path.join(largeIconDir, "LargeIcon@2x.png"), large2);
  fs.writeFileSync(path.join(largeIconDir, "LargeIcon@3x.png"), large3);
  fs.writeFileSync(
    path.join(largeIconDir, "Contents.json"),
    `${JSON.stringify(
      {
        images: [
          { idiom: "universal", filename: "LargeIcon.png", scale: "1x" },
          { idiom: "universal", filename: "LargeIcon@2x.png", scale: "2x" },
          { idiom: "universal", filename: "LargeIcon@3x.png", scale: "3x" },
        ],
        info: { author: "xcode", version: 1 },
      },
      null,
      2,
    )}\n`,
  );
}

// OG (always). Store FRAME is captured by Playwright Halt fixture — do not overwrite.
// Wordmark lockup + corner mark so OG shares Halt (#ff4d00) colour temperature with favicon.
const wordmarkOg = await sharp(wordDark)
  .resize({ width: 680, withoutEnlargement: true })
  .png()
  .toBuffer();
const markOg = await pngFromSvg(faviconSvg, 88);
const wm = await sharp(wordmarkOg).metadata();
const markMeta = await sharp(markOg).metadata();
const markW = markMeta.width || 88;
const markH = markMeta.height || 88;
// Safe margins ~64px; wordmark centred; mark bottom-right without colliding.
const wmLeft = Math.round((1200 - wm.width) / 2);
const wmTop = Math.round((630 - wm.height) / 2) - 12;
const markLeft = 1200 - markW - 64;
const markTop = 630 - markH - 64;
await sharp({
  create: { width: 1200, height: 630, channels: 3, background: BG },
})
  .composite([
    { input: wordmarkOg, left: wmLeft, top: Math.max(48, wmTop) },
    { input: markOg, left: markLeft, top: markTop },
  ])
  .png()
  .toFile(path.join(root, "public/og.png"));

console.info(
  "[sync:brand-web] Store FRAME left to Playwright: npm run capture:store-halt-frame",
);
console.info(
  "[sync:brand-web] Exhibit booth assets under public/exhibit/ are not overwritten — re-copy logo SVGs there only if the showroom lockup should track brand.",
);

// Round-2 survey Pages (gh-pages) — keep favicon + wordmarks in lockstep with public/.
const surveyAssets = path.join(root, "survey-pages/assets");
if (fs.existsSync(surveyAssets)) {
  fs.copyFileSync(path.join(root, "public/favicon.svg"), path.join(surveyAssets, "favicon.svg"));
  fs.copyFileSync(
    path.join(root, "public/brand/buusdo-wordmark.svg"),
    path.join(surveyAssets, "buusdo-wordmark.svg"),
  );
  fs.copyFileSync(
    path.join(root, "public/brand/buusdo-wordmark-on-light.svg"),
    path.join(surveyAssets, "buusdo-wordmark-on-light.svg"),
  );
  console.info(
    "[sync:brand-web] Also synced favicon + wordmarks → survey-pages/assets (bump ?v= in survey-pages/index.html after favicon change)",
  );
}

// Stamp for operators: bump ?v= on layout / AppShell / exhibit imgs after sync.
const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "") + "g";
fs.writeFileSync(
  path.join(root, "shared/brand/favicon-cachebust.txt"),
  `${stamp}\n# After sync:brand-web, set layout + AppShell + exhibit logo ?v= to this stamp (or newer).\n`,
);
console.info(
  `[sync:brand-web] Fav/logo cache-bust hint → shared/brand/favicon-cachebust.txt (${stamp})`,
);

console.log(
  `Synced brand + favicon/tray/OG/Safari/extension icons → ${targets.join(", ")}`,
);
