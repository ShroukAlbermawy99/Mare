# Maré Beach Café

Responsive Angular website for a fictional coastal beach café — espresso, brunch, gallery moments, and sunset-terrace motion.

> Live demo (after deploy): see Cloudflare Pages URL on the repository or portfolio.

## Tech stack

- **Angular 19** (standalone components)
- **Angular Router** for multipage navigation
- **SCSS** theming (ocean navy + seafoam)
- **GSAP + ScrollTrigger** for stacked service cards
- **TypeScript**

## Pages

| Path | Description |
|------|-------------|
| `/` | Home — hero, story, stacked services, Taste the Tide film, testimonials |
| `/menu` | Categories + favorites with add-to-order tray |
| `/about` | Story, services, guest quotes |
| `/gallery` | Photo moments with View more |
| `/contact` | Location, hours, email / reservation request |

## Getting started

```bash
npm install
npm start
```

App runs at [http://localhost:4200/](http://localhost:4200/).

## Scripts

| Command | Action |
|---------|--------|
| `npm start` | Dev server (`ng serve`) |
| `npm run build` | Production build → `dist/luma-furniture/browser` |
| `npm run watch` | Rebuild on change (development config) |
| `npm test` | Unit tests (Karma/Jasmine) |

## Deploy (Cloudflare Pages)

Per the portfolio deployment guide:

1. Push this repository to GitHub (`Mare`).
2. Run `npm run build` and confirm `dist/luma-furniture/browser/index.html`.
3. Create a Cloudflare Pages project connected to the repo.
4. Build command: `npm run build`
5. Output directory: `dist/luma-furniture/browser`
6. SPA fallback is provided by `public/_redirects` (`/* /index.html 200`).
7. Verify deep links: `/menu`, `/gallery`, `/contact`.

The contact / reservation form opens a mail compose flow (demo UI, no booking backend).

## Project structure

```
src/
  app/
    components/     # Shared UI sections
    pages/          # Route-level pages
    core/           # Order tray + mail helpers
    data/content.ts # Brand copy, menu, gallery, film frames
    app.routes.ts
  styles.scss
  index.html
public/
  favicon.svg
  _redirects
```

## Notes

- Services section uses a GSAP stacked-cards scroll effect (respects `prefers-reduced-motion`).
- Taste the Tide opens a calm beach film (animated shoreline scenes).
- Stock photography uses Unsplash URLs in `content.ts` — verify licenses before commercial reuse.
- Folder / npm package name may still say `luma-furniture` from the original scaffold; product branding is **Maré**.
