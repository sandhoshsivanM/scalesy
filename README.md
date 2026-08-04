# Scalesy

Website for Scalesy, an AI-powered growth marketing firm in Chennai — dark-default
(black + gold) with a light theme, a card-and-grid layout, and a
measurement/precision visual language.

## Content provenance

**All site content comes from `public/portfolio/scalesy-business-portfolio.pdf`.**
Case studies, figures, the founder bio, and contact details are stated in that
document — nothing on the site is estimated, rounded up, or invented. Sections with
no source material (Testimonials, Insights, FAQ) ship with empty data arrays and
render an empty state or nothing at all; see the `TODO` in each data file.

`docs/reference/homepage-grid-reference.png` is a client-supplied **layout** reference
only. Its stats, client logos, and contact details belong to a different deck and must
not be used.

Built with **React + TypeScript + Vite + TailwindCSS**, prerendered to static HTML per
route via [vite-react-ssg](https://github.com/Daydreamer-riri/vite-react-ssg) (great SEO
+ LCP), with **GSAP ScrollTrigger**, **Lenis** smooth scroll, and **Framer Motion**.

**Live:** https://sandhoshsivanm.github.io/scalesy

## Develop

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # prerendered static output -> dist/ (+ 404.html, sitemap.xml)
npm run preview
npm run typecheck
```

## Structure

- `src/pages` — route roots: `Home`, `Work` (+ `WorkDetail`), `Insights` (+ `InsightDetail`), `ContactPage`, `NotFound`. Each sets per-route SEO via `<Seo>`.
- `src/sections` — page bands. Homepage order: `Hero`, `ClientLogos`, `Proof`, `WhyScalesy`, `FeaturedServices`, `GrowthFramework`, `Founder`, `SelectedWorkGallery`, `WhyNow`, `Faq`, `Testimonials`, `Contact`. `Manifesto`, `System`, `BrandMoment`, `Engagement` and `InsightsList` are kept but no longer on the homepage — their copy was placeholder.
- `src/components` — shell + atoms (`Header`, `Footer`, `ChatWidget`, `ui/*`, `graphics/*`).
- `src/providers` — `ThemeProvider`, `SmoothScrollProvider` (one rAF clock: GSAP ticker → Lenis → ScrollTrigger), `CursorProvider`.
- `src/hooks` — `useReveal` (shared IntersectionObserver), `useScrollScene`, `useMagnetic`, `useCountUp`, …
- `src/lib/motion` — `MotionConfig` (single source of truth for reduced-motion / touch / pointer), `registerGsap`, `lenis`, `easings`.
- `src/data` — typed content: `work.ts` (case studies + collaborative brands), `founder.ts`, `whyNow.ts`, `proof.ts`, `services.ts`, `studio.ts` (incl. the agency comparison), `clients.ts`, `faq.ts`, `testimonials.ts`, `insights.ts`, `bookingForm.ts`, and **`contact.ts` — the single source of truth for email/phone/socials**. Change a contact detail there and it updates site-wide.
- `src/styles` — `global.css` (design tokens + editorial primitives), `components.css` (section styles + the `.card` / `.card-grid` / `.stat-bar` grid primitives), `motion.css`, `fonts.css` (self-hosted Neue Montreal).

## Design system

Tailwind **consumes** the CSS-variable tokens in `global.css` (colors, fluid type
scale `text-step-*`, `ease-brand`) rather than replacing them — so utilities flip with
`[data-theme="light"]` and re-scope inside `.on-ink` bands automatically. Signature
primitives (`.eyebrow`, `.rule-ticked`, `.cta`, `.btn`, reveals) stay as authored CSS.

Motion is progressive enhancement: content is visible by default; a `motion-ready`
class (set pre-paint, skipped under reduced-motion) gates the hidden→reveal transition,
so a JS failure can never blank the page.

## Booking form

The `/contact` form posts to a Google Form (submissions email the studio + log to a
Sheet). It runs in demo mode until configured — see [`GOOGLE_FORM_SETUP.md`](GOOGLE_FORM_SETUP.md)
and fill in `src/data/bookingForm.ts`.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `npm ci && npm run
build` with `PUBLIC_BASE=/scalesy` and publishes `dist/` to GitHub Pages. Vite's `base`
and React Router's `basename` are wired from the same env, so the same source runs at the
domain root locally and under `/scalesy` in production. `postbuild` hoists `<meta charset>`,
writes `404.html` (SPA fallback) and `sitemap.xml`.

## Lighthouse

Prerendered HTML + non-render-blocking fonts keep all four categories comfortably above
95 on both desktop and mobile (desktop 97 / 100 / 100 / 100; mobile 98 perf).
