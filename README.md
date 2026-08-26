# Pet Spa & Grooming

Rebuild of [petspaandgrooming.com](https://www.petspaandgrooming.com) — a dog
grooming salon at Fort Ethan Allen in Colchester, Vermont.

Next.js 16 (App Router, Turbopack) + Tailwind CSS 4. Every route is statically
prerendered; there is no database and no backend. The only conversion on the
site is a phone call.

## Pages

| Route | What it is |
|---|---|
| `/` | Cinematic hero over a parallax wall of real client dogs, who-we-are, spa menu, Greek yogurt shampoo, drag-to-compare before/afters, reviews, location |
| `/grooming` | The full service list, consultation copy, shampoo detail, before/afters |
| `/book` | Appointment-request form — assembles the details for the phone call that actually books it |
| `/gallery` | Every client photo, with a keyboard-navigable lightbox |
| `/about` | The salon and the two co-owners |
| `/reviews` | All 14 published Google reviews |
| `/contact` | Address, phone, hours, Google map, service area |

## Content

All copy is lifted from the client's existing site or is a light rewrite of it,
and every review is a real published Google review. Nothing is invented.
`src/lib/site.ts` is the single source of truth for business details, the
service list, photos and reviews — edit that file, not the pages.

Open questions for the client are collected in
[CLIENT-QUESTIONS.md](CLIENT-QUESTIONS.md). Several of them are live
contradictions on the current site and should be settled before launch.

## Assets

The old site is served by Duda and exposes nothing larger than ~640px, so the
photography is used at native resolution rather than upscaled — the layout is
built around portrait cards and grid tiles that never need more.

```bash
python3 scripts/process-assets.py   # client-assets/original -> public/images
```

That script re-encodes the scraped photos to WebP and splits the two
side-by-side before/after composites into separate panels.

The poodle logo only existed as an 85×100 PNG. It was re-traced to vector with
`client-assets/trace-logo.py` (marching squares → Ramer–Douglas–Peucker →
Catmull-Rom béziers) and is painted through a CSS mask so it can take
`currentColor` on both the cream and plum backgrounds.

## Local development

```bash
npm install
npm run dev
```

Production check:

```bash
npm run build && npm run lint
```

## Deployment

Vercel, zero config — the Next.js app is at the repository root. No environment
variables are required.
