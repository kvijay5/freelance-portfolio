# Kruti Vijay — Portfolio

Personal software engineering portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, and Framer Motion.

**Live:** [freelance-portfolio-kvijay5.vercel.app](https://freelance-portfolio-kvijay5.vercel.app)

## Overview

- Responsive single-page architecture showcasing selected work, technical stack, engineering approach, services, and contact flow.
- Custom SVG hero illustration (`HeroIllustration`), subtle scroll-linked reveals (`MotionController`, `Reveal`), and dynamic Open Graph image generation (`opengraph-image.tsx`).
- Clean data separation in `src/data/` (`projects.ts`, `services.ts`, `site.ts`) with SEO routes (`robots.txt`, `sitemap.ts`).

## Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lucide React
- **Deployment:** Vercel

## Local Development

```bash
npm install
npm run dev      # Start dev server at http://localhost:3000
npm run lint     # ESLint
npm run build    # Production build
```
