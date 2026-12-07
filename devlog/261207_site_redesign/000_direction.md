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


## Audit ledger (FE-VISUAL-AUDIT-01)

Before: `shots/before/` at main f054b8a. After: `shots/after/` on the PR head. Matrix:
home, search, browse, category, OS, case (Windows and macOS), graph × 1440/390 × light/dark.

| V-id | Violation (before) | Verifier | Pass rule | Status |
|---|---|---|---|---|
| V-1 | Home has no search; tiles open an arbitrary first case | behaviour | typing "spawn npm enoent" on / lists matching cases | verified |
| V-2 | No OS facet anywhere | behaviour | /cases/?os=macos shows only macOS cases; /os/<os>/ exists | verified |
| V-3 | Decorative hue on tiles, chips and primary CTA (FE-COLOR-RESTRAINT-01) | visual judgment | controls neutral; hue only on links, focus, data dots | verified |
| V-4 | Home dark-only | visual judgment | home renders in light and dark | verified |
| V-5 | Every page links /favicon.svg, which did not exist | link check over dist/ | 0 missing targets | verified |
| V-6 | Mechanism links used id slugs that miss label-slugged headings | link check over dist/ | 0 broken anchors | verified (now link to the graph explorer) |
| V-7 | 222-link sidebar on every page | visual judgment | sidebar lists OS and category entries, not cases | verified |
| V-8 | Starlight search button name "Search" while it shows "Search Ctrl K" (WCAG 2.5.3) | axe label-content-name-mismatch | 0 | verified |
| V-9 | Home install snippet scrolls without keyboard focus | axe scrollable-region-focusable | 0 | verified |
| V-10 | ui-lint render: overlapping text boxes at 390 on pages with an on-page TOC | visual judgment of after captures | no visible overlap | verified false positive: stock Starlight /skill/ and /schema/ report the same (fixed mobile TOC bar) |

Final axe (wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa) over 11 routes × 2 widths × 2
themes: 0 violations, no horizontal overflow at 390 px. Internal link check over dist/:
0 broken. ui-lint static: one WARN, FE-COLOR-RESTRAINT-01 counting the failure-dot and
graph-type tokens, which the rule exempts as data encodings. copy-lint: em-dash and one
hype-word WARN, all inside case summaries quoted from the corpus (case text is Lane FPM's).

