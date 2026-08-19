# GitBake

**Commit to something delicious.**

A premium developer-themed bakery landing page — a fictional creative reimagining of GitHub as a bakery brand for developers. Built as a frontend development internship assignment.

![GitBake](https://images.unsplash.com/photo-1558961363-fa8fdf8db845?w=1200&q=80)

## Features

- Single-page premium landing experience
- Developer ↔ bakery terminology woven throughout
- Fully responsive (mobile, tablet, desktop)
- Reusable React components with TypeScript
- Tailwind CSS with custom design tokens
- Subtle scroll reveal and entrance animations
- Terminal-inspired UI elements
- SEO metadata and semantic HTML
- Ready for Vercel deployment

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 3](https://tailwindcss.com/)

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Deploy to Vercel

1. Push this repository to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Vercel auto-detects Next.js — click **Deploy**

Or use the Vercel CLI:

```bash
npx vercel
```

## Project Structure

```
app/
  layout.tsx       # Root layout, fonts, metadata
  page.tsx         # Landing page composition
  globals.css      # Global styles & Tailwind

components/
  Navbar.tsx       # Sticky navigation
  Hero.tsx         # Hero section
  FeaturedProduct.tsx
  ProductMenu.tsx
  ProductCard.tsx
  WhyGitBake.tsx
  HowItWorks.tsx
  Testimonials.tsx
  FinalCTA.tsx
  Footer.tsx
  Button.tsx       # Reusable CTA button
  Logo.tsx         # GitBake brand mark
  Terminal.tsx     # Terminal UI component
  ScrollReveal.tsx # Scroll animation wrapper

lib/
  constants.ts     # Products, testimonials, shared data
```

## Disclaimer

GitBake is a **fictional creative concept** for an internship assignment. It is not affiliated with, endorsed by, or connected to GitHub, Inc.

© 2026 GitBake. A fictional creative concept.
