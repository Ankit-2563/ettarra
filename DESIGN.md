# Design System — Ettarra

## Visual World & Tone

Full-viewport espresso cinema (`#0D0A09`), warm roasted umber (`#16110E`), bone linen typography (`#F4EFE6`), and burnished copper accents (`#C86D4E`). Navigation is transparent and centered over full-bleed coffee footage, unfolding through pinned scroll-driven scenes before transitioning into large-format editorial product spreads.

## Color Tokens

| Role | Token | Value | Usage |
|---|---|---|---|
| Cinema ground | `--bg-cinema` | `#0D0A09` | Page ground, pinned film stages, footer |
| Elevated surface | `--bg-cinema-elevated` | `#16110E` | Roasting scene, modals, cart drawer |
| Interactive surface | `--bg-cinema-surface` | `#1D1714` | Hover states, secondary buttons |
| Primary ink | `--ink-light` | `#F4EFE6` | Display titles, headings, active controls |
| Secondary ink | `--ink-light-secondary` | `#C7BDB4` | Narrative copy, tasting notes |
| Muted ink | `--ink-light-muted` | `#8E837A` | Coordinates, elevation, footer meta |
| Accent | `--accent` | `#C86D4E` | Primary actions, active tabs, roast curve, focus rings |
| Hairline border | `--border-hairline` | `rgba(244, 239, 230, 0.14)` | Structural rules and dividers |

## Typography

- **Display (`--font-display`)**: `Playfair Display` (400, 500, 600) — primary display face for large centered film titles, wordmark, and editorial headings.
- **UI & Body (`--font-sans`)**: `Source Sans 3` / Source Sans Pro Regular (400, 500, 600) — secondary typeface for body copy, navigation, and shopping controls.
- **Telemetry & Pricing (`--font-mono`)**: `JetBrains Mono` (400, 500) with `tabular-nums` — prices, elevation, coordinates, and brew ratios.

## Motion & Accessibility

- **Library**: Anime.js v5 (`animate`, `onScroll`) driving scroll-linked pinned hero transitions, ritual parallax, roast-drum scale, and SVG roast-curve drawing.
- **Reduced Motion**: All scroll-scrubbed and stroke animations check `prefers-reduced-motion: reduce` and fall back to legible static states.
- **Overlays**: Native `<dialog>` with `showModal()`, `overscroll-behavior: contain`, `Esc` dismissal, and pointer-based light-dismiss fallback.
