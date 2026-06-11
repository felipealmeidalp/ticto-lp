# Outlier Experience 2025 — Landing Page

Capture landing page for Ticto's **Outlier Experience 2025** event, built as a
technical challenge for the **Automation Manager** position.

The page reproduces the event's layout with high visual fidelity and integrates a
**YayForms** capture form connected to the **Datacrazy** CRM, forwarding tracking
parameters (UTM / SCK / SRC) from the URL all the way to the created lead.

> **Live demo:** _to be added after deploy_
> **Test URL with params:** _to be added after deploy_

---

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16** (App Router) | Required by the challenge; App Router for modern routing, server components and first-class Vercel deploy. |
| Language | **TypeScript** | Type safety and clearer component contracts. |
| Styling | **Tailwind CSS v4** | Utility-first CSS that maps cleanly to the design system (spacing, colors, typography). v4 uses CSS-first config via `@theme` in `globals.css` — no `tailwind.config.js`. |
| Fonts | **`next/font`** (Tomato Grotesk + Space Grotesk) | Self-hosted, optimized font loading with zero layout shift. |
| Form | **YayForms** (embedded) | Required by the challenge; collects name, email and phone. |
| CRM | **Datacrazy** | Required by the challenge; receives the lead on submit. |
| Deploy | **Vercel** (Hobby) | Native Next.js integration, free tier. |

---

## Getting Started

### Prerequisites
- Node.js 20+ (developed on Node 24)
- npm

### Run locally

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Other scripts

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # run ESLint
```

### Testing tracking parameters

Append the tracking params to the URL to verify they are captured and forwarded to
the form / CRM:

```
http://localhost:3000/?utm_source=test&utm_medium=email&utm_campaign=eval&utm_content=banner&utm_term=event&sck=123&src=linkedin
```

---

## Project Structure

The codebase is fully componentized — every section of the landing page is an
isolated component, and shared building blocks (buttons, badges, cards) live in a
reusable UI layer.

```
src/
  app/
    layout.tsx          # root layout, fonts, metadata
    page.tsx            # composes the landing page from its sections
    globals.css         # Tailwind v4 + design tokens (@theme)
  components/
    ui/                 # reusable primitives (Button, Badge, Card, ...)
    sections/           # one folder per landing-page section
    forms/              # YayForms embed + tracking wiring
  lib/
    tracking.ts         # captures and persists UTM / SCK / SRC params
  config/               # static data (speakers, tickets, FAQ, ...)
public/
  images/               # exported assets
docs/                   # challenge brief + reverse-engineered design reference
```

---

## Tracking (UTM / SCK / SRC)

The page reads the following parameters from the URL and forwards them to the form
so they reach Datacrazy together with the lead:

`utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `sck`, `src`

Parameters are passed to the embedded YayForms via the
`data-yf-transitive-search-params` attribute (or equivalent hidden fields), and
persisted across navigation so they survive until submit.

---

## Technical Decisions

- **App Router over Pages Router** — modern Next.js default, better composition with
  server/client components and simpler layouts.
- **Tailwind v4 with CSS-first tokens** — the design system (colors, gradients,
  typography) is declared once in `globals.css` under `@theme`, keeping components
  free of magic values.
- **Strict componentization** — each section is independently editable and reviewable,
  which keeps the diff history clean and the page easy to reason about.
- **Static data in `config/`** — repetitive content (speakers, tickets, FAQ) is kept
  out of the JSX to keep components focused on presentation.

---

## Challenges & How They Were Solved

_This section is updated as the project evolves._

- **Figma access** — direct Figma access was not available, so the layout was
  reconstructed from a detailed reverse-engineering of the reference page (design
  tokens, typography, every section and image mapping) plus per-section screenshots,
  all kept under `docs/`. This is the source of truth for visual fidelity.

---

## Challenge Reference

The original brief and the full design documentation are kept in `docs/`:

- `docs/Desafio Prático Ticto.md` — official challenge brief
- `docs/lp1-doc.md` — detailed design system / reverse engineering of the layout
- `docs/lp1-screenshots/` — screenshots of every section for side-by-side comparison
