/**
 * Serves images from content/projects/ so the folder-based content system
 * works without copying files into public/. next/image requests these URLs
 * (e.g. /content/vortex-athletics/cover.png) and optimizes them on the fly.
 *
 * Only image files inside content/projects are ever served; path traversal
 * is rejected by resolving and prefix-checking the absolute path.
 */
import { createReadStream, statSync, type Stats } from "node:fs";
import { join, resolve, sep } from "node:path";
import { Readable } from "node:stream";

const CONTENT_ROOT = resolve(process.cwd(), "content", "projects");

const MIME_TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string[] }> },
) {
  const { file } = await params;
  const ext = file.at(-1)?.split(".").pop()?.toLowerCase() ?? "";
  const mime = MIME_TYPES[ext];
  if (!mime) return new Response("Not found", { status: 404 });

  // Next.js already percent-decodes catch-all segments; decoding again would
  // throw on a literal '%' and could turn an encoded separator into a real one,
  // slipping past the traversal guard below.
  const abs = resolve(join(CONTENT_ROOT, ...file));
  if (!abs.startsWith(CONTENT_ROOT + sep)) {
    return new Response("Not found", { status: 404 });
  }

  // statSync throws on a missing path or an invalid name (e.g. a null byte);
  // a malformed request must be a 404, never an unhandled 500.
  let stats: Stats;
  try {
    stats = statSync(abs);
  } catch {
    return new Response("Not found", { status: 404 });
  }
  if (!stats.isFile()) return new Response("Not found", { status: 404 });

  const stream = Readable.toWeb(createReadStream(abs)) as ReadableStream;
  return new Response(stream, {
    headers: {
      "Content-Type": mime,
      "Content-Length": String(stats.size),
      // Owners replace artwork in place (same filename, new file), and next/image
      // inherits this header for its optimizer cache — an immutable year-long TTL
      // would strand visitors on the old image. Revalidate daily instead.
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
