// Generates every file under logo/, favicon/, social/avatar.png and colors/tokens.css
// from the masters in source/ and from colors/palette.json. Run with `npm run export`.
// CI runs it on every change to source/, so you rarely need to run it yourself.
// Never edit the generated files by hand: change the source and run this again.

import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const palette = JSON.parse(await readFile(join(root, "colors/palette.json"), "utf8"));

/**
 * Masters in source/. Only mark.svg is required; the others are exported once they exist.
 * PNG sizes are heights in px (the mark is square, so they are widths too).
 */
const ARTWORK = [
  { name: "mark", dir: "logo/mark", required: true, sizes: [64, 128, 256, 512, 1024] },
  { name: "wordmark", dir: "logo/wordmark", sizes: [32, 64, 128, 256] },
  { name: "lockup-horizontal", dir: "logo/lockup", sizes: [64, 128, 256] },
  { name: "lockup-stacked", dir: "logo/lockup", sizes: [128, 256, 512] },
];

const VARIANTS = {
  "on-light": palette.mark.onLight,
  "on-dark": palette.mark.onDark,
  brand: palette.mark.brand,
  black: palette.mark.black,
  white: palette.mark.white,
};

// App icons: the mark on a solid square, as in the Figma "Logos" section (a 312 px mark on 512 px).
const ICON_SCALE = 312 / 512;
const ICONS = {
  "white-on-brand": [palette.mark.white, palette.background.brand],
  "brand-on-neutral": [palette.mark.onDark, palette.background.dark],
  "white-on-neutral": [palette.mark.white, palette.background.dark],
};
const ICON_SIZES = [256, 512, 1024];

// Masters are drawn in a single color, #000000, which the export swaps for each variant.
const MASTER_COLOR = /#000000\b|#000\b/gi;
const ALLOWED_COLORS = new Set(["#000000", "#000", "none"]);

const exists = (path) =>
  access(join(root, path)).then(
    () => true,
    () => false,
  );

/** Reads a master, checks it follows the rules in DESIGNER-BRIEF.md, and splits it up. */
async function loadMaster(file) {
  const svg = await readFile(join(root, file), "utf8");
  const problems = [];

  const open = svg.match(/<svg\b[^>]*>/);
  const close = svg.lastIndexOf("</svg>");
  if (!open || close === -1) throw new Error(`${file}: not an SVG file`);

  const viewBox = open[0].match(/viewBox="([^"]+)"/)?.[1];
  const [, , width, height] = (viewBox ?? "").trim().split(/[\s,]+/).map(Number);
  if (!(width > 0 && height > 0)) problems.push("the <svg> element needs a viewBox");

  const body = svg.slice(open.index + open[0].length, close).trim();
  if (/<text\b/.test(body)) problems.push("contains <text>: convert text to outlines");
  if (/<image\b/.test(body)) problems.push("contains <image>: embedded bitmaps aren't allowed");
  if (/url\(#/.test(body)) problems.push("uses a gradient or pattern: use one flat color");
  for (const [, property, value] of body.matchAll(
    /\b(fill|stroke|stop-color|color)\s*(?:=\s*"|:\s*)([^";>]+)/g,
  )) {
    if (!ALLOWED_COLORS.has(value.trim().toLowerCase())) {
      problems.push(`uses ${property} ${value.trim()}: draw everything in #000000`);
    }
  }
  if (problems.length) {
    throw new Error(`${file}:\n${[...new Set(problems)].map((p) => `  - ${p}`).join("\n")}`);
  }
  return { viewBox, width, height, body };
}

const paint = (art, color) => art.body.replace(MASTER_COLOR, color);

/** The artwork in one color, at its own aspect ratio, `height` px tall. */
function flat(art, color, height = art.height) {
  const width = Math.round((art.width / art.height) * height);
  return `<svg width="${width}" height="${height}" viewBox="${art.viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg">\n${paint(art, color)}\n</svg>\n`;
}

/** The light-background colors by default, the dark ones when the viewer prefers dark. */
function adaptive(art) {
  const { onLight, onDark } = palette.mark;
  return [
    `<svg width="${art.width}" height="${art.height}" viewBox="${art.viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg">`,
    `<style>svg{color:${onLight}}@media (prefers-color-scheme:dark){svg{color:${onDark}}}</style>`,
    paint(art, "currentColor"),
    "</svg>",
    "",
  ].join("\n");
}

/** A square `size` px canvas with the artwork centered at `scale` of it, optionally on a background. */
function square(art, { color, size, scale = 1, background }) {
  const inner = size * scale;
  const offset = (size - inner) / 2;
  return [
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">`,
    background && `<rect width="${size}" height="${size}" fill="${background}"/>`,
    `<svg x="${offset}" y="${offset}" width="${inner}" height="${inner}" viewBox="${art.viewBox}">`,
    paint(art, color),
    "</svg>",
    "</svg>",
    "",
  ]
    .filter(Boolean)
    .join("\n");
}

const png = (svg) => sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();

/** An .ico file that embeds one PNG per size (supported by every current browser). */
async function ico(art, color, sizes) {
  const images = await Promise.all(sizes.map((size) => png(square(art, { color, size }))));
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach((data, i) => {
    const entry = 6 + 16 * i;
    header.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], entry); // width
    header.writeUInt8(sizes[i] >= 256 ? 0 : sizes[i], entry + 1); // height
    header.writeUInt16LE(1, entry + 4); // color planes
    header.writeUInt16LE(32, entry + 6); // bits per pixel
    header.writeUInt32LE(data.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images]);
}

async function write(path, data) {
  const target = join(root, path);
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, data);
  console.log(`  ${path}`);
}

// Load every master first, so one broken file reports all problems before anything is written.
const masters = {};
const errors = [];
for (const { name, required } of [...ARTWORK, { name: "mark-small" }]) {
  const file = `source/${name}.svg`;
  if (!(await exists(file))) {
    if (required) errors.push(`${file}: missing`);
    continue;
  }
  try {
    masters[name] = await loadMaster(file);
  } catch (error) {
    errors.push(error.message);
  }
}
if (errors.length) {
  console.error(`Can't export:\n${errors.join("\n")}`);
  process.exit(1);
}

for (const { name, dir, sizes } of ARTWORK) {
  const art = masters[name];
  if (!art) continue;
  console.log(dir);
  for (const [variant, color] of Object.entries(VARIANTS)) {
    await write(`${dir}/svg/${name}-${variant}.svg`, flat(art, color));
    for (const size of sizes) {
      await write(`${dir}/png/${name}-${variant}-${size}.png`, await png(flat(art, color, size)));
    }
  }
  await write(`${dir}/svg/${name}-adaptive.svg`, adaptive(art));
}

const mark = masters.mark;

console.log("logo/icon");
for (const [name, [color, background]] of Object.entries(ICONS)) {
  const icon = (size) => square(mark, { color, size, scale: ICON_SCALE, background });
  await write(`logo/icon/svg/icon-${name}.svg`, icon(512));
  for (const size of ICON_SIZES) {
    await write(`logo/icon/png/icon-${name}-${size}.png`, await png(icon(size)));
  }
}

console.log("favicon");
// A simplified mark, if the designer made one, reads better at 16–48 px.
const smallMark = masters["mark-small"] ?? mark;
const { brand, white } = palette.mark;
const { brand: brandBackground } = palette.background;
// The brand blue stands out on both light and dark browser tabs.
await write("favicon/favicon.svg", flat(smallMark, brand));
await write("favicon/favicon.ico", await ico(smallMark, brand, [16, 32, 48]));
// App icons get a solid background: iOS fills transparency with black.
const appIcon = (size, scale = ICON_SCALE) =>
  png(square(mark, { color: white, size, scale, background: brandBackground }));
await write("favicon/apple-touch-icon.png", await appIcon(180));
await write("favicon/icon-192.png", await appIcon(192));
await write("favicon/icon-512.png", await appIcon(512));
// Maskable icons are cropped to a circle of 80% diameter: keep the mark well inside it.
await write("favicon/icon-maskable-512.png", await appIcon(512, 0.55));
await write(
  "favicon/site.webmanifest",
  `${JSON.stringify(
    {
      name: "Nosebridge",
      short_name: "Nosebridge",
      icons: [
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
        { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      ],
      theme_color: brandBackground,
      background_color: brandBackground,
      display: "standalone",
    },
    null,
    2,
  )}\n`,
);

console.log("social");
await write("social/avatar.png", await appIcon(1024));

console.log("colors");
const tokens = Object.entries(palette).flatMap(([group, colors]) =>
  Object.entries(colors).map(
    ([name, value]) =>
      `  --nb-${group}-${name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}: ${value};`,
  ),
);
await write(
  "colors/tokens.css",
  `/* Generated from colors/palette.json by scripts/export.mjs. Do not edit. */\n:root {\n${tokens.join("\n")}\n}\n`,
);
