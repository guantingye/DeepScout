# DeepScout｜深科技 / 新創 Scouting Copilot

**An AI product design case study, built as a working site rather than a deck.**
把散落在融資、專利、新聞、團隊背景裡的雜訊，收斂成一份結構化、附來源、標記信心、可決策的 scouting brief。

DeepScout is not a company. It's a portfolio piece: a full AI-product case study
— problem framing, personas, journey mapping, risk & guardrail design,
prioritization, experiment design, and a design system — presented as one
cohesive, bilingual (EN / 繁中) site with a working interactive demo at its
center, not a slide deck.

---

## What this is

| | |
|---|---|
| **Live demo** | `/copilot` — turn a company name into a structured, sourced, confidence-scored brief in real time |
| **8 chapters** | Product → Research (personas, journey) → Strategy (risks, roadmap, experiment) → System (knowledge graph, design system) |
| **Data** | 14 **real**, publicly-documented deep-tech startups (not fictional) — every field sourced and dated. See [`docs/data-sources.md`](./docs/data-sources.md). |
| **Languages** | Full EN / 繁體中文 parity, independently written (not machine-translated) — see [`docs/copy-style-guide.md`](./docs/copy-style-guide.md) |
| **Stack** | Vite + React 18 + react-router-dom + react-icons. No UI framework, no CSS framework — each module is a self-contained, dependency-light component. |

## Why real data

V1 of this project used fictional companies. V2 replaced them with 14 real,
sourced startups spanning thermal management, photonics, neuromorphic
computing, and fusion — chosen specifically because the real world already
contains the edge cases a scouting tool needs to demonstrate honestly:

- **Two acquisitions mid-case-study** (JetCool → Flex, Celestial AI → Marvell)
  demonstrate exactly why every field carries a retrieval date instead of a
  promise that it's still true.
- **Two genuinely disputed public narratives** (Prophesee's 2024 judicial
  recovery and subsequent operation through 2025–26; BrainChip's revenue vs.
  valuation gap) demonstrate the product's `CONFLICTING SIGNAL` and
  `UNVERIFIED` states with real stakes, not staged drama.

Full sourcing for every claim is in [`docs/data-sources.md`](./docs/data-sources.md).
Nothing is scraped or queried live — the dataset is frozen and dated; the scan
animation is a simulated client-side replay of that frozen data.

## Architecture

```
src/
├─ main.jsx, App.jsx          # router + language provider shell
├─ layout/                    # SiteHeader, SiteFooter, PageFrame, ChapterPager, CommandPalette (⌘K)
├─ i18n/                      # LanguageContext + shell-only bilingual copy
├─ pages/                     # HomePage, chapters.js (single source of truth for the 8-chapter route table), homeCopy.js
├─ data/                      # companies.js (14 real startups), graph.js (derived knowledge-graph nodes/links)
└─ modules/                   # the 8 original self-contained artifacts (kept structurally unmodified — see below)
```

**Design constraint carried through both build phases:** the 8 modules in
`src/modules/` are treated as sealed, self-contained artifacts. Integration
only ever *adds* — a `lang` prop for shell-driven language switching, an
import of real data in place of what was previously inline fixture data,
a deep-link query param a chapter can read on mount. Their internal
structure, physics, and interaction logic are untouched.

Cross-chapter deep links use this same mechanism: `/copilot?company=<id>` or
`/copilot?state=insufficient|error|low` opens the Copilot pre-loaded into a
specific state — used by the ⌘K search panel and by "see it in the Copilot"
links from the Risk Register.

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

## Verifying a change

```bash
npm run build            # must succeed with no errors
node scripts/verify.mjs  # console-error sweep, 360px overflow scan, axe a11y scan, EN/中 smoke test
```

See [`EXECUTION_PLAN_V1.md`](./EXECUTION_PLAN_V1.md) and
[`EXECUTION_PLAN_V2.md`](./EXECUTION_PLAN_V2.md) for the full build history
and rationale behind each milestone.

## Credits & disclaimers

Designed & built by **[your name]** — fill in before publishing (see
`AUTHOR` in `src/layout/SiteFooter.jsx`).

All company data is real and dated as described above; the product itself —
DeepScout — is fictional. This is a design case study, not investment advice.
