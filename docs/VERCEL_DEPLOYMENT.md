# Vercel Deployment

## Purpose

Vercel should host the Next.js app. Supabase should store agenda data, editable site text, admin authentication, and newsletter subscribers.

This combination keeps the site fast while giving the church a real admin workflow.

## Before Deploying

- Create the Supabase project.
- Run `supabase/schema.sql`.
- Run `supabase/seed.sql`.
- Create the admin user in Supabase Auth.
- Set `ADMIN_EMAILS` to the allowed admin email address.
- Insert the same lowercase admin email into `public.app_admins`.
- Run `npm run check:env` locally after filling `.env.local`.
- Confirm `npm run lint`, `npm test`, and `npm run build` pass locally.

## Vercel Environment Variables

Add these variables to Production and Preview environments:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
ADMIN_EMAILS=admin@example.com
```

The Supabase values are safe to expose as public anon credentials because table access is controlled by Row Level Security policies. Do not add service-role keys to the frontend app.

`ADMIN_EMAILS` is required for production admin access. Use the same lowercase address that exists in Supabase Auth and `public.app_admins`; otherwise login will be rejected even if the password is correct.

## Deploy Flow

1. Push the repository to GitHub.
2. Import the repository in Vercel.
3. Let Vercel auto-detect Next.js.
4. Add the environment variables.
5. Deploy.
6. Open `/admin` and sign in with the Supabase admin user.
7. Edit a test agenda entry and confirm the public page updates.

## Post-Deploy Checks

- Public page loads without console errors.
- `/admin` redirects to `/login` when signed out.
- Admin login works.
- Login with a non-allowlisted Supabase user is rejected.
- Agenda edits persist after browser refresh.
- Newsletter signup writes to Supabase.
- Mobile layout remains readable.
