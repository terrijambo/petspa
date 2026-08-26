import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Reveal } from "@/components/Reveal";
import { BUSINESS, PHOTOS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Freshly groomed dogs from Pet Spa & Grooming in Colchester, Vermont — poodles, doodles, retrievers, terriers and more.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title={
          <>
            Every one of them
            <br />
            <span className="italic text-plum-light">walked out like this.</span>
          </>
        }
        lede="Photographed on the table at the salon, in Colchester, Vermont."
      />

      <section className="section bg-cream">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal>
            <GalleryGrid photos={PHOTOS} />
          </Reveal>
        </div>
      </section>

      <section className="pad-x bg-plum py-[clamp(3.5rem,7vw,6rem)] text-cream">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-8">
          <p className="max-w-lg font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-tight text-balance">
            Ready for your dog&rsquo;s turn?
          </p>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-3 rounded-full bg-cream px-7 py-4 text-sm font-bold tracking-wide text-plum-ink transition hover:bg-gold hover:text-cream"
          >
            <Phone size={16} strokeWidth={2.5} />
            {BUSINESS.phone}
          </a>
        </div>
      </section>
    </>
  );
}
