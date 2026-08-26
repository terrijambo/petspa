"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/lib/site";

export function GalleryGrid({ photos }: { photos: Photo[] }) {
  const [openAt, setOpenAt] = useState<number | null>(null);

  const move = useCallback(
    (step: number) => setOpenAt((i) => (i === null ? i : (i + step + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (openAt === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenAt(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openAt, move]);

  const active = openAt === null ? null : photos[openAt];

  return (
    <>
      <ul className="columns-2 gap-3 md:columns-3 md:gap-4 lg:columns-4">
        {photos.map((photo, i) => (
          <li key={photo.src} className="mb-3 md:mb-4">
            <button
              type="button"
              onClick={() => setOpenAt(i)}
              className="group relative block w-full overflow-hidden rounded-xl bg-plum-mist"
              aria-label={`Open photo: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.w}
                height={photo.h}
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="w-full transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-plum-ink/0 transition-colors duration-500 group-hover:bg-plum-ink/15"
              />
            </button>
          </li>
        ))}
      </ul>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-100 flex items-center justify-center bg-plum-ink/95 p-4 backdrop-blur-sm"
          onClick={() => setOpenAt(null)}
        >
          <button
            type="button"
            onClick={() => setOpenAt(null)}
            className="absolute top-5 right-5 rounded-full p-2.5 text-cream/70 transition hover:bg-cream/10 hover:text-cream"
            aria-label="Close"
          >
            <X size={22} />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              move(-1);
            }}
            className="absolute left-3 rounded-full p-3 text-cream/70 transition hover:bg-cream/10 hover:text-cream md:left-8"
            aria-label="Previous photo"
          >
            <ChevronLeft size={26} />
          </button>

          <figure
            className="max-h-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={active.src}
              alt={active.alt}
              width={active.w}
              height={active.h}
              sizes="90vw"
              className="max-h-[76svh] w-auto rounded-lg object-contain"
            />
            <figcaption className="mt-4 text-center text-sm text-cream/60 text-pretty">
              {active.alt}
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              move(1);
            }}
            className="absolute right-3 rounded-full p-3 text-cream/70 transition hover:bg-cream/10 hover:text-cream md:right-8"
            aria-label="Next photo"
          >
            <ChevronRight size={26} />
          </button>
        </div>
      )}
    </>
  );
}
