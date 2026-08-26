import type { Metadata } from "next";
import { ExternalLink, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ReviewCard } from "@/components/ReviewCard";
import { Stars } from "@/components/Stars";
import { BUSINESS, REVIEWS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews",
  description: `${BUSINESS.rating} stars across ${BUSINESS.reviewCount} Google reviews for Pet Spa & Grooming in Colchester, Vermont.`,
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title={
          <>
            {BUSINESS.rating} stars,
            <br />
            <span className="italic text-plum-light">
              {BUSINESS.reviewCount} reviews.
            </span>
          </>
        }
        lede="Every word below is a real, published Google review from a client of the salon."
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Stars className="text-gold" size={18} />
          <a
            href={BUSINESS.reviewsUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 border-b border-cream/25 pb-1 text-sm font-bold tracking-wide transition-colors hover:border-gold hover:text-gold"
          >
            See them on Google
            <ExternalLink size={14} />
          </a>
        </div>
      </PageHero>

      <section className="section bg-cream">
        <div className="mx-auto w-full max-w-6xl">
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((review, i) => (
              <li key={`${review.author}-${i}`} className="h-full">
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <ReviewCard review={review} />
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pad-x bg-plum py-[clamp(3.5rem,7vw,6rem)] text-cream">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-8">
          <p className="max-w-lg font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-tight text-balance">
            Join them. Call to book your dog in.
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
