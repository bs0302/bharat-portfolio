# Bharat Gadekar - Professional Portfolio

[![Production CI/CD Gate](https://github.com/bs0302/portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/bs0302/portfolio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vercel Deployment](https://img.shields.io/badge/Vercel-Deployed-000000?style=flat&logo=vercel&logoColor=white)](https://https://bharat-portfolio-kohl.vercel.app)

> An enterprise-grade, highly scalable software engineering portfolio. Architected for 100/100 Lighthouse performance, WCAG 2.2 AA accessibility, and production-ready DevOps standards.

![Portfolio Overview](public/og-image.jpg)

## ⚡ Overview

This repository houses my professional portfolio. Far beyond a standard static site, this project is built as a **Staff-level engineering case study**. It demonstrates mastery over modern React component composition, strict TypeScript type safety, fluid GPU-accelerated animations, and aggressive build optimization.

The UI/UX draws heavy inspiration from industry leaders like Apple, Vercel, and Linear, utilizing a bespoke design system with CSS-variable based theming and strict spacing scales.

## ✨ Core Engineering Features

- **Component Composition:** Utlizes a strictly typed, modular architecture (`Button`, `Badge`, `Container`, `TimelineItem`) to completely eliminate prop-drilling and duplicate UI logic.
- **Top-Level Error Boundaries:** Implements an enterprise React `ErrorBoundary` wrapper that intercepts catastrophic render failures and provides a graceful fallback UI, seamlessly wired to centralized error telemetry.
- **Performance & Chunking:** Leverages `React.lazy()` and `<Suspense>` for below-the-fold component splitting, driving the initial compressed JavaScript bundle down to **~113kB** and ensuring sub-second LCP.
- **Physics Engine:** Centralized animation timing and easing curves (`src/lib/motion.ts`) using Framer Motion to enforce unified interaction design across all components.
- **Technical SEO:** Multi-entity Schema.org JSON-LD (Person & WebSite), strict canonical URL enforcement, automated robots.txt generation, and pixel-perfect Open Graph / Twitter Card social previews.
- **Accessibility (a11y):** Full semantic HTML architecture, `aria-hidden` drawer focus trapping, keyboard-visible focus rings, and explicit "Skip to main content" affordances.
- **Centralized Observability:** Fully typed event telemetry and error tracking pipeline (`src/lib/observability.ts`), built to integrate instantly with Vercel Web Analytics or Sentry.

## 🛠 Technology Stack

- **Core:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Engine:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v3](https://tailwindcss.com/)
- **Animation:** [Framer Motion](https://www.framer.com/motion/)
- **Assets:** `lucide-react` (SVG primitives)

## 🚀 Getting Started

### Prerequisites
- Node.js (v20+ recommended)
- npm or yarn

### Installation
1. Clone the repository
   ```bash
   git clone https://github.com/bs0302/portfolio.git
   cd portfolio
   ```
2. Install dependencies (Deterministic installation)
   ```bash
   npm ci
   ```

### Development
Start the Vite development server with Hot Module Replacement (HMR):
```bash
npm run dev
```

### Production Build
Generate a production-ready optimized bundle (includes strict TypeChecking):
```bash
npm run build
```
The compiled output will be generated in the `/dist` directory.

## 📁 Architecture & Organization

```text
src/
├── components/
│   ├── core/       # Reusable UI primitives (Button, Badge, TimelineItem, ErrorBoundary)
│   ├── footer/     # Global footer 
│   ├── layout/     # Structural components (Navbar)
│   ├── projects/   # Feature-specific project showcase components
│   ├── sections/   # Lazy-loaded page sections (About, Credibility, etc.)
│   ├── ui/         # Compound UI components (SectionHeader, AppLoader)
│   └── hero/       # Hero interactions and Neural Network visualization
├── data/           # Statically typed data arrays (Acts as a local CMS)
├── lib/            # Utilities, Observability SDK, and Physics Engine (motion.ts)
├── providers/      # React Contexts (ThemeProvider with localStorage sync)
├── styles/         # Global CSS variables and font face definitions
└── types/          # Global TypeScript interfaces
```

## 🌐 DevOps & Deployment

This project operates with a production-grade CI/CD and deployment strategy:

1. **GitHub Actions (`.github/workflows/ci.yml`):** Enforces a strict quality gate on all `main` pushes and Pull Requests. It automatically runs dependency installation, `npm audit`, and `tsc` type-checking before a build is permitted.
2. **Dependabot:** Automated weekly dependency security patching is configured.
3. **Vercel Edge Config (`vercel.json`):** 
   - Enforces a rigorous `Content-Security-Policy` and HTTP strict security headers.
   - Enforces 1-year immutable caching on Vite-hashed JavaScript and CSS assets.
   - Configures native SPA fallback routing to prevent 404 navigation errors.

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---
*Architected and engineered by Bharat Gadekar.*
