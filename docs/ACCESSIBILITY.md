# Accessibility

## Accessibility Goal

The pixel art aesthetic must not reduce usability. The calendar should remain readable, navigable, and understandable for keyboard, screen reader, mobile, and low-vision users.

Use accessibility as a design constraint from the beginning. Do not add it only as a final cleanup step.

## Color Contrast

- Body text must meet at least WCAG AA contrast.
- Small pixel font text should exceed the minimum contrast whenever possible.
- Neon orange, neon green, and lime must be tested against deep blue backgrounds.
- Accent colors should not be the only way to communicate state.

## Keyboard Navigation

- All interactive elements must be reachable with the keyboard.
- Focus order should follow the visual layout.
- Focus styles must be visible, high contrast, and not dependent on glow.
- Navigation links should use semantic anchors when they navigate.

## Semantic HTML

Use one `h1` for `Agenda de Cultos`. Use section headings for calendar and church identity areas.

Render events as a list of articles or list items. Use semantic time elements with machine-readable `datetime` values where appropriate.

## ARIA Guidance

Use native HTML before adding ARIA. Add ARIA labels only when icon buttons or compact controls need extra context.

Examples:

- Sidebar navigation should use `nav` with an accessible label.
- Calendar list should use a heading connected to the list region.
- Icon-only controls need `aria-label`.

## Mobile Accessibility

Touch targets should be at least 44px by 44px. Text should wrap without overlapping badges or controls.

Avoid tiny all-caps text for essential details. Pixel fonts should be used carefully on small screens.

## Motion And Effects

Avoid motion that is not necessary. If small transitions are used, they should be quick and respect reduced-motion preferences.

Do not use blur, glow, or soft shadow effects as substitutes for focus, hierarchy, or state.

## Testing Checklist

- Navigate the page using only the keyboard.
- Check focus visibility on every interactive element.
- Test contrast for text, badges, and active states.
- Inspect semantic headings and landmarks.
- Verify mobile readability at narrow widths.
- Confirm screen reader labels for navigation and calendar regions.
