# Distrito de Itatiaia | Planejamento Missionário 2026

## Vision

A dashboard for the IASD Itatiaia district (Duque de Caxias - ARJ), presenting the 2026 missionary planning with church metrics, member classifications, SWOT analysis, ARJ goals, SMART action plans, and financial snapshots.

## Design

Deep blue dashboard with neon orange accents, pixel fonts (Pixelify Sans + Press Start 2P), and a 32-bit pixel art visual system — sharp edges, flat colors, no blur or glow.

## Features

- District overview with hero image and key metrics
- Per-church cards (Itatiaia, Sarapuí, Copacabana DC, Dr. Laureano)
- Member classification breakdown with progress bars
- ARJ missionary goals with progress tracking
- SMART action plans with timing and targets
- Demographic profile and baptism tenure analysis
- SWOT quadrant analysis (FOFA Distrital)
- Financial fidelity snapshots with growth indicators
- Pastor login → admin dashboard for content management
- Newsletter signup backend (API + Supabase persistence)
- Fallback to localStorage when Supabase is unavailable

## Tech Stack

- **Next.js 16** with App Router
- **TypeScript** + **React**
- **Tailwind CSS v4** with design tokens
- **Supabase** (auth, Postgres, admin allowlist)
- **Vite** (test runner)

## Architecture

Clean Architecture layers: `domain/`, `application/`, `infrastructure/`, `presentation/`. Domain types are framework-free. Static data powers the dashboard; Supabase is optional for the admin panel.

## Locally

```bash
npm run dev -- --hostname 127.0.0.1 --port 3001
npm run lint
npm test
npm run build
```

- Public: `http://127.0.0.1:3001`
- Admin: `http://127.0.0.1:3001/admin`
- Login: `http://127.0.0.1:3001/login`

## Supabase

Optional. Without `.env.local`, the app falls back to localStorage. With Supabase, `/admin` is auth-protected and persists to Postgres. See `.env.example` and `docs/SUPABASE_SETUP.md`.

## Docs

- **[Project Handoff](docs/PROJECT_HANDOFF.md)** — current state and next steps
- **[Design System](docs/DESIGN_SYSTEM.md)** — colors, typography, pixel art rules
- **[Clean Architecture](docs/CLEAN_ARCHITECTURE.md)** — layer responsibilities
- **[Supabase Setup](docs/SUPABASE_SETUP.md)** — database, auth, deployment
- **[Vercel Deployment](docs/VERCEL_DEPLOYMENT.md)** — production deploy flow
