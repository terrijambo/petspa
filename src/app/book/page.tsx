import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Clock, MapPin, Sparkles } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { Reveal } from "@/components/Reveal";
import { Stars } from "@/components/Stars";
import { BUSINESS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: `Request a grooming appointment at Pet Spa & Grooming in Colchester, Vermont. By appointment only — call ${BUSINESS.phone}.`,
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <section className="bg-cream pad-x pb-[clamp(4rem,8vw,7rem)] pt-[calc(var(--header-h)+clamp(2rem,4vw,3.5rem))]">
      <div className="mx-auto w-full max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-9">
          <ol className="flex items-center gap-1.5 text-[0.78rem] text-ink-soft">
            <li>
              <Link href="/" className="transition-colors hover:text-plum">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight size={13} className="opacity-50" />
            </li>
            <li className="font-bold text-plum">Book</li>
          </ol>
        </nav>

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* --------------------------------------------------------- left */}
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full bg-plum-mist px-3.5 py-1.5 text-[0.62rem] font-bold tracking-[0.16em] uppercase text-plum">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-plum" />
              Appointment request
            </span>

            <h1 className="mt-6 font-display text-[clamp(2.3rem,5.2vw,3.9rem)] leading-[0.98] tracking-[-0.012em] text-balance">
              Tell us about
              <br />
              your <span className="italic text-plum">good dog.</span>
            </h1>

            <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-ink-soft text-pretty">
              Send over the details and we&rsquo;ll sort out the rest on the phone.
              The salon is by appointment only, so every slot is confirmed with you
              before it&rsquo;s final.
            </p>

            <div className="relative mt-9 aspect-4/3 w-full max-w-md overflow-hidden rounded-2xl shadow-lift">
              <Image
                src="/images/shih-tzu-brown-bandana.webp"
                alt="A shih tzu in a handmade bandana on the grooming table at Pet Spa & Grooming"
                fill
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover"
                priority
              />
            </div>

            <ul className="mt-6 grid max-w-md gap-3">
              <InfoCard
                icon={<Clock size={16} strokeWidth={2.2} />}
                title={BUSINESS.hours}
                body="Call to find a slot — they book up, especially before holidays."
              />
              <InfoCard
                icon={<MapPin size={16} strokeWidth={2.2} />}
                title={BUSINESS.addressFull}
                body={`At ${BUSINESS.neighborhood}, just off Route 15.`}
              />
              <InfoCard
                icon={<Sparkles size={16} strokeWidth={2.2} />}
                title={`${BUSINESS.rating} stars · ${BUSINESS.reviewCount} Google reviews`}
                body="Over 40 years of combined grooming experience."
                trailing={<Stars className="text-gold" size={12} />}
              />
            </ul>
          </Reveal>

          {/* -------------------------------------------------------- right */}
          <Reveal delay={100}>
            <BookingForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function InfoCard({
  icon,
  title,
  body,
  trailing,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
  trailing?: React.ReactNode;
}) {
  return (
    <li className="flex gap-4 rounded-2xl bg-sand p-5">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-cream text-plum">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="flex flex-wrap items-center gap-2 text-[0.88rem] font-bold text-ink">
          {title}
          {trailing}
        </span>
        <span className="mt-1 block text-[0.8rem] leading-relaxed text-ink-soft text-pretty">
          {body}
        </span>
      </span>
    </li>
  );
}
