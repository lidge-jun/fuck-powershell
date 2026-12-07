# ima2-gen coverage (261207 Windows mining)

One row per candidate commit. disposition: NEW <case> (case added this round), REF <case>
(commit appended to that case's refs), COVERED <case> (mechanism already owned and cited), REJECT:<reason>,
DUP <sha> (same patch-id as the named commit). decided-by: the lane chunk, patch-id, auto or coordinator.

Totals: 587 rows; REJECT 540, COVERED 16, REF 18, COVERED-NOT-CITED 8, NEW 2, DUP 3.

| sha | date | class | disposition | case / note | decided-by | subject |
|---|---|---|---|---|---|---|
| 00235fb559 | 2026-04-24 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(cli): prompt for GitHub star on serve |
| 00555a562b | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | test(agy): expose bounded native fixture failure diagnostics |
| 008715cef1 | 2026-04-24 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: refresh multilingual readmes |
| 01b534068e | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | Brand refresh: new mark, desktop loading, onboarding, star prompt, Mac app guide (#287) |
| 022660a765 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(desktop): release the hidden tray popup so quit-on-close still quits |
| 0269b08ae2 | 2026-09-02 | CODE | REJECT:docs-only | - | ima2gen_01 | docs(studio-surfaces): diff-level roadmap for NAI dual prompt, builder backend, canvas vectorize, docs, releas |
| 02c8f7799f | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(logos): official symbol marks for 13 makers, so small slots show their mark |
| 03cfb73b59 | 2026-10-02 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: sync structure and test inventory for desktop handoff hardening |
| 03d7d51185 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: 최신 모델 선택 UX와 공개 문서를 동기화 |
| 054c729f61 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(grok): make GUI login revive the progrok proxy without a server restart |
| 055f9cd0e6 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(deps): patch image parser and verify unreachable glob advisory |
| 0606bc1059 | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(grok): retry transient upstream failures on idempotent calls |
| 0636e9e2c9 | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(gen): restate --size in the prompt and show what actually came back |
| 0653bd844f | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(quota): add Grok weekly sources and Codex auto redemption |
| 075a8ccc23 | 2026-07-26 | CODE | REJECT:ui-only | - | ima2gen_01 | ui: replace pencil and check dingbats with shared SVG icons (WP-B) |
| 08796ac1b3 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: structured filename format for generated images |
| 0a18d552a5 | 2026-04-30 | CODE | COVERED | dynamic-import-needs-file-url | ima2gen_01 | fix(tests): use pathToFileURL for dynamic import on Windows |
| 0a52f8f4e3 | 2026-08-31 | CODE | REJECT:test-only | - | ima2gen_01 | test(ui): harden color contract per audit round 2 |
| 0a59597c12 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | test(providers): prove execution parity and actionable key errors |
| 0b5f8ea03f | 2026-04-29 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(devlog): archive app weight reduction closeout |
| 0b9a6c8104 | 2026-11-27 | CODE | COVERED | path-case-sensitive-map | coordinator | fix(tests): the process guard also expands the opened path, not only the temp root |
| 0d2b78f558 | 2026-07-26 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | test: make audit-gate e2e and glyph policy Windows-safe |
| 0d45bcdc4b | 2026-09-23 | CODE | REJECT:release-ci | - | ima2gen_01 | Wait up to 15 minutes for npm to expose a published release (#266) |
| 0d57687d2f | 2026-04-23 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | test(history): tombstone delete/restore + pagination dedupe + session groupBy |
| 0db9ee3a3d | 2026-07-10 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | [agent] fix: harden npm matrix subprocesses |
| 0ef588757f | 2026-09-30 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(devlog): fold audit round 1 into the auto-update plan |
| 0f09761fc6 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(ui): suppress composing submit and disambiguate mention shortcuts |
| 0f5d037475 | 2026-11-26 | CODE | REF | path-case-sensitive-map #76 | coordinator | fix(workflows): check allowed folders before the file lookup, on every platform |
| 1029e2ea43 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix: fence reset dispatch and preserve provider outcomes |
| 106878d3d2 | 2026-09-05 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(wp05): lock Grok parity download policy and isolated verification |
| 1091713091 | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(production): close verified installation and runtime documentation phase |
| 10ede1046d | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: protect LAN studio sessions media and explicit CLI targets |
| 11c383613a | 2026-07-26 | CODE | REJECT:docs-only | - | ima2gen_01 | devlog: zero-backlog closeout — issues 0, PRs 0, lanes archived (WP11) |
| 11c5542b79 | 2026-05-31 | DOCS | REJECT:docs-only | - | ima2gen_01 | chore: remove devlog/ from git (already in .gitignore, keep local only) |
| 11f2bf7a3f | 2026-09-25 | CODE | REJECT:product-feature | - | ima2gen_01 | desktop: Windows/Linux tray popup (opencodex-style), ICO icons, update badge, XDG autostart (#290) |
| 137d800bed | 2026-05-31 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(node-mode): spinner not visible during image generation |
| 1442bd1fa5 | 2026-04-26 | CODE | COVERED | exit-code-vs-dollar-q | ima2gen_01 | feat(pages): add FAQ detail page + one-click install scripts |
| 1473b7027d | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: add Grok billing to /api/quota + QuotaCard bar |
| 14cbe4f58b | 2026-06-02 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: add Computer Use QA plan for v2.0.0 audit |
| 14ed54eafe | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(studios): format fake server, hand-written catalog and workflow fixtures, 0-1 progress |
| 14f268dffa | 2026-11-26 | MERGE | REJECT:already-covered-elsewhere | - | ima2gen_01 | Merge pull request #451 from lidge-ai/fix/workflows-allowed-roots-windows |
| 15e47967d1 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(nodes): export and import node templates as portable files (#269) |
| 160b27b5ff | 2026-04-23 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | 0.09.2: cross-platform (Windows/Linux) support |
| 170f29efa6 | 2026-04-24 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(0.09.12): centralize runtime config in config.js |
| 172adf41a5 | 2026-09-08 | CODE | REJECT:ui-only | - | ima2gen_01 | feat(ui): add the missing video-edit button |
| 175daed1bd | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | test: cover reset credit snapshot and count fences |
| 177a932639 | 2026-06-02 | CODE | REJECT:repo-specific | - | ima2gen_01 | feat: cross-platform install scripts + CI graceful shutdown test |
| 17c4fe447c | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(oauth-proxy): stop serving a cached token; follow the session file (#274) |
| 17f31d8c79 | 2026-06-27 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: add Agent API reference and sync localized README P0 |
| 19a68d98b5 | 2026-09-02 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(studio-surfaces): v3.13.0 release evidence |
| 19c7335b23 | 2026-06-02 | CODE | COVERED | unlink-while-open-ebusy | ima2gen_01 | fix: graceful shutdown releases file handles on Windows (EBUSY fix) |
| 1a42f70be1 | 2026-11-23 | CODE | REJECT:release-ci | - | ima2gen_01 | build(deps): carry root production updates |
| 1a7e6ccbe9 | 2026-06-02 | CODE | COVERED-NOT-CITED | zip-entry-drive-letter-escapes (REF dropped on verification: Cross-platform path audit does not address ZIP en | coordinator | fix: cross-platform audit — 5 issues patched |
| 1a9a395f97 | 2026-07-13 | DOCS | REJECT:test-only | - | ima2gen_01 | chore: sync test inventory after install-windows-contract addition |
| 1af851a3f2 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | test: reproduce stale credit and billing fallback regressions |
| 1b394cb55a | 2026-06-08 | CODE | REJECT:docs-only | - | ima2gen_01 | docs: add SSE multiplexing section, CHANGELOG, and homepage link |
| 1bb9dd5ead | 2026-04-22 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: Phase 0 - README, CLI commands, devlog, tests |
| 1beca77245 | 2026-04-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(storage): recover legacy generated assets |
| 1c4345a3d7 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | test: host conditions on Windows: unreadable PATH entries, a shared temp file, fs.constants in a module mock |
| 1c6483ae5f | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(comfy): share observed catalog state and guard workflow selection |
| 1cfdbcd7cf | 2026-07-23 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(devlog): release-train-3.0.0 plan + result evidence (v3.0.0 published at bf67a5b) |
| 1d204ce236 | 2026-05-26 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: record phase 4 validation |
| 1d3f44e511 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(meta-aggregator): resolve all 10 post-merge review findings |
| 1dafb7405c | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(google): preserve node references and await Agy cancellation cleanup |
| 1e5286902f | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | desktop: disarm stop drain force-timer on early exit, propagate update drain failures |
| 1e581d9a9b | 2026-11-27 | CODE | COVERED | unlink-while-open-ebusy | ima2gen_01 | test(web): close SQLite before removing temp config folders, and let the workflow run finish (Windows EBUSY) |
| 1e761b6bc7 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: image/video thumbnails + history sidebar cards |
| 1e785cb456 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: provider plumbing, CLI parity, prompt studio + contract tests |
| 1f25ecd71d | 2026-09-25 | CODE | REJECT:docs-only | - | ima2gen_01 | chore: move repository references to lidge-ai/ima2-gen (#298) |
| 1f7409518e | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(wp08c): pin stale-value admission and selector callback oracle |
| 200b65301d | 2026-11-27 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(media): routes declare task inputs and options; price jobs billed by input length |
| 203fa69d0c | 2026-09-22 | CODE | REJECT:release-ci | - | ima2gen_01 | Require verified macOS signing and notarization (#258) |
| 204d43bbe8 | 2026-05-30 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: plan grok video i2v support |
| 208f75900f | 2026-04-26 | CODE | REJECT:docs-only | - | ima2gen_01 | fix(pages): render inline code in FAQ answers |
| 21255530d2 | 2026-09-27 | CODE | REJECT:release-ci | - | ima2gen_01 | fix(desktop): bundle production node_modules again and fail packaging when they are missing (#332) |
| 219824ff05 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(desktop): update state machine, menu bar dot, update menus and post-update notice |
| 21c2831929 | 2026-05-31 | CODE | REJECT:repo-specific | - | ima2gen_01 | fix(windows): remove device-code auto-fallback that invalidates user's code |
| 22506690e3 | 2026-07-16 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(mcp-ui): 010 media-kind lane — dual image/video model catalog in MCP selector |
| 2292f092cf | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(desktop): allow about:blank popups so MCP OAuth connect works, and scheme-gate external opens (#307) |
| 22a58d0e0b | 2026-09-08 | CODE | REJECT:docs-only | - | ima2gen_01 | docs: archive 260908 post-3.14.0 cleanup unit with the v3.15.0 release receipt |
| 22dfa8110d | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(wp08): record verified composer and visual closure |
| 237754c5e9 | 2026-09-10 | CODE | REJECT:release-ci | - | ima2gen_01 | chore(deps): bump @openai/codex in the production-npm group |
| 239c74387b | 2026-07-11 | CODE | REJECT:release-ci | - | ima2gen_01 | chore: sync all pending changes to main |
| 23c421cbf3 | 2026-09-23 | CODE | REJECT:release-ci | - | ima2gen_01 | Stop passing --publish twice to signed desktop builds (#264) |
| 246696d7b5 | 2026-04-30 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(persistence): align registry keys to live localStorage values (#43) |
| 2507b6f92a | 2026-09-30 | DOCS | REJECT:docs-only | - | ima2gen_01 | Changelog: cut 3.24.1 and 3.25.0, record the issue/PR train (#352) |
| 2598a1cfce | 2026-11-26 | CODE | REJECT:test-only | - | ima2gen_01 | test(L8): isolate studio opener and validate short nonsecret extras |
| 25c4454dea | 2026-10-02 | DOCS | REJECT:docs-only | - | ima2gen_01 | Changelog: cut 3.26.1 with the desktop background-mode fixes |
| 2632fbd364 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(auth): native ChatGPT OAuth login with an ima2-owned session store (#272) |
| 2643ecb056 | 2026-05-31 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | Revert "revert(planner): rollback to original prompts, keep visible text language rule" |
| 279ac2a310 | 2026-08-25 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(nai): record wp1-wp2 landing and re-verify the wp3 line map |
| 27a72bdfb0 | 2026-11-28 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: list the new test file in the inventory |
| 28386b948b | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(desktop): route Windows/Linux Edit menu shortcuts to the focused view (#312) |
| 2891a87ead | 2026-08-31 | CODE | REJECT:test-only | - | ima2gen_01 | test(ui): add gradient manifest contract for wp5 |
| 28e278f936 | 2026-09-30 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: document update notices, ima2 update and desktop update states |
| 2a022a264c | 2026-06-24 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(agy): warn and fall back when IMA2_AGY_BIN points to missing file |
| 2b2945c2ac | 2026-11-19 | CODE | REJECT:release-ci | - | ima2gen_01 | build(deps-dev): bump the development-npm group across 1 directory with 4 updates |
| 2b32f9a1de | 2026-04-27 | CODE | REF | explorer-exits-one #76 | coordinator | fix(openDirectory): Windows explorer.exe folder open (v1.1.5) |
| 2c6d080c7f | 2026-11-27 | MERGE | REJECT:already-covered-elsewhere | - | ima2gen_01 | Merge remote-tracking branch 'origin/fix/l8-studio-open-windows' into feat/sume-parity-mcp |
| 2d052cef79 | 2026-05-31 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | revert(planner): rollback to original prompts, keep visible text language rule |
| 2d3f28e389 | 2026-08-19 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(devlog): release-speed outcome (stable lane 806s to 252s) |
| 2dc758c90c | 2026-10-04 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: record verified 3.26.2 release and archive train |
| 2e914f8025 | 2026-08-13 | CODE | REJECT:refactor | - | ima2gen_01 | refactor(build): untrack 18 generated .js/.ts drift pairs with regression guard |
| 2edf52d544 | 2026-07-16 | CODE | REJECT:ui-only | - | ima2gen_01 | feat(ui): replace provider grid + status strip with Variant D grouped dropdown |
| 2f1cecd312 | 2026-06-01 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | Fix Grok proxy auth restart loop |
| 30190da8d6 | 2026-09-04 | CODE | REJECT:ui-only | - | ima2gen_01 | fix(ui): stop a stranded comfy selection from blanking the model label |
| 303f74a28c | 2026-05-30 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: add grok planned image pipeline |
| 3142491291 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(api): match protected routes consistently and bound request admission |
| 316b285bf0 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(cli,mcp): add MCP provider, native action, and OAuth session parity |
| 31ec3b4994 | 2026-11-27 | MERGE | REJECT:already-covered-elsewhere | - | ima2gen_01 | Merge pull request #452 from lidge-ai/fix/web-tests-windows-ebusy |
| 32e5b0abc0 | 2026-08-13 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(devlog): plan backend type hardening and governance, and close the roadmap |
| 33004aa6cf | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | test(readiness): correlate lifecycle recovery and exact candidate CI |
| 3491ddc5f6 | 2026-11-27 | CODE | REJECT:test-only | - | ima2gen_01 | test: fail a test file that exits with the database in use or opened outside temp |
| 34e672013c | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(wp11): freeze installer scope and reuse release verification |
| 35a703b0d0 | 2026-07-19 | CODE | COVERED | process-exit-fastfail-0xc0000409 | ima2gen_01 | fix(cli): connection close on CLI fetches — process.exit raced undici keep-alive on Windows (libuv UV_HANDLE_C |
| 3620caad64 | 2026-04-22 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | 0.09.1(cli): ls/show/ps/ping commands |
| 362b9ba5e7 | 2026-04-23 | CODE | NEW | windows-sigterm-skips-handler #65 | coordinator | test(health): skip external-kill cleanup assertion on windows |
| 3638a0e44c | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(production): finish installer scope and retain MCP recovery release blockers |
| 36909972dd | 2026-09-25 | CODE | REJECT:release-ci | - | ima2gen_01 | ci: drop dead diagnostic workflows, skip PR jobs on docs-only changes (#291) |
| 3697cba2eb | 2026-04-28 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: add canvas mode (Phase 1) |
| 370cc0b8a6 | 2026-09-05 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(agy): revalidate artifact confinement and platform gates |
| 379f111413 | 2026-07-18 | CODE | REJECT:docs-only | - | ima2gen_01 | docs(assetgen): 020/030 acceptance evidence package (NEEDS_HUMAN pending) |
| 37a9e79f81 | 2026-09-30 | CODE | REJECT:test-only | - | ima2gen_01 | test(update): resolve the default config dir with os.homedir() |
| 383752f7a8 | 2026-07-10 | CODE | REJECT:release-ci | - | ima2gen_01 | [agent] fix: harden OIDC release pipeline |
| 3875f74079 | 2026-04-22 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | 0.09.1(server): /api/health + port advertisement + X-ima2-client tag |
| 388ff0074f | 2026-05-30 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: enable grok in node and agent modes |
| 38c37ee691 | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(studios): OpenRouter logo, manifest aliases for adapter ids and key vocabularies |
| 391d9e7aca | 2026-04-24 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(0.09.10): Direct prompt mode + revised_prompt capture |
| 39bc586069 | 2026-06-05 | CODE | REJECT:refactor | - | ima2gen_01 | refactor: extract shared route helpers and storyboard prefix |
| 3a4b17761a | 2026-06-01 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(video): add duration pacing prompt guidance |
| 3a91dd4c3b | 2026-07-11 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(skills): add ima2-front and ima2-uiux production-grade agent skills |
| 3aeabcfcd4 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(i18n): add Traditional and Simplified Chinese (supersedes #133) (#139) |
| 3c930bf67f | 2026-06-01 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | docs: replace npx with npm install -g as primary install method |
| 3d857bd3a6 | 2026-07-16 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(mcp): 010 spike — OAuth capture of Runway(14)+Higgsfield(73) sanitized tool contracts |
| 3d8f85d145 | 2026-04-29 | CODE | REJECT:refactor | - | ima2gen_01 | feat(ts): phase  migrate lib/ to TypeScript2 |
| 3e09dcf9d9 | 2026-05-15 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: harden CLI discovery and UX flows |
| 3eb2e78cff | 2026-07-11 | DOCS | REJECT:docs-only | - | ima2gen_01 | feat(skills): add cutout asset background strategy (FE-ASSET-BG-01) |
| 3f46aa057b | 2026-06-21 | DOCS | REJECT:docs-only | - | ima2gen_01 | chore(devlog): move 6 completed plans to _fin, add issue95 impl plan |
| 4120860379 | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | Test studio fake and handle split SSE line endings |
| 4319697ca4 | 2026-08-13 | CODE | REJECT:docs-only | - | ima2gen_01 | docs(devlog): retire 126MB incident backup tarballs with README record |
| 43a935f9bc | 2026-08-14 | CODE | COVERED | actions-default-shell | ima2gen_01 | fix(ci): pin the dispatched-SHA assertion to bash |
| 43bf441597 | 2026-08-31 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(vectorize): add raster-to-vector tracing core |
| 44409f56cc | 2026-06-01 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | Rename OAuth to GPT OAuth in all user-facing text |
| 446fff58a0 | 2026-05-19 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(agent): preserve leading numbers in /question text, isolate one-shot test |
| 448561c250 | 2026-07-12 | DOCS | REJECT:docs-only | - | ima2gen_01 | feat(skills): add dev-frontend + dev-uiux-design from codexclaw |
| 449a473856 | 2026-06-02 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: strengthen i2v skill guide — composition, decision tree, storyboard |
| 46bdb61d88 | 2026-05-07 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(devlog): record gallery scale plans |
| 46de6ba49b | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(kit): the fake server never listens on a port fetch refuses |
| 47da643394 | 2026-04-25 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: update card news and node planning docs |
| 481fe66bf7 | 2026-11-26 | CODE | REJECT:test-only | - | ima2gen_01 | test(L8): expand media CLI parity and safety contracts |
| 487c86d2ef | 2026-05-31 | DOCS | REJECT:docs-only | - | ima2gen_01 | chore: remove devlog-map from tracked files |
| 48a110cdf0 | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | refactor(ui): merge usage quota into provider cards |
| 49cc5d0be5 | 2026-09-23 | MERGE | REJECT:release-ci | - | ima2gen_01 | Merge dev into main to unblock the release train |
| 4a8a5fb56d | 2026-07-19 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(node): 120-integration regressions — dot-grid CSS order, handle contracts, i18n registry, API docs |
| 4aa1b7d69a | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | Add verified first-party vendor marks |
| 4af8555261 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(cli): ima2 gen/video --character — fail-closed envelope codes + MCP body plumbing (wp4 046) |
| 4b09f90f7b | 2026-05-31 | CODE | COVERED-NOT-CITED | actions-default-shell (REF dropped on verification: Restricts Unix-only prepack smoke to Ubuntu; no Actions de | coordinator | ci: limit package-install smoke to ubuntu (prepack needs unix shell) |
| 4b33192fa4 | 2026-11-27 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | test(comfy): the fake server closes each connection so a reused port cannot inherit a stale socket |
| 4b39d55368 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | security: cap sharp input pixels to prevent decompression bombs |
| 4b5d857928 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(video): bound streamed artifact bodies before allocation and persistence |
| 4beb9e0246 | 2026-09-24 | CODE | REJECT:release-ci | - | ima2gen_01 | ci(pr): add screenshot-gate for UI-surface changes + pr-assets convention (#284) |
| 4ceae93f27 | 2026-08-15 | CODE | REJECT:release-ci | - | ima2gen_01 | ci: split a fast PR gate from the full matrix (#148) |
| 4cf51ba68d | 2026-07-19 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(structure): output.ts line count |
| 4da399c03b | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | site: new desktop release banner + platform-aware download links (#305) |
| 4de13c53d4 | 2026-09-24 | CODE | REJECT:release-ci | - | ima2gen_01 | ci: move cross-platform evidence to dev pushes, keep PRs minimal (#285) |
| 4e4d67d3cd | 2026-07-11 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | [agent] feat: chromatic maximalist site redesign (liquid glass + full-page motion) |
| 4eabd03651 | 2026-09-09 | CODE | REJECT:docs-only | - | ima2gen_01 | docs(grok): docs-first roadmap for native xAI OAuth, replacing the progrok proxy |
| 4eb50cc8ef | 2026-06-03 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: drop-in/auth flow overhaul (codex bundle, onboarding, agy status) |
| 4ee969fb81 | 2026-04-28 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat: extend prompt library imports |
| 4f46ccc23c | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | chore(88api): add live smoke demo script with masked request logs |
| 4f7fb582e9 | 2026-11-27 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | test: the process guard knows the temp directory by either of its names |
| 4ff25ebd8b | 2026-04-27 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(ui): stabilize node handles and i2i references |
| 505a4656bd | 2026-04-29 | CODE | REJECT:test-only | - | ima2gen_01 | fix(ts): inject tsx loader into config.test.js spawnSync child |
| 506a689fb8 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(mcp): higgsfield media inputs follow provider-declared contract (#318) |
| 50e2009e3d | 2026-09-23 | CODE | REJECT:release-ci | - | ima2gen_01 | Scope desktop release to Apple Silicon with an approval gate (#260) |
| 50ea2d1c0d | 2026-05-31 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(video): restore grokv1.5 with auto-fallback to v1.0 on failure |
| 510e804bc9 | 2026-08-14 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(devlog): reconcile stale release records with the v3.0.7 reality |
| 513eab41ee | 2026-06-02 | CODE | COVERED | unlink-while-open-ebusy | ima2gen_01 | fix: Windows SIGBREAK handler + exclude .ts from npm package |
| 51503f4b9b | 2026-06-03 | CODE | REF | split-n-leaves-cr #76 | coordinator | Fix AGY Windows pipe + artifact cleanup + prompt structuring |
| 51eb2bcbf9 | 2026-04-28 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | feat(prompt-import): GitHub discovery flow for prompt library |
| 52f6667eed | 2026-09-27 | CODE | REJECT:release-ci | - | ima2gen_01 | ci: faster PR gate and a shorter release pipeline (#334) |
| 52fe86fb2d | 2026-09-06 | CODE | REJECT:test-only | - | ima2gen_01 | test(ui): add hosted composer geometry and pre-fix input activation oracles |
| 5376a67396 | 2026-05-06 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(devlog): plan issue 52 split |
| 538cf65c08 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix: GPT-6 follow-ups for the API lane, legacy default and e2e; tray popup quit-on-close (#301) |
| 541dbbd192 | 2026-05-29 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(devlog): organize issue planning lanes |
| 55d26981d9 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | test: convert the remaining .test.js/.test.mjs files to TypeScript (#315) |
| 56880ffa15 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | test(quota): pin the Codex quota, reset-credit and ledger contracts (failing first) |
| 5690d505cb | 2026-08-14 | CODE | REJECT:release-ci | - | ima2gen_01 | feat(deps)!: take the production majors and require Node 22 (supersedes #135) (#142) |
| 5803ff4aa7 | 2026-09-17 | CODE | REJECT:test-only | - | ima2gen_01 | test: model astra on both GPT lanes and assert the real bare-alias outcome |
| 588f5a7d2b | 2026-08-14 | CODE | REJECT:test-only | - | ima2gen_01 | fix(ci): unblock release gates for Windows paths, E2E, Playwright |
| 58fc9baacf | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(agent): retry failed image tool calls and stop stranding the failed-run banner |
| 59576a2de1 | 2026-05-25 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: add empty response diagnostics lane |
| 5971c2846c | 2026-09-17 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs(devlog): plan the open issue/PR triage and 3.16.1 release |
| 5a1a0395b2 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(mcp): harden OAuth lifecycle ownership |
| 5a46e36e67 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(i18n): resolve raw-key leaks + hardcoded copy with global dictionary contract (010/wp1) |
| 5ba208c1f1 | 2026-06-02 | CODE | REJECT:ui-only | - | ima2gen_01 | feat(ui): gallery skeleton shimmer + fix F5 refresh bug (#93) |
| 5c1e02897a | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_01 | docs: close WP12 and revalidate LAN security integration |
| 5cb648ec6e | 2026-11-26 | DUP | DUP | 02c8f7799f | patch-id | feat(logos): official symbol marks for 13 makers, so small slots show their mark |
| 5cfb9cbbf5 | 2026-04-23 | CODE | REJECT:test-only | - | ima2gen_01 | fix(ci,pkg): ship lib/ in npm, cross-platform test runner, rollup optional deps |
| 5d53222949 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | fix(errors): classify by status, decorate the top-level code, scan the whole tree |
| 5d70cad9c5 | 2026-04-23 | CODE | REJECT:no-windows-mechanism | - | ima2gen_01 | [agent] feat: update UI components, store, and dev scripts |
| 5dd39c7304 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(build): select patched node-gyp downloader for source installs |
| 5e05704a76 | 2026-07-18 | CODE | REJECT:ui-only | - | ima2gen_02 | feat(composer-tray): 080 star controls — result/Assets shared favorite surface |
| 5e2194eb62 | 2026-04-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(card-news): add dev MVP workspace |
| 5e44511ebe | 2026-07-13 | CODE | REJECT:release-ci | - | ima2gen_02 | chore: bump version to 2.0.17 |
| 5e569ae05c | 2026-07-20 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(devlog): close higgsfield-recover-guard lane — recover 409 guard + unlock preconditions verified, _fin |
| 5efa04f959 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix: migrate legacy ComfyUI model selections |
| 5fdf9e4690 | 2026-11-26 | CODE | REJECT:test-only | - | ima2gen_02 | test(L8): cover media CLI contracts and safe help |
| 60e6f874b7 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | security: atomic config.json writes in keys routes |
| 6155408c9a | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(nai): NovelAI adapter with ZIP decode and NAI_ error mapping |
| 61a6dd2ebc | 2026-07-13 | CODE | REF | native-stderr-errorrecord #76 | coordinator | fix(installer): Windows npm handling — PS 5.1 Join-Path + ErrorActionPreference (#111) |
| 61a72e7aa6 | 2026-08-13 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(devlog): plan the release-determinism phases 010, 020, and 030 |
| 62aa648b0a | 2026-10-02 | MERGE | REJECT:release-ci | - | ima2gen_02 | Merge pull request #365 from lidge-ai/devin/1790865725-background-mode |
| 62df0dfce6 | 2026-09-09 | CODE | REJECT:test-only | - | ima2gen_02 | test(grok): assert the 0600 credential mode only on POSIX |
| 635723d77a | 2026-08-31 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs: add DESIGN.md with token reference, scales, and policies |
| 6373bbeed8 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(grok): honor search policy and pin bounded image downloads |
| 64328565e4 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(desktop,oauth): menubar icons in every package, OAuth false logout, auto-update UI (#283) |
| 649c83520d | 2026-09-26 | CODE | REJECT:ui-only | - | ima2gen_02 | desktop: drop in-page titlebar strip; split browser and macOS shell chrome |
| 65a8b82295 | 2026-11-26 | CODE | REJECT:test-only | - | ima2gen_02 | test(L8): cover MCP media server contracts |
| 65cca6ef2f | 2026-09-05 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(video): resolve whole-work and fixture cleanup audit gaps |
| 65cdb95ad3 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix: make empty catch intent explicit; warn on hidden config/settings failures (#292) |
| 6637f56240 | 2026-06-21 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | chore(devlog): finalize plan triage — batch matrix to _future, close 8 issues |
| 665c4ed2a1 | 2026-08-25 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(nai): fold round-2 audit findings |
| 66cca90014 | 2026-09-09 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(release): record the v3.16.0 release receipt for the grok native OAuth unit |
| 67ed9221bd | 2026-10-04 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs: record verified sound intent landing |
| 67fd7bf48b | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(github): identify pinned folder requests with an application user agent |
| 6818d06d0e | 2026-04-23 | CODE | REJECT:repo-specific | - | ima2gen_02 | ci: fix windows hang + drop node 18 (unsupported by deps) |
| 684af45084 | 2026-09-04 | CODE | REJECT:ui-only | - | ima2gen_02 | fix(ui): name a model selection this lane no longer lists |
| 6918dabe5c | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(workflows): open-pipeline Remix presets on commercial models |
| 6afe84015b | 2026-04-30 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs: archive completed planning notes |
| 6c0de807e6 | 2026-10-02 | CODE | REJECT:ui-only | - | ima2gen_02 | desktop: keep a live child on a kill error and make restart total |
| 6c127c95d5 | 2026-07-12 | DOCS | REJECT:docs-only | - | ima2gen_02 | Revert "feat(skills): add dev-frontend + dev-uiux-design from codexclaw" |
| 6c387d72c5 | 2026-04-24 | CODE | REJECT:refactor | - | ima2gen_02 | refactor(0.09.12.1): split server routes and oauth helpers |
| 6cf1bb5b52 | 2026-09-25 | CODE | REJECT:refactor | - | ima2gen_02 | refactor: remove explicit any from production source (#294) |
| 6d2e236d91 | 2026-07-12 | CODE | REJECT:ui-only | - | ima2gen_02 | feat(ui): phase 020 — unified control kit (Segmented/Select/Toggle/Chip) |
| 6d3c7609d3 | 2026-05-31 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat: 4-way setup wizard (GPT/Grok/Both/API) + grok-imagine-video-1.5-preview |
| 6e1ba16fad | 2026-11-27 | CODE | REF | path-case-sensitive-map #68 | coordinator | fix(tests): the process guard recognises the Windows temp directory by its long path |
| 6e92b638e4 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | README: OpenCodex-grade header, fresh screenshots, aligned translations (#288) |
| 6e95d81241 | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | docs(nai): sync the source-of-truth docs to the NovelAI lane |
| 6efdec6e16 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | [agent] fix(pkg): bundle openai-oauth so the published tarball resolves its file:vendor dependency |
| 6f0705698e | 2026-06-28 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs: ja/zh README P2 parity with English README |
| 6f15e5744d | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(auth): web GPT login uses the native flow and reloads the OAuth proxy (#273) |
| 6f1d6344ad | 2026-05-27 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix: keep long prompt previews visible |
| 6fe382243d | 2026-07-21 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(mcp): upscale parameter exposure — adapter params, route allowlist, ima2 upscale CLI, ResultActions popov |
| 71b72dd7f6 | 2026-09-05 | CODE | REJECT:test-only | - | ima2gen_02 | test(grok): cover sparse identity and isolated pinned transport boundaries |
| 720073ed2a | 2026-07-26 | DOCS | REJECT:docs-only | - | ima2gen_02 | devlog: archival sweep — 8 completed units to _fin (260718_runway, 260719_node22, 260719_windows, 260722_higgs |
| 7235055090 | 2026-04-22 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | 0.08 C12: server inflight registry + cross-tab sync + mobile drawer + a11y |
| 736733319f | 2026-05-05 | CODE | REJECT:test-only | - | ima2gen_02 | TypeScript strict + test infra follow-up (issue #24) (#50) |
| 73abf91252 | 2026-11-27 | MERGE | REJECT:release-ci | - | ima2gen_02 | Merge pull request #456 from lidge-ai/fix/l8-studio-open-windows |
| 742d996fe4 | 2026-11-28 | CODE | REJECT:test-only | - | ima2gen_02 | test: test servers on port 0 ask again when given a port fetch refuses |
| 743061986f | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | docs(grok): describe the native xAI OAuth lane everywhere the proxy used to be |
| 749808c95c | 2026-07-20 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(cli-entry-routing): wp4/wp5 roadmap expansion for 7/16-7/20 feature delta — 001 inventory + 041/051 amend |
| 74a310a4bc | 2026-10-29 | CODE | REJECT:release-ci | - | ima2gen_02 | build(deps): bump the production-npm group across 1 directory with 8 updates |
| 7569fb0c24 | 2026-08-31 | CODE | REJECT:test-only | - | ima2gen_02 | test(ui): harden gradient contract per audit round 1 |
| 7694e4fc00 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | chore: sync bin/ima2.js — process tree kill, error handling, SIGBREAK |
| 76fc97bf16 | 2026-06-02 | CODE | REJECT:ui-only | - | ima2gen_02 | docs(site): add collapsible one-click install to hero section |
| 76fd5277d4 | 2026-05-07 | CODE | REF | file-url-pathname-drive-slash #76 | coordinator | fix(test): resolve recovery contract paths on Windows |
| 778336c959 | 2026-07-19 | CODE | REF | process-exit-fastfail-0xc0000409 #76 | coordinator | fix(ci): Windows matrix repair — flush-before-exit CLI, POSIX/path test guards |
| 781d25aa20 | 2026-05-02 | CODE | REJECT:repo-specific | - | ima2gen_02 | ci: simplify matrix to ubuntu+windows, Node 22 only |
| 78ee640a04 | 2026-08-24 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | docs(nai): phase-0 roadmap for the NovelAI provider lane |
| 792f9f1049 | 2026-11-21 | CODE | COVERED-NOT-CITED | basename-split-slash-only (REF dropped on verification: Normalizes separators for whole-path comparison; no ba | coordinator | test: fix post-merge dev CI (smoke reads the codex client floor; Windows path separators) |
| 79386b33f2 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix: resolve all audit findings — storyboard payload, dead code, CLI flag |
| 79e56d7c4e | 2026-08-12 | CODE | REJECT:release-ci | - | ima2gen_02 | ci(release): move the release cut into CI and retire release.sh |
| 7a389ca2cf | 2026-04-29 | DOCS | REJECT:docs-only | - | ima2gen_02 | chore(devlog): stop tracking local planning notes |
| 7b181d5797 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat: storyboard mode — UI toggle + prompt injection for image and video |
| 7b3121641c | 2026-05-30 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat: bundle progrok for grok provider |
| 7bbc122ea1 | 2026-04-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | chore(scripts): restore ima2 install scripts to ima2-gen repo |
| 7bbc357337 | 2026-08-23 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(comfy): workflow manager, selector integration and four dictionaries |
| 7d02fd4abf | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(nai): pin the new NovelAI copy and wire its settings CTA |
| 7d06c7b386 | 2026-09-08 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | docs(plan): post-3.14.0 cleanup roadmap (wp0) |
| 7d3f8d01b8 | 2026-09-07 | CODE | REJECT:release-ci | - | ima2gen_02 | fix(release): settle scoped jobs and align sparse output and model readiness |
| 7d94b04198 | 2026-06-01 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | Standardize Grok login manual paste flow |
| 7e504f3263 | 2026-08-25 | CODE | REJECT:release-ci | - | ima2gen_02 | fix(release): give the tarball install the same budget as the baseline install |
| 7ef68258e7 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(nai): give every request-driven lane one NovelAI option contract |
| 7f8e90ff3b | 2026-11-28 | CODE | REJECT:test-only | - | ima2gen_02 | test: time the Windows exit from the spawn, not from the call |
| 7fcbb5b736 | 2026-04-25 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs: add community FAQ hub |
| 8005a92dc8 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(lan): preserve final idle observation and literal token compatibility |
| 807b5ef05e | 2026-09-04 | CODE | COVERED-NOT-CITED | basename-split-slash-only (REF dropped on verification: Normalizes action paths for comparison; no basename ex | coordinator | fix(ci): clear the fast-uri advisory and the Windows action-pin sweep |
| 810f569a74 | 2026-11-21 | CODE | REJECT:ui-only | - | ima2gen_02 | feat(quota-ui): Grok coupons, Grok weekly sources and Codex auto-redeem setting |
| 82949bc0b3 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(cli,mcp): add meta-aggregator policy, custom provider/MCP commands, and 20-tool MCP parity |
| 82f4844e78 | 2026-09-30 | CODE | COVERED | unlink-while-open-ebusy | ima2gen_02 | Tests: retry temp cleanup on Windows locks and give media events 30 s (#350) |
| 8327306599 | 2026-04-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(card-news): improve prompt quality and template registry |
| 841056118b | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(assets): refuse directory trash and validate restore paths before moving files |
| 84f871f29f | 2026-09-05 | CODE | REJECT:test-only | - | ima2gen_02 | test(agy): add exact-head cross-platform artifact gate |
| 857a419392 | 2026-04-22 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | d2(client): reconcile graph pending + cancel inflight on delete |
| 85a365a0f5 | 2026-09-17 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(devlog): archive the shipped grok unit and record the triage outcomes |
| 85ab1a4223 | 2026-08-27 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(release): plan v3.12.0 preview and main deployment |
| 85f28c323c | 2026-04-29 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(delete): use OS trash for soft-deleted assets |
| 863ec72b9c | 2026-04-27 | CODE | REJECT:ui-only | - | ima2gen_02 | feat(ui): add directional node handles |
| 864963eaea | 2026-06-08 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat: replace SSE with single multiplexed WebSocket for generation events |
| 873d4c9402 | 2026-04-22 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | 0.09.1(cli): gen + edit commands wired |
| 877653093e | 2026-04-22 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat: update server, CLI, and add new UI directory |
| 88f89b68a4 | 2026-09-29 | CODE | COVERED | dynamic-import-needs-file-url | ima2gen_02 | fix: pass the runtime tests on Windows and reap a timed-out bundled CLI (#336) |
| 89ffbc8547 | 2026-06-01 | CODE | REF | process-exit-fastfail-0xc0000409 #76 | coordinator | test: allow Windows Node 24 video CLI fatal exit |
| 8a4987ac11 | 2026-09-05 | CODE | REJECT:release-ci | - | ima2gen_02 | fix(ci): resolve artifact output path in step context |
| 8a6dca86a2 | 2026-09-25 | CODE | REJECT:release-ci | - | ima2gen_02 | chore(deps): bump the production-npm group across 1 directory with 5 updates (#280) |
| 8abd67fd08 | 2026-11-21 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(devlog): plan the quota, reset-credit and reset-coupon port |
| 8ae70bd3a0 | 2026-06-02 | CODE | REJECT:test-only | - | ima2gen_02 | ci: skip SIGINT graceful shutdown test on Windows |
| 8b3a46beb2 | 2026-11-26 | CODE | COVERED | unlink-while-open-ebusy | ima2gen_02 | test(media): close the SQLite handle before removing the temp config folder |
| 8bc7f98d0e | 2026-09-29 | CODE | REJECT:release-ci | - | ima2gen_02 | Release: resume an untagged cut and give npm 35 minutes to show a publish (#344) |
| 8cc599afcb | 2026-09-07 | CODE | REJECT:release-ci | - | ima2gen_02 | chore(deps): bump the production-npm group across 1 directory with 4 updates |
| 8df680efd8 | 2026-08-31 | MERGE | REJECT:release-ci | - | ima2gen_02 | Merge pull request #188 from lidge-jun/codex/ui-polish-wp5-gradient-budget |
| 8e440eddcf | 2026-07-16 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(mcp): WP4 — snapshot lifecycle: canonical hashing, bundle pipeline, drift detection |
| 8e6a375b4b | 2026-07-23 | CODE | REJECT:release-ci | - | ima2gen_02 | chore(deps): sharp 0.35.3 + fast-uri 3.1.4 — resolve high-severity audit findings (libvips CVEs, host confusio |
| 8e9c99ee1b | 2026-04-26 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs: update runtime and CLI guidance |
| 8eba9de30f | 2026-06-03 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | build: rebuild grokVideoPlannerPrompt.js from updated .ts source |
| 8f141d2fd5 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(cli): ima2 update with owned-service restart proof and start notices |
| 8f4cdabcaf | 2026-05-16 | DOCS | REJECT:docs-only | - | ima2gen_02 | [agent] docs: close completed devlog plans |
| 8f76b2b54a | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | GPT OAuth: call ChatGPT in process and keep only GPT-6 (luna, sol, astra) (#299) |
| 8fd4a06ea5 | 2026-05-31 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(planner): rewrite system prompts with Grok Imagine best practices |
| 904028a80d | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(video): cancel-aware ffmpeg frame extraction with typed error codes |
| 909290748c | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix: harden provider paths and CLI metadata |
| 916038872e | 2026-06-03 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | docs: make Pages and dev docs feature-centric |
| 92bb04b81e | 2026-05-31 | CODE | COVERED-NOT-CITED | basename-split-slash-only (REF dropped on verification: Fixes slash-sensitive parent-directory suffix, not bas | coordinator | fix: Windows grokProxyLauncher rootDir + test regex alignment |
| 92fae36b45 | 2026-09-05 | CODE | REJECT:test-only | - | ima2gen_02 | test(agy): verify confined reads with adversarial filesystem fixtures |
| 932ef4e654 | 2026-08-19 | CODE | REJECT:repo-specific | - | ima2gen_02 | ci(release): stop re-running the Windows matrix on the stable lane |
| 93ae36112e | 2026-10-02 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(devlog): record the v3.26.1 background hardening release outcome |
| 93c2cdc0ef | 2026-09-01 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(issue-192): record the v3.12.3 promotion and release evidence |
| 94f42fde68 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(test): bind pinned npm and separate concat allocation evidence |
| 959d28d72e | 2026-04-22 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(0.09.1): CLI integration PRD v2 (blockers resolved) |
| 95cdc3dfba | 2026-08-15 | CODE | REJECT:release-ci | - | ima2gen_02 | ci(release): gate stable publishing behind an approval environment (#146) |
| 964afcf8a7 | 2026-07-26 | CODE | REJECT:release-ci | - | ima2gen_02 | ci: separate audit findings from registry outages (WP-A) |
| 9698fc1038 | 2026-04-29 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(cli): full feature parity with server API (#45) |
| 973da1bd0b | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix: restore ima2 exec bit on build and unblock the mobile agent send button |
| 9830cdde13 | 2026-08-16 | CODE | REJECT:repo-specific | - | ima2gen_02 | ci: take Windows off the release path and survive transient gate lookups |
| 985080492c | 2026-10-08 | CODE | REJECT:release-ci | - | ima2gen_02 | build(deps): bump the production-npm group with 4 updates |
| 98c23ebde9 | 2026-11-27 | CODE | REJECT:test-only | - | ima2gen_02 | test(comfy): live progress, targeted cancel, readable rejections and an allow list for remote servers |
| 9908d10bfc | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(jobs): close cursor-zero and busy undo audit boundaries |
| 9935db546b | 2026-04-24 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs: archive node streaming plan |
| 9967e2b62a | 2026-06-05 | DUP | DUP | 39bc586069 | patch-id | refactor: extract shared route helpers and storyboard prefix |
| 99ea029a8e | 2026-10-01 | CODE | REJECT:release-ci | - | ima2gen_02 | build(deps): bump the production-npm group with 5 updates |
| 9a1c62d8ec | 2026-08-14 | CODE | REJECT:release-ci | - | ima2gen_02 | fix(release): run provider-registry tests after the server build |
| 9b2e288bf8 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(grok-login): tolerate transient device-poll failures, report a gone session (#311) |
| 9b4302d080 | 2026-10-01 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(devlog): record the v3.26.0 auto-update release outcome |
| 9b663856d9 | 2026-06-03 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | Grok planner: professional context frame + dialogue language preservation |
| 9c0e70a283 | 2026-08-13 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(devlog): plan the doctor extension and frontend E2E phases |
| 9c30803454 | 2026-10-15 | CODE | REJECT:release-ci | - | ima2gen_02 | build(deps): bump the production-npm group with 7 updates |
| 9d4383dcbd | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(nodes): support ordered image parents and CLI graph roundtrips (#259) |
| 9d535e2891 | 2026-06-02 | CODE | REJECT:ui-only | - | ima2gen_02 | feat(ui): add skeleton shimmer to SidebarHistory (prompt studio layout) |
| 9da23de94b | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(providers): central capability registry drives ids, models, and limits |
| 9e91d09ae4 | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(wp08c): fold catalog boundary and mock-wiring audit findings |
| 9f15e6a410 | 2026-09-06 | CODE | REJECT:test-only | - | ima2gen_02 | test(ui): close native error oracle blind spot after independent review |
| 9f2913e6e0 | 2026-08-14 | CODE | REJECT:release-ci | - | ima2gen_02 | chore(deps-dev): bump dev types and tsx (supersedes #140, #143) (#144) |
| 9f3a54947c | 2026-07-19 | CODE | REF | path-case-sensitive-map #68 | coordinator | test(ci): surface child stderr in Windows-failing CLI assertions; realpath both sides of temp-ref compare |
| 9fa06ec020 | 2026-04-28 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs: update planning lanes for canvas and ComfyUI |
| 9feac1a326 | 2026-06-02 | CODE | REJECT:release-ci | - | ima2gen_02 | ci: add install script sync check + pages trigger for scripts/ |
| a00812e14c | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(providers): add ProviderAdapter v1 with MiniMax as reference (#150) |
| a013f8f596 | 2026-11-14 | CODE | REJECT:test-only | - | ima2gen_02 | test(i18n): match agent progress labels on Windows paths |
| a14cdd7f49 | 2026-05-31 | CODE | COVERED | spawn-npm-enoent-einval | ima2gen_02 | fix(windows): use shell:true for OAuth proxy spawn (same fix as grok) |
| a1d1ef83d5 | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(88api): record video submits in a durable ledger so a request id is never submitted twice and task ids sur |
| a22eef6b65 | 2026-11-27 | CODE | REJECT:test-only | - | ima2gen_02 | fix(L8): media studio open --no-open keeps the CLI contract test off powershell on Windows |
| a23e99fc67 | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | docs(88api): lock provider lane roadmap and diff-level phase plans |
| a286b48c7c | 2026-09-05 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(google): revalidate reference parity and bound native lifetime plan |
| a2e6803925 | 2026-05-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | docs: add empty response support bundle |
| a301602c79 | 2026-07-16 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(quota): read Grok weekly credits |
| a3d9e562d8 | 2026-07-10 | CODE | REJECT:test-only | - | ima2gen_02 | [agent] test: align stale contract assertions with current Grok video/planner prompt strings |
| a4d9652b1b | 2026-09-30 | CODE | REF | atomic-rename-loses-to-scanner #76 | coordinator | fix(update): retry version.json renames on Windows and make update tests path-portable |
| a574e4f85d | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(windows): resolve native fixture boundaries without weakening guards |
| a5812b0d71 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(storage): confine existing canvas and node reads to canonical storage |
| a5bbaf61c5 | 2026-09-08 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | docs(xai): re-measure the Grok Imagine spec and plan the resync |
| a5c1638c8e | 2026-07-14 | CODE | REJECT:ui-only | - | ima2gen_02 | Revert "feat(ui): chrome-text logo + outline IMA2 wordmark + sidebar logo gradient" |
| a66306d303 | 2026-11-21 | CODE | REJECT:refactor | - | ima2gen_02 | refactor(quota): split quota providers out of the route |
| a67eea6eb1 | 2026-09-05 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(google): close cleanup barriers and artifact verification plan gaps |
| a6aa487f29 | 2026-09-05 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(video): revalidate bounded streaming and isolated caller verification |
| a83852d1a7 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(nodes): validate output formats before provider work and persistence |
| a852692617 | 2026-05-31 | CODE | REJECT:repo-specific | - | ima2gen_02 | fix(grok): default to --manual-paste for login (most reliable cross-platform) |
| a9be0310eb | 2026-08-23 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(comfy): CLI workflow subcommands |
| a9ee73fe4c | 2026-04-23 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(cli): centralized codex auth detection with keyring + WSL awareness |
| aa4543393a | 2026-05-06 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs: refresh structure/ + README for v1.1.10 features (#51) |
| aa958fbddb | 2026-12-03 | CODE | REJECT:release-ci | - | ima2gen_02 | chore(deps): bump the production-npm group across 1 directory with 4 updates |
| aac3829b86 | 2026-09-07 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(release): revalidate merge and published artifact delivery plan |
| aaf2e91216 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(errors): preserve provider error codes through server normalization |
| ab2c591658 | 2026-08-25 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(nai): fold A-phase audit blockers into the roadmap |
| ab8ad21c23 | 2026-09-25 | CODE | REJECT:release-ci | - | ima2gen_02 | Ship Windows and Linux desktop releases alongside macOS (#306) |
| abd5c99575 | 2026-10-02 | CODE | REJECT:ui-only | - | ima2gen_02 | desktop: per-window renderer recovery, reload killed renderers |
| abe7d52b51 | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs(jobs): fold lifecycle and native stream audit blockers |
| ac5ebc2e08 | 2026-08-23 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(comfy): adapter runtime that submits, polls, downloads and cancels |
| aca964e0d1 | 2026-09-06 | CODE | COVERED | unlink-while-open-ebusy | ima2gen_02 | test(agent): stop the owned queue worker before database teardown |
| accf797062 | 2026-04-29 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(ts): phase 0+ tsconfig overlays, ts toolchain, express.d.ts1 |
| ad2e0a14f7 | 2026-08-27 | CODE | REJECT:release-ci | - | ima2gen_02 | fix(ci): align nested publish timeout budgets |
| adcc4a15a0 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat: strengthen storyboard prompts with production-grade rules |
| adce33b613 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | docs(devlog): archive completed work units |
| adf53618d1 | 2026-06-03 | CODE | REJECT:ui-only | - | ima2gen_02 | fix(site): copy install scripts from the hero one-click dropdown |
| ae22f7e0ef | 2026-06-02 | CODE | REJECT:ui-only | - | ima2gen_02 | feat(ui): video settings — planner model + reasoning effort + stronger storyboard |
| ae27add039 | 2026-04-30 | DOCS | REJECT:docs-only | - | ima2gen_02 | docs: refresh active planning index |
| af0d30d42e | 2026-04-24 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(storage): migrate legacy generated assets safely |
| af2282de6f | 2026-11-28 | MERGE | REJECT:release-ci | - | ima2gen_02 | Merge pull request #540 from lidge-ai/test/open-directory-exit-timing |
| afa871bb95 | 2026-04-28 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat: add multimode sequence generation |
| b010ec53f3 | 2026-10-09 | CODE | REJECT:ui-only | - | ima2gen_02 | [agent] docs(site): move Pages to custom domain ima2gen.com |
| b05f34bdee | 2026-09-23 | CODE | REJECT:release-ci | - | ima2gen_02 | Skip the release shell simulation without a POSIX shell (#263) |
| b06098f0c7 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(update): cached npm registry check, update routes and server scheduler |
| b0ea15ff0d | 2026-06-24 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(agy): harden artifact fallback — symlink guard + test coverage |
| b160e372cd | 2026-09-06 | CODE | REJECT:test-only | - | ima2gen_02 | test(windows): observe MCP boundaries in its failing suite context |
| b16abc9397 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(testing): isolate emitted app fixtures and own their lifecycle |
| b1b9b46c8b | 2026-09-30 | CODE | COVERED | unlink-while-open-ebusy | ima2gen_02 | test(edit): retry the masked-edit temp cleanup on Windows locks |
| b1e2b285ea | 2026-04-23 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | feat(dev): VITE_IMA2_DEV build flag + scripts/dev.mjs runner |
| b210f105b8 | 2026-04-25 | CODE | REJECT:test-only | - | ima2gen_02 | test: harden windows CI smoke paths |
| b248b333c0 | 2026-04-26 | CODE | REJECT:docs-only | - | ima2gen_02 | fix(pages): connect FAQ from header + render code blocks properly |
| b355a4ee49 | 2026-11-21 | CODE | REJECT:test-only | - | ima2gen_02 | test: expose reset and billing final review regressions |
| b36e83b00e | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | build: recompile server JS with Grok billing support |
| b4570ad850 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix: respect last-saved Gemini auth mode (apikey vs vertex) |
| b57b88ffd9 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | ima2gen_02 | fix(lan): retain accepted extension tracking and CLI error contracts |
| b5c8c2717e | 2026-06-02 | CODE | REJECT:docs-only | - | ima2gen_03 | docs(site): update GitHub Pages for v1.1.22 |
| b670c66308 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(video): research-backed planner prompt rewrite — shot architecture, motion-first, anti-slop, model-aware |
| b6f85d4035 | 2026-11-27 | CODE | REJECT:test-only | - | ima2gen_03 | test(comfy): the fake server never listens on a port fetch refuses |
| b7310f0708 | 2026-06-03 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs: RCA — gallery focus → white-screen (no load) investigation |
| b7d597a22a | 2026-09-05 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(release): v3.13.1 audit synthesis and deployment evidence |
| b8cba34e4f | 2026-09-06 | CODE | REJECT:test-only | - | ima2gen_03 | test(security): distinguish canonical video rejection from container errors |
| b968cc58a2 | 2026-05-31 | CODE | REJECT:repo-specific | - | ima2gen_03 | fix(windows): use absolute path to progrok binary instead of PATH lookup |
| b9e8737258 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(cli): make the star prompt an explicit Yes/No choice |
| ba44b1ba6e | 2026-04-25 | CODE | REJECT:docs-only | - | ima2gen_03 | docs: refresh readme and api guide |
| ba5b1c7334 | 2026-09-07 | CODE | REJECT:release-ci | - | ima2gen_03 | fix(release): preserve provider auth and verify installed artifact UI |
| bb85ab8012 | 2026-07-26 | CODE | REJECT:release-ci | - | ima2gen_03 | ci: fail closed when the audit tally is unreadable (WP-A audit fixes) |
| bb92793bdc | 2026-06-01 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix: validate video subcommand timeouts early |
| bb9c40bd84 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(agy): consume trusted receipts and verify native lifecycle |
| bbec548654 | 2026-07-13 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs: massive diff-level expansion of all phase docs (010-080) — 7857 lines total |
| bc38aead64 | 2026-11-26 | MERGE | REJECT:already-covered-elsewhere | - | ima2gen_03 | Merge pull request #445 from lidge-ai/fix/sume-parity-windows-cleanup |
| bc573d7edd | 2026-05-29 | CODE | REJECT:docs-only | - | ima2gen_03 | feat(site): add developer docs site shell + English pages |
| bc8631ffbb | 2026-05-26 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs: note SecretDNS Windows network interference |
| bca5aa8eda | 2026-04-22 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | chore: gitignore ui/dist and tsbuildinfo |
| bca893e888 | 2026-09-05 | CODE | REJECT:test-only | - | ima2gen_03 | test(selection): preserve append-only registry indices without freezing its tail |
| bcba13c938 | 2026-07-14 | CODE | REJECT:ui-only | - | ima2gen_03 | feat(ui): chrome-text logo + outline IMA2 wordmark + sidebar logo gradient |
| bcd047656f | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(inputs): confine metadata reads and preserve URL data boundaries |
| bcd765dc4b | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs: require private atomic config migration before credential writes |
| bd9e093d91 | 2026-09-09 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(grok): grokAuthHomeDir lives on RuntimeContext, not the derived route type |
| bef2deb55e | 2026-06-25 | CODE | REJECT:release-ci | - | ima2gen_03 | fix(ci): write clean .npmrc for OIDC trusted publish |
| bf04185762 | 2026-08-31 | CODE | REJECT:test-only | - | ima2gen_03 | test: bound local-action discovery with a realpath containment check |
| c00d393fb4 | 2026-04-25 | CODE | REJECT:test-only | - | ima2gen_03 | test: add package smoke manifest check |
| c062e5caba | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix: add agy error codes to frontend error display |
| c138e5cc7f | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | desktop: recover update handoff failures without losing the updater |
| c1b9a5a6de | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(cli): answer --help in grok subcommands before any side effect |
| c1e5620ec8 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(quota): resolve codex usage through the shared session store + lane-scope the sidebar model list (#314) |
| c1fb1b5d13 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(ui/e2e): fixtures for the reads destinations make after mounting; a refused read is named |
| c2566e4e88 | 2026-09-30 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(devlog): plan auto-update and update indicators |
| c39da88eae | 2026-09-05 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs: lock production-readiness roadmap and stacked delivery contracts |
| c3fa674e2d | 2026-07-26 | CODE | REJECT:test-only | - | ima2gen_03 | test: MCP Tier 1 golden harness (WP10) |
| c425e8f7ec | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(grok): remove the progrok proxy, its supervisor, config, and vendored tarball |
| c481e8e2b0 | 2026-06-04 | DOCS | REJECT:docs-only | - | ima2gen_03 | [agent] docs(ima2): 9-panel storyboard workflow with black Panel 1 lead-in |
| c4851eb4b3 | 2026-08-13 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(devlog): plan the core contract phases 040, 050, and 060 |
| c5784b86c5 | 2026-08-19 | CODE | REJECT:repo-specific | - | ima2gen_03 | ci(release): create-github-release must tolerate the skipped Windows matrix |
| c5d6a858f2 | 2026-11-21 | CODE | REJECT:test-only | - | ima2gen_03 | test: cover quota source and reset fence regressions |
| c619f530cb | 2026-09-08 | CODE | REJECT:docs-only | - | ima2gen_03 | docs: archive 260905 production-readiness unit and cut CHANGELOG 3.14.0 |
| c74bba753d | 2026-08-31 | CODE | REJECT:test-only | - | ima2gen_03 | test: accept manifests with nothing external to pin |
| c7cb07bc64 | 2026-04-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(pages): add GitHub Pages deployment workflow and Astro site |
| c92cec16df | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(workflows): add ffmpeg probe, frame, audio mux and concat ops |
| c9987a65f2 | 2026-09-08 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(nai): expose V5 battery quota lane and split 402 into usage-exhausted (#193) |
| c9c61d1ddc | 2026-11-26 | DUP | DUP | 4120860379 | patch-id | Test studio fake and handle split SSE line endings |
| c9e32aaf3c | 2026-07-18 | CODE | REJECT:ui-only | - | ima2gen_03 | feat(ui): Extend via sourceVideoId + SSE lifecycle + videoLineage history (higgsfield 100) |
| c9efb74578 | 2026-09-26 | CODE | REJECT:docs-only | - | ima2gen_03 | docs(devlog): roadmap for PR #325 polish, merge, and v3.23.0 release |
| ca18d28d7f | 2026-09-29 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(oauth): back off and retry per-minute rate limits on the GPT OAuth image lane |
| ca695f8170 | 2026-08-26 | CODE | REJECT:docs-only | - | ima2gen_03 | docs: archive 17 completed devlog units to _fin |
| cb1fdf8df0 | 2026-05-29 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(metadata): persist elapsed + reasoningEffort across reload (#79) |
| cb6d862993 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(providers): put Atlas Cloud behind ProviderAdapterV1 (#150 phase 2) |
| cbbf5ba169 | 2026-05-31 | CODE | REJECT:docs-only | - | ima2gen_03 | docs: video provider expansion research + rebuild grok.js |
| cc304e8025 | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(wp12): record scoped implementation and asynchronous verification |
| ccee62c966 | 2026-11-27 | CODE | REJECT:test-only | - | ima2gen_03 | test(kit): check vendor SVG logos in Node, without Python |
| ce0cf8c098 | 2026-09-17 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(devlog): record the v3.16.1 release receipt |
| cefd6d3b44 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(cli): reject unknown generation options before execution |
| cf152b8434 | 2026-05-31 | CODE | COVERED-NOT-CITED | oss-native-arg-quoting (REF dropped on verification: Changes cmd.exe argument quoting; no PowerShell native ar | coordinator | fix: video phase persisted server-side + Windows grok login quoting fix |
| cf40b2dd2b | 2026-07-10 | CODE | REJECT:test-only | - | ima2gen_03 | fix(test): update video adapter assertions for rewritten planner prompt |
| cf6de6d601 | 2026-09-29 | CODE | REJECT:release-ci | - | ima2gen_03 | Release: survive a moving dev, push the desktop tag from release.mjs, add resume (#341) |
| d066ab30df | 2026-07-19 | CODE | COVERED | process-exit-fastfail-0xc0000409 | ima2gen_03 | fix(cli): manual abort timers cleared after fetch — lingering AbortSignal.timeout handle raced process.exit on |
| d093eeafc8 | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(studios): add higgs studio shell, video and image screens |
| d0bb6daeb4 | 2026-05-31 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(grok): auto-fallback to device-code flow when browser login fails |
| d1195b0ba4 | 2026-05-29 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(site): add Korean developer docs pages |
| d170a720d7 | 2026-09-05 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(agy): fold Windows and fixture graph audit blockers |
| d1f16e9303 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(oauth): bound image jobs with one shared deadline |
| d2114cfc3c | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | chore: wire resolveMediaRegistry into media routes and sync docs/inventory |
| d222cc3d6c | 2026-07-25 | DOCS | REJECT:docs-only | - | ima2gen_03 | devlog: 260725_structured_filename roadmap (v3, 4-round Sol audit PASS) |
| d22c0a19d1 | 2026-09-06 | CODE | REJECT:test-only | - | ima2gen_03 | test(windows): correct portable contracts and isolate remaining CI failures |
| d271bab9f7 | 2026-09-05 | CODE | REF | atomic-rename-loses-to-scanner #76 | coordinator | fix(test): honor Node22 mock exports and Windows rename barriers |
| d2dfbe4a34 | 2026-06-01 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs: define video continuity workflow spec |
| d2fe420cd6 | 2026-08-13 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(devlog): archive the closed issue/PR unit and open the maturity roadmap |
| d3ce914eef | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(testing): bind fixture UI builds to source and output receipts |
| d3f5a49986 | 2026-11-27 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(comfyui): media nodes for image, video and audio with a budget check, progress and cancel; Registry packa |
| d447a21ad5 | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | Add sourced studio vendor logo assets |
| d4876da99e | 2026-08-31 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(wp10): record stable release v3.12.2 evidence |
| d4e9068ea3 | 2026-04-23 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | fix: handle Windows npx spawn EINVAL |
| d5a8454cc4 | 2026-06-21 | DOCS | REJECT:docs-only | - | ima2gen_03 | chore(devlog): move 19 completed plans to _fin, clean empty groups |
| d6312524f5 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix: avoid injection-like agy pipeline prompt |
| d68aa0cf8f | 2026-07-14 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | Bundle zod in global installs |
| d6ea1ccc5f | 2026-04-27 | CODE | COVERED-NOT-CITED | split-n-leaves-cr (REF dropped on verification: Makes a source regex CRLF-tolerant; no split leaving carriage  | coordinator | test: support windows line endings in controls contract |
| d7879e3375 | 2026-07-16 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(mcp): WP3 — MCP runtime: OAuth 2.1 connection manager + routes |
| d821d51e8b | 2026-08-13 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(devlog): add the maturity-roadmap research docs with a verified claim ledger |
| d891d65260 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | desktop: share one bounded stop per server child |
| d8c43c11c5 | 2026-04-29 | CODE | REJECT:test-only | - | ima2gen_03 | test(canvas): make cleanup contract windows-safe |
| d91a2ee207 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat: add Gemini (agy) provider via Antigravity CLI |
| d9670b302a | 2026-08-23 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(structure): record the ComfyUI provider lane in the SoT and close the unit |
| d98d8450d1 | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(grok): upgrade to grok-imagine-image-2.0 and grok-4.6 planner |
| d9af084ed0 | 2026-11-27 | CODE | REJECT:docs-only | - | ima2gen_03 | docs(comfyui): sending a workflow to ima2; contract for the menu entry and its route |
| d9da188d8a | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(auth): OpenCodex-style login status across CLI, doctor, and API (#275) |
| da1ab0510c | 2026-05-31 | CODE | REJECT:release-ci | - | ima2gen_03 | ci: run package-install smoke + CLI smoke on all OS/node matrix |
| da830b7d5e | 2026-06-02 | CODE | REJECT:docs-only | - | ima2gen_03 | docs(site): add one-click install guide to quickstart and homepage |
| dbb028ac9a | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(88api): add 88API provider lane registry, keys, base URL and image transport |
| dbd92c4266 | 2026-09-26 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(devlog): record PR #325 review outcome and polish dispositions |
| dbf4b588cb | 2026-08-23 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(comfy): register the comfy provider lane and its workflow store |
| dd2b8b220d | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | chore(lint): add ESLint flat config with type-aware typescript-eslint (#293) |
| de67510c09 | 2026-08-21 | CODE | REJECT:docs-only | - | ima2gen_03 | docs(devlog): roadmap for ima2 stop + ima2 service commands |
| def2b7733d | 2026-07-14 | CODE | REJECT:release-ci | - | ima2gen_03 | fix(release): create GitHub Releases from OIDC publish |
| df970ccf60 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(ui): add Codex quota bars and Grok usage link to settings |
| dfdb03ea66 | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(mcp): unlock Higgsfield adapter for execution — generate_image/generate_video via job_status poll, regist |
| dff48e6a50 | 2026-05-31 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs: add Contributors section — credit @aorying and all contributors |
| e1828b4348 | 2026-06-03 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs: AGY Windows cross-platform research and inventory |
| e1b1735be6 | 2026-06-25 | CODE | REJECT:release-ci | - | ima2gen_03 | fix(ci): remove registry-url from publish workflow for OIDC auth |
| e1b4376256 | 2026-05-31 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat: add grok video adapter with contract tests |
| e234080248 | 2026-05-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix: harden responses empty diagnostics |
| e2d63fca5a | 2026-06-21 | DOCS | REJECT:docs-only | - | ima2gen_03 | chore: repo housekeeping — branch cleanup, devlog sync, future work triage |
| e2db76cf4d | 2026-10-04 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs: preserve canonical job timeout across retry consumers |
| e31e30bfa9 | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(wp09): fold nine independent audit blockers |
| e32242e749 | 2026-06-03 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs: drop version-listing What's New section from README |
| e38e67734a | 2026-08-14 | CODE | REJECT:release-ci | - | ima2gen_03 | chore(deps-dev): bump the development-npm group across 1 directory with 3 updates (#141) |
| e4c89c6bf9 | 2026-06-25 | CODE | REJECT:release-ci | - | ima2gen_03 | fix(ci): restore registry-url, clear NODE_AUTH_TOKEN for OIDC publish |
| e565ce8ac8 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(cli): ima2 service — launchd/systemd background service management |
| e593529e90 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(quota): Codex windows, credits, reset credits and a fenced redeem ledger |
| e59b654948 | 2026-04-23 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | 0.09.2: address codex audit follow-ups (W2/L1/T1) |
| e62fd89d3f | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(release): per-step subprocess deadlines with tree-owning async runner |
| e66751d074 | 2026-05-31 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(grok): sync grok.js with grok.ts (bin/ excluded from tsc build) |
| e67f0d6b66 | 2026-04-24 | CODE | REJECT:repo-specific | - | ima2gen_03 | fix(storage): broaden legacy generated path discovery |
| e711121aff | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(agy): confine artifact reads and bind cleanup to file identity |
| e8240ff350 | 2026-06-01 | CODE | REJECT:test-only | - | ima2gen_03 | test: make grok proxy auth fixture windows-safe |
| e835a5f7ff | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(jobs): close verified lifecycle phase and record remaining gates |
| e83e6b46df | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(video): extend audit round 2/3 — tombstone opt-in, admission meta, fail-closed sidecar, stream module spli |
| e8d58da3b8 | 2026-04-29 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(ts): phase 6 test infra, package files, gitignore, structure docs |
| e93c81b4d8 | 2026-10-01 | CODE | REF | kill-hits-one-pid-or-the-whole-tree #76 | coordinator | desktop: repair background mode and update-install handoff on Windows |
| e9564d1ac8 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | harden(stop/service): honor the kill doctrine everywhere the review found it bypassed |
| e9747cc456 | 2026-09-29 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | Site: add a desktop app section with one-click download right after the hero (#342) |
| e9cd2c5817 | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(wp12): bound integrated delivery to product fixes and required proof |
| e9cd7a7dc3 | 2026-09-08 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(plan): fold audit round 1 blockers into 010-050 |
| eb3b20c3cc | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(jobs): record recovery ownership and build evidence |
| eba67ec483 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | desktop: integrated title bar + collapsible sidebar (Codex-style) (#325) |
| ebdffc2de5 | 2026-11-27 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(kit): a job read back after it succeeded reports progress 1 (Windows-timing flake in fake.test) |
| ec57af70c1 | 2026-08-14 | CODE | REJECT:test-only | - | ima2gen_03 | fix(tests): stop the clock deciding the MCP job ordering cases |
| ec68312791 | 2026-04-26 | CODE | REJECT:docs-only | - | ima2gen_03 | docs(release): clarify closeout readiness |
| ec74c67fd7 | 2026-10-02 | CODE | NEW | windows-sigterm-skips-handler #65 | coordinator | server: run the shutdown routine directly from /api/admin/stop |
| ec8ed9d14d | 2026-04-22 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat: compact option buttons and add phone-friendly size presets |
| eca4221249 | 2026-11-27 | CODE | REJECT:test-only | - | ima2gen_03 | test: quote the path for cmd |
| ecb1203212 | 2026-09-06 | CODE | REJECT:test-only | - | ima2gen_03 | test(windows): measure MCP cold-process failure rate with required build |
| ecf2632d4d | 2026-06-02 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(ko): add one-click install and update sections to Korean README |
| ed05621f77 | 2026-08-23 | CODE | REJECT:docs-only | - | ima2gen_03 | docs(devlog): ComfyUI provider lane roadmap with live protocol evidence |
| ed1e7d1abd | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(nai): register the NovelAI provider lane and its key plumbing |
| f0132efaf3 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(agy): preserve rejected-path precedence and document read boundary |
| f051f25e41 | 2026-06-21 | DOCS | REJECT:docs-only | - | ima2gen_03 | chore(devlog): organize _plan — orphan files, completed→_fin, topic groups |
| f07542bbbf | 2026-06-02 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs: production-ready v1.1.22 release notes + feature documentation |
| f0990feab4 | 2026-09-29 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat: background runtime, runtime status/stop contracts and desktop takeover (#335) |
| f15114ff3f | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(quota-ui): Codex credits, reset credits and redeem confirmation |
| f1baeea8f6 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | Add Electron desktop shell with signed/notarizable macOS packaging (#255) |
| f1c0dc198f | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(studios): add studio kit typed client |
| f1e815bd13 | 2026-10-03 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs: plan issue and PR release train |
| f2b60b6476 | 2026-09-05 | CODE | REJECT:test-only | - | ima2gen_03 | test(agy): preserve Windows SystemRoot and require startup control |
| f300fa56cc | 2026-10-02 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(devlog): plan background-mode hardening review fixes for #365 |
| f327f9c967 | 2026-09-06 | CODE | REJECT:refactor | - | ima2gen_03 | fix(install): preserve user processes and verify offline runtime before launch |
| f33ecda39e | 2026-11-28 | CODE | REJECT:test-only | - | ima2gen_03 | test: an unreadable PATH entry is not a test failure |
| f385a5a03d | 2026-08-31 | CODE | REJECT:ui-only | - | ima2gen_03 | fix(ui): consolidate shimmer gradient, prune decorative gradients, use paper tokens |
| f43fe67a0f | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(install): map runtime inventory proof to the existing pack manifest |
| f44e1bb0e0 | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(media): add media registry, runner, /api/media, workflows, studio mount and adapter-derived keys |
| f490a80b3b | 2026-06-24 | CODE | REF | pathext-bare-name-enoent #76 | coordinator | Fix agy binary resolution for server PATH |
| f499fc7d73 | 2026-09-05 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(release): record v3.13.1 close-out outcomes |
| f4eff44464 | 2026-04-27 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix: surface upstream validation errors |
| f4f2c5e89f | 2026-11-14 | MERGE | REJECT:already-covered-elsewhere | - | ima2gen_03 | Merge pull request #423 from lidge-ai/codex/261114-i18n-test-windows-paths |
| f4fd0f4aa2 | 2026-06-21 | DOCS | REJECT:docs-only | - | ima2gen_03 | chore(devlog): remove stale _plan entries already moved to _fin |
| f55906630d | 2026-09-06 | CODE | REJECT:test-only | - | ima2gen_03 | test(wp09): gate app journeys behind owned native isolation probes |
| f57db7c47b | 2026-08-27 | CODE | REJECT:release-ci | - | ima2gen_03 | chore(deps): bump the production-npm group across 1 directory with 2 updates |
| f5a3f340b2 | 2026-05-15 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(gallery): restore viewer focus after delete |
| f6cdb8bca6 | 2026-08-14 | CODE | REJECT:test-only | - | ima2gen_03 | fix(tests): give MCP job recovery room on slow Windows runners |
| f6e4ee58ca | 2026-09-06 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(wp11): reconcile lean scope and Pages metadata contract |
| f71095843d | 2026-04-24 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | fix(0.09.7): propagate REF_* codes from route prechecks and map to toast |
| f72e10e1c7 | 2026-09-27 | CODE | REJECT:ui-only | - | ima2gen_03 | fix(desktop): integrate the top bar on Windows via titleBarOverlay (#331) |
| f732653022 | 2026-08-19 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(devlog): record the live v2.17.6 measurement of the tree-identity fast path |
| f736cbd3b4 | 2026-09-06 | CODE | REJECT:release-ci | - | ima2gen_03 | fix(ci): isolate PR UI checks while preserving the required aggregate gate |
| f7a0c9d8fd | 2026-04-26 | CODE | REJECT:refactor | - | ima2gen_03 | chore(scripts): drop duplicate installers from image_gen |
| f83db0bff6 | 2026-10-29 | CODE | REJECT:release-ci | - | ima2gen_03 | build(deps): bump the production-npm group across 1 directory with 8 updates |
| f844bf9569 | 2026-09-30 | MERGE | REJECT:already-covered-elsewhere | - | ima2gen_03 | Merge pull request #357 from lidge-ai/codex/260930-update-windows |
| f894de7d66 | 2026-11-28 | MERGE | REJECT:already-covered-elsewhere | - | ima2gen_03 | Merge pull request #522 from lidge-ai/test/windows-host-failures |
| f8b787dc3c | 2026-06-03 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | Fix image metadata fallback leakage |
| f9088c3a68 | 2026-11-21 | CODE | REJECT:test-only | - | ima2gen_03 | test: pin the GPT-6.x lineup and legacy migration (failing first) |
| f914990934 | 2026-08-31 | CODE | REJECT:docs-only | - | ima2gen_03 | docs(vectorize): diff-level roadmap for raster-to-vector asset export |
| f97c209a07 | 2026-11-13 | CODE | REJECT:release-ci | - | ima2gen_03 | ci(release): trigger stable releases from dev |
| fa2f2d3e21 | 2026-07-10 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | [agent] fix: restore Windows OAuth after global updates |
| fae494f94e | 2026-09-06 | CODE | REJECT:test-only | - | ima2gen_03 | test(wp12): retain isolated history checks and record path repair evidence |
| fb31dbb7b6 | 2026-05-06 | CODE | COVERED-NOT-CITED | explorer-exits-one (REF dropped on verification: Fixes Explorer argument quoting, not its nonzero success exit | coordinator | fix(storage): open windows gallery folder path |
| fc3057b683 | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(nai): make the NovelAI lane selectable end-to-end in the UI |
| fd24adf6bd | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(install): bind Windows and Pages verification to release source |
| fdc875930e | 2026-07-19 | CODE | COVERED | process-exit-fastfail-0xc0000409 | ima2gen_03 | fix(cli): exit via exitCode + marker unwind instead of process.exit — Windows Node 24 libuv UV_HANDLE_CLOSING  |
| feece59401 | 2026-09-06 | CODE | REJECT:test-only | - | ima2gen_03 | test(windows): trace the isolated MCP timeout without widening diagnostics |
| ff1920ed96 | 2026-09-05 | DOCS | REJECT:docs-only | - | ima2gen_03 | docs(wp03): lock audited execution and verification contracts |
| ff1c446e40 | 2026-04-25 | CODE | REJECT:test-only | - | ima2gen_03 | test: add package install smoke |
| ff89f30cb6 | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | ima2gen_03 | feat(nai): route the NovelAI lane through the server pipelines |

## ima2-gen pull requests and issues

Every PR and issue whose title matches the Windows token set or carries a windows label (gh-listing.sh).

| item | state | disposition | case / note | decided-by | title |
|---|---|---|---|---|---|
| pr #540 | MERGED | SEE af2282de6f | REJECT:release-ci - | merge commit | test: time the Windows early exit of openDirectory from the spawn |
| pr #522 | MERGED | SEE f894de7d66 | REJECT:already-covered-elsewhere - | merge commit | test: host conditions that failed on Windows: unreadable PATH entries, a shared temp file, fs.consta |
| pr #456 | MERGED | SEE 73abf91252 | REJECT:release-ci - | merge commit | fix(cli): media studio open --no-open; keep Windows CI off powershell |
| pr #452 | MERGED | SEE 31ec3b4994 | REJECT:already-covered-elsewhere - | merge commit | test(web): close SQLite before removing temp config folders (Windows EBUSY) |
| pr #451 | MERGED | SEE 14f268dffa | REJECT:already-covered-elsewhere - | merge commit | fix(workflows): allowed-folder check before the file lookup (Windows dev CI) |
| pr #445 | MERGED | SEE bc38aead64 | REJECT:already-covered-elsewhere - | merge commit | test(media): close SQLite before removing temp config folders (Windows EBUSY) |
| pr #423 | MERGED | SEE f4f2c5e89f | REJECT:already-covered-elsewhere - | merge commit | test(i18n): match agent progress labels on Windows paths |
| pr #365 | MERGED | SEE 62aa648b0a | REJECT:release-ci - | merge commit | desktop: repair background mode and update-install handoff on Windows |
| pr #357 | MERGED | SEE f844bf9569 | REJECT:already-covered-elsewhere - | merge commit | Fix update tests and version.json writes on Windows |
| pr #350 | MERGED | SEE 82f4844e78 | COVERED unlink-while-open-ebusy | merge commit | Tests: retry temp cleanup on Windows locks and give media events 30 s |
| pr #336 | MERGED | SEE 88f89b68a4 | COVERED dynamic-import-needs-file-url | merge commit | fix: pass the runtime tests on Windows and reap a timed-out bundled CLI |
| pr #331 | MERGED | SEE f72e10e1c7 | REJECT:ui-only - | merge commit | fix(desktop): integrate the top bar on Windows via titleBarOverlay |
| pr #312 | MERGED | SEE 28386b948b | REJECT:no-windows-mechanism - | merge commit | fix(desktop): route Windows/Linux Edit menu shortcuts to the focused view |
| pr #306 | MERGED | SEE ab8ad21c23 | REJECT:release-ci - | merge commit | Ship Windows and Linux desktop releases alongside macOS |
| pr #290 | MERGED | SEE 11f2bf7a3f | REJECT:product-feature - | merge commit | desktop: Windows/Linux tray popup (opencodex-style), ICO icons, update badge, XDG autostart |
| pr #111 | MERGED | SEE 61a6dd2ebc | REF native-stderr-errorrecord #76 | merge commit | Fix Windows installer npm handling |
| pr #1 | MERGED | SEE d4e9068ea3 | REF spawn-npm-enoent-einval #76 | merge commit | fix: handle Windows npx spawn EINVAL |
| issue #422 | CLOSED | REJECT:repo-specific | - | gh lane | Flaky on Windows: card-news-template migrate fails with duplicate column name style_sheet |
| issue #110 | CLOSED | COVERED | native-stderr-errorrecord | gh lane | Windows installer aborts before completing on npm lock-path and warning handling |
| issue #91 | CLOSED | COVERED | unlink-while-open-ebusy | gh lane | fix: Ctrl+C on Windows leaves file locks (EBUSY on npm update) |
