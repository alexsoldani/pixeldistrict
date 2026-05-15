# Design System

## Visual Identity

The interface uses a clean corporate dashboard layout with a 32-bit pixel art surface treatment. It should feel structured, high contrast, and energetic without becoming playful in a way that distracts from church information.

The style uses sharp geometry, square corners, hard borders, flat fills, and small isometric pixel art accents. Do not use blur, glow, soft shadows, glass effects, bokeh, or gradients as the main visual language.

## Palette

| Token | Hex | Use |
| --- | --- | --- |
| `blue-950` | `#061426` | Page background |
| `blue-900` | `#0B1F3A` | Dashboard panels |
| `blue-800` | `#12345A` | Borders |
| `orange-neon` | `#FF8A00` | Primary accent |
| `green-neon` | `#00F5A0` | Status accent |
| `lime-pixel` | `#C6FF00` | Small details |
| `ink-light` | `#F4F7FB` | Main text |
| `ink-muted` | `#AFC4D8` | Secondary text |

Neon colors should be used as flat accents, not glowing effects. Deep blue should dominate the dashboard surface, while orange and green should guide attention to dates, active states, and key actions.

## Typography

Use `Press Start 2P` for small display accents, badges, or the main title when spacing allows. Use `Pixelify Sans` for readable pixel-inspired interface text.

When pixel fonts become hard to read on small screens, use a system fallback such as `Inter`, `Arial`, or `sans-serif`. Body text should prioritize readability over style.

## Tailwind Token Guidance

For Tailwind CSS v4, define design tokens in the global stylesheet with `@theme`. Keep token names semantic enough for reuse.

```css
@import "tailwindcss";

@theme {
  --color-dashboard-bg: #061426;
  --color-dashboard-panel: #0b1f3a;
  --color-dashboard-border: #12345a;
  --color-accent-orange: #ff8a00;
  --color-accent-green: #00f5a0;
  --color-accent-lime: #c6ff00;
  --color-ink-light: #f4f7fb;
  --color-ink-muted: #afc4d8;
  --font-display: "Press Start 2P", monospace;
  --font-ui: "Pixelify Sans", system-ui, sans-serif;
}
```

## Spacing And Layout

Use an 8px spacing rhythm for dashboard sections and component gaps. Use compact spacing inside event cards so multiple services can be scanned quickly.

Desktop layout should use a fixed-width sidebar and flexible content area. Mobile layout should collapse navigation into a top area and stack calendar content vertically.

## Pixel Art Rules

- Use hard 1px or 2px borders.
- Use stepped corner details and square highlights.
- Use small isometric church, calendar, or tile motifs sparingly.
- Keep decorative pixels away from important text.
- Align icons and accents to a visible grid.

## Icon Style

Icons should be simple, geometric, and filled or outlined with hard edges. Use icons only where they clarify meaning, such as date, time, location, and navigation.

Do not mix realistic, soft, or hand-drawn icon styles with the pixel dashboard identity.

## Responsive Behavior

On desktop, the calendar list can sit beside a church identity panel or within the main content column. On mobile, event cards should stack with date and time badges remaining prominent.

Touch targets should be at least 44px tall. Text must wrap naturally and never overlap badges, icons, or neighboring cards.
