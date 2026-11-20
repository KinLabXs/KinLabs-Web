# Kin Labs Web

Next.js 16 (App Router, TypeScript, Tailwind v4) · Three.js/GLSL fluid smoke · Lenis + GSAP ScrollTrigger. Deploy target: Vercel.

```bash
pnpm dev      # http://localhost:3000 → redirects to /es or /en
pnpm build && pnpm start
```

## Structure

```
src/
├── app/[lang]/            # Routes, statically generated per locale (es, en)
│   ├── layout.tsx         # Root layout: fonts, header/footer, smooth scroll
│   ├── page.tsx           # Home
│   ├── services/ projects/ projects/[slug]/ aant/ about/
│   └── globals.css        # Design tokens + utilities (gutter, headline, eyebrow, card, hatch)
├── features/              # One folder per capability
│   ├── fluid/             # WebGL smoke: ping-pong FBOs, advection, pressure, bloom (Three.js)
│   ├── viz/               # Canvas 2D brand motifs (orbit, pipelines, chart, net, apps)
│   ├── motion/            # Lenis + ScrollTrigger + shared pointer, one gsap.ticker loop
│   ├── hero/              # Hero = smoke + orbit + copy
│   ├── mockups/           # Product UI cards (window chrome, app tiles), CSS-animated
│   └── aant/              # Aant product page: app replica, bots, video band, job tabs
├── components/
│   ├── layout/            # SiteHeader (dropdowns + mobile sheet), SiteFooter
│   └── sections/          # MediaBand, PartnerStrip, FloatingCards, ProjectCard, MethodSteps
├── i18n/                  # Locales, getDictionary() via next/root-params, es/en copy
├── proxy.ts               # "/" → /es or /en from Accept-Language
└── site.ts                # Contact, socials, partners
```

## Conventions

- Copy lives only in `src/i18n/dictionaries/*.ts`; `en.ts` is typed against `es.ts`.
- Content source: Kin Labs is the former Neuxora; copy comes from the Neuxora site. No invented metrics.
- Motion hooks (see `features/motion/SmoothScroll.tsx`): `data-intro`, `data-reveal`, `data-split`, `data-scrub-words`, `data-media`, `data-speed`, `data-parallax`.
- Everything animated respects `prefers-reduced-motion`; WebGL failure falls back to a black hero.
