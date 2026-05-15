# Product Requirements

## Product Goals

The product is a service calendar dashboard for Igreja Adventista do Sétimo Dia de Itatiaia. It must make upcoming services easy to discover, read, and share.

The experience should feel official, calm, and well organized. The pixel art identity should add character while preserving the clarity expected from a church schedule.

## Target Users

- Church members who want the next service date and time.
- Visitors who need clear information before attending.
- Pastoral staff who need a polished public schedule.
- Developers who need stable requirements before implementation.

## User Stories

- As a church member, I want to see the next services quickly so I can plan my week.
- As a visitor, I want to identify the church and pastor clearly so I know I am viewing the right schedule.
- As a mobile user, I want the calendar to remain readable without zooming.
- As a keyboard user, I want to navigate links and controls with visible focus.
- As a maintainer, I want event data separated from presentation code so updates are simple.

## Functional Requirements

- Show the site title `Agenda de Cultos`.
- Show the subtitle `Pr. Alexandre Soldani`.
- Show the church name `Igreja Adventista do Sétimo Dia de Itatiaia`.
- Display a responsive list of upcoming services.
- Show each event date, weekday, time, title, location, and optional note.
- Provide an admin page for adding, editing, and removing local agenda entries.
- Provide a pastoral newsletter signup on the public site.
- Show saved newsletter subscribers in the admin page.
- Use Brazilian Portuguese for all visible interface text.
- Provide navigation labels for the dashboard structure.
- Support static event data during the first version.

## Non-Functional Requirements

- Use TypeScript, React, Next.js, and Tailwind CSS.
- Use a clean architecture structure with domain, application, infrastructure, and presentation layers.
- Keep layout responsive from small mobile screens to wide desktop dashboards.
- Preserve strong color contrast and readable type sizes.
- Avoid blur, glow, soft shadows, and decorative effects that reduce clarity.
- Keep documentation paragraphs concise and tables compact.

## Content Requirements

Visible content must use Brazilian Portuguese. Documentation, developer notes, and implementation guidance must use English.

Dates should use short Brazilian Portuguese month labels, such as `20 Mai` and `02 Ago`. Weekdays should use full Portuguese names, such as `quarta-feira` and `sábado`.

## Success Criteria

- Users can identify the church, title, pastor, and next services within a few seconds.
- The design reads as a corporate dashboard with a 32-bit pixel art personality.
- Calendar cards remain readable on mobile and desktop.
- Event data can be updated without rewriting UI components.
- Accessibility checks do not reveal major contrast, focus, or semantic HTML issues.

## Acceptance Criteria

- The homepage contains the title, subtitle, church name, and event list.
- All visible UI strings are Brazilian Portuguese.
- The calendar includes the required sample dates.
- The layout includes dashboard regions for sidebar, header, content, and footer.
- Focus states are visible and keyboard navigation is predictable.
- Clean architecture folders and responsibilities are documented before implementation.
