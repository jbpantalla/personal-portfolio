import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ProjectFigure, ProjectGallery } from "@/content/projects";
import { ImageViewer } from "./ImageViewer";

// Desktop column count with matching image sizes; tablets show two columns and phones one.
// `full` is for rows spanning the featured card; `half` is for rows inside a half-width card.
const GRID = {
  2: { cols: "lg:grid-cols-2", full: "(min-width: 64rem) 32rem", half: "(min-width: 64rem) 14rem" },
  3: { cols: "lg:grid-cols-3", full: "(min-width: 64rem) 21rem", half: "(min-width: 64rem) 9rem" },
  5: { cols: "lg:grid-cols-5 lg:gap-x-3", full: "(min-width: 64rem) 13rem", half: "(min-width: 64rem) 6rem" },
};

function Figure({ figure, index, sizes, frame, crop }: { figure: ProjectFigure; index: number; sizes: string; frame?: string; crop?: boolean }) {
  return (
    <figure className="mt-4">
      {/* Clicking the image opens the in-page viewer (JavaScript only); the link below is the keyboard and no-JavaScript route. */}
      <div data-viewer-index={index} className="cursor-zoom-in">
        {frame ? (
          <div className="relative aspect-square overflow-hidden rounded-lg border border-line" style={{ backgroundColor: frame }}>
            <Image src={figure.src} alt={figure.alt} fill sizes={sizes} className="object-contain" />
          </div>
        ) : crop ? (
          <div className="relative aspect-[3/2] overflow-hidden rounded-lg border border-line">
            <Image src={figure.src} alt={figure.alt} fill sizes={sizes} className="object-cover object-center" />
          </div>
        ) : (
          <Image
            src={figure.src}
            width={figure.width}
            height={figure.height}
            alt={figure.alt}
            sizes={sizes}
            className="h-auto w-full rounded-lg border border-line"
          />
        )}
      </div>
      <figcaption className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs leading-relaxed text-subtle">
        <span>{figure.caption}</span>
        <a
          href={figure.src}
          data-viewer-index={index}
          className="inline-flex items-center gap-1 text-muted underline decoration-line-strong underline-offset-4 hover:text-fg"
        >
          View full size
          <span className="sr-only"> of the {figure.name} (opens an image viewer)</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}

/** Headed rows of project images. `width` says whether the rows span the featured card or a half-width card. */
export function ProjectGalleries({ galleries, width }: { galleries: ProjectGallery[]; width: "full" | "half" }) {
  // One viewer per project: it steps through every figure of these galleries in page order.
  const figures = galleries.flatMap((g) => g.figures);
  return (
    <ImageViewer figures={figures.map(({ src, alt, caption, width, height }) => ({ src, alt, caption, width, height }))}>
      <div className="space-y-8">
        {galleries.map((g) => {
          const grid = GRID[g.columns];
          const sizes = `${grid[width]}, (min-width: 40rem) 50vw, 100vw`;
          return (
            <div key={g.title}>
              <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-subtle">{g.title}</h4>
              <div className={`grid items-start gap-x-4 sm:grid-cols-2 ${grid.cols}`}>
                {g.figures.map((f) => (
                  <Figure key={f.src} figure={f} index={figures.indexOf(f)} sizes={sizes} frame={g.frame} crop={g.crop} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </ImageViewer>
  );
}
