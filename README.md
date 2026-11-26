# MDev — Masum Reza | Full-Stack Web Development Services

Official portfolio and full-stack web development service landing page for **Masum Reza** ([masumdev.in](https://masumdev.in)).

## Overview

Built to present end-to-end web engineering services—from UI/UX planning and React/Next.js frontend development to Node.js backend APIs, relational databases, technical SEO, and production VPS deployment.

## Key Features

- **Service-Focused Hero & Rolling Capabilities**: Highlights core offerings, direct WhatsApp/Email/CV actions, and an interactive TypeScript service definition preview.
- **Services & Solutions Grid**: Showcases 9 core full-stack services alongside project types (SaaS apps, business websites, admin dashboards, e-commerce, custom web apps) with interactive project inquiry prefill and `Array Code` toggle views.
- **8-Stage Development Process**: Interactive workflow covering Discovery, UI/UX Planning, Frontend, Backend & Database, Testing, SEO & Performance, VPS Deployment, and Maintenance.
- **Project Case Studies**: Filterable portfolio (`YenoPay`, `Jeevan Amruttam`, `Apna Tea`, `Offline-First DataGrid & Auth Suite`) with detailed modal case studies, feature breakdowns, and code-array views.
- **Interactive Resume & PDF Download**: Dual-view CV modal (`Structured CV` and printable `A4 CV Sheet`) plus reliable client-side PDF download.
- **Content-Matched Skeleton Loading**: Reusable skeleton primitives and section-matched placeholders with `prefers-reduced-motion` support and zero layout shift.
- **Technical SEO**: Includes `public/robots.txt`, `public/sitemap.xml`, OpenGraph & Twitter cards, canonical URL handling, and `Schema.org` `ProfessionalService` JSON-LD metadata.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), Lucide React
- **Build & Tooling**: Vite 8, esbuild 0.28, `@tailwindcss/vite`

## Project Structure

```text
├── index.html                  # Document head, SEO meta tags, OpenGraph & JSON-LD
├── package.json                # Project metadata, scripts & dependencies
├── public/
│   ├── assets/                 # Logo and downloadable CV PDF
│   ├── robots.txt              # Search crawler directives
│   └── sitemap.xml             # XML sitemap for https://masumdev.in/
└── src/
    ├── App.tsx                 # Main layout & dynamic canonical URL sync
    ├── index.css               # Tailwind CSS import, theme tokens & shimmer keyframes
    ├── components/             # Page sections, navbar, modals & ResilientImage
    │   └── skeletons/          # Content-matched skeleton primitives & section skeletons
    ├── data/
    │   └── portfolioData.ts    # Services, projects, stack, process & experience data
    ├── hooks/
    │   └── useAsyncLoad.ts     # Asynchronous loading state hook
    └── utils/
        └── downloadCv.ts       # Blob-based PDF download helper
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation & Development

```bash
# Install dependencies
npm install

# Start local development server on port 3000
npm run dev
```

### Scripts

| Command           | Description                              |
| ----------------- | ---------------------------------------- |
| `npm run dev`     | Start Vite development server (`:3000`)  |
| `npm run build`   | Build production assets to `dist/`       |
| `npm run preview` | Preview the production build locally     |
| `npm run lint`    | Run TypeScript type checking (`tsc`)     |
| `npm run clean`   | Remove `dist/` build artifacts           |

## Deployment

Run `npm run build` and deploy the generated `dist/` directory to your VPS (Nginx), Netlify, Vercel, or static host connected to `masumdev.in`. Ensure DNS `A` / `CNAME` records in GoDaddy point to your hosting target and SSL (HTTPS) is enabled.

## Contact

- **Website**: [https://masumdev.in](https://masumdev.in)
- **Email**: [masumre1010@gmail.com](mailto:masumre1010@gmail.com)
- **GitHub**: [github.com/masum011](https://github.com/masum011)
- **LinkedIn**: [linkedin.com/in/masum-reza](https://www.linkedin.com/in/masum-reza)
