import type { Metadata } from "next";
import Image from "next/image";
import { Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BeforeAfter } from "@/components/BeforeAfter";
import {
  BUSINESS,
  CONSULTATION_COPY,
  GREEK_YOGURT_COPY,
  SERVICES,
  TRANSFORMATIONS,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Dog Grooming",
  description:
    "Specialized dog grooming in Colchester, Vermont — salon bath, tearless blueberry facial, hydro massage, deep conditioning, pawdicure and handmade bandanas.",
  alternates: { canonical: "/grooming" },
};

export default function GroomingPage() {
  return (
    <>
      <PageHero
        eyebrow="Dog grooming"
        title={
          <>
            Specialized grooming,
            <br />
            <span className="italic text-plum-light">customized to your dog.</span>
          </>
        }
        lede="Pamper your favourite pet with dog grooming from our salon in Colchester, Vermont. We offer specialized services that will have your pal looking better than ever."
      />

      {/* --------------------------------------------------------- listening */}
      <section className="section bg-cream">
        <div className="mx-auto grid w-full max-w-6xl gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow eyebrow-rule text-plum-soft">The consultation</p>
            <h2 className="mt-6 font-display text-[clamp(1.9rem,3.8vw,3rem)] leading-[1.05] text-balance">
              You already have a picture in your head.
            </h2>
            <p className="mt-7 text-[1rem] leading-relaxed text-ink-soft text-pretty">
              {CONSULTATION_COPY}
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-2xl shadow-lift">
              <Image
                src="/images/toy-poodle-orange-bandana.webp"
                alt="An apricot toy poodle in a handmade orange bandana after a full groom"
                fill
                sizes="(max-width: 1024px) 90vw, 460px"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- the menu */}
      <section className="section bg-sand">
        <div className="mx-auto w-full max-w-6xl">
          <Reveal className="max-w-2xl">
            <p className="eyebrow eyebrow-rule text-plum-soft">What&rsquo;s included</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.02] text-balance">
              Specific, customized grooming services.
            </h2>
          </Reveal>

          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-plum-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, i) => (
              <li key={service.name} className="bg-sand">
                <Reveal delay={(i % 3) * 80} className="h-full">
                  <div className="flex h-full flex-col gap-3 p-8 transition-colors duration-500 hover:bg-cream">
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
        </div>
      </section>

      {/* ---------------------------------------------------- greek yogurt */}
      <section className="section bg-plum-ink text-cream">
        <div className="mx-auto grid w-full max-w-5xl gap-10 md:grid-cols-[auto_1fr] md:gap-16">
          <Reveal>
            <p className="eyebrow eyebrow-rule text-cream/50">Premium shampoo</p>
            <p className="mt-6 font-display text-[clamp(2rem,4vw,3.2rem)] leading-none">
              Greek Yogurt
              <br />
              <span className="italic text-plum-light">Shampoo</span>
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="text-[1.02rem] leading-relaxed text-cream/75 text-pretty md:pt-14">
              {GREEK_YOGURT_COPY}
            </p>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------- results */}
      <section className="section bg-cream">
        <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
          <Reveal>
            <p className="eyebrow eyebrow-rule text-plum-soft">The results</p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.02] text-balance">
              Drag to see the difference.
            </h2>
            <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-ink-soft text-pretty">
              Grab the handle and pull it across — same dog, same appointment.
            </p>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-2 sm:gap-10">
            {TRANSFORMATIONS.map((t, i) => (
              <Reveal key={t.id} delay={i * 120}>
                <BeforeAfter before={t.before} after={t.after} label={t.label} note={t.note} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- cta */}
      <section className="pad-x bg-plum py-[clamp(3.5rem,7vw,6rem)] text-cream">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-8">
          <p className="max-w-lg font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-tight text-balance">
            Contact our pet spa to treat your dog to a customized grooming experience.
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
