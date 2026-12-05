import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { PageHeader } from "@/components/PageHeader";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PHOTOS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Freshly groomed dogs from Pet Spa & Grooming in Colchester, Vermont — poodles, doodles, retrievers, terriers and more.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <div className="pt-16">
      <PageHeader
        eyebrow="Brag book"
        title="Fresh cuts & happy faces"
        lede="Tap a photo for a closer look, or watch a groom in progress below."
      />

      <section className="py-14">
        <div className="mx-auto max-w-5xl px-6">
          <GalleryGrid photos={PHOTOS} />
        </div>
      </section>

      <section className="bg-sand/60 py-14">
        <div className="mx-auto max-w-5xl px-6">
          <figure className="mx-auto max-w-sm">
            <figcaption className="mb-5 text-center font-display text-3xl font-semibold">
              On the grooming table
            </figcaption>
            <video
              controls
              playsInline
              preload="metadata"
              aria-label="Grooming a white dog at Pet Spa & Grooming"
              poster="/gallery/grooming-poster.jpg"
              src="/gallery/grooming.mp4"
              width={720}
              height={1280}
              className="mx-auto max-h-[75svh] w-auto max-w-full rounded-2xl"
            />
          </figure>
          <Reveal className="mt-12 text-center">
            <p className="font-hand text-2xl text-plum-deep">Want yours on this wall?</p>
            <Link
              href="/book"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-honey px-8 py-3.5 text-sm font-extrabold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-honey-deep"
            >
              Book a spa day <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
