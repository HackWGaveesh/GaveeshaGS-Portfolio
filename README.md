# Gaveesha G S — Portfolio

Personal portfolio of Gaveesha G S, Data Science & AI Engineer.

**Live site:** https://gaveeshags-portfolio.netlify.app/

## Stack

- **React 18 + TypeScript**, built with **Vite 5**
- **Tailwind CSS 3** with CSS-variable theming (dark/light mode, dark by default)
- **GSAP + ScrollTrigger** and **Framer Motion** for animation
- **Three.js** (@react-three/fiber) for the 3D hero background
- **Lenis** smooth scrolling
- **EmailJS** contact form
- Deployed on **Netlify**

## Highlights

- Fully responsive, keyboard accessible, respects `prefers-reduced-motion`
- Lazy-loaded sections and vendor chunk splitting for fast first paint
- SEO-complete: Open Graph, Twitter cards, JSON-LD structured data, sitemap
- Theme preference persisted in localStorage

## Development

```bash
npm install
npm run dev       # start dev server
npm run build     # type-check + production build
npm run lint      # ESLint
npm run preview   # preview the production build
```

## Structure

```
src/components   # section components (Hero, About, Experience, Projects, ...)
src/data         # project records
src/hooks        # smooth scrolling, reveal animations
src/lib          # GSAP / Framer Motion / navigation utilities
public           # static assets (resume, certificates, project demos)
```
