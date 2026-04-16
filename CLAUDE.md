# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev`
- **Build:** `npm run build` (runs `tsc --noEmit` then `vite build`)
- **Lint:** `npm run lint` (ESLint flat config)
- **Preview production build:** `npm run preview`

No test framework is configured.

## Stack

React 18 + TypeScript + Vite 5 single-page portfolio site. Styled with Tailwind CSS 3. Deployed to Netlify (see `netlify.toml`; build output is `dist/`).

## Architecture

Single-page app with section-based navigation. `App.tsx` renders all sections in order: Hero → About → Education → Experience → Projects → Skills → Certifications → Achievements → Contact. Each section is a standalone component in `src/components/`.

### Theming

- CSS custom properties defined as raw RGB triplets in `src/index.css` (e.g., `--bg: 8 10 9`).
- Consumed via Tailwind with `rgb(var(--bg) / <alpha-value>)` syntax in `tailwind.config.js`.
- Dark/light toggle uses `data-theme` attribute on `<html>`, managed by `src/context/ThemeContext.tsx` with localStorage persistence.
- When adding new colors, define the RGB triplet in both `:root` (light) and `[data-theme='dark']` blocks, then map it in `tailwind.config.js`.

### Animation System (dual-engine)

Two animation libraries are used for different purposes:

1. **GSAP + ScrollTrigger** (`src/lib/gsap.ts`) — scroll-driven animations, text reveals via `SplitType`. Initialized as a singleton module with Lenis scrollerProxy integration.
2. **Framer Motion** (`src/lib/motion.ts`) — component enter/exit animations, layout transitions. Variant factory functions (`getFadeUpVariant`, `getStaggerContainer`, etc.) all accept a `reduceMotion: boolean` param for accessibility.

### Smooth Scrolling

Lenis (`src/hooks/useLenis.ts`) is a singleton module (not React context). Initialized once in `App.tsx` via `initLenis()`. Other code accesses it via `getLenis()`, `subscribeToLenisScroll()`, or `scrollToSection()`. GSAP ScrollTrigger is synced to Lenis through `refreshScrollTriggerOnLenis()`.

### Shared CSS Component Classes

`src/index.css` defines reusable `@layer components` classes: `section-shell` (section padding + scroll-margin + grid overlay), `section-inner` (max-width container), `panel` / `panel-strong` (card surfaces), `eyebrow` (label pill), `headline-gradient` (gradient text).

### Build Chunking

`vite.config.ts` splits vendor bundles: `hero-3d-vendor` (Three.js / R3F), `motion-vendor` (GSAP, Framer Motion, Lenis, SplitType), `icons-vendor` (Lucide).

### Key Libraries

- **@react-three/fiber + drei** — 3D hero background (`HeroBackground.tsx`)
- **@emailjs/browser** — contact form submission (`Contact.tsx`)
- **lucide-react** — icons throughout the site
- **split-type** — text splitting for GSAP character/word animations

### Data

Project records live in `src/data/projects.ts` (typed as `ProjectRecord[]`). Navigation items in `src/lib/navigation.ts`. Static assets (PDFs, images, videos) are in `public/`.

### Fonts

Three font families loaded externally (likely via Google Fonts in `index.html`): Instrument Sans (body), Fraunces (display headings), JetBrains Mono (code/mono accents).
