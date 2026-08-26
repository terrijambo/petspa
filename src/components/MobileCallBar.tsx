import { MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/site";

/** Persistent thumb-reach actions. The only conversion on this site is a phone
 *  call, so it should never be more than one tap away on a phone. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-plum-ink/10 bg-cream/95 backdrop-blur-md md:hidden">
      <a
        href={BUSINESS.phoneHref}
        className="flex items-center justify-center gap-2 bg-plum py-4 text-sm font-bold tracking-wide text-cream"
      >
        <Phone size={16} strokeWidth={2.4} />
        Call to book
      </a>
      <a
        href={BUSINESS.mapsUrl}
        target="_blank"
        rel="noreferrer"
        className="flex items-center justify-center gap-2 py-4 text-sm font-bold tracking-wide text-plum-ink"
      >
        <MapPin size={16} strokeWidth={2.4} />
        Directions
      </a>
    </div>
  );
}
