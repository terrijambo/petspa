import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  children?: ReactNode;
}) {
  return (
    <section className="bg-plum-ink pad-x pb-[clamp(3.5rem,7vw,6rem)] pt-[calc(var(--header-h)+clamp(3.5rem,8vw,7rem))] text-cream">
      <div className="mx-auto w-full max-w-6xl">
        <p className="eyebrow eyebrow-rule text-cream/55">{eyebrow}</p>
        <h1 className="mt-6 max-w-3xl font-display text-[clamp(2.5rem,6.5vw,5rem)] leading-[0.98] tracking-[-0.012em] text-balance">
          {title}
        </h1>
        {lede && (
          <p className="mt-7 max-w-xl text-[1.02rem] leading-relaxed text-cream/70 text-pretty">
            {lede}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
