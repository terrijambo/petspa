"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowDown, Phone } from "lucide-react";
import { BUSINESS, PHOTOS } from "@/lib/site";
import { Stars } from "./Stars";

/** Four columns of real client dogs, drifting at different rates as you scroll.
 *  Every tile renders at or below its native size (the source photos top out
 *  around 640px) so the wall stays sharp rather than upscaled and soft. */
const COLUMNS = [
  [PHOTOS[0], PHOTOS[3], PHOTOS[8], PHOTOS[6]],
  [PHOTOS[2], PHOTOS[1], PHOTOS[10], PHOTOS[9]],
  [PHOTOS[7], PHOTOS[4], PHOTOS[5], PHOTOS[12]],
  [PHOTOS[8], PHOTOS[6], PHOTOS[0], PHOTOS[3]],
];

const SPEEDS = [-0.16, 0.1, -0.24, 0.06];

export function Hero() {
  const wallRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wall = wallRef.current;
    if (!wall) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cols = Array.from(wall.children) as HTMLElement[];
    let raf = 0;

    const update = () => {
      raf = 0;
      const y = window.scrollY;
      cols.forEach((col, i) => {
        col.style.transform = `translate3d(0, ${y * SPEEDS[i % SPEEDS.length]}px, 0)`;
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-plum-ink text-cream">
      {/* photo wall */}
      <div
        ref={wallRef}
        aria-hidden="true"
        className="absolute inset-0 -top-[14%] -z-10 grid h-[128%] grid-cols-2 gap-2 opacity-55 md:grid-cols-4 md:gap-3"
      >
        {COLUMNS.map((col, i) => (
          <div
            key={i}
            className={`flex flex-col gap-2 will-change-transform md:gap-3 ${
              i > 1 ? "hidden md:flex" : ""
            }`}
          >
            {col.map((photo, j) => (
              <div key={`${photo.src}-${j}`} className="relative aspect-4/5 overflow-hidden rounded-sm">
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                  priority={i < 2 && j === 0}
                />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* scrim: keeps the type legible and pulls the whole wall toward plum */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-plum-ink via-plum-ink/88 to-plum-ink/60"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-plum/35 mix-blend-color" />

      <div className="pad-x relative pb-16 pt-[calc(var(--header-h)+3rem)] md:pb-24">
        <div className="mx-auto w-full max-w-6xl">
          <p className="eyebrow eyebrow-rule text-cream/60">
            {BUSINESS.neighborhood} · {BUSINESS.city}, Vermont
          </p>

          <h1 className="mt-7 max-w-4xl font-display text-[clamp(2.9rem,9vw,7.2rem)] leading-[0.94] tracking-[-0.012em] text-balance">
            Dog grooming
            <br />
            <span className="italic text-plum-light">at its finest.</span>
          </h1>

          <p className="mt-8 max-w-lg text-[1.02rem] leading-relaxed text-cream/75 text-pretty">
            Over {BUSINESS.yearsCombined} years of combined experience in a quiet,
            clean and intimate salon. Your dog gets the whole room — and our whole
            attention.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-5">
            <a
              href={BUSINESS.phoneHref}
              className="group inline-flex items-center gap-3 rounded-full bg-cream px-7 py-4 text-sm font-bold tracking-wide text-plum-ink transition hover:bg-gold hover:text-cream"
            >
              <Phone size={16} strokeWidth={2.5} />
              Call {BUSINESS.phone}
            </a>
            <Link
              href="/book"
              className="group inline-flex items-center gap-2 border-b border-cream/30 pb-1 text-sm font-medium tracking-wide transition-colors hover:border-gold hover:text-gold"
            >
              Request an appointment
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-cream/12 pt-8 text-sm">
            <span className="inline-flex items-center gap-2.5">
              <Stars className="text-gold" />
              <span className="font-bold">{BUSINESS.rating}</span>
              <span className="text-cream/55">
                · {BUSINESS.reviewCount} Google reviews
              </span>
            </span>
            <span className="text-cream/55">{BUSINESS.hours}</span>
          </div>
        </div>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-[var(--page-pad)] hidden items-center gap-2 text-[0.62rem] font-bold tracking-[0.22em] uppercase text-cream/35 md:inline-flex"
      >
        Scroll
        <ArrowDown size={12} />
      </span>
    </section>
  );
}
