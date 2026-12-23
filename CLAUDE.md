# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

This project installs with **pnpm**. Netlify builds it with `pnpm install --frozen-lockfile`,
so `pnpm-lock.yaml` is the lockfile that decides whether a deploy succeeds. Adding a
dependency with `npm i` updates nothing pnpm reads and fails the build with
`ERR_PNPM_OUTDATED_LOCKFILE` — the deploy is skipped and production silently stays on the
previous build.

```bash
pnpm install     # Install dependencies
pnpm add <pkg>   # Add a dependency (never npm i)
pnpm dev         # Start Vite dev server with HMR
pnpm build       # Production build
pnpm lint        # ESLint check (code and styles)
pnpm test        # Vitest + Testing Library (tests/): contact form
pnpm format      # Prettier, sorts Tailwind classes (CI runs format:check)
pnpm preview     # Preview production build
```

## Architecture

Single-page React 19 portfolio with section-based layout. French language content.

**Tech stack:** Vite 8, TailwindCSS v4, Three.js (particle background),
Motion (animations), Lucide/React Icons

**Key directories:**
- `src/components/sections/` - Page sections: Home, About, Skills, Projects, Services, Contact
- `src/components/layout/` - Navbar, Footer
- `src/components/backgrounds/` - ParticleField (Three.js)
- `src/components/animations/` - Reveal, TextReveal, AnimatedNumber, CursorGlow, GlowCard
- `src/components/ui/` - Section, SectionTag, IconHeading, ListLabel, ChipList, SocialLink, TextLink, FieldError, `buttonStyles`, `fieldStyles`
- `src/hooks/` - useInView (IntersectionObserver), useMagnetic
- `src/data/` - Static data arrays (projects.js, services.js, skills.js, diplomes.js)
- `src/utils/constants.js` - Site-wide constants (PERSONAL_INFO, SOCIAL_LINKS, HERO_STATS, NAV_LINKS)

**Import alias:** `@` maps to `src/` (configured in vite.config.js)

**Deployment:** Netlify, on every push to `main`. `netlify.toml` runs lint, format and tests before the build: a red check
stops the deploy and the live version stays. Security headers and the CSP live in `public/_headers`; the
contact form is declared to Netlify by the inert static form in `public/__forms.html`, with a honeypot field. No
reCAPTCHA nor any other third-party anti-bot: it would need the visitor's consent. Netlify's own filter sorts the spam.

## Styling

TailwindCSS v4, configured in CSS only. `src/index.css` just imports `src/styles/`:

| File | Holds |
|---|---|
| `theme.css` | every value, as a token named by its role: colours, text roles, breakpoints, widths, grids, fluid spacings, easings, animations, `--z-*` layers |
| `base.css` | bare HTML elements (`@layer base`) |
| `typography.css` | the three voices: `serif`, `mono`, `mono-sm` |
| `motion.css` | `reveal`, `reveal-fade`, `reveal-line` (set by the `Reveal` component), magnetic buttons |
| `fonts.css` | trimmed Newsreader, metrics-matched mono fallback (the right-anchored navbar must not shift) |

Rules, enforced by `pnpm lint` and the CI:

- No raw value in a component: no `p-[13px]`, no `style={{ color: '…' }}`. A missing value becomes a token.
  `style` is only for values computed at runtime (Motion values, delays, imported image).
- Tailwind's own palette and text sizes are switched off (`--color-*: initial`, `--text-*: initial`): use
  `text-ink`, `bg-card`, `border-rule`, `text-accent`… and `text-section`, `text-card-title`, `text-desc`…
  A text role already carries its line height, tracking and weight.
- Class names are written in full, never built (`gap-${n}`): Tailwind would not generate them. Variants go through
  `cva` (`buttonStyles`, `fieldStyles`, `ChipList`).
- Hover and focus are classes (`hover:` with its `focus-visible:` twin), never `onMouseEnter`.
- A markup seen twice becomes a component in `src/components/ui/`; the `className` it receives only places it
  (margin, alignment).
- Fonts: Geist (display) and JetBrains Mono (mono) come from `@fontsource-variable`, imported in `src/main.jsx`;
  Newsreader (serif) is trimmed to weights 300–400 by `scripts/allege-polices.py` and declared in `fonts.css`: another
  weight means widening the script first. No call to Google Fonts.

## Code Style

- No semicolons, single quotes (Prettier)
- Tailwind classes sorted by prettier-plugin-tailwindcss (`pnpm format`)
- Named exports for section components, default exports elsewhere
- Code comments in French
