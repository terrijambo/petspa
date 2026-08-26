import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { BUSINESS, DIRECTIONS_BLURB, SERVICE_AREA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Visit Us",
  description: `Pet Spa & Grooming, ${BUSINESS.addressFull}. By appointment only — call ${BUSINESS.phone} to book.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Visit us"
        title={
          <>
            Book by phone.
            <br />
            <span className="italic text-plum-light">We&rsquo;d love to meet them.</span>
          </>
        }
        lede="To schedule an appointment, contact us by phone. We look forward to working with you!"
      >
        <a
          href={BUSINESS.phoneHref}
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-cream px-7 py-4 text-sm font-bold tracking-wide text-plum-ink transition hover:bg-gold hover:text-cream"
        >
          <Phone size={16} strokeWidth={2.5} />
          Call {BUSINESS.phone}
        </a>
      </PageHero>

      <section className="section bg-cream">
        <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Reveal>
            <dl className="space-y-9">
              <div>
                <dt className="eyebrow eyebrow-rule text-plum-soft">Our address</dt>
                <dd className="mt-4 flex gap-3 text-[1.05rem] leading-relaxed">
                  <MapPin size={19} className="mt-1 shrink-0 text-plum" />
                  <a
                    href={BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-plum"
                  >
                    {BUSINESS.address}
                    <br />
                    {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="eyebrow eyebrow-rule text-plum-soft">Phone</dt>
                <dd className="mt-4 flex gap-3 text-[1.05rem]">
                  <Phone size={19} className="mt-0.5 shrink-0 text-plum" />
                  <a href={BUSINESS.phoneHref} className="transition-colors hover:text-plum">
                    {BUSINESS.phone}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="eyebrow eyebrow-rule text-plum-soft">Hours</dt>
                <dd className="mt-4 flex gap-3 text-[1.05rem]">
                  <Clock size={19} className="mt-0.5 shrink-0 text-plum" />
                  {BUSINESS.hours}
                </dd>
              </div>
            </dl>

            <div className="mt-12 rounded-2xl bg-sand p-7">
              <h2 className="font-display text-xl tracking-tight">Finding us</h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft text-pretty">
                {DIRECTIONS_BLURB}
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="h-full min-h-[26rem] overflow-hidden rounded-2xl shadow-soft">
              <iframe
                src={BUSINESS.mapsEmbed}
                title={`Map to ${BUSINESS.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[26rem] w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-plum-ink text-cream">
        <div className="mx-auto w-full max-w-4xl text-center">
          <Reveal>
            <p className="eyebrow eyebrow-rule justify-center text-cream/50">Service area</p>
            <p className="mt-8 font-display text-[clamp(1.5rem,3.4vw,2.5rem)] leading-[1.2] text-balance">
              Proudly serving Chittenden County, including{" "}
              {SERVICE_AREA.slice(0, -1).join(", ")} and {SERVICE_AREA.at(-1)}.
            </p>
          </Reveal>
        </div>
      </section>

    </>
  );
}
