# 2026-12-07 — macOS and Linux in the same corpus (Lane FPM)

Owner brief: extend fuck-powershell to macOS and Linux in this repository, keep the name,
and keep the MCP surface at four tools; the lookups gain filters. Linux is fragmented
(distro, init, libc, session, MAC), macOS breaks by version, so every non-Windows case
must say where it applies and where it was seen.

This document is the design for cycle 1 (schema, validator, CLI, MCP, README) and the
roadmap for the mining cycles that follow. Revision 2 folds the first terra review
(FAIL: four blockers, four should-fix); the disposition table is at the end.

## Decisions

| id | decision | why |
|---|---|---|
| D1 | Keep `cases/<category>/<id>.md`. The OS is frontmatter, not a folder. Lint enforces exactly two path segments. | One landmine often spans macOS and Linux (launchd and systemd both start services with a minimal PATH); an OS folder forces one OS per case. `buildGraph`, `corpusFiles` and V11 walk one level, while lint, `build-skill` and `sync-cases` recurse; a deeper file would pass lint and vanish from the graph, so lint now rejects it. FPX's in-flight batches stay untouched. |
| D2 | New `os` key: inline list of `windows`, `macos`, `linux`. Absent means `[windows]`. | Existing cases need no edit. |
| D3 | New optional `applies` block narrows a case inside its OSes. | Applicability is data a lookup can test. |
| D4 | New `verified_on` list, `"<os> <facts> · <provenance>"`. Required for verified cases on every non-Windows OS the case names. | Separates "applies to" (claim) from "seen on" (evidence). |
| D5 | `versions` stays the PowerShell axis: required when `os` includes windows, forbidden otherwise. | No ghost `versions undefined`. |
| D6 | Queries take two optional inputs on all four tools: `os` (enum) and `platform` (one string). | One string keeps tools/list small; the grammar below makes every token either unambiguous or reported. |
| D7 | Three-valued matching; a case is excluded only on a demonstrated contradiction. | An agent that does not state a fact must still see cases that depend on it, with the condition named. |
| D8 | Three new categories: `permissions`, `processes`, `services`. | No existing bucket holds TCC or code signing. Windows cases are not moved. |
| D9 | No new preflight operations in cycle 1; `service`, `permission`, `process` arrive with their first mechanisms (cycle 2). | No ghost enum values. |
| D10 | MCP descriptions keep their Windows mandate in cycle 1 plus filter wording; they broaden when the first macOS/Linux batch lands. | No wasted calls against an empty slice. |
| D11 | Server version 0.3.0. CI test matrix adds `macos-latest`; the new suites run in both the Node and the Bun job. | Input schema changed; the corpus claims macOS. |
| D12 | One shared parser. `lint-cases` keeps its flat pass for the quoted-`versions` check and reads `os`, `applies` and `verified_on` through `scripts/lib/frontmatter.mjs`; platform rules live in `scripts/lib/platform.mjs` and are shared by lint and the lookups. | The flat lint parser cannot see nested keys (review B1). |

## Case frontmatter

```yaml
id: tcc-grant-follows-path-and-signature
title: ...
category: permissions
os: [macos]
applies:
  macos: ">=10.14"
  session: [gui]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos 26.1 arm64 · goat-si/goat#4135"
refs:
  - https://github.com/goat-si/goat/commit/...
ontology:
  ...
```

`applies` keys. "Exclusive" means one value per machine, so a different stated value is a
contradiction. "Positive-only" means a machine can have several or the query cannot
prove absence, so these facets never exclude.

| key | kind | OS | values |
|---|---|---|---|
| `macos` | range | macos | macOS product version (`sw_vers -productVersion`), e.g. `">=15 <26"` |
| `windows` | range | windows | Windows build, e.g. `">=26100"` (reserved for FPX) |
| `kernel` | range | linux | Linux kernel release (`uname -r` numeric prefix) |
| `distro` | named ranges, exclusive by family | linux | `ubuntu debian fedora rhel centos rocky almalinux arch alpine opensuse nixos amzn mint pop raspbian`, each with an optional range: `[ubuntu >=22.04, debian]` |
| `init` | named ranges, exclusive | linux | `systemd openrc runit sysvinit s6` |
| `libc` | named ranges, exclusive | linux | `glibc musl` |
| `arch` | set, exclusive | any | `arm64 x64` |
| `shell` | set, exclusive | any | `bash zsh fish sh dash ksh pwsh powershell cmd` |
| `session` | set, exclusive | any | `gui wayland x11 headless`; `gui` matches wayland and x11; a query `gui` against `wayland` is unknown |
| `lsm` | set, positive-only | linux | `apparmor selinux` (LSMs stack) |
| `env` | set, positive-only | any | `wsl container vm ci ssh` |
| `features` | set, positive-only | any | free tokens (`cgroup2`, `pidfd`, ...) |

Distro family: `mint` and `pop` -> `ubuntu` -> `debian`; `raspbian` -> `debian`;
`centos`, `rocky`, `almalinux` -> `rhel`. A case entry matches the query distro or any of
its ancestors; the range is checked only on an exact name match (ancestor match ->
version unknown). A distro outside the vocabulary is unknown, never a contradiction.

Range grammar: `any`, or space-separated comparators (`>=`, `>`, `<=`, `<`, `=`; bare
= exact) over dotted numbers, alternatives joined by `||`. Components compare
numerically; missing components are 0 (`26` equals `26.0`).

### Evidence (`verified_on`)

Each entry is `"<os> <facts> · <provenance>"`. Facts use the query grammar below and
must include a version: a macOS entry needs the macOS version, a Linux entry a distro
with version or a `kernel=` release, a Windows entry a build. Provenance (after ` · `)
names where it was seen: a PR or commit (`goat-si/goat#4135`), an issue, or
`first-party probe <date>`. With `repro: verified`, every non-Windows OS in `os` needs
at least one entry; an OS claimed only from code or docs is either dropped from `os` or
the case is `repro: historical`, and the body marks that side INFERRED. Historical cases
may carry entries under the same rules. Windows cases are grandfathered (no entries
required; FPX may add them).

## Query grammar (`platform`)

Tokens are lowercased and split on whitespace and commas.

1. Explicit facets always win: `macos=15.4`, `windows=26100`, `kernel=6.8`, `distro=ubuntu-24.04`,
   `init=systemd-255`, `libc=glibc-2.39`, `arch=`, `shell=`, `session=`, `lsm=`, `env=`.
2. Unambiguous words: `macos`/`windows`/`linux` (OS); arch aliases (`aarch64`->arm64,
   `x86_64`/`amd64`->x64); shell, session (`xorg`->x11), lsm, env, distro, init and libc
   names. A distro, init or libc name binds an immediately following version
   (`ubuntu 24.04`, `systemd 255`, `glibc 2.39`); `kernel 6.8` binds too.
3. A bare version binds to the macOS version only after `macos` or when the OS is macos;
   to the Windows build only when the OS is windows. On Linux a bare version is
   ambiguous (`linux 24.04` could be a distro release or a kernel) and is reported as
   ignored, never guessed.
4. `darwin` sets the OS to macos; a version after it is the Darwin kernel, which is not
   the macOS version, so it is reported as ignored.
5. Conflicts are input errors, never silent picks: `os` and a different OS word, two OS
   words, or two values for one exclusive facet. CLI exits 2; MCP returns `isError`
   with the message.
6. Unknown tokens become `features` and are echoed back as such.

WSL is Linux with `env: wsl`; the WSL kernel is a Microsoft build, so a case bound to a
kernel range says so in its body. Containers are `env: container`; the kernel is the
host's, which is why `kernel` is a separate facet from `distro`.

## Matching (three-valued)

Each facet the case constrains evaluates to yes, no or unknown:

- OS: query OS absent -> unknown; present and not in the case's `os` -> no.
- An OS-specific facet (`macos`, `windows`, the Linux ones) is skipped when the query OS
  is a different OS the case also names, and unknown when the query OS is absent.
- Range: no value -> unknown; else yes/no.
- Named range list: OR over entries. An entry is yes when the name matches exactly and the
  range holds (or is absent); unknown when the name matches but the version is missing,
  or matches through an ancestor; no when the name differs.
- Exclusive set: OR over values; no value -> unknown.
- Positive-only set: yes when the query states a listed value, otherwise unknown.

Across facets: any no -> excluded (counted by facet); all yes -> `match`; else
`unknown` listing the facets. The filter runs before ranking and truncation.

## Response contracts

| surface | unscoped (no `os`, no `platform`) | scoped |
|---|---|---|
| core `search` | array of case info + `os` | same array type, filtered; per case `applies: {verdict, unknown}`; summary on the scope object |
| core `preflight` | `{risk, cases, constraints}`, cases + `os` | adds `filter: {os, platform, excluded, ignored, features}` |
| core `errors` | `{signature, cases}`, cases + `os` | adds `filter` |
| MCP structuredContent | as today, cases + `os`; `fp_search` keeps `cases` an array | adds sibling `filter`; header gains `· scope macos 15.4`; text adds `filtered: n (os 9, macos 2)` and per case `[unknown: macos]` |
| MCP `fp_case` | `case` adds `os`, `applies`, `verifiedOn`; text prints them under the title; `full:true` unchanged | adds `case.applicability: {verdict: match/unknown/mismatch, facets}`; a mismatch is still returned (isError false) with a first line saying it does not apply and why |
| CLI | text as today; `preflight --json` adds `os` per case | `filtered:` line; `preflight --json` adds `filter`; `case` prints an applicability line |

## Field chain (os / applies / verified_on)

| stage | where |
|---|---|
| creation | case frontmatter; query `--os/--platform` (fp.mjs flags), MCP `os/platform` (mcp.mjs schema + validate) |
| parse | `scripts/lib/frontmatter.mjs` (list fix), `scripts/lib/platform.mjs` (normalize, defaults, grammar) |
| validation | `lint-cases.mjs` (schema, depth), `validate-graph.mjs` V12 (every Case node has a valid `os` list; `applies` keys known) |
| serialization | `buildGraph` Case nodes `os` + `applies` (graph.json); `verified_on` stays in the case file and is read by `getCase`/`parseCaseMarkdown` |
| consumers | fp-core `caseInfo`/`search`/`preflight`/`errors`/`getCase`; fp.mjs render; mcp.mjs render + structuredContent; `sync-cases.mjs` (badges, description, glance row "Applies", "Verified on"); `build-skill.mjs` (one applicability line kept per case where frontmatter is stripped); `sync-ontology.mjs` (OS tag after non-Windows case links); INDEX.md (unchanged: ids only) |

`summarizeApplicability(fm)` in platform.mjs renders the one-line summary all three
generators use (`macos >=15 <26 · arm64`), so the wording has one owner.

Frontmatter parser fix: an empty top-level key whose first child is a dash item becomes a
list. Other consumers of `parseFrontmatter`: concept files (`buildGraph`), the ontology
block in `sync-cases`, `parseCaseFile`, `parseCaseMarkdown` (which keeps its own refs
scan). Tests cover dash lists, nested inline arrays, CRLF, quoted URLs, comments and a key
directly after a list.

## File change map (cycle 1)

| file | change |
|---|---|
| scripts/lib/frontmatter.mjs | MODIFY: top-level dash lists |
| scripts/lib/platform.mjs | NEW: vocabulary, ranges, `parsePlatform`, `normalizeCase`, `checkCaseSchema`, `evaluate`, `createScope`, `summarizeApplicability` |
| scripts/lib/fp-core.mjs | MODIFY: Case nodes `os`/`applies`; `caseInfo` `os`; scope in `search`/`preflight`/`errors`; `parseCaseMarkdown` exposes `os`, `applies`, `verifiedOn` |
| scripts/fp.mjs | MODIFY: flags on all four commands, conflict exit 2 |
| scripts/mcp.mjs | MODIFY: inputs, header, render, `fp_case` applicability, 0.3.0 |
| scripts/lint-cases.mjs | MODIFY: Node-compatible ROOT, optional root argument, D12, depth rule, categories, vendor allowlist (developer.apple.com, support.apple.com, opensource.apple.com, man7.org, www.freedesktop.org, docs.kernel.org, www.kernel.org) |
| scripts/validate-graph.mjs | MODIFY: Node-compatible ROOT, optional root argument, V12 |
| scripts/sync-cases.mjs, scripts/build-skill.mjs, scripts/sync-ontology.mjs | MODIFY: applicability rendering, categories |
| skills/powershell-landmines/SKILL.md, README.md, docs-site/src/content/docs/schema.md | MODIFY |
| .github/workflows/ci.yml | MODIFY: macos-latest; lint and graph tests in both Node and Bun lists |
| tests/core.test.mjs, tests/cli.test.mjs, tests/mcp.test.mjs | MODIFY |
| tests/schema.test.mjs | NEW: lint and V12 over fixtures |
| tests/platform.test.mjs | NEW: grammar, ranges and three-valued matching (kept out of core.test.mjs so each file has one subject) |

## Tests (red before the change unless marked guard)

1. Parser: dash lists become arrays; nested inline arrays, CRLF, quoted URLs, comments and adjacent keys unchanged.
2. Grammar: `ubuntu 24.04` -> distro; `linux 24.04` -> ignored 24.04; `darwin 24.1` -> macos with ignored 24.1; `macos 15.4` and `os macos + 15.4` -> macOS 15.4; `macos linux` and `os linux + macos` -> conflict; `wsl ubuntu 24.04 kernel 5.15` -> env wsl, distro, kernel; `zsh bash` -> conflict; `cgroup2` -> feature; ranges incl. `||` and `26` vs `26.0`.
3. Matching over a fixture of six cases (default Windows; macOS `>=15 <26`; Linux `libc: [musl]`; Linux `distro: [ubuntu >=22.04]`; multi-OS macOS+Linux with `macos: ">=14"`; Linux `lsm: [selinux]`): `os macos` hides Windows and Linux-only cases and marks the bounded macOS case `unknown: [macos]`; `macos 26.1` excludes it (reason `macos`); `os linux` + `ubuntu` gives distro unknown, + `ubuntu 20.04` excludes, + `mint 21` gives unknown through the family, + `alpine` excludes; the multi-OS case under `os linux` skips its macOS range; `apparmor` never excludes the SELinux case; unscoped returns all six with `os`.
4. Filtering before truncation: nine Windows cases and one macOS case share a search term; unscoped search returns eight and misses the macOS one; `os macos` returns it.
5. CLI: `search`, `errors`, `preflight --json`, `case` honor `--os/--platform`; conflict exits 2; usage unchanged (guard).
6. MCP: filtering visibly changes results on `fp_preflight`, `fp_search`, `fp_errors`; `fp_case` mismatch line and `verifiedOn`; `os: "beos"` is -32602; conflict is `isError`; tool names stay four (guard); legacy deepEqual updated to include `os`.
7. Schema: each negative fixture fails with its own diagnostic (missing `verified_on`, Linux coverage missing on a macOS+Linux verified case, entry without version, `applies.macos` on a Linux-only case, `">=banana"`, `versions` on a macOS case, unknown `applies` key, case three levels deep); a Windows-style case and a valid macOS case pass; V12 flags a Case node with `os: [beos]`.
8. Generators: `summarizeApplicability` unit test; C phase regenerates skill references, docs content and ontology pages and inspects them.

## Roadmap after cycle 1

| cycle | work-phase | output |
|---|---|---|
| 2 | Seed batch: today's GOAT 2 macOS/Linux failures, cited at merge commits | 5-10 cases; operations `service`, `permission`, `process`; MCP descriptions broadened (D10); dock tiles |
| 3 | Inventory across every branch of goat-si/goat, lidge-jun/opencodex (+ LilMGenius fork-only commits), lidge-ai/ima2-gen (+ fork), LilMGenius/show-me-the-env, LilMGenius/paperthin | `coverage.md`, every candidate SHA with one disposition |
| 4+ | Batches of 5-10 cases per PR until zero undecided rows | squash-merged PRs, green CI |

Mining mirrors Lane FPX (devlog/261207_windows_mining): mirrors under `~/.cache/fpm/src`
(deleted at the end), patch-id dedupe, terra analyst lanes giving NEW / REF / COVERED /
REJECT:<reason>, every draft re-read against its diff, every citation checked at its SHA.
OBSERVED and INFERRED stay apart; a failure whose cause is not established is recorded
with the cause marked unknown or stays out of the corpus.

## Review disposition (terra, round 1: FAIL)

| finding | disposition |
|---|---|
| B1 lint cannot see nested keys | Folded: D12, shared parser + platform rules, schema fixtures (test 7). |
| B2 ambiguous platform parsing | Folded: explicit `key=value` facets, bare Linux version ignored, darwin version ignored, conflicts are errors, WSL/container as `env` (grammar, test 2). |
| B3 component-level unknowns | Folded: three-valued matching, family-aware distro, positive-only LSM/env/features, OS-specific facet skipping (test 3). |
| S4 evidence gaps | Folded: version + provenance required, per-OS coverage, historical rule, Windows grandfathered. |
| B5 generated outputs | Folded: field chain table, `summarizeApplicability`, three generators, V12 test. |
| S6 parser consumers, walk depth | Folded: consumer list + parser tests; D1 rationale corrected; depth rule in lint. |
| S7 response contracts | Folded: contract table; search stays an array; `fp_case` mismatch defined. |
| S8 weak tests | Folded: guards marked, truncation test, per-surface filtering, CI lists. |


## Round 2 amendments (terra, round 2: NEAR-PASS)

These rules override any looser wording above.

- **Named ranges, exact rule.** Query states no value for the facet -> unknown. Query
  name equals an entry name: entry without range -> yes; entry with range and query
  version -> yes/no by the range; entry with range and no query version -> unknown.
  Query name matches only through a family ancestor -> unknown. Query name outside the
  vocabulary -> unknown. Query name in the vocabulary, no entry matches it or an
  ancestor -> no. The list is OR: any yes -> yes; else any unknown -> unknown; else no.
- **Explicit facets imply an OS.** `macos=` implies macos; `windows=` implies windows;
  `kernel=`, `distro=`, `init=`, `libc=`, `lsm=` and the bare distro, init, libc and lsm
  words imply linux. With no `os` input and no OS word, the implied OS becomes the query
  OS. Two different implied or stated OSes are a conflict (input error). Tests:
  `os: linux` + `macos=15.4` -> conflict; `ubuntu 24.04` alone -> OS linux.
- **Evidence for every non-Windows OS, every repro.** Each non-Windows OS in `os` needs
  one `verified_on` entry whether the case is verified or historical. A side not
  observed is written `"<os> not-observed · <why>"` (e.g. `"linux not-observed · same
  systemd mechanism, docs only"`) and is only allowed when `repro: historical` or when
  another OS of the same case is observed. Provenance is one of `owner/repo#<n>`,
  `owner/repo@<sha7+>`, an https URL, or `first-party probe YYYY-MM-DD`; an
  `owner/repo#n` or `owner/repo@sha` provenance must also appear in `refs` (a refs URL
  containing `owner/repo` and that number or SHA prefix). Lint checks all of it.
- **Generated outputs carry evidence.** `build-skill` writes two lines under each case
  title: `Applies: <summary>` and `Seen on: <entries>` (non-Windows cases; Windows cases
  without `os`/`applies`/`verified_on` get none, so existing references change only by
  the new categories). `sync-cases` shows both in the glance card. `sync-ontology` uses
  graph `os`/`applies` only and appends the OS tag; it states no evidence.
  `build-skill`, `sync-cases` and `sync-ontology` gain a Node-compatible ROOT and an
  optional root argument, and tests/schema.test.mjs runs `build-skill` and
  `sync-cases` on a fixture and asserts the lines. CI's corpus job also runs
  `bun scripts/build-skill.mjs && git diff --exit-code -- skills` so committed
  references cannot drift.
- **Contracts, exact.** `getCase(ix, root, id, scope?)` returns
  `{id, title, file, category, failure, os, markdown}` plus `applicability` when scoped.
  `filter.excluded` is `{ total: n, byFacet: { os: n, macos: n, ... } }`: a case
  excluded by several facets counts once in `total` and once under each contradicting
  facet. Scoped `fp_case` with `full:true` prints the applicability line, then the full
  markdown; unscoped `full:true` is byte-identical to today.

| round-2 finding | disposition |
|---|---|
| 1 named facet omitted | Folded: exact named-range rule. |
| 2 explicit facets vs OS | Folded: implied OS, conflict, two tests. |
| 3 evidence for historical | Folded: entries for every non-Windows OS, `not-observed`, provenance syntax and refs link. |
| 4 skill loses evidence | Folded: `Applies`/`Seen on` lines, sync-ontology scope stated. |
| 5 contracts and CI | Folded: `getCase` shape, `excluded` shape and counting, scoped `full:true`, generator tests and CI drift check. |


## Amendment (owner, 2026-12-07): OS folders

D1 is superseded. The owner asked for the corpus to be split by OS once macOS and Linux cases
arrived: `cases/windows/<category>/`, `cases/macos/<category>/`, `cases/linux/<category>/`, and
`cases/cross-platform/<category>/` for a case whose `os` names more than one OS. The folder is
derived from `os` (`osFolder()` in scripts/lib/platform.mjs) and lint fails when they disagree, so
the field stays the source of truth and the folder cannot drift. `buildGraph`, the corpus signature
and V11 walk exactly that depth; docs routes stay `/cases/<category>/<id>/`. Before the move, every
case written before this schema was re-audited for its OS from its own evidence (re-audit lanes per
category, then a coordinator pass); 15 gained macOS and/or Linux, each with a reproduced run on
macOS 26.6.2 arm64 or a cited source, and the rest stayed Windows-only with per-case notes.
The not-observed rule also counts a verified Windows side as an observed OS.

