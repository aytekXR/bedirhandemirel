/**
 * Tiny dependency-free image dimension reader for PNG / JPEG / WebP.
 *
 * The folder-based content system lets Bedirhan drop arbitrary images into
 * content/projects/<slug>/ — next/image needs their intrinsic width/height,
 * so the project loader probes the file headers at build time.
 */
import { openSync, readSync, closeSync } from "node:fs";

export interface ImageSize {
  width: number;
  height: number;
}

function readBytes(path: string, length: number): Buffer {
  const fd = openSync(path, "r");
  try {
    const buf = Buffer.alloc(length);
    const read = readSync(fd, buf, 0, length, 0);
    return buf.subarray(0, read);
  } finally {
    closeSync(fd);
  }
}

function pngSize(buf: Buffer): ImageSize | null {
  // 8-byte signature, then IHDR chunk: length(4) type(4) width(4) height(4)
  if (buf.length < 24) return null;
  if (buf.readUInt32BE(0) !== 0x89504e47) return null;
  if (buf.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function jpegSize(buf: Buffer): ImageSize | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    const marker = buf[offset + 1];
    // SOF0–SOF15 (except DHT/JPG/DAC) carry dimensions.
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return {
        height: buf.readUInt16BE(offset + 5),
        width: buf.readUInt16BE(offset + 7),
      };
    }
    const size = buf.readUInt16BE(offset + 2);
    if (size < 2) return null;
    offset += 2 + size;
  }
  return null;
}

function webpSize(buf: Buffer): ImageSize | null {
  if (buf.length < 30) return null;
  if (buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") {
    return null;
  }
  const format = buf.toString("ascii", 12, 16);
  if (format === "VP8 ") {
    return {
      width: buf.readUInt16LE(26) & 0x3fff,
      height: buf.readUInt16LE(28) & 0x3fff,
    };
  }
  if (format === "VP8L") {
    const bits = buf.readUInt32LE(21);
    return {
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1,
    };
  }
  if (format === "VP8X") {
    return {
      width: (buf.readUIntLE(24, 3) & 0xffffff) + 1,
      height: (buf.readUIntLE(27, 3) & 0xffffff) + 1,
    };
  }
  return null;
}

/**
 * Returns intrinsic dimensions, or a sane 4:3 fallback if the file is an
 * unknown/corrupt format (the site still renders; the image may letterbox).
 */
export function imageSize(path: string): ImageSize {
  try {
    const buf = readBytes(path, 4096);
    const size = pngSize(buf) ?? jpegSize(buf) ?? webpSize(buf);
    if (size && size.width > 0 && size.height > 0) return size;
  } catch {
    // fall through to the fallback below
  }
  return { width: 1600, height: 1200 };
}
