# Project Handoff

This document is the primary continuation guide for the Distrito de Itatiaia — Planejamento Missionário 2026 dashboard. Use it to resume the project without losing context.

## Project Goal

A visual dashboard for the IASD Itatiaia district, displaying missionary planning data for 2026: church metrics, member classifications, SWOT analysis, ARJ goals, SMART actions, demographics, and financial snapshots.

The visual direction combines a clean corporate dashboard layout with a deep blue background system and 32-bit pixel art accents. Neon orange, neon green, and lime details remain sharp, flat, geometric, and high contrast.

## Current Implementation State

- Next.js App Router, TypeScript, React, and Tailwind CSS v4 are in use.
- Mission dashboard is implemented with full static dataset (4 churches, metrics, SWOT, ARJ, SMART, demographics, finances).
- `/admin` is implemented with CRUD for events, site content editing, and newsletter subscriber list.
- `/login` is implemented with Supabase auth integration and admin email allowlist.
- Local fallback with `localStorage` is implemented.
- Supabase integration code, schema, seed data, auth routes, and admin middleware are implemented.
- Vercel deployment documentation is prepared.
- Old calendar components have been removed (superseded by the mission dashboard).

## Important Local URLs

- Public site: `http://127.0.0.1:3001`
- Admin page: `http://127.0.0.1:3001/admin`
- Login page: `http://127.0.0.1:3001/login`

## Commands

- Start local dev: `npm run dev -- --hostname 127.0.0.1 --port 3001`
- Run lint: `npm run lint`
- Run tests: `npm test`
- Run build: `npm run build`

## Current Verification

- Lint passes.
- Tests pass.
- Production build passes.

## Known Environment Notes

- Port `3000` may be occupied by another local app.
- Use port `3001` for this project.
- Supabase is not connected until `.env.local` is created.
- Without Supabase variables, the app uses browser storage.
- With Supabase variables, `/admin` is protected and saves to Postgres.

## Decisions Already Made

- Use Supabase for production persistence and admin authentication.
- Use Vercel for deployment.
- Keep browser storage as the local fallback only.
- Keep all visible site text in Brazilian Portuguese.
- Keep project documentation in English.

## Supabase Setup Status

The local codebase is ready for Supabase, but the external project still needs to be connected.

Existing files:
- `.env.example`
- `supabase/config.toml`
- `supabase/migrations/20260514102000_initial_schema.sql`
- `supabase/schema.sql`
- `supabase/seed.sql`

Remaining work:
1. Link Supabase CLI: `npm run supabase:link`
2. Preview migration: `npm run supabase:push:dry`
3. Apply: `npm run supabase:push`
4. Create admin auth user
5. Set `ADMIN_EMAILS`
6. Insert lowercase admin email into `app_admins`
7. Create `.env.local`

## Known Risks

- Admin middleware requires Supabase env vars to protect `/admin` — without them, the app stores data locally.
- `ADMIN_EMAILS` must not be empty in Supabase mode.
- Port `3000` may conflict.
- Old docs in this folder may reference the superseded "Agenda de Cultos" product.

## Resume Prompt

`Vamos continuar o projeto Distrito de Itatiaia a partir de docs/PROJECT_HANDOFF.md. Primeiro confira o estado atual, depois conecte Supabase, valide o admin e prepare o deploy.`
