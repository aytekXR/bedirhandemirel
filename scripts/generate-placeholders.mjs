#!/usr/bin/env node
/**
 * Generates the placeholder artwork for the demo portfolio content:
 *   - content/projects/<slug>/cover.png + gallery/01..04.png
 *   - public/portrait.png (About section)
 *   - public/og.png (OpenGraph card)
 *
 * Pure Node — a minimal PNG encoder on top of node:zlib, no dependencies.
 * Deterministic: hashes derive all "randomness" from the slug, so re-running
 * never dirties git. Each project declares { art: { variant, colors } } in
 * its project.json; drop real images in and delete this script's output
 * whenever ready — nothing else references it.
 *
 * Usage: npm run placeholders
 */
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync, readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

/* ── Minimal PNG encoder ─────────────────────────────────────────────────── */

const CRC_TABLE = new Int32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c;
});

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const out = Buffer.alloc(8 + data.length + 4);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, "ascii");
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
}

/** rgb: Uint8Array of w*h*3. */
function encodePng(width, height, rgb) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type: truecolor
  // scanlines with filter type 2 (Up): rows become tiny deltas, which lets
  // deflate crush the smooth gradients (filter 0 would be ~5x larger).
  const stride = width * 3;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    const row = y * (stride + 1);
    raw[row] = 2;
    for (let i = 0; i < stride; i++) {
      const cur = rgb[y * stride + i];
      const above = y === 0 ? 0 : rgb[(y - 1) * stride + i];
      raw[row + 1 + i] = (cur - above + 256) & 0xff;
    }
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

/* ── Tiny deterministic noise ────────────────────────────────────────────── */

function hashString(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function noise(x, y, seed) {
  let h = seed ^ Math.imul(x, 374761393) ^ Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}

function hexToRgb(hex) {
  const v = hex.replace("#", "");
  const n = parseInt(v.length === 3 ? v.split("").map((c) => c + c).join("") : v, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

const mix = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => Math.min(1, Math.max(0, t));

/* ── Abstract art variants ───────────────────────────────────────────────── */
/* Each returns t in [0,1]: how far to blend from color A to color B. */

const VARIANTS = {
  // concentric rings around an off-center point
  orbit(u, v, seed) {
    const cx = 0.62 + 0.1 * noise(1, 1, seed);
    const cy = 0.38;
    const d = Math.hypot(u - cx, (v - cy) * 0.75);
    const rings = Math.sin(d * 22 - 1.2);
    return clamp01(0.55 + 0.45 * rings - d * 0.5);
  },
  // bold vertical bars with varying widths
  bars(u, v, seed) {
    const n = 7;
    const idx = Math.floor(u * n);
    const w = noise(idx, 3, seed);
    const local = u * n - idx;
    const on = local < 0.28 + 0.5 * w ? 1 : 0;
    return clamp01(on * (0.75 + 0.25 * Math.sin(v * 3 + idx)) + 0.06);
  },
  // layered sine waves
  waves(u, v, seed) {
    const p = noise(2, 2, seed) * 6.28;
    const w1 = Math.sin(u * 6.2 + p + Math.sin(v * 3.1) * 1.4);
    const w2 = Math.sin(u * 11 - v * 4.5 + p * 2);
    return clamp01(0.5 + 0.32 * w1 + 0.18 * w2 - (1 - v) * 0.25);
  },
  // architectural grid with punched openings
  grid(u, v, seed) {
    const n = 9;
    const gx = Math.floor(u * n);
    const gy = Math.floor(v * n * 0.75);
    const cell = noise(gx, gy, seed);
    const lx = u * n - gx;
    const ly = v * n * 0.75 - gy;
    const border = lx < 0.05 || ly < 0.07 ? 0.9 : 0;
    return clamp01((cell > 0.62 ? 0.85 : 0.1) * (0.6 + 0.4 * v) + border * 0.35);
  },
  // smooth diagonal gradient with a highlight sweep
  gradient(u, v, seed) {
    const g = (u * 0.7 + v * 0.9) / 1.6;
    const sweep = Math.exp(-Math.pow((u - v * 0.6 - 0.25 - 0.15 * noise(4, 4, seed)) * 4, 2));
    return clamp01(g * 0.85 + sweep * 0.5);
  },
};

function paint(width, height, variant, [hexA, hexB], seedText) {
  const seed = hashString(seedText);
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  const fn = VARIANTS[variant] ?? VARIANTS.gradient;
  const rgb = new Uint8Array(width * height * 3);
  for (let y = 0; y < height; y++) {
    const v = y / height;
    for (let x = 0; x < width; x++) {
      const u = x / width;
      let t = fn(u, v, seed);
      // film grain — sampled in 3px blocks and kept subtle so PNG rows stay
      // delta-compressible while still masking gradient banding
      t = clamp01(t + (noise(x >> 2, y >> 1, seed) - 0.5) * 0.03);
      const i = (y * width + x) * 3;
      rgb[i] = mix(b[0], a[0], t);
      rgb[i + 1] = mix(b[1], a[1], t);
      rgb[i + 2] = mix(b[2], a[2], t);
    }
  }
  return encodePng(width, height, rgb);
}

function writePng(path, buf) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, buf);
  console.log(`  ${path.replace(ROOT + "/", "")} (${(buf.length / 1024).toFixed(0)} KB)`);
}

/* ── Generate ────────────────────────────────────────────────────────────── */

const projectsDir = join(ROOT, "content", "projects");
const variantNames = Object.keys(VARIANTS);
console.log("Generating placeholder artwork…");

for (const slug of readdirSync(projectsDir)) {
  const metaPath = join(projectsDir, slug, "project.json");
  if (!existsSync(metaPath)) continue;
  const meta = JSON.parse(readFileSync(metaPath, "utf8"));
  const variant = meta.art?.variant ?? "gradient";
  const colors = meta.art?.colors ?? ["#0099ff", "#0a0a0b"];

  writePng(join(projectsDir, slug, "cover.png"), paint(1600, 1200, variant, colors, slug));
  for (let i = 1; i <= 4; i++) {
    // vary the variant + orientation across the gallery for editorial rhythm
    const galleryVariant = i === 3 ? variantNames[(variantNames.indexOf(variant) + 1) % variantNames.length] : variant;
    const [w, h] = i === 2 ? [1040, 1300] : [1440, 1080];
    const flipped = i % 2 === 0 ? [colors[1], colors[0]] : colors;
    writePng(
      join(projectsDir, slug, "gallery", `0${i}.png`),
      paint(w, h, galleryVariant, flipped, `${slug}-${i}`),
    );
  }
}

// About portrait + OG card
writePng(join(ROOT, "public", "portrait.png"), paint(1040, 1300, "orbit", ["#0099ff", "#0a0a0b"], "portrait"));
writePng(join(ROOT, "public", "og.png"), paint(1600, 840, "waves", ["#0099ff", "#0a0a0b"], "og"));

console.log("Done.");
