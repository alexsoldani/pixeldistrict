# Codex Tasks

## Task 1: Initialize The App

- Create a Next.js project named `agenda-de-cultos-dashboard`.
- Enable TypeScript, Tailwind CSS, and the App Router.
- Set up `src/` as the application source directory if prompted.
- Confirm the starter app runs locally.

## Task 2: Add Design Tokens

- Define Tailwind CSS v4 tokens in the global stylesheet with `@theme`.
- Add deep blue, neon orange, neon green, lime, and text colors.
- Add font tokens for `Press Start 2P`, `Pixelify Sans`, and readable fallbacks.
- Add global body styles for the dashboard background and text color.

## Task 3: Create Architecture Folders

- Create `src/domain`.
- Create `src/application`.
- Create `src/infrastructure`.
- Create `src/presentation`.
- Keep `src/app` focused on App Router entry points.

## Task 4: Add Domain Types

- Create service event types in the domain layer.
- Add `ServiceCategory`, `ChurchServiceEvent`, and `ChurchServiceCalendar`.
- Keep the file independent from React, Next.js, and Tailwind CSS.

## Task 5: Add Static Data

- Create static church service event data in the infrastructure layer.
- Include the required dates: `20 Mai`, `07 Jun`, `13 Jun`, `17 Jun`, `05 Jul`, `11 Jul`, `15 Jul`, `02 Ago`, `08 Ago`, `19 Ago`.
- Use Brazilian Portuguese event titles, weekdays, dates, times, and locations.

## Task 6: Add Application Use Case

- Create a `listUpcomingServices` use case.
- Sort events by `isoDate`.
- Return typed event data for presentation components.

## Task 7: Build Layout Components

- Create `AppShell`, `Sidebar`, `Header`, and `Footer`.
- Render dashboard regions with semantic landmarks.
- Add responsive behavior for mobile and desktop.

## Task 8: Build Calendar Components

- Create `ChurchIdentityCard`, `CalendarList`, `EventCard`, `DateBadge`, and `TimeBadge`.
- Render event data from typed props.
- Keep cards compact, readable, and keyboard-safe.

## Task 9: Compose The Page

- Use the App Router page to compose the shell, identity card, and calendar list.
- Render `Agenda de Cultos`, `Pr. Alexandre Soldani`, and `Igreja Adventista do Sétimo Dia de Itatiaia`.
- Ensure all visible UI text is Brazilian Portuguese.

## Task 10: Add Tests

- Test that events are sorted by date.
- Test that required Portuguese labels render.
- Test that each required sample date appears.
- Test the empty calendar state if the component supports empty data.

## Task 11: Run Accessibility Review

- Check heading order and landmark structure.
- Verify keyboard navigation and visible focus.
- Check color contrast for text, badges, and active states.
- Confirm touch targets are large enough on mobile.

## Task 12: Verify Responsive Layout

- Review mobile, tablet, desktop, and wide desktop widths.
- Confirm no text overlaps.
- Confirm badge dimensions remain stable.
- Confirm the dashboard reads clearly without blur, glow, or soft shadows.

## Task 13: Final Documentation Review

- Verify every documentation file is linked from `README.md`.
- Confirm documentation is English.
- Confirm all visible site strings are Brazilian Portuguese.
- Confirm tables contain only short phrases, keywords, numbers, or compact values.

## Task 14: Add Admin And Newsletter

- Create `/admin` for local agenda and content editing.
- Add a pastoral newsletter signup to the public page.
- Persist prototype edits in browser storage.
- Verify the public site reflects saved agenda and text changes.

## Task 15: Add Production Persistence

- Configure Supabase environment variables.
- Run the database schema and seed SQL.
- Protect `/admin` with Supabase authentication.
- Store agenda, site text, and newsletter subscribers in Postgres.

## Task 16: Deploy To Vercel

- Push the repository to GitHub.
- Import the project in Vercel.
- Add Supabase environment variables.
- Deploy and verify public page, admin login, agenda persistence, and newsletter signup.
