# 2026-12-07 — Docs site redesign (Lane FPS)

Owner brief: redesign https://lidge-jun.github.io/fuck-powershell/ for developers and coding
agents who arrive with one broken command and want the matching landmine fast. Neutral
controls, color only in data and focus, dense developer-docs register, WCAG 2.2 AA, mobile,
light and dark. Case files are owned by Lane FPM and are not touched here.

## Design read (before)

| Surface | Today | Problem for someone hunting a failure |
|---|---|---|
| Home | Dark-only marketing splash, aurora, 6rem headline, fake terminal, 13 colored tiles that open the first case of a category | No search, says PowerShell only while the corpus covers macOS and Linux, tiles land on an arbitrary case |
| Browse | `cases/index.md`, one colored card per category, labels derived from slugs ("CMD c newline not separator") | No OS facet, no failure mode, titles hidden, 222-link sidebar on every page |
| Search | Starlight Pagefind dialog | Full text only; no way to narrow to macOS or to a category |
| Case page | Title, eyebrow, colored chip row, glance card | Applies-to missing for Windows cases, chips colored by decoration, evidence scattered between chips and the refs list |
| Ontology | One count table, two long generated lists | No way to walk from a mechanism to the cases it causes |

Reading this as: a reference tool for developers and coding agents, with a terse
man-page/MDN register. Closest references: MDN's compat tables for "applies to", GitHub's
advisory pages for the fact block, the Rust error index for "start from the error".

```
DESIGN_VARIANCE: 3
MOTION_INTENSITY: 1
Product density profile: D5
Reasoning: repeated lookup work by experts; complexity is data (OS, version, mechanism), so it goes into density, not decoration.
```

Do: search first; one fact block per case (applies to, fails as, mechanism, fix, evidence);
OS and category as filters with counts; real titles everywhere; color only for failure mode
dots, graph node types and focus.
Don't: splash hero, colored tiles, glass, gradients, chip clouds, side accent bars, emoji.

## IA and URL contract

| Route | Content | Source |
|---|---|---|
| `/` | Search, OS counts, category table, error-first entry, agent install | content collection |
| `/cases/` | All cases; filter by text, OS, category, failure; state in `?q=&os=&cat=&failure=` | content collection, works without JS (full list) |
| `/cases/<category>/` | One category, grouped by OS | content collection |
| `/os/<os>/` | One OS, grouped by category | content collection |
| `/cases/<category>/<id>/` | Case page (unchanged URL) | `scripts/sync-cases.mjs` |
| `/ontology/graph/` | Neighborhood explorer, `?node=<id>` | `ontology/graph.json` |

Case URLs are keyed by frontmatter `category` and `id`, never by the file path, so Lane
FPM's planned `cases/{windows,macos,linux,cross-platform}/<category>/` move does not change
them. The OS comes from frontmatter `os` (absent means `[windows]`); the folder is a
fallback only when `os` is absent. `sync-ontology.mjs` links cases through the graph node's
`category` for the same reason. If a case ever changes category or id, add a redirect in
`astro.config.mjs` `redirects`.

## Copy

Register: developer reference, second person only in instructions, sentences under 20 words,
no slogans. Fact sheet (all computed at build or taken from the repo): case count, OS counts,
13 categories, each case has Symptom/Repro/Cause/Workaround and public refs, `fp` CLI, MCP
server and agent skill exist (README). No invented figures.

## Audit matrix

Routes home, search, browse (OS + category), case, graph × 1440 and 390 × light and dark.
Before captures in `shots/before/`, after in `shots/after/` with the same names. Verifiers:
axe (WCAG 2.2 A/AA tags) per route, `scrollWidth <= clientWidth` at 390, design lint
(`ui-lint.mjs --render`, `copy-lint.mjs`) on the built pages, lychee-style internal link
check over `dist/`.

