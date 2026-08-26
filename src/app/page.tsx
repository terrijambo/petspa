import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { Hero } from "@/components/Hero";
import { PhotoStrip } from "@/components/PhotoStrip";
import { Reveal } from "@/components/Reveal";
import { BeforeAfter } from "@/components/BeforeAfter";
import { ReviewCard } from "@/components/ReviewCard";
import { Stars } from "@/components/Stars";
import {
  BUSINESS,
  CONSULTATION_COPY,
  DIRECTIONS_BLURB,
  GREEK_YOGURT_COPY,
  REVIEWS,
  SERVICES,
  TRANSFORMATIONS,
  WHO_WE_ARE,
} from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* ------------------------------------------------------- who we are */}
      <section className="section bg-cream">
        <div className="mx-auto grid w-full max-w-6xl gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow eyebrow-rule text-plum-soft">Who we are</p>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] text-balance">
              Turn heads at neighbourhood play dates.
            </h2>
            <div className="mt-8 space-y-5 text-[1rem] leading-relaxed text-ink-soft text-pretty">
              {WHO_WE_ARE.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>
            <Link
              href="/about"
              className="group mt-9 inline-flex items-center gap-2 border-b border-plum/25 pb-1 text-sm font-bold tracking-wide text-plum transition-colors hover:border-plum"
            >
              Meet the groomers
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <Reveal delay={120} className="relative">
            <div className="relative ml-auto aspect-3/4 w-full max-w-md overflow-hidden rounded-2xl shadow-lift">
              <Image
                src="/images/groomer-with-bichon.webp"
                alt="A groomer finishing a white bichon on the table at Pet Spa & Grooming"
                fill
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-0 max-w-[15rem] rounded-2xl bg-plum p-6 text-cream shadow-lift lg:-left-6">
              <p className="font-display text-4xl leading-none">{BUSINESS.yearsCombined}+</p>
              <p className="mt-2 text-xs leading-snug text-cream/70">
                years of combined grooming experience
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <PhotoStrip />

      {/* ------------------------------------------------------ the listening */}
      <section className="section bg-plum-ink text-cream">
        <div className="mx-auto w-full max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow eyebrow-rule justify-center text-cream/50">How it works</p>
            <p className="mt-8 font-display text-[clamp(1.5rem,3.2vw,2.4rem)] leading-[1.22] text-balance">
              &ldquo;{CONSULTATION_COPY}&rdquo;
            </p>
            <p className="mt-8 text-xs font-bold tracking-[0.2em] uppercase text-cream/40">
              Pet Spa &amp; Grooming
            </p>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------- services */}
      <section className="section bg-cream">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="max-w-2xl">
            <p className="eyebrow eyebrow-rule text-plum-soft">The spa menu</p>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] text-balance">
              Specific, customized grooming.
            </h2>
            <p className="mt-6 text-[1rem] leading-relaxed text-ink-soft text-pretty">
              Every groom is built around the dog in front of us — their coat, their
              age, and how they feel about the whole business.
            </p>
          </Reveal>

          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-plum-ink/8 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <li key={service.name} className="bg-cream">
                <Reveal delay={(i % 3) * 90} className="h-full">
                  <div className="group flex h-full flex-col gap-3 p-8 transition-colors duration-500 hover:bg-sand">
                    <span className="font-display text-xs text-gold-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-[1.35rem] leading-tight tracking-tight">
                      {service.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-soft text-pretty">
                      {service.blurb}
                    </p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mt-14 grid gap-8 rounded-2xl bg-plum p-9 text-cream md:grid-cols-[auto_1fr] md:items-center md:gap-12 md:p-12">
            <p className="font-display text-[clamp(1.6rem,3vw,2.3rem)] leading-none">
              Greek Yogurt
              <br />
              <span className="italic text-plum-light">Shampoo</span>
            </p>
            <p className="text-sm leading-relaxed text-cream/75 text-pretty">
              {GREEK_YOGURT_COPY}
            </p>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- before/after */}
      <section className="section bg-sand">
        <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
          <Reveal>
            <p className="eyebrow eyebrow-rule text-plum-soft">Before &amp; after</p>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] text-balance">
              Drag to see the difference.
            </h2>
            <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-ink-soft text-pretty">
              Real dogs, real appointments — photographed on the table at the salon.
              Grab the handle and pull.
            </p>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
            {TRANSFORMATIONS.map((t, i) => (
              <Reveal key={t.id} delay={i * 120}>
                <BeforeAfter
                  before={t.before}
                  after={t.after}
                  label={t.label}
                  note={t.note}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ reviews */}
      <section className="section bg-plum-ink text-cream">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="eyebrow eyebrow-rule text-cream/50">What people say</p>
              <h2 className="mt-6 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] text-balance">
                {BUSINESS.reviewCount} reviews. {BUSINESS.rating} stars.
              </h2>
            </div>
            <span className="inline-flex items-center gap-3 text-sm">
              <Stars className="text-gold" size={16} />
              <span className="text-cream/60">on Google</span>
            </span>
          </Reveal>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.slice(0, 6).map((review, i) => (
              <Reveal key={review.author} delay={(i % 3) * 90} className="h-full">
                <ReviewCard review={review} tone="dark" />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <Link
              href="/reviews"
              className="group inline-flex items-center gap-2 border-b border-cream/25 pb-1 text-sm font-bold tracking-wide transition-colors hover:border-gold hover:text-gold"
            >
              Read all reviews
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- visit */}
      <section className="section bg-cream">
        <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow eyebrow-rule text-plum-soft">Visit us</p>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,4.4vw,3.6rem)] leading-[1.02] text-balance">
              Just off Route 15, at Fort Ethan Allen.
            </h2>
            <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-ink-soft text-pretty">
              {DIRECTIONS_BLURB}
            </p>

            <dl className="mt-10 space-y-5 text-sm">
              <div className="flex gap-3">
                <dt className="sr-only">Address</dt>
                <MapPin size={17} className="mt-0.5 shrink-0 text-plum" />
                <dd>
                  <a href={BUSINESS.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-plum">
                    {BUSINESS.addressFull}
                  </a>
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="sr-only">Phone</dt>
                <Phone size={17} className="mt-0.5 shrink-0 text-plum" />
                <dd>
                  <a href={BUSINESS.phoneHref} className="hover:text-plum">
                    {BUSINESS.phone}
                  </a>
                  <span className="text-ink-soft"> — {BUSINESS.hours}</span>
                </dd>
              </div>
            </dl>

            <a
              href={BUSINESS.phoneHref}
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-plum px-7 py-4 text-sm font-bold tracking-wide text-cream transition hover:bg-plum-deep"
            >
              <Phone size={16} strokeWidth={2.5} />
              Call to book an appointment
            </a>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full min-h-[22rem] overflow-hidden rounded-2xl shadow-soft">
              <iframe
                src={BUSINESS.mapsEmbed}
                title={`Map to ${BUSINESS.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[22rem] w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
