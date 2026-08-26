import type { Review } from "@/lib/site";
import { Stars } from "./Stars";

export function ReviewCard({ review, tone = "light" }: { review: Review; tone?: "light" | "dark" }) {
  const dark = tone === "dark";

  return (
    <figure
      className={`flex h-full flex-col rounded-2xl p-7 ${
        dark ? "bg-cream/6 ring-1 ring-cream/10" : "bg-white shadow-soft ring-1 ring-plum-ink/5"
      }`}
    >
      <Stars className="text-gold" size={13} />
      <blockquote
        className={`mt-5 grow text-[0.95rem] leading-relaxed text-pretty ${
          dark ? "text-cream/85" : "text-ink"
        }`}
      >
        &ldquo;{review.quote}&rdquo;
        {review.truncated && (
          <span className={dark ? "text-cream/40" : "text-ink-soft"}> …</span>
        )}
      </blockquote>
      <figcaption
        className={`mt-6 flex items-baseline justify-between gap-3 border-t pt-4 text-xs ${
          dark ? "border-cream/12 text-cream/55" : "border-plum-ink/8 text-ink-soft"
        }`}
      >
        <cite className="font-bold not-italic">{review.author}</cite>
        <span>{review.when}</span>
      </figcaption>
    </figure>
  );
}
