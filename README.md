# Hackverse Software Solutions — Website

Engineering intelligent software for the modern world.

## Overview

Hackverse Software Solutions is a technology company focused on building AI-powered digital infrastructure. This repository contains the official company website — a multi-page Next.js application showcasing our products, technology, vision, and founder.

**Live product:** [stellaai.pro](https://stellaai.pro)

## Pages

| Route | Description |
|---|---|
| `/` | Homepage — Hero, philosophy preview, products, Stella AI highlight, tech strip, CTA |
| `/about` | Company info, philosophy (Software as a Solution), domains, corporate info |
| `/products` | Products overview — Stella AI, Automation Systems, AI Infrastructure |
| `/products/stella-ai` | Flagship product page — capabilities, how it works, outputs |
| `/technology` | Full technology stack, build process, engineering principles, emerging tech |
| `/vision` | Mission, 5-year roadmap, future initiatives, product ecosystem |
| `/founder` | Frank Kelechi Oge — bio, expertise, philosophy, contact links |
| `/contact` | Contact info, partnership services, CTA |

## Tech Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** Intersection Observer + CSS transitions
- **Icons:** [Lucide React](https://lucide.dev/)
- **Hosting:** [Vercel](https://vercel.com/) (recommended)

## Design System

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| Carbon | `#0B0B0B` | Primary text, dark backgrounds |
| Graphite | `#1A1A1A` | Hover states, secondary dark |
| Slate | `#2F2F2F` | Borders on dark surfaces |
| Paper | `#F6F6F3` | Light backgrounds |
| Ivory | `#FAF9F6` | Alternate light backgrounds |
| Soft Gray | `#EFEFEF` | Hover highlights |
| Border | `#E4E4E4` | Card borders, dividers |
| Titanium | `#9CA3AF` | Muted accent |

### Typography

- **Primary:** DM Sans
- **Monospace:** DM Mono
- **Heading Scale:** Hero (clamp 2.8rem–5.5rem), Display, Headline, Body (16px)

### Design Principles

- Monochrome Tech Minimalism — inspired by Linear, Vercel, Stripe
- No gradients, no neon, no emoji icons
- Subtle fade-up animations on scroll
- Generous whitespace, clear hierarchy
- Paper/black aesthetic — no AI look

## Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Homepage
│   ├── layout.tsx                  # Root layout (Navbar + Footer)
│   ├── globals.css                 # Global styles + design tokens
│   ├── not-found.tsx               # 404 page
│   ├── robots.ts                   # Robots configuration
│   ├── sitemap.ts                  # Sitemap generation
│   ├── about/
│   │   ├── page.tsx                # About page (server)
│   │   └── AboutContent.tsx        # About page (client)
│   ├── products/
│   │   ├── page.tsx                # Products overview (server)
│   │   ├── ProductsContent.tsx     # Products overview (client)
│   │   └── stella-ai/
│   │       ├── page.tsx            # Stella AI page (server)
│   │       └── StellaContent.tsx   # Stella AI page (client)
│   ├── technology/
│   │   ├── page.tsx                # Technology page (server)
│   │   └── TechnologyContent.tsx   # Technology page (client)
│   ├── vision/
│   │   ├── page.tsx                # Vision page (server)
│   │   └── VisionContent.tsx       # Vision page (client)
│   ├── founder/
│   │   ├── page.tsx                # Founder page (server)
│   │   └── FounderContent.tsx      # Founder page (client)
│   └── contact/
│       ├── page.tsx                # Contact page (server)
│       └── ContactContent.tsx      # Contact page (client)
├── components/
│   ├── Navbar.tsx                  # Navigation bar with active states
│   ├── Footer.tsx                  # Footer with links
│   ├── sections/                   # Legacy section components (reference)
│   └── ui/
│       └── AnimateOnScroll.tsx     # Shared animation utility
└── lib/
    ├── config.ts                   # Site configuration & data
    └── utils.ts                    # Utility functions
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
```

### Type Check

```bash
npm run type-check
```

## Deployment

Deploy to Vercel for optimal performance:

```bash
npx vercel
```

Or connect the GitHub repository to Vercel for automatic deployments.

## Architecture Decisions

- **Server/Client Split:** Each page has a server component (`page.tsx`) for metadata/SEO and a client component for interactive content with scroll animations.
- **Intersection Observer:** Custom scroll-triggered animations without heavyweight animation libraries.
- **Centralized Config:** All site data (products, tech stack, services, navigation) lives in `config.ts` for single-source updates.
- **No external CMS:** Content is version-controlled alongside code for simplicity and speed.

## Brand Information

- **Company:** Hackverse Software Solutions
- **Registration:** Corporate Affairs Commission (CAC), Nigeria
- **Founder:** Frank Kelechi Oge
- **Philosophy:** Software as a Solution
- **Email:** contact@hackversesoftwaresolutions.com
- **Founder Site:** [frankoge.com](https://frankoge.com)
- **Flagship Product:** [Stella AI](https://stellaai.pro)

## License

Proprietary. All rights reserved.

---

Hackverse Software Solutions — Engineering intelligent software for the future.
