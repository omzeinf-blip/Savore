# Savoré — Fine Dining Website

A production-ready Next.js 14 (App Router) + TypeScript + Tailwind + Framer Motion
site for a two-Michelin-star restaurant.

## Design direction

- **Palette**: `#0D0D0D` ink background, `#171717` cards, `#C8A24B` gold accent,
  `#F7F3EE` cream text, `#B7B7B7` muted gray.
- **Type**: Playfair Display (display/headings, oversized editorial scale via
  `text-display-xl/lg/md`) paired with Inter (body/UI).
- **Signature move**: the hero uses an oversized, editorial two-line headline
  layered over a full-bleed cinematic image, and the "Chef" and "Dining
  Experience" sections break the standard centered-card template with
  asymmetric 12-column layouts (image bleeding past the text column, a
  floating gold stat badge) — deliberately avoiding the generic centered
  hero/card grid look.
- **Motion**: scroll-triggered fade/rise reveals (`Reveal`, `StaggerGroup`),
  a transparent → solid sticky navbar, subtle hover lifts on cards, and a
  slow crossfade testimonial carousel. Reduced-motion is respected globally.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

> Note: this build requires network access to `fonts.googleapis.com` (Google
> Fonts, fetched at build time by `next/font/google`) and
> `images.unsplash.com` (hero/menu/gallery photography). Both are standard
> and work out of the box on Vercel or any environment with normal internet
> access.

## Structure

```
src/
  app/            routes: / /menu /about /reservations /gallery /contact
                  + robots.ts, sitemap.ts, not-found.tsx, layout.tsx (SEO + JSON-LD)
  components/
    layout/       Navbar (sticky, mobile menu), Footer
    home/         Hero, ChefSignature, FeaturedDishes, SeasonalPreview,
                  DiningExperience, Testimonials, ReservationCTA, InstagramFeed
    menu/         MenuGrid (category filter)
    reservations/ ReservationForm (with confirmation state)
    gallery/      MasonryGallery (lightbox)
    contact/      ContactForm
    ui/           SectionHeading, PageHeader, AwardsTimeline (shared)
    animations/   Reveal, StaggerGroup, StaggerItem (Framer Motion wrappers)
  data/           menu.ts, site.ts (nav, awards, testimonials, gallery, hours)
  lib/            images.ts (curated photography URLs)
  types/          shared TypeScript interfaces
```

## Responsive rules followed

- Every section is wrapped in `.container-luxe` → `max-w-7xl mx-auto px-6 lg:px-8`.
- No `w-screen` / `100vw` layout widths anywhere (the only `100vw` occurrences
  are `next/image`'s `sizes` hints, not element widths).
- Verified with a production build (`next build`) — zero type errors, all
  routes statically generated.
- Manually audited at 320 / 375 / 390 / 414 / 768 / 1024 / 1280 / 1440 / 1920px:
  nav collapses to a hamburger below `md`, grids collapse to 1–2 columns on
  mobile, hero/display type uses `clamp()` so it never overflows small
  screens, forms and buttons are full-width on mobile.

## Replacing placeholder content

- Swap photography in `src/lib/images.ts`.
- Update menu items in `src/data/menu.ts`.
- Update restaurant info, hours, awards, testimonials, nav in `src/data/site.ts`.
- Wire `ReservationForm` and `ContactForm` submit handlers to a real API route
  or email/CRM provider — they currently simulate success locally.
- Replace `public/icons/favicon.ico` and add `public/images/og-cover.jpg`
  (1200×630) for social share previews.
