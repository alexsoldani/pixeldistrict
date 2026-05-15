# Components

## Component Principles

Components should be small, focused, and easy to test. Visible strings must be Brazilian Portuguese, while prop names and developer-facing documentation can remain English.

Use semantic HTML first. Add ARIA only when native semantics do not communicate the component purpose.

## AppShell

Purpose: Defines the dashboard frame with sidebar, header, main content, and footer.

Props: `navigationItems`, `children`, `footer`.

State: None for the first version unless mobile navigation needs an open state.

Behavior: On desktop, render sidebar and content side by side. On mobile, stack navigation above content.

Visible text: None directly, unless it renders child regions.

## Sidebar

Purpose: Displays main navigation for the dashboard.

Props: `items`, `activeItemId`.

State: Optional collapsed state for mobile.

Behavior: Shows navigation items with active styling. Keyboard focus must be visible.

Visible text: `Agenda`, `Cultos`, `Igreja`, `Horários`.

## Header

Purpose: Introduces the current page and pastor subtitle.

Props: `title`, `subtitle`.

State: None.

Behavior: Renders the main heading and supporting subtitle.

Visible text: `Agenda de Cultos`, `Pr. Alexandre Soldani`.

## ChurchIdentityCard

Purpose: Shows the church identity and a concise context message.

Props: `churchName`, `title`, `subtitle`, `description`.

State: None.

Behavior: Provides a stable identity panel near the top of the dashboard.

Visible text: `Igreja Adventista do Sétimo Dia de Itatiaia`, `Agenda de Cultos`, `Pr. Alexandre Soldani`.

## CalendarList

Purpose: Displays upcoming service events in chronological order.

Props: `events`, `emptyMessage`.

State: None.

Behavior: Renders an accessible list of `EventCard` components. Shows an empty state when no events are available.

Visible text: `Próximos Cultos`, `Nenhum culto agendado no momento.`

## EventCard

Purpose: Presents one church service event.

Props: `event`.

State: None.

Behavior: Shows date, weekday, time, title, location, and optional note. Keep the card compact and scannable.

Visible text examples: `Culto de Oração`, `Escola Sabatina`, `Culto Divino`, `Igreja Adventista do Sétimo Dia de Itatiaia`.

## DateBadge

Purpose: Highlights the short date for an event.

Props: `day`, `month`.

State: None.

Behavior: Uses high-contrast pixel styling and remains visually stable across card sizes.

Visible text examples: `20`, `Mai`, `02`, `Ago`.

## TimeBadge

Purpose: Highlights the service time.

Props: `time`, `label`.

State: None.

Behavior: Renders time in 24-hour Brazilian format. It should not wrap awkwardly.

Visible text examples: `19h30`, `09h00`, `10h30`.

## NavigationItem

Purpose: Renders a single navigation link or button.

Props: `label`, `href`, `icon`, `isActive`.

State: None.

Behavior: Uses semantic links for navigation. Active and focus states must be distinct.

Visible text examples: `Agenda`, `Cultos`, `Igreja`, `Horários`.

## Footer

Purpose: Closes the page with church context and maintenance text.

Props: `churchName`, `year`.

State: None.

Behavior: Stays visually quiet and does not compete with the calendar.

Visible text: `Igreja Adventista do Sétimo Dia de Itatiaia`, `Agenda de Cultos`.

## NewsletterSignup

Purpose: Allows visitors to subscribe to pastoral updates.

Props: `title`, `description`.

State: Name, email, and submission status.

Behavior: Saves subscribers locally for the prototype and confirms duplicate emails.

Visible text: `Newsletter pastoral`, `Palavra pastoral`, `Receber`.

## AdminDashboard

Purpose: Provides a local editing surface for agenda items, site details, and newsletter subscribers.

Props: None.

State: Editable site content, event list, event draft, and save message.

Behavior: Persists changes in browser storage and restores default data when requested.

Visible text: `Admin da Agenda`, `Adicionar culto`, `Cultos cadastrados`, `Newsletter pastoral`.
