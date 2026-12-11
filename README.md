# Maré Beach Café

Angular web app for a coastal beach café — espresso, brunch, and sunset terrace vibes with routed pages and scroll-driven UI motion.

## Tech stack

- **Angular 19** (standalone components)
- **Angular Router** for multipage navigation
- **SCSS** for theming
- **GSAP + ScrollTrigger** for stacked service cards
- **TypeScript**

## Pages

| Path | Description |
|------|-------------|
| `/` | Home — hero, about teaser, stacked services, signature, testimonials |
| `/menu` | Menu — categories + featured items |
| `/about` | Story, services, guest quotes |
| `/gallery` | Photo moments + signature banner |
| `/contact` | Location, hours, reservation form |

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
| `npm run build` | Production build |
| `npm run watch` | Rebuild on change (development config) |
| `npm test` | Unit tests (Karma/Jasmine) |

## Project structure

```
src/
  app/
    components/     # Shared UI sections (hero, header, services, …)
    pages/          # Route-level pages
    data/content.ts # Brand copy, menu items, image URLs
    app.routes.ts   # Route table
  styles.scss       # Global theme tokens & utilities
  index.html
```

Content and Unsplash image URLs live in `src/app/data/content.ts`.

## Theme

Ocean-inspired palette (deep navy + seafoam) with **Fraunces** (display) and **Figtree** (body). CSS variables are defined in `src/styles.scss`.

## Notes

- Services section uses a GSAP stacked-cards scroll effect (respects `prefers-reduced-motion`).
- Contact form is a front-end demo (no backend submit yet).
- Package name remains `luma-furniture` from the original scaffold; product branding is **Maré**.
