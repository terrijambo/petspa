"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS, NAV } from "@/lib/site";
import { PoodleMark } from "./PoodleMark";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // The home hero is dark, so the header starts transparent there and only
  // picks up its cream bar once you scroll past it.
  const overHero = pathname === "/" && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        overHero
          ? "bg-transparent text-cream"
          : "bg-cream/92 text-plum-ink shadow-[0_1px_0_rgb(36_21_40/0.08)] backdrop-blur-md"
      }`}
    >
      <div className="pad-x flex h-[var(--header-h)] items-center justify-between gap-6">
        <Link href="/" className="group flex items-center gap-3" aria-label="Pet Spa & Grooming — home">
          <PoodleMark className="h-9 w-auto shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5" />
          <span className="leading-none">
            <span className="block font-display text-[1.06rem] tracking-tight">Pet Spa</span>
            <span
              className={`block text-[0.6rem] font-bold tracking-[0.22em] uppercase ${
                overHero ? "text-cream/70" : "text-plum-soft"
              }`}
            >
              &amp; Grooming
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative text-[0.82rem] font-medium tracking-wide transition-opacity hover:opacity-100 ${
                  active ? "opacity-100" : "opacity-70"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-px w-full origin-left bg-current transition-transform duration-400 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={BUSINESS.phoneHref}
            className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-[0.8rem] font-bold tracking-wide transition sm:inline-flex ${
              overHero
                ? "bg-cream/12 text-cream ring-1 ring-cream/30 hover:bg-cream hover:text-plum-ink"
                : "bg-plum text-cream hover:bg-plum-deep"
            }`}
          >
            <Phone size={14} strokeWidth={2.4} />
            {BUSINESS.phone}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 p-2 md:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        className={`fixed inset-0 top-[var(--header-h)] bg-plum-ink text-cream transition-[opacity,visibility] duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav className="pad-x flex flex-col gap-1 pt-8" aria-label="Mobile">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-cream/10 py-5 font-display text-3xl tracking-tight"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={BUSINESS.phoneHref}
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-4 font-bold text-plum-ink"
          >
            <Phone size={16} strokeWidth={2.4} />
            {BUSINESS.phone}
          </a>
          <p className="mt-4 text-center text-sm text-cream/60">{BUSINESS.hours}</p>
        </nav>
      </div>
    </header>
  );
}
