/**
 * Case-study image flow. Lays the gallery out in an editorial rhythm —
 * full-width statement, two-up detail pair, full-width again — generalized
 * for any image count (a leftover single in a pair slot goes full-width).
 * Full-width frames get a gentle scroll drift inside their clip (the same
 * headroom trick as the ProjectHero cover); paired images share a 4/5 crop
 * so their heights always line up. Server component — all motion comes from
 * the shared primitives.
 */
import Image from "next/image";
import type { Project, ProjectImage } from "@/lib/projects";
import type { Dictionary } from "@/lib/dictionaries";
import { Container } from "@/components/ui";
import { ScaleReveal, Parallax } from "@/components/motion/primitives";
import { pad } from "@/lib/utils";

interface GalleryChunk {
  /** 0-based gallery index of the chunk's first image — drives captions. */
  start: number;
  images: ProjectImage[];
}

/** Split the gallery into the repeating rhythm: [full], [pair], [full], … */
function chunkGallery(gallery: ProjectImage[]): GalleryChunk[] {
  const chunks: GalleryChunk[] = [];
  let i = 0;
  let pairNext = false;
  while (i < gallery.length) {
    const take = pairNext ? Math.min(2, gallery.length - i) : 1;
    chunks.push({ start: i, images: gallery.slice(i, i + take) });
    i += take;
    pairNext = !pairNext;
  }
  return chunks;
}

function GalleryFigure({
  image,
  title,
  number,
  variant,
  delay = 0,
}: {
  image: ProjectImage;
  title: string;
  /** 1-based gallery position for the mono caption. */
  number: number;
  variant: "full" | "pair";
  delay?: number;
}) {
  const full = variant === "full";
  const img = (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={full ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
      quality={75}
      className={full ? "h-auto w-full" : "aspect-[4/5] h-auto w-full object-cover"}
    />
  );

  return (
    <figure>
      <ScaleReveal className="bg-panel" delay={delay}>
        {full ? (
          /* negative margins buy the drift headroom inside the clipped
             frame, so the frame — and the caption below it — hold still */
          <Parallax amount={36} className="-my-10">
            {img}
          </Parallax>
        ) : (
          img
        )}
      </ScaleReveal>
      {/* muted, not faint — a caption is readable content, and faint fails AA here */}
      <figcaption className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">
        ( {title} · {pad(number)} )
      </figcaption>
    </figure>
  );
}

export function ProjectGalleryImages({ project, t }: { project: Project; t: Dictionary }) {
  if (project.gallery.length === 0) return null;

  return (
    <section aria-label={t.work.gallery} className="py-20 md:py-28">
      <Container className="space-y-6 md:space-y-10">
        {chunkGallery(project.gallery).map((chunk) =>
          chunk.images.length === 2 ? (
            <div key={chunk.start} className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
              {chunk.images.map((image, j) => (
                <GalleryFigure
                  key={image.src}
                  image={image}
                  title={project.title}
                  number={chunk.start + j + 1}
                  variant="pair"
                  delay={j * 0.08}
                />
              ))}
            </div>
          ) : (
            <GalleryFigure
              key={chunk.start}
              image={chunk.images[0]}
              title={project.title}
              number={chunk.start + 1}
              variant="full"
            />
          ),
        )}
      </Container>
    </section>
  );
}
