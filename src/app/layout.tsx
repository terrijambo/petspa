import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileCallBar } from "@/components/MobileCallBar";
import { BUSINESS, SERVICE_AREA } from "@/lib/site";

/* Fraunces carries the brand voice: a variable "soft serif" with optical
   sizing plus SOFT and WONK axes, so the display type reads warm and
   hand-cut rather than stock-editorial. DM Sans keeps the body neutral. */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://petspaandgrooming.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.name} — Dog Grooming in Colchester, VT`,
    template: `%s · ${BUSINESS.name}`,
  },
  description: `Over ${BUSINESS.yearsCombined} years of combined experience. ${BUSINESS.name} is a quiet, clean and intimate dog grooming salon at ${BUSINESS.neighborhood} in Colchester, Vermont. Call ${BUSINESS.phone}.`,
  keywords: [
    "dog grooming Colchester VT",
    "pet grooming Burlington Vermont",
    "dog groomer Chittenden County",
    "Fort Ethan Allen dog grooming",
  ],
  openGraph: {
    type: "website",
    siteName: BUSINESS.name,
    url: SITE_URL,
    title: `${BUSINESS.name} — Dog Grooming in Colchester, VT`,
    description: `A quiet, clean and intimate dog grooming salon at ${BUSINESS.neighborhood}. Over ${BUSINESS.yearsCombined} years of combined experience.`,
  },
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

/** LocalBusiness structured data — this is a search-driven business, so the
 *  NAP details and rating need to be machine-readable. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PetGroomer",
  name: BUSINESS.name,
  url: SITE_URL,
  telephone: BUSINESS.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS.address,
    addressLocality: BUSINESS.city,
    addressRegion: BUSINESS.state,
    postalCode: BUSINESS.zip,
    addressCountry: "US",
  },
  geo: { "@type": "GeoCoordinates", latitude: 44.4906, longitude: -73.1673 },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: BUSINESS.rating,
    reviewCount: BUSINESS.reviewCount,
  },
  areaServed: SERVICE_AREA.map((name) => ({ "@type": "City", name })),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    description: BUSINESS.hours,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} h-full antialiased`}>
      <body className="grain flex min-h-full flex-col pb-[3.6rem] md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-cream focus:px-5 focus:py-3 focus:font-bold focus:text-plum-ink"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="grow">
          {children}
        </main>
        <SiteFooter />
        <MobileCallBar />
      </body>
    </html>
  );
}
