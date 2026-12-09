# Design System (`docs/design-system.md`)

## Palette Discipline (~97% Neutral / ~3% Violet)
Zerovant Labs uses a light-first institutional editorial layout with first-class dark mode parity.

### Light Theme (Default on First Visit)
- **Canvas (`--bg-canvas`):** `#F7F7F5`
- **Elevated Surface (`--bg-surface`):** `#FFFFFF`
- **Muted Surface (`--bg-muted`):** `#EBEBEB`
- **Primary Ink (`--text-primary`):** `#171717`
- **Secondary Ink (`--text-secondary`):** `#555555`
- **Muted Ink (`--text-muted`):** `#666666`
- **Hairline Border (`--border`):** `#D6D6D6`
- **Accent (`--accent`):** `#7045D1` (WCAG AA contrast >= 4.5:1 on white & stone canvas)
- **Brand Violet (`--brand-violet`):** `#9966FF`
- **Accent Surface (`--accent-surface`):** `#F0EBFA`
- **Inverse Surface (`--bg-inverse`):** `#171717`

### Dark Theme
- **Canvas (`--bg-canvas`):** `#111111`
- **Elevated Surface (`--bg-surface`):** `#181818`
- **Muted Surface (`--bg-muted`):** `#202020`
- **Primary Ink (`--text-primary`):** `#F7F7F5`
- **Secondary Ink (`--text-secondary`):** `#BDBDBD`
- **Muted Ink (`--text-muted`):** `#A3A3A3`
- **Hairline Border (`--border`):** `#393939`
- **Accent (`--accent`):** `#B89AFF`
- **Brand Violet (`--brand-violet`):** `#9966FF`
- **Accent Surface (`--accent-surface`):** `#251D35`
- **Inverse Surface (`--bg-inverse`):** `#F7F7F5`

## Typography
- **Display (`Instrument Serif`):** Headlines (`h1`, editorial lead quotes, footer monument). Tight tracking (`-0.02em`), high line-height restraint (`0.96–1.05`), italic emphasis for key concepts.
- **UI & Prose (`Inter`):** Navigation, case-study copy, body paragraphs (`16px–18px`, line-height `1.65`).
- **Technical (`IBM Plex Mono`):** Status labels, cryptographic metrics, dates, contract names, `11px–13px` uppercase tracking (`0.12em–0.2em`).

## Layout & Spacing Rules
- Fluid container `max-w-[1360px]` with responsive horizontal padding (`px-5 sm:px-8 lg:px-12`).
- Zero-overlap editorial grids split by `1px solid var(--border)` rules.
- Responsive test widths: `320`, `375`, `390`, `768`, `1024`, `1440`, `1920`.
