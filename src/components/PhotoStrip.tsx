import Image from "next/image";
import { PHOTOS } from "@/lib/site";

/** An edge-to-edge drifting strip of real client dogs. Used as a breather
 *  between the heavier sections. Duplicated once so the loop is seamless. */
export function PhotoStrip() {
  const run = [...PHOTOS, ...PHOTOS];

  return (
    <div className="overflow-hidden bg-sand py-5" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-3">
        {run.map((photo, i) => (
          <div
            key={`${photo.src}-${i}`}
            className="relative h-28 w-40 shrink-0 overflow-hidden rounded-lg md:h-36 md:w-52"
          >
            <Image
              src={photo.src}
              alt=""
              fill
              sizes="208px"
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
