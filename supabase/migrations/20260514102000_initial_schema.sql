create extension if not exists "pgcrypto";

create table if not exists public.app_admins (
  email text primary key,
  created_at timestamptz not null default now(),
  constraint app_admins_email_lowercase check (email = lower(email)),
  constraint app_admins_email_format check (position('@' in email) > 1)
);

create table if not exists public.site_content (
  id text primary key default 'default',
  title text not null,
  subtitle text not null,
  church_name text not null,
  focus_label text not null,
  focus_text text not null,
  location_label text not null,
  location_text text not null,
  tone_label text not null,
  tone_text text not null,
  newsletter_title text not null,
  newsletter_description text not null,
  updated_at timestamptz not null default now(),
  constraint site_content_singleton check (id = 'default')
);

create table if not exists public.agenda_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  iso_date date not null,
  display_date text not null,
  weekday text not null,
  time text not null,
  location text not null,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null unique,
  created_at timestamptz not null default now()
);

create index if not exists agenda_items_iso_date_idx
on public.agenda_items (iso_date);

create index if not exists newsletter_subscribers_created_at_idx
on public.newsletter_subscribers (created_at);

alter table public.app_admins enable row level security;
alter table public.site_content enable row level security;
alter table public.agenda_items enable row level security;
alter table public.newsletter_subscribers enable row level security;

create or replace function public.is_app_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.app_admins
    where email = lower(coalesce(auth.jwt() ->> 'email', ''))
  );
$$;

drop policy if exists "Public can read site content" on public.site_content;
create policy "Public can read site content"
on public.site_content for select
using (true);

drop policy if exists "Public can read agenda" on public.agenda_items;
create policy "Public can read agenda"
on public.agenda_items for select
using (true);

drop policy if exists "Public can subscribe" on public.newsletter_subscribers;
create policy "Public can subscribe"
on public.newsletter_subscribers for insert
with check (true);

drop policy if exists "Authenticated admins manage site content" on public.site_content;
create policy "Authenticated admins manage site content"
on public.site_content for all
to authenticated
using (public.is_app_admin())
with check (public.is_app_admin());

drop policy if exists "Authenticated admins manage agenda" on public.agenda_items;
create policy "Authenticated admins manage agenda"
on public.agenda_items for all
to authenticated
using (public.is_app_admin())
with check (public.is_app_admin());

drop policy if exists "Authenticated admins read subscribers" on public.newsletter_subscribers;
create policy "Authenticated admins read subscribers"
on public.newsletter_subscribers for select
to authenticated
using (public.is_app_admin());
