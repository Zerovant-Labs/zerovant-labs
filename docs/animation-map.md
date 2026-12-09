# Animation Architecture (`docs/animation-map.md`)

All motion uses Motion for React (`motion/react`) and hardware-composited CSS animations (`transform`, `opacity`). Lenis and GSAP scroll-pinning/scroll-hijacking are excluded.

| Component / Route | Pattern & Origin | Behavior & Timing | Reduced Motion Behavior |
|---|---|---|---|
| **ForgeSplash** (`/`) | Adapted from `forge-hardware-hero` splash dials (`firstStrike` + strike flashes + header flight) | Plays once per browser session (~1.1s total) with manual Skip control. Never hides SSR H1 from DOM/LCP. | Skips immediately; content stays visible. |
| **RollingLine** (`/`) | Adapted from `forge-hardware-hero` (`EASE_OUT = [0.22, 1, 0.36, 1]`, `108%` mask slide + character hover roll) | Masked vertical reveal on mount (`0.2s + index * 0.12s`, `0.8s`); letter-by-letter vertical roll on pointer hover. | Instant static render, hover roll disabled. |
| **AuroraBackground** (`/`, headers) | Adapted from `@manuarora700/components/aurora-background` | Soft stone + subtle violet animated CSS gradient ribbon behind hero/top bands (`aurora-drift` 36s linear infinite). | Static ambient wash; keyframe paused. |
| **ContourField** (`/`) | Original monochrome parametric SVG topology | `motion/react` `pathLength` reveal (`1.2s`) + passive `useScroll` subtle vertical depth offset (`y`). | Full path visible statically; zero scroll transform. |
| **Top Dropdown + MultiLevelCollapsibleMenu** (`SiteHeader`) | Adapted from `multi-level-collapsible-menu` inside top-down header drawer | Slides smoothly from top nav (`height`/`opacity` spring/ease-out, `260ms`); nested Radix/accessible collapsible nodes rotate chevrons & highlight active paths. Focus-trapped with Escape dismissal & trigger focus restore. | Instant open/close without translation. |
| **ChangelogTimeline** (`/company`, `/build/zekcap`, `/build/tokenscope`) | Enlarged architectural scale of `changelog-timeline` | Continuous left vertical rail with smooth GPU `translateY`/`scaleY` active highlight (`data-rail-highlight`), idle node breathe, ripple burst on activation, hover preview + click-to-pin (`Pin`), arrow/Escape keyboard controls. | Transitions & pulses disabled; content opens immediately. |
| **Meteors** (`/`, `/build` spotlight cards) | Adapted from `meteors.tsx` with SSR deterministic trajectories | Deterministic diagonal slate/violet hairline trails on dark/spotlight cards (`meteor` CSS animation). | Hidden / paused under reduced motion. |
| **ZekCap & TokenScope Interactive Diagrams** | Case study interactive flows | Step-by-step clickable architecture & SBF pipeline selectors with `motion/react` `layoutId` node focus and edge signal highlights. | Instant state swap without bounce. |
| **ReadingProgressBar** (`/research/[slug]`) | `motion/react` `useScroll` + `useSpring` | 2px hairline violet bar anchored below top header tracking article scroll position. | Linear non-spring scaleX or hidden decorative pulse. |
