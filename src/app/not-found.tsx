import Link from "next/link";
import { PoodleMark } from "@/components/PoodleMark";

export default function NotFound() {
  return (
    <section className="pad-x flex min-h-[70svh] flex-col items-center justify-center bg-plum-ink py-24 text-center text-cream">
      <PoodleMark className="h-20 w-auto text-plum-light" />
      <h1 className="mt-10 font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-none">
        This page ran off.
      </h1>
      <p className="mt-5 max-w-sm text-cream/60 text-pretty">
        The page you were looking for isn&rsquo;t here — but the dogs still are.
      </p>
      <Link
        href="/"
        className="mt-9 rounded-full bg-cream px-7 py-4 text-sm font-bold tracking-wide text-plum-ink transition hover:bg-gold hover:text-cream"
      >
        Back home
      </Link>
    </section>
  );
}
