# Sarveshwaran Krishnan — Portfolio

Personal portfolio website for **Sarveshwaran Krishnan**, a software and game developer from Coimbatore, India.

## Stack

- **Framework**: Next.js 16 (App Router, Turbopack, Cache Components & Partial Prefetching)
- **Language**: TypeScript & React 19
- **Styling**: Tailwind CSS v4 with custom dark / warm-paper light themes (`next-themes`)
- **Motion & UI**: Motion (`motion/react`), Radix UI (`@radix-ui/react-dialog`), Lucide icons

## Features

- Interactive particle-network hero canvas, live IST clock, and session-scoped preloader
- Filterable **Selected Work** showcase with custom animated SVG project covers and case-study modal navigation
- **About** section with animated counters, education, OWASP SREC leadership, and résumé download
- Keyboard-accessible **Toolkit** tabs covering Languages, Frontend, Backend & Data, AI & Visualisation, Cloud & Tools, and Game Development
- Automated daily GitHub pulse & repo stat refresh via GitHub Actions (`.github/workflows/daily-update.yml`) and static deployment to GitHub Pages (`.github/workflows/deploy-pages.yml`)
- Global `⌘K` / `Ctrl+K` command palette for navigating sections, opening projects, copying email, toggling theme, and jumping to profiles
- Inverted high-contrast **Contact** panel with validated `mailto:` composer and clipboard copy toast
- SEO metadata, Open Graph image, JSON-LD `Person` schema, `manifest.webmanifest`, `robots.txt`, and `sitemap.xml`

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification & Production Build

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

## Environment Variables

Set `NEXT_PUBLIC_SITE_URL` in production (for example `https://your-domain.com`) so canonical URLs, Open Graph metadata, `robots.txt`, and `sitemap.xml` resolve to your deployed origin. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` and `VERCEL_URL` are used automatically when `NEXT_PUBLIC_SITE_URL` is unset.
