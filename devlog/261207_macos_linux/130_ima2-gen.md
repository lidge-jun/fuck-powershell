# lidge-ai/ima2-gen coverage (261207 macOS/Linux mining)

One row per candidate commit, then one row per macOS/Linux-titled pull request or issue.
Dispositions: NEW <case> #PR (case added this round), REF <case> #PR (commit or PR/issue cited on that case),
COVERED <case> (mechanism owned by that case; this row not cited), COVERED-NOT-CITED <case> (proposed as a citation,
dropped because it does not show the mechanism), REJECT:<reason>, DUP <sha> (same patch-id), SEE <sha> (a PR whose merge
commit carries the decision). decided-by: analyst lane, patch-id, auto, merge commit, or coordinator (every NEW/REF row
was resolved by the coordinator against the final case files).

Commit totals: 320 rows; REJECT 302, COVERED-NOT-CITED 10, DUP 3, REF 3, COVERED 1, NEW 1.

| sha | date | class | disposition | case / note | decided-by | subject |
|---|---|---|---|---|---|---|
| 00555a562b | 2026-09-05 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(agy): expose bounded native fixture failure diagnostics |
| 01b534068e | 2026-09-25 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_01 | Brand refresh: new mark, desktop loading, onboarding, star prompt, Mac app guide (#287) |
| 0269b08ae2 | 2026-09-02 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(studio-surfaces): diff-level roadmap for NAI dual prompt, builder backend, canvas vectorize, docs, releas |
| 03cfb73b59 | 2026-10-02 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs: sync structure and test inventory for desktop handoff hardening |
| 054c729f61 | 2026-08-19 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(grok): make GUI login revive the progrok proxy without a server restart |
| 055f9cd0e6 | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(deps): patch image parser and verify unreachable glob advisory |
| 0a52f8f4e3 | 2026-08-31 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(ui): harden color contract per audit round 2 |
| 0b5f8ea03f | 2026-04-29 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(devlog): archive app weight reduction closeout |
| 0b9571cacc | 2026-07-17 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(mcp): restore sessions after server restart |
| 0d2b78f558 | 2026-07-26 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test: make audit-gate e2e and glyph policy Windows-safe |
| 0d5c2375d8 | 2026-08-21 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | test+docs: contracts and reference docs for ima2 stop / ima2 service |
| 0d74b703cc | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(mcp): reap expired OAuth pendings, recover dedupe, multishot upload lane (#316) |
| 0d8d3f5b03 | 2026-08-23 | DOCS | REJECT:OOM observed but pinned-memory cause not established | pinned-memory-unswappable-oom | coordinator | docs(minimax-h3): lidge RAM-safe ComfyUI unit and OOM guards (no model reload) |
| 0ef588757f | 2026-09-30 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(devlog): fold audit round 1 into the auto-update plan |
| 0f5d037475 | 2026-11-26 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(workflows): check allowed folders before the file lookup, on every platform |
| 106878d3d2 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(wp05): lock Grok parity download policy and isolated verification |
| 10ede1046d | 2026-09-07 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat: protect LAN studio sessions media and explicit CLI targets |
| 11c383613a | 2026-07-26 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | devlog: zero-backlog closeout — issues 0, PRs 0, lanes archived (WP11) |
| 11c5542b79 | 2026-05-31 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | chore: remove devlog/ from git (already in .gitignore, keep local only) |
| 11f2bf7a3f | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | desktop: Windows/Linux tray popup (opencodex-style), ICO icons, update badge, XDG autostart (#290) |
| 1442bd1fa5 | 2026-04-26 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(pages): add FAQ detail page + one-click install scripts |
| 15146a60d2 | 2026-09-06 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(install): retain existing packed file inventory in CI evidence |
| 1543939843 | 2026-11-28 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_01 | fix: read the locale before the early return in the cost list |
| 15e47967d1 | 2026-09-23 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(nodes): export and import node templates as portable files (#269) |
| 160b27b5ff | 2026-04-23 | CODE | COVERED xdg-open-missing-headless | cluster member, not cited | coordinator | 0.09.2: cross-platform (Windows/Linux) support |
| 177a932639 | 2026-06-02 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat: cross-platform install scripts + CI graceful shutdown test |
| 17c7c67530 | 2026-06-05 | CODE | REJECT:refactor |  | lidge-ai_ima2-gen_01 | refactor: extract startInFlightPolling + reconcileInflight into storeInflightImpl.ts (2506→2311) |
| 17f31d8c79 | 2026-06-27 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs: add Agent API reference and sync localized README P0 |
| 1844ee99fd | 2026-05-15 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(devlog): add canvas implementation research |
| 1849014638 | 2026-11-26 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_01 | Keep preset category identifiers stable across locales |
| 18b3634237 | 2026-10-03 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs: specify audited dependency security verification |
| 19cc97a870 | 2026-06-04 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | [agent] feat(planner): storyboard black Panel 1 and rw3 rules in video planner |
| 1a56dcb4e2 | 2026-08-21 | DOCS | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | docs(devlog): research evidence snapshot for stop/service unit |
| 1a7e6ccbe9 | 2026-06-02 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix: cross-platform audit — 5 issues patched |
| 1bb9dd5ead | 2026-04-22 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat: Phase 0 - README, CLI commands, devlog, tests |
| 1bdebd2650 | 2026-09-27 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_01 | fix(desktop): keep the title row aligned with traffic lights under page zoom (#329) |
| 1beca77245 | 2026-04-25 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(storage): recover legacy generated assets |
| 1c9588ba36 | 2026-11-26 | DUP | DUP | 1849014638 | patch-id | Keep preset category identifiers stable across locales |
| 1cfdbcd7cf | 2026-07-23 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(devlog): release-train-3.0.0 plan + result evidence (v3.0.0 published at bf67a5b) |
| 1dafb7405c | 2026-09-05 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(google): preserve node references and await Agy cancellation cleanup |
| 1f25ecd71d | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | chore: move repository references to lidge-ai/ima2-gen (#298) |
| 203fa69d0c | 2026-09-22 | CODE | REJECT:release-ci | Signing and notarization verification in release pipeline. | lidge-ai_ima2-gen_01 | Require verified macOS signing and notarization (#258) |
| 204c456421 | 2026-11-06 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(desktop): pin the packaged updater contract to electron-updater 6.8.11 |
| 208f75900f | 2026-04-26 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(pages): render inline code in FAQ answers |
| 2120c2b2d4 | 2026-08-24 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(minimax-h3): lock pruned NVFP4 lidge and ima2 roadmap |
| 21255530d2 | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(desktop): bundle production node_modules again and fail packaging when they are missing (#332) |
| 2168dbe58b | 2026-09-30 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(update): never restart a service over a server it does not run; fail closed on unreadable config |
| 219824ff05 | 2026-09-30 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(desktop): update state machine, menu bar dot, update menus and post-update notice |
| 239c74387b | 2026-07-11 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_01 | chore: sync all pending changes to main |
| 23c421cbf3 | 2026-09-23 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_01 | Stop passing --publish twice to signed desktop builds (#264) |
| 249b42ab06 | 2026-05-31 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_01 | fix(i18n): add missing video.seriesTopic translation keys |
| 2507b6f92a | 2026-09-30 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | Changelog: cut 3.24.1 and 3.25.0, record the issue/PR train (#352) |
| 2598a1cfce | 2026-11-26 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(L8): isolate studio opener and validate short nonsecret extras |
| 28386b948b | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(desktop): route Windows/Linux Edit menu shortcuts to the focused view (#312) |
| 28e278f936 | 2026-09-30 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs: document update notices, ima2 update and desktop update states |
| 2900e25588 | 2026-07-16 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(mcp): narrow WP1 pilot to Higgsfield+Runway, add 100/110 expansion lane |
| 298e7e461d | 2026-09-06 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(ui): model fallback sockets in the synthetic J6 host |
| 2b32f9a1de | 2026-04-27 | CODE | REJECT:windows-only |  | lidge-ai_ima2-gen_01 | fix(openDirectory): Windows explorer.exe folder open (v1.1.5) |
| 2b9b6a9abd | 2026-06-04 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | [agent] feat(planner): rw3 visual decomposition and storyboard grid in image planner |
| 2dc758c90c | 2026-10-04 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs: record verified 3.26.2 release and archive train |
| 2e7ef9f360 | 2026-08-14 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(e2e): hermetic MiniMax/OAuth journeys and toast CTA |
| 2e914f8025 | 2026-08-13 | CODE | REJECT:refactor |  | lidge-ai_ima2-gen_01 | refactor(build): untrack 18 generated .js/.ts drift pairs with regression guard |
| 310d85ee21 | 2026-09-23 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_01 | Name the repository for gh in the desktop publish job (#265) |
| 3226ba0334 | 2026-11-28 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_01 | fix(ui): the sound result names its model once, the composer says what the prompt is for, and the length field |
| 32edc8a320 | 2026-11-21 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(quota): pin Grok coupons, Grok weekly sources and Codex auto-redeem (failing first) |
| 33004aa6cf | 2026-09-06 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(readiness): correlate lifecycle recovery and exact candidate CI |
| 34e672013c | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(wp11): freeze installer scope and reuse release verification |
| 3620caad64 | 2026-04-22 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | 0.09.1(cli): ls/show/ps/ping commands |
| 36909972dd | 2026-09-25 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_01 | ci: drop dead diagnostic workflows, skip PR jobs on docs-only changes (#291) |
| 3697cba2eb | 2026-04-28 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat: add canvas mode (Phase 1) |
| 369bb5b53b | 2026-06-03 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_01 | fix: gallery hang on focus change with many videos (RCA 01 E/F/G) |
| 370cc0b8a6 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(agy): revalidate artifact confinement and platform gates |
| 377e0f81c7 | 2026-07-20 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_01 | feat(agent-ui): image stage + filmstrip as desktop hero (phase 2) |
| 379f111413 | 2026-07-18 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(assetgen): 020/030 acceptance evidence package (NEEDS_HUMAN pending) |
| 383752f7a8 | 2026-07-10 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | [agent] fix: harden OIDC release pipeline |
| 3875f74079 | 2026-04-22 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | 0.09.1(server): /api/health + port advertisement + X-ima2-client tag |
| 3a91dd4c3b | 2026-07-11 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(skills): add ima2-front and ima2-uiux production-grade agent skills |
| 3aeabcfcd4 | 2026-08-14 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(i18n): add Traditional and Simplified Chinese (supersedes #133) (#139) |
| 3d857bd3a6 | 2026-07-16 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(mcp): 010 spike — OAuth capture of Runway(14)+Higgsfield(73) sanitized tool contracts |
| 3d8f85d145 | 2026-04-29 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(ts): phase  migrate lib/ to TypeScript2 |
| 4298cd412f | 2026-08-24 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | ops(minimax-h3): add bounded T2V proof harness |
| 42c3730fd7 | 2026-05-31 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(oauth): guard proxy start + limit restarts to prevent auth corruption |
| 43a935f9bc | 2026-08-14 | CODE | REJECT:windows-only | Pins bash for a Windows CI shell mismatch. | lidge-ai_ima2-gen_01 | fix(ci): pin the dispatched-SHA assertion to bash |
| 448561c250 | 2026-07-12 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | feat(skills): add dev-frontend + dev-uiux-design from codexclaw |
| 47069fea61 | 2026-08-31 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(vectorize): add the Convert to SVG panel to both asset workspaces |
| 481fe66bf7 | 2026-11-26 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(L8): expand media CLI parity and safety contracts |
| 49cc5d0be5 | 2026-09-23 | MERGE | REJECT:release-ci |  | lidge-ai_ima2-gen_01 | Merge dev into main to unblock the release train |
| 4aec25b165 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(selection): capture isolated reload and workflow request journeys |
| 4b5d857928 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(video): bound streamed artifact bodies before allocation and persistence |
| 4cd4d1d04c | 2026-09-05 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(selection): capture preflight path metadata before further policy changes |
| 4da399c03b | 2026-09-25 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_01 | site: new desktop release banner + platform-aware download links (#305) |
| 4de13c53d4 | 2026-09-24 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_01 | ci: move cross-platform evidence to dev pushes, keep PRs minimal (#285) |
| 4e4d67d3cd | 2026-07-11 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | [agent] feat: chromatic maximalist site redesign (liquid glass + full-page motion) |
| 4eabd03651 | 2026-09-09 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(grok): docs-first roadmap for native xAI OAuth, replacing the progrok proxy |
| 4ee969fb81 | 2026-04-28 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat: extend prompt library imports |
| 4f46ccc23c | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | chore(88api): add live smoke demo script with masked request logs |
| 505a4656bd | 2026-04-29 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | fix(ts): inject tsx loader into config.test.js spawnSync child |
| 50e2009e3d | 2026-09-23 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_01 | Scope desktop release to Apple Silicon with an approval gate (#260) |
| 513eab41ee | 2026-06-02 | CODE | REJECT:windows-only |  | lidge-ai_ima2-gen_01 | fix: Windows SIGBREAK handler + exclude .ts from npm package |
| 52f6667eed | 2026-09-27 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_01 | ci: faster PR gate and a shorter release pipeline (#334) |
| 541dbbd192 | 2026-05-29 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(devlog): organize issue planning lanes |
| 55b3d77a05 | 2026-09-09 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(ui): pin the updated grok-api key-missing copy in the admission e2e spec |
| 571635983f | 2026-11-26 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(studio): English and Korean, starting with the shell, Models page and shared labels |
| 587017d8e7 | 2026-09-17 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat: register GPT-6 Astra as a selectable image model |
| 5971c2846c | 2026-09-17 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(devlog): plan the open issue/PR triage and 3.16.1 release |
| 5b7a49e662 | 2026-09-06 | CODE | REJECT:refactor |  | lidge-ai_ima2-gen_01 | refactor(ui): consolidate composer pane geometry and readable input roles |
| 5c66d810c3 | 2026-09-06 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(wp09): identify fixed platform probe refusals without admitting reads |
| 5cfb9cbbf5 | 2026-04-23 | CODE | REJECT:inferred without observed platform evidence | shell-glob-expansion-varies | coordinator | fix(ci,pkg): ship lib/ in npm, cross-platform test runner, rollup optional deps |
| 5d70cad9c5 | 2026-04-23 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | [agent] feat: update UI components, store, and dev scripts |
| 5fb1350db1 | 2026-06-02 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix: reap orphaned codex device-auth child on abandoned flow |
| 60e36bb3e4 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(providers): capture reference affordances and document surface metadata |
| 61a72e7aa6 | 2026-08-13 | DOCS | COVERED-NOT-CITED | proposed POSIX group cleanup; no escaped descendant or ignored SIGTERM shown | coordinator | docs(devlog): plan the release-determinism phases 010, 020, and 030 |
| 62df0dfce6 | 2026-09-09 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_01 | test(grok): assert the 0600 credential mode only on POSIX |
| 6373bbeed8 | 2026-09-05 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(grok): honor search policy and pin bounded image downloads |
| 64328565e4 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix(desktop,oauth): menubar icons in every package, OAuth false logout, auto-update UI (#283) |
| 649c83520d | 2026-09-26 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_01 | desktop: drop in-page titlebar strip; split browser and macOS shell chrome |
| 65cdb95ad3 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_01 | fix: make empty catch intent explicit; warn on hidden config/settings failures (#292) |
| 6637f56240 | 2026-06-21 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | chore(devlog): finalize plan triage — batch matrix to _future, close 8 issues |
| 66cca90014 | 2026-09-09 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs(release): record the v3.16.0 release receipt for the grok native OAuth unit |
| 67ed9221bd | 2026-10-04 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_01 | docs: record verified sound intent landing |
| 68ab3ae2aa | 2026-07-16 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_01 | feat(contracts): WP2 — contract catalog SoT with dual namespace + availability state machine |
| 68abc8cdad | 2026-06-08 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(sse-mux): harden client subscribe/timeout/requestId race conditions |
| 6afe84015b | 2026-04-30 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs: archive completed planning notes |
| 6c127c95d5 | 2026-07-12 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | Revert "feat(skills): add dev-frontend + dev-uiux-design from codexclaw" |
| 6c3d27e4fd | 2026-06-11 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(prompt): preserve benign adult swimwear intent |
| 6cf1bb5b52 | 2026-09-25 | CODE | REJECT:refactor |  | lidge-ai_ima2-gen_02 | refactor: remove explicit any from production source (#294) |
| 6e92b638e4 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | README: OpenCodex-grade header, fresh screenshots, aligned translations (#288) |
| 6f0705698e | 2026-06-28 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs: ja/zh README P2 parity with English README |
| 6f15e5744d | 2026-09-24 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(auth): web GPT login uses the native flow and reloads the OAuth proxy (#273) |
| 6f1d6344ad | 2026-05-27 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_02 | fix: keep long prompt previews visible |
| 6fd1bfd9a6 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(wp09): close source-bound UI verification |
| 7274f59f48 | 2026-07-13 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs: enrich all phase docs (010-080) with diff-level records |
| 736733319f | 2026-05-05 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | TypeScript strict + test infra follow-up (issue #24) (#50) |
| 73f228e59d | 2026-04-30 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(node): dedupe concurrent generate calls on same node |
| 743061986f | 2026-09-09 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(grok): describe the native xAI OAuth lane everywhere the proxy used to be |
| 7439893914 | 2026-07-10 | CODE | REJECT:refactor |  | lidge-ai_ima2-gen_02 | [agent] chore: refresh stale compiled grok video planner JS from committed TS sources |
| 7544f7b739 | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | desktop: widen the rail only in the macOS shell rule; keep browser rail at 52px |
| 7694e4fc00 | 2026-06-02 | CODE | REJECT:windows-only | POSIX branch still signals the direct PID only. | lidge-ai_ima2-gen_02 | chore: sync bin/ima2.js — process tree kill, error handling, SIGBREAK |
| 76db0dc3bf | 2026-11-28 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_02 | test: a result records its declared options; per-minute and per-character prices have a figure |
| 76fc97bf16 | 2026-06-02 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(site): add collapsible one-click install to hero section |
| 778336c959 | 2026-07-19 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_02 | fix(ci): Windows matrix repair — flush-before-exit CLI, POSIX/path test guards |
| 7818a4c419 | 2026-11-14 | MERGE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | Merge pull request #421 from lidge-ai/codex/261114-svg-qa-fixes |
| 781d25aa20 | 2026-05-02 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_02 | ci: simplify matrix to ubuntu+windows, Node 22 only |
| 7bbc122ea1 | 2026-04-26 | CODE | REJECT:refactor |  | lidge-ai_ima2-gen_02 | chore(scripts): restore ima2 install scripts to ima2-gen repo |
| 7c61aeb441 | 2026-09-25 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_02 | feat(desktop,ui): right-click context menus and Grok image-model dropdown (#304) |
| 7d02fd4abf | 2026-08-25 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(nai): pin the new NovelAI copy and wire its settings CTA |
| 7d2f5ca619 | 2026-08-24 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | ops(minimax-h3): verify lidge pruned NVFP4 artifacts |
| 7fcbb5b736 | 2026-04-25 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs: add community FAQ hub |
| 807b5ef05e | 2026-09-04 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_02 | fix(ci): clear the fast-uri advisory and the Windows action-pin sweep |
| 81b1002a56 | 2026-07-19 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(node): localize node-studio surfaces en/ko (higgsfield 120) |
| 82f4844e78 | 2026-09-30 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_02 | Tests: retry temp cleanup on Windows locks and give media events 30 s (#350) |
| 84dbca6390 | 2026-09-06 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_02 | test(ui): exercise native tracking warnings and consumer lifetimes |
| 84f871f29f | 2026-09-05 | CODE | REF kill-hits-one-pid-or-the-whole-tree #80 |  | coordinator | test(agy): add exact-head cross-platform artifact gate |
| 850b97c090 | 2026-08-23 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(minimax-h3): wp2 download plan + byte-exact evidence (49GB, 5 files) |
| 857a419392 | 2026-04-22 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | d2(client): reconcile graph pending + cancel inflight on delete |
| 85a365a0f5 | 2026-09-17 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(devlog): archive the shipped grok unit and record the triage outcomes |
| 85b4fb8dfc | 2026-08-14 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(install-policy): approve install scripts by name instead of by version |
| 85e1cfffa2 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_02 | test(selection): classify observed unused runner metadata without exposing it |
| 85f28c323c | 2026-04-29 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(delete): use OS trash for soft-deleted assets |
| 86a98527a0 | 2026-11-14 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_02 | test: enforce locale coverage for literal keys |
| 877653093e | 2026-04-22 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat: update server, CLI, and add new UI directory |
| 87cf2847bb | 2026-11-21 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(quota): integrate reset routes with the settings UI |
| 88bae4d431 | 2026-07-19 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(devlog): close higgsfield-ux-studio lane — all phases done (010~080 + 100~130) |
| 897026500b | 2026-09-06 | CODE | REJECT:repo-specific | Test guard permits Linux runtime discovery reads; not an OS failure. | lidge-ai_ima2-gen_02 | fix(wp09): close observed platform refusals under delivery scope lock |
| 8abd67fd08 | 2026-11-21 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(devlog): plan the quota, reset-credit and reset-coupon port |
| 8bc7f98d0e | 2026-09-29 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_02 | Release: resume an untagged cut and give npm 35 minutes to show a publish (#344) |
| 8bfe4e0f82 | 2026-09-08 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_02 | feat(ui): tell the user why a dropped file was not accepted |
| 8d03703561 | 2026-09-23 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(nodes): zoom node images and show a copyable node id (#267) |
| 8e440eddcf | 2026-07-16 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(mcp): WP4 — snapshot lifecycle: canonical hashing, bundle pipeline, drift detection |
| 8f141d2fd5 | 2026-09-30 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(cli): ima2 update with owned-service restart proof and start notices |
| 8f4cdabcaf | 2026-05-16 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | [agent] docs: close completed devlog plans |
| 8f76b2b54a | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | GPT OAuth: call ChatGPT in process and keep only GPT-6 (luna, sol, astra) (#299) |
| 910d8b49d2 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_02 | test(selection): validate hosted path metadata without weakening isolation |
| 91586d5075 | 2026-07-16 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(mcp): WP6 — media workflow router + mixed pipeline, live-verified |
| 9237c870f0 | 2026-09-30 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(devlog): record the v3.25.0 release outcome (#354) |
| 93ae36112e | 2026-10-02 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(devlog): record the v3.26.1 background hardening release outcome |
| 94f42fde68 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_02 | fix(test): bind pinned npm and separate concat allocation evidence |
| 959d28d72e | 2026-04-22 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(0.09.1): CLI integration PRD v2 (blockers resolved) |
| 95b63066ba | 2026-04-29 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(prompt-import): clean default-unselected state and reclaim scroll space (v2) |
| 973da1bd0b | 2026-08-16 | CODE | NEW typescript-emitted-cli-loses-executable-bit #87 |  | coordinator | fix: restore ima2 exec bit on build and unblock the mobile agent send button |
| 97f41effdd | 2026-04-22 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix: single provider dot, dev-only Node mode, Korean gallery search |
| 9935db546b | 2026-04-24 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs: archive node streaming plan |
| 9954d36097 | 2026-07-19 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(higgsfield): 130 execution evidence — 070 defect fixes, runway smoke, perf, 060 |
| 9a74570eb4 | 2026-12-05 | CODE | REJECT:windows-only |  | lidge-ai_ima2-gen_02 | feat(service): run ima2 service on Windows through a Task Scheduler logon task |
| 9b42d633b7 | 2026-07-20 | CODE | REJECT:refactor |  | lidge-ai_ima2-gen_02 | refactor(agent-ui): dead-code sweep + SoT sync (phase 3) |
| 9b4302d080 | 2026-10-01 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(devlog): record the v3.26.0 auto-update release outcome |
| 9bf137e07f | 2026-07-18 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(devlog): make closeout sweep durable — merge fork-prompting duplicate, track closed lanes |
| 9d4383dcbd | 2026-09-23 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(nodes): support ordered image parents and CLI graph roundtrips (#259) |
| 9f3a54947c | 2026-07-19 | CODE | REJECT:windows-only | Realpath normalization is specifically for Windows 8.3 names. | lidge-ai_ima2-gen_02 | test(ci): surface child stderr in Windows-failing CLI assertions; realpath both sides of temp-ref compare |
| 9f5f562d3a | 2026-06-01 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | Fix agent artifact sidecar atomicity — rollback on metadata write failure |
| a23e99fc67 | 2026-10-08 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(88api): lock provider lane roadmap and diff-level phase plans |
| a286b48c7c | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(google): revalidate reference parity and bound native lifetime plan |
| a5bbaf61c5 | 2026-09-08 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(xai): re-measure the Grok Imagine spec and plan the resync |
| a5c1638c8e | 2026-07-14 | CODE | REJECT:refactor |  | lidge-ai_ima2-gen_02 | Revert "feat(ui): chrome-text logo + outline IMA2 wordmark + sidebar logo gradient" |
| a67eea6eb1 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(google): close cleanup barriers and artifact verification plan gaps |
| a6aa487f29 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(video): revalidate bounded streaming and isolated caller verification |
| a7f4e8627f | 2026-11-28 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_02 | test(ui): audio as an output of the default studio; voice, length, result and make again |
| a961f0a67d | 2026-08-21 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(image): verify real pixel alpha, not container capability |
| a99184eb81 | 2026-10-01 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(desktop): mirror update manifests into the npm release so installed apps can update |
| a9b651b93a | 2026-04-29 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(readme,site): split CLI reference + drop dead style-sheet copy |
| aac3829b86 | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(release): revalidate merge and published artifact delivery plan |
| ab8ad21c23 | 2026-09-25 | CODE | REJECT:windows-only |  | lidge-ai_ima2-gen_02 | Ship Windows and Linux desktop releases alongside macOS (#306) |
| ab93dff973 | 2026-07-16 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(mcp): WP5 — provider adapters + /api/mcp/generate, live-verified on Runway |
| abe7d52b51 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(jobs): fold lifecycle and native stream audit blockers |
| ac7a4612b1 | 2026-07-11 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(skill): add 'ima2 skill install' — filesystem-based skill discovery for agents |
| accf797062 | 2026-04-29 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(ts): phase 0+ tsconfig overlays, ts toolchain, express.d.ts1 |
| ad2e0a14f7 | 2026-08-27 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_02 | fix(ci): align nested publish timeout budgets |
| ad96ba0f75 | 2026-07-17 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(mcp): plan restart connection recovery |
| adf53618d1 | 2026-06-03 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(site): copy install scripts from the hero one-click dropdown |
| af0d30d42e | 2026-04-24 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(storage): migrate legacy generated assets safely |
| b010ec53f3 | 2026-10-09 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | [agent] docs(site): move Pages to custom domain ima2gen.com |
| b05f34bdee | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | Skip the release shell simulation without a POSIX shell (#263) |
| b0ea15ff0d | 2026-06-24 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(agy): harden artifact fallback — symlink guard + test coverage |
| b16abc9397 | 2026-09-06 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(testing): isolate emitted app fixtures and own their lifecycle |
| b248b333c0 | 2026-04-26 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(pages): connect FAQ from header + render code blocks properly |
| b30ce0f759 | 2026-07-11 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(backend): harden SSE/inflight pipeline against cancel races, job hijack, and leaks |
| b37db566dd | 2026-11-06 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(oauth): clarify Images 2.6 availability |
| b66f93f945 | 2026-07-23 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(provider): Atlas Cloud image provider — rebuilt from PR #115 on dev lane/catalog architecture |
| b670c66308 | 2026-07-10 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(video): research-backed planner prompt rewrite — shot architecture, motion-first, anti-slop, model-aware |
| b7d597a22a | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(release): v3.13.1 audit synthesis and deployment evidence |
| b86398a332 | 2026-11-29 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(mcp): refresh Runway & Higgsfield adapters for 2026 schemas and buffer uploads |
| bca5aa8eda | 2026-04-22 | CODE | REJECT:refactor |  | lidge-ai_ima2-gen_02 | chore: gitignore ui/dist and tsbuildinfo |
| bcba13c938 | 2026-07-14 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_02 | feat(ui): chrome-text logo + outline IMA2 wordmark + sidebar logo gradient |
| bcd047656f | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_02 | fix(inputs): confine metadata reads and preserve URL data boundaries |
| bcdb523e6b | 2026-04-28 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | [agent] feat: add ComfyUI ima2_gen_bridge custom node + package files allowlist + smoke check |
| bf04185762 | 2026-08-31 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_02 | test: bound local-action discovery with a realpath containment check |
| c08fadcfb6 | 2026-08-21 | DOCS | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | docs(devlog): harden stop/service roadmap through 3-round adversarial audit |
| c138e5cc7f | 2026-10-02 | CODE | REJECT:repo-specific | Squirrel updater handoff timing. | lidge-ai_ima2-gen_02 | desktop: recover update handoff failures without losing the updater |
| c1673e0b3f | 2026-05-19 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | [agent] feat: add agent mode workspace controls |
| c20c6a3719 | 2026-11-28 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_02 | test(ui): audio capture script; earlier expectations name the new row facts |
| c2566e4e88 | 2026-09-30 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(devlog): plan auto-update and update indicators |
| c32fda242b | 2026-07-24 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | devlog: 260724_node-mode-hardening docs-only roadmap (000/001/010/020/030, audit round1 folded) |
| c39da88eae | 2026-09-05 | DOCS | REJECT:docs-only | Non-login SSH PATH observation without a documented remedy. | lidge-ai_ima2-gen_02 | docs: lock production-readiness roadmap and stacked delivery contracts |
| c3fa674e2d | 2026-07-26 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_02 | test: MCP Tier 1 golden harness (WP10) |
| c425e8f7ec | 2026-09-09 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(grok): remove the progrok proxy, its supervisor, config, and vendored tarball |
| c4fc8ec173 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(wp10): record exact-source diagnostics verification |
| c57027ca7e | 2026-04-26 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(pages): add bilingual ko/en routing + LangToggle + OG image |
| c6bc71af93 | 2026-06-11 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_02 | fix(agent-ui): reuse model dropdown for agent settings |
| c74bba753d | 2026-08-31 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_02 | test: accept manifests with nothing external to pin |
| c77278ce64 | 2026-07-18 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_02 | docs(devlog): current-status + resume guides for the 4 active lanes |
| c7cb07bc64 | 2026-04-26 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_02 | feat(pages): add GitHub Pages deployment workflow and Astro site |
| c8d64769c5 | 2026-08-26 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_03 | feat(nai): give NovelAI its own composer field and settings panel |
| c9efb74578 | 2026-09-26 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(devlog): roadmap for PR #325 polish, merge, and v3.23.0 release |
| ca695f8170 | 2026-08-26 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs: archive 17 completed devlog units to _fin |
| cc304e8025 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(wp12): record scoped implementation and asynchronous verification |
| cf6de6d601 | 2026-09-29 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_03 | Release: survive a moving dev, push the desktop tag from release.mjs, add resume (#341) |
| d066ab30df | 2026-07-19 | CODE | REJECT:windows-only |  | lidge-ai_ima2-gen_03 | fix(cli): manual abort timers cleared after fetch — lingering AbortSignal.timeout handle raced process.exit on |
| d0bb6daeb4 | 2026-05-31 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | fix(grok): auto-fallback to device-code flow when browser login fails |
| d11df48bf7 | 2026-08-31 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_03 | test(ui): pin the CSS injection allowlist to one exact write |
| d170a720d7 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(agy): fold Windows and fixture graph audit blockers |
| d183a9eea0 | 2026-07-16 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(mcp): close subscription-MCP interview, lock post-interview roadmap 000-090 |
| d22c0a19d1 | 2026-09-06 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_03 | test(windows): correct portable contracts and isolate remaining CI failures |
| d271bab9f7 | 2026-09-05 | CODE | REJECT:windows-only |  | lidge-ai_ima2-gen_03 | fix(test): honor Node22 mock exports and Windows rename barriers |
| d28ba97459 | 2026-11-27 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | fix(workflows): import RuntimeContext in routes/workflows; token prices cite the pricing page itself |
| d2fe420cd6 | 2026-08-13 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(devlog): archive the closed issue/PR unit and open the maturity roadmap |
| d3ce914eef | 2026-09-06 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | feat(testing): bind fixture UI builds to source and output receipts |
| d5a8454cc4 | 2026-06-21 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | chore(devlog): move 19 completed plans to _fin, clean empty groups |
| d891d65260 | 2026-10-02 | CODE | REJECT:repo-specific |  | lidge-ai_ima2-gen_03 | desktop: share one bounded stop per server child |
| d8e0896147 | 2026-07-23 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | chore(deps): drop sharp allowScripts approval — 0.35.x ships prebuilt binaries without an install script |
| d92e869a82 | 2026-07-23 | DOCS | REJECT:no-platform-mechanism | Bookworm glibc chosen; no specific musl failure evidenced. | lidge-ai_ima2-gen_03 | docs(devlog): docker-pr115-release301 roadmap (000-030) with audit fold-backs |
| d9670b302a | 2026-08-23 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(structure): record the ComfyUI provider lane in the SoT and close the unit |
| da830b7d5e | 2026-06-02 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(site): add one-click install guide to quickstart and homepage |
| dbd92c4266 | 2026-09-26 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(devlog): record PR #325 review outcome and polish dispositions |
| dce9cf8cd7 | 2026-07-16 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_03 | feat(contracts): WP7 — ima2 tools: machine contract surface for AI agents |
| dd2b8b220d | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | chore(lint): add ESLint flat config with type-aware typescript-eslint (#293) |
| ddf56f9e54 | 2026-08-15 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_03 | feat(jobs): persist terminal results across restart (#151) |
| de67510c09 | 2026-08-21 | CODE | COVERED-NOT-CITED launchctl-load-failure-zero-exit | cluster member, not cited | coordinator | docs(devlog): roadmap for ima2 stop + ima2 service commands |
| ded86618a9 | 2026-08-21 | CODE | REF launchctl-bootout-bootstrap-race #80 |  | coordinator | fix(service): wait out asynchronous launchctl bootout before rebootstrapping |
| dfc937ad82 | 2026-08-13 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | fix(errors): drive envelope canaries through real emit paths |
| dfdb03ea66 | 2026-07-22 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_03 | feat(mcp): unlock Higgsfield adapter for execution — generate_image/generate_video via job_status poll, regist |
| e156b9fa19 | 2026-11-23 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_03 | test: classify sqlite libc probe without exposing process maps |
| e1828b4348 | 2026-06-03 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs: AGY Windows cross-platform research and inventory |
| e2db76cf4d | 2026-10-04 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs: preserve canonical job timeout across retry consumers |
| e32242e749 | 2026-06-03 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs: drop version-listing What's New section from README |
| e565ce8ac8 | 2026-08-21 | CODE | COVERED-NOT-CITED launchctl-load-failure-zero-exit | cluster member, not cited | coordinator | feat(cli): ima2 service — launchd/systemd background service management |
| e59b654948 | 2026-04-23 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | 0.09.2: address codex audit follow-ups (W2/L1/T1) |
| e62fd89d3f | 2026-08-13 | CODE | REF kill-hits-one-pid-or-the-whole-tree #80 |  | coordinator | feat(release): per-step subprocess deadlines with tree-owning async runner |
| e67f0d6b66 | 2026-04-24 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | fix(storage): broaden legacy generated path discovery |
| e835a5f7ff | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(jobs): close verified lifecycle phase and record remaining gates |
| e8d58da3b8 | 2026-04-29 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_03 | feat(ts): phase 6 test infra, package files, gitignore, structure docs |
| e93c81b4d8 | 2026-10-01 | CODE | REJECT:windows-only |  | lidge-ai_ima2-gen_03 | desktop: repair background mode and update-install handoff on Windows |
| e9564d1ac8 | 2026-08-21 | CODE | REJECT:inferred without observed platform evidence | supervisor-respawns-killed-service | coordinator | harden(stop/service): honor the kill doctrine everywhere the review found it bypassed |
| e9747cc456 | 2026-09-29 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | Site: add a desktop app section with one-click download right after the hero (#342) |
| e9cd2c5817 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(wp12): bound integrated delivery to product fixes and required proof |
| ea6f634241 | 2026-06-08 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_03 | fix(ui): harden SSE eventChannel reconnect and stream cleanup |
| eb2423c319 | 2026-08-31 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs: plan the final UI polish round |
| eba67ec483 | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | desktop: integrated title bar + collapsible sidebar (Codex-style) (#325) |
| ec74c67fd7 | 2026-10-02 | CODE | REJECT:windows-only |  | lidge-ai_ima2-gen_03 | server: run the shutdown routine directly from /api/admin/stop |
| ec8ed9d14d | 2026-04-22 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_03 | feat: compact option buttons and add phone-friendly size presets |
| ecf2632d4d | 2026-06-02 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(ko): add one-click install and update sections to Korean README |
| ed05621f77 | 2026-08-23 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(devlog): ComfyUI provider lane roadmap with live protocol evidence |
| ef10a373f0 | 2026-11-26 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_03 | feat(media): fal aggregator adapter with 81 Sume-catalog models and live discovery |
| ef37a9b5a0 | 2026-09-06 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_03 | fix(ui): separate desktop node selection and toolbar rows |
| efdb5b10f7 | 2026-11-26 | DUP | DUP | 571635983f | patch-id | feat(studio): English and Korean, starting with the shell, Models page and shared labels |
| f051f25e41 | 2026-06-21 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | chore(devlog): organize _plan — orphan files, completed→_fin, topic groups |
| f07542bbbf | 2026-06-02 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs: production-ready v1.1.22 release notes + feature documentation |
| f0990feab4 | 2026-09-29 | CODE | REJECT:inferred without observed platform evidence | supervisor-respawns-killed-service | coordinator | feat: background runtime, runtime status/stop contracts and desktop takeover (#335) |
| f161f10839 | 2026-08-31 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_03 | fix(ui): replace viewport-scaled type with stepped ladders |
| f1baeea8f6 | 2026-09-20 | CODE | REJECT:product-feature |  | lidge-ai_ima2-gen_03 | Add Electron desktop shell with signed/notarizable macOS packaging (#255) |
| f1e815bd13 | 2026-10-03 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs: plan issue and PR release train |
| f21e383dba | 2026-08-14 | CODE | REJECT:repo-specific |  | lidge-ai_ima2-gen_03 | chore(release): record 099 closeout and approve Playwright fsevents |
| f300fa56cc | 2026-10-02 | DOCS | REJECT:inferred without observed platform evidence | macos-squirrel-updater-deferred-install-handoff | coordinator | docs(devlog): plan background-mode hardening review fixes for #365 |
| f327f9c967 | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | fix(install): preserve user processes and verify offline runtime before launch |
| f3bd1c9d65 | 2026-04-23 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_03 | feat(ui): clipboard paste (Cmd/Ctrl+V) attaches reference images |
| f42d4f9254 | 2026-08-24 | CODE | REJECT:repo-specific |  | lidge-ai_ima2-gen_03 | fix(minimax-h3): harden proof harness teardown |
| f46f39db8c | 2026-04-22 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(0.09.1): README CLI section + 0.10 PLAN v3 CLI-mirror addendum |
| f490a80b3b | 2026-06-24 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | Fix agy binary resolution for server PATH |
| f4eff44464 | 2026-04-27 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | fix: surface upstream validation errors |
| f57eb819f6 | 2026-11-21 | DOCS | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs: plan the Grok image, video and voice catch-up |
| f72e10e1c7 | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | fix(desktop): integrate the top bar on Windows via titleBarOverlay (#331) |
| f736cbd3b4 | 2026-09-06 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | fix(ci): isolate PR UI checks while preserving the required aggregate gate |
| f7a0c9d8fd | 2026-04-26 | CODE | REJECT:refactor |  | lidge-ai_ima2-gen_03 | chore(scripts): drop duplicate installers from image_gen |
| f914990934 | 2026-08-31 | CODE | REJECT:docs-only |  | lidge-ai_ima2-gen_03 | docs(vectorize): diff-level roadmap for raster-to-vector asset export |
| f97c209a07 | 2026-11-13 | CODE | REJECT:release-ci |  | lidge-ai_ima2-gen_03 | ci(release): trigger stable releases from dev |
| f9a3f80d1c | 2026-08-31 | CODE | REJECT:ui-only |  | lidge-ai_ima2-gen_03 | fix(agent): dock the tools panel and point the disclosure at it |
| fa2f2d3e21 | 2026-07-10 | CODE | REJECT:no-platform-mechanism |  | lidge-ai_ima2-gen_03 | [agent] fix: restore Windows OAuth after global updates |
| fa9adfb4c9 | 2026-08-21 | CODE | COVERED-NOT-CITED pid-reuse-stale-process-identity | cluster member, not cited | coordinator | feat(cli): ima2 stop — graceful shutdown with pid identity verification |
| fb31dbb7b6 | 2026-05-06 | CODE | REJECT:windows-only |  | lidge-ai_ima2-gen_03 | fix(storage): open windows gallery folder path |
| fee70ac3ec | 2026-08-24 | CODE | REJECT:test-only |  | lidge-ai_ima2-gen_03 | test(minimax-h3): bind terminal proof receipt |
| ff7d2da305 | 2026-06-05 | DUP | DUP | 17c7c67530 | patch-id | refactor: extract startInFlightPolling + reconcileInflight into storeInflightImpl.ts (2506→2311) |

## Pull requests and issues

Totals: 19 rows; REJECT 11, SEE 8.

| item | state | disposition | case / note | decided-by | title |
|---|---|---|---|---|---|
| pr #527 | MERGED | REJECT:no-platform-mechanism | Fetch blocks specified ports; the reported ephemeral-port failure was on Windows, with no macOS/Linux occurren | gh_lidge-ai_ima2-gen_00 | fix(kit): the fake server never listens on a port fetch refuses |
| pr #512 | MERGED | REJECT:no-platform-mechanism | Fetch bad-port failures and measured ephemeral allocations occurred on Windows; Linux validation did not estab | gh_lidge-ai_ima2-gen_00 | test: keep test servers off the ports fetch refuses |
| pr #449 | MERGED | REJECT:ui-only | Studio layout, localization, accessibility, and showcase work. | gh_lidge-ai_ima2-gen_00 | Studio design audit: logos stay in their boxes, Korean UI, accessibility fixes and a showcase of finished clip |
| pr #421 | MERGED | SEE 7818a4c419 | REJECT:no-platform-mechanism | merge commit | fix(vectorize,i18n): distinct detailed preset, square-cornered auto, viewBox, missing locale keys |
| pr #329 | MERGED | SEE 1bdebd2650 | REJECT:ui-only | merge commit | fix(desktop): keep the title row aligned with traffic lights under page zoom |
| pr #326 | CLOSED | REJECT:ui-only | macOS Electron traffic-light overlap is a titlebar layout issue; superseded by #327. | gh_lidge-ai_ima2-gen_00 | desktop: drop in-page titlebar strip; split browser and macOS shell chrome |
| pr #312 | MERGED | SEE 28386b948b | REJECT:no-platform-mechanism | merge commit | fix(desktop): route Windows/Linux Edit menu shortcuts to the focused view |
| pr #306 | MERGED | SEE ab8ad21c23 | REJECT:windows-only | merge commit | Ship Windows and Linux desktop releases alongside macOS |
| pr #290 | MERGED | SEE 11f2bf7a3f | REJECT:no-platform-mechanism | merge commit | desktop: Windows/Linux tray popup (opencodex-style), ICO icons, update badge, XDG autostart |
| pr #267 | MERGED | SEE 8d03703561 | REJECT:product-feature | merge commit | feat(nodes): zoom node images and show a copyable node id |
| pr #258 | MERGED | SEE 203fa69d0c | REJECT:release-ci | merge commit | Require verified macOS signing and notarization |
| pr #255 | MERGED | SEE f1baeea8f6 | REJECT:product-feature | merge commit | Add Electron desktop shell (menubar/tray, settings, mac/win/linux packaging) |
| pr #191 | MERGED | REJECT:ui-only | Browser dialog focus and accessibility behavior. | gh_lidge-ai_ima2-gen_00 | fix(a11y): modal focus stack and dialog hook consolidation |
| issue #338 | OPEN | REJECT:product-feature | Requested application queue persistence and shutdown draining; no OS-specific failure mechanism established. | gh_lidge-ai_ima2-gen_00 | [feat] 재시작해도 대기·진행 중 생성 작업이 사라지지 않게 (작업 영속화 + SIGTERM 마무리) |
| issue #101 | CLOSED | REJECT:ui-only | Gallery viewer loading and error states. | gh_lidge-ai_ima2-gen_00 | fix: gallery focus white screen — viewer loading/error states missing |
| issue #92 | CLOSED | REJECT:windows-only | Signal and path incompatibilities identified are Windows-specific; generic spawn error handling is not a macOS | gh_lidge-ai_ima2-gen_00 | fix: cross-platform audit — SIGKILL, path.isAbsolute, spawn error handlers |
| issue #14 | CLOSED | REJECT:ui-only | Gallery keyboard navigation and deletion UX. | gh_lidge-ai_ima2-gen_00 | Gallery viewer: focusless navigation and selected-viewer delete controls |
| issue #12 | CLOSED | REJECT:repo-specific | Provider response classification for 4K generation. | gh_lidge-ai_ima2-gen_00 | 4K generation can return Contents refused while 2K works |
| issue #11 | CLOSED | REJECT:repo-specific | Reference MIME mislabeling in generation requests; macOS is a reported host, not the cause. | gh_lidge-ai_ima2-gen_00 | References: attached images can trigger Contents refused after retries |
