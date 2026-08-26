import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { BUSINESS, NAV, SERVICE_AREA } from "@/lib/site";
import { PoodleMark } from "./PoodleMark";

export function SiteFooter() {
  return (
    <footer className="bg-plum-ink text-cream">
      <div className="section pb-12">
        <div className="mx-auto grid w-full max-w-6xl gap-14 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <PoodleMark className="h-14 w-auto text-cream" />
            <p className="mt-6 font-display text-3xl leading-[1.05] tracking-tight text-balance">
              {BUSINESS.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/60 text-pretty">
              Over {BUSINESS.yearsCombined} years of combined experience, in a quiet
              salon at {BUSINESS.neighborhood} in Colchester, Vermont.
            </p>
          </div>

          <div>
            <h2 className="eyebrow eyebrow-rule text-cream/50">Visit</h2>
            <ul className="mt-6 space-y-4 text-sm">
              <li>
                <a
                  href={BUSINESS.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex gap-3 transition-colors hover:text-gold"
                >
                  <MapPin size={16} className="mt-0.5 shrink-0 text-plum-light" />
                  <span>
                    {BUSINESS.address}
                    <br />
                    {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}
                  </span>
                </a>
              </li>
              <li>
                <a href={BUSINESS.phoneHref} className="flex gap-3 transition-colors hover:text-gold">
                  <Phone size={16} className="mt-0.5 shrink-0 text-plum-light" />
                  {BUSINESS.phone}
                </a>
              </li>
              <li className="flex gap-3 text-cream/70">
                <Clock size={16} className="mt-0.5 shrink-0 text-plum-light" />
                {BUSINESS.hours}
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow eyebrow-rule text-cream/50">Pages</h2>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <Link href="/" className="text-cream/70 transition-colors hover:text-gold">
                  Home
                </Link>
              </li>
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-cream/70 transition-colors hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-16 w-full max-w-6xl border-t border-cream/12 pt-8">
          <p className="text-xs leading-relaxed text-cream/45 text-pretty">
            Proudly serving Chittenden County, including {SERVICE_AREA.slice(0, -1).join(", ")} and{" "}
            {SERVICE_AREA.at(-1)}.
          </p>
          <p className="mt-4 text-xs text-cream/35">
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
