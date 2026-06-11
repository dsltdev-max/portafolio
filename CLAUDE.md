# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server with HMR
npm run build      # Type-check (tsc -b) then Vite build
npm run lint       # Run ESLint across all .ts/.tsx files
npm run preview    # Preview production build locally
```

There is no test suite configured in this project.

## Architecture

This is a personal portfolio SPA for a senior fintech engineer, built with React 19 + TypeScript + Vite. There is no routing — the app is a single scrollable page composed of five full-page sections.

### Section flow

```
App.tsx
 ├── LoadingScreen       (2s splash, AnimatePresence)
 ├── CursorGlow          (mouse-tracked radial glow overlay)
 ├── TerminalEasterEgg   (⌘⇧K / Ctrl+Shift+K activated terminal UI)
 ├── Navbar              (sticky top nav with smooth-scroll links)
 ├── <main>
 │    ├── Hero           (3D scene + animated title + CTA buttons)
 │    ├── About          (bio, skills grid, experience timeline)
 │    ├── Architecture   (clean-arch layer diagram + data-flow trace)
 │    ├── Projects       (filtered project cards)
 │    └── Contact        (contact form / links)
 └── Footer
```

All five sections are lazy-loaded via `React.lazy`. The nav anchors (`#hero`, `#about`, `#architecture`, `#projects`, `#contact`) correspond directly to the `id` on each section element.

### Easter eggs

- `TerminalEasterEgg` (`src/components/ui/TerminalEasterEgg.tsx`) is a fake CLI toggled with **⌘⇧K / Ctrl+Shift+K**. Commands and their canned output live in the `COMMANDS` map at the top of the file — add new commands there.
- `useConsoleEasterEgg` (`src/hooks/useConsoleEasterEgg.ts`) prints styled ASCII art and a hint about the terminal to the browser devtools console on mount.

### Data layer

All portfolio content lives in a single file: `src/data/portfolio.ts`. It exports typed constants (`personalInfo`, `skills`, `projects`, `experience`, `education`, `navItems`) that are imported directly by the section components. **To update any displayed content, edit only this file.**

### Animation strategy

Two animation libraries are used concurrently:

- **Framer Motion** – declarative entry animations (`initial`/`animate`/`whileInView`) and micro-interactions (`whileHover`, spring-based `MagneticButton`).
- **GSAP + ScrollTrigger** – imperative scroll-driven animations via two custom hooks in `src/hooks/useScrollAnimation.ts`:
  - `useScrollAnimation<T>()` – fades/slides a single element in on scroll.
  - `useStaggerAnimation<T>(childSelector)` – staggers children matched by a CSS selector inside the ref container.

Use `useScrollAnimation` / `useStaggerAnimation` for new scroll-driven reveals rather than adding raw GSAP calls in components.

### 3D scene

`src/components/3d/NetworkScene.tsx` renders a Three.js canvas (via `@react-three/fiber`) as an `absolute inset-0` background layer behind the Hero section. It contains three internal sub-components (`NetworkNode`, `DataConnections`, `DataParticles`) plus a top-level `Scene`. The canvas is intentionally kept out of the React component tree for the rest of the page — do not wrap other sections with a Canvas.

### Styling

- **Tailwind CSS v4** via `@tailwindcss/vite` plugin (no `tailwind.config.js` — all config is in `src/index.css` under `@theme`).
- Custom design tokens are defined as CSS variables in the `@theme` block and exposed as Tailwind utilities: `bg-dark-bg`, `text-electric-blue`, `text-matrix-green`, `text-accent-purple`, `font-mono`, etc.
- The utility class `.text-gradient` applies a blue-to-green gradient clip on text.
- The path alias `@/` maps to `src/`.

### Build chunking

`vite.config.ts` splits the bundle into four manual chunks to keep the initial load small: `three` (Three.js), `react-three` (fiber + drei), `vendor` (React, Framer Motion, GSAP), and the default app chunk. Keep heavy 3D imports isolated in `src/components/3d/` so they stay in the `three`/`react-three` chunks.
