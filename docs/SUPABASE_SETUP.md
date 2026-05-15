# Supabase Setup

## Purpose

Supabase turns the local prototype into a production-ready admin system. It stores agenda items, editable site text, and pastoral newsletter subscribers in Postgres.

The app still works without Supabase by using browser storage. Production should use Supabase plus admin authentication.

## Environment Variables

Create `.env.local` from `.env.example`.

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
ADMIN_EMAILS=admin@example.com
```

Run the local shape check any time you change environment variables:

```bash
npm run check:env
```

This command loads `.env.local` through Next's environment loader and checks only presence, obvious placeholders, and URL shape. It does not contact Supabase and does not require real credentials to confirm that local fallback mode is expected.

`ADMIN_EMAILS` is a comma-separated allowlist. When Supabase is configured, admin access requires a matching email in this variable.

The database also has an `app_admins` table. Keep the same admin emails in both `ADMIN_EMAILS` and `app_admins` so the app routes and Supabase Row Level Security agree.

Generate the `app_admins` SQL from the same `ADMIN_EMAILS` value to avoid drift:

```bash
ADMIN_EMAILS=admin@example.com npm run supabase:admin-sql
```

Or, after `.env.local` has `ADMIN_EMAILS`, run:

```bash
npm run supabase:admin-sql
```

## Database Setup

The project is prepared for Supabase CLI migrations. The linked project ref is `iucjlyvduoivbsbuumlo`.

1. Create the Supabase project.
2. Run `npm run supabase:link` in a terminal authenticated with Supabase.
3. Run `npm run supabase:push:dry` to preview the remote database changes.
4. Run `npm run supabase:push` to apply migrations and seed data.
5. Create an auth user for the admin email in Supabase Auth.
6. Add that email to `ADMIN_EMAILS`.
7. Generate the `app_admins` insert SQL with `npm run supabase:admin-sql`.
8. Run the generated SQL in the Supabase SQL editor.
9. Run `npm run check:env`.
10. Start the app and open `/admin`; the environment status panel should say whether the app is in local fallback or Supabase mode.

If the CLI says `Access token not provided`, run `supabase login` in that terminal or set `SUPABASE_ACCESS_TOKEN`.

The migration source is `supabase/migrations/20260514102000_initial_schema.sql`. The seed source is `supabase/seed.sql`.

Use lowercase emails in the admin table:

```sql
insert into public.app_admins (email)
values ('admin@example.com')
on conflict (email) do nothing;
```

The script generates this same idempotent pattern and refuses malformed email values. It does not connect to Supabase.

If the CLI flow is unavailable, the SQL editor fallback still works: run `supabase/schema.sql`, then `supabase/seed.sql`, then the generated `app_admins` SQL.

## Tables

- `app_admins`: production database allowlist for admin users.
- `site_content`: one editable row for public site text.
- `agenda_items`: service calendar entries.
- `newsletter_subscribers`: pastoral newsletter signups.

## Admin Authentication

When Supabase variables are present, `/admin` is protected by middleware. Unauthenticated users are redirected to `/login`.

The app verifies the current Supabase user and checks `ADMIN_EMAILS` during login, status checks, and production saves. If the Supabase Auth user is valid but the email is not listed in `ADMIN_EMAILS`, the app signs the user out and refuses admin access.

Supabase Row Level Security also checks `app_admins`. This prevents a non-admin authenticated user from modifying data through Supabase APIs directly.

## Newsletter

The public newsletter form writes to `newsletter_subscribers`. Duplicate emails are rejected by the database unique constraint and shown as an existing signup in the UI.
