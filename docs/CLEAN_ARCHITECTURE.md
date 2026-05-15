# Clean Architecture

## Overview

The website should separate business meaning from framework details. Event data, formatting rules, and UI rendering should live in different layers with clear responsibilities.

Dependencies should point inward. Presentation can depend on application and domain contracts, but domain code should not know about React, Next.js, Tailwind CSS, or browser APIs.

## Recommended Folder Structure

```text
src/
  app/
  domain/
  application/
  infrastructure/
  presentation/
```

## Domain Layer

`src/domain` owns the core calendar concepts. It should define event entities, value objects, and validation rules that do not depend on the UI framework.

Examples include `ChurchServiceEvent`, `EventDate`, `EventTime`, and allowed event categories.

## Application Layer

`src/application` owns use cases and orchestration. It should expose functions such as `listUpcomingServices` and apply sorting or filtering rules.

This layer should depend on domain types and interfaces. It should not render components or import Tailwind classes.

## Infrastructure Layer

`src/infrastructure` owns data sources. For the first version, it can provide static event data through a repository implementation.

Later, this layer can be replaced by a CMS, JSON file, API route, or database without changing presentation components.

## Presentation Layer

`src/presentation` owns React components, UI composition, and accessibility attributes. It consumes application use cases and renders Portuguese interface text.

Presentation components should receive already-shaped data where possible. They should avoid embedding data-fetching details or domain validation logic.

## Next.js App Layer

`src/app` owns App Router entry points, layout metadata, global CSS imports, and page composition. It should be thin and delegate most UI to presentation components.

Set the document language to Brazilian Portuguese when implementing the page, because the rendered website content is Portuguese.
