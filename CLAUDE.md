# CLAUDE.md — AI Assistant Guide for `portafolio`

This file provides context, conventions, and workflows for AI assistants working in this repository.

---

## Project Overview

A **highly interactive personal portfolio website** for David López, Senior Software Engineer specializing in financial systems. Built with React 19, TypeScript, Vite, Three.js, Framer Motion, and GSAP. Content is in **Spanish**.

Live characteristics:
- Dark neon aesthetic (electric blue / matrix green / accent purple on near-black backgrounds)
- 3D WebGL network scene in the hero section
- Physics-based interactions: tilt cards, magnetic buttons, custom cursor glow
- Easter eggs: console ASCII art on load, hidden terminal (`Ctrl+Shift+K` / `⌘⇧K`)
- No backend — fully static SPA

---

## Repository Structure

```
portafolio/
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   │   └── NetworkScene.tsx      # React Three Fiber 3D scene (hero background)
│   │   └── ui/
│   │       ├── CursorGlow.tsx        # Custom cursor glow (desktop only)
│   │       ├── Footer.tsx            # Copyright + social links
│   │       ├── LoadingScreen.tsx     # 2-second splash screen on initial load
│   │       ├── MagneticButton.tsx    # Spring-physics magnetic hover button
│   │       ├── Navbar.tsx            # Fixed nav with active section tracking + mobile menu
│   │       ├── SectionTitle.tsx      # Reusable section header (tag + title + subtitle)
│   │       ├── TerminalEasterEgg.tsx # Hidden interactive terminal with command system
│   │       ├── TiltCard.tsx          # 3D tilt + glare effect via Framer Motion
│   │       └── TypingTerminal.tsx    # Animated terminal showing cycling CLI commands
│   ├── data/
│   │   └── portfolio.ts              # SINGLE SOURCE OF TRUTH for all portfolio data
│   ├── hooks/
│   │   ├── useConsoleEasterEgg.ts    # Console ASCII art + hint on mount
│   │   └── useScrollAnimation.ts    # GSAP + ScrollTrigger scroll animations
│   ├── sections/
│   │   ├── About.tsx                 # Bio, skills, experience, education
│   │   ├── Architecture.tsx          # Clean Architecture diagram + system metrics
│   │   ├── Contact.tsx               # Contact form, CV download, social links
│   │   ├── Hero.tsx                  # Landing section with 3D background
│   │   └── Projects.tsx              # Filterable project grid
│   ├── App.tsx                       # Root: lazy-loaded sections, loading screen, layout
│   ├── index.css                     # Tailwind v4 + custom theme variables + global styles
│   └── main.tsx                      # React DOM mount
├── public/
│   └── favicon.svg
├── index.html                        # HTML shell (lang="es", meta tags, Google Fonts)
├── vite.config.ts                    # Vite + React plugin + Tailwind + manual chunks
├── tsconfig.json / tsconfig.app.json / tsconfig.node.json
├── eslint.config.js                  # ESLint 9 flat config
└── package.json
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript 5.9 (strict) |
| Build | Vite 7 |
| 3D | Three.js 0.183 + @react-three/fiber 9 + @react-three/drei 10 |
| Animation | Framer Motion 12 + GSAP 3 (with ScrollTrigger) |
| Styling | Tailwind CSS v4 (Vite plugin) |
| Linting | ESLint 9 (flat config) + typescript-eslint |

---

## Development Commands

```bash
npm run dev        # Start Vite dev server (hot reload)
npm run build      # tsc --noEmit + vite build (type-check first)
npm run lint       # ESLint across src/
npm run preview    # Preview production build locally
```

**There is no test runner configured.** The terminal easter egg references test coverage for narrative effect only — do not attempt `npm test`.

---

## Key Conventions

### Data Changes
All visible content (personal info, skills, projects, experience, education, nav items) lives exclusively in **`src/data/portfolio.ts`**. Update there; components consume it. Do not hardcode content directly in components.

### TypeScript
- Strict mode is fully enabled (`strict: true`, `noUnusedLocals`, `noUnusedParameters`, `noUncheckedSideEffectImports`).
- All new code must be typed — no `any` unless absolutely unavoidable.
- Path alias `@/` resolves to `src/`.

### Styling
- **Tailwind CSS v4** — use utility classes. Custom theme tokens are defined in `src/index.css` under `@theme`.
- Custom colors to use: `electric-blue` (`#3b82f6`), `matrix-green` (`#10b981`), `accent-purple` (`#8b5cf6`), `dark-bg` (`#0a0a0f`), `dark-surface`, `dark-card`, `dark-border`.
- Avoid inline `style={}` for colors/spacing when a Tailwind class exists.
- Glassmorphism pattern: `backdrop-blur` + semi-transparent border.

### Animations
- **Scroll-triggered animations**: use the `useScrollAnimation` / `useStaggerAnimation` hooks (GSAP + ScrollTrigger). Do not add raw `useEffect` GSAP logic in components.
- **Hover/interaction animations**: use Framer Motion (`motion.*` elements, `useMotionValue`, `useSpring`).
- Clean up GSAP contexts on unmount (the hook handles this automatically).

### Component Structure
- UI primitives go in `src/components/ui/`.
- 3D-specific components go in `src/components/3d/`.
- Page sections go in `src/sections/`.
- Lazy-load sections via `React.lazy` + `Suspense` as done in `App.tsx`.

### Imports
Always use the `@/` alias for src-relative imports:
```ts
import { portfolioData } from '@/data/portfolio';
import { SectionTitle } from '@/components/ui/SectionTitle';
```

### Language
UI content is in **Spanish**. Keep all user-facing strings, labels, and section text in Spanish.

---

## Bundle Optimization

Vite is configured with manual chunk splitting in `vite.config.ts`:
- `three` — Three.js core
- `react-three` — @react-three/fiber + @react-three/drei
- `vendor` — react, react-dom, framer-motion, gsap

When adding large new dependencies, consider adding them to the appropriate chunk or creating a new one.

---

## Notable Implementation Details

### NetworkScene (3D)
- 9 animated octahedron nodes with glow halos
- Connection lines drawn between nearby nodes
- 200 particle background + 1000 stars
- Point lights (blue + green) for depth

### TerminalEasterEgg
Toggle with `Ctrl+Shift+K` (Windows/Linux) or `⌘⇧K` (Mac). Supported commands: `help`, `about`, `stack`, `philosophy`, `contact`, `hire`, `status`, `secret`, `clear`, `exit`. Arrow keys navigate history.

### useScrollAnimation
```ts
const ref = useScrollAnimation<HTMLDivElement>({ y: 50, opacity: 0 });
// or staggered children:
const containerRef = useStaggerAnimation<HTMLUListElement>();
```

---

## Git Workflow

- Development branch for this session: `claude/add-claude-documentation-0kccY`
- Main production branch: `main`
- Always push with: `git push -u origin <branch-name>`
- Commit messages use the format: `type: short description` (e.g., `feat:`, `fix:`, `refactor:`, `docs:`)

---

## What to Avoid

- Do not add a backend, API routes, or server-side rendering — this is a pure static SPA.
- Do not add a test framework without discussing it first.
- Do not hardcode portfolio content in components — use `src/data/portfolio.ts`.
- Do not add dependencies without considering bundle size impact (Three.js is already large).
- Do not change the dark color theme or language (Spanish) without explicit instruction.
- Do not add `console.log` in production code (the console easter egg is intentional and already in place).
