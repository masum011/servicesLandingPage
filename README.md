# MDev — Masum Reza | Software Development and IT Support

Portfolio and service website for **Masum Reza**, a software developer and technical support provider based in Chanchal, Malda. [masumdev.in](https://masumdev.in)

## Overview

Built to present end-to-end web engineering services—from UI/UX planning and React/Next.js frontend development to Node.js backend APIs, relational databases, technical SEO, and production VPS deployment.

## Key Features

- **Service-Focused Hero & Rolling Capabilities**: Highlights core offerings, direct WhatsApp/Email/CV actions, and an interactive TypeScript service definition preview.
- **Services & Solutions Grid**: Showcases 9 core full-stack services alongside project types (SaaS apps, business websites, admin dashboards, e-commerce, custom web apps) with interactive project inquiry prefill and `Array Code` toggle views.
- **8-Stage Development Process**: Interactive workflow covering Discovery, UI/UX Planning, Frontend, Backend & Database, Testing, SEO & Performance, VPS Deployment, and Maintenance.
- **Project Case Studies**: Filterable portfolio (`YenoPay`, `Jeevan Amruttam`, `Apna Tea`, `Offline-First DataGrid & Auth Suite`) with detailed modal case studies, feature breakdowns, and code-array views.
- **Interactive Resume & PDF Download**: Dual-view CV modal (`Structured CV` and printable `A4 CV Sheet`) plus reliable client-side PDF download.
- **Local services**: Doorstep IT support, remote assistance, development inquiries, coverage, and FAQs.
- **Technical SEO**: Prerendered homepage, sitemap, robots.txt, canonical URL, social cards, and build-time Schema.org JSON-LD. See [SEO_SETUP.md](SEO_SETUP.md) for deployment and Google setup.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), Lucide React
- **Build & Tooling**: Vite 8, esbuild 0.28, `@tailwindcss/vite`

## Project Structure

```text
├── index.html                  # Metadata and prerender template
├── scripts/prerender.tsx       # Static homepage and JSON-LD generation
├── package.json                # Project metadata, scripts & dependencies
├── public/
│   ├── assets/                 # Logo and downloadable CV PDF
│   ├── robots.txt              # Search crawler directives
│   └── sitemap.xml             # XML sitemap for https://masumdev.in/
└── src/
    ├── App.tsx                 # Homepage layout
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

- Node.js 22.12+ and npm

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
| `npm run build`   | Build assets and prerender the homepage into `dist/` |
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
