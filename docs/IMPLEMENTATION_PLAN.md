# Implementation Plan

## Overview

Build a greenfield Next.js App Router website with TypeScript, React, and Tailwind CSS. The first version is a static, responsive service calendar dashboard.

The implementation should follow clean architecture boundaries. Domain event types and application use cases should remain separate from React components and Tailwind styling.

## Step 1: Project Setup

Initialize a Next.js project with TypeScript, Tailwind CSS, and the App Router. Use the project name `agenda-de-cultos-dashboard`.

Set the rendered page language to Brazilian Portuguese. Keep documentation and developer-facing notes in English.

## Step 2: Design Tokens

Define Tailwind CSS v4 design tokens in the global stylesheet with `@theme`. Add colors, fonts, spacing helpers, and border rules that support the pixel dashboard identity.

Load `Press Start 2P` and `Pixelify Sans` if the implementation uses web fonts. Provide readable fallbacks for all text.

## Step 3: Layout Shell

Create the dashboard shell with sidebar, header, main content, and footer. Use deep blue backgrounds, sharp borders, and flat accent colors.

Make the desktop layout feel like a corporate dashboard. Make the mobile layout stack cleanly without hidden essential content.

## Step 4: Domain Model

Create TypeScript types for `ChurchServiceEvent`, `ServiceCategory`, and `ChurchServiceCalendar`. Add validation expectations for required strings, ISO dates, display dates, weekdays, times, and location.

Keep these types free from React and Next.js imports.

## Step 5: Static Data

Create static event data for the required dates. Sort events by `isoDate` in application logic before rendering.

Keep visible event titles, weekdays, dates, times, and locations in Brazilian Portuguese.

## Step 6: Components

Build `AppShell`, `Sidebar`, `Header`, `ChurchIdentityCard`, `CalendarList`, `EventCard`, `DateBadge`, `TimeBadge`, `NavigationItem`, and `Footer`.

Components should receive typed props and avoid owning data-source details. They should render semantic HTML and visible focus states.

## Step 7: Responsive Behavior

Test the dashboard at mobile, tablet, desktop, and wide desktop widths. Ensure text never overlaps and badges do not resize cards unexpectedly.

Use stable dimensions for badges, icon buttons, sidebar items, and event cards.

## Step 8: Accessibility Audit

Check contrast, keyboard navigation, semantic headings, landmarks, ARIA labels, and mobile touch targets. Ensure pixel styling does not compromise readability.

Use high-contrast hard outlines for focus states instead of glow effects.

## Step 9: Final Polish

Review Portuguese copy, event ordering, layout spacing, and documentation consistency. Remove unused code and keep the first release focused.

Confirm the final site reflects the church context, the dashboard layout, and the pixel art design rules.

## Step 10: Production Persistence

Configure Supabase for persistent agenda data, site content, and newsletter subscribers. Protect the admin route with Supabase authentication before deploying publicly.

Keep browser storage only as a local fallback for development and demos.
