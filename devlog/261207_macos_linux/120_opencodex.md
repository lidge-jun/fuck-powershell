# lidge-jun/opencodex coverage (261207 macOS/Linux mining)

One row per candidate commit, then one row per macOS/Linux-titled pull request or issue.
Dispositions: NEW <case> #PR (case added this round), REF <case> #PR (commit or PR/issue cited on that case),
COVERED <case> (mechanism owned by that case; this row not cited), COVERED-NOT-CITED <case> (proposed as a citation,
dropped because it does not show the mechanism), REJECT:<reason>, DUP <sha> (same patch-id), SEE <sha> (a PR whose merge
commit carries the decision). decided-by: analyst lane, patch-id, auto, merge commit, or coordinator (every NEW/REF row
was resolved by the coordinator against the final case files).

Commit totals: 3231 rows; REJECT 3090, COVERED-NOT-CITED 57, DUP 28, REF 21, COVERED 18, NEW 17.

| sha | date | class | disposition | case / note | decided-by | subject |
|---|---|---|---|---|---|---|
| 000abfce0f | 2026-09-24 | CODE | REJECT:test-only |  | lidge-jun_opencodex_01 | test(server): stop the sideband ceiling proxy before afterEach removes its home (#5747) |
| 000c0f1be6 | 2026-09-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(providers): close the Devin rekey host window and diagnose Antigravity quota blocks (#4575) |
| 00139c1bc9 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(combos): revalidate cooldown waits and reject malformed quota evidence (#3614) |
| 0029ef4df7 | 2026-09-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): close the model-picker ladder unit (#4494) |
| 0033ede1cf | 2026-10-06 | CODE | REF umask-private-file-group-writable #86 |  | coordinator | fix(codex-shim): name the path and chmod fix when a private shim artifact is group-writable (#6680) |
| 00425d2a4b | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(export): write the OpenClaw config its gateway actually reads |
| 005c0dc537 | 2026-08-27 | CODE | NEW macos-lacks-setsid-command #83 |  | coordinator | fix(scripts): restart proxy without setsid on macOS |
| 00680193cb | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(integrations): leave Command Code credentials to the client (#8481) |
| 006cec99f5 | 2026-10-10 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_01 | feat(gui): add a Context accounting control to the Claude Code page (#6782) |
| 006fb4337a | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(go): finish management runtime parity and embed dashboard |
| 00785fd7d3 | 2026-08-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(lab): reject symlink targets before artifact create |
| 0099fc2ac3 | 2026-07-08 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs: document where to set unsafeAllowNativeLocalExec for Cursor |
| 00ac9b6a6c | 2026-09-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs: record thirteen verified contract issue outcomes (#5187) |
| 00b244e7a6 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs: plan provider usage and account quota parity stack |
| 00da6d596e | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(link): gate overwrite sync flags on a Child that honours them |
| 00f07929c0 | 2026-11-13 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_01 | test(link): hold large socket writes so pending-upload cases hold on Windows (#8627) |
| 00f13cec21 | 2026-08-07 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_01 | fix(probe): harden Windows ownership evidence |
| 011b11dc44 | 2026-08-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(commandcode): share reasoning-facts table and fix GLM slug decoding for API-key preset |
| 013b598e86 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): bugfix 858 — pinned-cleanup fix plan (010) |
| 0144cba8fc | 2026-09-23 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_01 | ci: release preflight, separate release outcomes, duration-balanced shards, narrow scope checks (#5653) |
| 017f03ba85 | 2026-08-16 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): fix Wave 0/1/2 plan defects found in adversarial review |
| 0180a51f69 | 2026-10-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): record the L5 sources, plan and audits for Muse Wonder and GPT-6.1 Sol 500k |
| 01a99237c8 | 2026-10-05 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_01 | feat(gui): group the sidebar into eight rows and tidy the Claude surface (#6593) |
| 01acdc8874 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(cli): treat a Desktop-supervised runtime as the authority in status, doctor and resolve (#6802) |
| 01b8368392 | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): name the real gap, not the flattering one |
| 01c23aedcd | 2026-09-08 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs: apply consistent retention to quota verification captures |
| 01ec325d1f | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(config): preserve disabled sidecars when targets retire (#7420) |
| 0202cc68e8 | 2026-10-02 | CODE | REJECT:inferred without observed platform evidence | macos-ps-comm-path-spaces | coordinator | fix(codex): exclude macOS Electron helpers from client diagnostics (carry #6296) (#6393) |
| 02042d14af | 2026-06-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | [agent] docs: sync structure/ and GitHub Pages with recent changes |
| 02053f17bf | 2026-11-18 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_01 | fix(windows): exclude foreign users from stop candidates (#8817) |
| 0252d31e25 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(providers): per-provider connectTimeoutMs and stallTimeoutSec overrides (carry of #8745) (#8907) |
| 0266109baa | 2026-08-14 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(i18n): complete 1-to-1 full canonical Turkish documentation translations |
| 028995f4d2 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(providers): add AbliteratedLLM API-key preset (#8747) |
| 02925c50c9 | 2026-09-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(adapters): state the adaptive thinking display in every locale |
| 02930e973b | 2026-06-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(oauth): xAI OAuth login end-to-end (Cycle 1) |
| 02bc10e8af | 2026-09-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | wp6: pin Bun 1.4.2 and catch up the drifted workflow (#4064) |
| 02c302a547 | 2026-08-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(responses): stop rewriting an unchanged snapshot every two seconds (#2476) |
| 02c941d3fb | 2026-09-05 | DOCS | REJECT:windows-only |  | lidge-jun_opencodex_01 | docs(windows): lock post-merge quota and cancellation repair roadmap |
| 02ca79a37c | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(responses): close passthrough streams at terminal events |
| 030bdc3b59 | 2026-11-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(messaging): list local Claude Code sessions (#8992) |
| 03100d4270 | 2026-06-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | [agent] feat: update advisory + npm-global CI + docs for bundled bun (320 P3+P4) |
| 03397c789e | 2026-06-20 | CODE | REJECT:inferred without observed platform evidence | supervisor-respawns-killed-service | coordinator | [agent] fix: ocx stop now disarms service manager before killing process |
| 033b68410c | 2026-07-10 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_01 | feat(gui): add German locale and language dropdown (#79) |
| 033db63074 | 2026-08-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): add the #1151 effort-picker before/after capture |
| 0358e72c8c | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(chatgpt): validate bundle trust before restore (carry #6453) |
| 037e8f5e4f | 2026-07-25 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): record dev integration and issue closure receipts |
| 0383632f28 | 2026-07-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_01 | feat(gui): reconstruct Combos workspace surface |
| 03a9d31544 | 2026-10-12 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_01 | ci(macos): split the macOS suite into three shards under the same 20-minute cap (#6983) |
| 03aa39340b | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(claude): independent first-party switch for the Claude Code CLI (#5866) |
| 03b865e273 | 2026-10-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): archive release-train coordination records to _fin (#6896) |
| 03c988cf3a | 2026-08-25 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | devlog: close the v2.32.1 train — GO/NO-GO, and two deferrals (#2504) |
| 03c9e14b28 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(security): carry luvs01 service and security hardening stacks (#5610) |
| 03d5767627 | 2026-08-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(tools): teach nested apply_patch delimiters in code mode (#2368) |
| 03f4b557db | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(codex-auth): add default_mode_request_user_input feature toggle |
| 03f8843bf6 | 2026-07-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(claude): proxy-side bundled-skill elision for routed models (blockedSkills) |
| 041241a19e | 2026-10-15 | CODE | REJECT:test-only |  | lidge-jun_opencodex_01 | test(claude): end the linger upload pump when the socket closes (#7180) |
| 0429c0a81d | 2026-09-19 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_01 | test(ci): give the Windows nested live-lock case its own lock owner (#5078) |
| 04304da28a | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(codex): restore never reverts config.toml changes made after injection (#8878) |
| 043aa435ff | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | One stage, cause and resend vocabulary for a failed request (#5266) |
| 043e3b8926 | 2026-07-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs: v2 sub-agent injection — READMEs + docs-site (en/ko/zh) |
| 044980228a | 2026-07-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(plan): rebuild the harness spec after two failed audits |
| 04705e7230 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(v2): address second review round — multiline decode, runtime probe, GUI retry/clear |
| 0472cc35d6 | 2026-11-14 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(service): scope unknown probes during launchd recovery (#8572) |
| 04861658a9 | 2026-10-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): record the cross-OS probe of the desktop-owned CLI path (#6855) |
| 04879bc886 | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(codex): raise a stale runtime's client version to the measured gated floor (#3442) |
| 04a4361217 | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(go): port Claude auth decision core |
| 04cb52070a | 2026-07-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | harden(cursor): improve native exec rejection messages with exec_command fallback guidance |
| 04ccb7939a | 2026-08-03 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_01 | ci: sponsor the surfaces where a bad merge is expensive, and say so in the docs |
| 04cdf55423 | 2026-06-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(models): always-latest via Anthropic /v1/models + reconcile OAuth presets on start |
| 04fdc4c7b4 | 2026-11-25 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_01 | fix(link): restore guarded stop cleanup with native Windows owner proof (#8933) |
| 050548fc9c | 2026-11-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_01 | test(link): the Child's link WebSocket memory acceptance (design 6.3, 11.2-9), opt-in (#8686) |
| 0511f458f1 | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(cli): name the real cause and next action in restart, update, and management refusals (#6615) |
| 052e1d71d7 | 2026-09-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | devlog: record the 2.64 release round (#5677) |
| 053a0341ac | 2026-08-13 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_01 | ci(tests): scale timing watchdogs and per-test timeout for loaded CI runners |
| 05408a3129 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(mistral): sanitize Chat fields and normalize native thinking content (#8278) |
| 054ef977b0 | 2026-11-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | Add macOS chip radius evidence |
| 055812e862 | 2026-07-31 | CODE | REJECT:test-only |  | lidge-jun_opencodex_01 | test(service): assert stop-verification uses SERVICE_STOP_LIVENESS |
| 056d2996bc | 2026-08-27 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_01 | Merge pull request #2735 from lidge-jun/codex/fix-ocx-restart-macos |
| 05763faba3 | 2026-12-07 | CODE | REJECT:inferred without observed platform evidence | linux-ca-bundle-path-varies | coordinator | fix(agy-acp): isolate child environment and discover CA trust |
| 05806482f3 | 2026-07-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_01 | feat(gui): quota rows from the normalized multi-window contract (pr139 rebuild WP070) |
| 059c2df36a | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(omp): align profile and export docs |
| 05a10ad326 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(go): expand production reachability dashboard |
| 05b0ec8192 | 2026-07-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(codex): relPath home containment — component boundary + platform case semantics |
| 05ecb40181 | 2026-08-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(issues): add orthogonal area labels for triage |
| 06034e44f2 | 2026-10-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(codex): keep main refusal guidance and refresh diagnostics coherent |
| 061e4aca8a | 2026-11-21 | CODE | REJECT:inferred without observed platform evidence | macos-path-gnu-stat-overrides-bsd | coordinator | test(link): use the system BSD stat in the Darwin trust fixture (#9030) |
| 0637a35487 | 2026-08-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): record the main..dev release-safety audit and its three fixes |
| 064c58396d | 2026-07-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): prune completed plan notes |
| 0662e3430d | 2026-08-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(service): finish the repair migration across update, doctor, and troubleshooting docs |
| 06a3b55af3 | 2026-09-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(usage): attribute retries to the dispatched API-key account |
| 06c9bc0780 | 2026-07-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | devlog: add bucket-2 fix roadmap (010/020/030/040/041) + bucket-1 action record |
| 06cc3815c0 | 2026-10-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(combos): JEV decision methods — TypeSafe, System One server, or any opencodex model (#6364) |
| 06d6880874 | 2026-09-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): close the Aside + Integrations unit with what the plan got wrong (#3085) |
| 06e1313577 | 2026-08-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): plan the bug-PR backlog consolidation as one stack plus siblings |
| 06ee2745e6 | 2026-08-07 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_01 | test(probe): cover Windows ownership hardening gaps |
| 06fa6801d9 | 2026-08-27 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_01 | Merge pull request #2736 from lidge-jun/codex/close-ocx-restart-macos |
| 06fbc75c87 | 2026-08-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(gui,docs): refine V2 effort-cap, account-switch, round-robin, Claude fallback semantics and Opus grammar i |
| 070d3b9a39 | 2026-11-29 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_01 | perf(gui): lazy-load non-English locale catalogs and non-Home page routes |
| 07142f9413 | 2026-09-18 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(structure): split runtime.md at the providers and adapters boundary (#4999) |
| 07161c5b95 | 2026-10-28 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_01 | fix(clients): reject drive-less rooted Windows path overrides (#7824) |
| 071787ad93 | 2026-08-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(grok): preserve retired orphan model tables |
| 0719457d16 | 2026-09-07 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_01 | Merge pull request #3869: release-train M layer 5 [skip ci] |
| 072e7fe540 | 2026-10-22 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_01 | test(update): let the test-scoped Windows ACL belt through the host-free helper (#7487) |
| 07357d34b9 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(catalog): align complete picker ordering across locales |
| 074344ff75 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(codex): make native process probe nonblocking |
| 076ce7d258 | 2026-09-25 | CODE | COVERED-NOT-CITED service-versioned-executable-path-stale | cluster member, not cited | coordinator | fix(service): pin launchd to package-local Bun/CLI to avoid PATH-launcher hijack (#5789) |
| 077668384a | 2026-08-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(ci): key the Bun crash retry on the signature that is actually stable |
| 077a407a45 | 2026-07-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_01 | fix(gui): address CodeRabbit OpenAI recovery follow-ups |
| 07d24f8e4f | 2026-06-20 | DOCS | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | docs: record phase 80 path hardening |
| 07d7b91936 | 2026-07-22 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_01 | ci: improve issue intake, enforce minimum quality, and ping PR authors on wrong-branch retarget (#229) |
| 07e2ac9b41 | 2026-09-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | Derive the four telemetry pull requests from the landed recorder (#5347) |
| 08428c439f | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(plan): lock model management identity and stacked delivery |
| 0844dc9a97 | 2026-08-31 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(codex): refresh expired management entitlements (#3054) |
| 084829a634 | 2026-08-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): fix Wave 3/4 plan defects found in adversarial review |
| 084b0b7924 | 2026-07-23 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): archive finished plan units and record codex-rs research |
| 084e8af929 | 2026-09-10 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(readme): resync every non-English README and gate them against drift (#4151) |
| 0885a27505 | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): record the WP6 outcome |
| 089b15fe26 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(catalog): refresh Azure vision and token metadata during discovery (#6794) |
| 08a85175f3 | 2026-09-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | fix(anthropic): apply the live sampling and tool-choice contract to every Claude family (#6217) |
| 08b5f03444 | 2026-09-11 | CODE | REJECT:test-only |  | lidge-jun_opencodex_01 | test(service): drop the installLaunchd import the restack left unused |
| 08b8a8cf12 | 2026-12-02 | CODE | REJECT:test-only |  | lidge-jun_opencodex_01 | test(codex): prove fallback eligibility with credential-bound rosters |
| 08bc64071f | 2026-06-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_01 | feat(cursor): enable live transport bridge |
| 08e7e0fda7 | 2026-08-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_01 | docs(devlog): record the release and the post-release closure sweep |
| 091b7f3e0d | 2026-09-11 | DOCS | REJECT:product-specific behavior | product-specific-ui-and-sdk | coordinator | docs(devlog): lock the L7 wordings for #4215 and #4200 |
| 0929e6efc6 | 2026-10-25 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_01 | chore(test): align Bun runner with the 1.4.4 security baseline (#7627) |
| 092dd04084 | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(claude): apply hub-issued Desktop model identities remotely |
| 092dd74910 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(grok): state what the integration actually does on non-loopback and reload |
| 095b629086 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(responses): keep the DNS error on a cancelled offline wait and label the resend (#7958) (#8833) |
| 095db442f4 | 2026-08-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(providers): identify opencode-free with the client User-Agent it claims |
| 095ddf64da | 2026-10-29 | CODE | REJECT:test-only |  | lidge-jun_opencodex_02 | test(config): publish the overlap fixture after the recheck budget is spent (#7950) |
| 09607938d1 | 2026-11-30 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(openrouter): make the routing panel direct, spatial and forgiving |
| 09698b9b3a | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix: stop one account failure from taking the whole proxy out of service (#5199) |
| 0978221a17 | 2026-08-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(codex): address CodeRabbit round on the rebased head |
| 09913a6c19 | 2026-07-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | feat(gui): tabbed add-provider catalog with accounts/free/paid browse (pr139 rebuild WP050b) |
| 0996ecb59b | 2026-09-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix: close four regressions from the 260923 bundle round (#5720) |
| 09b29b9ac8 | 2026-08-02 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_02 | fix(service): confirm serving on Windows too, for both backends |
| 09b3e76b97 | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(link): recover Home-initiated links after outages and make Retry reconnect (carry #6900) (#6915) |
| 09b5585807 | 2026-11-02 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_02 | fix: refuse links at SQLite store paths on Windows and rebalance CI shards for the new affinity tests (#8102) |
| 09e99eb357 | 2026-09-11 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_02 | Merge pull request #4241 from lidge-jun/codex/260911-l7-remote-hub |
| 09f04211eb | 2026-09-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(providers): say where transientRetryOn5xx does not apply (#4894) |
| 09f8e5ebfe | 2026-09-29 | CODE | REJECT:test-only |  | lidge-jun_opencodex_02 | test: fix two Windows path regressions in service tests (#6202) |
| 09fa0b5a97 | 2026-12-03 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | fix(gui): seed Home, SetupHub, and profile caches to stop refresh flicker |
| 0a0ac409fa | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(export): resolve OpenClaw the way OpenClaw resolves itself |
| 0a207207dc | 2026-08-14 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_02 | fix(windows): remove native service on fresh scheduler install |
| 0a30c55130 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(messages): normalize streamed Messages error events (#8164) |
| 0a66f67e92 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | Verify Daybreak WebSocket spend at the response.create boundary |
| 0a78672fa6 | 2026-07-26 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_02 | Merge branch 'claudedesktop' into dev |
| 0a89b416a9 | 2026-09-13 | CODE | REJECT:test-only | Empty XDG fixture change; production already correct. | lidge-jun_opencodex_02 | docs(devlog): plan the Devin landing, TTFB deadline and prompt-cache work (#4446) |
| 0a89e8fbc6 | 2026-08-10 | DOCS | REJECT:release-ci |  | lidge-jun_opencodex_02 | docs(devlog): 260810 release train and triage — plan, two audit rounds, security gate |
| 0a8e1c6628 | 2026-07-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | chore(devlog): archive 260720 windows-service + claude-authmode plans to _fin |
| 0a99ba4111 | 2026-10-06 | CODE | REJECT:windows-only | macOS path canonicalization appears in a test fixture. | lidge-jun_opencodex_02 | fix(claude): migrate legacy Windows local-CA ACLs and stop re-inspecting unchanged files (#6645) |
| 0aa13c114e | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(go): port Claude Desktop profiles and apply state |
| 0ab0d74745 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs: record runtime landing and preserve mixed-pool follow-up |
| 0ae7e91d75 | 2026-09-16 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | fix(gui): keep sidebar version badges fully readable (#4738) |
| 0aeaf0cb6b | 2026-10-24 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | fix(i18n): complete Turkish dashboard copy and documentation (#7565) |
| 0af17fbfde | 2026-07-31 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_02 | fix(windows): route every gh and release command through the shared launcher |
| 0afaf7f658 | 2026-07-30 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(claude): sync v1/v2 alias grammar across locales |
| 0b158668fc | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(devlog): record the frame-level evidence behind the cursor checkpoint claim |
| 0b15ca57ca | 2026-08-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(v2): address integration review blockers |
| 0b3cd86f62 | 2026-06-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(kiro): record auth hardening evidence |
| 0b66aa76ac | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(go/cli): finish the JSON.parse alignment I broke reaching for it |
| 0b75ccf2ee | 2026-08-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(command-code): address re-review findings (mediaType, tools, pins, docs) |
| 0bbbad5db0 | 2026-07-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix: alibaba-token-plan-intl reviewer fixes + tests |
| 0bbc1ee522 | 2026-09-28 | DOCS | REJECT:repo-specific | Application proxy configuration precedence. | lidge-jun_opencodex_02 | docs(devlog): pin macOS proxy activation and per-transport bypass precedence |
| 0bccc8a0ae | 2026-08-03 | CODE | REJECT:test-only | Hardcoded PID collided with a live macOS CI process. | lidge-jun_opencodex_02 | test(responses-state): probe a genuinely dead pid for the symlinked-sweep test |
| 0bce9516d8 | 2026-08-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(codex): gate account-native models by entitlement |
| 0bf9d080b9 | 2026-09-04 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(devlog): record the 260904 bug backlog closeout (#3446) |
| 0c0888bed1 | 2026-11-13 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_02 | ci: lint and test ocx-child as a Linux step of the remote-helper job (#8635) |
| 0c1530906a | 2026-12-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(es): translate the one-time record cleanup for a refused start (#9341) |
| 0c32c8132d | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(claude): expose native Fast selectors with 1M context (#7748) |
| 0c58344be0 | 2026-08-16 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(log-guard): Reclaim - Part 3 (#1732) |
| 0c6ef39646 | 2026-08-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(storage): disarm terminate timeout before OS-join settle |
| 0c745bd825 | 2026-09-15 | CODE | REJECT:refactor |  | lidge-jun_opencodex_02 | refactor(codex): split the codex auth management API |
| 0c8e483b49 | 2026-09-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(server): single-use local capability for the desktop account switch (#5930) |
| 0ca81ff5c5 | 2026-11-14 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_02 | ci: give each macOS shard 30 minutes (owner decision) |
| 0cc137bdbb | 2026-07-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(go/cli): add the management-plane primitives the ported commands need |
| 0cdf0f1f64 | 2026-09-30 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_02 | Merge pull request #6272 from lidge-jun/codex/promote-preview-2.73.0-signing |
| 0d17425f5c | 2026-07-27 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | fix(gui): give every OAuth login surface the same copy affordance (#544) |
| 0d3b1fa9f3 | 2026-11-14 | CODE | REJECT:test-only |  | lidge-jun_opencodex_02 | test: compare the release-gate binary by native canonical path, and bound the cold ocx-child build apart from  |
| 0d670ab237 | 2026-10-04 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(cli): regenerate readable help tables and correct usage aliases |
| 0d7fd9853a | 2026-07-22 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(codex-auth): add manual redirect-URL/code paste for headless account add (#183) |
| 0d8cde2132 | 2026-12-04 | DOCS | REJECT:repo-specific | Legacy application PID record cleanup. | lidge-jun_opencodex_02 | docs: remove ocx.pid and runtime-port.json once for a record from 2.100.13 or earlier; Windows identity check  |
| 0da8c274bc | 2026-08-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(lab): address CodeRabbit path, put, and test findings |
| 0db8066c01 | 2026-09-01 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | feat(gui): let Logs be filtered by model or provider (#3115) |
| 0dc12bed9f | 2026-09-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(claude): resolve a local client's two destinations instead of one port |
| 0dc315b95a | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(codex): write portable sibling model catalog bindings (#8912) |
| 0dd295839c | 2026-08-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs: add Turkish README translation (README.tr.md) |
| 0df9f3a98b | 2026-08-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_02 | test(gui): add regression unit test for Turkish i18n locale |
| 0dfd3ae881 | 2026-07-31 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(scripts): derive harness validator bounds instead of hard-coding them |
| 0e13d6b062 | 2026-09-14 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(devlog): close the 260914 triage round-lane unit (#4558) |
| 0e32d0c22e | 2026-08-12 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | feat(dashboard): expose streamRoutedModelOutput as a live-streaming toggle on the overview page |
| 0e37f38394 | 2026-09-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(lib,claude,server,vision): fall back to the bind address for local inference |
| 0e6ac986a8 | 2026-10-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(claude-desktop): per-client model visibility for the Desktop list (#7769) |
| 0e76b20bd9 | 2026-09-04 | CODE | REJECT:refactor |  | lidge-jun_opencodex_02 | revert(gui): restore the dashboard affordances the minimal pass collapsed |
| 0e92714db3 | 2026-08-05 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(devlog): archive by what shipped, not by what the notes say |
| 0e95eb7e2e | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(agents): state both combo recovery triggers in every locale |
| 0eaa7b2ee2 | 2026-11-30 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_02 | fix(windows): require opt-in for UAC during fresh scheduler installs (#9228) |
| 0eafdf8aba | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(combos): honor dotted Devin override keys for hyphenated requests (#8871 follow-up) (#8875) |
| 0eb5897682 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(responses): recognize exact case-insensitive media types (#7768) |
| 0ed3f351c5 | 2026-08-29 | CODE | REJECT:test-only |  | lidge-jun_opencodex_02 | test(grok): assert retired orphan injection |
| 0ef0e08630 | 2026-07-31 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_02 | merge upstream/dev and keep PID verification with stop polling |
| 0efd0c1594 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_02 | test(update): use explicit synthetic redaction paths |
| 0f0e226be2 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(devlog): seed the L3 dispatch packet |
| 0f24f31384 | 2026-08-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(native-main): address review follow-ups |
| 0f27bbeb3c | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_02 | test(hygiene): fail on duplicate test basenames, and close out the 429 unit (#3527) |
| 0f2ec7adb0 | 2026-10-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(update): release the restart lease before the service refresh (#5760) (#6404) |
| 0f3286c375 | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat: add opt-in plaintext V2 subagent mode (#7376) |
| 0f4cd2a0be | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(codex): refresh and replay an ordinary pool 401 instead of quarantining (#2889) |
| 0f642c45a9 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(codex): preserve credit recovery retry hints and scoped cooldowns (#7622) |
| 0f99666c85 | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(substrate): define what the contract referenced, and stop overclaiming |
| 0fac612a93 | 2026-11-09 | CODE | REJECT:refactor |  | lidge-jun_opencodex_02 | Revert 14 PRs admin-merged on CI alone without required review (#8402) |
| 0fe43c0af5 | 2026-06-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(crash-guard): classify Bun abort-teardown rejection as benign noise |
| 1023db4403 | 2026-08-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(devlog): memory ownership re-audit and patch roadmap for Bun canary dogfood |
| 1025acd4b1 | 2026-10-22 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(fallback): OCX-11 fallback off per scope, with home_unreachable on Children (#7482) |
| 102f8c659f | 2026-06-19 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(site): Astro Starlight developer documentation site |
| 105313877f | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs: describe the unified pool route and correct a stale claim |
| 105ce99314 | 2026-10-04 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(cli): expose account policy and runtime settings workflows |
| 10683e3778 | 2026-07-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_02 | test(go): finalize CLI track compatibility |
| 10972dd966 | 2026-11-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | Add offline signed-update verification and checkpoint codec (#8294) |
| 109b767251 | 2026-07-20 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | fix: expose allowPrivateNetwork opt-in across GUI, API PATCH, and CLI (#175) |
| 10b1d2aa4d | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs: dev2-go takes pull requests now, in all eight places that said otherwise |
| 10c2570cfc | 2026-08-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | feat(gui): Preset / All selector on the provider header (#2465) (#2604) |
| 10d063b302 | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(test): keep armed test processes out of the real Codex home (#6591) |
| 116389a787 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(responses): preserve trusted encrypted routes during fallback (#3597) |
| 11731c303b | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(claude-desktop): recover missing profile aliases from partial 3P registry (#9369) |
| 11751d9011 | 2026-06-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(storage): expand #42 epic to jawdev granularity |
| 1177d72dcd | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | Restore conflict-resolved Daybreak documentation and entitlements |
| 11782eedc3 | 2026-09-30 | CODE | REF macos-nested-code-signing #87 |  | coordinator | fix(release): sign the packaged macOS keyring addons before notarization (#6271) |
| 118ba3241e | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(providers): address Codex + CodeRabbit findings on quota probes and UI |
| 119ed2b6db | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | chore(repo): retire docs/ and host PR screenshots on the pr-assets branch (#5593) |
| 11a0e095e3 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(providers): address review on the Command Code preset |
| 11a51864f8 | 2026-06-30 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(usage): 7d bar chart, locale token units, in-box table scroll |
| 11bc4f708c | 2026-09-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | feat(gui): manage existing native main login profiles (#3417, phase 1) (#4781) |
| 11c3f7e324 | 2026-08-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(cli): add per-account quota to ocx account list (#2587) |
| 11d33597f4 | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(cursor): index replayed tool calls from full history on the checkpoint path (#2910) |
| 11e11795cf | 2026-09-13 | CODE | REJECT:refactor |  | lidge-jun_opencodex_02 | refactor(service): split service.ts into platform leaves [skip ci] |
| 12025981e5 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(codex): stop pool accounts from spending the native main account (#7398) (#7414) |
| 1214d28542 | 2026-07-29 | CODE | NEW char-device-is-not-terminal #85 |  | coordinator | fix(go/cli): close the account-auth review findings |
| 121a3512b6 | 2026-07-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | feat(gui): add custom models from provider workspace (#448) |
| 1241021d8b | 2026-08-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(kiro): key the Builder ID wire path off the resolver's own verdict |
| 124a2b1487 | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(codex): keep native eligibility metadata off routed catalog rows (#2862) |
| 124c57b1f8 | 2026-09-03 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(provider): add Qoder Global PAT provider |
| 125a6054c2 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(update): create the npm stage's lib directory for the strict script policy |
| 125e24f2e2 | 2026-07-23 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_02 | docs(site): Grok Build integration guide |
| 12a291b1d9 | 2026-08-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_02 | fix(codex): preserve routed history provenance |
| 12c248f52b | 2026-09-10 | DOCS | REF keychain-locked-headless #87 |  | coordinator | docs(devlog): Cursor ACP -> OpenCodex feasibility investigation (#4186) |
| 12c4fe603c | 2026-08-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_02 | test(ci): raise CI watchdog floor to 30s and lane per-test timeout to 60s |
| 12d0c34d2e | 2026-08-15 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | feat(gui): surface Codex staleness on the models tab |
| 12d5c1bfbd | 2026-10-14 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_02 | feat(claude): configure CLI tier defaults and explicitly apply user settings (#6934) |
| 12e8223975 | 2026-07-11 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_02 | feat(gui+docs): Claude ON sidebar toggle, Claude settings page, claude-code management API, docs |
| 12fce68f3c | 2026-08-16 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(devlog): archive the 48 units whose work landed on dev |
| 130be8dbd2 | 2026-09-07 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_03 | feat(catalog): carry native display labels with normalization contract [skip ci] |
| 1330dd6a5a | 2026-07-07 | CODE | REF wsl-custom-automount-root #71 |  | coordinator | fix(wsl): honor wsl.conf automount root + systemd/localhost guidance |
| 13348ce63a | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(auth): require independent sessions and expire revealed API keys (carry #6672) (#6729) |
| 1374efd739 | 2026-07-30 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(plan): record the storage read-direction port and split the delete direction |
| 1375a47b7d | 2026-09-28 | CODE | REJECT:inferred without observed platform evidence | macos-proxy-exception-translation | coordinator | fix(proxy): activate macOS defaults with bounded exception translation |
| 1386e3d4a0 | 2026-09-06 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_03 | fix(codex): sustain quota window activation [skip ci] |
| 1394b3408a | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | feat(devin): Cognition cloud provider, carried from #4078 and hardened (#4285) |
| 13a76a38a9 | 2026-07-31 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | fix(tray): keep the Windows autostart Run entry under 260 characters (#696) |
| 13a870a7a6 | 2026-07-26 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | fix(service): address CodeRabbit Windows elevation review follow-ups |
| 13bbe72df6 | 2026-07-31 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | test(storage): shorten non-Windows worker churn under isolate |
| 13ca31d38d | 2026-09-11 | CODE | COVERED-NOT-CITED launchctl-load-failure-zero-exit | cluster member, not cited | coordinator | test(service): cover the launchd repair protocol and the load tri-state |
| 13cf68acdb | 2026-08-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(responses): bound orphan call reordering work |
| 13ecbdddc0 | 2026-09-24 | CODE | REJECT:product-specific behavior | product-specific-ui-and-sdk | coordinator | feat(provider): add a Claude Code CLI subscription provider (#5712) |
| 14718280ed | 2026-11-13 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | test(claude-cli): scope the async stdout-pipe probes to POSIX and pin the Windows outcome (#8666) |
| 147b59fd99 | 2026-11-16 | CODE | REJECT:test-only |  | lidge-jun_opencodex_03 | test(claude-cli): hold the reader until the pre-fix child exits so the frame is always cut (#8840) |
| 148cfef814 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(startup): let the Codex shim run under OpenCodex Desktop without a competing proxy (#6971) (#7032) |
| 14b20def27 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | feat(codex): add exact account routing (#671) |
| 14bb4033f8 | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(cli): bound connect readiness launcher inspection |
| 14cc0d4216 | 2026-08-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | feat(codex): the history unit, off the caller thread and behind one message |
| 14d307a3e2 | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(devlog): plan the 2.50.0 regression audit and release train |
| 14eae93c89 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(plan): reclassify Plugins after reading the OR it actually depends on |
| 14fc3fc226 | 2026-06-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | feat(oauth): Anthropic + Kimi true OAuth login (Cycle 2) |
| 1503cacb36 | 2026-11-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | Crop macOS chip evidence to the chip row |
| 1505cb1964 | 2026-09-05 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_03 | fix(ci): reconcile quota routes and integration fixtures (#3622) |
| 153f8aab60 | 2026-08-06 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | fix(probe): walk the Windows service definition chain for ownership |
| 1549a74f6a | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | feat(providers): add DeepSeek Harness authenticated account provider (carry #6293) (#7164) |
| 15534e0bc2 | 2026-08-01 | CODE | REJECT:insufficient-evidence (verifier: no recorded crash, test comments only) | bun-isolated-worker-teardown-crash | coordinator | fix(ci): skip isolate worker-spawn hammers on linux |
| 155fc9c03f | 2026-08-03 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(responses): align service_tier contract across types, docs, and locales |
| 1572ddd7fd | 2026-10-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs: plan release Lane A transport and context recovery |
| 15b0f701eb | 2026-09-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(devlog): close merge train round 3 (#3140) |
| 15b38cb0e2 | 2026-10-27 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_03 | chore(ci): take every Bun pin from package.json (#7818) |
| 15cda0a6f7 | 2026-09-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(combos): state the full cooldown fallback ladder in every locale |
| 15d0e8bf78 | 2026-09-07 | MERGE | REJECT:release-ci |  | lidge-jun_opencodex_03 | chore(release): promote 2.45.0-preview.20260907 (#3814) |
| 15f39a3036 | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(codex): borrow the app-bundled catalog only when no Codex CLI resolved (#8419) |
| 16104310f4 | 2026-09-22 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_03 | fix(release): prepare preview platform bundles |
| 161a163e91 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(codex): fence native-main metadata reads |
| 163692a19b | 2026-08-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(service): write service definitions owner-only, they can carry a proxy credential |
| 1649247c13 | 2026-09-07 | MERGE | REJECT:release-ci |  | lidge-jun_opencodex_03 | Merge pull request #3883: release-246 docs follow-ups (Raycast copy, CLI text tests, locale editor sections, F |
| 164bd2b36a | 2026-09-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | wp3: land four small contributor changes and the missing feedback-callback test (#4053) |
| 16723a52fd | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(responses): keep display estimates out of Combo spend accounting (#8887) |
| 167881a850 | 2026-10-04 | CODE | REJECT:refactor |  | lidge-jun_opencodex_03 | refactor(cli): separate capability data and task references |
| 16792a68f5 | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(integrations): fold every accepted blocker back into the three failing phases |
| 1687636193 | 2026-09-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(runtime): close ownership mutation races (#5426) |
| 16a8a5ae36 | 2026-08-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(lab): reject raw POSIX path bypasses |
| 16be33d9a3 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(devlog): 260726 PR rework v2 roadmap — 14 open PRs classified |
| 16cb65b414 | 2026-09-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | Rework #4942 and #4989 into one ambiguous-resend gate with one grant per request (#5342) |
| 16d36fb927 | 2026-10-13 | CODE | REJECT:inferred without observed platform evidence | apfs-device-id-changes-after-reboot | coordinator | fix(codex): preserve shim ownership across APFS reboots (#7061) |
| 1700fee839 | 2026-08-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_03 | fix(test): unstick the held-provider race and let the fixture own its service claim |
| 1731fe3c90 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(command-code): stop MiMo tool calls leaking as text, route Claude over Messages, re-aggregate the catalog  |
| 174f03b60f | 2026-08-22 | DOCS | REJECT:windows-only |  | lidge-jun_opencodex_03 | docs(lifecycle): sync Windows bare-service fail-closed caveat across all 7 locales |
| 174ff40952 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(devlog): issue/PR triage research inventory (260802) |
| 1784934b21 | 2026-11-13 | CODE | REJECT:inferred without observed platform evidence | macos-file-watcher-async-registration | coordinator | test(server): wait for the activity holds state, not for one file event, in the link WebSocket fingerprints te |
| 17cc1a309f | 2026-07-16 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(devlog): live smoke Grok Build → OpenCodex models |
| 17cfdcc421 | 2026-08-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(devlog): record the stack delivery, rebase history, and CI flakes (050) |
| 17d30f2ea9 | 2026-07-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | catalog: pin upstream models.json snapshot (PR #31684) for exact gpt-5.6 native specs |
| 17d6e8498d | 2026-10-02 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_03 | fix(update): release the Bun updater lease around service-manager starts (#5760) (#6407) |
| 17dbbac08d | 2026-10-10 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(devlog): archive 205 landed units from _plan to _fin (#6884) |
| 180ecc7c5c | 2026-11-12 | CODE | COVERED-NOT-CITED keychain-locked-headless | cluster member, not cited | coordinator | fix(claude): never spawn the Claude Keychain lookup synchronously (#8161) (#8569) |
| 18167766b2 | 2026-11-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(link): restore standalone file integrations on disconnect |
| 182b356b30 | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(codex): refresh expired native main auth.json tokens (#2221) (#2848) |
| 183286dbe6 | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs: base prompt variants and commit attribution, in five locales |
| 18352b4fb4 | 2026-08-01 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_03 | Merge pull request #849 from Wibias/fix/macos-isolate-worker-segfault |
| 183741b82f | 2026-08-10 | CODE | REJECT:test-only |  | lidge-jun_opencodex_03 | fix(test): bound cli-help spawnSync so shard 3 cannot hang CI |
| 1865d1615e | 2026-09-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_03 | test(ci): verify macOS serial ownership and failure propagation |
| 1883f2fff9 | 2026-09-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs: record fourteen verified contract issue closures (#5218) |
| 18a6319b88 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs: record verified descendant landing amendment for A stack |
| 18a8cda3ce | 2026-10-08 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_03 | feat(jev): allow arbitrary HTTPS decision endpoints (carry #6384) (#6731) |
| 18b46cf547 | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(codex): the example contradicted the paragraph under it (#1044) |
| 18cf8435f7 | 2026-07-07 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | fix(wsl): guard against WSL+Windows dual Codex installs |
| 18d27c161b | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(responses): synthesize a result for a dangling shell call (carry #9259) (#9316) |
| 19075301f9 | 2026-08-02 | CODE | REJECT:test-only |  | lidge-jun_opencodex_03 | test(storage): cover the write-locked pinned gate and policy selection (#858) |
| 191572b76c | 2026-11-19 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | fix(claude): apply per-model compact windows at launch (#8688) |
| 1972cdb99d | 2026-09-27 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | Merge train 10A: idle windows, proxy and client enhancements (#5988) |
| 198410fbef | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(claude): clear legacy _CLAUDE_CODE_ASSUME_FIRST_PARTY_BASE_URL during systemEnv upgrade (#5792) |
| 198a317e52 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(plan): fold wp-b audit round-1 blockers |
| 19b0157bb6 | 2026-09-02 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | fix(windows): server.stop drains the config-dir ACL flight; retrying test teardown (#3257) |
| 19b7f19b70 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(config): skip optional hardening for non-directory homes (#7688) |
| 19bdcaaf68 | 2026-09-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | ci(windows): restore the margin the six-shard leg lost, and make a breach legible (#4851) |
| 19c71a5f02 | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(logs): refuse upstream diagnostics that repeat a sent credential (#6918) |
| 19dc5c1954 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | feat(integrations): apply, disable and restore that can always be undone |
| 19e124b084 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix: carry six small luvs01 fixes (crash guard, Kiro estimate, loopback proxy, OAuth, remote hub docs) (#5598) |
| 1a135f112e | 2026-09-18 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_03 | fix(ci): give a dispatched run its own concurrency group (#5048) |
| 1a18aceca8 | 2026-08-29 | DOCS | REJECT:inferred without observed platform evidence | container-pid1-not-systemd | coordinator | docs: add minimal container / agent sandbox instructions to AGENTS.md (#2832) |
| 1a26fc5713 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(ready): rebase onto dev and harden the exact-method contract |
| 1a46299b53 | 2026-07-31 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(storage): wait for storage workers to exit before the test file boundary |
| 1a62418a1c | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(link): address policy, parity, ownership and recovery reviews |
| 1a6bcb84f8 | 2026-12-07 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(readme): resync locales with the OpenDesign Go provider link |
| 1a809be7c5 | 2026-07-26 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_03 | feat(go): prepare native release distribution |
| 1aa839aa8e | 2026-09-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | feat(oauth): import the Muse Code CLI credential behind a ToS warning (#3337) |
| 1ab2439d93 | 2026-08-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | feat(models): add --value to context provider CLI command |
| 1ab34dc496 | 2026-08-22 | CODE | REJECT:inferred without observed platform evidence | getrusage-maxrss-units-macos-linux | coordinator | test(scripts): land the Bun 1.4 memory harnesses with their review blockers closed |
| 1abb7925ea | 2026-09-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(devlog): record wp1/wp2 branch cleanup and the orphan-branch fail-open |
| 1ad131acb5 | 2026-08-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(update): stage, verify, and swap npm self-updates with rollback (#2079) |
| 1b3657ee45 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(plan): make the roadmap executable instead of deferring it |
| 1b3ecb8576 | 2026-10-04 | CODE | REJECT:test-only |  | lidge-jun_opencodex_03 | test: make provider proxy fixture DNS and child lifetime deterministic (#6578) |
| 1b54f2940b | 2026-09-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(config): describe apiKeys as data-plane credentials only (#5134) |
| 1b58f9c64a | 2026-07-15 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_03 | gui: skip url/css/fetch/t() fragments in i18n lint |
| 1b714712d6 | 2026-08-12 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_03 | fix(ci): let macOS retry Bun runtime crashes |
| 1b823d3332 | 2026-08-16 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_03 | fix(gui): scope the resolution watchdog to the bootstrap, never the prompt |
| 1b8c399560 | 2026-08-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(codex): decode TOML string escapes when reading injected routing values |
| 1b98b686be | 2026-09-11 | DOCS | COVERED-NOT-CITED launchctl-load-failure-zero-exit | cluster member, not cited | coordinator | docs(devlog): record the launchd repair/status lane |
| 1ba8deedbe | 2026-11-14 | CODE | REJECT:test-only |  | lidge-jun_opencodex_03 | test(link): make the revoke journal unreadable the same way on every platform (#8701) |
| 1bbd6b981e | 2026-08-28 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_03 | feat(cli): close the GUI-only gaps for storage, inspection, and native integrations |
| 1bf3606135 | 2026-06-21 | CODE | REJECT:inferred without observed platform evidence | systemd-output-specifier-full-quote-invalid | coordinator | fix passthrough stream idle disconnects (#10) |
| 1bffc28e45 | 2026-07-31 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(structure): document the management route areas the doc had skipped |
| 1c1ca060a4 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_03 | test(update): expose detached recovery failure evidence (#3623) |
| 1c27b3f176 | 2026-09-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_03 | test(chat): close the routing-history index before removing the combo test home |
| 1c2ccfe414 | 2026-06-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix: address PR #8 review — dynamic import, sync logging, toggle error |
| 1c36e7adac | 2026-07-29 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_03 | fix(gui): stop the account-pool card from printing its title twice |
| 1c4d779101 | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(codex): preserve Daybreak access programs in native catalog (#5898) |
| 1c7ab30978 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(cursor): seed Muse Spark 1.3 so live discovery can surface it (#4924) |
| 1c9227159c | 2026-10-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | feat(zed): experimental Zed Hosted AI provider, use at your own risk (carry #5912) (#6362) |
| 1c97e3c16f | 2026-11-08 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | ci: add targeted Windows native claim diagnostic lane (#8345) |
| 1ca08e6f1c | 2026-08-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(claude): sync agent roster on proxy startup (#2202) |
| 1cbb8c4702 | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(devlog): plan stack layer 7 — NIM vision classification and service repair |
| 1cd9d25517 | 2026-09-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | feat(sponsors): TokenLab Standard sponsor placement, README row and docs (#6240) |
| 1cf98c05d9 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | fix(providers): carry Mistral rate-limit recovery and OpenGateway tool-result handling for 2.90 (#7395) |
| 1d25776487 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_03 | feat(combos): suggested combos with paid-target consent (carry of #8739) (#8914) |
| 1d5c5c1c2b | 2026-11-17 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_03 | feat(oauth): require an explicit acknowledgement before any Google Antigravity sign-in (#8820) |
| 1d6775e118 | 2026-07-27 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_03 | ci(release): require exact Go release gates |
| 1d76525ebb | 2026-08-14 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(runtime): Bun 1.4 preview-dev roadmap with diff-level decade docs |
| 1d9e196e7d | 2026-07-30 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | fix(service): make Windows status locale independent |
| 1da366eaef | 2026-08-15 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_03 | feat(codex): give Windows a real termination path for app-servers |
| 1db81369b9 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_03 | docs(remote-hub): reconcile with PR4's review round across both locales and the skill |
| 1dc46f42eb | 2026-09-14 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(devlog): record the round 1 outcome (#4583) |
| 1de2463410 | 2026-08-03 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_04 | fix(gui): confirm a bulk disable happened instead of assuming it did |
| 1de2b71b02 | 2026-10-27 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_04 | ci: run import-graph tests on pull requests and verify merged batches on dev (#7782) |
| 1de91840af | 2026-09-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(codex): keep a bound thread's prompt cache and tell configured routing apart from adopted routing (#4581) |
| 1e1620f3d9 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(responses): normalize Codex tool catalogs and include for Meta Muse (#7985) |
| 1e16fe4c07 | 2026-09-07 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_04 | Merge axis five native display names (#3820) |
| 1e2095de89 | 2026-08-06 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_04 | feat(command-code): distinguish OAuth and API presets in the UI |
| 1e233a4bd1 | 2026-09-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(desktop): ship the startup surface as one page the policy can name (#5445) |
| 1e2eedb113 | 2026-06-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | Guard Codex shim internal commands |
| 1e3589531a | 2026-09-04 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_04 | feat(gui): make the brand a home control and add refresh-all-quotas to the provider overview (#3466) |
| 1e3c05037a | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(providers): supportsServiceTier + preserveResponsesReasoningContent reference rows, capability-gated fast |
| 1e46430e3f | 2026-08-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(claude): derive response.failed status from the classified error payload (#2769) |
| 1e6bd6d46f | 2026-07-20 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_04 | fix(service): scan all sc.exe streams for 1060 + sc-delete stale registration without exe |
| 1e6da364a3 | 2026-07-09 | DOCS | REJECT:docs-only | Removes old documents. | lidge-jun_opencodex_04 | devlog: remove completed plan documents |
| 1e7c45bc3d | 2026-08-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(cli): ocx agent sidecar --list shares the server candidate sets (#2188 L5) (#2211) |
| 1e8ed7c693 | 2026-08-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(codex): join history worker before returning |
| 1eab635492 | 2026-08-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(devlog): second audit round on the bug-fix roadmap |
| 1eae6478d5 | 2026-08-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(plan): adjudicate the external handoff and keep the probe record honest |
| 1eaf529f3c | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs: record track 2 protocol repair roadmap |
| 1edd55a093 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix: carry ChatGPT launcher, SOCKS5 TLS deadline and 429 triage docs (#7055, #7056, #6925) (#7065) |
| 1ee3be66d7 | 2026-07-27 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_04 | fix(storage): address phase-3 policy review and GUI lint |
| 1f00ff52b3 | 2026-09-03 | CODE | REJECT:test-only |  | lidge-jun_opencodex_04 | test(semver): measure the ReDoS guard as best-of-N, not one sample (#3345) |
| 1f07b68b8e | 2026-08-28 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_04 | fix(gui): warn when cleanup metadata is not saved |
| 1f146adf45 | 2026-07-10 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat: web-search stall timeout + progress stream, images proxy hardening, adapter error redaction |
| 1f3ace9f9d | 2026-08-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(routing): address review findings on route decision traces (RI-01) |
| 1f55000b3a | 2026-07-14 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_04 | test: skip symlink test on Windows without elevated symlink rights (EPERM) |
| 1f632d2e14 | 2026-11-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(claude): expose native Claude passthrough as a dashboard, CLI and API setting (#8860) |
| 1f634e7ac0 | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(storage): bind cleanup to preview digest and make it atomic |
| 1f794c6839 | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(storage): resolve remaining CodeRabbit cleanup review notes |
| 1f7ea03ed6 | 2026-07-22 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(devlog): record #202/#209 fixes + push + green CI (pre-merge report) |
| 1f83564a82 | 2026-08-05 | CODE | REF ext4-inode-reuse #86 |  | coordinator | fix(acl): dev:ino is not identity on ext4, where an unlinked inode comes straight back |
| 1f96e405a9 | 2026-10-16 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_04 | fix(claude): activate Windows picker after dormant startup (#7243) |
| 1fa020a908 | 2026-08-11 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_04 | fix(windows): preflight scheduler registration before teardown |
| 1fa0f6aadd | 2026-08-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(codex): stop calling a workspace denial a credential failure |
| 1fb4fdbc4b | 2026-06-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix: graceful shutdown drain + passthrough tee relay (Bun#32111) |
| 1fe4dfe21c | 2026-08-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs: refine Cross-Platform CI description in Turkish PR quality docs |
| 1ff6ba11f8 | 2026-08-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(devlog): record the v2.28.0 release and its CI evidence |
| 1ff816a8d6 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(devlog): fold audit round 1 into the lane territories and packets |
| 202b516b5a | 2026-10-09 | CODE | COVERED sigterm-ignored-needs-kill-escalation | cluster member, not cited | coordinator | fix(runtime): keep catalog probes async and reap aborted probe children (#6796) |
| 202ff8ab32 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(plan): wt2 root-cause delta + diff-level decade docs for the six bounds |
| 206888ec1b | 2026-11-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(providers): persist API-key cooldowns across restarts (#9107) |
| 20c513198e | 2026-08-11 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_04 | Add Traditional Chinese (zh-TW) localization for GUI, README, and docs (resync) (#1440) |
| 20fb0d335e | 2026-11-13 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_04 | fix(gui): name the leftover link key and trust-file refusals on the Remote Link page (#8617) |
| 21197ab503 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(quota): show non-zero DeepSeek balance wallets across currencies (#9153) |
| 213065e30b | 2026-09-12 | CODE | REJECT:refactor |  | lidge-jun_opencodex_04 | refactor(devin): retire the ACP adapter and give the shared adapter the tool-catalog nudge (#4415) |
| 215677d53a | 2026-07-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | cursor(native-exec): default to codex-sandbox (approve most), align docs |
| 2156fbe7fc | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | devlog: open the codex credential health chain unit |
| 21aec549db | 2026-08-22 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(vision): routed describer backend — options, gates, namespaced ids (#2188 roadmap 170) |
| 21aed9fee9 | 2026-10-02 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_04 | fix(service): wait out the npm Bun placeholder instead of executing it (#6441) |
| 21c459b480 | 2026-07-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | tooling: add pre-push hook matching the CI gate |
| 21ccf35dbe | 2026-09-29 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_04 | fix(windows): run the proxy at ABOVE_NORMAL priority so a saturated host cannot starve /healthz (#6209) |
| 21e3878011 | 2026-08-12 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_04 | Merge macOS blob capacity timeout stabilization |
| 21fb6e83e1 | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix: resolve combos by what they are, and check the documented discovery limits (#5216, #5215) (#5294) |
| 221617b807 | 2026-09-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(test): preserve lane output after timeouts and stabilize the Cursor stream-health watchdog (#3940) |
| 22309149cf | 2026-07-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | chore: retire the dev2-go Go native-port line |
| 22561a4598 | 2026-07-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix: Windows/Linux hardening - readonly steady-state history gate + CRLF-preserving injection |
| 22690823bd | 2026-11-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(egress): per-account routes for Codex pool accounts (#9113) |
| 22b22ae9cf | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix: P0 #5369 spill growth + P1 bug batch (#5421, #5008, #4191, #3522, #4779, #3661) (#5825) |
| 22cd62cb53 | 2026-08-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(ci): require canonical maintainer for issue_comment gate reruns |
| 22da7a4bc8 | 2026-09-06 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_04 | Merge pull request #3684 from lidge-jun/codex/d-3669-toml-01a07265 |
| 22e156e25a | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(doctor): report how the service actually got its Bun runtime |
| 22f2df6145 | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(web-search): honor the provider upstream HTTP version pin on both legs (#2908) |
| 233075a6c6 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(devlog): 260726 GUI/Grok improvement roadmap — 5 items, causes located |
| 2338d300e4 | 2026-08-17 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_04 | fix(gui): stop the compact-window dropdown from naming an old default |
| 23630d1e58 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs: plan final-head image stack delivery |
| 236a886f77 | 2026-10-30 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(codex): tier role auto-assign candidates by measured capability (#7624) |
| 238bb76b46 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(cursor): stop grok-4.6 tool-result echo from poisoning later turns (#4929) |
| 23a9b671e1 | 2026-10-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(codex): preserve stored-main ownership and scoped refresh refusal |
| 23f4349afe | 2026-08-14 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_04 | hardening: fold the depth ceiling into the safety scan and scan before parsing |
| 24024b4d45 | 2026-11-13 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_04 | ci: run Windows tests in fourteen shards with refreshed weights (#8605) |
| 2418291eba | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(fab00): record maintainer decisions (Fabric = opencodex subsystem, TS-native Supervisor); clean remaining |
| 2421b4f6e1 | 2026-06-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs: v2.1.2 patch verification results |
| 2421e44ceb | 2026-09-04 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(fast-row): expose Codex Fast to external clients as a selectable --fast row (#3457) |
| 2429dc54eb | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(update): field-scoped persistence with rendered commands and withheld error text (round 10) |
| 242ac1e539 | 2026-07-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(update): harden package-local native self-update |
| 242cbeb639 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(lab): rewrite raw POSIX path regex without ambiguous alternation (#5773) |
| 243bf2cca6 | 2026-10-15 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(oauth): pin generic pool conversations to request-local accounts (#7150) |
| 243d4f3072 | 2026-07-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(providers): split Kimi K3 context tiers |
| 24433825be | 2026-07-08 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs: document where to set unsafeAllowNativeLocalExec for Cursor |
| 2456ace098 | 2026-08-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(devlog): record the campaign disposition matrix |
| 2495af873d | 2026-11-17 | CODE | REJECT:test-only |  | lidge-jun_opencodex_04 | test: refuse real network egress from the test process |
| 24ae9b56f1 | 2026-11-19 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_04 | ci: raise the Ubuntu test shard timeout to 20 minutes (#8944) |
| 24b6a7f6f9 | 2026-09-21 | CODE | REJECT:test-only |  | lidge-jun_opencodex_04 | test(server): stop paying for eight route snapshots in the #848 provenance test (#5402) |
| 24c761a052 | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(credits): restore missing stacked-PR contributor attribution (#3787) [skip ci] |
| 24d8bbb9df | 2026-07-20 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_04 | feat(gui): read-only Storage diagnostics page (Phase 1 of #42) (#173) |
| 24e637f9c4 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs: separate operational identifiers in cache handoff |
| 24ee3e3fce | 2026-10-10 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(claude): add a 200k context-accounting opt-in (#6781) |
| 250ef01aee | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(cli): preserve default bind identity for guarded stops (#8221) |
| 2511302f07 | 2026-08-16 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(devlog): record WP2 landing + verification evidence (020 D addendum) |
| 252ed832d9 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs: document OAuth reliability and diagnostics |
| 254db138cb | 2026-08-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(codex): warn when a startup write leaves an app-server stale (#1046) |
| 256346356f | 2026-11-14 | DUP | DUP | 0ca81ff5c5 | patch-id | ci: give each macOS shard 30 minutes (owner decision) (#8717) |
| 2589be540b | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(messaging): report an expired deadline as operation_timeout when a stage timer fires first (#8850) |
| 25a42c840d | 2026-09-23 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs: put desktop downloads first in the README and on the landing page (#5638) |
| 25c24774b4 | 2026-08-03 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_04 | Merge pull request #899 from lidge-jun/codex/260803-ci-dev-shard |
| 2606f6f922 | 2026-10-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(models): add GPT-6.1 Terra alongside GPT-5.6 Terra (non-Cursor providers, catalog, pricing, docs) (#7779) |
| 261131d372 | 2026-10-30 | CODE | COVERED-NOT-CITED systemd-service-stop-kills-detached-child | cluster member, not cited | coordinator | fix(update): refuse dashboard restart under a systemd unit OpenCodex does not own (#7996) |
| 261abb7ff7 | 2026-07-27 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_04 | fix(memory): observe external Windows retention |
| 261b7e0121 | 2026-09-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(cli): stop a sibling start from persisting its port into config.port (#3232) |
| 26224ad6c4 | 2026-10-29 | CODE | REJECT:test-only |  | lidge-jun_opencodex_04 | test(codebuddy): feed the abort fixture's stdout once (#7948) |
| 2633c2ba5e | 2026-09-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(providers): send the Muse api version header and probe quota on demand |
| 2648ffa879 | 2026-08-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(codex): classify detail-scoped workspace denials (#2055) |
| 269d4700e9 | 2026-09-22 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_04 | ci(release): expose Linux bundler diagnostics for preview artifacts |
| 26a2e512ac | 2026-09-05 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_04 | fix(gui): stop the Claude pool toggle promising 429 failover it no longer owns (#3499) |
| 26cf8847a1 | 2026-07-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(cursor): nativeLocalExec policy mode (off/codex-sandbox/on) for server-driven local exec |
| 26dc5aa2b7 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(codex): detect stale app-server catalogs and stop advertising them (#857) |
| 271ee78527 | 2026-08-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(codex): bound upstream websocket buffering |
| 277291f43b | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(codex): refuse Reserve turns the Desktop authless opt-in cannot serve (#4968) |
| 2773540730 | 2026-08-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(server): bound live sideband websocket frames (#1398) |
| 27764f3425 | 2026-08-21 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_04 | chore(runtime): move the bundled Bun to 1.4.0 stable and retire the canary channel |
| 277d9771bc | 2026-11-16 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(combos): add machine-readable cause fields to combo_unavailable (#7965) (#8789) |
| 27867dc5cb | 2026-09-04 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | docs: add a platform-support reference page (#3440) |
| 27aaaa492e | 2026-08-09 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(devlog): plan the vision sidecar model eligibility filter |
| 27abfcdc15 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(issue-quality): accept equivalent structured bug evidence |
| 27c6993c54 | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(cursor): bound the replayed invocation and compare full tool identity (#2903) |
| 27fbfc3d23 | 2026-11-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(combos): add quota-only failover and a same-model guard (#9089) |
| 2817da817d | 2026-11-09 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(telemetry-collector): Cloudflare Worker + D1 collector and public stats API (#8304) |
| 282df532e3 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(codex): key pool affinity on the conversation cohort, not the thread (#4935) |
| 2858ac3b17 | 2026-09-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(link): add the #remote Remote Link page (#5807) |
| 28680d5c05 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(codex): read the CLI update job ledger again when a concurrent write replaced it (#8712) |
| 2869d2ff1b | 2026-08-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_04 | docs(devlog): close the Kiro duplicate-answer unit (#2838) |
| 2872420ceb | 2026-06-28 | CODE | REJECT:inferred without observed platform evidence | terminal-sighup-default-terminates-process | coordinator | fix(shutdown): handle SIGHUP gracefully (was forwarded but default-killed) |
| 2886f76646 | 2026-07-11 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_04 | ux(claude): add red warning for auto-connect, remove confirm popup + stale i18n keys |
| 289727ddaa | 2026-11-09 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_04 | feat(docs-site): public usage dashboard at opencodex.me/dashboard (#8308) |
| 28996a4cfb | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_04 | fix(kiro): use CLI wire contract without profiles |
| 28a8db5b20 | 2026-11-30 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_04 | fix(gui): invalidate in-flight locale load immediately in setLocale |
| 28b38f9150 | 2026-11-09 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_05 | ci: run heavy Linux jobs on the lidge self-hosted pool for trusted runs (#8369) |
| 28be76778f | 2026-09-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): close the remaining-seams unit with its landed record (#5411) |
| 28d88abf85 | 2026-09-21 | CODE | REJECT:repo-specific | Bundle invocation fails on first format; missing dependency is illustrative. | lidge-jun_opencodex_05 | fix(desktop): keep one local bundle format from destroying the rest (#5410) |
| 28f73f2db4 | 2026-08-05 | CODE | COVERED-NOT-CITED launchctl-domain-probe-errors | cluster member, not cited | coordinator | feat(codex): ownership stops being a hardcoded string |
| 293276e0de | 2026-08-14 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(runtime): record the green full-suite run under Bun 1.4 canary |
| 293c37d682 | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(devin-cli): resolve credential paths for the selected platform |
| 293cc12d59 | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(go/management): report the Codex runtime on /api/settings |
| 2941f959ad | 2026-09-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(responses): enforce the shutdown drain reserve on the injected spill clock (#4833) |
| 2948775b7a | 2026-09-27 | CODE | REJECT:inferred without observed platform evidence | macos-keychain-trust-new-ca | coordinator | fix(claude): keep picker CA signing key ephemeral (#6072) |
| 295159fb59 | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | perf(usage): index filtered ledger queries and resume append ingestion (#8391) |
| 2960430555 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(update): confirm the reinstalled service serves before skipping recovery |
| 296050e3a6 | 2026-08-05 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_05 | fix(acl): my fix demanded that icacls not change permissions |
| 296f0cee75 | 2026-09-28 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_05 | Merge pull request #6124 from lidge-jun/codex/t4-clients-proxy-train |
| 2971af8563 | 2026-10-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(combos): add opt-in cooldown recovery with configurable interval (#7723) |
| 297635602d | 2026-07-22 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(init): publish preserved rollback snapshot with no-replace copy |
| 297f29939c | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(advisor): apply the caller's paid-combo consent and device fallback policy (#7894) |
| 29849bb00a | 2026-07-23 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_05 | fix(codex): harden Windows Codex exec and isolate catalog resolve deps |
| 29a5278c1c | 2026-11-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(link): gated remote ocx, Child update contract and observation cache (#8505) |
| 29a812040f | 2026-11-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(quota): say why an API-key balance is unknown and when it was last read (#8519) |
| 29b8a64929 | 2026-07-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix: guardian re-counts before stopping; honest deferred-migration message |
| 29cc15f838 | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(fab00): Go authority decision + FAB-00 decision record + FAB-01 authority + handoff |
| 29cf993b43 | 2026-08-24 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | devlog: record wp1 delivery via PR #2487 and the two CI flakes |
| 29deed33db | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(go): finish config oauth and CLI parity |
| 29e796b0a5 | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(codex): close the silent paths into a Codex lockout (#5288) |
| 29f2643a1d | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): fold the WP1 pre-build audit blockers into the path-fix plan |
| 2a0f53089c | 2026-07-26 | CODE | REJECT:refactor |  | lidge-jun_opencodex_05 | refactor(go): consolidate registry reachability owners |
| 2a1f8ca9a7 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs: explain Windows Codex quota diagnostics and service proxy paths |
| 2a2f6e68f9 | 2026-08-23 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(compatibility): add fixture-backed OpenAI contract manifest (#2439) |
| 2a30d48e1f | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs: close verified C-lane integration record |
| 2a34906c1a | 2026-08-08 | CODE | REJECT:test-only |  | lidge-jun_opencodex_05 | test(gui): cover vision metadata and locale fallbacks |
| 2a38d8a0bb | 2026-06-30 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(antigravity): bundle agy model list + google-family brevity steering |
| 2a3cfa5abe | 2026-09-27 | CODE | REJECT:test fixture does not establish OS behavior | macos-acl-harmless-ancestor-grants | coordinator | fix(plugins): accept harmless macOS ACLs on trusted ancestors (#6012) |
| 2a44e3ad21 | 2026-08-29 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_05 | Merge pull request #2846 from lidge-jun/codex/wp9-2828-orphan-tables |
| 2a665a16af | 2026-10-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(codex): attribute reauth only to terminal probe evidence |
| 2a709df13e | 2026-08-14 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(lab): CL-10 public evidence operator and community integration |
| 2ab9d94863 | 2026-09-03 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(cursor): opt-in effort-variant rows for models outside Cursor's effort table (#3276) |
| 2abd7341a3 | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(logs): measure decode rate over observed generation (carry #6416) |
| 2acdb92522 | 2026-10-14 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(clients): add Qoder client integration and config export (#5950) |
| 2ace217bf1 | 2026-09-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(scripts): name the size exemptions after the reason they exist (#4706) [skip ci] |
| 2ad395a307 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(codex): fail conservative on enumeration errors and timestamp ties (#857) |
| 2ade543633 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(codex): scope the Bun provenance marker to the ensure call |
| 2b0ac07170 | 2026-09-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(cursor): surface the Private Inference local-mode installer for regular Cursor (#5905) |
| 2b19983bfd | 2026-09-17 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_05 | fix(ci,runtime): stop hiding the Bun runtime crash and pin back to 1.4.0 (#4821) |
| 2b5148b124 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(xai): publish the subscription lane's widest context rung for Grok 4.5-4.7 (#7701) |
| 2bb3d913dc | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(plan): fold audit round-1 blockers into wt3 bug-a docs |
| 2bd814db31 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | docs: cover the remaining 13 diff-touched declarations with JSDoc |
| 2bdbdf64ed | 2026-07-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(go/cli): bring config to oracle parity |
| 2becc77197 | 2026-08-04 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(codex): one owner for every byte gather reads, and for every absence |
| 2beeea6542 | 2026-08-10 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(usage): user-configurable per-model cost overlay (#1010) |
| 2bf8ec6c19 | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(providers): classify Meta's Muse Code refusal as a plan restriction (#8396) |
| 2c01f56484 | 2026-11-08 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): design Child-to-Home account move over Remote Link (OCX-4) (#7495) |
| 2c123e8d93 | 2026-08-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | docs: stop shipping locale pages that state the opposite of the code |
| 2c26549d00 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): close the gpt-5.4 retirement unit |
| 2c4393b632 | 2026-09-10 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(oauth): report an explicit account plan field for OAuth providers |
| 2c5022c24c | 2026-09-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(codex): native-main device reauth API for headless hubs (#3898) |
| 2c53ff33d7 | 2026-06-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(docs): brand logo + Korean & Chinese localization |
| 2c5b74b7c1 | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(integrations): close the last two blockers — a cross-process race and a lock misclassification |
| 2c68d2f97d | 2026-07-25 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): PR/Issue triage 260725 — tier analysis + priority matrix |
| 2c7c6c9ed1 | 2026-08-07 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(management): normalize vision reasoning at write boundary |
| 2c8b3979fe | 2026-11-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_05 | fix(tests): use native homes in launchd fixture (#8245) |
| 2ca521a20e | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(codex): six audit rounds, and the plan that did not survive them |
| 2cc95ca05f | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(step-cli): reserve session capacity for other callers (carry #9211) (#9239) |
| 2cdbf66a23 | 2026-08-13 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_05 | Merge pull request #1600 from lidge-jun/codex/ci-macos-flake-timeouts |
| 2d0c6a99c4 | 2026-07-31 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(service): verify the proxy is really gone before reporting a stop (#764) |
| 2d2472f167 | 2026-09-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(clients): add guarded Kilo managed config export |
| 2d3c05fa9e | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(codex): refresh the catalog when paginated history refuses injection (#4411) |
| 2d5228e048 | 2026-09-28 | CODE | COVERED-NOT-CITED service-versioned-executable-path-stale | cluster member, not cited | coordinator | fix(service): keep shell-local multishell paths out of service launchers (#6168) |
| 2d5dc2a686 | 2026-08-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(responses): cover non-streaming passthrough and case-insensitive model gate |
| 2d5e080dea | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(substrate): make the contract complete, so it can actually be collected |
| 2d68a3e081 | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): absorb audit r3 FAIL — five workflow findings, and restore the stacked PR |
| 2d7b945b63 | 2026-08-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(service): build service definitions from an injected proxy env, not process.env |
| 2daf3ddb0d | 2026-08-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): record the merge and its post-merge audit |
| 2dc60a30a9 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): triage execution — author-work request plan (050) |
| 2dec4be4fd | 2026-09-22 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_05 | ci: isolate macOS shard subprocesses in bounded fresh batches (#5520) |
| 2df92a2703 | 2026-08-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(service): fail closed on unknown installation state |
| 2e0d60703d | 2026-10-09 | CODE | REJECT:test-only |  | lidge-jun_opencodex_05 | test(link): isolate the remote-prelude tests from a host-installed ocx (#6787) |
| 2e1c211e96 | 2026-08-20 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_05 | fix(ci): give the Windows leg the budgets and the crash retry it never had |
| 2e55fd3c72 | 2026-09-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): state clients-proxy carry requirements without defect narrative |
| 2e6dd1ae67 | 2026-07-22 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_05 | gui: add Claude Code workspace view (section rail + main pane) |
| 2e8f63da8b | 2026-11-12 | CODE | COVERED-NOT-CITED pid-reuse-stale-process-identity | cluster member, not cited | coordinator | fix(start): recover a same-host record left by an earlier lifetime of this PID (#8562) |
| 2ea9ba7df4 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(diagnostics): preserve bounded launcher failure evidence |
| 2eb709dcef | 2026-07-29 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_05 | chore(go/server): re-embed the GUI for the reconciled dev2-go head |
| 2eb7499434 | 2026-07-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(plan): separate the Windows CI red into three failure modes |
| 2efb887b82 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(proxy): address audit round-1 findings for retryOn429 |
| 2f025814f3 | 2026-09-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): record the 2.58.0 release evidence (#4918) |
| 2f0e85a1e6 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | Bind roster projection tests to their isolated native Codex login |
| 2f38a6d43e | 2026-11-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(codex): reduce repeated uploads and continuation storage (#7806) |
| 2f641cc44e | 2026-09-25 | CODE | REJECT:inferred without observed platform evidence | macos-ps-command-argv-ambiguous | coordinator | feat(link): add /api/link routes, the tunnel supervisor and ocx link (#5803) |
| 2fb11f4a02 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): record the admin-token local-UX unit (#3504) |
| 2fb2dfb947 | 2026-09-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | Make background-service runtime ownership durable, and stop every path that would undo it (#5386) |
| 2fb74c151b | 2026-09-13 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_05 | fix(codex): distinguish model availability from auth failure |
| 2fb7a052ae | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(go/cli): make the management client actually reach an authenticated proxy |
| 2fc97f7d94 | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs: name the current native-exec control in the remaining four locales |
| 2fe6d21005 | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(cli): the shell hook follows the same opt-in as the injection it serves |
| 2ff7f3385d | 2026-09-20 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(desktop): land the desktop application stack on dev (#5318) |
| 300039727c | 2026-06-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(eventstream): cancel reader on early termination to stop orphaned-read crash |
| 300e426569 | 2026-10-15 | CODE | COVERED-NOT-CITED launchctl-bootout-bootstrap-race | cluster member, not cited | coordinator | fix(claude): carry translated-lane server tools, refusal/cap/TTL fixes and usage metering (#7194, #7201, #7176 |
| 302178d36c | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(responses): reset shell replay batch at orphan output |
| 302610ac38 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | Prefer the newest Blue model among healthy eligible pool accounts |
| 302c4c37ed | 2026-09-18 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(account-pool): show what the usage threshold means per strategy (#4982) |
| 3055a2f0ab | 2026-09-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(cli): load the installed data-plane token before a foreground start binds |
| 305775588d | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): 260726 issue loop roadmap — 21 issues triaged, 3 phases at diff level |
| 30764e4575 | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(claude): keep auto reachable and stop reading our own key as user auth |
| 3080d63660 | 2026-08-03 | CODE | REJECT:test-only |  | lidge-jun_opencodex_05 | test(integrations): register the native toggle in the headless parity sweep |
| 308787a477 | 2026-07-10 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat: add subagent effort and stabilize preview CI |
| 3092b55578 | 2026-09-30 | CODE | REJECT:inferred without observed platform evidence | bun-standalone-native-addon-external | coordinator | fix(packaging): ship keyring native addon with desktop sidecar (#6161) |
| 3098e3a025 | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(storage): give the event loop a turn per directory in the async storage scan |
| 30d2b85045 | 2026-09-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(auth): restore caller Direct credentials on canonical reroutes under Direct own predicate |
| 30ddfd8b8f | 2026-07-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_05 | fix(gui): gate OpenAI recovery on canonical provider shape |
| 30faf65629 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_05 | test(lab): isolate output byte limit from timeout fixtures |
| 31066bb357 | 2026-08-06 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_05 | feat(integrations): add OMP client support |
| 31555ce2ac | 2026-11-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | chore(catalog): drop orphaned docstring at end of restore.ts (#8973) |
| 316497fcae | 2026-08-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(relay-eager): close a mid-stream reset with a real response.failed tail |
| 316a8855c1 | 2026-08-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs: enrich Turkish documentation pages preserving full technical tables and specs |
| 3183a990c9 | 2026-07-19 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_05 | fix(windows): honest timeout diagnostics, bounded retry, and configurable ACL budget |
| 3195c71942 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(plan): stop journal recovery from overwriting other people's edits |
| 31c82df7d7 | 2026-06-25 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | [agent] docs: fix 11 Frontend audit issues in devlog 290 UI spec |
| 31cd723414 | 2026-10-13 | CODE | REJECT:inferred without observed platform evidence | launchctl-smd-submitted-job-path | coordinator | fix(desktop): credit smd-submitted Start at Login job (#7019) (#7033) |
| 31fc2489ce | 2026-11-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs: add PR 8105 platform comparisons |
| 321c411967 | 2026-12-07 | CODE | REJECT:inferred without observed platform evidence | macos-netstat-extended-owner-output | coordinator | fix(service,windows,link): carry O3 Windows / Update / Link / Service wave (#9400) |
| 322ff6c78d | 2026-12-02 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_05 | feat(gui): collapse desktop sidebar into a 56px icon rail |
| 32593510f2 | 2026-07-14 | DUP | DUP | 1f55000b3a | patch-id | test: skip symlink test on Windows without elevated symlink rights (EPERM) |
| 32669e34f3 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(governance): permit explicit maintainer dev integration |
| 3275b5a274 | 2026-09-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_05 | docs(devlog): remote hub restack planning unit (#3149) |
| 327e3eed3b | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(update): drop wrap indentation before redacting, and accept a symlinked cache root (round 4) |
| 328ce95814 | 2026-10-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_05 | fix(spend): classify synced state paths with POSIX rules on every host (#6414) |
| 329d91b077 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(advisor): carry bounded retention and adaptive consultation (#7134, #7124) (#7219) |
| 32a25c85ef | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(anthropic): eject an OAuth account whose access token was revoked (#6832) |
| 32abcc363d | 2026-10-09 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_06 | fix(launcher): fall back to a validated PATH Bun and warn on lifecycle version skew (#6807) |
| 32c56a8295 | 2026-08-03 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_06 | ci: build the GUI in every job that runs the root suite |
| 32d50cb22c | 2026-08-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_06 | test(service): runLaunchctl carries its exit status now |
| 330470e740 | 2026-09-01 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_06 | fix(stop): typed stop outcome so a history-only failure does not abort the update (#3008) (#3118) |
| 33081062ff | 2026-07-09 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs-site: document 3-state multi-agent mode + ultra (en/ko/zh-cn) |
| 330d6c499c | 2026-09-04 | DOCS | REJECT:windows-only |  | lidge-jun_opencodex_06 | docs(devlog): plan cross-platform parity and the Windows identity decode fix (#3436) |
| 335449e7ac | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(desktop): preserve native mode and owned route transactions |
| 339077bc88 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): bugfix 857 — stale-roster fix plan (050) |
| 339b8a05fb | 2026-08-05 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_06 | fix(gui): address CodeRabbit review findings |
| 33ec795e40 | 2026-10-05 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_06 | fix(gui): short sidebars, Claude sidecar rows, Save errors and legacy #debug after the GUI regroup (#6612) |
| 341d71dd55 | 2026-09-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(models): edit manual token prices and preserve explicit zero [skip ci] |
| 34332bb785 | 2026-09-21 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs: one developer-role policy in the Chat contract, the reference and the translations (#5373) |
| 343c87bcfb | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(antigravity): consolidate multi-account discovery and model-denial routing (#7835) |
| 345e2175c5 | 2026-09-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): Cursor bundle effort-table roadmap (260902_cursor_bundle_effort_table wp0) (#3272) |
| 3462ef999e | 2026-08-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_06 | test(gui): allowlist the position label where its key now lives |
| 349588e2f1 | 2026-10-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(models): project drifted discovery reads without mutating live policy (#6333) |
| 34a42b393a | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(subagents): add opt-in Claude Code model force |
| 34a872c3b4 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(anthropic-pool): lift 429 quota cooldowns from a background usage read (carry #8504) (#8531) |
| 34bf006fd9 | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(link): verify Child runtime relay and add fingerprint-bound CLI enrollment (#6955) |
| 34c9e98025 | 2026-09-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(responses): stop the background write storm on responses-state.json (#3289) |
| 34ddb4d5fd | 2026-09-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(release): pipeline correctness for Windows packaging, checksums, publication ordering, and process identit |
| 34de6063a9 | 2026-09-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(codex): pace quota recovery queries (#6179) |
| 34f18c1e72 | 2026-08-21 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_06 | Merge pull request #2272 from ntdatt812/fix/pi-route-path-sep |
| 34f1a00846 | 2026-06-21 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_06 | Skip Unix shim execution test on Windows |
| 351f44ff75 | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): record #4147, #3859, and the #4141 unblock |
| 355640da90 | 2026-08-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): reuse the existing trusted System32 resolver in the #1149 plan |
| 3569242637 | 2026-07-31 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_06 | fix(ci): repair the three failures the Windows panic was hiding |
| 357d907a72 | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): plan the dev CI lane restructure before touching a workflow |
| 3580fc9d68 | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(responses): preserve Codex client metadata on routed requests (#8193) |
| 358e1ee1e4 | 2026-09-08 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): archive the 2.48.0 release train record |
| 359616ef20 | 2026-09-24 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_06 | test(claude): skip POSIX mode checks for picker files on Windows (#5734) |
| 35969857f2 | 2026-09-15 | CODE | REJECT:refactor |  | lidge-jun_opencodex_06 | refactor(codex,providers): split routing and quota behind facades |
| 35a89903ca | 2026-08-24 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | devlog: owner backlog closeout — wp6-wp11 records and closing reconciliation (#2456) |
| 35b344a7d0 | 2026-07-25 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_06 | fix(gui): document /v1/models auth in German API Access copy |
| 35d28a02fa | 2026-06-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix: classify codex upstream outcomes |
| 35ddb123a8 | 2026-09-06 | MERGE | REJECT:windows-only |  | lidge-jun_opencodex_06 | Merge pull request #3696 from lidge-jun/codex/a-00-windows-fixtures |
| 35f267d409 | 2026-09-27 | CODE | REJECT:inferred without observed platform evidence | macos-acl-beyond-mode-bits | coordinator | feat: integrate non-GUI enhancement batch 10B (#5992) |
| 360b66b3c9 | 2026-08-20 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_06 | fix(service): fail closed on the Windows ACL when a definition holds a credential |
| 3613094349 | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): plan the 260727 bug triage loop (issue/PR matrices + #539 RCA) |
| 3618baac41 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(cli): hand package launchers off to the Desktop ocx (#6818) |
| 362771a2e9 | 2026-08-04 | CODE | REJECT:test-only |  | lidge-jun_opencodex_06 | test(service): make the preflight guard call the production selector |
| 36356a667e | 2026-09-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(codex): avoid reauthentication advice for rate-limited warmup |
| 36a886cafe | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(usage): draw one timeline series per model across pool accounts (#5587) |
| 36ab8cd3ea | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(opencode): separate local management catalog authority from inference |
| 36aed0bf0e | 2026-08-14 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_06 | release: v2.17.0 |
| 36de83fb92 | 2026-07-27 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_06 | fix(gui): give every copy affordance one honest protocol |
| 36ee226e78 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(link): cap a late grant at the first deadline and keep the orphan flag for an unreadable pidfile (#8610) |
| 36ff16e6ed | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): fold audit round 2 into the merge-round plan |
| 371aa579d6 | 2026-07-31 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_06 | fix(windows): resolve PATH whatever casing the child was handed |
| 372642757c | 2026-09-21 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs: fold the desktop app into a beta section and record install locations (#5417) |
| 372d7136db | 2026-11-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): R5 platform, test-hygiene and resource-bound triage roadmap |
| 3732baf029 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(integrations): Gemini API inbound and one-click Antigravity app and agy CLI connection (#8742) |
| 374a63a9d6 | 2026-07-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(usage): cumulative estimated cost row on Usage page (WP6) |
| 377f22991f | 2026-08-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(sidecar): shared auth module with login-shaped flags and auth slots (#2188 L1) (#2203) |
| 3780253c69 | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(desktop): integrate the title bar into the sidebar top strip (#5910) |
| 3781448a57 | 2026-07-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(stream): runtime stream-capability gate + persisted streamMode setting (#314 WP1) |
| 3785915d78 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(responses): carry incomplete reasons, terminal refusals, offline continuation tests and MiMo envelope repa |
| 37ad7e771b | 2026-09-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): record Claude contract hardening and PR carries outcome (#6219) |
| 37b4b2d6c6 | 2026-07-12 | CODE | REJECT:test-only |  | lidge-jun_opencodex_06 | test: isolate aggregate test files |
| 37c98b8add | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix: repair dev after the triage merges (ws+unix in the test network guard, Spanish adapters parity) (#8874) |
| 37f93da6ac | 2026-09-24 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(readme): show desktop chips openly and fold the full desktop section under the CLI install (#5719) |
| 37fb381214 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(combos): document supported-rung default fallback across locales |
| 37fcd2470a | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(oauth): code-display login mode for hosts with no reachable localhost (carry #6239) (#7170) |
| 384253a7d6 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(codex): guard the first read in the history injection preflight (#5007) |
| 3842ebcc59 | 2026-11-10 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_06 | ci: refresh the Windows shard durations from batch 42694893702 (#8463) |
| 385d2d9637 | 2026-07-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat: show Kimi subscription quotas |
| 386303af1c | 2026-09-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(responses,codex): stop charging a send that never happened, and let a reauthenticated account back in (#46 |
| 386c3bbadb | 2026-10-29 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs: lead with one local gateway for every coding tool (#7925) |
| 38a2d9fb84 | 2026-09-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(codex): give V2 threads real lineage and place a child on its parent's serving account (#4546) (#4640) |
| 38a3c89fe3 | 2026-07-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(grok): data-safety hardening for config inject/strip |
| 38a5ab9fc4 | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(macos): menu bar companion + widget, with CodexBar-style usage monitor integrated into Usage (#5196) |
| 38b0c09b66 | 2026-09-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): drop the duplicated plan docs from the providers home/quota unit (#3473) |
| 38d3834292 | 2026-08-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(gui,cli): surface the partial-success apply instead of a clean success |
| 390b69f2c8 | 2026-09-27 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_06 | fix(claude): report a Windows system proxy that bypasses Desktop first-party (#6065) |
| 391e40d230 | 2026-09-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(responses): normalize invented default. namespace back to the declared bare tool (#4264) |
| 3932acb83f | 2026-07-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | provider(pr128-stack): restore header precedence, drop unused icon hints + premature mimo alias, bound non-JSO |
| 39409f9e81 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): plan the 260911 lane dispatch round |
| 39459adb24 | 2026-09-05 | DOCS | REJECT:windows-only |  | lidge-jun_opencodex_06 | docs: record final Windows six-shard green evidence |
| 3953f11fa6 | 2026-10-05 | CODE | REJECT:inferred without observed platform evidence | posix-path-skips-nonexecutable-files | coordinator | fix(codex): skip non-executable POSIX PATH entries in readiness checks (#6493) |
| 3955e10402 | 2026-09-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(codex): fence main quota activation recovery [skip ci] |
| 3982bb76c6 | 2026-09-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): scan the priority-70 backlog for round 2 and lock the roadmap (#3087) |
| 39984bdc88 | 2026-07-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(claude): native CLI context accounting + subagent tier slots + smarter caching |
| 39b0eeedaa | 2026-08-17 | DOCS | REJECT:windows-only |  | lidge-jun_opencodex_06 | devlog: open the Windows stability program unit |
| 3a35fa2d87 | 2026-09-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs: hand off GUI UX release train lane |
| 3a52982378 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(clients): stop advertising native models the proxy cannot route (#9191) |
| 3a5c3a3c22 | 2026-09-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): plan train 3 B5 |
| 3a84020d79 | 2026-11-16 | CODE | REJECT:test-only |  | lidge-jun_opencodex_06 | test(config): rerun an uninstall refused by a busy ownership lock in the racing test (#8822) |
| 3a9c4d2974 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat: close the three verified triage gaps (fable-5-1 metadata, #3284 credit, Ultra Fast opt-in) (#3478) |
| 3aab264e3c | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_06 | test(layout): move lib, config, clients, usage, vision, web-search into tests/<domain>/ (#3497) (#3510) |
| 3abde54377 | 2026-09-23 | CODE | REJECT:inferred without observed platform evidence | macos-no-gnu-timeout | coordinator | fix(ci): run Bun test batches without GNU timeout (#5456) |
| 3ac3107824 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(combos): preserve reset metadata with bounded cooldown waits (carry of #3329) (#3606) |
| 3aee9c5b28 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(integrations): know what is on disk and whether we put it there |
| 3b1d5c3c9c | 2026-08-07 | CODE | REJECT:insufficient-evidence (verifier: no recorded crash, test comments only) | bun-isolated-worker-teardown-crash | coordinator | fix(storage): settle worker teardown on Linux |
| 3b1fdd8d8b | 2026-09-21 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_06 | fix(desktop): make the Windows shell load its own origin and hide the console (#5399) |
| 3b3fe21d45 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(integrations): carry truthful Codex toggle semantics (#3556) (#3617) |
| 3b457aa5c1 | 2026-09-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(models): explain the discovery dependency when model sync fails |
| 3b4c76e334 | 2026-07-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_06 | test(go): rehearse native release transition |
| 3b4e04ae10 | 2026-10-26 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | fix(test): bind and serialize queue lock ownership (#7508) |
| 3b605fdddd | 2026-08-03 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(fab00): trim trailing blank lines (git diff --check) |
| 3b6b6ce066 | 2026-11-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_06 | test(git): compare the linked worktree's config with native canonical paths (#8690) |
| 3b82b16e20 | 2026-07-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(server): production hardening from security + robustness audit |
| 3b8f948767 | 2026-08-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(lab): CL-08 bounded automation with trusted live-route dispatch (#1447) |
| 3b9cddf00a | 2026-09-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): close the multiplatform QA and GUI unit (#3181) |
| 3b9fc865fa | 2026-10-09 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_06 | fix(service): preflight the selected Bun before baking it into Windows launchers (replaces #6695) (#6812) |
| 3baa47ceb5 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(codex): reject terminal vision helpers at Reserve dispatch boundaries |
| 3bad68099c | 2026-07-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_06 | feat(gui): add aggregate overview dashboard (Phase 010) |
| 3bae88cce7 | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(antigravity): group discovered effort families across versions (#6501) |
| 3bb0794989 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(openrouter): report a stalled endpoint body as a timeout, and word ordering and read-only hints precisely |
| 3bba8e7627 | 2026-08-02 | CODE | REJECT:inferred without observed platform evidence | atomic-rename-replaces-symlink | coordinator | fix(config): preserve symlinked destinations in atomic writes |
| 3bd6873c86 | 2026-08-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(responses): keep the terminal-guard continuation on the shared transient budget |
| 3bf0ae126a | 2026-09-12 | CODE | COVERED setsid-escapes-process-group-cleanup | cluster member, not cited | coordinator | feat(remote): carry bounded executor and hub runtime adapters |
| 3c0ed3bc68 | 2026-11-25 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_06 | Fix checked stop on localized Windows Task Scheduler states (#9041) |
| 3c2eb3fe3e | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(aside): centralize profile mutations and preserve backup sources |
| 3c2ff0788f | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_06 | feat(go/storage): port the quarantine staging primitives |
| 3c38b95296 | 2026-09-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(codex): reconcile manual reset cooldowns with fresh owned usage |
| 3c8e1e7285 | 2026-11-16 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_06 | feat(desktop): headless Windows Desktop updater (ocx update --desktop) (#8795) |
| 3c920af5f7 | 2026-09-05 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_06 | ci(windows): six shards instead of four, ceiling unchanged (#3572) |
| 3ca3897f30 | 2026-09-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs: close GUI UX lane handoff |
| 3cb0484ad8 | 2026-08-09 | CODE | REJECT:test-only |  | lidge-jun_opencodex_06 | test(config): cover fixed POSIX ps fallback |
| 3cb23eb765 | 2026-09-30 | DUP | DUP | 11782eedc3 | patch-id | fix(release): sign the packaged macOS keyring addons before notarization (#6271) |
| 3cc3e98934 | 2026-08-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_06 | docs(devlog): record Wave 3/4 progress, audit corrections, and verification |
| 3cd78023cf | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | feat(models): edit a routed model's capability axes in place |
| 3cede952bf | 2026-08-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(web-search): reject malformed forced-answer passes and silent completions (#1001) |
| 3d13f1eb22 | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_06 | fix(codex): heal injected-config drift and refine external-owner detection (#6074) |
| 3d2e9571cf | 2026-09-11 | DOCS | COVERED launchd-caches-loaded-plist | cluster member, not cited | coordinator | docs(devlog): name both unguarded writers of the live launchd assets |
| 3d49c4f26c | 2026-12-07 | CODE | REJECT:reuse is a theoretical risk; observed test covers missed cleanup, not identifier reuse | process-group-id-reuse | coordinator | fix(agy-acp): signal a tracked tree only while its leader has not exited |
| 3d5e7037b5 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(remote): plan layered workspace carry from PR 3458 |
| 3d77e3dacf | 2026-10-02 | CODE | REJECT:no-platform-mechanism | Gatekeeper note incidental to application lifecycle fix. | lidge-jun_opencodex_07 | fix(claude): start the intercept pair on demand instead of asking for a restart (#6428) |
| 3d83dd0468 | 2026-07-24 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): 260724_gpt_live_hotfix P — #379 status + release plan |
| 3dafc9c6f3 | 2026-07-27 | DOCS | REJECT:product-specific test sentinel rather than OS mechanism | macos-private-tmp-stack-path-test | coordinator | docs(go): lock current-dev native cutover roadmap |
| 3dc7bd19bd | 2026-09-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(catalog): pin pricingStatus on the wire and align the Free switch placement |
| 3dcb3f4afb | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(go): apply Codex account selection immediately |
| 3dd5c27f81 | 2026-08-05 | CODE | COVERED-NOT-CITED launchctl-domain-probe-errors | cluster member, not cited | coordinator | wip: checkpoint before mutation checks |
| 3dddcdafe7 | 2026-08-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(lab): reject POSIX paths before ledger admission |
| 3e23b4bcd4 | 2026-08-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(models): add --set-all to context value CLI command |
| 3e2d467e8b | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(gui): drop the duplicate Claude row and finish the panel lifecycles |
| 3e3a028fe8 | 2026-08-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(anthropic): classify capitalized/dotted Claude ids as adaptive thinking (#2483) |
| 3e58c2ce3e | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(anthropic): recover API-key credit-balance refusals before output (#6962) |
| 3e8a4ba336 | 2026-07-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): wp4 plan + receipt (ensure/restart hardening, heartbeat decision) |
| 3e9b7483ed | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(codex): stop reporting every history failure as a Codex DB lock |
| 3ec1af6209 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(responses): relay native multi-agent function-result injection (#4858) |
| 3f0481937a | 2026-07-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(docs-site): split Benchmarks into its own sidebar category with per-domain pages |
| 3f05fa007f | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(gui): give the Codex account modal the login URL, not just a copy button |
| 3f07a72937 | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(go): wire CLI OAuth and diagnostics |
| 3f5530ba86 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | test(link): verify activity-holds crash points portably on Windows (#8669) |
| 3f5d1412ce | 2026-09-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | test(config): give the config-lock holder child a platform-policy readiness budget and stop masking readiness  |
| 3f6dc6e102 | 2026-06-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(cli): add 'ocx doctor' for WSL/network diagnostics |
| 3fc1eff434 | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | docs: carry agent guidance hardening onto dev2-go (#583) |
| 3fc41591a3 | 2026-08-21 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_07 | Merge pull request #2208 from luvs01/agent/bound-orphan-call-reordering |
| 3fc82f6c2c | 2026-08-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | docs(skill): add the repo-owned ocx operating skill with a generated surface map |
| 3fca50c041 | 2026-10-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(antigravity): rotate web-search validation refusals (#6710) |
| 3fd2399a66 | 2026-08-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(codex): H, held across the database, the manifest and the rollouts together |
| 3fd27a92e4 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | docs-site: add agent quickstart, combos guide, proxy formats and management API references |
| 3fda507490 | 2026-08-19 | DOCS | REF systemctl-user-needs-runtime-dir #97 |  | coordinator | docs(devlog): carry the unclaimed-bug selection unit onto the fix branch |
| 3ff57ce492 | 2026-09-10 | DUP | DUP | 3dc7bd19bd | patch-id | fix(catalog): pin pricingStatus on the wire and align the Free switch placement |
| 4025d92464 | 2026-08-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(tray): let service wrapper exit 0 on live proxy and scope wrapper kill |
| 403b6b2ac2 | 2026-09-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | test(ci): derive the release-verify fixture's signed set from the updater table (#5425) |
| 406606a87e | 2026-09-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): record the 2.57.0 release and its registry propagation state (#4832) |
| 4067004414 | 2026-09-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(spend): require one writer lease per state directory for the spend journal (#5157) |
| 408652698d | 2026-09-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | test(auth): seed the pool quota after the clock is pinned (#3147) |
| 408f1d423d | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(combos): require explicit consent for metered targets (carry #6839) (#7159) |
| 4091ed1ca8 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(plan): restore provenance instead of inferring it |
| 40e183e1e2 | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(provider): mirror the Zen lock-in note into the seven translated locales |
| 40fdc3deec | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(storage): restore quarantined archived sessions (phase 2.1 of #42) (#558) |
| 4118b90ba4 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(codex): add confirmed POSIX CLI updates and durable job status (#7586) |
| 411e5f87d8 | 2026-08-24 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | devlog: v2.32.1 hotfix train roadmap unit (260824) |
| 413b6b2a76 | 2026-09-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(live): relay sideband turn metadata and client closes, and stage realtime voice fixtures (#4748) |
| 4155cf4dc0 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(anthropic-pool): recover aggregate 429 cooldowns once the spent window reopens (#9237) |
| 415759366c | 2026-08-30 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): record the final gate for the cursor tool-continuation unit (#2977) |
| 4163de5635 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): triage execution — merge-candidate gate checklist (010) |
| 417ce9ea8d | 2026-08-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | docs: retire the 350k figure the compact window no longer uses |
| 4180067b4a | 2026-08-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): close wp2 planning after four audit rounds and record the wp3 review (#3036) |
| 4188f5a022 | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): close macOS restart repair |
| 4189cd0bc2 | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(go/cli): port the combo and route commands |
| 419860b72e | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(codex): deduplicate unchanged effort clamp observations (#7005) |
| 41af6168e3 | 2026-08-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(relay): bound the SSE inspector and give the tee path a real disconnect |
| 41b9ec0370 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(codex): let operators choose the injected provider display name (#4965) |
| 41ba8028cf | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix: keep fenced proxies restartable and failed Windows updates recoverable (#5496, #5624) (#5643) |
| 41bd7e45eb | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(startup): verify live Desktop recovery before CLI cold start (#7797) |
| 41d7d4c3e4 | 2026-08-30 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_07 | fix(windows): repair the two dispatch-only Windows test failures (#2968) |
| 41ff15fd2c | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): record the guided-tour interview decisions and contradiction scan |
| 420db62744 | 2026-08-15 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): 260815 triage execution and final verification record (#1737) |
| 4212601edb | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): bind the detector env, own the config baseline, and label the daemon snapshot |
| 421e4a6b46 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | ci(release): sign Windows binaries and MSI via SignPath (#7207) (#7356) |
| 4220f313af | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | docs(runtime): describe packaged Go cutover |
| 4222989ff4 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(anthropic): add anthropic2, an independent Anthropic account pool with a green Pool 2 mark (#6743) |
| 422e5ad448 | 2026-09-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): record clients/proxy lane outcome |
| 4254fce00f | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): record #1891 landing and the one full-suite failure |
| 42a571f13a | 2026-10-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix: demote developer to user for OrcaSAQ-2 leading-system template (#6711) |
| 430570548d | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(go/management): reach the ported storage layer from the dashboard |
| 43227ac070 | 2026-08-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(responses): close two post-merge review findings (#2500) |
| 43232a4d97 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(claude): bound the picker front's discard of an abandoned upload |
| 43248e499a | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(proxy): accept dotted ns.name tool echo alongside ns__name (#3403) |
| 433764e9d8 | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(grok): keep coupon callers on an operation that may still be spending (#6916) |
| 4368bb3520 | 2026-08-11 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_07 | fix(windows): type ARM64 principal fallback failure |
| 438b36c31f | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(plan): split WP4 into release gates and deferred updater rework |
| 43b02ef7ee | 2026-09-28 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_07 | fix(service): prove the Windows manager behind guarded stops (#6165) |
| 43cd1ade10 | 2026-09-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs: remove remote runner access details from offload notes (#4623) |
| 43dbcee265 | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(service): keep a vanished recorded home foreign |
| 43e2e4e576 | 2026-11-03 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_07 | fix(link): keep Windows containment refusal at 126; correct the #8100 fan-out test fixture (#8106) |
| 43ed4353ca | 2026-09-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | docs(gui): expose Factory Droid integration and documented setup |
| 43f442968d | 2026-07-29 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_07 | merge: security hardening batch 1 (#697) |
| 43f872f42f | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | test: make codex-runtime, client-connect and loopback-listener tests deterministic (#7552) |
| 43fd06bc3b | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | docs(devlog): close the docs-only roadmap cycle for the governance intake |
| 4430742f6e | 2026-08-21 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_07 | scripts: add Windows Codex desktop full-restart helper |
| 443879172e | 2026-07-22 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | gui: add Models workspace view (provider rail + main pane) |
| 44392b56aa | 2026-09-16 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_07 | Merge pull request #4777 from lidge-jun/codex/cx3-account-change-file-scope |
| 4448e98a60 | 2026-10-02 | CODE | REJECT:inferred without observed platform evidence | macos-cloud-sync-transient-hardlinks | coordinator | fix(spend): name the refused ledger file and condition, warn on synced state directories (#6398) |
| 447b7769fc | 2026-08-15 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_07 | Merge PR #1714 into dev (triage 260815) |
| 44a0040138 | 2026-08-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(gui): clear a stale install failure once that action succeeded (#1245) |
| 44a393cc5f | 2026-07-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(gui): warn before high-risk subscription OAuth login (#176) |
| 44c3d7c951 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(link): let a Remote Link use several SSH routes, preferring direct ones over the relay (#8602) |
| 44c69fdd61 | 2026-09-07 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_07 | Merge axis five discovered model name editor (#3824) |
| 44e8c4ca8a | 2026-08-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(i18n): add sub.ultraMode* keys to zh-TW locale |
| 44ea9576e2 | 2026-09-07 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_07 | fix: unblock Windows lifecycle tests and reduce Cursor blob admission cost (#3771) |
| 44efa741c3 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(kiro): send the full tool contract and native effort to Kiro Claude models (#8451) |
| 44f8f32db8 | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(release): extract one shared version algebra into scripts/version-line.ts |
| 45045623bf | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(catalog): preserve captured discovery authority with agy aliases (carry of #3531) (#3601) |
| 450abd02cd | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(link): refuse an identity file in a directory others can write, and correct the missing-key docs (#8718) |
| 4556f253f4 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(service): pin elevated scheduler staging paths (#5777) |
| 45861703c3 | 2026-06-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix: add process.on(exit) handler for Windows SIGTERM gap |
| 45a5ca53dd | 2026-09-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(gui): distinguish unmapped prompt layers from the unprintable base prompt (#5102) |
| 45ae409f6f | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(devlog): release-readiness note for the cursor-call integration |
| 45c3482c16 | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | refactor(gui): react-doctor cleanup for Providers |
| 45c512dbd6 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(accounts): per-account probe and quota table, Antigravity quota-family rotation, verified Vertex ADC (#87 |
| 45db3eeb70 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(codex): keep the main hard-lock refusal when a pool account refuses the model (#9186) |
| 45f4062ab3 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(go): finalize package reachability scorecard |
| 45f7bb7caf | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | docs(substrate): WP10 was waiting on a convergeCodex that does not exist |
| 45ffcdc093 | 2026-09-26 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_07 | Merge PR #5908: bug-PR merge train batch 4 (#5824, #5750) |
| 46116473d2 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(service): report one outcome when a repair or restart fails (#4967) |
| 461de39615 | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | chore: stop tracking local agent session state (#567) |
| 4625516ee5 | 2026-06-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(update): interactive update-available prompt on ocx start |
| 463a0ee0b7 | 2026-10-29 | CODE | REJECT:inferred without observed platform evidence | macos-filesystem-case-sensitivity-varies | coordinator | fix(test): judge protected-tree containment per path component (#7884) |
| 4650baef6c | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | docs: reattach JSDoc to fetchOnce and document the abort hook |
| 468b954cc4 | 2026-09-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(images): use managed Pool with proxy admission bearer, scope first (#6097) |
| 46a3db0d75 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(advisor): enable Claude Messages replay consultation (#8484) |
| 46a9bed9c3 | 2026-10-06 | CODE | COVERED-NOT-CITED keychain-locked-headless | cluster member, not cited | coordinator | fix(claude): retain approved Desktop picker trust across restarts (#6639) |
| 46b38161ea | 2026-09-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(ollama-native): defer a mid-turn conversational message instead of refusing the replay (#4848) |
| 46c07c5e0f | 2026-09-30 | DUP | DUP | 11782eedc3 | patch-id | fix(release): sign the packaged macOS keyring addons before notarization (#6271) |
| 46c3383e1e | 2026-08-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(anthropic): add quota-window account pool routing (carry of #2560) (#2982) |
| 46f23cab5e | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(usage): price and seed Kimi K3.1 Pro on Kimi Code and Moonshot (#7657) |
| 47065fd00d | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(test): keep a developer's live OpenCodex credentials out of the test sandbox (#5830) |
| 470b0d476a | 2026-11-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | Add macOS chip radius evidence |
| 471d7b243e | 2026-07-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | feat(go): port Codex account routing and auth |
| 47316142fe | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | ci: run docker/keyring smoke and React Doctor on PRs only when their inputs change (#7658) |
| 4734c78f4b | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(subagents): make Astra first and 5.5 last on upgrade (#3609) |
| 4767233d6e | 2026-07-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | devlog: 260723 issue triage r2 — new-pile sweep (#314 memleak, Sol lanes) |
| 47a31d76ed | 2026-08-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix(codex): report a destroyed shim instead of bailing silently (#2519) |
| 47a962741e | 2026-09-09 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_07 | devlog: plan the xAI OAuth retry hardening unit (#4045, #4046, #4047, #4048) |
| 47b1879af9 | 2026-09-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | refactor(catalog): split provider-fetch into six leaves |
| 47defbec6a | 2026-06-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_07 | fix: repair anthropic tool result history |
| 47e7cac277 | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(substrate): round 3 closes five, and names the one omission behind four more |
| 47f9e2dc42 | 2026-11-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_08 | test: quarantine hosted Windows CI failures for 2.98.0 (#8264) |
| 480a9fe4b9 | 2026-08-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): 260806 WP13/WP14 resume plan — stale-checked roadmap, PR-only boundary |
| 480c1c7e32 | 2026-09-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): close the round-2 follow-up unit (#5360) |
| 480eb3ce56 | 2026-08-05 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | feat(codex): N exists — one bounded writer per canonical CODEX_HOME |
| 480ecd7fb5 | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): fold the roadmap audit findings into the 2.50.0 plan |
| 4813ddd4db | 2026-07-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(hardening): WP4 cursor — turn-failure semantics, alias removal, typed discovery errors |
| 482a3e0b6b | 2026-09-22 | DUP | DUP | 16104310f4 | patch-id | fix(release): prepare universal targets and numeric MSI versions (#5526) |
| 485a525aa9 | 2026-09-15 | CODE | REJECT:refactor |  | lidge-jun_opencodex_08 | refactor(responses): split core.ts behind a facade (#4677) |
| 48602ce5cd | 2026-08-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | devlog: backlog closeout unit and wp6/wp8 execution record (#2588) |
| 487d2e771a | 2026-07-11 | CODE | REJECT:inferred without observed platform evidence | launchctl-setenv-existing-terminal | coordinator | feat(claude): harden system-env with shell hook auto-install + ensure path + uninstall cleanup |
| 488d5f13ef | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(link): keep a connected client's integrations across ocx stop; status names ocx sync --restart-codex (#756 |
| 48b985d079 | 2026-07-27 | CODE | COVERED xdg-config-home-overrides-home | cluster member, not cited | coordinator | fix(desktop): resolve the Claude Desktop config library the way Desktop does |
| 48fdc3c085 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(codex): share native profile metadata by home |
| 4948c04d9c | 2026-11-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(sync): Home ocx sync fans out to linked Children (sync.home-fanout/1) (#8100) |
| 494c50d02f | 2026-10-14 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_08 | fix(ci): remove the shared root causes of flaky Windows CI (#7107) |
| 49554a1221 | 2026-11-25 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): proxy upstream catch-up roadmap (CLIProxyAPI, cc-switch, sub2api, magpie) (#9106) |
| 4968d0f26f | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(responses,combos): reject unpaired tool results and fail over provider context caps (#3471) |
| 49775ecaf9 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(catalog): opt in to omitting disabled native models (#7889) |
| 49c5a1fa3c | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(go/cursor): send a real IANA timezone in the request env |
| 49ed552989 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(antigravity): per-family rotation, sibling hop on 403/5xx, verified Vertex ADC (carries #8740, #8750) (#87 |
| 49f0885b0b | 2026-08-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): close the unit with what shipped, what stayed open, and what is unverified |
| 49f9700992 | 2026-07-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(lifecycle): loop 5 — service-aware update stop gate, purge install state on helper uninstall |
| 49ffccdaab | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(vertex): accept credential JSON with secure marker lifecycle (carry #6843) (#7139) |
| 4a0cbb55c0 | 2026-08-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_08 | fix(tests): reap the recovery proxy instead of trusting `stop` |
| 4a22eda849 | 2026-11-09 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(site): redesign landing, navigation, and theme (#8005) |
| 4a412f8c03 | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(go/cli): correct oracle divergences found reviewing the wp2 slice |
| 4a49d7f344 | 2026-09-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(audio): land streaming dictation, owned live calls and the dashboard audio controls (#4392) |
| 4a7d96e165 | 2026-10-05 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_08 | fix(gui): integration dialog starts on Close; client status failure offers Retry (#6623) |
| 4a84ca22c8 | 2026-09-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | Make v1 the default sub-agent surface and ask before base or v2 (#4462) |
| 4a91a51074 | 2026-07-25 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_08 | fix(gui): address codex and coderabbit review feedback |
| 4ab8385f37 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs: lock bottom-up quota protection delivery gates |
| 4ac6e714c5 | 2026-09-26 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_08 | fix(desktop): list only quota windows that report data (#5920) |
| 4adfd23e44 | 2026-08-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix: repair three regressions from the #2463/#1478 landings (#2614) |
| 4ae49360b7 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(codex): keep the desktop app open on codex-restart when its picker is current (#7149) |
| 4b3b2fbb75 | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix: retain selected credential across cached adapters and sidecar loops |
| 4b48ebaae8 | 2026-11-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(link): capture Children's native defaults once from the Home's switches |
| 4b6e8ccc7e | 2026-09-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): close devin image passthrough unit with merge record (#4518) |
| 4b71bdb4d3 | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(chat): return gateway request-history IDs (#7261) |
| 4b74668332 | 2026-10-03 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_08 | fix(gui): remove blank tail from account-page scrolling (#6475) |
| 4b80612e08 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): WP8 실행 영수증 — dev ebc62d1f, CI 6/6, PR 8건+이슈 3건 close, 리뷰 11건 |
| 4b821cf299 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(workflows): enforce root send ceilings at physical admission (#8149) |
| 4badb9e2d6 | 2026-08-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_08 | test(gui): strengthen detectInitial test assertion for Turkish locale |
| 4baedc3071 | 2026-06-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(issue-43): plan + phase1 completion for bundled-plugin diagnostic |
| 4bdc0f6fb0 | 2026-08-31 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(codex): restore GPT-5.6 for entitled accounts by raising the gated client-version floor (#3035) |
| 4be4326d7d | 2026-09-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): drop remote home-path citations the privacy scanner flags (#3197) |
| 4c05c12221 | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(go/images): strip the whitespace JavaScript strips, not just ASCII |
| 4c46e00b53 | 2026-08-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_08 | fix(test): the CI shape test pins the Windows shard it now has |
| 4c52e82341 | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(go/cli): escape ids like encodeURIComponent and finish the help lines |
| 4c5adb2b2e | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): record the L4 lane outcome |
| 4c6582cf35 | 2026-08-22 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(xai): stop stripping web_search fields xAI accepts |
| 4c6871d84a | 2026-06-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(web-search): scaffold gpt-5.4-mini web-search sidecar plan (plan only) |
| 4c8814e44a | 2026-08-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(providers): seed glm-5.3-flash across the GLM-5.2 catalogs |
| 4c8bc612f0 | 2026-07-31 | DOCS | NEW bun-macos-rss-retention-stream-tee #86 |  | coordinator | docs(plan): open the macOS RSS retention unit with measured evidence |
| 4c9c64b184 | 2026-08-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_08 | test(providers): pin the renamed-preset destination-fallback boundary |
| 4ca4db5bb4 | 2026-11-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | pr-assets: desktop autostart checklist desktop-off-setup |
| 4cacdfbb6d | 2026-09-05 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_08 | ci(macos): shard the macOS suite 2-way and keep the unsharded control on dispatch (#3497) (#3501) |
| 4d044d6489 | 2026-09-11 | CODE | REJECT:test-only |  | lidge-jun_opencodex_08 | test(claude,server,vision): pin both local destinations per module |
| 4d22be4c01 | 2026-08-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_08 | test(fixtures): make Linux service ownership explicit |
| 4d41db3e62 | 2026-09-22 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(claude): persist committed gateway state before old-mode cleanup (#5519) |
| 4d646c4949 | 2026-08-29 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_08 | fix(gui): cap the log table against the dynamic viewport and fix the toast width (#2906) |
| 4d74ace044 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(antigravity): let a verify-account hop's 5xx replacement take the one fault hop (#8846) |
| 4d7ee28b28 | 2026-08-01 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_08 | fix(storage): lengthen Windows Worker OS-join settle under isolate |
| 4d93716dd7 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(update): orchestrated ocx update plan/apply contract (update.orchestrated/1) (#8103) |
| 4d9bf167dc | 2026-08-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): close the cursor merge-train round log (#2808) |
| 4db9d98f08 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs: record resumed V2 verification and isolate contract paragraph |
| 4dfc2d69bc | 2026-08-20 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_08 | fix(log-guard): accept the OS's own canonical spelling on Windows |
| 4e0ffb2cbe | 2026-08-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(openai-chat): refuse to emit an unnamed streamed tool call (#1531) |
| 4e14f0627c | 2026-06-30 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs: harden README + docs to current code (v2.6.11) |
| 4e2246c327 | 2026-09-05 | CODE | COVERED-NOT-CITED service-versioned-executable-path-stale | cluster member, not cited | coordinator | fix(service): carry stable launchd launcher ownership (#3554) (#3616) |
| 4e22ea6997 | 2026-09-22 | MERGE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | Merge pull request #5511 from lidge-jun/codex/native-tray-release-preview-2.61.0 |
| 4e4d8d4206 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(link): update, sync and restart Codex on linked Children from the Home (#8513) |
| 4ec1cc9585 | 2026-08-29 | CODE | REF service-versioned-executable-path-stale #80 |  | coordinator | fix(service): launch the systemd unit through the stable ocx executable (#2909) |
| 4ed3202808 | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(go): expand Cursor schema and adapter parity |
| 4ed45e9516 | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(cli): carry usage comparison, log history, restart and Codex controls (#7211, #7212, #6381, #7172, #6152) |
| 4ed97f191d | 2026-11-12 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_08 | feat(service): checked Windows stop primitives and operations, unwired (#7771 slice 1) (#8564) |
| 4ef04ff37b | 2026-10-03 | CODE | COVERED-NOT-CITED service-versioned-executable-path-stale | cluster member, not cited | coordinator | fix(codex): stabilize fnm shims and report connect readiness (carry #6415) |
| 4f0a2e4ff7 | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(codex): treat a revoked main session as needing sign-in and keep its last plan |
| 4f248f8553 | 2026-08-15 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_08 | fix(gui): describe the restart honestly and reject contradictory responses |
| 4f3530f19e | 2026-06-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs: record Codex App catalog integration |
| 4f41a8e936 | 2026-08-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(usage): answer today's cost from the CLI in one command (#2396) |
| 4f49a9508a | 2026-07-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(codex): harden runtime resolver edge cases and keep sync stdout clean |
| 4f527e68b3 | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): remote hub mode — research, design draft, phased roadmap |
| 4f61edc49c | 2026-09-16 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(cursor): record why the localized native-shell match has no right boundary |
| 4f6cd1ad3f | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs: preserve cache lane handoff and final evidence export |
| 4fa981fb86 | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(codex): bound the stored Pool 401 recovery budget by account (#2897) |
| 4fbfb27d1d | 2026-08-21 | CODE | REJECT:test-only |  | lidge-jun_opencodex_08 | test(clients): assert the Pi override with join, not a POSIX separator |
| 4fce2c7d50 | 2026-09-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): open the 2.58.0 release train (#4909) |
| 5036fa7feb | 2026-06-26 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_08 | chore(bin): track dist command symlinks |
| 50386c1487 | 2026-08-20 | DOCS | COVERED-NOT-CITED | bus probe failure and offline ownership logic, without missing runtime directory mechanism | coordinator | docs(devlog): record the fence fixes and the ownership model that was wrong three times |
| 5056415006 | 2026-07-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_08 | feat(gui): offer an auto auth mode and explain what the next launch will do |
| 5061f2c956 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(responses): support safe steering settings, public API transport and executable probes (#4912) |
| 509280b8ed | 2026-09-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(web-search): do not release a withheld client call under a failed turn (#4595) |
| 50a6332484 | 2026-09-28 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_08 | feat(gui): surface Kilo export and integration controls |
| 50c6ccdbe5 | 2026-08-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): record the 2108 phase-1 implementation and the header the audit killed |
| 50cbf51627 | 2026-07-31 | CODE | REF macos-temp-path-realpath-alias #86 |  | coordinator | fix(privacy): stop the scanner flagging its own publication proof |
| 51105863bc | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): specify the six audit lane dispatch packets |
| 512d0bf7e0 | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(oauth): preserve verify refusal when quarantine persistence fails |
| 512d1c7597 | 2026-08-20 | CODE | REJECT:test-only |  | lidge-jun_opencodex_08 | test(composed): scale the WP13 start watchdogs to the CI floor |
| 513f02f085 | 2026-09-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(providers): keep retry policies across a provider save (#6174) |
| 514350e6f7 | 2026-09-08 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(devlog): close the C track config/init stack unit (#3948) |
| 516f566b1a | 2026-08-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(cursor): bind ref-less checkpoints to conversation owners (#2563) |
| 51857c9f03 | 2026-08-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_08 | fix(windows): three more cases that described the machine, not the code |
| 5197322e25 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(antigravity): send Gemini 4 Carbon requests with the CLI User-Agent (#8483) |
| 519a6a6933 | 2026-07-17 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs: three-tier OpenAI SoT sync across docs-site locales, structure invariants, chase inventory (openai-harde |
| 519bba745d | 2026-09-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(codex): opt-in reset-credit auto-redemption before expiry (#822) (#3219) |
| 51c78e74e4 | 2026-11-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(link): fan out Home catalog changes to Children automatically; ocx link policy (#8557) |
| 51f83f7111 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | Require credential-bound Blue grants for Codex Daybreak dispatch |
| 521232dfc4 | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(storage): merge run metadata into latest cleanup policy on completion |
| 522a6cd479 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(desktop): GUI pairing local step-up authorization for Desktop mutations (#8427) |
| 5247b3e2a1 | 2026-11-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | pr-assets: desktop autostart checklist desktop-off-startup |
| 524c019c7b | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(combos): fail over when a target rejects a request for context length (#7892) |
| 52509348d0 | 2026-10-19 | CODE | REJECT:test-only |  | lidge-jun_opencodex_08 | test(desktop): hold early client bytes in the socks5 egress fixture (#7363) |
| 525a849aef | 2026-06-19 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_08 | feat(gui): redesign dashboard to the brand theme (dark devtool) |
| 526aa03a76 | 2026-08-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(issues): tighten area-label heuristics against template noise |
| 5279155649 | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(codex): label the round-6 findings as history, and strike the 'N bounds it' argument |
| 5279c91bf0 | 2026-11-08 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_08 | fix(gui): configure Google Vertex ADC (#8311) |
| 527e4db768 | 2026-09-10 | DOCS | COVERED-NOT-CITED launchctl-load-failure-zero-exit | cluster member, not cited | coordinator | docs(devlog): lock the round-2 two-lane delivery roadmap |
| 528902d131 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(vertex): bind model discovery to Google destinations (#8802) |
| 5291840e42 | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(codex): prepare Spark retirement across catalog quota and UI |
| 5295522071 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(codex): distinguish unconfirmed model access in account refusals |
| 529639a579 | 2026-09-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_08 | docs(cursor): identify the Private Inference build, gateway precedence, bundle table, effort rows (#3278) |
| 529d79633b | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | feat(link): reconcile per-device route intent from Home (#8274) |
| 52acf81d86 | 2026-09-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(cli): probe endpoint liveness in-process so the standalone resolve does not fork execPath (#5418) |
| 52ad823194 | 2026-09-09 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_08 | usage: open the custom date range on request instead of on arrival |
| 52b85f41bc | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_08 | fix(agy-acp): emit parallel client tool calls and reuse the live agy process (carry #9392) |
| 52d8d5ca84 | 2026-09-06 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(aside): synchronize profiles with independent CLI controls |
| 52d941640e | 2026-09-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(responses): opt-in ceiling for oversized outbound passthrough bodies (#3196) |
| 52ec0a5e76 | 2026-09-16 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_09 | fix(service): decode schtasks output with the Windows text decoder (#4691) [skip ci] |
| 52f2b490e0 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(cli): never hop off a busy port into a duplicate proxy (#5015) |
| 53130de4e5 | 2026-08-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(server): allow browser SDK request headers through CORS preflight (#1778) |
| 5319514011 | 2026-07-27 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(plan): defer the main promotion, keep the finding it surfaced |
| 5335130bd4 | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(go): release cancelled stream queues |
| 5343d9af79 | 2026-08-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(devlog): record wp5 - the fix that traded a hang for a wrong answer |
| 535ac31346 | 2026-07-27 | CODE | REJECT:test-only |  | lidge-jun_opencodex_09 | test(ci): build the harness scope from the pinned action, not by hand |
| 53649bab49 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(plan): lock attributable lane B catalog stack roadmap |
| 5364ce01d2 | 2026-09-04 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(meta-muse): accept a pasted Muse Code key on Windows and Linux (#3437) |
| 53725b0dec | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(codex,usage): bind account-scoped evidence to credential generation and add privacy-bounded cache diagnost |
| 53860b456f | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | chore(go/server): regenerate the embedded GUI bundle from current gui/src |
| 5387377712 | 2026-09-11 | CODE | REJECT:test-only |  | lidge-jun_opencodex_09 | test(service,cli): pin token provisioning, the hub block, and invite refusals |
| 538a602afc | 2026-08-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_09 | test(update): give the launcher-recovery case a budget that contains its own work (#2666) |
| 539bcf47e9 | 2026-06-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(readme): add logo + Korean/Chinese READMEs with language nav |
| 53b8369848 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(spend): preserve v1 pool history with bounded physical-send accounting (#6763) |
| 53e5152848 | 2026-08-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(codex): the classifier read one catalog filename and demanded a slash |
| 53fa324025 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(codex): re-pin the upstream model snapshot to openai/codex 6cfe29984 (#5579) |
| 5424ad465f | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_09 | test(layout): move cli, oauth, routing, claude-integration into tests/<domain>/ (#3497) (#3511) |
| 5444d343e2 | 2026-10-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(responses): display hosted image results in local Codex clients (carry #6233) (#6394) |
| 548414a906 | 2026-09-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(devlog): open the 260904 repository hygiene campaign unit |
| 54a9c9b7ba | 2026-08-03 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_09 | ci: run the packaging and GUI jobs only when their inputs move |
| 54afa1071f | 2026-07-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(plan): roadmap the Go-port parity unit against current dev |
| 54e0bbf88c | 2026-07-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | devlog: add 260723 overnight PR review unit (docs-only Phase 0) |
| 54ed02be17 | 2026-09-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(kiro): quota metrics and a shared auto-selection projection (#6002) |
| 5504ea565c | 2026-07-15 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_09 | feat(gui): enforce no hardcoded UI strings via ESLint i18n rules |
| 5511a424ce | 2026-08-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(responses): coalesce buffered deltas so a stalled consumer cannot false-abort a healthy turn (#2774) |
| 5511f62a64 | 2026-11-09 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(telemetry): telemetry and privacy guide plus configuration reference (#8305) |
| 5530b8c632 | 2026-07-31 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(service): only pay the restart-window wait where a supervisor can respawn |
| 5535cbeb1e | 2026-09-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(oauth): offer the Muse device grant from the login itself |
| 55395a9dc8 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(discovery): preserve canonical TUN discovery alongside proxy-bound IPv6 (#3489) (#3618) |
| 553a6216f3 | 2026-11-06 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_09 | fix(ci): rebalance Ubuntu tests across five shards (#8233) |
| 555321ee5e | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(devlog): fold audit round 2 into explicit lane ownership and named keep-sets |
| 55557dc64e | 2026-10-10 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_09 | ci: add portable catalog async contracts and a Windows liveness diagnostic (#6806) |
| 555ef68ac6 | 2026-09-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(oauth): pause and resume generic OAuth accounts (#6106) |
| 555f0cacdf | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | Make the logs page, the ledger and the exporter agree (#5300) |
| 5567cc863c | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs: describe the generic pool contract in both flag states |
| 559ac289d1 | 2026-07-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(npm): enforce packaged Go-first launch |
| 55a9520f71 | 2026-09-12 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat: restore opt-in plaintext V2 delegation identities |
| 55ce981d9e | 2026-08-02 | DOCS | REJECT:insufficient-evidence (verifier: no recorded crash, test comments only) | bun-isolated-worker-teardown-crash | coordinator | docs(devlog): bugfix 848 — PR 861 CI diagnosis, resolved (060) |
| 55cf8d223e | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs: compact README with human/agent quick-start paths and star-prompt consent note |
| 55de3ee97d | 2026-09-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(codex): clear matching reauth state after deferred validation |
| 55df018e6f | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_09 | test(v2): read the feature transition, not the Windows launcher argv (Windows stack 1/3) (#3548) |
| 55e780a48c | 2026-07-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(storage): add opt-in auto-cleanup policy (phase 3) |
| 55ebbcc3d7 | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(go/storage): port restore finalization behind a pending-work guard |
| 561347cca9 | 2026-10-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(responses): handle Codex 0.164 request controls (#7473) |
| 561c55b258 | 2026-10-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(codex): carry the translated LazyCodex role effort sections (#6970) |
| 5657fac47d | 2026-08-23 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_09 | fix(gui): stop the sidecar copy collapse and align both cards on one control line (#2397) |
| 568a3e89cb | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs: record code-mode delivery and qualify Desktop model switching [skip ci] |
| 568e565c1b | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(proxy): second review-bot pass (awaited body cancel, stale-deadline race, config warnings, locale docs) |
| 569bacd67e | 2026-11-08 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_09 | Release preview and stable from verified dev commits (#8328) |
| 569d0208cf | 2026-08-21 | CODE | REJECT:test-only |  | lidge-jun_opencodex_09 | fix(test): compare terminal-guard rebuild content, not wall-clock stamps |
| 569e3e7dae | 2026-09-30 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_09 | Merge pull request #6273 from lidge-jun/codex/promote-main-2.73.0-signing |
| 56c0852655 | 2026-08-14 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(devlog): bug resolution campaign roadmap unit |
| 56d9ab4dbc | 2026-11-08 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs: plan automatic update parity (#8275) |
| 56ea4847c7 | 2026-07-24 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(go): WP12 CLI + service + platform utilities |
| 56ea6d76e3 | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(exports): preserve OpenCode and Kilo model controls (carry #6405) |
| 56fb7e8ac0 | 2026-06-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | [agent] docs: finish Phase 4 — translated READMEs + docs-site (320) |
| 56ffd7a1b0 | 2026-08-01 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_09 | feat(api-tab): give the page back its scrollbar |
| 57097a1eaf | 2026-08-15 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(devlog): 260815 open-PR triage plan, matrix, and execution record |
| 572e65cd72 | 2026-11-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(codex): use confirmed roster capabilities for built-in native models (#8898) |
| 573c1dc610 | 2026-11-08 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(readme): GOAT link, official-API commercial note, account pool under Advanced usage (#8006) |
| 5740576a9b | 2026-08-05 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(codex): the write lock finally has a production caller |
| 5741497fdc | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(agy-acp): recognize headless sign-in failures |
| 5744e7a19f | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix: carry Child link, restart, desktop, routing and combo fixes (batch 9E) (#5998) |
| 5769237045 | 2026-09-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(devlog): plan P5 CI and release scope gaps (#5652) |
| 577bce695b | 2026-08-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(devlog): close bug-PR zero-remaining campaign (#2855) |
| 579ac0faa3 | 2026-06-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix: set 0o600 mode on config and auth files, 0o700 on config dir |
| 579d68b005 | 2026-12-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(codex): explain the Daybreak selector and serving model in request history |
| 57a0131558 | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(codex): enforce and explain automatic plan exclusions |
| 57ae094deb | 2026-08-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | Update typecheck and test guidelines in AGENTS.md |
| 57b1df792e | 2026-09-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs: record contract gap analysis and delivery evidence (#5175) |
| 57b5eefa1a | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(grok): make orphan cleanup TOML-safe |
| 57cb4bb357 | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(codex): probe the app-bundled CLI when no Codex CLI resolves (#8395) |
| 57d9e2a051 | 2026-10-13 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | feat(codex): discover the Codex app's bundled CLI on macOS (#6973) |
| 57e07ba74a | 2026-08-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(devlog): record the Wave 3/4 second pass, audit corrections and deferrals |
| 582ff4e6eb | 2026-07-11 | CODE | REJECT:inferred without observed platform evidence | launchctl-setenv-existing-terminal | coordinator | fix(claude): write shell-hook env file alongside launchctl for Terminal.app compatibility |
| 583f5a2717 | 2026-08-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(codex): keep a BOM at byte 0, and roll back a refused write |
| 5845c0139e | 2026-08-02 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(plan): close the checker's escape hatches and implement retention |
| 584b525c5e | 2026-10-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(claude): list opencodex models in the Claude Code CLI first-party /model picker (#6418) |
| 584b92a53c | 2026-10-04 | CODE | REJECT:test-only |  | lidge-jun_opencodex_09 | test(layout): compact test-layout fixture to restore ratchet headroom (#6583) |
| 585f048e89 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(antigravity): let max and ultra select Hydrogen's xhigh tier and record its CCA verification (#8644) |
| 5875a0b553 | 2026-07-20 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(claude): defend proxy routing from leftover settings.json env hijack |
| 58ad4971df | 2026-10-03 | CODE | REJECT:test-only |  | lidge-jun_opencodex_09 | test(gui): verify standalone pairing over real CLI and HTTP |
| 58be3c5bb4 | 2026-09-01 | CODE | REJECT:test-only |  | lidge-jun_opencodex_09 | test: probe for a free pid instead of assuming 4242 is dead (#3137) |
| 58be7303c6 | 2026-08-01 | CODE | REJECT:insufficient-evidence (verifier: no recorded crash, test comments only) | bun-isolated-worker-teardown-crash | coordinator | fix(storage): settle the OS Worker join on darwin too, and cap isolate churn |
| 58ce7fea12 | 2026-09-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(devlog): close the 2.67.0 release round (#5903) |
| 58ed4c8d3f | 2026-08-01 | CODE | REJECT:insufficient-evidence (verifier: no recorded crash, test comments only) | bun-isolated-worker-teardown-crash | coordinator | test(storage): cap macOS isolate worker churn to avoid Bun segfault |
| 58f5a294e6 | 2026-08-26 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_09 | Merge pull request #2651 from lidge-jun/codex/cursor-gap-2 |
| 5916df185d | 2026-08-27 | CODE | REJECT:chmod ctime observation is generic and not shown to cause a reusable failure | chmod-ctime-not-content-change | coordinator | fix(server): stop a chmod from fencing the data plane behind 503 |
| 593978db01 | 2026-09-05 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(codex): auto-activate quota reset windows (#3588) |
| 59449fa83c | 2026-09-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(codex): explain why routed models are gated during reserve mode (#3202) |
| 595482acad | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(cli): admit update restart past an inactive service record bound to a full record fingerprint (#6808) |
| 595de1e493 | 2026-11-16 | CODE | REJECT:test-only |  | lidge-jun_opencodex_09 | test: repair the dev lane=all Windows failures (O7 paths, Messages overflow quarantine) (#8791) |
| 595f11df05 | 2026-07-22 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | chore(governance): add CodeRabbit config, AGENTS.md, and branch policy docs |
| 595f3e556f | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(spend): warn when Google Drive syncs Desktop or Documents (#6846) |
| 596525686b | 2026-10-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs: record 2.77.0 candidate acceptance and publication (#6561) |
| 59964ad775 | 2026-08-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(codex): emit modern env_key admission line on non-loopback inject (#2076) |
| 59ae05f118 | 2026-10-04 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(cli): expose existing management workflows in help and skill |
| 59bc82f454 | 2026-09-04 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_09 | feat(gui): Startup — the hero answers, details wait (#3396) |
| 59c222d5db | 2026-09-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(codex): fence main quota publication after credential rotation (#6183) |
| 59c45c1504 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(structure,devlog): record the local-destination review round |
| 59d2dc48f8 | 2026-09-11 | CODE | REJECT:product-specific Tailscale configuration | tailscale-serve-macos-loopback-backend | coordinator | docs(remote-hub): make the setup runnable on a fresh config and close the macOS data plane |
| 59d6367d41 | 2026-08-21 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_09 | fix(release): quote the deploy-key path in GIT_SSH_COMMAND |
| 59da369f1a | 2026-08-12 | CODE | REJECT:test-only |  | lidge-jun_opencodex_09 | test(ci): allow macOS replay capacity timing |
| 59ec04b907 | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(cursor): preserve first overflow and bound stable-thread remints |
| 5a4d968e6c | 2026-08-17 | CODE | REJECT:test-only |  | lidge-jun_opencodex_09 | fix(windows): keep git, platform and path assumptions honest under test isolation |
| 5a5edf9d5b | 2026-09-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(devlog): plan merge train round 3 batch 1 |
| 5a655121c8 | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(go/storage): decide archived cleanups before anything is moved |
| 5a67c46492 | 2026-09-04 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_09 | feat(gui): dashboard shows health, sync, sidecars and memory — settings go home (#3387) |
| 5a77d63b3c | 2026-08-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(devlog): log wp8 and wp9, including the one real stack layer |
| 5a7c48c580 | 2026-09-22 | DUP | DUP | 16104310f4 | patch-id | fix(release): prepare stable platform bundles |
| 5a86e37df5 | 2026-07-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(service): harden cursor exec and service setup |
| 5a8bffe44a | 2026-09-11 | DOCS | COVERED-NOT-CITED launchctl-domain-probe-errors | cluster member, not cited | coordinator | docs(devlog): record the review round of the launchd repair lane |
| 5a9476e522 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs: archive verified A runtime and routing delivery |
| 5a98bf1205 | 2026-09-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(oauth): add the Meta Muse Code device-authorization grant |
| 5aa1971123 | 2026-08-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(codex): warn when codex-shim install cannot prove routing (#1169) (#1289) |
| 5aa92e9548 | 2026-09-22 | CODE | REJECT:inferred without observed platform evidence | appimage-patchelf-bun-sidecar | coordinator | fix(desktop): carry native sidecar packaging repair to main (#5532) |
| 5b1d6a942c | 2026-08-26 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(codex): document the prompt-layer panel in eight locales |
| 5b573ac9d6 | 2026-08-30 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(grok): migrate managed block to model_providers inheritance (#2890) |
| 5b65e8e92c | 2026-10-07 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_09 | test(cli): shorten recover-history temp prefixes to stay under Windows MAX_PATH (#6694) |
| 5b70dddb0b | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_09 | docs(devlog): record live Codex host probe evidence for the code-mode contract |
| 5b864ad4c8 | 2026-11-17 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_09 | feat(codex): give Luna Reserve its own setting, seeded once from authless (#8788) |
| 5b8e9e284a | 2026-07-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(platform): loop 7 — OAuth ::1 conflict fallback, bind-race retry, Windows service write order |
| 5b97c993a8 | 2026-07-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_09 | fix(codex): probe a cooled-down account instead of pinning it for the full window (#433) |
| 5ba1936169 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(codex): gate native main startup recovery |
| 5bbff34c88 | 2026-07-27 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_10 | fix(release): reconcile draft native assets safely |
| 5bc6939d85 | 2026-09-02 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_10 | feat(proxy): startup Windows system-proxy discovery behind proxy "auto" (#1525) (#3209) |
| 5bf66df262 | 2026-07-30 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_10 | ci: give the Windows test job real timeout headroom (#717) |
| 5bf9cc0009 | 2026-08-06 | DOCS | REJECT:repo-specific | Darwin rewrite gate is application selection policy. | lidge-jun_opencodex_10 | docs(devlog): plan the 260806 stacked bug campaign with contributor attribution |
| 5c0c131942 | 2026-09-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(responses): notice an unreadable MESSAGE reply, not just NEW_TASK (#3116) |
| 5c176d72b1 | 2026-08-04 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_10 | feat(codex): the substrate's four owned modules |
| 5c1dd66c21 | 2026-07-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_10 | test(gui): guard Claude Desktop locale coverage against blank values |
| 5c600074c8 | 2026-08-09 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_10 | fix(gui): enforce shared locale catalog contracts |
| 5c6be04ef6 | 2026-08-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(lab): finalize projection statements so a rebuild can replace its own file |
| 5c8056cacf | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(go/config): stop quarantining configs over an account pointer the oracle never checks |
| 5c827dc96b | 2026-11-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(providers): rebind API-key cooldown persistence to the surviving server's home (#9125) |
| 5c937a4c79 | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(codex): keep rediscovering main-account credits after an unavailable observation (#6886) |
| 5ca4ffe274 | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | devlog: record what the implementation review changed |
| 5caa376414 | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(go/storage): port the satellite backup read and the handle-free restore preflight |
| 5cb7d65915 | 2026-11-10 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_10 | ci: refresh the shared shard durations from Ubuntu and macOS logs (#8465) |
| 5cfe75d587 | 2026-09-22 | DUP | DUP | 5aa92e9548 | patch-id | fix(desktop): carry native sidecar packaging repair to preview (#5531) |
| 5d10a1900f | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | docs: stop promising a 429 failover kill switch that no longer exists (#3520) |
| 5d3a2fc0b8 | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(claude): replay Anthropic server-tool exchanges on the translated lane (carry #7205) (#7251) |
| 5d3f5db84a | 2026-09-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(integrations): write the ZCode provider store the client actually reads (#5380) |
| 5d4151ecba | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): correct the closeout count and record the red merge |
| 5d6287ea62 | 2026-08-16 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): roadmap opencodex's response to codex-rs multi-agent v2 + paginated history |
| 5d6bd71dd2 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(config): guard before directory mutation in pid/port writers and hardenConfigDir |
| 5d7efbb749 | 2026-10-03 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_10 | feat(gui): add Brazilian Portuguese dashboard locale (carry #6458) |
| 5da55e3e55 | 2026-12-02 | CODE | REJECT:test-only |  | lidge-jun_opencodex_10 | test(codex): refresh credential evidence in retry budget cases |
| 5dee96bf13 | 2026-07-31 | CODE | REJECT:test-only |  | lidge-jun_opencodex_10 | fix(test): unblock the pre-push gate on two stale contract assertions |
| 5df4611399 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(update): accept pnpm global virtual-store links in the tree verifier |
| 5df664cda5 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_10 | test(layout): tests/ domain map, mover and verifier tooling, repo-root helper (#3497) (#3500) |
| 5e4ec14980 | 2026-08-20 | DUP | DUP | 095db442f4 | patch-id | fix(providers): identify opencode-free with the client User-Agent it claims |
| 5e55fe5d0f | 2026-07-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(server): complete voice relay with sideband WS and AVAS query |
| 5e6b70ec1f | 2026-07-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_10 | style(gui): polish detail view — tabs, sections, key-value layout |
| 5ea63751d8 | 2026-10-02 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_10 | fix(chatgpt): build the bundled app-server path with posix.join on every host (#6413) |
| 5eafd36261 | 2026-07-28 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_10 | fix(macos): harden launchctl environment cleanup |
| 5ebeb4561f | 2026-09-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): close out the 260904 bug stack train (#3392) |
| 5ef84b61ec | 2026-09-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): plan brand marks for the 38 providers that render bare (#3092) |
| 5f0b39048b | 2026-09-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(responses): bound the durable spill directory with an aggregate byte cap (#3097) |
| 5f656a991c | 2026-06-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(web-search): cancel response body on abort to kill orphaned-read rejection |
| 5f7f7db576 | 2026-10-22 | CODE | REJECT:inferred without observed platform evidence | macos-acl-beyond-mode-bits | coordinator | fix(messaging): reject macOS ACL-exposed state (#7520) |
| 5f80219ff9 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(responses): reject repeated Chat work announcements (#8841) |
| 5f8bf52845 | 2026-10-21 | CODE | REJECT:test-only |  | lidge-jun_opencodex_10 | test: cover Claude CLI JSON schema contract (#7387) |
| 5f9434ab23 | 2026-08-01 | DOCS | COVERED bun-native-http-sink-eager-buffering | cluster member, not cited | coordinator | docs(plan): scope the park-state finding to the probe and fix the gate ledger |
| 5faaff7d10 | 2026-09-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(storage): publish cleanup manifests atomically [skip ci] |
| 5ff20dc00f | 2026-07-27 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_10 | fix(grok): adopt our own pre-fence model entries so context windows are honoured |
| 600939db2c | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(link): journal ocx link add and revoke under an operation id, with --require-ephemeral (#8623) |
| 6035608df3 | 2026-07-20 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_10 | fix(gui): focus trap, Anthropic-specific ToS wording, provider-aware saferPath |
| 604e87b15c | 2026-09-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): dashboard-minimal roadmap — inventory, three reviewer opinions, decisions, nine decade docs (#33 |
| 60752ec3cc | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(service): require stable numeric health sentinel endpoints (#7031) |
| 60981edac9 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(claude): explain what auto auth mode decides and when |
| 60a973642e | 2026-10-09 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): close the N3 test-infra unit (#6840) |
| 60d80f7c0d | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(logs): identify decode estimate timing basis (#6582) |
| 60de8c03f9 | 2026-12-07 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(claude): carry O6 Claude 1P, Remote Control, display names, and dotenv (#9397) |
| 60e5af5293 | 2026-06-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(security): exclude Kiro from common hardening evidence |
| 60f60b60c7 | 2026-08-21 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_10 | feat(management): web-search sidecar write gates and filtered gui lists (#2188 L4) (#2209) |
| 6104de00f6 | 2026-09-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(update): reliable update signal and a blue update dot on the tray (#5765) |
| 611bd064d0 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(codex): answer the main hard lock as a usage limit, clamp retry to pool recovery (#7046) (#7076) |
| 611f403dec | 2026-10-28 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_10 | docs(gui): clarify subagent spawn_agent fill behavior in order hint (#7537) |
| 613d40e1e3 | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(go/codex): port the rollout thread-field parser |
| 615c5c62c5 | 2026-09-03 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(provider): add Qoder CN PAT provider |
| 618809da1d | 2026-08-27 | DOCS | NEW sigterm-ignored-needs-kill-escalation #83 |  | coordinator | devlog(260827): review dev against main, and plan the base variants |
| 6188458ae3 | 2026-09-08 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_10 | fix(config): portable exclusive creation for config temps and clearer init publication recovery (#3941) |
| 61b0092021 | 2026-07-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_10 | test(go): finalize port parity verdict |
| 61bffcac57 | 2026-06-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(cursor): honest computer-use / record-screen executor hooks |
| 61c1527547 | 2026-12-02 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_10 | fix(gui): address rail accessibility, escape handling, and docs review findings |
| 61ddc9bfe9 | 2026-06-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(redact): add redactUserPath to mask home-path usernames |
| 61dfb8be46 | 2026-11-13 | CODE | COVERED sigterm-ignored-needs-kill-escalation | cluster member, not cited | coordinator | fix(link): send SIGKILL to a one-route ssh that ignores SIGTERM, keep a stopped one-route child owned until it |
| 622cdc0a41 | 2026-07-30 | CODE | REJECT:test-only |  | lidge-jun_opencodex_10 | test: stop two suites from sharing one fixture home |
| 62327fbdc4 | 2026-08-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix: preserve Daybreak Blue Codex capabilities |
| 624ce71b8b | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(link): bind every failed-enrollment step to the attempt's link id, and finish a bound detach killed while  |
| 624e81ab3e | 2026-08-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): record the admin merges of #2794 and #2747 |
| 624f4a64e5 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(update): make the budget fix actually reach the caller, and redact wrapped paths (round 3) |
| 627eecf6ef | 2026-08-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_10 | fix(windows): resolve icacls from trusted System32 path |
| 62ac81d6e9 | 2026-07-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(structure): close the route coverage gap and record the unit outcome |
| 62b905eeab | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): record the hub single-port companion unit (PR2) |
| 62befa0865 | 2026-07-20 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(docs-site): Benchmarks page — port PR #144 Frontier boards to the docs site |
| 62df78d8dd | 2026-08-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(cursor): keep checkpoint-suffix history intact through pruning and the envelope (#2940) |
| 62edb7b665 | 2026-06-20 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_10 | Harden Windows service Codex home handling |
| 62ffebbe90 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(responses): infer phases from terminal snapshot tool work (#8586) |
| 632743269f | 2026-08-09 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): record WP19, the merges that arrived after the campaign closed (#1322) |
| 63404144c2 | 2026-09-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): close out unpriced-model overlay unit after PR #4444 (#4449) |
| 634d9e5a03 | 2026-09-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(codex): retry caller main after pool rejection (carry of #3135) (#3180) |
| 6361110b0f | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(codex): the ownership probe was asking the wrong question |
| 637d20138d | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix: report real npm version + restore logo visibility in light mode |
| 63820c415f | 2026-10-28 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_10 | feat(codex): add protected Windows CLI update job storage (#7626) (#7626) |
| 63c0943685 | 2026-09-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): close the 2.66.0 release round (#5857) |
| 63c41ba8e1 | 2026-08-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(command-code): preserve live model selection, tool aliases, and paste identity |
| 63c7da75bb | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(link): a revoke names its link (disconnect --expect-link), and no revoke removes a tombstone it did not wr |
| 63d87f6370 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(cli): refuse to compete with a Desktop-supervised runtime in service, update, start and stop (#6809) |
| 641466db6e | 2026-08-30 | CODE | REJECT:test-only |  | lidge-jun_opencodex_10 | fix(test): isolate per-user test run locks (#2984) |
| 6415f4d626 | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): record B landing and CI serialization policy [skip ci] |
| 6428a8ecad | 2026-09-15 | CODE | REJECT:test-only |  | lidge-jun_opencodex_10 | test(codex): compare the injected catalog path as a decoded TOML value (#4568) |
| 643b668f23 | 2026-06-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs: v2.1.2 patch plan — 2nd round release gate remediation |
| 643ca8f844 | 2026-11-17 | CODE | NEW linux-proc-tcp-table-unbounded #85 |  | coordinator | fix(messaging): stream the Linux listener table so a busy host is not refused (#8855) |
| 646aa07f9e | 2026-07-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(claude): inject system-wide env vars via launchctl on ocx start/stop |
| 64722db8e3 | 2026-12-05 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | fix(update): find the install's own npm or Bun when PATH has none (#9360) |
| 64872cad15 | 2026-07-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(claude): remove _CLAUDE_CODE_ASSUME_FIRST_PARTY_BASE_URL — it disables gateway discovery |
| 649f36c6dd | 2026-10-17 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(providers): explicit single-model completion test (#7287) |
| 64b039830f | 2026-08-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): D record for standalone realtime voice relay |
| 64b0eca2b0 | 2026-09-21 | CODE | REJECT:test-only |  | lidge-jun_opencodex_10 | test(release): find the signing keychain steps by what they run (#5353) |
| 64b994c0f6 | 2026-08-30 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_10 | fix(gui): correct the record and lock the test constants (#2915) |
| 64bad3eb4f | 2026-09-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(devlog): record the 2.60.0 regression, promotion and publication run (#5251) |
| 64bc085c44 | 2026-08-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(catalog): do not carry a retained compact limit onto a corrected window (#2526) |
| 64e74f26b4 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs: plan deterministic Windows shutdown fixture repair |
| 64f961ecd7 | 2026-07-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(update): rebake durable runtime through native launcher |
| 6503602c1a | 2026-08-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(cursor): guard external replay against [Tool Result] envelope echo priming |
| 651f298e4f | 2026-07-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | harden(cursor): default nativeLocalExec to codex-sandbox |
| 6538001e2f | 2026-09-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(catalog): discover new native models from the live Codex roster and refresh by default (#6285) |
| 65452127c5 | 2026-08-05 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(codex): admission compares the bytes it actually read |
| 6556b76503 | 2026-11-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_10 | fix(windows): read zh-CN and ko-KR schtasks status words in the checked stop |
| 65584900e6 | 2026-09-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(codex): complete the provider-table transition on a paginated openai home (#5331) |
| 6581b561a7 | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(kiro): keep usage evidence across restart and refuse ARN-less probes (#5967) |
| 65ec0dd22e | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(providers): register the Morph Ultra plan preset (#8663) |
| 65ef8b3e7c | 2026-10-15 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(responses): carry compaction capabilities and reasoning retention (#6759, #6930, #6603, #6758) (#7217) |
| 660e0a77af | 2026-09-08 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs: archive completed six-item bug stack delivery |
| 6621ac9612 | 2026-07-31 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_10 | fix(storage): await Worker exit before isolate reclaim on Windows |
| 6625a3bd84 | 2026-07-31 | DOCS | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | docs(plan): open the PR merge round with a full 43-PR disposition |
| 6638459740 | 2026-07-12 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_10 | docs(claude-code): comprehensive 3-locale guide rewrite + types.ts comment fix |
| 6647c21f35 | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_10 | docs(plan): record the CI stabilization unit and its attribution rule |
| 664d80c76f | 2026-09-04 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_10 | fix(gui): plain-dollar cost cells, effort-only cell, and overlap clip on the Logs table (#3367) |
| 665cc48093 | 2026-11-03 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | fix(link): restore owned integrations before native signal exit (#8036) |
| 665e2bc15b | 2026-10-02 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | test(config): canonicalize the owner-registry ACL test root (macOS) (#6411) |
| 6678cfa404 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_10 | fix(update): stop the preflight from blocking legitimate updates (#557 replacement, round 2) |
| 668850d23f | 2026-09-18 | CODE | REJECT:test-only |  | lidge-jun_opencodex_10 | test(server): release the combo connect-cancellation fixture during cleanup (#5014) |
| 66a5b99aaf | 2026-07-22 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_10 | gui: add Dashboard workspace view (section rail + main pane) |
| 66a5c9fd9e | 2026-10-06 | CODE | COVERED xdg-config-home-overrides-home | cluster member, not cited | coordinator | fix(service): credit Linux desktop Start at Login as restart protection in doctor (#6679) |
| 66ca126526 | 2026-09-13 | CODE | REJECT:refactor |  | lidge-jun_opencodex_10 | refactor(adapters): split kiro.ts into cohesive leaf modules |
| 66d4cf9133 | 2026-09-24 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_10 | feat(claude): gateway by default, first-party risk warning, and Desktop picker mode (#5728) |
| 66e089242f | 2026-10-26 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_10 | fix(ci): verify installer signature before administrative extraction (#7421) |
| 6703aba88e | 2026-08-29 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_11 | fix(windows): unblock the isolated fabric producer and unpin CI-scaled waits (#2873) |
| 67417f42ee | 2026-07-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | fix(gui): address CodeRabbit Combos a11y and numeric guards |
| 67445710c5 | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): rank 27 next-release landing recommendations for dev after v2.46.0 |
| 67548d901a | 2026-09-12 | CODE | REJECT:test-only |  | lidge-jun_opencodex_11 | test(console): exercise the effective noncanonical endpoint |
| 675b33d32f | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(codex): keep valid Daybreak grants with malformed sibling metadata (#5907) |
| 67657b9655 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): add the plan-unit index and work-phase map |
| 6774f0f6f2 | 2026-10-05 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | fix(gui): require one-use config write intent for standalone pairing (#6605) |
| 6788d42242 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(update): verify pnpm global-store installs against the store pnpm names (#8331) |
| 67fe12cbde | 2026-06-28 | CODE | REJECT:inferred without observed platform evidence | launcher-signal-not-forwarded-to-child | coordinator | fix(shutdown): forward signals to Bun child so Ctrl-C never orphans the proxy |
| 68137e2000 | 2026-08-14 | CODE | NEW bun-empty-path-child-inheritance #86 |  | coordinator | test(codex): stop relying on Bun 1.3.14 leaking PATH into children |
| 687dec84e8 | 2026-11-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | Show observed Claude CLI quota for the current account (#7916) |
| 688326f17d | 2026-11-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(agy-acp): official Antigravity CLI over ACP as a separate provider (#8794) |
| 689e6daa7d | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(go/storage): port restore entry validation, and fix an overflow defect in the pending parser |
| 68aa19afce | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(link): identity-file refusal advice never reads as changing /tmp (#8722) |
| 68af8f97c1 | 2026-08-05 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_11 | fix(ci): align platform-windows pin with sharded 15m legs |
| 68b079fc9d | 2026-06-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(security): record OAuth credential source safely |
| 68ca3bfa90 | 2026-10-04 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(codex): heal lost catalog rows only from the idle owner |
| 68d21e91bd | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(metadata-usage): address CodeRabbit review findings |
| 68d90aa37d | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(claude): describe redacted reasoning replay |
| 68f88fb348 | 2026-07-24 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): 260724_sse_hardening roadmap — 000 plan, research 001-002, decade docs 010-050 |
| 68fad32613 | 2026-10-15 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(antigravity): preserve diagnostic per-model quota evidence (carry #6718) (#7163) |
| 68fcc121e8 | 2026-09-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): script the 2.71.0 land commits |
| 69076632bc | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(claude): resolve the auth mode from detection and fix the marker ordering |
| 692657b361 | 2026-11-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_11 | fix(release): bind the Windows signing record to the published asset's digest (#8847) |
| 6944cc3657 | 2026-09-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(desktop): open dashboard links in the default browser (#6303) |
| 6975fc37fe | 2026-09-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(cli): accept an account alias and "auto" in the Codex pool verbs (#5006) |
| 698a9b08b6 | 2026-12-07 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_11 | chore(ci): update pinned scripts/test.ts hash in release-evidence policy |
| 6999656e2c | 2026-08-28 | CODE | REJECT:test-only |  | lidge-jun_opencodex_11 | test(deploy): cover hub management ingress boundaries |
| 69ca2513cf | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(go/cli): match JSON.parse on malformed and out-of-range payloads |
| 69ce37c24e | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(integrations): write DSH routes to the Desktop profile patch it reads (#6522) |
| 69d35a7361 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_11 | test(oauth): pin the rotator against being re-gated, and fix the last stale guide (#3523) |
| 69d8ec7c5d | 2026-07-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs: record preview release gates |
| 6a0f5b5dd2 | 2026-07-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(web-search): bound sidecar search deadline to 60s + graceful degradation (#398) (#416) |
| 6a670bcefe | 2026-07-24 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(doctor): service memory/runtime section via /api/system/memory (#314 WP4) |
| 6a6bcc6ae7 | 2026-09-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(devin-cli): harden the imported CLI session against path, read, and cache defects (#4418) |
| 6a6efa928a | 2026-09-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(catalog): per-provider retainModels opt-in (#1690, carries #2860) (#3206) |
| 6a71a415fc | 2026-09-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(hardening): confirm the abort before rewinding, and never delete an in-flight backup |
| 6a788c6009 | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): record C and E#3864 landings [skip ci] |
| 6a864ded91 | 2026-08-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): record the #572 provider-preset stack outcome |
| 6a9ed2b109 | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): withdraw the disjoint-files claim and record the real 5B gate |
| 6aa0890dcf | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): triage every open bug issue and PR against dev |
| 6ab4d5f82b | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(substrate): write all four implementation phases to diff level |
| 6ae3bd52e0 | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(storage): write cleanup manifest before DB commit |
| 6b033f1f1a | 2026-09-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(integrations): refuse an integration write that would take the file from its owner |
| 6b0851921e | 2026-09-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(cli): route ocx login codex to the Codex account-pool login (#4266) |
| 6b08567fa8 | 2026-08-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_11 | test(codex): grant the gated 5.6 roster to the candidate-scope preview cases (#2570) |
| 6b11e98e89 | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(cli): surface why a proxy stop failed instead of a bare failure line |
| 6b28478ef1 | 2026-09-12 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(clients): add omo as an export and integration client |
| 6b2b66d194 | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix: isolate sibling routing and unblock Remote Link and OAuth dashboards (batch 9D) (#5986) |
| 6b36883891 | 2026-11-13 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_11 | fix(remote-link): name the Windows purge for a Windows Child and show Child commands as chips (#8637) |
| 6b5daee0d0 | 2026-07-03 | CODE | REF systemctl-user-needs-runtime-dir #97 |  | coordinator | fix(deploy): close windows-deploy-stability audit — restart EINVAL, systemd SSH, localhost bind |
| 6b62524e72 | 2026-09-11 | CODE | NEW launchd-caches-loaded-plist #80 |  | coordinator | fix(service): repair on the tri-state probe, and evict both launchd domains |
| 6b6337092c | 2026-12-02 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | fix(gui): restore trigger focus after activating Fine-tuning flyout item |
| 6b83c13602 | 2026-09-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs: record GUI model settings build and browser evidence |
| 6b976e66a6 | 2026-09-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): record the 2.71.0 local regression results |
| 6ba1e67502 | 2026-09-08 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | feat(gui): give Qoder its brand mark and name the CLI providers |
| 6bf7bc837c | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(go/storage): port thread reconcile and wire the restore continuation |
| 6c02b8f0e6 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(proxy): guard adapter builds; bounded 429 body-release; docs scope |
| 6c171aa5a6 | 2026-09-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(codex): bundle L4 — service uninstall key, startup rollout budget, sub-agent identity, agent-message recov |
| 6c27087518 | 2026-10-13 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | feat(gui): opt in custom Responses plaintext reasoning replay (#6961) |
| 6c2cdd111d | 2026-10-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(providers): test all models of a provider and disable the failures (#7742) |
| 6c2f7676dc | 2026-09-22 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(desktop): native macOS usage panel and release regression fixes (#5490) |
| 6c41388c4a | 2026-08-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(clients): drop the stale loopback enumeration from four locales |
| 6c5f94a130 | 2026-08-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): record WP11 security review of #1540 and #1541 |
| 6c7ea9f77e | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(locale): keep the Copilot modelAdapters links inside each locale tree |
| 6c8dda3f87 | 2026-07-23 | DOCS | NEW bun-async-pull-cancel-segfault #86 |  | coordinator | devlog(win-mem-safestream): docs-first roadmap — 000 plan, 001 research, 010-050 diff-level phase docs (#314 m |
| 6ccb47abea | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(combos): carry OAuth combo cooldown, account rotation and health evidence fixes (#7191, #7204, #7187, #720 |
| 6cced969e0 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(update): restore diagnostics by reading npm's named fields (round 14) |
| 6cd2464b6c | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(openai-chat): deep-recursive null-type removal for all non-xAI providers |
| 6cda25f696 | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix: synchronize Cline registration and native restore fixtures |
| 6cda4a1601 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(kiro): defer the reasoning envelope until the turn's items close |
| 6cf016f8d5 | 2026-08-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(native-main): address final review follow-ups |
| 6cf3d2e448 | 2026-08-21 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(clients): make the Prime path statement override-aware |
| 6d28c6812e | 2026-07-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | chore(gui): responsive consolidation and orphan locale cleanup (pr139 rebuild WP100) |
| 6d4f9c5158 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(native-profile): validate recovery journal invariants |
| 6d5f0cf2cf | 2026-08-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(codex): recover zero-byte coordinator remnants |
| 6d70535801 | 2026-09-12 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | feat(gui): give local providers their own tab in the add-provider catalog |
| 6d7af977a4 | 2026-09-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(claude): validate picker CA scope and require the full minted CA profile (#6201) |
| 6d84e4468d | 2026-10-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(cli): stabilize guarded-stop re-verification and report the failing guard fact (#6402) |
| 6d8d9fcc05 | 2026-08-07 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_11 | Merge pull request #1204 from lidge-jun/agent/isolate-storage-policy-ci |
| 6d8ed37ad2 | 2026-09-11 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_11 | Merge pull request #4254 from lidge-jun/codex/260911-l7-hub-docs-skill |
| 6d960c9a12 | 2026-08-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_11 | test(acl): 76 tests proved the primitive; nothing proved production still called it |
| 6d96391655 | 2026-09-05 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(layout): closeout for the tests/ domain layout and macOS shard (#3497) (#3534) |
| 6da54a8965 | 2026-07-22 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | fix(i18n): add missing Claude Desktop keys to ja/ru locales |
| 6da945de7c | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(claude-picker): support Desktop 7.37095.0 model_selector surfaces, entitlements, and live mode |
| 6dbba75d9d | 2026-10-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(runtime): keep transpiler cache scopes within configured paths (#7422) |
| 6dce5e97e5 | 2026-10-03 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | Add join denial copy to Portuguese locale |
| 6dde3bde48 | 2026-07-26 | CODE | REJECT:refactor |  | lidge-jun_opencodex_11 | refactor(go): remove duplicate cursor schema after consolidating into codec |
| 6df428d5ee | 2026-08-15 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): record dev release readiness and the raw-bun-test harness trap (#1783) |
| 6df43d5f47 | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(xai): device-code login for Grok accounts on headless hosts (#8436) |
| 6e15dad6a4 | 2026-09-06 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_11 | Merge pull request #3690 from lidge-jun/codex/a-03-recovery |
| 6e31683928 | 2026-08-14 | CODE | REJECT:refactor |  | lidge-jun_opencodex_11 | refactor(core): keep Compatibility Lab off the request path of users who never opted in (#1681) |
| 6e41fedd67 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(update): allow-list what gets persisted instead of redacting what does not (round 9) |
| 6e5101115c | 2026-10-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(config): require owner-only no-follow registry publication (#6375) |
| 6e5cf45c27 | 2026-10-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(chatgpt): say why a dropped chatgptDesktop block reads as off (#6486) |
| 6e6a52b67c | 2026-08-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): correct the campaign roadmap after the A-phase audit |
| 6e6d5cda09 | 2026-08-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | devlog: record the #2497 credential-boundary security review (#2602) |
| 6e85f5fbb4 | 2026-07-24 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): close dev2-go CI stabilization |
| 6ea0e35ba3 | 2026-11-09 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | feat(gui): telemetry consent popup on first run and after updates, with an Advanced toggle (#8303) |
| 6ec79e443c | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(cursor): bound the assembled external replay envelope (#2865) |
| 6ed7d6e487 | 2026-10-28 | CODE | REJECT:unverified hardlink realpath assertion | macos-hardlink-realpath-name | coordinator | test: copy macOS bundle binary in remote workspace fixture (#7901) |
| 6ed8986c64 | 2026-09-17 | CODE | REJECT:test-only |  | lidge-jun_opencodex_11 | test: fix the causes behind two disabled test families and re-enable them (#4835) |
| 6ee1b913a2 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(link): settle a gaining link from its pidfile when a reload restarts it, and let every pidfile removal fai |
| 6ee397c902 | 2026-11-18 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(codex): add codexAuthMethod device-only login policy (#8598) |
| 6efe59ac27 | 2026-08-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(cursor): quarantine catalog models whose runs always fail upstream |
| 6f36088f2e | 2026-07-27 | DOCS | REJECT:unverified assertion about flock semantics | macos-flock-in-process | coordinator | docs(plan): collapse packaged update worker to a single Go owner |
| 6f560e456e | 2026-07-15 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | gui: dynamic i18n locale hint and hardcoded snippets in lint |
| 6f58f626b7 | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(link): recover a force-revoked ephemeral Child by its link id (ocx-child owner record /2, detach --expect |
| 6f5e1032ce | 2026-08-22 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | devlog: work-phase 4 record — #2292, and the audit that arrived after retirement |
| 6f634eddcc | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(codex): list gpt-6-astra unconditionally so the request reaches upstream |
| 6f6acf65e4 | 2026-09-21 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | fix(gui): report the measured cache hit rate and make the usage models table readable (#5333) |
| 6f75616f0b | 2026-08-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs(devlog): close out the Kiro terminal completion contract unit (#3014) |
| 6f915d865f | 2026-11-03 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_11 | fix(ci): make the Windows batch shards green after #8103 (#8109) |
| 6f93a10a7e | 2026-08-03 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(integrations): overview switches for Claude Code and Grok, with one honest dialog |
| 6fa9d9585e | 2026-07-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(lifecycle): loop 3 — identity-checked runtime-first liveness, stale-path detection, stop-before-update |
| 6fb4fe265c | 2026-08-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(bridge): complete send telemetry; clarify retry docs scope |
| 6fc8289db6 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(providers): restore glm-5.3 to both Alibaba Token Plan catalogs (#5010) |
| 6fd7cbcba4 | 2026-08-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | feat(gui): show the real prompt text, and let the dialog turn a layer off |
| 6fe46312cd | 2026-09-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_11 | feat(responses): opt-in upstream Responses WebSocket transport (#2816, carry of #2817) (#3216) |
| 700803f34c | 2026-08-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_11 | fix(cli): share proxy ownership preflight |
| 704d0d91a0 | 2026-08-31 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_11 | feat(gui): give the export clients their own brand marks (#3049) |
| 7093459033 | 2026-07-31 | CODE | REJECT:test-only |  | lidge-jun_opencodex_11 | test(claude): give the idle-ping test headroom against timer scheduling |
| 70b7254f8c | 2026-07-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_11 | test(go): promote registry and protocol reachability |
| 70e27e85a7 | 2026-10-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_11 | docs: record Lane D recovery verification |
| 70e462829c | 2026-12-07 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_11 | fix(agy-acp): forget exited Windows PIDs and tear down aborted settlement at once |
| 70f9af92ab | 2026-07-20 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_12 | feat(logs): tok/s + estimated cost columns — /api/logs display metrics, 10-col table, 4-locale i18n |
| 7103141446 | 2026-09-18 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_12 | fix(ci): gate the directory that is itself a gate (#5050) |
| 713fdfbe22 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(config): keep a protected recovery copy before persisting the opencode-free retirement (#7836) |
| 71820f7791 | 2026-07-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(go): diagnose Orca Codex home mismatch |
| 71b7ac6e5e | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(claude): carry the profile in delegated apply; validate server-side (#859) |
| 71be051990 | 2026-10-24 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_12 | fix(windows): resolve ACL principal natively without cold PowerShell (#7656) |
| 71c4ae3c8e | 2026-10-09 | CODE | REJECT:test-only |  | lidge-jun_opencodex_12 | fix(test): keep the default Bun transpiler cache inside the test sandbox (#6805) |
| 71c7c6dba3 | 2026-09-05 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs: require two main-to-dev regression cycles before final delivery |
| 71d02e3619 | 2026-09-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(desktop): make the startup surface unable to wait forever (#5451) |
| 71d8dc6a00 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(codex): read usage once before a stale main hard-lock refusal (#8113) (#8786) |
| 71f1299766 | 2026-08-27 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_12 | feat(gui): a real switch on base, and a swipeable variant picker |
| 71f6ef8f18 | 2026-07-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(go/cli): port the system and observe commands |
| 720ea9730e | 2026-09-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_12 | test(devin-cli): anchor the empty-data-dir fallback at the host home (#4448) |
| 7232a60a76 | 2026-08-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(cursor): umbrella capability catalog — single source of truth for model identities (#2801) |
| 72395a82bb | 2026-08-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): re-pick the RC and settle the gate record |
| 723b2aa530 | 2026-11-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(mistral): keep replayed images within each model's per-request cap (#8174) |
| 725288022e | 2026-11-19 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_12 | feat(update): explain managed release directories in the update dialog (carry of #8116) (#8911) |
| 726294f7d0 | 2026-06-20 | DOCS | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | Document Codex path handling research |
| 726bd713a6 | 2026-11-13 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(link): move the link WebSocket gate-opening work to a devlog unit, and make the fingerprints test assert  |
| 727683f44e | 2026-09-08 | CODE | REJECT:test-only |  | lidge-jun_opencodex_12 | test: bound home-guard probe completion and cleanup |
| 7277371783 | 2026-08-04 | CODE | REJECT:test-only |  | lidge-jun_opencodex_12 | test(codex): six tests that passed under a broken substrate now fail |
| 727c16c684 | 2026-06-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix: use atomicWriteFile for config.json to ensure 0o600 permissions |
| 728677beaf | 2026-10-04 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(cli): add model ordering and routing editor workflows |
| 729037132f | 2026-08-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): record the R1 CI proof and the no-silent-loss audit |
| 729936e9bb | 2026-07-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(claude): pre-write CLI gateway-models cache — picker never refreshes without a token |
| 729bcfdfab | 2026-10-13 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_12 | feat(codex): add opt-in Windows desktop compatibility controls (#6079) |
| 729f01e003 | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): close out the 260827 bug-PR merge round |
| 72a7c4a459 | 2026-09-02 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs: Cursor Private Inference connector guide (#3231) |
| 72cd0df17b | 2026-07-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): 260723 cursor context continuity roadmap (000 research + 010/020/030 diff-level phases) |
| 72e65439f7 | 2026-10-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(codex): reject unpaired surrogates in discovered model metadata (#6368) |
| 72fedcaf3a | 2026-10-13 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_12 | fix(service): prove OpenCodex Desktop supervision on Windows (#6853) |
| 730d898457 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(catalog): retain operator Ultra Fast declarations across regeneration (#6819) |
| 7316cb7d6b | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(link): Child link WebSocket counters and a Child-local opt-out (#8620) |
| 7317dde30d | 2026-08-22 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | devlog: bug merge-train roadmap (260821) — triage, dependency analysis, audited disposition order |
| 733a930d9b | 2026-07-12 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(claude): Desktop context/effort levers — static supports1m config + opt-in env pair |
| 733c0dd616 | 2026-07-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(service): stopwait race, transactional backend switch enforcement, conflicting flags rejection (sol audit  |
| 733c6f233b | 2026-07-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(service): keep elevation spawn tests working without System32 |
| 737ae8cf59 | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): record the real workflow state at the gated SHA |
| 7385fc2237 | 2026-11-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(desktop): add Homebrew Cask installation guide across locales (#8076) |
| 7390c5db70 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(privacy): detect SSH endpoints per token, and stop scanning on import (#4975) |
| 73a5b95751 | 2026-08-03 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_12 | fix(gui): localize attempt recovery kinds in the logs detail dialog |
| 73a69e6619 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs: plan opaque preflight transport and inspection finality repair |
| 73b5a9bf3e | 2026-07-09 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs-site: liquid-glass redesign — aside-grammar landing, pill header, ima2 hero fields, SEO |
| 73e371ca11 | 2026-07-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_12 | feat(gui): add-provider catalog data owner with three-way preset tiers (pr139 rebuild WP050a) |
| 73f8a42643 | 2026-07-24 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): triage complete #355/#356/#366/#368 DEFER + #336 MERGED; wp2 goalplan state |
| 7406d84e5d | 2026-07-24 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(go): WP03 OpenAI adapters — Responses + Chat + Azure + MiMo + helpers |
| 74089fdc35 | 2026-09-07 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_12 | Merge pull request #3884: code-mode delivery record, Desktop /model caveat, locale translations [skip ci] |
| 741d4d4c34 | 2026-11-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(es): mirror English changes that landed after the previous parity fix (#8648) |
| 742ee168e4 | 2026-09-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(desktop): make Cmd/Ctrl +/-/0 zoom the app window on every platform (#5737) |
| 74463a2f73 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(providers): carry Gemini, MiMo, DeepSeek, Mistral, opencode-go and audio adapter fixes for 2.90 (#7394) |
| 744678faeb | 2026-10-12 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | fix(startup): dashboard installer on compiled ocx and clearer Desktop Start at Login state (#6963) (#6980) |
| 74490eee36 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(cursor): consolidate quarantine and replay allocation fixes (#5507) |
| 744915a4a0 | 2026-07-27 | DOCS | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | docs(plan): plan WP4 updater and release repairs |
| 7459eda054 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(lifecycle): consolidate restart and service install cleanup |
| 745f6f6354 | 2026-08-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): record the CI proxy-env leak and the ablation that killed the first theory |
| 7471b2671a | 2026-08-31 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(opencode): export reasoning efforts as opencode V2 model variants (#3027) |
| 7481715219 | 2026-07-30 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_12 | fix(gui): address review findings on dashboard/startup stack |
| 74823a5c95 | 2026-08-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(codex): gate subagent fallback by account entitlement (#2623) |
| 75090d4e0e | 2026-09-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(codex): preserve request-owned main pins (#3166) |
| 75251bb038 | 2026-08-20 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_12 | test(service): pin the file mode on POSIX only, not on Windows |
| 752c7dd31d | 2026-07-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix: route xAI OAuth through subscription transport |
| 75422fa6db | 2026-07-24 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): bugfix-train roadmap unit — 000 master plan + diff-level decade docs 010-061 |
| 7563d35ae4 | 2026-08-17 | CODE | REJECT:test-only |  | lidge-jun_opencodex_12 | fix(tests): await the lock holder before removing its temp root |
| 756c02dd49 | 2026-07-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(go): activate canonical Codex routing |
| 758d81bbd1 | 2026-11-10 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_12 | fix(gui): match the Getting started startup step to OpenCodex Desktop (#8476) |
| 759e999003 | 2026-08-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): fold audit corrections into the roadmap decade docs |
| 75a1b3147e | 2026-08-18 | CODE | REJECT:test-only |  | lidge-jun_opencodex_12 | fix(test): sanitize both shim recursion-guard variables |
| 75aa9b5833 | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(substrate): close all three architecture blockers |
| 75ad3787b3 | 2026-08-20 | DUP | DUP | 06e1313577 | patch-id | docs(devlog): plan the bug-PR backlog consolidation as one stack plus siblings |
| 75dc09ea84 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(adapters): preserve orphan tool image carriers |
| 76079571d3 | 2026-09-28 | CODE | REJECT:inferred without observed platform evidence | macos-proxy-exception-translation | coordinator | feat(proxy): safely discover macOS static system proxy |
| 760b287bc5 | 2026-07-31 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_12 | fix(kiro): give Windows users an install command they can run |
| 7612e4c4f8 | 2026-08-16 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_12 | fix(routing): source capability evidence from explicit catalog provenance (#1799) |
| 7618c83f95 | 2026-09-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(clients): add opt-in Factory Droid settings integration |
| 762df264d1 | 2026-09-20 | CODE | REJECT:toolchain-specific failure without established OS mechanism | cargo-release-strip-proc-macro-dylib | coordinator | fix(desktop,cli): make the build report its own state (#5327) |
| 765be5356a | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(config): stop service-time saves from clobbering hand-edited claudeCode |
| 76609c16fe | 2026-08-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(service): status distinguishes registered, stale-plist, and serving |
| 7666f7d2a1 | 2026-08-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): close out the Kiro blocked-on-user unit (#3033) |
| 7668adf9a6 | 2026-08-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(zcode): reviewer findings — GUI registration, no guessed output budget, flag-order CLI parsing |
| 76746f9fae | 2026-11-21 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_12 | feat(gui): switch models on/off from Providers and an Overall tab in Models (#9008) |
| 768c7d1540 | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): record final chain landing and train-head CI [skip ci] |
| 7695900faa | 2026-11-07 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_12 | fix(link): reconcile Codex enable during fresh enrollment |
| 76b26a0881 | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix: bug-PR merge train batch 6 (tool-call id remint, native Chat reset replacement, test stability) (#5918) |
| 76b52a6912 | 2026-08-03 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_12 | feat(gui): Claude returns to the sidebar, as navigation only |
| 76d9a59e96 | 2026-09-18 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(codex): import Orca-managed accounts (#4985) |
| 76db92a4cd | 2026-09-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat: add optional JEV Auto routing (#5473) |
| 76e667fbb6 | 2026-09-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_12 | test(responses): account for ordinary tool catalog guidance |
| 77178014d1 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | Reuse unconfirmed Codex model rosters only for the matching bearer |
| 77243d9329 | 2026-08-01 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(memory): enforce an app-owned retained-state byte budget |
| 772932519b | 2026-07-22 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | gui: add global Workspace/Classic toggle to sidebar |
| 772fc666f9 | 2026-07-25 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_12 | fix(update): harden port reclaim against foreign sockets and fake Windows signals. |
| 7750922d83 | 2026-11-21 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_12 | fix(windows): treat a denied loopback connect like a connect timeout at startup (#8987) |
| 776aca71e2 | 2026-10-04 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs: complete independently reviewed CLI task acceptance |
| 776b1dc79c | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(quota-pool): adopt a concurrent winner's identity instead of refusing it (#7489) |
| 77707eabf1 | 2026-07-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(launcher): harden override handling |
| 77769c0ce9 | 2026-09-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs: checkpoint GUI model settings plan and baseline |
| 777b377b53 | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(accounts): admit reset Anthropic accounts and report OAuth subscription plans (supersedes #6933) (#6953) |
| 7796c67f6c | 2026-11-11 | DOCS | REJECT:windows-only |  | lidge-jun_opencodex_12 | docs(devlog): design for a Windows service stop that frees the port (#8546) |
| 7796f5d841 | 2026-10-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(combo): preserve hard stops across bounded error carriers |
| 77a260f954 | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(codex): preserve prompt drafts and validate base imports (#6866) |
| 77f5ae9bdd | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(runtime): record which binary the provenance marker describes |
| 7817cd57f7 | 2026-09-19 | CODE | REJECT:test-only |  | lidge-jun_opencodex_12 | test(ci): split phase timing for the four #4997 budget overruns (#5081) |
| 781ee9728d | 2026-08-18 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): close eight shipped units to _fin and open the merge campaign |
| 782655d231 | 2026-10-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): record the 2.92.0 sweep wave plan (#7535) |
| 782cdb7f7a | 2026-07-25 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_12 | feat(gui): configure Codex auto-switch threshold (#337) |
| 7839be03f2 | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): plan Grok orphan adoption and triage the open PRs |
| 783e4f2b53 | 2026-08-07 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(providers): fill rate-limit gaps in the providers overview |
| 7841946a54 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(devin): bind tenant hosts to the transmitted key and sanitize Connect trailers (#5574) |
| 7853e8e050 | 2026-08-31 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_12 | feat(gui): give Aside its real mark and stop single-ink logos vanishing (#3065) |
| 786586d5d2 | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(fab00): live repository assessment + research landscape + alternatives |
| 7868f5df57 | 2026-09-17 | CODE | REJECT:test-only |  | lidge-jun_opencodex_12 | test(web-search): drive the connect deadline on a virtual clock (#4867) |
| 7874900b6f | 2026-09-13 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_12 | merge: carry the refreshed remote/hub stack into the client-scoped usage tip |
| 789a96b60b | 2026-06-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | init: opencodex 프로젝트 스캐폴드 + jawcode 프로바이더 전수조사 |
| 78a726f838 | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(go): validate service install contracts |
| 78b536626f | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(grok): harden orphan ownership classification |
| 78be782a99 | 2026-08-11 | CODE | COVERED setsid-escapes-process-group-cleanup | cluster member, not cited | coordinator | fix(codex): detect detached probe reentry |
| 78c630a932 | 2026-09-03 | CODE | REJECT:test-only |  | lidge-jun_opencodex_12 | test: stop three CI timing flakes from blocking the release train (#3351) |
| 78dcf6e6f0 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): complete triage research batches + web spot-verification |
| 78e014445a | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs: plan external-client image roundtrip repair |
| 7904af5db8 | 2026-09-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_12 | fix(codex): support autostart shims from standalone ocx (#6284) |
| 7906a73fc1 | 2026-09-22 | CODE | REJECT:inferred without observed platform evidence | macos-lipo-verify-arch-argument-order | coordinator | fix(release): carry lipo argument fix to preview (#5536) |
| 792b238cfc | 2026-08-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_12 | test(codex): isolate toggle regression fixtures |
| 7945635ab1 | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | docs(devlog): close the round-2 record at the screenshot gate |
| 7957756eab | 2026-08-22 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_12 | devlog: 2289 review round — locale parity fixed, re-verdict pass |
| 795b99f025 | 2026-08-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_12 | feat(codex): a cross-process lock that cannot delete its successor |
| 798c07c7a4 | 2026-09-23 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_12 | chore(ci): consolidate development hooks and hosted reliability fixes (#5509) |
| 79df0c9bb3 | 2026-10-13 | CODE | REJECT:inferred without observed platform evidence | service-restart-loses-supervision | coordinator | fix(update): dashboard update restarts through launchd/systemd before an unsupervised fallback (#7043) (#7078) |
| 79e03643d7 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(layout): move server, storage, ci-workflows into tests/<domain>/ (#3497) (#3518) |
| 79f923dc5d | 2026-07-30 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_13 | fix(go/update): a bare npm must not resolve out of the working directory |
| 79faa24ee2 | 2026-09-27 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | fix(service): match canonical Codex home ownership (#6036) |
| 7a041e2bcb | 2026-07-31 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(api): reject out-of-enum input modalities at the custom-model routes |
| 7a0fb255dd | 2026-08-22 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | devlog: bun 1.4 follow-up memory roadmap (000-040) — research ledger, diagnostics/GC-relief/smol-worker plans, |
| 7a1565bb96 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(cli): recheck live ownership before journal recovery (#7851) |
| 7a1d3384a7 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(web-search): honor empty completion retries for Chat turns (#8869) |
| 7a4286052f | 2026-10-15 | CODE | REJECT:refactor |  | lidge-jun_opencodex_13 | refactor(oauth): break the ChatGPT OAuth and auth-api import cycles (59 -> 35) (#6594) |
| 7a704e3b07 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(discovery): carry scheme-bound Mihomo IPv6 fake-IP admission (#3615) |
| 7a8323c0a9 | 2026-08-03 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | fix(tests): stop assuming a POSIX home layout and a built GUI |
| 7aa64bb0bf | 2026-09-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(cursor): derive the picker seed from the capability table and label every row (#3222) |
| 7aceb0a9d1 | 2026-09-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(state): pin the reviewed memory field allowlist [skip ci] |
| 7acf786f57 | 2026-07-09 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_13 | gui: fix toggleCodexAutoStart function ordering in Dashboard |
| 7ad5cbc633 | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(go): expand doctor environment diagnostics |
| 7ae67f04ff | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(go): close config and native release gaps |
| 7ae8f079be | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(antigravity): route Gemini 4 Hydrogen's discovered xhigh tier through the CLI User-Agent (#8636) |
| 7af092ca4f | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(config): preserve remote topology across guarded live saves (#6956) |
| 7b13e38206 | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(cli): report an unclean prior proxy exit instead of a silent outage (#2861) |
| 7b37d21418 | 2026-06-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(kiro): phase 6 — full Codex CLI E2E proven (codex exec -> ocx -> kiro) |
| 7b4b3958d1 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(link): a refused Child disconnect rolls back, Codex-edited config.toml no longer blocks it, desktop refusa |
| 7b50830b99 | 2026-08-14 | CODE | REJECT:refactor |  | lidge-jun_opencodex_13 | refactor(usage): remove orphaned USAGE_DAY_MS and usageEntryMatchesSurface |
| 7b514759e2 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(link): follow up orphan-token and client_state_changed reviews (#8243) (#8256) |
| 7b57b25a7d | 2026-07-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(claude): systemEnv defaults to OFF + enable warning popup |
| 7b5cb0dc1c | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(responses): restore native function argument and namespace parity |
| 7b7648e17a | 2026-09-15 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(devlog): plan godfile round2 decomposition and file-size ratchet |
| 7b9dd62e30 | 2026-08-22 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | devlog: release-readiness unit (inventory, risk matrix, lock) + probe corrections and 300/310 docs |
| 7ba0fec369 | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(grok): sweep an orphan's sub-tables too, not just its parent |
| 7bc6647b6d | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(devlog): record the docs and skill unit (PR5) |
| 7bc9a2a733 | 2026-07-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | clarify doctor proxy env diagnostics (#60) |
| 7bcd99276f | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(sse): accept unspaced `data:` fields across six parsers (#1170) |
| 7bd9985963 | 2026-09-22 | DUP | DUP | 7906a73fc1 | patch-id | fix(release): place lipo input before architecture verification (#5535) |
| 7bdc8f86cd | 2026-08-13 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_13 | Merge dev: add source install instructions (curl) for macOS/Linux and Windows |
| 7bee15ff83 | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(claude): reach plain claude launches when auth mode is auto |
| 7c08a29483 | 2026-10-22 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(link): parity on apply — restart the Child runtime, record and report the apply (OCX-6) (#7484) |
| 7c0ffecc0f | 2026-09-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(desktop): generate every app icon from one SVG source (#5329) |
| 7c23b5a93c | 2026-08-19 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | fix(service): bake outbound proxy env into installed service definitions |
| 7c74e0a22e | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(claude): resolve Desktop 3P paths by target platform |
| 7c87039400 | 2026-08-27 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(ci): pin fetch-tags on the jobs that run the suite |
| 7c8e9619d2 | 2026-09-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(xai): seed Responses tool-result adjacency for interrupted Codex threads (#4871) |
| 7c9b10b7df | 2026-09-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(devlog): fold the wp1 audit findings into the Muse device plan |
| 7cb15bff4e | 2026-07-28 | DUP | DUP | 461de39615 | patch-id | chore: stop tracking local agent session state (#567) |
| 7ce713e8de | 2026-09-03 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_13 | feat(gui): Cursor tab shows effort-ladder provenance and a hint for table-less rows (#3277) |
| 7cf1b7624a | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(cli): guard standalone update restart with exact replacement verification (#6556) |
| 7d25f99660 | 2026-09-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(cursor): dashboard section and read-only surface note (#3249) |
| 7d280d6530 | 2026-09-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(server): stop reading a pure delegation guard as an unresolved route |
| 7d37c8a95c | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(catalog): accept unified_exec rows and restore plugin usage instructions (#2907) |
| 7d4ac11212 | 2026-08-15 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(i18n): add complete French localization (#1733) |
| 7d503b897f | 2026-09-27 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(windows): observe recycled sibling process exit (#5997) |
| 7d5fbafcb6 | 2026-08-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_13 | fix(gui): make the preset picker disabled state real, and close it on choose |
| 7d6b5b4a88 | 2026-09-11 | CODE | REJECT:docs-only | Documents product restart behavior. | lidge-jun_opencodex_13 | docs(remote-hub): ocx service restart now restarts a healthy launchd job |
| 7d785980ee | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(claude): label alias tier slots in /model; count Anthropic cache tokens as input (#6950) |
| 7d8b878fdf | 2026-08-28 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(deploy): add remote hub deployment guide |
| 7d8c2eafa6 | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(devlog): absorb audit r1 FAIL — six findings, all verified, all accepted |
| 7d9de0d895 | 2026-11-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(routing): add reset-near-weighted account pool strategy (#8180) |
| 7dc2405461 | 2026-09-09 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(stop): exercise parent restoration through the real CLI module graph |
| 7dc6c001b2 | 2026-09-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(claude): sync timeline cache behavior across locales |
| 7dd1db22ac | 2026-09-23 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | fix(tests): bundle lane A — test hygiene, desktop restart guard and README inventory counts (#5672) |
| 7de1a3cea8 | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(providers): distinguish the two GLM routes in every locale |
| 7de8a1796f | 2026-07-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_13 | fix(gui): flush React teardown before happy-dom window restore |
| 7de9149183 | 2026-11-30 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(agy-acp): named accounts, live ACP model discovery, and per-model reasoning levels (carry #9166 #9167 #91 |
| 7defec1117 | 2026-07-15 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat: anthropic image guard/normalize, kiro image retry, claude authMode proxy, GUI model info improvements |
| 7e1973b273 | 2026-10-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(combos): preserve plan-model refusal evidence through error projection |
| 7e3cefd162 | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(link): the Home accepts the Responses WebSocket over a Remote Link, behind a closed release gate (#8593) |
| 7e86ac28b7 | 2026-08-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(bridge): keep compaction suppression and terminal status in agreement |
| 7e877c4d70 | 2026-08-07 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_13 | test(probe): skip dangling-plist symlink test when symlinks are unavailable |
| 7ea48b9827 | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(desktop): reload the widget after the app writes a changed snapshot (#5921) |
| 7ee96b94ea | 2026-08-31 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(management): expose OpenAI entitlement status (#3058) |
| 7ef3f67452 | 2026-09-17 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test: assert these contracts by behaviour instead of by source shape (#4846) |
| 7f18569eaa | 2026-08-05 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_13 | fix(ci): drop the Windows leg from the release gate |
| 7f3ba61032 | 2026-09-12 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(codex): include plan exclusion in next-session badge coverage |
| 7f564578d0 | 2026-07-12 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_13 | feat(docs-site): hero product-word drum — Codex/Claude rotateX cylinder |
| 7f5f9c92b2 | 2026-08-08 | CODE | REJECT:inferred without observed platform evidence | fifo-open-blocks-without-writer | coordinator | fix(codex): reject profile FIFOs without blocking |
| 7f642e30e8 | 2026-10-09 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | fix(test): keep test processes out of the real Claude config directory (#6835) |
| 7f64ca057a | 2026-08-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(review): scope the live-streaming hint to the actual window; assert durable persistence |
| 7f6b5b7389 | 2026-10-01 | CODE | REJECT:product-feature | Explains existing proxy translation limits. | lidge-jun_opencodex_13 | fix(config): surface why macOS proxy "auto" refuses (exception shapes, SOCKS-only) (#6205) |
| 7f8d5380bf | 2026-09-23 | CODE | REF macos-bun-standalone-invalid-signature #87 |  | coordinator | fix(desktop,cli): bundle lane G — sidecar signing, restart warning, probe ceilings, hidden autostart, mise upd |
| 7fdb2cb8e7 | 2026-08-02 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs-site: split configuration and CLI references into domain subpages, restructure sub-agent guide, dedupe co |
| 7fead8d10b | 2026-09-21 | CODE | REJECT:product-specific widget implementation | swiftui-widget-missing-bundle-entrypoint | coordinator | fix(desktop): give the widget an entry point and sign it at release time (#5339) |
| 7ff811ced5 | 2026-09-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(responses): keep replay credentials stable across clock boundaries |
| 7ff8d07dae | 2026-09-11 | CODE | COVERED-NOT-CITED launchctl-bootout-bootstrap-race | cluster member, not cited | coordinator | fix(service): make macOS repair verify, roll back, and stop evicting healthy jobs |
| 800aa98da9 | 2026-07-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(go): cover continuation parity verdict |
| 8026405d9a | 2026-09-09 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | wp7: report the actual reason a proxy refused to stop (#4067) |
| 802f04adc8 | 2026-08-27 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_13 | Merge pull request #2746 from lidge-jun/codex/locale-docs-contradictions |
| 8034cd7c06 | 2026-08-05 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_13 | fix(ci): shard the Windows leg like the Linux legs |
| 803c5b4b27 | 2026-09-11 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(update): cover pnpm's isolated virtual store in the ownership rule |
| 8061ae496c | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(integrations): fix five contract defects the fifth audit found |
| 808b3dca3f | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(docker): validate copied compatibility snapshot bytes (#3619) |
| 809033329a | 2026-11-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(mistral): bound image pruning memory and normalize malformed references (#8434) |
| 8091f2ea0b | 2026-08-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(storage): bound the cold Codex log inspection and surface when it is skipped (#2605) (#2627) |
| 80ac900f48 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(devlog): triage matrix classifying all 37 issues and 32 PRs |
| 80c49cfbf3 | 2026-08-03 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(storage): budget the two cleanup-mode tests on loaded Windows runners |
| 80d79b51a4 | 2026-11-09 | CODE | REF keychain-locked-headless #87 |  | coordinator | fix(oauth): stop killing blocked Claude Keychain reads (#8327) |
| 80e251a4db | 2026-08-28 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_13 | fix(codex): fsync coordinator adoption files with a writable handle (#2815) |
| 80e8952357 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(link): restore Child file integrations before shutdown on Windows (#8937) |
| 8142a85d30 | 2026-09-11 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(cli,service): pin the review-round refusals and the admin-collision state |
| 8143cc0537 | 2026-10-30 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | build(deps): bump rustls from 0.23.45 to 0.23.46 in /desktop/src-tauri (#7942) |
| 815af90464 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(providers): refresh dated Token Plan catalogue and metadata (#7555) |
| 81645d5e8d | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(go): promote cli to S3 all packages activation locked |
| 81710143e9 | 2026-09-05 | CODE | REJECT:refactor |  | lidge-jun_opencodex_13 | refactor(server): isolate the shell-hook side of system-env (split S09 L1/3) |
| 8178745ba4 | 2026-10-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(codex): add proof-bound Windows CLI update planning (#7596) |
| 8182562648 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(claude-intercept): authenticate local proxy clients (#5757) |
| 8182735193 | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(go/cli): serve the derived startup health instead of a liveness ping |
| 81a010e34d | 2026-08-01 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_13 | merge(dev): resolve storage-worker-lifecycle test import conflict |
| 81a1fc1cc4 | 2026-09-03 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_13 | feat(gui): give both Meta providers their brand mark (#3338) |
| 81ada7cd09 | 2026-08-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(codex): restore an unprobeable launcher on shim rollback (#1625) |
| 81aea0f043 | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix: integrate six proxy reliability fixes in batch 9C (#5987) |
| 81ce59591c | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(update): keep Codex routing for the restarted proxy during an update (#7747) |
| 820234bd3f | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(router): support Vercel JEV decisions and thinking model reasoning replay (#7574) |
| 820fd8c749 | 2026-06-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix: treat unknown codex quota conservatively |
| 823f65eb07 | 2026-09-18 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(claude): opt-in ENABLE_TOOL_SEARCH injection for launched Claude Code sessions (#5029) |
| 824a7affdb | 2026-08-30 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_13 | fix(claude): detect Windows Desktop policy conflicts (#2924) |
| 8258ef8075 | 2026-09-27 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(update): run the Linux mise launcher cases on POSIX hosts only (#5957) |
| 829a18ba94 | 2026-10-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(devlog): close the CLI update restart unit with its delivery outcome (#6595) |
| 82a984dd2e | 2026-09-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs: document Kilo global config behavior and conflict refusal |
| 82b8829036 | 2026-08-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(codex): strip app-rewritten provider sub-tables so the provider never survives nameless (#2061) |
| 82ccc4629c | 2026-12-02 | CODE | REJECT:test-only |  | lidge-jun_opencodex_13 | test(desktop): verify withdrawn models against a credential-bound roster |
| 82fcb62b09 | 2026-08-13 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(devlog): record open bug issue/PR triage for 2026-08-13 |
| 82fd8106b2 | 2026-08-20 | CODE | REJECT:inferred without observed platform evidence | systemd-user-unit-xdg-search-paths | coordinator | fix(probe,codex): close the fail-open and the refcount bug an audit found |
| 8305d504cd | 2026-11-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(claude): cache the GPT-6.2 system prompt on Codex login (#9019) |
| 830cf7b51b | 2026-07-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_13 | docs(structure): reverse the Claude Desktop path claim and document both sidecar backends |
| 831d14f719 | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(route-to): save Children's defaults before Home-only integration writes and record Aside and restore decis |
| 832c07d1fd | 2026-08-05 | CODE | REF orphan-child-inherited-pipe-holds-eof #85 |  | coordinator | fix(test): fake codex app-server exits when its parent dies (leak fix) (#1035) |
| 833a804997 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(launcher): enforce the pinned Bun patch floor for PATH fallback (#7734) |
| 835dc5b9c3 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_13 | fix(responses): keep external task input a user turn in raw-body repairs (carry #6769) (#6795) |
| 83838e7fab | 2026-09-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_13 | feat(cursor): let the Codex Fast toggle reach Cursor's fast variant (#3225) |
| 83854558dd | 2026-11-28 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_13 | fix(desktop): collapse macOS native tray popover on toggle click (#9183) |
| 838af40f1b | 2026-09-20 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(registry): derive selector decode hints from a classified registry (#5177) |
| 8390cdb3b1 | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(grok): stop the orphan sweep from eating the fence it sits next to |
| 839d67140a | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(codex): give users an escape from a stuck quota cooldown |
| 83af6f92f5 | 2026-10-23 | CODE | REJECT:repo-specific | Tunnel retry and ownership admission. | lidge-jun_opencodex_14 | fix(link): keep retrying failed Home tunnels, report Child link readiness, record tunnel diagnostics (#7560) |
| 83b4dc4255 | 2026-08-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(devlog): record the backlog merge log and override adjudication (#2168) |
| 83bf0c124b | 2026-10-15 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(codex): opt in to remaining included quota (carry #6629) (#7158) |
| 83c9c3e6c6 | 2026-11-09 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(link): sync route intent and materialize clients per device (#8274) (#8276) |
| 83ce2188f6 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(devlog): record the hub local-clients unit (PR3) |
| 83cf732a53 | 2026-08-27 | CODE | NEW linux-child-stdin-epipe-async #85 |  | coordinator | fix(cursor): survive a desktop executor that never reads stdin |
| 8401b68db0 | 2026-09-04 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | fix(tests): repair two dev regressions from the 260904 merge train (#3439) |
| 8417b00e81 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | docs(structure): register Claude 1P remote test layout, skill surface, and contract doc |
| 84311893a5 | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(cli): explain Codex shim overlay migration and activation in status and doctor (#6607) |
| 847c63f8e7 | 2026-08-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(devlog): plan the seven paired bug-fix landings |
| 84d5523a9a | 2026-08-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(web-search): exa executor and the non-LLM search lane (#2188 L9) (#2245) |
| 84f39c4bf7 | 2026-07-27 | MERGE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | Merge pull request #529 from Wibias/feat/storage-phase2-cleanup |
| 850afb2e9f | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | docs: document omit sentinel behavior on provider wires (carry of #2432) (#3603) |
| 850affb646 | 2026-08-03 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_14 | ci: shard the suite on Linux and move Windows to the shipping boundary |
| 850f512ec4 | 2026-07-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(claude): effort matching, prompt caching, token display, production notes |
| 851b1ec168 | 2026-11-11 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_14 | fix(combo): continue reasoning effort fallback (#8173) |
| 852bc147b6 | 2026-11-11 | CODE | REJECT:throttling attribution not established | launchd-daemon-process-type-throttling | coordinator | fix(service): keep health probes responsive under contention (#8456) |
| 856b37cfae | 2026-08-02 | CODE | REJECT:inferred without observed platform evidence | linux-procfs-missing-process-enumeration | coordinator | fix(codex): procfs absence and owner-verification gaps are enumeration failures (#857) |
| 856fe6e10d | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(codex): fence device reauth cancellation (#4998) |
| 858e15e7fe | 2026-09-16 | MERGE | REJECT:windows-only |  | lidge-jun_opencodex_14 | Merge dev into the win1 layer for the Windows desktop-restart fix [skip ci] |
| 858ea8d88d | 2026-11-16 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | fix(test-lock): finish a decided stale retirement through transient rename refusals (#8823) |
| 858f14f596 | 2026-07-02 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_14 | fix(lifecycle): loop 8 — adversarial-review findings on loops 6-7 |
| 85b9c58e33 | 2026-12-04 | CODE | NEW macos-lsof-removable-volume-stall #86 |  | coordinator | fix(link): prove macOS tunnel ownership from the kernel TCP table (#9319) |
| 85ecde86cf | 2026-09-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | test(ci): keep simulated crash fingerprints out of runner logs |
| 85fbba8817 | 2026-11-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | test(link): record the attested digest of the pinned Codex for the link WebSocket release gate (#8668) |
| 861b99adc0 | 2026-07-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(claude): production hardening — 2 BLOCKERs + 8 MAJORs from sol gap audit |
| 862b8f1c80 | 2026-10-11 | CODE | COVERED |  | lidge-jun_opencodex_14 | fix(cli): harden hub disable, log filters and service startup diagnostics (#6954) |
| 8638f0c941 | 2026-08-16 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_14 | fix(gui): whole-resolution watchdog for the 401 token path + harness-artifact correction |
| 8640c2f30e | 2026-10-18 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(messaging): add explicit enrolled Codex SSH peers (#6891) |
| 864108e760 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(link): warn once when a draining stop holds the lifecycle queue on an exit never seen, and finish the drai |
| 8659c3ff79 | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(providers): add a provider-id reference rewriter |
| 865a36ef04 | 2026-09-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(claude): keep proxy admission keys out of subscription launches (carry of #3148) (#3182) |
| 865c04fa89 | 2026-11-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(desktop): add macOS menu bar-only mode (#9124) |
| 868eb00bca | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(go/cli): reproduce the oracle's config key order and schema defaults |
| 86a3dc145d | 2026-07-29 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_14 | fix(go/management): saving settings answers with the recomputed startup health |
| 86a82246b8 | 2026-08-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(fin): close the DeepSeek Responses wire unit |
| 86ac102611 | 2026-09-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(devlog): record the 2.71.0 release (#6229) |
| 86be8805c8 | 2026-11-14 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(link): an explicit route may name its SSH identity file (link.route/2) (#8714) |
| 86cc5b44cf | 2026-10-09 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | fix(test): drain ACL work and close history before Windows fixture removal (#6797) |
| 86da613586 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(codex): keep native main available after keyring migration (#7774) |
| 870a2adb6e | 2026-08-31 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_14 | fix(release): repair dev version line and open future bumps as PRs (#3013) |
| 870f39e75e | 2026-09-28 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | test(proxy): skip case-distinct bypass cases on Windows (#6134) |
| 870f4775fb | 2026-08-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | docs(providers): state the non-secret contract for custom headers |
| 871662932b | 2026-08-11 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_14 | docs(providers): table-safe Kiro install pipes in translations; fix live-test account read (follow-up to #1397 |
| 87179e86ac | 2026-08-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | test(server): give the Daybreak compact case the server budget (#2635) |
| 871e96f47d | 2026-08-01 | CODE | REJECT:insufficient-evidence (verifier: no recorded crash, test comments only) | bun-isolated-worker-teardown-crash | coordinator | fix(ci): skip bun --isolate on macOS to avoid Bun 1.3.14 segfault |
| 872b945499 | 2026-08-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(two-plane): add client machine and hub GUI planes |
| 872c5268a5 | 2026-08-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(readme): add source install instructions for macOS/Linux and Windows |
| 872ea9ec29 | 2026-08-05 | CODE | COVERED-NOT-CITED launchctl-domain-probe-errors | cluster member, not cited | coordinator | test(codex): the admission fixtures still described the old contract |
| 873ec9b3b8 | 2026-11-14 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | test(link): a POSIX identity-file check on Windows metadata refuses, as it must (#8724) |
| 875bb70c33 | 2026-08-14 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_14 | fix(antigravity): switch User-Agent to IDE family to ungate gemini-3.7-flash |
| 876dc25011 | 2026-09-15 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_14 | fix(codex): normalize both Windows membership separators |
| 876ebf320b | 2026-08-14 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(runtime): record what the Bun 1.4 canary lane found |
| 87986100cc | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | docs(fab00): fix mojibake/encoding (normalize all output to pure ASCII); correct spike-a evidence refs |
| 879d7487d7 | 2026-09-02 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_14 | feat(gui): Cursor integration tab, overview card, DSH label (#3248) |
| 87afa8601f | 2026-09-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(devlog): record release train 4 bug hardening lane |
| 87b685d8ac | 2026-09-03 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(provider): add official CodeBuddy Global and CN providers |
| 87bee294a3 | 2026-09-26 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_14 | fix(server): stop dashboard routes from blocking the proxy on Windows probes (#5886) |
| 87e005f93c | 2026-11-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(link): show Child version, install kind and catalog freshness; ocx link check (#8508) |
| 87e1d000b6 | 2026-07-07 | CODE | REJECT:refactor |  | lidge-jun_opencodex_14 | refactor(server): split index.ts into responsibility modules |
| 87e6dc0d9b | 2026-10-06 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_14 | fix(cli): let ocx ensure wait for a slow cold start while its child lives (#6681) |
| 87edd827bc | 2026-11-20 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | test(claude): inject NSS stat failures across platforms (#8963) |
| 87efd10975 | 2026-09-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | docs(codex): name the full fenced admission set and prove the pinned startup read |
| 87fe2aa919 | 2026-07-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(go): activate Claude auth resolution |
| 880127dbd3 | 2026-10-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(subagents): explain how spawn_agent fills its five model slots (#7550) |
| 8804bc3fa5 | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(go/cli): re-serialize JSONL rows instead of echoing server bytes |
| 88249ed750 | 2026-09-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_14 | fix(gui): complete the native-main namespace for the Vietnamese locale (#5020) |
| 883bf0fd7d | 2026-11-07 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_14 | Clarify Desktop startup safety and mask OAuth account labels (#8271) |
| 883e3f7cd5 | 2026-09-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(devlog): close out the 260904 repository hygiene campaign |
| 8860964a48 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | test(catalog): budget the K-owner file and reap children before teardown (Windows stack 3/3) (#3550) |
| 888e434fa3 | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(storage): address CodeRabbit review on cleanup APIs and i18n |
| 88aa0fce78 | 2026-07-12 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(claude): roster agent injection — dispatch any routed model as a subagent_type |
| 88b4eb351d | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(devlog): call the #1891 finding what it is, not a leak |
| 88b9da8c51 | 2026-09-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(link): join a Home from a standalone Child dashboard (#5818) |
| 88c4275229 | 2026-09-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(combo): adapt reasoning effort to target capabilities (#2731) (#3190) |
| 88c4f1561a | 2026-08-20 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_14 | fix(ci): stop the Windows leg from truncating and mismeasuring its own shards |
| 88de3762fd | 2026-10-30 | CODE | REJECT:release-ci | Reworks CI deadline ownership; Bash 3.2 note was removed. | lidge-jun_opencodex_14 | fix(ci): distinguish install failures from owned deadlines (#7977) |
| 88eac5dda2 | 2026-09-21 | CODE | REJECT:inferred without observed platform evidence | linux-tray-watcher-without-host | coordinator | Desktop shell: one exit path, one startup surface and a real tray probe (#5384) |
| 890d339dec | 2026-08-20 | MERGE | REJECT:refactor | Merge packet has no platform diff. | lidge-jun_opencodex_14 | Merge pull request #2130 from lidge-jun/fix/systemd-bus-unreachable-disk-check |
| 890eb6d660 | 2026-09-28 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_14 | fix(catalog): carry the main account's model availability prompt onto native rows (#6117) |
| 891ff60400 | 2026-09-23 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_14 | ci: bundle review-gate hardening, release-gates lane and sandbox teardown (#5483, #5549) (#5597) |
| 8927810faf | 2026-07-26 | CODE | REJECT:refactor |  | lidge-jun_opencodex_14 | refactor(gui): react-doctor cleanup for Dashboard |
| 893c81c2bd | 2026-09-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(combos): bundle L1 — combo/failover safety (#5741) |
| 89666aeebe | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(clients): reload selection after initial model discovery |
| 89a21bf768 | 2026-12-07 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(doctor): add unified Claude Desktop / CLI 1P & SSH Remote diagnostics |
| 89aa88031a | 2026-09-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(link): add the key-authenticated hub-link listener (#5798) |
| 89ae572f2d | 2026-08-03 | CODE | REF symlinked-parent-new-file-guard-bypass #86 |  | coordinator | fix(config): guard first writes beneath symlinked parent dirs |
| 89b67e88ab | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(codex): retain failed CI evidence and refresh delivery plan |
| 89b7d880d9 | 2026-09-18 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_14 | ci(macos): size the unsharded control budget to its measured duration (#5028) |
| 89bdf5fa4a | 2026-09-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(codex): carry uploaded-file retention through compact and keep the denial lookup behind the read fence (#4 |
| 89c0a64fe2 | 2026-09-05 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(container): add loopback-first Compose with compatibility identity (carry of #3421) (#3604) |
| 89cad95b6f | 2026-10-08 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_14 | docs-site: mobile homepage polish, persistent GitHub link and star count (#6753) |
| 89db85ff05 | 2026-10-02 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_14 | fix(service): bound every Windows manager command the guarded stop depends on (#6403) |
| 8a030721b3 | 2026-09-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | Report endpoint-scoped Google tool-schema loss (#5162) |
| 8a0709790d | 2026-09-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(devlog): open the god-file round 1 unit [skip ci] |
| 8a0de6c44f | 2026-08-15 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(agents): keep ChatGPT-native models on v1 when catalog is v2 (#1728) |
| 8a1227f201 | 2026-11-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | pr-assets: desktop autostart checklist desktop-on |
| 8a1b01011d | 2026-09-16 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_14 | Merge the win2 layer into win3 to carry the dev absorption |
| 8a3a7762fe | 2026-10-02 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_14 | fix(service): tolerate locale dates in Windows service wrappers (carry #6298) (#6391) |
| 8a5175f520 | 2026-07-29 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_14 | fix(gui): label the memory card for the runtime that answered |
| 8a7d003546 | 2026-09-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(devlog): bug-label drawdown campaign record and main->dev regression audit (#3218) |
| 8aa3c862ae | 2026-09-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | docs(structure): split Anthropic account pool contract |
| 8ae52e4291 | 2026-07-31 | CODE | REJECT:refactor |  | lidge-jun_opencodex_14 | refactor(devlog): publish devlog as tracked files and retire the private submodule |
| 8b562bfc79 | 2026-09-24 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | test(codex): share one Bun transpiler cache across write-lock children (#5732) |
| 8b6e4542ae | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | test(layout): move providers and codex-integration into tests/<domain>/ (#3497) (#3516) |
| 8b6f161348 | 2026-08-02 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_14 | fix(server): preserve unchanged blocks, order decoder tail, release rewrite budget (#864) |
| 8b6f217cf5 | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(devlog): record the v2.25.0 release that 060 only prepared |
| 8b961b198b | 2026-09-05 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_14 | feat(gui,docs): explain the admin token where it is asked for (#3493) |
| 8b97812d5b | 2026-06-24 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs: plan codex multi-auth security fixes |
| 8bc830a638 | 2026-06-25 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | [agent] docs: register bundled-bun in structure SOT + 320 verification doc |
| 8bc9e4ee22 | 2026-09-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | docs: publish the sponsorship rule set (SPONSORS.md + README section) (#3910) |
| 8bdd1ac25b | 2026-11-21 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_14 | feat(gui): drop Start at Login from the desktop Getting started and let Home hide it (#9007) |
| 8be812e247 | 2026-11-21 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_14 | feat(gui): live quota updates for provider account lists (#8993) |
| 8bf7c50bc9 | 2026-08-03 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(cli): give the headless surface the same integration toggle the GUI has |
| 8bfac71466 | 2026-08-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(oauth): activate multi-account 429 failover on account presence (#2568d) (#2640) |
| 8c1294828f | 2026-08-31 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_14 | feat(clients): add Aside as an export and integration client (#3047) |
| 8c3681eb49 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_14 | fix(responses): close the four audit blockers in continuation admission |
| 8c3fcddb2e | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(plan): record WP4 release-gate verification receipt |
| 8c450a4aeb | 2026-08-15 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_14 | feat(gui): pair stop-proxy with restart-Codex in the sidebar |
| 8c570a2254 | 2026-09-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_14 | docs(skills): add isolated management API test recipe |
| 8c5917448e | 2026-09-17 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_14 | ci: fail on the first timeout or Bun crash instead of retrying to green (#4837) |
| 8c6fa8132e | 2026-08-16 | CODE | REJECT:test-only |  | lidge-jun_opencodex_14 | test(service): assert the relative sqlite home is actually absolutized |
| 8c7f01451e | 2026-09-14 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(codex): hold a bound thread's account for its prompt cache (#4546) (#4580) |
| 8c822dc5da | 2026-11-03 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(codex): hold selection ownership through dashboard feature toggles (#8009) |
| 8cb20f7ce8 | 2026-09-24 | CODE | REJECT:Chromium-specific trust behavior without sufficient OS evidence | macos-chromium-host-scoped-keychain-trust | coordinator | fix(claude-intercept): picker CA trust that Desktop accepts, with IP names excluded (#5731) |
| 8cc3a2e339 | 2026-08-15 | DOCS | REJECT:release-ci | Unexplained Bun crash. | lidge-jun_opencodex_15 | docs(devlog): record the release-notes fallback and the v2.20.0 release (#1777) |
| 8cd2f8ab7b | 2026-09-12 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test(codex): repair retirement fixtures and attach verified UI evidence |
| 8cd659c9d1 | 2026-07-27 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_15 | fix(ci): soft-pass detailed issues after maintainer retitle |
| 8cf05824db | 2026-11-09 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | chore: remove retired release branch references (#8381) |
| 8d12a3cb0c | 2026-10-12 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(kiro): keep same-organization users as separate accounts (#6981) |
| 8d1dc1f5d7 | 2026-08-29 | CODE | REJECT:inferred without observed platform evidence | legacy-systemd-unit-and-systemctl-options | coordinator | fix(systemd): support legacy service managers (#2869) |
| 8d290153ec | 2026-11-09 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(telemetry): opt-in public profile and personal usage rank (#8393) |
| 8d2dd66398 | 2026-09-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(cursor): expose -fast identities to clients without a Fast toggle (#3233) |
| 8d30945d50 | 2026-10-08 | CODE | REJECT:release-ci | Bun test-runner regression, no identified OS mechanism. | lidge-jun_opencodex_15 | fix(runtime): ship Bun 1.4.2 and keep the CI test runner on 1.4.0 (#6713) |
| 8d4acc805b | 2026-09-20 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | Per-provider outbound egress: direct, inherit, HTTP(S) and SOCKS5 per provider (#5289) |
| 8d53c21383 | 2026-09-29 | CODE | REJECT:inferred without observed platform evidence | nofollow-only-final-path-component | coordinator | feat(command-code): opt-in projectContext envelope for /alpha/generate (carry #4228) (#6190) |
| 8d751bbfed | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(devlog): record the round-2 landings and the two blockers |
| 8d8561dc97 | 2026-06-25 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_15 | ci: add macOS to CI matrix and service lifecycle tests |
| 8daae00907 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(plan): refresh OpenCode Go ordering and locale parity |
| 8dc2dea94d | 2026-12-04 | CODE | REJECT:inferred without observed platform evidence | supervisor-respawns-killed-service | coordinator | fix(service): pace a refused service start instead of restarting it every few seconds (#9332) |
| 8dcd1c10e9 | 2026-09-11 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test(codex): pin the boot-probe guard by what it wraps, not by adjacency |
| 8ddb04689c | 2026-08-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(devlog): wp10 follow-up designs + campaign phase records |
| 8df7051201 | 2026-08-29 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(cursor): name the invocation inside a replayed tool result (#2900) |
| 8e0ced368d | 2026-10-04 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs: bind task acceptance to source and executed evidence |
| 8e199dd30f | 2026-06-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs: dashboard screenshot hero + collapsible bun-install |
| 8e1fdea1c0 | 2026-09-20 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(security): request-scoped transport pinning and managed-write symlink refusal (#5264) |
| 8e532c5b4a | 2026-09-14 | MERGE | REJECT:release-ci |  | lidge-jun_opencodex_15 | release: promote verified 2.54.0 product tree to main |
| 8e669ec42b | 2026-09-11 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test(service,doctor): restart is its own verb and the skew advice names it |
| 8eb1fc3de3 | 2026-10-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(codex): release account pins from the dashboard (#6964) |
| 8ec1ca1c43 | 2026-07-27 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(storage): address CodeRabbit TOCTOU and recovery messaging |
| 8ecf91fc88 | 2026-09-07 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_15 | feat(gui): add guarded routed model picker drag ordering [skip ci] |
| 8ede130643 | 2026-08-03 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test(integrations): build the GUI before the wire-level CSRF suite when dist is absent |
| 8ef6ad949e | 2026-10-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test(oauth): make the startup-proxy refresh test hold on Windows (#6600) |
| 8f02f24d58 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test(layout): move windows, service, update into tests/<domain>/ (#3497) (#3509) |
| 8f04c9a526 | 2026-08-20 | DUP | DUP | 2e1c211e96 | patch-id | fix(ci): give the Windows leg the budgets and the crash retry it never had |
| 8f1471bcac | 2026-09-12 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(devin): stop Cognition refusing every Codex turn over two tool descriptions (#4318) |
| 8f199fcb62 | 2026-08-30 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(codex): scope refresh-flight cancellation to the caller that owns it (#2920) |
| 8f337fa1e3 | 2026-10-03 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(gui): guide Remote Link host setup and recovery |
| 8f403a138a | 2026-08-05 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(codex): the catalog writers we kept now queue behind the same lock |
| 8f43924bba | 2026-11-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test(service): make service definition probes portable (#8201) |
| 8f499a45f7 | 2026-07-30 | CODE | REJECT:windows-only | POSIX join bug occurs on Windows host. | lidge-jun_opencodex_15 | fix(kiro): make native-store resolution platform-correct off macOS (#718) |
| 8f53feeba7 | 2026-07-31 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_15 | feat(gui): move delegation settings onto the sub-agents page |
| 8f6d9b64e9 | 2026-11-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test(ocx-child): skip the Cargo link WebSocket runs on Windows, where the link_websocket target does not finis |
| 8f94a6fee9 | 2026-09-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(desktop): open a usage popup from the tray icon (#5452) |
| 8fba9d1b8d | 2026-08-30 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(adapters): annotate empty tool outputs, keeping an explicit provider false (#2978) |
| 8fe4fb3840 | 2026-07-26 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | perf(go): reduce adapter streaming allocations |
| 8ff77e11eb | 2026-08-20 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(responses): backfill missing ids on output items for strict decoders |
| 8ffd32357c | 2026-09-23 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_15 | fix(providers): bundle lane F1 — Cursor fast continuation, Meta Muse web_search, artifact connect deadline, Al |
| 9004987684 | 2026-12-07 | CODE | COVERED-NOT-CITED kill-hits-one-pid-or-the-whole-tree | cluster member, not cited | coordinator | fix(coding-agent): harden stream-json protocol parity, POSIX process-group reap, and [1m] context scaling |
| 9010b5abfc | 2026-08-28 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(codex): fence retry entitlement refresh |
| 9014787d38 | 2026-07-29 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(go/cli): opting out of system env must remove a previous install |
| 902fc02336 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(devlog): record the PR4 review round |
| 904e670e15 | 2026-07-30 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(gui): address Codex review on dense workspaces stack |
| 905ab67346 | 2026-11-14 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test(responses): answer requests the code under test did not send with 404 in the Droid default fixtures (#871 |
| 90640b8a27 | 2026-11-03 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_15 | pr-assets: proxy lever and sidebar foot screenshots for #8105 |
| 907c6f4dbe | 2026-10-05 | CODE | REJECT:repo-specific | Application-specific shim ownership and package upgrades. | lidge-jun_opencodex_15 | fix(codex): keep Unix autostart shims off package-manager paths (carry of #6301) (#6589) |
| 90ca1ee9ef | 2026-11-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | pr-assets: desktop autostart checklist desktop-off |
| 90d9a1885b | 2026-07-19 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(providers): correct preset counts and Copilot OAuth guidance across locales |
| 90e0daa093 | 2026-09-04 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(gui): show passively observed quota and add an operator refresh control (#3448) |
| 90eabcc426 | 2026-08-14 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_15 | ci(runtime): qualify Bun 1.4 from the GitHub canary channel |
| 90ef53fb0d | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(devlog): operative execution order for the merge round |
| 90f28260f9 | 2026-08-14 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(devlog): overnight triage, Gemini 3.7 Flash migration, and release roadmap |
| 910b4c7364 | 2026-09-01 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_15 | feat(gui): source brand marks for 23 providers that rendered a letter tile (#3095) |
| 911443e83d | 2026-11-03 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(qoder): 30 s background discovery, still-discovering answer for slow dashboard tests (#8125) |
| 9122d5ebee | 2026-08-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_15 | fix(windows): resolve LocalAppData independently of USERPROFILE |
| 91380c7405 | 2026-09-21 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_15 | ci(desktop): assert the executable the app bundle declares (#5351) |
| 913d2a5e54 | 2026-08-28 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(i18n): synchronize remote hub hardening across locales |
| 913e0d071f | 2026-09-15 | CODE | REJECT:refactor |  | lidge-jun_opencodex_15 | refactor(responses,codex): split state and shim behind facades |
| 9145c2bce3 | 2026-09-05 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(codex): align Reserve loopback target with server normalization |
| 914f70ca8b | 2026-06-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat: Codex autostart ensure fallback + port fallback + uninstall |
| 9155880950 | 2026-09-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(plan): pin full source paths and redirect refusal in the macOS quota design |
| 9158cd9090 | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(fab00): architecture, contracts, state machines, threat model, conformance |
| 915a5c86c4 | 2026-11-16 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_15 | fix: issue sweep 261115 (Qoder lazy MCP, ended OAuth paste, resolve on own Tailscale IP, Windows served runtim |
| 917514e0ce | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(go): harden Claude Desktop state transitions |
| 9177663665 | 2026-09-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(devlog): close the 2.68.0 release round (#6060) |
| 917d5dc0d9 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(devlog): close out the priority-65 unit (#3486) |
| 918a0c8de9 | 2026-07-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(cli): add headless dashboard parity |
| 91adb29ffe | 2026-09-22 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_15 | fix(ci): run privacy:scan on the diffs it exists for (#5469) |
| 91b2c4e198 | 2026-09-01 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(cli): let the terminal resolve a conflict too (#3088) |
| 91e7723cb9 | 2026-07-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(go): add revision-safe usage snapshots |
| 91f0875960 | 2026-06-19 | CODE | COVERED xdg-open-missing-headless | cluster member, not cited | coordinator | feat(70): extract cross-platform openUrl() utility — Windows + Linux browser open |
| 91fba4b4cd | 2026-09-07 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_15 | ci: gate source-build Docker lifecycle verification [skip ci] |
| 920d8d7b2d | 2026-09-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs: record contract campaign review and verification progress (#5192) |
| 920f90d9ab | 2026-08-14 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | chore(scripts): add ocx-run, a bounded runner for long remote jobs |
| 921070b637 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(plan): drop the TOML dependency after measuring Bun's parser |
| 922d534245 | 2026-08-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(cursor): observe mid-stream envelope echoes and call-id corruption (#2803) |
| 9232df0e6a | 2026-09-01 | MERGE | REJECT:release-ci |  | lidge-jun_opencodex_15 | Merge pull request #2789 from lidge-jun/codex/remote-hub-p6 |
| 924b65799d | 2026-09-07 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(providers): refuse keychain restore across provider ownership [skip ci] |
| 92533a9b8b | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs: amend A stack with deterministic Windows verification |
| 926b3719fc | 2026-09-08 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(devlog): verify independently landed alias dependency |
| 926ca6cdda | 2026-08-16 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(catalog): ship gpt-daybreak-blue-latest as a global native row |
| 927e49a1ba | 2026-07-24 | CODE | REJECT:no-platform-mechanism | Commit asserts process-scoped flock but provides no reproduction; independently opened descriptors may conflic | lidge-jun_opencodex_15 | fix(go): add in-process mutex to file lock — macOS flock is process-scoped |
| 929d4ff8e1 | 2026-09-25 | CODE | REJECT:repo-specific | Application shell admission policy. | lidge-jun_opencodex_15 | fix(cursor): fail closed without shell containment (#5839) |
| 92b83b3b93 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(devlog): fix the marker ordering and split the auth-auto phases after round 2 |
| 92c95fafa0 | 2026-09-07 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_15 | feat(gui): carry discovered model name editor with recoverable saves |
| 92e09163f7 | 2026-11-12 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(usage): restore the short filter-index busy back-off (#8580) |
| 92e7350c0d | 2026-10-29 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test: add offline fixtures for claude-cli schema-constrained output (#7908) |
| 92e8f87b07 | 2026-11-06 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(tests): use native homes in systemd probe fixtures (#8226) |
| 93145fd0a4 | 2026-06-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs: add autostart shim documentation (service vs shim comparison) |
| 9323c3268d | 2026-11-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(codex): opt-in pool-only policy keeps automatic Pool routing off native main (#8536) |
| 9336ce8ff0 | 2026-11-11 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_15 | ci: run the unsharded macOS control only on its own lane (#8521) |
| 933bd03cbf | 2026-10-02 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(gui): conditions-based Claude account-pool and OAuth warning copy (#6440) |
| 93406f66fb | 2026-06-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(70): platform compat patches, install scripts, README platform table |
| 9340872831 | 2026-07-03 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(cursor): loop 9 — answer interactionQuery, complete shellResult frames, WP2b/WP1/P0 |
| 9351746820 | 2026-10-04 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test: isolate release fixtures and cooperatively release child leases |
| 935c15d11f | 2026-10-13 | CODE | REJECT:inferred without observed platform evidence | macos-app-translocation-unstable-cli-path | coordinator | fix(launcher): verify PATH ancestry and reject temporary app bundles (#7022) |
| 936e9ea392 | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(bug-stack): campaign plan — triage matrices, 400 research, stack roadmap |
| 937c8192fb | 2026-11-11 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(anthropic): show inactive model-scoped quota rows without routing on them (#8186) |
| 93809bd124 | 2026-12-02 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | Fence native Codex roster publication against same-workspace token rotation |
| 93a083d1fc | 2026-08-09 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_15 | fix(windows): stop console popups from proxy-internal PowerShell lookups (#1236) |
| 93a9016a36 | 2026-10-19 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(launcher): scope an inherited transpiler cache to the Bun version it starts (#7362) |
| 93abd0f251 | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(devlog): plan release train 260907 lanes and merge protocol [skip ci] |
| 93b7ee80aa | 2026-08-31 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_15 | feat(gui): surface Aside on the Integrations page (#3048) |
| 93b8a5e18b | 2026-10-29 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(codex): keep local account cooldowns from quarantining combo targets (#7887) |
| 93d7102311 | 2026-10-04 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(cli): plan GUI workflow parity stack |
| 93ed1a40b4 | 2026-10-10 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test(responses): make the periodic spill sweep resume case deterministic (#6848) |
| 93f3313049 | 2026-07-20 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_15 | fix(ci): unbreak React Doctor on fork PRs + local eslint gate (#172) |
| 93fe7e1b60 | 2026-07-13 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(xai): case-insensitive user override for Grok CLI default headers |
| 940c83bd0f | 2026-07-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(structure): complete the workflow map and fix the tier backup rule |
| 941b96a374 | 2026-09-06 | CODE | REJECT:test-only | Test harness lifecycle. | lidge-jun_opencodex_15 | test(ci): bound the asynchronous shell harness lifecycle |
| 941cb45b6b | 2026-09-02 | CODE | REJECT:product-feature | Opt-in key storage. | lidge-jun_opencodex_15 | feat(providers): opt-in OS keychain storage for provider API keys (#1221) (#3210) |
| 942fc292b2 | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_15 | feat(link): fill ocx-child builds under ocx-child-builds/ when an upgraded Home starts, from digests in its ve |
| 9443c416fb | 2026-10-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test(runner): share Bun's transpiler cache across sandboxed homes (#6683) |
| 944647100c | 2026-10-21 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test: make update recovery, messages cancellation, and CLI parity harnesses deterministic (#7468) |
| 945734ccf2 | 2026-09-09 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_15 | docs(auth): note that the reroute restore is stricter than unchanged Direct forwarding |
| 946f57c7e8 | 2026-10-03 | CODE | REJECT:test-only |  | lidge-jun_opencodex_15 | test(chatgpt): make bundle ancestor fixtures portable |
| 948fb5db11 | 2026-08-21 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_15 | fix(service): restart existing installations without re-registering |
| 9499167a4c | 2026-10-15 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_15 | fix(codex): protect the desktop authority key in-process on Windows x64 (#7181) |
| 94a83bc0f0 | 2026-07-28 | CODE | REJECT:inferred without observed platform evidence | systemd-on-failure-clean-exit | coordinator | feat(dashboard): drain-and-restart from memory observability card (#563) (#580) |
| 94b5d947d8 | 2026-08-26 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_16 | Merge pull request #2682 from lidge-jun/codex/prompt-layers-docs |
| 94d3f639b6 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): integration plan audit repair (070) |
| 94fa715df6 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(kiro): accept authorized social device grants and quarantine desktop Bad credentials (#7053, #7054) (#7062 |
| 9501018f11 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): fold A-gate audit into the roadmap — B1 reverts to refusing non-loopback auto-registration (env_ |
| 95314c1619 | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs: finish the adapter-count sweep the first pass left half-done |
| 9532563a6c | 2026-11-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(es): mirror English changes that landed after the Spanish docs base (#8633) |
| 953e75f498 | 2026-08-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(lab): reject root-only and doubled-slash POSIX paths |
| 95639f028b | 2026-09-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(two-plane): a standalone install neither probes nor announces the machine plane |
| 956fa598f0 | 2026-06-20 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_16 | ci: add cross-platform release gate |
| 9579bbe7b0 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(responses,usage): bundle L5 continuation, retry and usage boundary work (#5608) |
| 957dc3dd9c | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(go): expand reliability parity |
| 9587750cef | 2026-09-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | wp2: land seven contributor bug fixes (quota, catalog, streaming, storage, history) (#4051) |
| 95a3f6a595 | 2026-09-10 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_16 | Merge pull request #4164 from lidge-jun/lane-a/3-4141 |
| 95bee2781f | 2026-10-13 | CODE | NEW bun-spawnsync-timeout-hang #86 |  | coordinator | fix(ci): run the test runner on Bun 1.4.3 so spawnSync stops losing child exits (#4956) (#6986) |
| 95f21f438c | 2026-10-02 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | test(codex): match the canonical role path in the role-route write-failure test (#6399) |
| 95fe52a865 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs: define final D integration evidence and archive checks |
| 960013e312 | 2026-08-16 | CODE | REJECT:windows-only | Host Windows path resolution corrupts POSIX unit paths. | lidge-jun_opencodex_16 | fix(service): keep an absolute POSIX sqlite home literal in POSIX service files |
| 96041e7833 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs: define accounts delivery roadmap and acceptance boundaries |
| 9613992796 | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(integrations): close a check/use race and give lock contention a contract |
| 961958bc99 | 2026-09-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(codex): bound completed entitlement version misses per account (#4565) |
| 9633acde46 | 2026-11-09 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | Add Claude CLI schema output fixtures (#8078) |
| 9659048c93 | 2026-08-07 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(site): point the dashboard guides at the Models tabs |
| 965a6e5b11 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(gui): fold the model catalog delivery card into one line (#5578) |
| 968f68355e | 2026-12-04 | CODE | COVERED-NOT-CITED pid-reuse-stale-process-identity | cluster member, not cited | coordinator | fix: name service locks, the mutation lease, the update marker and more lock owners by identity (#9335) |
| 9693832602 | 2026-08-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(codex): coordinate reset-credit recovery attempts |
| 96a6937bc6 | 2026-08-07 | CODE | REJECT:refactor |  | lidge-jun_opencodex_16 | refactor(vision): remove duplicated config route base |
| 96a6de86b7 | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | Reject lossy Google tool schemas on opt-in (#5167) |
| 96a90fd4da | 2026-08-04 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(codex): the two WP8b primitives WP9 cannot land without |
| 96bae5467e | 2026-11-16 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(images): route video_gen to images.videoProvider (#8783) |
| 96f2f47725 | 2026-10-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(codex): restore LazyCodex role models from a change history (#7693) |
| 9715fc7328 | 2026-08-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_16 | test(codex): persist retained-sync race inputs |
| 973204b521 | 2026-10-15 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(claude-cli): refuse launches when the Claude subscription is exhausted (carry #6566) (#7166) |
| 974283269c | 2026-09-04 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_16 | ci(npm-global): give the Windows leg a timeout it can meet (#3455) |
| 976ff3a210 | 2026-08-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(plan): map the RSS retention fixes before touching the streams |
| 9792498520 | 2026-09-05 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(quota): expose credential-scoped account and key readings |
| 97a12fd6d3 | 2026-10-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(chatgpt): clarify the app-server shim transport limit (#7227) |
| 97bfb91af5 | 2026-11-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | Show Mistral API and Vibe budget usage (#8295) |
| 98087ae50b | 2026-09-09 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): post-2.49 reconciliation — 101 units to _fin, cleanup records |
| 987456350b | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(codex): decide flagship model availability by roster and refusal evidence (#4906) (#4921) |
| 98a6fb9224 | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(integrations): write every implementation phase to diff level, retire the superseded two |
| 98b29ce7c8 | 2026-08-10 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_16 | Merge pull request #1362 from luvs01/agent/fix-darwin-app-server-ps-path |
| 98b9b344e1 | 2026-09-20 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | Provider discovery and model surface: outbound User-Agent, Volcengine Responses, Token Plan opt-in, Command Co |
| 98d37c22ee | 2026-08-15 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): plan the dashboard-driven Codex app-server restart |
| 990732f733 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(gui,probe): clear react-doctor findings, keep legacy modalities, sync es dashboard doc |
| 991031ff83 | 2026-09-28 | CODE | REJECT:inferred without observed platform evidence | launchd-failure-only-handled-signal | coordinator | fix(service): keep supervised children from resurrecting over a foreign owner (#6166) |
| 9919438c68 | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): record the launcher-recovery flake as a real readiness failure |
| 9922f8159a | 2026-10-30 | CODE | REJECT:test-only |  | lidge-jun_opencodex_16 | test(history): corrupt the health index through a cold connection (#8000) |
| 995dee54a0 | 2026-10-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs: lock recovered train integration roadmap |
| 99a3b939e0 | 2026-09-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(anthropic): route OAuth pool accounts by model (#6181) |
| 99b2f3ada8 | 2026-07-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(service): fail-closed WinSW status probe — unknown ≠ nonexistent |
| 99ccfeaee4 | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(substrate): research the four parts of a safe-interruption write path |
| 9a15cf2d8d | 2026-11-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_16 | fix(tests): use /dev/null as the empty global git config on Windows too |
| 9a23efdee4 | 2026-06-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(cli): map help surface gaps |
| 9a280a7706 | 2026-09-05 | CODE | REJECT:test-only | macOS alias comment is existing context, not the change | lidge-jun_opencodex_16 | test(windows): canonicalize native fixtures and own per-process readiness |
| 9a29289356 | 2026-11-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(codex): learn exact refusals for registered native models (#9050) |
| 9a39eea40d | 2026-09-21 | CODE | COVERED-NOT-CITED macos-nested-code-signing | cluster member, not cited | coordinator | fix(desktop,release): sign the WidgetKit extension with the Developer ID (#5345) |
| 9a426d213c | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(gui): keep Apple SD Gothic Neo behind San Francisco (#5154) |
| 9a4716f84a | 2026-08-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): record the 260813 landing round and the remaining bug surface |
| 9a61bd96b9 | 2026-10-26 | CODE | REJECT:unverified hardlink realpath assertion | macos-hardlink-realpath-name | coordinator | fix(codex): fence uncertain catalog entry identity (#7610) |
| 9a6e20e6a1 | 2026-07-18 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(install): correct bun postinstall recovery command across install surfaces |
| 9a82ac65ad | 2026-07-16 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(providers): official xAI header parity — per-attempt x-grok-req-id, stable session/conv affinity, compati |
| 9a9c090727 | 2026-08-19 | CODE | REJECT:test-only |  | lidge-jun_opencodex_16 | test(ws-upstream): hold the eager-relay marker to the win32 rule, not to a constant |
| 9aaf8d5863 | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): split scheduling advice out of the triage dependency column |
| 9abb66387a | 2026-09-10 | DOCS | REJECT:inferred without observed platform evidence | launchd-stale-job-blocks-load | coordinator | docs(devlog): re-split the round-2 lanes after the roadmap audit |
| 9abfabf180 | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(grok): clean every removed model reference |
| 9b01323ce5 | 2026-07-31 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | fix(test): stop tests from ever writing the real OpenCodex home |
| 9b4f3f94ae | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs: add OAuth reliability design and implementation plan |
| 9b5b827ccd | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(kiro): harden CLI auth metadata |
| 9b6f4b2632 | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(link): restore remote hub browser pairing on loopback-bound management ingress (carry #6892) (#6913) |
| 9b711073ab | 2026-09-15 | CODE | REJECT:refactor |  | lidge-jun_opencodex_16 | refactor(adapters): split openai-responses.ts behind a facade (#4671) |
| 9b9a344380 | 2026-08-29 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_16 | fix(windows): contain the fabric producer and remove timeout-only stabilizers (#2879) |
| 9b9f8aee7a | 2026-09-05 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_16 | test(update): skip the unlinked-cwd case on Windows (Windows stack 2/3) (#3549) |
| 9ba04b64dc | 2026-09-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(service): stop the test suite from mutating a live service manager (#4152) |
| 9ba34005db | 2026-07-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(go/cli): port the ocx opencode launcher |
| 9bb58342f7 | 2026-08-14 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(i18n): format and wrap Turkish documentation paragraphs for canonical parity |
| 9bc8acbb8c | 2026-09-22 | DUP | DUP | 269d4700e9 | patch-id | ci(release): expose Linux bundler diagnostics for stable artifacts |
| 9bd2e87ede | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(go): activate OAuth and Darwin lifecycles |
| 9be3f2b3c8 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs: record verified settings landing and final Reserve base |
| 9c0e3ca80d | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(kiro): count tokens by script and calibrate the context estimate from reported usage (#3476) |
| 9c28acf6a1 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(uninstall): remove only recorded catalog backups (#5780) |
| 9c33e4658b | 2026-10-29 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_16 | ci(macos): split suite across four weighted shards (#7926) |
| 9c44963a04 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(codex): harden legacy config diagnostics (#3553) |
| 9c54000c93 | 2026-09-08 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs: remove account captures from historical quota notes |
| 9c58e7bf22 | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(codex): the snapshot could not answer even the question I claimed for it |
| 9c8bbbf66b | 2026-09-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): record the v2.39.0 release train (#3126) |
| 9c8f66b9df | 2026-09-08 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_16 | fix(release): normalize enforcement markers in release notes |
| 9cc825ff01 | 2026-09-11 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(i18n): make the remote hub guide runnable in every locale |
| 9cd4e4b8ef | 2026-08-30 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs: correct Kiro pooling, combo strategies, and undocumented config in every locale (#2980) |
| 9cdb0da2ee | 2026-07-31 | CODE | REJECT:test-only |  | lidge-jun_opencodex_16 | test: set USERNAME in win32 ACL opt-in test on CI |
| 9cf3a06889 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(desktop): clone the tray app handle only where the update dot uses it (#5767) |
| 9d06161482 | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): fold the A-phase audit blockers into the triage plan |
| 9d0f4932c9 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): record the catalog presentation and effort projection unit |
| 9d122ddb10 | 2026-09-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): close the provider-marks unit with what the plan got wrong (#3101) |
| 9d1fa87570 | 2026-09-23 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_16 | fix(claude): bundle lane C — routed windows with compact, picker descriptions, launchd levers, passthrough too |
| 9d49763406 | 2026-08-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(codex): let the fence pay for itself, so the probe cannot pay twice |
| 9d53661bd5 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): roadmap for the add-provider catalog unified search, note clamp and Local tab |
| 9dae4c6842 | 2026-07-28 | DOCS | REF systemctl-user-needs-runtime-dir #97 |  | coordinator | docs(devlog): roadmap lock for the bug-label resolution unit |
| 9db29712a4 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): open the cursor checkpoint capture unit for #4245 |
| 9dc286e36e | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(claude-cli): recognise paid usage and recheck stale plan limits (#8599) |
| 9dc39230af | 2026-09-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_16 | test(oauth): isolate key-login live reload from public DNS |
| 9de73f8d97 | 2026-11-12 | CODE | REJECT:test-only |  | lidge-jun_opencodex_16 | test(link): make the ssh runner test guard a hang guard, not a timing race (#8582) |
| 9e0e298ef9 | 2026-11-21 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_16 | ci: raise the Windows shard timeout to 40 minutes (#9033) |
| 9e0ed51c41 | 2026-10-15 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(providers): carry opt-in API key round-robin and per-key pacing (#6937) (#7135) |
| 9e40a8d5b0 | 2026-08-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_16 | test(acl): the directory half was uncovered too, and that is four production callers |
| 9e4654afb0 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | docs(devlog): record the wp2 stop-refusal work-phase |
| 9e714a6087 | 2026-11-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(opencode): write the loopback placeholder key for the keyless listener (#9071) |
| 9e777fbaa5 | 2026-08-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(usage): disclose the window a truncated read actually covers (#1532) |
| 9e7b3ea9bb | 2026-11-09 | CODE | REJECT:inferred without observed platform evidence | unix-socket-sun-path-byte-limit | coordinator | fix(link): serve ocx link status over a private local control socket (#8370) |
| 9e7cc304f1 | 2026-08-01 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_16 | test(storage): budget multi-satellite quarantine restore on Windows |
| 9e863b1816 | 2026-11-09 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_16 | feat(desktop): Windows installer page to disclose telemetry and opt out at install time (#8348) |
| 9e88602b05 | 2026-11-10 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(providers): complete manual pause and resume for API key pools (#7636) |
| 9e917da9fa | 2026-11-16 | CODE | REJECT:test-only |  | lidge-jun_opencodex_16 | test(cli): list the price-list refresh route in the headless parity sweep |
| 9eaff97974 | 2026-07-15 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_16 | fix(windows): launch .cmd shims and platform shells correctly — win-exec launcher + 4 call sites |
| 9ed1e08d55 | 2026-07-09 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_16 | Merge pull request #69 from Wibias/docs/cursor-unsafe-native-local-exec |
| 9edeeaf4c1 | 2026-08-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(lab): address fifth CodeRabbit round for CL-07 fabric producer |
| 9ef7df8d00 | 2026-08-11 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_16 | ci: isolate Bun test shards into fresh-process batches (#1469) |
| 9f1537df90 | 2026-11-18 | CODE | REJECT:test-only |  | lidge-jun_opencodex_16 | test: isolate updater and client fixtures from host installs (#8905) |
| 9f1ed15198 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(codex): read Artificial Analysis free model list before sunset (#8112) |
| 9f34ea78a0 | 2026-10-10 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_16 | test: isolate host settings and bound native Windows fixtures (#6864) |
| 9f50bddfe8 | 2026-09-28 | CODE | REJECT:windows-only | Fixes PowerShell SSH command parsing; POSIX PATH prelude predates this change. | lidge-jun_opencodex_16 | fix(link): invoke sh bare and surface non-UTF-8 ssh errors |
| 9f5194c96d | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(service): keep backup names out of cmd logging (carry #6455) |
| 9f777c13f1 | 2026-11-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(usage): cost credit-billed provider rows from providerCredits and a configured credit price (#8452) |
| 9fa762c568 | 2026-08-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_16 | devlog: fold the r1 plan audit back into the Windows unit |
| 9fe986d84a | 2026-09-05 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_16 | feat(codex): add window-aware 99% main-account hard lock (#3552) |
| 9fec48a1f8 | 2026-11-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_16 | fix(combo): fallback on provider moderation refusal (#8428) |
| a0191a1b6f | 2026-10-12 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(codex): save a model-inheriting LazyCodex role's effort without pinning a model (#6975) |
| a039fdbd3c | 2026-09-10 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_17 | fix(codex): report a deferred Windows CLI inspection instead of an absent candidate |
| a047ddb409 | 2026-09-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(devlog): plan release train 4 clients-proxy lane |
| a05462a7ff | 2026-11-11 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_17 | fix(dashboard): keep a comment out of the GUI endpoint parity sweep (#8544) |
| a055b67d73 | 2026-10-05 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(cli): correct help and CLI reference text and show declared flags in leaf help (#6609) |
| a0635eaa2e | 2026-08-20 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | fix(claude): gate the shell hook on an installed Claude Code CLI |
| a06a416024 | 2026-08-02 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(proxy): extend retryOn429 to all key-auth surfaces (audit round-3 xhigh) |
| a070c464cc | 2026-07-07 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(compat): cross-platform Claude Code token detect + gcloud ADC path resolution |
| a087d2a6f4 | 2026-08-15 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_17 | fix(gui): localize reasoning-effort labels in the custom-model dialog |
| a089ac7cf6 | 2026-11-13 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(link): recover waits while another link names the alias, and a forced revoke's tombstone no longer outlive |
| a093f1d176 | 2026-09-09 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(auth): retain explicit OpenAI credentials within their destination scope |
| a09506fd58 | 2026-11-21 | CODE | REJECT:inferred without observed platform evidence | bsd-readlink-newline-output-differs | coordinator | fix(link): verify recorded installations before probing (#8981) |
| a0c3f3a18e | 2026-10-04 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(anthropic): preserve native Messages through pooled dispatch |
| a0d4b4045a | 2026-11-06 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(models): list router-known IDs with effective metadata (#8215) |
| a0ea6d3664 | 2026-10-04 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test(clients): guard Kilo symlink regression on Windows (#6405) |
| a0f05af5c7 | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(integrations): fold the WP3 audit — a credential row must not say 'Not applied' |
| a0f57c31b8 | 2026-11-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_17 | feat(link): opt-in SSH log capture for Remote Link tunnels (#8551) |
| a0f8c0135b | 2026-08-19 | CODE | REJECT:refactor |  | lidge-jun_opencodex_17 | refactor(types): move type clusters to leaves; types.ts becomes a pure barrel |
| a141859f76 | 2026-08-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_17 | feat(sidecar): unified picker candidate set for both sidecars (#2188 L2) (#2204) |
| a1436049c5 | 2026-11-03 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | perf(devin): batch consumed stream chunk removal (#8049) |
| a1441404b1 | 2026-11-10 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(usage): keep the filter index's WAL sidecars so filtered queries stop churning the config directory (#8442 |
| a159cdde84 | 2026-11-12 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_17 | feat(messaging): add read-only existing-session resume preflight (#8273) |
| a16e380afe | 2026-11-25 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_17 | fix(link): serve ocx link status over the local control socket on Windows (#8998) (#9022) |
| a195ba6882 | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(devlog): close the dev hardening unit with a promotion-readiness statement |
| a1fdbdc253 | 2026-07-22 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_17 | feat: add Japanese (ja) localization across GUI, docs-site, and README (#244) |
| a209188fbd | 2026-08-01 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_17 | feat(stream): let macOS opt in to the eager single-reader relay |
| a223a2bbf8 | 2026-08-27 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_17 | fix(release): make the version-line guard bite on release commits and in CI |
| a270954cba | 2026-08-26 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(codex): defer unimplemented entitlement outage contract |
| a2ad310fa0 | 2026-11-25 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_17 | feat(gui): add fallback presets and a route preview to the Combo editor (#9091) |
| a2ae482535 | 2026-10-30 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(codex): validate CLI and desktop launcher execution boundaries (#7876) |
| a2c6a8f1d4 | 2026-09-18 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(docker): build compatibility manifest in image (#5030) |
| a2d35a609e | 2026-09-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_17 | feat(desktop): draw the app icon and menu bar mark from the brand artwork (#5355) |
| a300b57c81 | 2026-10-02 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(anthropic): classify 429s and admit by per-model weekly quota in the Claude account pool (#6443) |
| a33385fb5d | 2026-08-03 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test(integrations): pin the exclusion half of the Grok model contract |
| a358896122 | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(codex): WP11 round 6 — the lock has no production caller, and I claimed it did |
| a37fb4912a | 2026-08-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(plan): fold the third audit round into the stateless sanitisation phase |
| a3b4a998f9 | 2026-07-07 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_17 | fix(ci): make WSL path logic host-independent (posix ops) + generic test fixtures |
| a3bb255101 | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_17 | feat(go/storage): port the single-flight storage mutation coordinator |
| a3bbcdb03c | 2026-08-22 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_17 | feat(cli): add an opt-in Windows desktop-app restart for a stale model picker |
| a3c322042a | 2026-07-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(cli): document every per-model ocx models operation |
| a3dde46b42 | 2026-09-11 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(cli): say that a macOS restart is a no-op and that --management-url only confirms |
| a3f5335839 | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(devlog): record the remote gate, including the locale check it caught |
| a43627883f | 2026-11-16 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test(server): keep the live-cancel pool fixture's quota prime off the network (#8828) |
| a47a1676f8 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(plan): research API-side client-integration toggles (cc-switch reference) |
| a47a1b52a9 | 2026-10-10 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test(temp): quarantine a final Windows EPERM instead of failing the case (#6861) |
| a47aa3fecb | 2026-07-29 | DUP | DUP | 3fc1eff434 | patch-id | docs: harden and scope agent guidance (#583) |
| a48f933e38 | 2026-08-26 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(cursor): reject invented native-tool failure commentary |
| a499746395 | 2026-09-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(devlog): close the brand icon unit with its on-screen and CI record (#5364) |
| a4adba8c79 | 2026-07-28 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test(macos): cover shell-free launchctl injection |
| a4b1802bcf | 2026-12-07 | CODE | REJECT:reuse is a theoretical risk; observed test covers missed cleanup, not identifier reuse | process-group-id-reuse | coordinator | fix(agy-acp): run the exit fallback only after cut-short cleanup and retire dead groups |
| a4ba27e0a6 | 2026-07-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(cli): document ocx account family across locales and READMEs (#180) |
| a4bd1226d0 | 2026-07-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs: sync effortCap/subagentEffortCap rows to shipped v2 gate semantics (3 locales) |
| a4bdc03054 | 2026-09-23 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test: repair Windows-only and roster regressions surfaced by full-platform dev CI (#5592) |
| a4cc3e6197 | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(devlog): record the WP7 outcome |
| a4e4cda1de | 2026-10-28 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test: stop rebinding released loopback ports (#7847) |
| a4f532190a | 2026-08-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_17 | feat(providers): add Nous Portal (Nous Research) OAuth provider — device grant + free/paid live catalog (#1397 |
| a53163f0b1 | 2026-08-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test(storage): cover Linux worker join settle |
| a53775103e | 2026-09-05 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_17 | feat(gui): add confirmed 99% main-account protection controls (#3560) |
| a5899038aa | 2026-11-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test(link): hand the stop/sync fixtures the native CODEX_HOME spelling (#8265) |
| a594a7f216 | 2026-09-05 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(combos): classify failover failures by blast radius (bounded carry of #3348) (#3565) |
| a5bd908206 | 2026-09-28 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | Address Kilo configuration review findings |
| a5e6cdea7d | 2026-08-04 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_17 | feat(integrations): API keys leave the client grid for their own row |
| a5e8047b5e | 2026-09-22 | DUP | DUP | 5aa92e9548 | patch-id | fix(desktop): preserve packaged CLI and assemble universal sidecar (#5530) |
| a6008d1b85 | 2026-10-13 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(codex): safely unlink generated profiles (#7021) |
| a604d46b4e | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_17 | feat(go/storage): chain the restore stages into one entry point |
| a60574dd70 | 2026-11-25 | CODE | REJECT:refactor |  | lidge-jun_opencodex_17 | refactor(combos): move pool-account failure helpers into core-combo-failure (#9088) |
| a626a5b737 | 2026-07-22 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(oauth): generation-safe Anthropic refresh + structured token errors + local-cli ownership (#209) |
| a632c878fb | 2026-08-04 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(service): the auth preflight must not recommend a command that refuses |
| a635b09387 | 2026-07-02 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(lifecycle): loop 6 — stale-pid purge, orphan-proxy recovery, IPv6 URL/NO_PROXY parity |
| a63a47363f | 2026-09-15 | CODE | REJECT:refactor |  | lidge-jun_opencodex_17 | refactor(server): split server/index.ts behind a facade (#4675) |
| a63aa7612a | 2026-06-29 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(kiro): harden tool fallback payloads |
| a667071039 | 2026-08-26 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(codex): close drain routing follow-ups |
| a676f80b50 | 2026-07-19 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_17 | fix(windows): timeout-only ACL soft-fail with honest error codes and shared deadline |
| a68b4d9077 | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(substrate): move transition state into a real coordinator, and stop the suite from killing the proxy |
| a69b19afe2 | 2026-08-14 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(lab): close remaining POSIX path privacy gaps |
| a6bc60816c | 2026-10-04 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_17 | feat(gui): icon theme switch sharing a row with the zoom stepper (#6579) |
| a6d1065cfb | 2026-09-06 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_17 | Merge pull request #3686 from lidge-jun/codex/a-02-ws |
| a6d472e3f9 | 2026-07-31 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_17 | fix(gui): render dashboard log timestamps in the server's timezone (#725) |
| a6dae0ecb7 | 2026-09-23 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs: fix stale docs links, check them at build time, and bring the desktop guides and locales current (#5615) |
| a6de95a679 | 2026-08-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_17 | fix(windows): skip the file-symlink cases and survive one more teardown race |
| a6eb6e50c9 | 2026-08-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test(responses): close three more vacuous conformance assertions |
| a6ee24f5be | 2026-09-02 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_17 | fix(windows): writable fsync handles, hermetic ACL test lanes, teardown codemod (#3258) |
| a71353224b | 2026-11-14 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test: stop spawning POSIX binaries in two cases that run on Windows (#8713) |
| a72608f7cf | 2026-06-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs: devlog/210 — PR #8 autostart ensure fallback code review |
| a738a5ee73 | 2026-10-15 | CODE | COVERED-NOT-CITED keychain-locked-headless | cluster member, not cited | coordinator | fix(oauth): allow Muse Keychain approval and surface actionable login errors (#7145) |
| a73a4c9984 | 2026-09-01 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(codex): refresh a stored token before quarantining it on a WHAM 401 (#3019) (#3119) |
| a7402e8f41 | 2026-11-13 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(link): a link with an explicit route reads no ssh_config (#8657) |
| a76bf413a5 | 2026-07-30 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test(ci): follow the test job's raised timeout ceiling |
| a7776223f4 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs: audit explicit Reserve compatibility and review prerequisites |
| a79193fc05 | 2026-09-09 | CODE | REJECT:inferred without observed platform evidence | fifo-open-blocks-without-writer | coordinator | fix(codex): bound the startup policy-binding credential read |
| a79dde2301 | 2026-11-25 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_17 | perf(windows): opt in to batching private ACL restrictions (#8996) |
| a79ef3e4a5 | 2026-10-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(oauth): scope persistence failure guarantee to adapter recovery |
| a7a6908f12 | 2026-09-23 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(mimo): carry MiMo V2.6 across presets and metadata, fix MiMo Free cancellation and Command Code MiMo gaps  |
| a7a7affc54 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(plan): lock audited release gates and maintainer authority |
| a7a99d3f3f | 2026-07-13 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(xai): prompt-cache affinity — x-grok-conv-id from prompt_cache_key + grok reasoning_content replay |
| a7cb033742 | 2026-08-01 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_17 | Merge remote-tracking branch 'upstream/dev' into fix/macos-isolate-worker-segfault |
| a7d3be1afe | 2026-10-16 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | fix(ci): preserve import cycles through macOS path aliases (#7241) |
| a7fccc3c94 | 2026-07-27 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_17 | ci(release): make native asset publish resumable |
| a80f18b971 | 2026-08-03 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(codex): retain native-main process ownership |
| a818004472 | 2026-07-15 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(nvidia): harden NIM provider for kimi family + surface openai-chat upstream error detail (#126) |
| a83b3a1154 | 2026-10-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs: record scoped release stabilization and verification gates |
| a83df40631 | 2026-07-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_17 | feat(gui): add detail header actions (Phase 020) |
| a83ee51633 | 2026-08-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(devlog): record #2130 merged, so #2029 is superseded in fact |
| a84625102e | 2026-06-30 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(history): non-destructive native restore to prevent session rollback |
| a84e6e827c | 2026-09-14 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(codex): scope the history preflight to the relabel unit (#4531) |
| a8b26e1342 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(devlog): plan the gpt-5.4 retirement on the Codex login surface |
| a8c14fc1f2 | 2026-07-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(devlog): grok-build bridge roadmap (a5727c5 pull, smoke matrix, wp1/wp2 plan) |
| a8d1bb8d14 | 2026-10-15 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_17 | feat(gui): carry Combo visibility, workspace panes, Windows picker and Gentle Shell (#7195, #6767, #6691, #721 |
| a8d526f983 | 2026-09-24 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(providers): bundle L3 — MiMo, DeepSeek, Google, Command Code and xAI adapter fixes (#5739) |
| a8e0fe0cf0 | 2026-08-03 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test(memory): give the #848 provenance test headroom on slow CI runners |
| a8e1bffc2b | 2026-08-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(devlog): roadmap for the 260805 bug-fix stack |
| a8ea0777bb | 2026-12-03 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | Allow additional instructions for routed compaction summaries (#9205) |
| a8f689f2c7 | 2026-11-21 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_17 | fix(link): Remote Link Child auth, Child status page and Windows probe (#8972, #8999, #8985) (#9018) |
| a92beb6350 | 2026-08-13 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs: add full Turkish coverage for all guides, reference, benchmarks, and troubleshooting pages |
| a930c377c2 | 2026-07-29 | CODE | COVERED-NOT-CITED pid-reuse-stale-process-identity | cluster member, not cited | coordinator | fix(go/cli): a recycled pid must not lock the user out of starting |
| a938448d30 | 2026-08-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(devlog): fold roadmap audit r3 — pairing form mount chain + orphan .prev crash-window recovery |
| a93fc4ac87 | 2026-08-06 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(ready): address CodeRabbit round-2 findings |
| a95440a646 | 2026-08-02 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(integrations): bind ownership to the file it was recorded for |
| a98a6bfcae | 2026-11-03 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test(diagnostics): use executable catalog fixture on macOS (#8136) |
| a9926d01da | 2026-08-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_17 | docs(plan): record the RSS unit push and close the verification gate |
| a9a17b40bb | 2026-09-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_17 | test(service): retarget launchd-repair source oracles at split leaves [skip ci] |
| a9c5f16f0a | 2026-08-01 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(rss-harness): clamp pauses to monotonic deadlines and split warm-gate errors |
| a9d5a80c2d | 2026-10-02 | CODE | REJECT:inferred without observed platform evidence | systemd-environment-unit-parsing | coordinator | fix(codex): verify service manager identity before census delegation (carry #6379) (#6397) |
| a9dd24f086 | 2026-06-19 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_17 | feat(70): Windows/Linux use own OAuth storage, drop secret-tool detection |
| aa07bc3083 | 2026-08-20 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_17 | Merge pull request #2146 from lidge-jun/codex/absorb-account-entitlement-stacked |
| aa0bb805f7 | 2026-11-19 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(link): restore Child file integrations before shutdown (#8803) |
| aa10846a4c | 2026-10-05 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_17 | fix(claude): serve the Desktop picker over HTTP/2 so SSE streams cannot starve claude.ai (#6511) (#6610) |
| aa2406b965 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(codex): bundle lane D — Codex home and WSL runtime discovery, integration status, quota locks, discovery s |
| aa660dc0cb | 2026-08-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(update): fail-closed reclaim and port probes after review |
| aa788905b1 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): seed the L7 dispatch packet |
| aa95a485b7 | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(ollama-native): key response tool calls by native id before index (#6858) |
| aaa3c20f3f | 2026-11-07 | CODE | REJECT:inferred without observed platform evidence | launcher-signal-before-child-attachment | coordinator | Fix launcher signal race and chat-completions network flake (#8289) |
| aac50febd8 | 2026-08-27 | DOCS | REJECT:release-ci |  | lidge-jun_opencodex_18 | docs(devlog): record the v2.34.0 release train outcome |
| aacbf895e9 | 2026-08-01 | CODE | REJECT:insufficient-evidence (verifier: no recorded crash, test comments only) | bun-isolated-worker-teardown-crash | coordinator | test(storage): drop unused darwin settle sleeps in teardown isolate |
| aaccef7381 | 2026-08-30 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_18 | fix(service): decode CJK schtasks output and let the task listing finish (#2918) |
| ab13a77f35 | 2026-11-25 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_18 | feat(i18n): add Spanish dashboard and README (#8706) |
| ab20600d98 | 2026-09-06 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_18 | ci(macos): apply canonical serial test isolation policy |
| ab3bc195ca | 2026-09-14 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(codex-home): say which refusals still compensate after #4531 (#4552) |
| ab53742752 | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(server): serve the desktop bundle's dashboard from an ocx the app did not start (#6722) |
| ab5398b0fc | 2026-09-23 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_18 | ci: scope macOS, Rust and app-bundle jobs to the shipping boundary (#5567) |
| ab5807267e | 2026-09-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(adapters): bound GLM checkpoint envelope detection work (#6193) |
| ab5a20cc38 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(server): match browser extension CORS origins by scheme+authority |
| ab5b04a77c | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(codex): carry account pause controls onto dev2-go (#667) |
| ab63ded894 | 2026-08-27 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_18 | Merge pull request #2708 from lidge-jun/codex/base-variant-docs |
| ab6d0114c0 | 2026-07-27 | DOCS | REJECT:release-ci |  | lidge-jun_opencodex_18 | docs(go): replan retained release assets |
| ab8850e62c | 2026-09-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(providers): make the Muse quota mint spacing atomic, and stop overclaiming |
| ab9a39743a | 2026-08-05 | CODE | COVERED-NOT-CITED ext4-inode-reuse | cluster member, not cited | coordinator | docs(codex): the spec still described the implementation two fixes ago |
| ab9e517780 | 2026-11-28 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_18 | fix(link): show local-update guidance instead of Update for Windows npm Children (#9181) |
| abcda8e134 | 2026-09-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): record the 2026-08-31 non-priority-70 bug triage round (#3114) |
| abf430e837 | 2026-08-07 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_18 | Merge pull request #1142 from lidge-jun/codex/260806-stack09-darwin-eager |
| ac2e7dfb0e | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | Honor max omission before native ultra clamping (#8284) |
| ac38d0a434 | 2026-09-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(desktop): provider marks and severity-colored quota bars in the menu bar panel (#5922) |
| ac78d95716 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(codex): let a request-owned main bearer take part in pool ordering (#5024) |
| ac7a25d80b | 2026-08-05 | DOCS | REJECT:inferred without observed platform evidence | systemd-unit-reload | coordinator | docs(codex): systemd has its own stale-definition signal, and it is not optional |
| aca150b357 | 2026-08-08 | CODE | REJECT:test-only |  | lidge-jun_opencodex_18 | test(codex): accept SQLite contention as a pre-approval race, matching the product code |
| aca2752657 | 2026-08-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(command-code): pair tool results and synthesize missing-result errors |
| aca5ccfcc2 | 2026-10-14 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_18 | feat(catalog): infer custom-provider context windows from model metadata (#7024) |
| acca283535 | 2026-08-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(service): one service-manager probe, not two |
| accd69444c | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(server): wait for a complete Bun before restarting onto a replaced package tree (#6569) |
| acd43bf442 | 2026-09-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(responses): refuse a continuation whose task scope does not match (#5130) |
| acf40a2446 | 2026-12-04 | CODE | REJECT:test-only |  | lidge-jun_opencodex_18 | test(update): register identity reads and the dpkg-query lookup in the update lint; let a quota prime finish b |
| ad00a4d213 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs: reconcile cache CI failures with shared integration repair |
| ad375b4622 | 2026-09-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(claude): keep Desktop egress alive and retry picker CA untrust across restarts (#6103) |
| ad3eb91895 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(link): keep the orphan checks working when a stale pidfile cannot be removed, and check a gained link's pi |
| ad5110c699 | 2026-11-09 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(claude-code): note that the per-turn tk token is dropped from session identity (#8421) |
| ad57ced800 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): 2.8.0 bugfix loop — root-cause research (000) |
| ad5cb62137 | 2026-08-02 | CODE | REF launchctl-load-failure-zero-exit #80 |  | coordinator | fix(service): stop reporting success for a launchctl load that failed |
| ad6283191d | 2026-08-16 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): record the Wave 0/1/2 closeout outcome |
| ad634017e3 | 2026-12-07 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(claude-remote): add SSH reverse-tunnel 1P provisioning, API, and CLI |
| ad70ec2a84 | 2026-08-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): fix round-2 review findings in the Wave 3/4 plan |
| ad7cd9a410 | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(codex): expose bounded main quota refresh outcomes |
| ad8ab4f702 | 2026-08-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(command-code): stop claiming the effort ladders self-correct |
| ad968e6033 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): plan auth-detected auto mode for the Claude connection |
| adb380f70c | 2026-06-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(cli): ocx service — run as a background service (Cycle 6) |
| adf3072185 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(ci): isolate storage policy tests from Linux shards |
| ae057c4211 | 2026-09-10 | CODE | REJECT:inferred without observed platform evidence | launchd-gui-job-unload-does-not-evict | coordinator | fix(service): recover a stale launchd job with bootout before load |
| ae56a60ded | 2026-09-10 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_18 | Merge branch 'dev' into lane-b/4-1711 |
| ae7748e6ce | 2026-11-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(openai): opt-in same-model retries for pre-output ChatGPT capacity refusals (#8894) |
| ae95f2da51 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(test): isolate service state from the shared startup home (#7161) |
| aeb16e1cea | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(doctor): carry Bun provenance through execPath relaunches too |
| aeb74231da | 2026-08-01 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_18 | ci: route the windows leg to a self-hosted runner on trusted events only |
| aec37c1e7a | 2026-11-07 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_18 | feat(gui): design system v2 — redesigned dashboard, navigation and desktop app (#8105) |
| aed3bb8f42 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(responses): bundle lane E — combo resend safety, WebSocket replacement, goal helpers, Devin retry delays ( |
| aeebf11e5a | 2026-10-08 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat: add Claude Haiku 5.5 pricing, catalog rows and request contract (#6744) |
| af11c58797 | 2026-11-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(connections): read-only client connection view and Claude first-party preview (#9108) |
| af190effa9 | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): record the 2.50.0 promotion through main |
| af2ed77d8e | 2026-08-12 | CODE | REJECT:test-only |  | lidge-jun_opencodex_18 | test(ci): allow hosted macOS time for blob capacity bound |
| af314b0a71 | 2026-09-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): close out the bug-labelled drawdown campaign (#3311) |
| af33336590 | 2026-09-06 | DUP | DUP | 7ff811ced5 | patch-id | test(responses): keep replay credentials stable across clock boundaries |
| af344a28ea | 2026-09-06 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_18 | Merge pull request #3727 from lidge-jun/codex/fix-macos-harness-lifecycle |
| af358141e5 | 2026-10-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(cli): succeed ensure for validated connected clients (#6427) |
| af38c95668 | 2026-09-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(desktop): switch the active account from the menu bar panel (#5931) |
| af38edf324 | 2026-07-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | Create sync-locale-keys.mjs |
| af3f8f8427 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | Serialize uninstall manifest updates under one cross-process lock (#8121) |
| af7c114a99 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog,structure): record the PR6 review round and name hub-state ownership |
| af962ad13a | 2026-08-09 | CODE | REJECT:test-only |  | lidge-jun_opencodex_18 | test(claude): keep idle pings scoped to semantic streams |
| afaf0a169f | 2026-08-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): record where the admin merge stopped |
| afb011f1cf | 2026-07-10 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_18 | fix(win): skip non-executable shim backups in codex probe candidates |
| afb11755db | 2026-08-31 | CODE | REJECT:test-only |  | lidge-jun_opencodex_18 | test(responses): stop the shutdown-cleanup reserve from expiring under load (#3055) |
| afc1cc59c7 | 2026-08-31 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(kiro): let a blocking question be the final answer (#3031) |
| afc6697ea9 | 2026-08-09 | CODE | REJECT:inferred without observed platform evidence | macos-dirfd-symlink-open-enoent | coordinator | fix(lab): lstat symlink squatters before artifact create |
| afd24bc45d | 2026-08-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(google): repair tool-result adjacency (#2207) |
| afdd5a5686 | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(codex): the non-gating snapshot does not typecheck as a design |
| afe22b204f | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): hardening inventory and remediation roadmap for dev |
| afe987cff2 | 2026-09-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(audio): expose standalone transcription API (#4391) |
| affd8403a2 | 2026-11-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(codex): honest affinity labels and opt-in request-owned conversation affinity (#8080) (#8096) |
| b007d339b9 | 2026-09-22 | DUP | DUP | 7906a73fc1 | patch-id | fix(release): carry lipo argument fix to main (#5537) |
| b04ce9f8de | 2026-08-10 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_18 | fix(gui): harden CL-06 CodeRabbit outside-diff findings |
| b05f0171c2 | 2026-08-01 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_18 | fix(gui): stop revisit flashes and layout shift across dashboard tabs |
| b08e14e914 | 2026-09-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(site): describe the refresh-all-quotas control in zh-cn and ru (#3472) |
| b0900e556e | 2026-09-07 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_18 | chore(release): promote 2.45.0 to main (#3813) |
| b09ef15c6f | 2026-09-12 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(devin-cli): import the CLI credential and make it an account provider (#4335) |
| b09f88c46e | 2026-12-04 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(chatgpt): spendCredits lifts the credit-variant limit gates in the app-server shim (carry #9053) (#9320) |
| b0b884b2c9 | 2026-10-03 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_18 | fix(desktop): quote Windows login executable paths (carry #6479) |
| b0ca829066 | 2026-09-23 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(providers): grok-4.7 parity with grok-4.6 across xAI, Devin, OpenCode Go, Command Code and Cursor (#5599) |
| b0cecd9a21 | 2026-08-03 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(integrations): close the feature — localized refusals, honest docs, invariants |
| b0d275dc79 | 2026-09-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(codex): require live credential evidence for pool quota policy (#6326) |
| b0dee82ff9 | 2026-07-31 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_18 | fix(service): drop wait keyed on schtasks /end failure |
| b109fcf17d | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): record the orphan sweep against the real Grok config |
| b11446c0b2 | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(go): surface OAuth account health |
| b124c4b353 | 2026-10-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs: plan independent Lane C stabilization carries |
| b12658e4a3 | 2026-08-25 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | devlog: OAuth login UX roadmap unit (260825) |
| b13161e978 | 2026-09-28 | CODE | REJECT:test-only |  | lidge-jun_opencodex_18 | test(proxy): assert split transport bypass precedence |
| b14b741dc2 | 2026-09-01 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_18 | fix(service): Windows cold-start budget and code-page-mangled scheduler paths (rebase of #3104) (#3134) |
| b16bc0978b | 2026-10-29 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_18 | ci(windows): refresh weights and spread suite over eleven shards (#7923) |
| b16feac1c8 | 2026-06-22 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat: add search/vision sidecar model settings to dashboard |
| b1755d41fa | 2026-08-12 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_18 | chore(gui): migrate linting from ESLint to Oxlint |
| b197bc95f7 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(codex): bundle luvs01 client, catalog, prompt and account-pool fixes (L6) (#5609) |
| b1b60e880c | 2026-09-23 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_18 | ci: limit service and issue-quality push runs to release lines (#5568) |
| b1be256471 | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(history): repair resumed relay contracts and hosted regression fixtures |
| b1f299dfb3 | 2026-08-03 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_18 | fix(config): complete wt4 cherry-pick resolution — keep ephemeral ACL release with symlink targets |
| b1f39cd76f | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix: verify configured credentials by content, route the tray to the connected hub, and make the headerless pr |
| b1f5f2168c | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(integrations): report the state we read, not the state we intended |
| b20af6668c | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_18 | test(layout): move adapters, responses, lab, gui into tests/<domain>/ (#3497) (#3513) |
| b20ea69ebc | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(link): Remote Link recovery texts never send the operator to disconnect a Child another link owns (#8685) |
| b2142586ad | 2026-09-09 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_18 | fix(codex): attribute Spark 5h header windows to the model limit, not the account short slot |
| b233a8efee | 2026-11-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_18 | fix: R5 platform and test-hygiene lane (zh-CN/ko-KR checked stop, Windows git config, test network guard) (#88 |
| b25e449cb3 | 2026-09-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): audit the native control stack as one integration contract (#4882) |
| b27400a8d2 | 2026-08-07 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_18 | fix(gui): address Codex review feedback for Turkish locale, formatters, and placeholder parity |
| b27bab041f | 2026-09-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): close out the remote hub merge train (#3159) |
| b284bcfeee | 2026-07-23 | CODE | REJECT:refactor |  | lidge-jun_opencodex_18 | refactor(server): split management-api.ts (1940) into 7 domain route modules + facade |
| b28f23d780 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(update): recognize standalone installs in CLI update checks (#7063) |
| b29a029d8c | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(kiro): fail over on monthly quota and suspension refusals (#5991) |
| b2bd6ce530 | 2026-07-20 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(service): backend-preserving update paths + README SoT correction (#165, #166) |
| b2d1761f3a | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(status): name a standing startup refusal in ocx status and ocx doctor (#9334) |
| b2d27e35a2 | 2026-10-03 | CODE | REJECT:inferred without observed platform evidence | fifo-open-blocks-without-writer | coordinator | fix(clients): read role mirrors through nonblocking descriptors (carry #6460) |
| b2db36f70e | 2026-07-27 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_18 | fix(release): gate dry-run, Go CI, and embedded GUI |
| b2dc3c3c58 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_18 | docs(devlog): 260726 grok build production roadmap — blocker inventory + upstream source evidence + 5 implemen |
| b2f6cede16 | 2026-08-19 | DOCS | REJECT:inferred without observed platform evidence | systemd-bus-failure-does-not-prove-unit-absent | coordinator | docs(devlog): record the 2114 disposition and why it is a comment not a PR |
| b2fdc46b4f | 2026-12-03 | CODE | REJECT:test-only |  | lidge-jun_opencodex_18 | test(storage): finish server teardown before switching fixture homes (#9294) |
| b304e8dfed | 2026-07-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_18 | feat(gui): provider workspace rail slice with kind classification (pr139 rebuild WP080a) |
| b3210158aa | 2026-11-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(link): keep implicit Home Desktop and Grok intent to startup scope |
| b33d82dc34 | 2026-08-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_18 | fix(scripts): run ocx-run commands in requested workdir (#2474) |
| b33fc56656 | 2026-10-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_18 | feat(cli): add `ocx codex` launcher mirroring `ocx claude` (#7346) |
| b35c7544dc | 2026-11-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_19 | fix(test): keep test git off the developer's repository when GIT_DIR is inherited (#8652) |
| b378a43d81 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(codex): retain the native-main login only through a rewrite (#7345) (#8766) |
| b3cd913176 | 2026-10-15 | CODE | REJECT:refactor |  | lidge-jun_opencodex_19 | refactor: break config-facade import cycles (189 -> 59 static cyclic modules) (#6454) |
| b3d445d8ec | 2026-09-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | chore(repo): remove agent scratch files and guard against them (#6140) |
| b3dec89bf3 | 2026-09-08 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(devlog): close the B-track continuation/quota stack unit (#3943) |
| b3dfdc23bd | 2026-08-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(startup): keep the repair choice across the health cache and the remaining advice |
| b4303bb9eb | 2026-09-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(devlog): record the wp6/wp5/wp4 entitlement stack outcome (#3079) |
| b43554b7c7 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | [agent] feat: dashboard Stop button + /api/stop endpoint + clean-exit docs |
| b43f931465 | 2026-10-15 | CODE | COVERED-NOT-CITED pid-reuse-stale-process-identity | cluster member, not cited | coordinator | fix(service): bind Linux health sentinel recovery to pidfd (#7133) |
| b46db27b55 | 2026-10-29 | CODE | REJECT:test-only |  | lidge-jun_opencodex_19 | test: separate recovery PID evidence and budget cold Windows fetches (#7915) |
| b476c6851e | 2026-06-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(cli): plan gpt pro hardening follow-up |
| b47c72bc97 | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(go): ignore any supplied key shape, and stop lowercasing access sections |
| b483a54c46 | 2026-09-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(auth): scope caller credentials to the selected route |
| b496370217 | 2026-07-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(devlog): windows service implementation roadmap (040-070) after sol audit round 1 |
| b4a3a8055a | 2026-09-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(codex): repair an orphaned exempt default instead of advertising an unselectable one |
| b4b7220217 | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(go/cli): validate config candidates against the defaults, not a zero value |
| b4d30f5588 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(update): recognise a Debian package install and name its update command (#9336) |
| b4e535ee73 | 2026-09-06 | DUP | DUP | 89666aeebe | patch-id | fix(clients): reload selection after initial model discovery |
| b5074291f8 | 2026-08-06 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(codex): selection order for the account pool |
| b50cc8050f | 2026-10-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(management): passive GET /api/quota-pool (ocx.quota-pool/1 producer) (#7476) |
| b540300df2 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | Show passive API-key rate-limit headroom (#8297) |
| b5419bc44f | 2026-12-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(codex): choose a verified Daybreak model in provider settings |
| b54a21cde3 | 2026-10-13 | CODE | REJECT:inferred without observed platform evidence | service-restart-loses-supervision | coordinator | fix(update): recover through launchd/systemd before an unsupervised fallback (#7043) (#7074) |
| b550d24e10 | 2026-09-11 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_19 | Merge pull request #4247 from lidge-jun/codex/260911-r2-docs-locales |
| b551d297a0 | 2026-08-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(command-code): address review findings on OAuth, images, and metadata |
| b5563d438d | 2026-08-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | devlog: record the community bug sweep (#2636) |
| b55b69b59e | 2026-11-12 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_19 | feat(gui): Child versions, actions and automation policy on the Remote Link page (#8581) |
| b57c062663 | 2026-07-31 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_19 | fix(ci): skip bun --isolate on Windows runners |
| b591cac294 | 2026-08-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(responses): scope repeated orphan outputs per batch |
| b5a0875027 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(cli): refuse management commands on a client-role listener (#4959) |
| b60a6283cc | 2026-09-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(codex): close pool eligibility inside the caller-owned preview read fence (#4883) |
| b62d378e76 | 2026-07-24 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_19 | ci: add Go CI workflow — build + test + race + cross-compile + e2e on 3 platforms |
| b6337374d8 | 2026-07-10 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs: refresh guides and localized site |
| b669369aa2 | 2026-08-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(lab): address public evidence review findings |
| b692a8a333 | 2026-10-30 | CODE | REJECT:test-only |  | lidge-jun_opencodex_19 | test(history): corrupt the index the health query plan actually reads (#7995) |
| b697756cdb | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(update): avoid PATH lookup for systemd-run (#6037) |
| b6a2d284a0 | 2026-07-31 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_19 | feat(gui): add sidebar star and update orbs |
| b6b219c871 | 2026-08-20 | CODE | REF systemctl-user-needs-runtime-dir #97 |  | coordinator | fix(probe): read the unit off disk when the session bus cannot answer |
| b6bc2fec36 | 2026-08-02 | CODE | REJECT:test-only |  | lidge-jun_opencodex_19 | test(storage): red regression for #858 — pinned archived threads must be excluded |
| b6c7c0afee | 2026-08-23 | CODE | REJECT:refactor |  | lidge-jun_opencodex_19 | refactor(config): extract proxy process-state ownership (#2387) |
| b6cd260dff | 2026-07-13 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_19 | feat(config): two-setting sidecar GUI + Claude override + management API |
| b6d325079f | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(responses): relay Darwin rewrites eagerly |
| b6ed7ebcaf | 2026-07-31 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_19 | plan(structure): map the SOT refresh with a measured drift inventory |
| b6fd05c670 | 2026-12-04 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_19 | fix(windows): complete standard-user scheduler installs without VBScript (#9275) |
| b70aec68ee | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(routing): add deniedModels as a hard model denylist |
| b70f504e96 | 2026-11-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(server): carry hub quota-window projection from #7959 (#8909) |
| b711ddf4aa | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(service): use path-aware trusted executable containment |
| b715985ab1 | 2026-08-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(codex): base-prompt variants, with a default that cannot be edited |
| b7301579a7 | 2026-09-22 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_19 | Merge pull request #5524 from lidge-jun/codex/main-linux-package-diagnostics |
| b768f7cece | 2026-07-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_19 | feat(gui): add 2-column overview layout + notes (Phase 030) |
| b7b6a58b27 | 2026-08-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_19 | feat(gui): render the whole prompt-layer taxonomy, with a read-only dialog |
| b7e01c16ee | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | security(desktop): bump updater to 2.14.1 and align Rust 1.90 (#8039) |
| b7f6272a55 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(go): promote codex providers server update to S3 |
| b82c5a9d9f | 2026-10-03 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(cli): resolve nested help without running commands |
| b8340dbd4a | 2026-11-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(codex): promote retained GPT-6.2 fallbacks written from an older Sol template (carry of #8891) (#9010) |
| b83abd6630 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs: plan verified A stack closeout and strict merge gates |
| b843c66835 | 2026-11-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | pr-assets: desktop autostart checklist browser |
| b8678353ac | 2026-07-24 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(devlog): refresh dev2-go rebase evidence |
| b894e93b44 | 2026-08-16 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_19 | perf(gui): hidden tab holds zero timers and fires zero requests |
| b897324060 | 2026-09-13 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(codex): distinguish missing captured candidates from unusable paths |
| b89bbfb083 | 2026-10-09 | CODE | REJECT:inferred without observed platform evidence | macos-app-translocation-unstable-cli-path | coordinator | feat(desktop): own the ocx terminal command on PATH (#6816) |
| b8ad97abfc | 2026-08-27 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_19 | ci: fetch tags on the Windows suite leg too |
| b8f6db2a49 | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(devlog): record the six-lane regression audit result for 2.50.0 |
| b913faeb03 | 2026-08-01 | CODE | REJECT:insufficient-evidence (verifier: no recorded crash, test comments only) | bun-isolated-worker-teardown-crash | coordinator | fix(storage): settle Worker join on darwin under isolate |
| b9211c4520 | 2026-08-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_19 | feat(gui): custom prompt layers, editable and reorderable, with a linter |
| b93b34ba64 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(link): preserve Codex cleanup ownership and defer local writers |
| b954c93a27 | 2026-08-20 | DUP | DUP | 077668384a | patch-id | fix(ci): key the Bun crash retry on the signature that is actually stable |
| b95dc5d429 | 2026-08-30 | CODE | REJECT:test-only |  | lidge-jun_opencodex_19 | fix(test): scope test lock to user runtime (#2962) |
| b96ef7671e | 2026-07-29 | CODE | REJECT:inferred without observed platform evidence | linux-proc-statm-resident-pages | coordinator | fix(go/server): report resident memory, not reserved address space |
| b97a392e5a | 2026-09-26 | CODE | REF systemd-service-stop-kills-detached-child #81 |  | coordinator | fix(update): launch the Linux dashboard update worker outside the service cgroup |
| b98405af54 | 2026-07-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | harden(cursor): fail-closed native-local-exec default (revert permissive codex-sandbox default) |
| b993e662c7 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(link): read-only Home management, Home Codex settings and one CLI refusal on Remote Link Children (#6959) |
| b9c3b77b23 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(windows): archive verified six-shard stabilization evidence |
| b9d430bb5b | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | Migrate static policy consumers onto the resolved policy (#5174) |
| ba0bd0a2a0 | 2026-07-31 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(scripts): build the macOS RSS retention measurement harness |
| ba38dd62a6 | 2026-07-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(plan): map the remaining go-runtime parity work against the oracle and cli-proxy-api |
| ba5215021c | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(subagent): move per-role model fallback into opencodex config (#1190) |
| ba68e9037b | 2026-08-04 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(service): document the repair subcommand and fix the stale launchd hint |
| ba77eb8e9b | 2026-07-31 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_19 | fix(kiro): resolve the Windows kiro-cli executable without PATH |
| ba86c2a133 | 2026-09-28 | CODE | REJECT:inferred without observed platform evidence | bun-no-proxy-precedence | coordinator | fix(proxy): keep bare localhost out of macOS lowercase bypass |
| baa66c293a | 2026-11-12 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(i18n): add Spanish website and documentation (#7559) |
| baa7eae173 | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(substrate): the writers we chose to keep were never excluded |
| baf3d023ed | 2026-08-15 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(devlog): plan the bug-PR merge loop disposition |
| bafb2e31a7 | 2026-08-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(plan): write the DeepSeek Responses wire roadmap to diff level |
| bb003b7aff | 2026-09-24 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(readme): put npm first and fold desktop downloads into small chips (#5718) |
| bb12bb64de | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(pricing): fetch model prices from models.dev and OpenRouter, label every price's source |
| bb36029ef9 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(codex): treat a missing Codex home as nothing to restore (#6820) |
| bb3ce176d8 | 2026-07-25 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_19 | fix(gui): address CodeRabbit ApiKeys i18n and UX nits |
| bb3f3c2d0d | 2026-09-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_19 | fix: post-merge title bar layout fixes and the tests/cli batch hang (#5936) |
| bb45902efc | 2026-08-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(service): treat missing systemctl as absent, not unknown (#1612) |
| bb5aa976ea | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(go/management): let the dashboard restore a quarantined session |
| bbd4e3350a | 2026-10-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(codex): renew opted-in main credits before expiry (#6692) (#6669) |
| bbe1fc19da | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(anthropic-pool): answer spent quota as a usage limit and lift Retry-After quota cooldowns on fresh reads ( |
| bbe473fdcc | 2026-12-04 | CODE | COVERED kill-zero-eperm-not-dead | cluster member, not cited | coordinator | fix: release lock and pidfile owners only on positive evidence the holder is gone (#9329) |
| bbe8355d11 | 2026-08-16 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(storage): protect Codex diagnostic logs - Part 2 (#1729) |
| bbf2aadeca | 2026-08-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(codex): keep the identity-change retry from upgrading a background refresh |
| bbfdd65fda | 2026-08-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(codex): show the commit-attribution layer, and stop rows claiming always-on |
| bc11e730d6 | 2026-07-12 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(claude): auto-context — conditional [1m] marking + AUTO_COMPACT_WINDOW 350k default |
| bc1e7e113e | 2026-09-06 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_19 | Merge branch 'codex/a-07-macos-verification' into codex/a-04-affinity |
| bc5599921e | 2026-06-25 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | [agent] docs: devlog 320 bundled-bun npm install plan + research |
| bc628a95bb | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(devlog): carry the sweep plan onto the hosted-tool branch |
| bc635c8051 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | Fix clipped Models rows and dashboard control layout (#8272) |
| bc774699b1 | 2026-07-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(platform): loop 2 — catalog .cmd probe, OAuth dual-bind, hostname-aware stop, ~ expansion, Git-Bash shim |
| bc79e57db8 | 2026-07-14 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(provider): add MiMo Free -- keyless Xiaomi MiMo public tier |
| bc8dfdbd9a | 2026-08-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(devlog): correct the overclaims an independent audit found |
| bc8ea072df | 2026-09-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_19 | feat(cursor): read the Private Inference effort table from the installed bundle (#3273) |
| bcaf029e5b | 2026-07-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_19 | test(gui): close regression gaps in the react-doctor page fixes (#468) |
| bcaf51b093 | 2026-09-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(devlog): record the green-PR merge train and its closeout (#2877) |
| bcdbfc6ba7 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(claude): mark native Claude tiers 1M without an anthropic provider (#5826) |
| bd1065a85c | 2026-08-04 | DOCS | REJECT:test isolation issue without observed OS failure | launchd-label-shared-across-test-homes | coordinator | docs(substrate): round 4 — a Critical that would have torn down the real proxy |
| bd1864905f | 2026-09-11 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(structure): restructure the maintainer SOT and gate it mechanically (#4276) |
| bd212695c8 | 2026-08-30 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(devlog): record the sidecar control-band fix and its rendered evidence |
| bd3049edbe | 2026-09-23 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(structure): split oversize docs and describe every source area (#5596) |
| bd39d3b5c8 | 2026-09-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_19 | test(server): expect 400 for an account-gated model with no grant |
| bd5c2ea906 | 2026-10-24 | CODE | REJECT:test-only |  | lidge-jun_opencodex_19 | test: keep cold first-exec and PowerShell start out of two timed cases (#7598) |
| bd712ac0f4 | 2026-11-15 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(providers): split the API-key preset catalog into its own guide page (#8768) |
| bdb03fb492 | 2026-10-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(responses): reclaim least recently used idle WebSocket at capacity (#7095) |
| bdc455a8f2 | 2026-08-16 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(devlog): plan Wave 0/1/2 closeout with diff-level decade docs |
| bdcfa23576 | 2026-10-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs(service): translate the busy-lease guidance on every locale page (#6626) |
| bdfc33d63a | 2026-08-17 | CODE | REJECT:test-only |  | lidge-jun_opencodex_19 | test(responses): pin forward-mode fail-closed behavior for dangling calls |
| be0b620fea | 2026-06-21 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_19 | ci: add GUI build, dev branch trigger, crash restart hard failure |
| be112e4fae | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs: close axis1 bug-fix delivery record [skip ci] |
| be11a65f71 | 2026-08-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_19 | fix(storage): atomically commit cleanup run metadata |
| be203dd4a4 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_19 | docs: plan history containment and continuation review phases |
| be24986e5f | 2026-09-07 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_19 | Merge axis five provider JSONL output (#3821) |
| be3597ff2d | 2026-08-13 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_19 | Merge pull request #1575 from lidge-jun/agent/fix-1563-macos-timeout |
| be429e3ae4 | 2026-11-13 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_19 | ci: install Rust for the Linux test shards and test-changed (#8630) |
| be4397b04b | 2026-06-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(70): add Linux systemd user unit service support |
| be4843381a | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(vertex): verified state follows the selected credential, and the probe forces a fresh exchange (#8836) |
| be5f550589 | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(go/codex): port the stale app-server handling behind --restart-codex |
| be61d14c6b | 2026-09-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_20 | fix(gui): pick the CJK monospace face by document language |
| be6b6b9556 | 2026-10-29 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | test: stub the owner-ACL verifier in mocked config-root fixtures and canonicalize the history probe path (#791 |
| be8110ea1e | 2026-08-01 | CODE | REJECT:insufficient-evidence (verifier: no recorded crash, test comments only) | bun-isolated-worker-teardown-crash | coordinator | fix(storage): settle Worker OS join on darwin under isolate |
| bea573abee | 2026-09-03 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(meta): read Muse subscription usage from the response stream (#3358) |
| beb5f18b7b | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(go/storage): port the restore move phase with continuation-owned locks |
| bedbfb4808 | 2026-09-11 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(structure): close the review findings on the SSOT gate |
| bee1cc75e7 | 2026-08-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(startup): recommend repair for an installed service, not re-registration |
| bee2ea4357 | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(responses): route direct mcp tool calls through code-mode exec (#5925) |
| bee5c226a3 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(service): warn on a foreground start when the managed service is not serving (#9198) |
| bef04efbcf | 2026-09-05 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(cli): add effort command with honest live-state errors (carry of #3528) (#3612) |
| bef2869c73 | 2026-08-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(native-profile): bound rollback verification on macOS (#1563) |
| bef8c40d34 | 2026-07-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(devlog): windows service console-window investigation + issues #165/#166 |
| bef8e9c961 | 2026-08-01 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(ci): bind macOS isolate skip assertions to full step blocks |
| befcac3e10 | 2026-08-29 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_20 | fix(release): move dev's version line past the published preview |
| bf07b72f73 | 2026-09-16 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(lanes): correct the Kiro reasoning-text claim and the Desktop alias range |
| bf09e1afb0 | 2026-10-10 | CODE | REF flock-inherited-description-survives-close #85 |  | coordinator | fix(desktop): explicitly unlock the CLI record lock before closing (#6917) |
| bf3dfd1b00 | 2026-09-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(transport): admit SOCKS scheme variables on both sides of the proxy decision (#5269) |
| bf4eb12096 | 2026-10-22 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(server): expect the platform's exit signal for a replacement that ignores SIGTERM (#7502) |
| bf57900f55 | 2026-10-12 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_20 | Merge #7011: recognize Desktop supervision on Windows and discover the Codex app CLI on macOS |
| bf5b35c84d | 2026-08-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(devlog): record the release-safety audit of the main..dev range |
| bf73afee50 | 2026-08-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_20 | feat(gui): hide the Codex Spark quota by default behind a Codex Auth switch (#2649) |
| bf7585a440 | 2026-09-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(update): support native pnpm self-updates |
| bf8bc443b8 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test: budget every sub-floor internal wait that gates on a child or server (Windows stack 5/5) (#3558) |
| bf9ecf3d79 | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(catalog): keep Codex's auto-review model so reviews stop falling back to the task model (#6727) |
| bfacc3bcf7 | 2026-07-30 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(kiro): clear the platform store between seeds, not just the macOS one |
| bfbdbcfd11 | 2026-07-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(plan): re-measure the external parity audit against the merged tree |
| bfcc66ceb3 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(update): never persist error message text, and delete the unwired provenance code (round 11) |
| bfdb2bc43a | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(auth): refuse Anthropic redirects, keep chat caller restrictions, gate explicit SSH routes (#8868) |
| bfdb5ea257 | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(models): bind provider controls to canonical inventory identity |
| bff544e7ae | 2026-08-16 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(devlog): GUI loading/performance campaign plan unit 260816 |
| c0014da53f | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(codex): validate macOS app trust at execution boundaries (#7758) |
| c03e992620 | 2026-07-18 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(devlog): retire completed plans to _fin, drop renamed account-mode test, update zh-CN README |
| c03eafd46b | 2026-10-15 | CODE | REJECT:refactor |  | lidge-jun_opencodex_20 | refactor(proxy): share opaque transport with desktop relay (#7120) |
| c054d48cb9 | 2026-08-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(devlog): roadmap for the split merge, bug queue, and dogfooding gate |
| c055608bed | 2026-08-20 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(composed): stop a timed-out case from killing the next one |
| c06ad2526f | 2026-10-17 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(combos): let a combo set its catalog row description (#7229) (#7284) |
| c0ae9fd826 | 2026-08-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_20 | feat(gui): Codex Auth becomes Codex Set, with a working Prompt panel |
| c0e23c14c8 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | Normalize Chat Completions client error bodies (#8108) |
| c0f59e4542 | 2026-11-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(videos): OpenAI Videos wire for images.videoProvider and public /v1/videos (#9128) |
| c0fedf266e | 2026-11-09 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(telemetry): default-on anonymous telemetry core with a human-only consent boundary (#8300) |
| c1499c1ba8 | 2026-07-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | ux(claude): GUI hardening round — audit 080 folded |
| c182c69044 | 2026-08-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs: translate all remaining guide and reference pages into full Turkish |
| c1905d4b33 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(xai): bundle lane B — reasoning-model stop/penalty drops, policy 403 as content_filter, tool-result echo f |
| c19061f389 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(devlog): plan the Muse Code device-authorization login |
| c1be34da45 | 2026-08-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(native-profile): bound hosted macOS busy-probe case (#1563) |
| c1d63e1477 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(update): validate field VALUES, not just field names (round 15) |
| c1ecbe1b54 | 2026-07-23 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_20 | feat(windows): add restart-safe tray controls |
| c21976e542 | 2026-08-02 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(plan): one parse sentinel, one meaning for a failed stat |
| c220eec4b8 | 2026-10-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | ci(test): refresh shard durations from a full dispatch and give Windows its own table (#6982) (#6994) |
| c2233b697e | 2026-09-23 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(codex): list GPT-6 Sol and Luna, gate GPT-6 Astra Minor (#5580) |
| c22aba6ca9 | 2026-10-05 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_20 | feat(gui): one-page Claude Code settings and Desktop model roles (#6596) |
| c248690040 | 2026-08-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(routing): address CodeRabbit contract nits on cost-cap outcomes |
| c252de94e9 | 2026-08-02 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_20 | ci: verify release audit and OS keyring |
| c253ce0641 | 2026-08-20 | DUP | DUP | 5a77d63b3c | patch-id | docs(devlog): log wp8 and wp9, including the one real stack layer |
| c25ff04f6c | 2026-08-03 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(integrations): a Grok toggle that reports the state it read, never the state it intended |
| c294e58119 | 2026-10-03 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_20 | feat(desktop): remember zoom with sidebar controls (carry #6335) |
| c29ee783ed | 2026-06-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | harden opencodex release and runtime paths |
| c2b64dbc3e | 2026-08-30 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(devlog): record the release-readiness train and its outcome (#2974) |
| c2b72fa22c | 2026-08-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | devlog: record the eleven reviewer verdict blocks verbatim (wp0) (#2445) |
| c3106e3eed | 2026-09-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(codex): stop retrying a doomed pool credential refresh, and say it was local (#4546) (#4639) |
| c320932c19 | 2026-11-18 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(models): add GPT-6.2 Sol and Astra and upgrade subagent defaults (#8893) |
| c323ad2564 | 2026-09-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_20 | feat(gui): give Menu bar & widget its own Usage view (#5923) |
| c327fdb53d | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(plan): make the journal one state machine and finish the WP1 contract |
| c3330e50b0 | 2026-07-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(claude): elide the REAL skill-bundle carrier — sibling text block, not the tool_result |
| c3424e9ae1 | 2026-07-31 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(service): pin the platform default, not just the explicit flag |
| c344c6ca10 | 2026-10-19 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(temp): compare the default containment result through the native resolver (#7361) |
| c3517ceeb3 | 2026-07-22 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(config): replace stale pre-migration backup instead of crashing (#258) |
| c35392169c | 2026-10-10 | CODE | NEW ubuntu-interactive-bash-rc-stdout #80 |  | coordinator | test(desktop): read only marked lines from the real-shell PATH probe (#6851) |
| c36793a933 | 2026-11-17 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(providers): add Kimi (Responses) as its own row under the Kimi login (#8798) |
| c378435022 | 2026-08-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(cursor): reuse conversation checkpoints for incremental continuation (#2054 rebased) (#2277) |
| c37f4f5f43 | 2026-09-22 | DUP | DUP | 269d4700e9 | patch-id | ci(release): retain Linux bundler diagnostics on first attempt (#5522) |
| c38677004f | 2026-09-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(codex): cover quota activation regressions [skip ci] |
| c3882214f4 | 2026-08-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_20 | fix(windows): restore the core/Lab boundary guard and two platform-bound fixtures |
| c38c766568 | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(providers): provider cache affinity for multi-key routes (#7738) |
| c39bf122ab | 2026-07-06 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat: background history-migration guardian for the Design B upgrade path |
| c3a4cdf5d4 | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(kimi): omit explicit empty assistant history on native Responses (carry #6931) (#6947) |
| c3bbaaa342 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(codex): serialize config writers under one canonical lock and bind recovery to it (carry #6774) (#6811) |
| c3da277bc7 | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(codex): ask upstream for the entitlement roster under a real client version (#2891) |
| c3ef630239 | 2026-08-27 | DOCS | REJECT:inferred without observed platform evidence | empty-path-breaks-posix-shell-external-utilities | coordinator | docs(devlog): intake matrix and lane roadmap for the 260827 bug-PR merge round |
| c41aed9a4a | 2026-07-31 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_20 | fix(gui): render the intercepted models the runtime reports |
| c426a90fcd | 2026-07-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | fix(test): make the auth-detect fixtures platform-neutral |
| c43a86b3a7 | 2026-11-03 | CODE | REJECT:inferred without observed platform evidence | systemd-unit-specifier-escaping | coordinator | fix(service): pin resolved homes in service definitions (#8111) |
| c43eebf8d6 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs: plan the release regression train |
| c43f29ce21 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(config): preserve user edits and harden restore diagnostics (#5506) |
| c44c6de873 | 2026-09-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(usage): use approved synthetic email domains [skip ci] |
| c44e187ee9 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(google): preserve upstream error precedence for location denials (carry of #3547) (#3608) |
| c472ad0f32 | 2026-08-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(chat): keep the structured-output opt-out exact on the native chat wire (#2042) |
| c48a6eee38 | 2026-07-28 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(usage): give the rolling-file bound test room on Windows (#614) |
| c48d45a299 | 2026-07-25 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_20 | fix(ci): harden triage related matching and translation state safety |
| c4a521985a | 2026-10-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(anthropic): fail over on proven pre-output account 403 refusals (#6347) |
| c4baa30e09 | 2026-10-09 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(codex): give the native toggle fixture its own service-manager evidence (#6834) |
| c4c87c8c3e | 2026-08-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(codex): serve the prompt-layer state over /api/codex-prompt |
| c4c98c0e7c | 2026-07-30 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_20 | fix(gui): gate Codex pool writes until hydrated and ignore stale strategy polls |
| c4fb80ba72 | 2026-08-06 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_20 | fix(probe): address Codex review findings on the Windows chain walk |
| c4fdc5e264 | 2026-08-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_20 | feat(grok): inject per-model reasoning effort into Grok Build config (#1756) |
| c5062becb4 | 2026-08-02 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test: isolate Codex refresh tests from ACL subprocesses |
| c52884787e | 2026-08-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(openai-chat): gate orphan placeholder on preserve list, keep opt-outs durable |
| c55840b5bc | 2026-08-15 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_20 | chore: clean orphaned GitHub Actions workflows (#1738) |
| c55db9d9ff | 2026-07-25 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_20 | fix(service): resolve elevated Windows binaries via GetSystemDirectoryW |
| c566bb5a33 | 2026-10-05 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_20 | fix(gui): guide native login switching and manual retry (#6581) |
| c5671b670c | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(codex): project gpt-6-astra from its own shipped row, not Sol |
| c573bd9de3 | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(storage): harden #558 satellite backup writes and zst restore (#571) |
| c58e74ed66 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(codex): bind CLI update plans to installation content and pre-dotenv transport (#7546) |
| c59a0578b6 | 2026-09-28 | CODE | REJECT:inferred without observed platform evidence | bun-no-proxy-precedence | coordinator | fix(proxy): preserve configured macOS auto bypass in lowercase env |
| c5c6644d73 | 2026-08-18 | CODE | REJECT:refactor |  | lidge-jun_opencodex_20 | refactor(windows): share the atomic-replace retry instead of one writer owning it |
| c5f9ba3a55 | 2026-11-15 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test(ci): make platform fixtures deterministic and pin lint runtime (#8429) |
| c5fc88828c | 2026-08-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(deepseek): stop sending server-state parameters to a stateless upstream |
| c5fc969385 | 2026-08-20 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_20 | Merge pull request #2167 from ntdatt812/fix/main-reauth-quarantine-background-refresh |
| c609894708 | 2026-09-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(devlog): plan train 3 B3 |
| c618c77b1e | 2026-10-31 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | test: select injected stat targets by canonical path (#8029) |
| c61e957900 | 2026-11-07 | CODE | REJECT:product-specific UI layout | macos-appkit-traffic-light-metrics-change | coordinator | fix(desktop,gui): align macOS traffic lights on Sequoia and keep chips rounded in WKWebView (#8285) |
| c637be2cc7 | 2026-11-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_20 | fix(tests): pair Windows job store route fixture (#8225) |
| c63e9ea676 | 2026-09-15 | CODE | REJECT:refactor |  | lidge-jun_opencodex_20 | refactor(codex): split inject and catalog sync behind facades |
| c655484d9c | 2026-10-28 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_20 | feat(codex): apply Windows CLI updates with owned transactions (#7648) (#7648) |
| c66709f31c | 2026-09-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(cursor): surface the data-policy action required and name the real catalog in native-exec denials (#4578) |
| c6679bd465 | 2026-06-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(devlog): review open PRs and issues (#17,#41-45) |
| c67e596a77 | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix: stop masking a failed pool read and a dead pool credential |
| c68682d0c2 | 2026-09-15 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(kiro): spell the full claude-opus-5 effort field in translated pages |
| c691c4cc3f | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix(usage): price native Ultrafast requests at the published Ultrafast rate (#9178) |
| c6af7f90cd | 2026-07-12 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_20 | chore: strengthen CI and release safeguards |
| c6c8d8b7e5 | 2026-08-05 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs(devlog): archive eleven closed units, and say why thirty-one stay |
| c6d8678f73 | 2026-09-06 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_20 | Merge pull request #3683 from lidge-jun/codex/a-01-sse |
| c74f101384 | 2026-07-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_20 | docs: prefer user-owned Node and widen Bun troubleshooting discoverability |
| c76d2032ff | 2026-09-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_20 | fix: allow Kilo disable through off-target candidate conflicts |
| c771aaa54a | 2026-07-23 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_21 | fix(gui): honest Auto-connect state on non-Darwin hosts (#287) |
| c777c8e76c | 2026-07-31 | DOCS | NEW bun-async-pull-cancel-segfault #86 |  | coordinator | docs(plan): fold the five audit blockers back into the RSS unit |
| c7943311b2 | 2026-07-20 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_21 | fix(gui): scope OAuth login generation per provider + abort orphan Codex flows |
| c7aa61ddce | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(config): validate provider send paths before management writes (#4523) |
| c7e93e2ac8 | 2026-10-23 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(workbuddy): add subscription support (#7604) |
| c7f3f6f316 | 2026-09-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(router): summarize compaction on the default provider when no canonical openai route exists (#3201) |
| c7fe9e8081 | 2026-07-30 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | fix(kiro): discover the Windows kiro-cli token DB on login import (#710) |
| c813ecc5c3 | 2026-11-09 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_21 | fix(gui): explain a refused Remember instead of reporting the admin token unverifiable (#8374) |
| c81d43053b | 2026-09-20 | CODE | REJECT:refactor |  | lidge-jun_opencodex_21 | refactor(codex,tests): split two files back under their size caps (#5201) |
| c840e6d135 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(antigravity): rotate an auth-failed 403 only under Google's PERMISSION_DENIED enum (#8835) |
| c8534f631e | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(grok): close orphan lifecycle review gaps |
| c85c482490 | 2026-09-04 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | fix(windows): decode the principal lookup with the console code page (#3438) |
| c8badd0409 | 2026-06-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat: expand ocx status diagnostics |
| c8c8dc3387 | 2026-09-01 | CODE | REJECT:inferred without observed platform evidence | musl-glibc-soname-dlopen-fails | coordinator | test(auth): close the startup-prime window that rotates the credential mid-fixture (#3139) |
| c8cd868ada | 2026-07-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | chore: untrack .codexclaw (gitignored local state; fixes privacy:scan home-path flags) |
| c8f5966f91 | 2026-07-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(cursor): transport hardening — settled terminal guard, session errors, destroy fallback, discovery retry + |
| c91c8c5b27 | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test(oauth): pin the rotator set of every 429 recovery loop (#3512) |
| c9438dfb6d | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(responses): read deferred V1 collaboration tools from the Codex <tools> fragment |
| c943955f0c | 2026-07-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(plan): record why the suite moved to macmini-cf |
| c9541a1bb1 | 2026-07-23 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_21 | fix(gui): replace raw multi_agent_v2 key with Sub-agent label in toast |
| c96145bf68 | 2026-10-23 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | fix(windows): read the effective SID in-process so service install does not wait on a cold PowerShell (#7548) |
| c9894bb407 | 2026-08-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(devlog): dedupe the ledger and record the rebased-head CI evidence |
| c99f8de631 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(link): refuse route edits during an unfinished removal; scope identity-file texts; close #8694 remedy gaps |
| c9b73a4932 | 2026-09-13 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_21 | merge: carry the refreshed #4357 usage-totals base into the client usage tip |
| c9bed7c5a6 | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(codex): add account namespace foundation |
| c9c1d9940e | 2026-09-22 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_21 | Merge pull request #5523 from lidge-jun/codex/preview-linux-package-diagnostics |
| c9cac17b56 | 2026-06-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(storage): promote issue #42 to 500_ epic with phased plan |
| c9d97d754e | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(export): refuse a relative OpenClaw selector instead of pretending to fix it |
| c9e4cf0d7b | 2026-09-04 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(logs): add composable log filter engine (#3508) |
| c9f3611d9f | 2026-08-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test(ci): pin the macOS lane's 20s per-test ceiling in the workflow contract |
| c9fd114cfa | 2026-09-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_21 | feat(gui): add Dashboard Fast row toggle and refresh integrations (#4987) |
| c9fe14ae68 | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(ocx-child): carry Codex's Responses WebSocket over the Remote Link when the Home advertises it (closed ga |
| ca381ea764 | 2026-09-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(responses): recover expired forward continuation and fence late WebSocket quota (#3937) |
| ca3bd5fdbb | 2026-08-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(responses): harden opt-in empty completion retry |
| ca7923a59b | 2026-08-19 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | test(windows): make the #1852 oracles portable and timing-free |
| ca7b1049f6 | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(codex): warn about stale Codex app-servers after a catalog write (#576) |
| ca8cb9a7ef | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(go/cli): stop at a null log row the way the oracle does |
| ca9618af61 | 2026-08-07 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | fix(probe): address bot review findings on the Windows service probe |
| ca96ead01a | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(claude): fill the unset Fable tier with claude-fable-5-2 (#8818) |
| cac1192506 | 2026-07-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | tooling(pr130-stack): hooks-dir via git rev-parse, backup-then-install policy, prepush single source + privacy |
| cb350719d4 | 2026-09-08 | DOCS | REJECT:inferred without observed platform evidence | systemd-environmentfile-requires-assignments | coordinator | docs(cli): correct service-token launcher guidance |
| cb483626c8 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(codex): await recovery ACL checks in async parent admission (#7931) |
| cb5c88562c | 2026-11-14 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | test(link): run the POSIX identity-file assertion off Windows only |
| cb78b9c9d2 | 2026-07-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test(go): audit parity coverage and CI behavior |
| cbdaf5068e | 2026-09-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(reasoning): derive routed effort ladders from models.dev and replay a refused rung [skip ci] |
| cc139c06bd | 2026-11-28 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | fix(windows): recognize Traditional Chinese Task Scheduler states (#9160) |
| cc5c06c734 | 2026-08-03 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_21 | ci(hygiene): fold the CodeRabbit review round |
| cc6f500ccc | 2026-08-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(codex): the POSIX chmod was swallowed, and nothing proved a claim still hardened |
| cc8e5a301d | 2026-08-15 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test(gui): update client inventory assertions and zh-TW allowlist for mcode (#1749) |
| cc97b6cd9a | 2026-08-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test(probe): wire the trusted System32 resolver seam for Linux CI |
| cca6d5f8df | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(combo): advance on the undeclared-tool guard refusal without cooling the target (#9188) |
| ccc317c682 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs: archive verified D integration outcomes |
| ccd0588214 | 2026-08-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(service): preserve rollback snapshots before retrying startup tier migration |
| cce005f2f3 | 2026-08-05 | DOCS | COVERED-NOT-CITED launchctl-domain-probe-errors | cluster member, not cited | coordinator | docs(codex): four rounds on one question - what does silence mean |
| cce29958ae | 2026-08-15 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_21 | fix(gui): localize the V2 mode-switch failure messages |
| cced60734f | 2026-08-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(integrations): close the sixth audit, including one real precedence defect |
| ccfaf7da4a | 2026-07-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(devlog): close runtime-state-consolidation as verified no-op |
| cd032e7e7f | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(go/cli): give the ordered decoder JavaScript's JSON semantics |
| cd36476eb8 | 2026-11-16 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(responses): opt-in estimated usage when a native provider omits it (#7427) (#8793) |
| cd58bd17d7 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(devlog): record the hub token UX unit (PR4) |
| cd71a1da10 | 2026-08-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_21 | fix(gui): drop the duplicate navigation keys now defined a layer below |
| cd73c151f3 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(openai-chat): scope reasoning placeholder to models that require it |
| cd8f9b8ab8 | 2026-08-20 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_21 | Merge pull request #2139 from lidge-jun/fix/windows-mode-assertions |
| cd91bee077 | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(go/storage): port the read-only archived-cleanup preview |
| cd98a69e6e | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(codex): inject experimental_realtime_ws_base_url so desktop voice sideband joins go through the proxy (#33 |
| cda04fe356 | 2026-08-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(lab): make revocation ordering locale independent |
| cda8ff4e4e | 2026-09-30 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test: keep the suite runnable from Codex-managed worktrees and beside a live proxy (#6307) |
| cdb0dbd164 | 2026-11-16 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | fix(release): the release notes state whether this release's Windows files were signed (#8780) |
| cdf52e05d8 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(devlog): record the #4200 delivery and the loopback-bind finding |
| cdff5be18f | 2026-08-01 | CODE | REJECT:insufficient-evidence (verifier: no recorded crash, test comments only) | bun-isolated-worker-teardown-crash | coordinator | fix(ci): harden storage worker isolate teardown against Bun segfaults |
| ce0e7672c8 | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(cursor): preserve structured final-output contracts (carry #6417) |
| ce2494221b | 2026-08-02 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test(claude): red regression for #859 — apply must delegate to the live daemon |
| ce4d2b4453 | 2026-08-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(devlog): plan the #572 provider-preset stack landing |
| ce4e526368 | 2026-07-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(lifecycle): loop 4 — review findings: update transaction hardening, IPv6 probe URLs, ~ parity |
| ce7e7c6a13 | 2026-09-28 | CODE | REJECT:refactor |  | lidge-jun_opencodex_21 | refactor(test-layout): move regex seeds beside the explicit table |
| ce7ffb4005 | 2026-09-12 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(accounts): classify Antigravity quota probe failures safely |
| ce863a65e1 | 2026-07-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | devlog: add 260723 issue triage unit — 11 overnight issues, 3 buckets, 6 Sol investigation lanes |
| ce883a5e19 | 2026-08-30 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_21 | fix(gui): give both sidecar cards one shared control band |
| ce97299e15 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(desktop): tray Start at Login shows only what Startup safety verifies (#6996) |
| ce98ccce1d | 2026-09-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(devlog): record the delivery audit for the providers home/quota unit (#3475) |
| cef096db46 | 2026-09-11 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test(service): cover the probe-driven repair, PATH reuse and both domains |
| cf1589fde5 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | chore(providers): remove opencode-free and migrate saved configs (#7351) |
| cf3d4b562a | 2026-08-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(routing): address full reviewer set on the profiles editor |
| cf851137ef | 2026-09-16 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(architecture): name the modules that own the code after the facade splits (#4711) |
| cf91d4c600 | 2026-08-16 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_21 | Merge pull request #1806 from ntdatt812/fix/posix-service-sqlite-home |
| cfa1f5692b | 2026-08-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test(acl): the tests covered the twin, not the path production takes |
| cfa56e34df | 2026-09-30 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(models): GPT-6.1 Sol across providers as the Sol default, and TokenLab per-model wires (#6263) |
| cfbb3cdec5 | 2026-08-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(responses): stand the guard down when the request carries no catalog |
| cfc6e473a2 | 2026-06-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix: record codex sidecar auth outcomes |
| cfde167436 | 2026-10-02 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | fix(service): scope Windows scheduler probes to the root task and re-probe deleted registrations (#6401) |
| cfdf5c3795 | 2026-09-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | perf(windows): stop hardening every secret temp twice (#4836) |
| cfeb364c7a | 2026-06-25 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | fix: use os.tmpdir() instead of hardcoded /tmp in auth context tests |
| cffd67a631 | 2026-08-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(responses): synthesize placeholder results for orphaned stateless tool calls |
| d0029c5047 | 2026-09-06 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_21 | Merge branch 'codex/a-07-macos-verification' into codex/a-04-affinity |
| d00ec9f46e | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(codex): enforce stored-account credit policy through dispatch (#6606) |
| d015bc7f13 | 2026-09-11 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test(server,cli): pin the companion listener, the drift set, and the hub-gate sentences |
| d01d36d1b5 | 2026-10-06 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | ci(windows): run the Windows shards on Windows-sensitive PRs and nightly; size cold-start test budgets (#6670) |
| d03755ee96 | 2026-08-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(server): settle upstream bodies on the failure paths too (#1539) |
| d04f4f4465 | 2026-08-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(test): add test:changed and make it the local check during implementation (#2429) |
| d05ec6636e | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(claude): apply Desktop config inside the serving process (#859) |
| d060f53abe | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(codex,cli,gui): surface the device login so a headless hub can add an account (#3385) |
| d071c47450 | 2026-08-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(devlog): correct the Wave 5B merge record |
| d096620abc | 2026-11-13 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | test(link): the ocx-child cache fill tests account for a Windows Home, which never fills (#8687) |
| d0a0992128 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | Recheck Daybreak scope and credential grants at physical sends |
| d0f197dea8 | 2026-11-14 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | test(service): fake the Windows manager stop in the parent-stop fixture too (#8716) |
| d12f4e1729 | 2026-07-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | chore(devlog): archive 260718_provider_workspace + workspace_design_parity → _fin |
| d12fb7d6e7 | 2026-07-31 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test(gui): cover the runtime-reported shadow-call model set |
| d1408b92fc | 2026-08-01 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(responses): hard-cap continuation state with durable spill |
| d156059e61 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(antigravity): stop sibling discovery after revocation (#8024) |
| d17a9f2239 | 2026-10-10 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(catalog): refresh already-connected clients after a background catalog change (#6836) |
| d19a2c9504 | 2026-08-20 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | fix(log-guard): make the Windows path widening link-aware |
| d1c398871f | 2026-08-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(devlog): fold A-gate audit corrections into the merge-round plan |
| d1db92cbf2 | 2026-08-20 | DUP | DUP | a83ee51633 | patch-id | docs(devlog): record #2130 merged, so #2029 is superseded in fact |
| d1f36eda24 | 2026-11-13 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | feat(service): wire the checked Windows stop into every stop path (#7771 slice 2) (#8573) |
| d206d3c15a | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(devlog): close the packet and triage holes the third audit round found |
| d20bda822a | 2026-07-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(plan): inventory every oracle behavior the Go runtime has not caught up to |
| d210c46dab | 2026-09-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(codex): classify refresh failures on the structured code and stop per-entry store reads (#4814) |
| d225b2d24d | 2026-08-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(devlog): remote hub decade docs 030-080 — diff-level roadmap for all six phases |
| d2493a147d | 2026-08-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(providers): allow a baseUrl override for Anthropic and Antigravity |
| d25f023605 | 2026-07-18 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_21 | fix(ci): widen web-search heartbeat test timing margin for windows runners |
| d25f972e78 | 2026-09-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_21 | docs(devlog): record merge train round 2 wave 2 plan and outcome (#6031) |
| d26e726d30 | 2026-09-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test(state): isolate shutdown fallback from host clock delays |
| d2779262d5 | 2026-09-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | pool: name the account when a refresh fails or its models vanish |
| d2808c0619 | 2026-09-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_21 | fix(responses): fence helper spellings from every manufactured bare alias (#4819) |
| d28213d27b | 2026-08-20 | CODE | REJECT:test-only |  | lidge-jun_opencodex_21 | test(i18n): allow the intercepted-helper badge to stay English |
| d2c71eb66e | 2026-10-18 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_21 | feat(combos): opt-in advisory quota signals for JEV decisions (P1) (#6814) |
| d2db429516 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(proxy): address formal-review findings across core, config, GUI, and docs |
| d2e20dca64 | 2026-12-04 | CODE | COVERED kill-zero-eperm-not-dead | cluster member, not cited | coordinator | fix: keep holders whose probe fails for an unknown reason; name credential ticket writers by identity (#9337) |
| d332136989 | 2026-10-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(codex): retain caller ownership across preview selection |
| d3481ee577 | 2026-08-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(devlog): plan the ocx agentic control surface roadmap |
| d34f9cc00f | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(devin): forward the selected model's input ceiling (#4877) |
| d374bb8931 | 2026-08-22 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | devlog: backlog disposition program roadmap (work-phase 0, docs-only) |
| d380b1b0e3 | 2026-07-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(plan): record the round outcome, including what was wrong |
| d385a56e87 | 2026-09-19 | CODE | REJECT:test-only |  | lidge-jun_opencodex_22 | test(ci): move fixture and host-probe cost out of the #4997 measured windows (#5082) |
| d3a84c2bc8 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(service): carry log rotation identities, Windows lock folder and remote-list RFC (#7186, #7203, #6157) (#7 |
| d3abf43450 | 2026-07-31 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(providers): give Volcengine Ark non-empty assistant text on tool turns (#796) |
| d3b3b6d525 | 2026-09-12 | CODE | COVERED setsid-escapes-process-group-cleanup | cluster member, not cited | coordinator | feat(remote): integrate opt-in workspace dashboard and admission |
| d3c3def840 | 2026-08-02 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_22 | feat(gui): show each client's own bytes instead of re-serializing as JSON |
| d3d637912a | 2026-09-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs: archive contract implementation and record release handoff (#5242) |
| d3dafd39e2 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(codex): renew pool credit evidence, recheck predicted-reset hard locks, and scope Direct fallback to the l |
| d3eaa41256 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(plan): define sequential release follow-up integration |
| d4023aedda | 2026-08-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(xai): separate the OAuth gateway row in the remaining locales |
| d4480b7a4b | 2026-09-30 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_22 | ci: run the Linux package E2E on pull requests only for packaging inputs (#6264) |
| d459659ad3 | 2026-08-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(responses): normalize SSE terminal tails and policy failures (rebase of #2488) (#2581) |
| d4680905fd | 2026-07-15 | CODE | REJECT:test-only |  | lidge-jun_opencodex_22 | test: update TicketBadge i18n expectation and soft-skip Windows symlink EPERM |
| d47e618d02 | 2026-08-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_22 | fix(gui): route the features link, and declare the endpoint's CLI parity |
| d49df2f7b9 | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(grok): claim coupon redemptions before dispatch and reconcile uncertain outcomes (#6870) |
| d4a0382cea | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(claude): support the Desktop picker on Linux through the user NSS database (#8775) |
| d4c5ab94df | 2026-08-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(service): propagate native uninstall failures |
| d4dfa24e3d | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(cli): let the OAuth code reach the proxy without passing through argv |
| d4ecea1a52 | 2026-10-22 | CODE | REJECT:test-only |  | lidge-jun_opencodex_22 | test(launcher): place PATH-Bun fixtures under a trusted ancestry (#7466) |
| d517e4d768 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(devlog): integration plan for landing codex/bugfix-280 (070) |
| d55b221507 | 2026-07-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat: add russian (ru) localization for gui, docs-site, and readme (#207) |
| d5742f2492 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(codex): load native GPT models from providers.openai.models (#5645) |
| d582481485 | 2026-08-12 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_22 | fix(ci): isolate GUI gates and restore full typecheck |
| d591c4f74a | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | Add Codex autostart shim (#4) |
| d59d0c19cf | 2026-08-01 | CODE | NEW bun-native-http-sink-eager-buffering #86 |  | coordinator | fix(stream): make the darwin eager selector honest about tee and the probe honest about parking |
| d5a38458be | 2026-08-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_22 | test(codex): compose native toggle entry-point acceptance |
| d5b12b16ac | 2026-08-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | chore(devlog): drop accidentally added German-language investigation notes |
| d5b88632a1 | 2026-08-02 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_22 | fix(windows): close the three residual ACL lifecycle edges |
| d5b933834e | 2026-07-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(claude): stop a project dotenv from overriding claude.ai subscription auth |
| d5c1abe99e | 2026-08-31 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(cli): add candidate-only Codex CLI provenance check (#2818) |
| d5d6f9bc54 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(cli): name the reviewed recovery for Aside profiles that read off (stale) (#6825) |
| d5ea14a2d5 | 2026-08-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(router): backfill the xAI web-search capability into routed provider config |
| d5f80c9eec | 2026-11-14 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_22 | test: isolate Windows parent stop teardown fixture |
| d600278e20 | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(go): prepare partial packages for production wiring |
| d61cca122d | 2026-11-20 | CODE | REJECT:inferred without observed platform evidence | process-group-leader-exit-cleanup-unconfirmed | coordinator | feat(step-cli): run StepCode as a Step Plan transport (#7267) |
| d628e4b690 | 2026-08-05 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_22 | fix(acl): reading the path after icacls answers the wrong question |
| d64b10d199 | 2026-09-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(service): provision the hub's data-plane token instead of demanding it |
| d667367528 | 2026-08-12 | CODE | REJECT:test-only |  | lidge-jun_opencodex_22 | test(fixtures): stop in-process servers reading the host's installed service |
| d6ab332a35 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(link): warn once when a stopped one-route child's exit stays unseen, and describe the tunnel drain accurat |
| d6b457462c | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(devlog): open the 260905 open-work closeout roadmap unit (#3538) |
| d6b8f8b5de | 2026-08-22 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | devlog: round-3 live-probe evidence and lock (docs-only) |
| d6c079134e | 2026-09-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(devlog): script the 2.71.0 verification gates |
| d6cf8764ff | 2026-09-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(integrations): carry Raycast client from #3733 |
| d6d3878c49 | 2026-08-08 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_22 | fix(ci): require aggregate check evidence |
| d6d50dbbd3 | 2026-08-09 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_22 | feat(gui): show only usable vision describers, in the delegation card shape |
| d6e7045359 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | build(hooks): rebuild the packaged GUI after a merge brings gui/ changes |
| d6eb4b9526 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(models): price account-bound native rows as their underlying model |
| d705d48323 | 2026-08-07 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_22 | fix(gui): move uptime labels to shared i18n locale catalog |
| d72458f6c9 | 2026-09-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(account-pool): follow-ups from the quota pacing, model route and low-quota reviews (#6199) |
| d72fdc1115 | 2026-08-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | docs(ci): why macOS stays unsharded |
| d736876b07 | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(lifecycle): keep the Grok fence and the service in agreement on teardown |
| d73e9abe2b | 2026-10-15 | CODE | REJECT:inferred without observed platform evidence | fork-inherits-writable-executable-descriptor | coordinator | fix(desktop): serialize shim publication with production process creation (ETXTBSY) (#7106) |
| d766c89a4a | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs: plan contributor-preserving A runtime stack |
| d7859bdb13 | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(substrate): round 2 — I declared ownership without transferring it |
| d7ab63a4d9 | 2026-09-21 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_22 | feat(desktop): dual Linux updater targets and the installed-artifact release gate (#5391) |
| d7c7b493bf | 2026-09-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | Make the Codex desktop-app restart cross-platform and fold it into --restart-codex (#4510) |
| d7caaa9bf5 | 2026-08-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(devlog): record the 2107 implementation and its red-drive |
| d7cd5e487d | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(devlog): close out the auth-auto unit with the round-5 review disposition |
| d7e8015f62 | 2026-11-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | Refresh provider model catalogs against vendor sources (Gemini, Copilot, GLM-5.4, qwen4-max, DeepSeek, OpenRou |
| d7f1a8e1fa | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(codex): another process can retarget the home symlink, so adjacency was never the mechanism |
| d7f73523ca | 2026-10-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(cli): expose integration preview recovery and maintenance workflows |
| d80dfcd2a4 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(google): preserve matched and orphan Vertex Argon tool images (#7280) |
| d82b3049d5 | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(kiro): per-account quota display and quota-aware account pool (#2875) |
| d86ec3e030 | 2026-08-31 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_22 | feat(gui): put the client's logo on every Integrations surface (#3083) |
| d882caed5e | 2026-08-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(cursor): require a replayed call to precede the result it names (#2936) |
| d886a6d101 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(advisor): add external client MCP integration, stability fixes, and 12-locale UI copy (carry #8884) (#918 |
| d895c705f7 | 2026-08-09 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_22 | fix(gui): route locale labels through i18n catalogs |
| d89f374b55 | 2026-10-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_22 | test(link): classify passive-read opens by write capability |
| d8a991642a | 2026-08-15 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_22 | fix(gui): finish the restart-copy rename and drop a duplicated interface |
| d8b18b1ecb | 2026-09-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix: share envelope admission budgets and release transient request copies [skip ci] |
| d8c5fea1a4 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | refactor(management): preserve current config route base for takeover |
| d8d0b2ffe7 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(claude): narrow the no-context fallback to the destination slot |
| d8fc764711 | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(go/storage): port the restore-pending journal and stop previewing in-flight restores |
| d95e6b615f | 2026-08-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(models): document and test --value as an on-only CLI option |
| d96b31136c | 2026-09-04 | CODE | REJECT:test-only |  | lidge-jun_opencodex_22 | test(codex): pin the shipped Astra projection and record the unit |
| d9849942a5 | 2026-09-12 | CODE | REF sigterm-ignored-needs-kill-escalation #97 |  | coordinator | feat(devin-cli): local Devin CLI provider over ACP stdio (#4288) |
| d9a444d378 | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(devlog): fold the independent audit into the provider-catalog roadmap |
| d9ae8e595e | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(anthropic): keep pool session affinity across restarts and transient detours (#7828) |
| d9ba7810f9 | 2026-08-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(devlog): overnight triage round 2 — six PR verdicts, #1065 RCA, two audited fix plans |
| d9ba82e9c1 | 2026-06-29 | CODE | REJECT:test-only |  | lidge-jun_opencodex_22 | test(codex-plugins): cover stale/healthy/non-Windows + CRLF and inline comments |
| d9c34d0dd6 | 2026-08-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | refactor(codex-auth): dedupe feature-flag toggle fallback and guard GUI poll |
| d9d84b3921 | 2026-08-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | devlog(260826_cursor_responses_gap): repetition breaker + final stack table |
| d9e0c05788 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(responses): promote additional_tools to top-level tools for xAI and strict gateways (#7983) |
| da098a43d4 | 2026-08-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(anthropic): allocate tool call ids per request instead of per id |
| da15d8663e | 2026-08-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(codex): preserve main claims and model detours |
| da163b1ce8 | 2026-07-27 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_22 | fix(gui): reset permanent mode on dismiss and localize presets |
| da212d3a6c | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(anthropic): opt-in Claude OAuth account pool (#294) (#578) |
| da65838626 | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(go/cli): keep the oracle's JSON key order and alias help text |
| da65f9c549 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(devlog): record the client hub-state unit (PR6) |
| da662a30ee | 2026-09-23 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_22 | fix(ci): make the privacy gate the exact complement of gates on pull requests (#5662) |
| da708910df | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(vision): enforce reasoning in canonical sidecar route |
| da721e33a3 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | docs: record runtime-verified client results on the support page (#7927) |
| da72b783e5 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(desktop): admit proof-verified Codex package builds for compatibility (#8114) |
| da76b27338 | 2026-11-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(integrations): seed Command Code's auth store so the desktop app can open (#8340) |
| da963ef341 | 2026-08-14 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(devlog): plan the usage lifecycle and memory-defense roadmap |
| dab39d012b | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(go/management): mint every API key, never one the caller chose |
| dad107c4ef | 2026-09-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(responses): support canonical non-streaming delivery (#6200) |
| dad534889e | 2026-08-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_22 | fix(windows): stop three v2-gate cases reporting the machine instead of the code |
| dadda32511 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | refactor(providers): remove documented-rate-limits display |
| daee875fed | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(models): preserve manual OpenAI visibility and dashboard identity |
| daf323de26 | 2026-10-13 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_22 | ci: run only the fast ubuntu subset on PRs; cross-platform matrix on push to dev/main (#7052) |
| db2cf95e0e | 2026-10-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | feat(codex): opt-in OS desktop notification for low-quota protection (#7286) |
| db37bc2fbd | 2026-08-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(cursor): detect echoed tool-result envelope and retry once with corrective action |
| db3a8991ed | 2026-09-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(service,cli): re-check the admin-token collision on the reused token file |
| db6b9f2ed3 | 2026-09-15 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(devlog): plan godfile round3 for the remaining five src modules |
| db7531006a | 2026-08-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(lab): case-insensitive labels, validated host context, boundary-safe identifiers |
| db7bdc5e3d | 2026-10-30 | CODE | COVERED kill-zero-eperm-not-dead | cluster member, not cited | coordinator | fix(cli): explain tracked runtime stop refusals (#7973) |
| db870551a8 | 2026-06-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | [agent] docs: rewrite all READMEs — add provider guide, model routing, richer highlights |
| dba6acc059 | 2026-08-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(clients): finish the translated client tables |
| dbb908f7d8 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(oauth): harden OAuth login/import, quota diagnostics, service/update paths and shim token handling (B5) (# |
| dbc83f2499 | 2026-08-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs: carry the measured 1.05M native window into docs and the SoT |
| dbed8c1592 | 2026-07-25 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(devlog): archive 260724_bugfix_train to _fin (all 6 cycles complete, PR #337 merged) |
| dc0ed96077 | 2026-10-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_22 | docs(agents): treat lane=all as a batched dev check, not a per-PR gate (#7855) |
| dc19654b0c | 2026-08-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(config): pin pid identity probes to trusted binaries |
| dc3f7600ba | 2026-09-06 | CODE | NEW reserve-port-then-bind-race #85 |  | coordinator | test(server): allocate management-auth listener ports at bind time |
| dc45bb2ca9 | 2026-10-12 | CODE | REJECT:inferred without observed platform evidence | systemd-on-failure-clean-exit | coordinator | fix(service): opt-in health sentinel recovers a hung but listening service proxy (#6979) |
| dc49f32f5b | 2026-10-26 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_22 | fix(service): preserve Windows probe support across Node and Bun (#7722) |
| dc65ef666d | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(codex): charge Daybreak retries at physical dispatch |
| dc6bcdaec7 | 2026-09-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_22 | fix(tests): refuse removals that reach a protected home (#4705) [skip ci] |
| dc784d3e6f | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(responses): give routed models the Codex App visualization directive in ASCII (#6045) |
| dc9d1fabc8 | 2026-09-16 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | fix(test): contain and reclaim Windows temporary roots (#4785, #4789) (#4796) |
| dcbc280740 | 2026-09-01 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_23 | fix(gui): give every provider card the same control row (#3096) |
| dcef3b2c12 | 2026-07-23 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(grok): fenced managed-block inject/strip module for ~/.grok/config.toml |
| dcf15fc060 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | Revert "fix(link): restore Child file integrations before shutdown (#8803)" (#8930) |
| dcfae4610b | 2026-09-07 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_23 | fix(cli): preserve existing config during setup [skip ci] |
| dcfbb2f708 | 2026-09-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): script the 2.71.0 land and final CI |
| dd07be531d | 2026-08-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): roadmap decade docs for the 260819 queue-drain loop |
| dd128a6126 | 2026-06-20 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_23 | feat(gui): add en/ko/zh language router + translate the dashboard |
| dd40e31818 | 2026-07-20 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_23 | feat(service): opt-in native Windows service backend via WinSW (--native) (#166) |
| dd6118aa5a | 2026-09-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): record release train 4 provider-compat lane (#6129) |
| dd7cb695a9 | 2026-09-24 | CODE | REJECT:inferred without observed platform evidence | macos-dock-reopen-existing-app | coordinator | fix(desktop,gui): bundle L5 — macOS reopen, hidden-window polling, Hermes affinity, web-search Off, quota bar  |
| ddd74a757e | 2026-07-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(site): restructure paths, multiauth + API key pool guides (en/ko/zh) |
| dde5893720 | 2026-08-13 | DUP | DUP | 1023db4403 | patch-id | docs(devlog): memory ownership re-audit and patch roadmap for Bun canary dogfood |
| ddee2c2003 | 2026-11-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): roadmap for Home-orchestrated Child updates and operations (#8500) |
| de0914a1a8 | 2026-11-12 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_23 | fix(link): Children owned by the desktop app or a service can leave and re-link from the Home (#8529) |
| de4b2e2a20 | 2026-10-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(xai): authorize the Fast wire model across API endpoints (#6373) |
| de85cf23cd | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(link): operation journal follow-ups: a link kept down (and shown) after an uncertain revoke, durable revok |
| de8674f5d6 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(skill): teach the ocx skill the one-port hub, invites, and launchd no-ops |
| de91dfde4c | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(codex): complete prompt probe coalescing (#2872) |
| dea62e4959 | 2026-08-08 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(codex): add account picker lifecycle controls |
| dee2c2155d | 2026-08-12 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_23 | fix(ci): retry the macOS suite once on a Bun runtime crash |
| df010cf332 | 2026-07-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_23 | feat(gui): provider workspace settings, auth, and JSON editor panels (pr139 rebuild WP091) |
| df117bc9be | 2026-09-10 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(agents): cover mid-thread switches in encrypted v2 task recovery |
| df1480d80b | 2026-07-24 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_23 | docs: Windows memory troubleshooting page + structure SoT sync (#314 WP5) |
| df17820e7d | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): bugfix 864 — ws-terminal fix plan (040) |
| df54552a9c | 2026-10-08 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(messaging): add local Codex queued session messaging (#6544) |
| df61bcecd5 | 2026-09-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(responses): bundle L2 — Responses and streaming fixes (#5706, #5683, #5714, #5704, #5707) (#5738) |
| df6f311184 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(go): promote activation-locked packages |
| df7dc1be53 | 2026-09-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): record the desktop-restart verification outcome (#4520) |
| df851a13d9 | 2026-07-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | docs(devlog): archive 22 completed/stale _plan units to _fin |
| df951bc2ee | 2026-09-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(plan): define supported macOS quota admission (#6206) |
| dfa0e2f985 | 2026-09-14 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_23 | fix(codex): resolve the Codex App runtime on Windows and stop a stale pin from overriding it (#4585) |
| dfc54804ee | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(combo): hop on opaque upstream 400 errors (#8162) |
| dfea21d2d2 | 2026-10-08 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(clients): add native Command Code integration and catalog sync (carry #3833) (#6728) |
| e00a6408e3 | 2026-08-11 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | fix(lab): address fourth CodeRabbit round for CL-07 fabric producer |
| e00d5c3417 | 2026-09-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_23 | test(container): verify build startup and volume recreation [skip ci] |
| e0238355da | 2026-10-05 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(integrations): show the missing-store remedy in the dashboard (#6597) |
| e02a3fc9d7 | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(oauth): normalize preserved verification replay failures |
| e033111ccb | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(catalog): send native ultra effort as max on the wire (#7590) (#7600) |
| e03e5904df | 2026-11-16 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_23 | fix(link): run the served install for Windows link sync and update planning (#8359) (#8781) |
| e04aae068e | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(anthropic): align Claude Code 2.1.280 OAuth profile and isolate session/device IDs (#7838) |
| e04cb73403 | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix: unify manual and automatic credential selection |
| e052a87408 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(closeout): preserve reviewed split records and defer unfinished plans |
| e05ae26dd8 | 2026-09-17 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_23 | ci: gate the docs site build on pull requests (#4895) |
| e084890076 | 2026-09-05 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(codex): add explicit owned Reserve compatibility with routed models |
| e0a1a8836e | 2026-09-07 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_23 | docs: complete Raycast status and model-name recovery guidance [skip ci] |
| e0af52c8a2 | 2026-10-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(providers): add OpenGateway (Sionic AI) preset with live discovery and Sionic-first ordering (#6448) |
| e0c4a95ee7 | 2026-09-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): record the train 3 outcome |
| e0d156f55c | 2026-08-07 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_23 | feat(gui): add Turkish translation for Web Dashboard UI |
| e0d4a3195e | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(update): externalize packaged Go self-update |
| e0dcf4b803 | 2026-08-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(devlog): ten defects in the driver, three of them fatal |
| e0f1388ad6 | 2026-08-10 | CODE | REJECT:inferred without observed platform evidence | macos-process-utility-path-resolution | coordinator | fix(codex): pin Darwin process utility path |
| e0f7e25a56 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs: plan canonical upstream WS protocol parity |
| e116aaa613 | 2026-09-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): design the release version line so dev never inherits red |
| e117b447fa | 2026-09-08 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): record C-lane delivery and verification limits |
| e12919ed59 | 2026-09-25 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(link): add pure SSH link building blocks (#5788) |
| e132048063 | 2026-09-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_23 | test(service): retarget service source-contract guards at the split leaves [skip ci] |
| e1927bd0b7 | 2026-09-24 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(desktop): spinner startup surface and first-launch GitHub star onboarding (#5749) |
| e1a60c218c | 2026-10-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(kiro): add IAM Identity Center login to dashboard (#7690) |
| e1a8036879 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(hooks): stop executing pulled code after merges (#5771) |
| e1b9ec8519 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(codex): preserve short-window observation provenance for routing (#3605) |
| e1c8943670 | 2026-09-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(link): bind relay authentication and streaming to one connection (#6068) |
| e1d0fda382 | 2026-06-22 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_23 | Merge pull request #15 from lidge-jun/dev |
| e1d9b99ab1 | 2026-07-24 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(go): WP05 Google/Gemini adapter family |
| e1e6ec04f4 | 2026-08-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(command-code): add reasoning effort ladders for three live models |
| e1eb8c5c1c | 2026-09-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(cli): explain shim-free Codex token injection boundaries (#2713) (#3208) |
| e218f75cea | 2026-06-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | [agent] feat: bundle Bun so npm install works without separate Bun (320 P1+P2) |
| e2304ce0e3 | 2026-09-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(lib): wait for a killed subprocess to die before abandoning it (#4825) |
| e24800fada | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | pr-assets: restore every asset dropped by 90640b8a2 and keep the #8105 lever screenshots |
| e25be531f0 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(combos): scope cooldown reprobes to reserving request (#7764) |
| e2886a64a1 | 2026-10-13 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_23 | ci: cross-platform CI manual-only on dev; document CI policy (#7057) |
| e2a0eda4fa | 2026-07-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(storage): archived cleanup with quarantine default (phase 2) |
| e2f7f2ba7f | 2026-08-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(providers): add the Daybreak alias models to the OpenAI API provider |
| e2fc5ab0aa | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(remote): bound runtime admission and retain cleanup ownership |
| e31dfcf257 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(integrations): a record proves ownership of one file, not of a client |
| e322f40443 | 2026-07-07 | CODE | REJECT:refactor |  | lidge-jun_opencodex_23 | refactor(src): restructure top-level modules into semantic folders |
| e33a2ce166 | 2026-10-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): record the L2 contributor carry plan, audit and review |
| e3629f12fa | 2026-08-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): plan Wave 3/4 closeout against verified code state |
| e3a4f0ae77 | 2026-09-09 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): move the closed Spark short-quota unit to _fin |
| e3ac5bea04 | 2026-09-20 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(claude-desktop): land the local intercept chain on dev (#5319) |
| e3d4694541 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(client): stop the local-credential observer when the runtime recycles to standalone (#8710) |
| e4153e11b7 | 2026-07-30 | CODE | REJECT:test-only |  | lidge-jun_opencodex_23 | test(kiro): use an allowlisted home fixture in the macOS path case |
| e42778adc5 | 2026-08-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(codex): gate gpt-5.6 native models by entitlement (#2550) |
| e449165481 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(codex): normalize quota auto-refresh reset markers (#3607) |
| e45692f8d8 | 2026-09-22 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_23 | Merge pull request #5510 from lidge-jun/codex/native-tray-release-main-2.61.0 |
| e461562c12 | 2026-09-23 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(anthropic): native Claude fast mode wire with standard-speed downgrade (#5604) |
| e46fde069c | 2026-06-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | chore: stop tracking devlog/ (internal planning docs) |
| e48c5af007 | 2026-12-07 | CODE | COVERED-NOT-CITED | group SIGKILL cleanup alone does not show escape or ignored SIGTERM | coordinator | fix(agy-acp): force cleanup of owned trees on exit |
| e496e9bfe1 | 2026-08-06 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_23 | Merge pull request #569 from diegocantarero/agent/macos-post-sync-readiness |
| e4aebd7ba1 | 2026-09-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(release): verify everything before publication and add a resumable publish path (#5405) |
| e4af84a97c | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(logs): keep the Codex WebSocket error wrapper's 5xx status and record the terminal frame kind (#6974) |
| e4ceeb38da | 2026-09-22 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): land the app runtime ownership record and close the unit (#5467) |
| e4d4c077de | 2026-12-04 | CODE | REF pid-reuse-stale-process-identity #83 |  | coordinator | fix(start): stop refusing startup forever when a recorded PID is reused by another user (#9230) (#9326) |
| e4f0b337ac | 2026-07-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(plan): disposition all 41 open issues against dev head |
| e50137142d | 2026-10-22 | CODE | REJECT:test-only |  | lidge-jun_opencodex_23 | test: make ten Windows-sensitive flaky tests deterministic (#7501) |
| e535c655ac | 2026-09-24 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_23 | fix(ci): bundle L6 — re-attestation timestamps, event-driven sideband wait, one-process test leaks (#5740) |
| e53752ef2c | 2026-08-06 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(cli): fence the no-daemon Desktop apply behind a post-await intent re-read |
| e545512321 | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(server): harden drain-and-restart spawn failure path (#580 follow-up) (#594) |
| e556cc9f70 | 2026-09-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_23 | test(models): cover mixed OpenAI groups and exported identity |
| e56dfbdc1b | 2026-08-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(provider): address headers PATCH review threads |
| e5705866b6 | 2026-09-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix: packaged macOS startup probes and desktop ownership safety (#6286) |
| e582aee214 | 2026-09-02 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_23 | fix(gui): stop the mobile topbar and integration cards overflowing (#3174) |
| e58726a3e1 | 2026-07-26 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(claude): detect Claude auth presence with three-valued semantics |
| e5cb307119 | 2026-09-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(service): let a service child defer to a newer recorded install (#6167) |
| e5d5886690 | 2026-08-31 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_23 | fix(windows): drain response spill publications before shutdown (#3044) |
| e5e757afd5 | 2026-11-09 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(link): zero-preinstall SSH ocx-child planting, --purge detach, and #remote UX (#8255) |
| e61a407a8d | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(doctor): warn when Codex's pinned default model is not exposed (#4963) |
| e6350b0e86 | 2026-07-27 | DOCS | REJECT:unverified assertion about flock semantics | macos-flock-in-process | coordinator | docs(plan): harden WP4 repair plan after second audit round |
| e63de8d46f | 2026-08-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(codex): honor split SQLite state homes (#1425) |
| e6432dbc6e | 2026-11-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(anthropic): keep one OAuth account per organization and show its name (#8859) |
| e64d6994eb | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | Add server-owned integration mutation previews (#5185) |
| e64e6f1317 | 2026-08-08 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_23 | chore(metadata): vendor the jawcode models.json snapshot, drop the sibling-checkout dependency |
| e668aa1f2e | 2026-09-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(cursor): state the T04 re-arming contract on an injectable clock (#5131) |
| e6950e03b4 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(responses): reclaim spill headroom before refusing a continuation (#6829) |
| e69b48f71e | 2026-09-29 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): plan the 2.71.0 integration and release |
| e6ed7a4c7f | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_23 | test(routing): observe the quorum-cache store read with a spy, not atime (Windows stack 4/4) (#3555) |
| e713864343 | 2026-09-04 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_23 | feat(gui): collapse the sidebar footer into two orb rows and move the star into the update dialog (#3382) |
| e73546464e | 2026-11-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_23 | feat(google): CLIProxyAPI parity for Gemini inbound, Interactions API and Google outbound fidelity (#8771) |
| e752fab455 | 2026-06-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix: redact codex auth privacy surfaces |
| e7688c0ef2 | 2026-08-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | fix(antigravity): refresh CLI fingerprint to 1.1.12 |
| e7778fe7d2 | 2026-10-28 | CODE | COVERED macos-bash32-empty-array-nounset | cluster member, not cited | coordinator | fix(ci): keep the bun install command non-empty for macOS bash 3.2 (#7900) |
| e7b8cdfdaf | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_23 | docs: generate a client support matrix from the client registries (#7924) |
| e7bb07132d | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(go): replan native runtime cutover |
| e7bc903ed4 | 2026-08-08 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_23 | docs(devlog): 260808 bug campaign - dispositions, execution, and faults |
| e7c6337e38 | 2026-08-11 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | test(lab): reproduce infrastructure symlink path alias |
| e7d144fc74 | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(adapters): restore desktop config and reasoning summaries |
| e7f023df31 | 2026-08-02 | DOCS | COVERED-NOT-CITED launchctl-load-failure-zero-exit | cluster member, not cited | coordinator | docs(devlog): GUI update leaves a launchd service that cannot serve (260802) |
| e7f24b9527 | 2026-07-23 | CODE | REJECT:refactor |  | lidge-jun_opencodex_24 | refactor(server): split responses.ts (2146) into 5 modules + 8-line facade |
| e7f4ec73d5 | 2026-08-01 | CODE | REJECT:insufficient-evidence (verifier: no recorded crash, test comments only) | bun-isolated-worker-teardown-crash | coordinator | fix(ci): keep macOS --isolate; skip darwin Worker hammer cases |
| e80e571f63 | 2026-09-18 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_24 | feat(i18n): carry Vietnamese localization from #4265 (#4984) |
| e80f29f2c0 | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(codex): harden native profile recovery invariants |
| e80ff79d46 | 2026-10-09 | CODE | REJECT:refactor |  | lidge-jun_opencodex_24 | refactor(jev): share bounded System One exchange across decision questions (#6791) |
| e838c30f2c | 2026-11-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | test: bound Windows overflow slices and preserve child cleanup (#8229) |
| e84e3aa219 | 2026-07-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(update): hard-pin listen port after update, preserve port=0 ephemeral (#193) |
| e85127d98e | 2026-07-18 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_24 | style(gui): tighten workspace dashboard spacing + rail density |
| e85a975567 | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_24 | feat(link): add, remove and reorder a Remote Link's routes with ocx link routes (#8603) |
| e87300809c | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): record verified protocol delivery and remainders |
| e89de8f532 | 2026-09-27 | CODE | REJECT:inferred without observed platform evidence | macos-acl-principal-display-name-spoof | coordinator | fix(plugins): do not trust ACL display names as root (#6019) |
| e8c504ba0d | 2026-08-25 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | fix(test): pass --parallel so the full suite finishes instead of reading as hung (#2427) |
| e8e59551f1 | 2026-06-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_24 | feat(cli): restore native Codex when the proxy stops |
| e8f43e8d35 | 2026-08-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): redact contributor emails from the campaign unit |
| e9213462a2 | 2026-08-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(codex): stop the background main refresh from retracting a reauth quarantine |
| e93073cd82 | 2026-06-21 | DUP | DUP | 1bf3606135 | patch-id | fix passthrough stream idle disconnects (#10) |
| e963aa6bde | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs: plan platform validation follow-up |
| e9643875f0 | 2026-09-23 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | L7: carry luvs01 desktop takeover, reasoning, provider and management fixes (#5619) |
| e972776ece | 2026-11-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(anthropic): support Ultra quota windows and show subscription names (#8055) |
| e9a5936af2 | 2026-09-25 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | assets: update indicator screenshots |
| e9c0bb3d1e | 2026-08-04 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | fix(update): repair the background service instead of re-registering it (#970) |
| e9d5908e3a | 2026-10-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs: sync Connect, Claude settings and DSH profile-patch guides with the dashboard (#6613) |
| e9df82cb5f | 2026-10-24 | CODE | REJECT:repo-specific | Mentions existing canonicalization without changing it. | lidge-jun_opencodex_24 | fix(codex): preserve sync edits with canonical sandbox checks (#7659) |
| ea3231a829 | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | chore(gui): prune orphaned i18n keys, sync web-dashboard docs (#3399) |
| ea36cb5b3a | 2026-11-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | test(desktop): record how the cert-trust warm-up child ended (#8631) |
| ea3d03aecc | 2026-09-07 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | fix(integrations): repair Raycast #3733 ownership and plan guidance |
| ea8bcc096a | 2026-09-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): record release train 4 issue triage lane (#6126) |
| ea9a9e6767 | 2026-11-25 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(update): describe preview version names and ordering (#9073) |
| eaa9513ed3 | 2026-08-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(update): wait out non-elevated ghost LISTEN instead of SetTcpEntry |
| eacba28a92 | 2026-12-07 | CODE | REJECT:repo-specific | Headless detection affects application routing. | lidge-jun_opencodex_24 | fix(claude-intercept): route headless Linux SSH desktop sessions and rescue routed aliases |
| eaeba5234a | 2026-11-21 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(combos): preserve moderation category boundaries in a single scan (#8978) |
| eb0923e719 | 2026-08-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | fix(test): give the contended restore its real production wait budget |
| eb1d4850f3 | 2026-08-10 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_24 | fix(ci): preserve dev isolation with storage API fix |
| eb44a77b4a | 2026-08-02 | CODE | REJECT:inferred without observed platform evidence | fifo-open-blocks-without-writer | coordinator | fix(responses): never read non-regular snapshot targets |
| eb4bf96700 | 2026-10-19 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | fix(codex): pin Windows shim refresh identities on Linux and record the bypass-token cold-spawn disposition (# |
| eb503751d9 | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): fold four audit rounds into the triage unit |
| eb52973c5d | 2026-08-29 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | fix(codex): match the shim's launcher backups in --restart-codex (#2888) |
| eb6f1e52c1 | 2026-10-31 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | feat(messaging): add opt-in MCP tools for stored Codex queues (#7999) |
| eb727e1bab | 2026-11-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | test(link): release-gate harness for the link WebSocket: a no-Origin assertion, the gate scenarios through the |
| eb7f0f0970 | 2026-09-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): record the 2.69.0 release (#6145) |
| eb99cf0fa2 | 2026-07-24 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_24 | ci(go): stabilize dev2-go branch checks |
| eb9a103944 | 2026-09-20 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): open the round 2 follow-up unit (#5325) |
| eba52e37b6 | 2026-08-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): close the Windows-gate removal and 2.10.1 release unit |
| ebab9d253c | 2026-08-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(responses): scope durable thought signatures to the upstream destination |
| ebad8ebfff | 2026-09-05 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_24 | Merge pull request #3593 from lidge-jun/codex/orphan-image-carriers |
| ebcb6640b2 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | Normalize upstream error details in request logs and Retry-After advice (#8104) |
| ebdf535415 | 2026-08-01 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_24 | Merge remote-tracking branch 'upstream/dev' into fix/macos-isolate-worker-segfault |
| ebdf864971 | 2026-07-25 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_24 | fix(ci): store English translation cooldown off the issue timeline. |
| ebe74ce70c | 2026-08-01 | CODE | REJECT:insufficient-evidence (verifier: no recorded crash, test comments only) | bun-isolated-worker-teardown-crash | coordinator | fix(ci): skip darwin Worker hammer cases under isolate |
| ebeb1dc8ad | 2026-11-07 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | fix(link): preserve orphan token files for confirmed recovery (#8253) |
| ec316e8059 | 2026-07-26 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | feat(go): harden cross-platform service diagnostics |
| ec3b4a1788 | 2026-07-26 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | test(proxy): align #452 Retry-After: 0 expectation with client preserve |
| ec516d93c3 | 2026-08-31 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | fix(service): recover the Windows proxy task after a session disconnect (#2991) |
| ec8b8cfac1 | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(codex): distrust picker freshness without binding evidence (#7522) |
| eca0564868 | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(plan): refresh context layer and incremental admin landing |
| eca432d6a8 | 2026-08-26 | CODE | NEW systemd-user-unit-directory-manager-environment #81 |  | coordinator | feat(acceptance): disposable-host service acceptance and the uninstall bug it found (#1048) (#2618) |
| eca65bd350 | 2026-09-17 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | test(budget): size the competing-OFF bounds on the preparation window they now measure (#4843) |
| ecb6be682f | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(omp): keep initial integration loopback-only |
| ecc9aba446 | 2026-11-20 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | test(server): wait for native-main startup in Daybreak listing (#8966) |
| ecd3adae75 | 2026-09-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(transport): match freeform streaming to its completion grammar and decode SOCKS5 content-codings (#5070) |
| ecd6225fcd | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(grok): clear references to removed models |
| ed08c079c2 | 2026-08-04 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | test(codex): five more mutations the strengthened tests still let through |
| ed0d5af35f | 2026-08-17 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): record the WP3 outcome, including two self-inflicted defects |
| ed2a858245 | 2026-09-28 | CODE | REJECT:inferred without observed platform evidence | bun-no-proxy-precedence | coordinator | fix(proxy): refuse unrepresentable localhost with inherited lowercase bypass |
| ed2e435c15 | 2026-10-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): record the L3 lane outcome for #6844 and the #6984 drain deadline |
| ed2ed675aa | 2026-07-22 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(i18n): remove stray rebase conflict-marker lines from locale files |
| ed308a3391 | 2026-11-17 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | test(oauth): assert the callback redirect against the port actually bound, not a fixed 54545 (#8854) |
| ed355310dc | 2026-06-19 | CODE | REJECT:inferred without observed platform evidence | systemd-unit-specifier-escaping | coordinator | Fix Codex home handling for services |
| ed44e04a93 | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | Show server-owned plans in integration confirmations (#5197) |
| ed4b31e14c | 2026-08-02 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | fix(service): confirm the service actually serves before reporting success |
| ed5ddaf9e6 | 2026-07-28 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_24 | fix(ci): require non-empty bug Reproduction (and treat ... as empty) (#600) |
| ed66b6bdba | 2026-09-08 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): record the provider runtime stack landing |
| ed727d0e52 | 2026-08-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_24 | feat(release): push the version bump through a dedicated release deploy key |
| ed81489d46 | 2026-08-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | devlog(260826_cursor_responses_gap): implementation decade docs 030-080 (roadmap lock) |
| eda63563d2 | 2026-09-11 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(remote-hub): the one-port recipe, invite flow, and launchd semantics (en+ko) |
| edca291a3a | 2026-07-27 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | test(release): lock retained archive recovery contract |
| edecfbf900 | 2026-09-26 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | fix(update): restart mise-managed services onto upgraded versions (#5878) |
| edf1e3dd36 | 2026-07-26 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): fold the auth-auto audit blockers back into the roadmap |
| edf3b2c61b | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): triage the overnight merges, open PRs, and issue backlog |
| ee0098a032 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(link): remedies check the machine before any disconnect, and a bound detach finishes its own interrupted a |
| ee043e75c5 | 2026-08-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs: clarify Windows CI matrix trigger in Turkish PR quality docs |
| ee14555f4a | 2026-08-03 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | fix: harden local credential and runtime boundaries |
| ee182744af | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(substrate): collect the contract — four docs become consumers |
| ee361c82b7 | 2026-08-04 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(integrations): WP3 round 2 — replace client vocabulary instead of hiding it |
| ee36269864 | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | Fix encrypted orphan reasoning replay for opted-in Ark Kimi endpoints (#8097) |
| ee3ad33f9b | 2026-10-19 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | test(temp): let the final-EPERM quarantine see through Windows 8.3 TEMP aliases (#7359) |
| ee3eaa2c0d | 2026-07-30 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_24 | perf(gui): progressive dashboard paint and Startup safety CLS |
| ee69abf1d9 | 2026-07-30 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_24 | feat(gui): show the active-context checkpoint on Kiro log rows |
| ee6a20a0e8 | 2026-09-11 | CODE | COVERED launchd-caches-loaded-plist | cluster member, not cited | coordinator | fix(service): make ocx service restart restart a healthy launchd job |
| ee6f6509d5 | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(go/cli): close the sibling malformed-state and number-format gaps |
| ee76578620 | 2026-08-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | fix(test): bound the native-profile teardown and stop parsing partial JSON (#1061) |
| ee7c252fcb | 2026-07-31 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(plan): finish the flake taxonomy — four classes, two opposite fixes |
| ee8a8fc9bd | 2026-11-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_24 | feat(advisor): add opt-in question-only consultations (#7526) |
| ee9574065a | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(storage): run cleanup policy off the proxy event loop |
| ee9f4df7b1 | 2026-09-15 | CODE | REJECT:refactor |  | lidge-jun_opencodex_24 | refactor(providers): split the provider registry declaration table |
| eea1454782 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(credentials): stop Windows ancestor-watch feedback loops (#7976) |
| eee8fd82f6 | 2026-09-13 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(devin): apply explicit SWE-2 effort before model suffix (#4445) |
| eeef701221 | 2026-08-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_24 | feat(export): client config export for Pi and OpenCode (#852) |
| ef086abb70 | 2026-09-03 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(meta): correct the Muse quota story across the note, docs, CLI and skill (#3360) |
| ef2cf1c1e4 | 2026-06-20 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs: refresh opencodex documentation |
| ef386eb58e | 2026-10-26 | CODE | REJECT:repo-specific | Bun timeout result handling; no OS mechanism established. | lidge-jun_opencodex_24 | fix(scripts): detect diagnostic spawn timeout via exitedDueToTimeout (#7715) |
| ef54e8275d | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs: describe BigModel and Raycast integration contracts |
| ef605e439f | 2026-11-11 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_24 | feat(link): read-only Remote Link diagnostics viewer (CLI, route, dashboard) (#8555) |
| ef63ed0c30 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(clients): surface Codex Desktop env_key shim-bypass caveat for Hub-connected clients (#9180) |
| ef656be2f6 | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): plan login-URL copy parity across all three OAuth surfaces |
| ef711801e9 | 2026-08-02 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(plan): allocate 12 must-fix bugs across 5 bugfix worktrees |
| ef747670d1 | 2026-07-24 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_24 | feat(go): WP21 Claude Desktop 3p + agent injection + gateway cache + debug ring |
| ef7fdd8e61 | 2026-07-11 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_24 | ux(claude): rewrite all GUI text in plain language across 4 locales |
| ef867c95b5 | 2026-08-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_24 | feat(web-search): live xai executor with opt-in x_search (#2188 L7) (#2242) |
| ef8b242a0f | 2026-08-09 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | test(catalog): retry vacuous post-approval seam races on lock loss |
| efc13bb231 | 2026-07-24 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(cursor): keep isolated turns from mutating parent continuity state |
| efd20b1545 | 2026-09-06 | DOCS | COVERED kill-zero-eperm-not-dead | cluster member, not cited | coordinator | docs: plan bounded Unix probe cleanup verification |
| eff7204467 | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(cli): lifecycle reference no longer calls restart an alias of repair |
| f008a553dc | 2026-09-05 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_24 | feat(anthropic): inherit context window for numeric variants (#3521) |
| f04e973247 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs: pin status candidate after WS CI slot return |
| f05d0f5f46 | 2026-09-05 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(service): sync Windows priority migration across locales |
| f0bbaaf6ae | 2026-09-03 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): Gemini 3.8 Flash rollout closeout (#3292) |
| f0c880f49a | 2026-09-12 | CODE | REJECT:test-only |  | lidge-jun_opencodex_24 | fix(tests): deny the Codex profile for real instead of mocking fs |
| f0cad26a10 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_24 | fix(usage): retain rejected selectors and handle legacy provider IDs |
| f0f34d09a0 | 2026-11-09 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | fix(link): run the install serving the Child before Desktop or PATH copies (#8424) |
| f0f7986a8b | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_24 | feat(go/storage): port cleanup policy normalization and the PUT merge |
| f117c20d12 | 2026-09-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(proxy): align SOCKS5 HTTP/SSE routing documentation (#5153) |
| f138dac159 | 2026-08-19 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_24 | docs(devlog): fold audit round 2 into the phase 1 plan |
| f14a2c1045 | 2026-11-09 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_24 | feat(link): add lightweight Rust ocx-child ephemeral Child relay and offline journal (#8237) |
| f170198f68 | 2026-11-28 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(connections): bound Claude settings reads during status and preview (#9130) |
| f18bdaaaa0 | 2026-08-13 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs: add Turkish (tr) localization to documentation site |
| f193e87b3c | 2026-07-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | devlog: 260723 open PR review — 4 merge-ready, 1 security-review, 1 hold, 1 close, 1 draft |
| f195e90bcb | 2026-07-27 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(cli): add ocx opencode launcher (#568) |
| f197529c7d | 2026-08-09 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(server): refcount background lifecycle |
| f19d622ccf | 2026-07-10 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_25 | ci: harden cross-platform CI and service-lifecycle workflows |
| f1a132eec2 | 2026-11-09 | CODE | COVERED-NOT-CITED launchctl-bootout-bootstrap-race | cluster member, not cited | coordinator | fix(service): wait out a manual launchd bootout before reporting failure (#8385) |
| f1ab21069e | 2026-08-15 | CODE | COVERED-NOT-CITED pid-reuse-stale-process-identity | cluster member, not cited | coordinator | feat(server): add a management route that restarts stale Codex app-servers |
| f1d1a32109 | 2026-11-07 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(cli): keep Desktop CLI selected when its executable is missing (#8240) |
| f1d2b19ba3 | 2026-07-20 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(claude): persist dashboard authMode and reconcile system env on subscription switch-back |
| f1dfda8e48 | 2026-09-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_25 | ci(windows): the batch leg is one test run, so it must not queue against itself (#4876) |
| f1ebe10245 | 2026-06-28 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(proxy): survive per-request stream errors instead of crashing |
| f1fa46435e | 2026-08-01 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_25 | fix(test): narrow management-auth icacls stubs for real win32 |
| f20afd9f09 | 2026-10-22 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_25 | fix(link): refuse Windows Children with a Hub-mode pointer and explain existing ones (#7496) |
| f2327ab35f | 2026-09-09 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(stop): confirm shared teardown before skipping parent restoration |
| f23504249e | 2026-11-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(providers): add M365 Copilot with live account model discovery (#7757) |
| f23910ab2d | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(link): sync route intent and materialize clients per device (re-land #8276) (#8416) |
| f23e446992 | 2026-07-31 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_25 | refactor(release): reuse the shared win-exec launcher |
| f2641871d0 | 2026-10-03 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(oauth): quarantine Antigravity verify-account refusals (carry #6192) |
| f2727befa8 | 2026-09-27 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(status): trust attested live startup health (#5977) |
| f27ed583b8 | 2026-08-01 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_25 | fix(test): skip isolate Worker hammers off Windows |
| f29091a531 | 2026-10-28 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(restart): retire drained parent ownership and preserve bind scope (#7874) |
| f2978eba67 | 2026-07-27 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(plan): address round-5 findings in split WP4 plans |
| f2c977cb7b | 2026-11-03 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(responses): scope tool authority to current turn (#8027) |
| f2deaa092e | 2026-06-27 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_25 | fix(windows): expose service diagnostics |
| f2e5e767ae | 2026-08-19 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(update): stage global-style so dependencies land inside the package (#2087) |
| f2ebc5a8d6 | 2026-09-21 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(desktop): let the tray's left click reach the usage popup (#5462) |
| f30fa2d77d | 2026-06-24 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs: refine codex multi-auth security plan |
| f310cc2013 | 2026-08-09 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(devlog): record WP18, and retract a false narrowing on the CI hang (#1316) |
| f31b5fb80e | 2026-08-04 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(responses): scope reasoning replay cache per conversation and gate orphan replay (#950) |
| f329892401 | 2026-11-16 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_25 | fix(usage): ignore a ChangeTime-only move in the ledger revision key on Windows (#8799) |
| f3393aa711 | 2026-08-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(providers): native Ollama /api/chat transport with /api/show metadata for ollama-cloud (#2863) |
| f33a29f46a | 2026-08-02 | CODE | REJECT:inferred without observed platform evidence | systemd-unit-reload | coordinator | fix(service): reload and restart systemd when the unit changed on disk |
| f35fbe8ef6 | 2026-09-16 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(codex): stop selecting accounts that cannot serve the request (#4768, #4778) (#4797) |
| f37227893e | 2026-09-06 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(catalog): normalize picker order at every writer boundary |
| f37304e0a5 | 2026-07-13 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs: cross-vendor sidecar matrix guide + config reference (en/ko/zh-cn) |
| f387719bd9 | 2026-07-26 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(docs): claim "opencodex" as the Google site name |
| f39401d6b8 | 2026-07-23 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(claude-code): sync sonnet->haiku placeholder guidance across locales (issue #252) |
| f3a47c6759 | 2026-11-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(images,videos,codex): Grok Imagine 2.0/Video 1.5 bridges and quota/reset parity (#9013) |
| f3a612054c | 2026-08-17 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_25 | fix(windows): mark the Unix-only and symlink-only preflight cases |
| f3a7cd4a19 | 2026-08-22 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(cursor): keep provably-small bare resource_exhausted on the 429 class |
| f3c2e9e971 | 2026-08-02 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(codex): keep manual profile recovery gated |
| f3cb520400 | 2026-09-18 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(service): bind service start to the installed environment (#5026) |
| f3d08ea502 | 2026-11-13 | CODE | REJECT:test-only |  | lidge-jun_opencodex_25 | test(link): run the activity-holds directory-sync seam on Windows too (#8628) |
| f3d0edb342 | 2026-09-04 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(codex): list the flagship natives regardless of the entitlement roster (#3460) |
| f3d3dfc807 | 2026-08-11 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(codex): close rollback review gaps |
| f3d4885753 | 2026-09-13 | CODE | REJECT:refactor |  | lidge-jun_opencodex_25 | refactor(storage): split cleanup.ts into cohesive leaf modules [skip ci] |
| f3ed1259db | 2026-07-18 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_25 | test+docs: single-provider option E2E, isolated smoke tooling, SoT sync to codexAccountMode contract (single-p |
| f3ef7c1c4a | 2026-11-08 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(link): keep the Home's own native switches over captured defaults |
| f40c97b10f | 2026-11-09 | DUP | DUP | 57cb4bb357 | patch-id | fix(codex): probe the app-bundled CLI when no Codex CLI resolves (#8395) (#8404) |
| f42060c562 | 2026-08-10 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_25 | fix(gui): add routing.costCap i18n keys for all locales |
| f43110286e | 2026-08-11 | CODE | REJECT:test-only |  | lidge-jun_opencodex_25 | test(catalog): give the convergence suite the timeout its runtime needs |
| f44abedc0f | 2026-08-01 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(plan): map the zero-leak state-store unit before touching the stores |
| f45d619251 | 2026-09-08 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(codex): restore main policy binding after owned recovery |
| f492f7d438 | 2026-07-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(gui): show reset credit expiration time (#613) |
| f494403fba | 2026-10-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_25 | test(audio): give the non-readiness cases an isolation budget (#6682) |
| f4a377425e | 2026-07-27 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | perf(go): cache compact usage summaries |
| f4b3d445ef | 2026-06-21 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat: detect and repair stale Codex autostart shim |
| f4b52eebc0 | 2026-09-17 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(cursor): quarantine textual TOOL_CALL markers off the text channel (#4815) |
| f4c5baf1ae | 2026-09-05 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(models): reset orphaned selections on provider re-registration |
| f4f04cba2e | 2026-11-19 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(client): carry the authenticated Hub management relay from #8079 (#8925) |
| f4f69aa8d4 | 2026-08-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(lab): freeze CL-08 automation contract |
| f50068541b | 2026-07-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(go/cli): port the agent, grok, and integration commands |
| f502afd449 | 2026-09-07 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(devlog): release-train readiness record for dev after v2.46.0 [skip ci] |
| f53830690d | 2026-06-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(status): surface codexPlugins diagnostic in ocx status |
| f53f0c63af | 2026-09-30 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(devlog): record the 2.72.0 TokenLab release (#6250) |
| f541c2d5bf | 2026-07-22 | DUP | DUP | 772932519b | patch-id | gui: add global Workspace/Classic toggle to sidebar |
| f5586bcf09 | 2026-08-03 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_25 | fix(codex): name the salvage backup directory correctly on Windows |
| f55fb216e6 | 2026-06-30 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(fingerprint): match first-party client headers on OAuth paths |
| f5677142dc | 2026-09-12 | CODE | REJECT:test-only |  | lidge-jun_opencodex_25 | test(cli): cover the unified pool route in the headless parity sweep |
| f583ae9b6b | 2026-08-26 | CODE | REJECT:npm wrapper topology rather than an OS mechanism | signal-child-leaves-npm-supervisor-running | coordinator | fix(codex): restart the npm wrapper that supervises the app-server |
| f593498e4c | 2026-09-12 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs: document cache affinity and the pre-dispatch key pick |
| f5a5e5bcf0 | 2026-10-29 | CODE | REJECT:test-only |  | lidge-jun_opencodex_25 | test: partition Windows apply coverage and refresh shard weights (#7917) |
| f5b031224c | 2026-09-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs: plan source-backed Windows quota diagnostics guidance |
| f5b8529f73 | 2026-08-30 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(codex): heal a dormant same-grant record and drop stale 401 evidence (#2934) |
| f5be49d9db | 2026-07-12 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(crash-guard): classify locked-ReadableStream sink-close teardown as benign |
| f5c0f50733 | 2026-10-15 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(startup): launch the registered Desktop bundle and executable (#7137) |
| f5c3758386 | 2026-09-06 | CODE | REJECT:test-only |  | lidge-jun_opencodex_25 | test(web-search): verify deadline ownership without wall-clock flakiness |
| f5d9f83b9a | 2026-08-17 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(claude): compact at the same point Codex does, not at 350k |
| f5da1b29c4 | 2026-08-19 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(codex): name the native-main gate reason when the fence returns 503 |
| f5f47b0579 | 2026-10-29 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(provider): add keyless CC-Switch provider import with preview, apply and restore (#7935) |
| f5f73ff397 | 2026-10-13 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(codex): offer Ultrafast for GPT-6 Astra and GPT-6.1 Sol in the speed picker (#7050) |
| f607233151 | 2026-09-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(server): advertise api_types and capabilities on the raw /v1/models list (#3230) |
| f621cd1c98 | 2026-07-29 | CODE | REJECT:inferred without observed platform evidence | systemd-on-failure-clean-exit | coordinator | feat(go/management): drain and restart from the dashboard, without stranding Codex |
| f6367639c7 | 2026-08-30 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(server): add least-privilege GET /v1/catalog for remote Codex clients (#2979) |
| f6506e7274 | 2026-11-09 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_25 | ci: pin release evidence policy to the current ci.yml (#8377) |
| f6e6f1bbd4 | 2026-10-15 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(catalog): carry Ultra Fast discovery, vision sidecar, model alias ids and auto-review override (#7115, #71 |
| f716508b73 | 2026-10-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(shadow-call): add per-source interception toggles (#7760) |
| f71d560024 | 2026-10-05 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(cli): cover the bounded startup health probe read (#6587) |
| f726daab62 | 2026-08-29 | CODE | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(devlog): bug-PR zero-remaining campaign roadmap + executable review gate (#2837) |
| f73fcc58dd | 2026-09-11 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(devlog): fold the seven-lane feasibility audit into lane ownership and scope |
| f745856ed6 | 2026-06-25 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix: use atomicWriteFile for Codex config/profile writes |
| f764765c64 | 2026-09-27 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_25 | fix: release 2.68.0 blockers and bring the menu bar patches to the Windows/Linux tray (#6052) |
| f76840018b | 2026-07-23 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(actions): soft-pass translated issue headings and kind-label |
| f76b320e79 | 2026-06-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(adapter): add kiro adapter (CodeWhisperer over AWS eventstream) |
| f79c147309 | 2026-09-14 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_25 | fix(codex): repair desktop restart membership and POSIX-only cases on Windows |
| f7a9aa6803 | 2026-08-06 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(devlog): record final CI state; the 1072 macos flake was #1061 firing live |
| f7acbdeac9 | 2026-11-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(google-vertex): support live Publisher Models discovery, gemini-4-carbon, and gemini-4-hydrogen (#8583) |
| f7b06bd946 | 2026-09-23 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix: carry luvs01 small fixes (Qoder offsets, malformed UTF-8 cyber stop, reauth unknown_flow, Raycast probe,  |
| f7b47e0f91 | 2026-07-26 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(go): activate chat and adapter reachability policies |
| f7b4fd6c79 | 2026-10-28 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_25 | feat(link): Windows Remote Link Children and Child credential/connection attestation (#7832) |
| f7c213150f | 2026-11-13 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(link): keep a multi-route link blocked while an unreadable pidfile or a reload may hide an earlier tunnel  |
| f7c2d3211c | 2026-11-03 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(responses): authorize translated tool_search declared this turn (#8123) |
| f7d9dbad03 | 2026-09-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(providers): merge devin-cli into devin (import-first login, deprecated alias) (#4484) |
| f8065e04d1 | 2026-10-13 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat: Gemini 4 Argon + per-account Antigravity lineup (CLI UA for Argon, 4.6/5.5 by account roster) (#7071) |
| f80ea8758b | 2026-09-18 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(cli): clarify platform-specific service repair behavior (#4920) |
| f81e98acac | 2026-07-31 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | test(bun-runtime): resolve the temp root so macOS paths compare equal |
| f825858da5 | 2026-09-04 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(oauth): add the OpenAI deviceauth grant for headless ChatGPT login (#3369) |
| f83368dfda | 2026-08-31 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(codex): make entitlement authority tri-state (#3057) |
| f84dbf91e4 | 2026-09-02 | CODE | COVERED-NOT-CITED keychain-locked-headless | cluster member, not cited | coordinator | fix(ci): declare the provider keychain capability and refresh the Cursor seed count (#3215) |
| f8565ab46b | 2026-09-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_25 | fix(gui): support native CJK fonts and language-aware fallback stacks (#5481) |
| f86344976f | 2026-07-24 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(go): WP06 Kiro adapter + Smithy event-stream |
| f86ad0ad59 | 2026-10-02 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(codex): window-aware main-account hard-lock thresholds and outside-usage warning (#6363) |
| f89e42ab79 | 2026-10-05 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(update): stop-first manual reinstall guidance; refresh shim, update-failed, and ZCode guide text (#6619) |
| f8a9e0aba9 | 2026-09-28 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(models): keep the model-settings note outside the route table |
| f8b3d821a0 | 2026-06-20 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | Fix orphan chat tool results |
| f8b4b783ed | 2026-08-18 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_25 | Merge pull request #1912 from harryzhou2000/fix/responses-stateless-orphan-call-output |
| f8ba644f3a | 2026-09-05 | CODE | REJECT:test-only |  | lidge-jun_opencodex_25 | test(kiro): prove the bounded completion fallback runs (#3602) |
| f8c97a338e | 2026-08-21 | DOCS | REJECT:docs-only |  | lidge-jun_opencodex_25 | docs(devlog): record the three-issue round, including the blocked verdict on #2156 (#2181) |
| f8d1dc108a | 2026-07-30 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | chore: move devlog to a private submodule and require scratch-only security notes |
| f90d2951f6 | 2026-10-23 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(antigravity): route models only to accounts whose roster serves them (#7556) |
| f92312a088 | 2026-09-16 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_25 | merge dev into lane L3 after the Codex account and catalog lane landed |
| f940cd6667 | 2026-07-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_25 | fix(gui): keep a window.event stub across rail-hover teardown |
| f982af48bd | 2026-09-10 | MERGE | REJECT:refactor |  | lidge-jun_opencodex_25 | Merge pull request #4133 from lidge-jun/codex/security-private-followup-4073 |
| f986b4e05f | 2026-07-24 | CODE | REJECT:refactor |  | lidge-jun_opencodex_25 | chore: untrack .codexclaw again (local FSM/goalplan state is gitignored; keeps privacy:scan green) |
| f99113113b | 2026-09-28 | CODE | REJECT:product-feature |  | lidge-jun_opencodex_25 | feat(codex): low-quota protection policy for pool accounts (#6182) |
| f997eb835f | 2026-10-15 | CODE | REJECT:repo-specific |  | lidge-jun_opencodex_25 | fix(providers): carry Zed, Qoder, and OpenCode Gemini compatibility (#7210, #7066, #7099, #7155) (#7216) |
| f9b01e436e | 2026-11-29 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_26 | fix(gui): keep displayed locale and document lang aligned during lazy load |
| f9b96b733c | 2026-10-07 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(kiro): surface a dead refresh token as needing re-auth (#6716) |
| f9e7d939d1 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(update): preserve service-home authority during recovery (#7154) |
| fa115411e7 | 2026-10-13 | DOCS | REJECT:docs-only | No platform failure documented. | lidge-jun_opencodex_26 | docs(devlog): record the L4 lane plan, reviews and outcome for #6853 and #6973 |
| fa17f1bea9 | 2026-08-09 | DOCS | REJECT:docs-only | No platform failure documented. | lidge-jun_opencodex_26 | docs: plan routed computer use and browser support |
| fa26404d7b | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(responses): extend native result continuations and preserve hosted output (#4861) |
| fa46080b6c | 2026-09-26 | CODE | COVERED bun-spawnsync-timeout-hang | cluster member, not cited | coordinator | fix: bug-PR merge train batch 8 (CodeBuddy parallel tool-use, ci-privacy-gate hang) (#5945) |
| fa6bd11f91 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(sponsors): refresh RunAPI placement, referral link and runapi.host base URL (#9238) |
| faa31e207b | 2026-09-18 | CODE | COVERED-NOT-CITED pid-reuse-stale-process-identity | cluster member, not cited | coordinator | fix(cli): decide pending-teardown ownership by identity, not bare PID liveness (#4960) |
| faaa78dc05 | 2026-08-25 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(responses): reject malformed selectors at the authorization gate (#2501) |
| faaeebba87 | 2026-07-24 | CODE | REJECT:product-feature | Adds launchctl environment integration without documenting a failure. | lidge-jun_opencodex_26 | feat(go): WP23 Windows tray + system-env + startup helpers |
| fabc69ee1a | 2026-11-08 | CODE | REJECT:windows-only | Bigint file identity specifically addresses NTFS; locking design is general. | lidge-jun_opencodex_26 | fix: serialize Lab public-evidence mutation with an OS-held lock and compare Lab file identity with bigint sta |
| fac611ea5b | 2026-11-08 | DOCS | REJECT:docs-only | No platform failure documented. | lidge-jun_opencodex_26 | docs(devlog): plan default-on (opt-out) telemetry and the opencodex.me usage dashboard (#8293) |
| fae0b4cb16 | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | docs(ready): align /readyz contract docs and add subprocess coverage |
| faf70c4ad8 | 2026-08-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(subagents): carry entitlement into the recovery preview (#2509) (#2629) |
| faf946e8bf | 2026-10-01 | CODE | REJECT:windows-only | Canonical path case fix addresses Windows-specific case folding. | lidge-jun_opencodex_26 | fix(command-code): preserve canonical path case in project confinement (#6323) |
| fb0926e6fb | 2026-09-17 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(cursor): prefer observed checkpoint maxTokens as the overflow ceiling (#4816) |
| fb22d055e0 | 2026-10-28 | CODE | REJECT:test-only |  | lidge-jun_opencodex_26 | test: isolate Windows fixture children from the account-wide runtime namespace (#7852) |
| fb2ce7d20a | 2026-09-16 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(update): keep a history-preflight refusal from aborting the update (#4718) [skip ci] |
| fb3c220a66 | 2026-08-02 | DOCS | REJECT:docs-only | No platform failure documented. | lidge-jun_opencodex_26 | docs-site: sync ko/ja/ru/zh-cn locales with expanded English docs, refresh stale version pins |
| fb81e53e96 | 2026-10-29 | CODE | COVERED-NOT-CITED launchctl-domain-probe-errors | cluster member, not cited | coordinator | fix(service): treat headless GUI-domain launchctl 125 as an unreachable domain (#7697) (#7745) |
| fb9287978e | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | build(npm): ship verified native runtimes |
| fbb2fce71e | 2026-07-14 | DUP | DUP | 1f55000b3a | patch-id | test: skip symlink test on Windows without elevated symlink rights (EPERM) |
| fbb5b0216f | 2026-08-28 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(cursor): collapse the picker into umbrella rows routed through the catalog resolver (#2802) |
| fbd96c12f3 | 2026-07-22 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_26 | fix(service): locale-safe sc.exe 1060 detection + tri-state lifecycle guards (#216, #199) |
| fc034c84c7 | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(service): passive `ocx service status --json` and install-method verdict in `ocx status --json` (#7483) |
| fc0816c29a | 2026-11-19 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_26 | fix(windows): recover startup after loopback connect timeouts (#8920) |
| fc0f24a57b | 2026-10-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(cli): carry oocheol's CLI validation and diagnostics fixes (#6429 #6431 #6432 #6433 #6434 #6435 #6437 #643 |
| fc17ac23a1 | 2026-10-29 | CODE | REJECT:test-only |  | lidge-jun_opencodex_26 | test(windows): resolve the atomic-write fixture root before matching cleanup paths (#7945) |
| fc260e9ce5 | 2026-09-14 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(cursor): normalize localized native-shell routing claims |
| fc353ff4f7 | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | perf(go): lock Claude allocation baselines |
| fc446fdf3a | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(route-to): report saved Home native switches and keep route intent off unlinked Homes |
| fc60746431 | 2026-11-07 | CODE | REJECT:test-only |  | lidge-jun_opencodex_26 | fix(tests): pair Windows CLI update plan session (#8228) |
| fc70555f36 | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(responses): preserve outputs missing call ids (#3420) |
| fc74e20261 | 2026-08-29 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_26 | fix(gui): reserve the sidecar hint in lines so the pair stays aligned (#2905) |
| fc91b300b0 | 2026-12-07 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_26 | fix(gui): accept and render ca_unverified Claude Desktop picker status |
| fca2cd7127 | 2026-08-07 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_26 | fix(windows): make the ACL identity boundary testable and machine-readable |
| fca86eb241 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(responses): recover Azure OpenAI opaque reasoning rejections (#5639) |
| fca9cbf4f0 | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(codex): never discard a rotated native-main refresh token on cancel (#6859) |
| fcb337a180 | 2026-08-11 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_26 | fix(windows): preserve ARM64 ACL identity lookup |
| fcbfb16c00 | 2026-10-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(chatgpt): experimental macOS app-server quota-gate shim (split from #5947) (#6361) |
| fcc9e50226 | 2026-08-18 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_26 | feat(windows): count atomic-replace retries so the envelope can be argued from evidence |
| fd0ee5b9d9 | 2026-09-24 | CODE | REF macos-bun-standalone-invalid-signature #87 |  | coordinator | fix(standalone): spawn workers from embedded bundles in compiled binaries |
| fd5ca50fa2 | 2026-08-03 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_26 | ci: close the Windows gap the release gate could still walk through |
| fd5ccab0bb | 2026-09-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(cursor): read-only Private Inference status route for the dashboard (#3247) |
| fd72782fdc | 2026-08-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(antigravity): throttle the lazy expiry scan (CI ubuntu timeout fix) |
| fd7bde96c6 | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(grok): reset-coupon inspection + gated redemption (gRPC-Web, journaled idempotency) (#4306) |
| fd85c8238e | 2026-08-19 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(cursor): add HTTP/1.1 compatibility transport (#1903) |
| fd9d7cb795 | 2026-07-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(hardening): WP6 xai/kimi group + shared openai-chat surface |
| fdad3daeab | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(config): remove owned paths relative to the config root (#8141) |
| fdaf2fbf19 | 2026-07-26 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_26 | fix(gui): keep the locale menu inside the sidebar as locales grow |
| fdc6dd82d9 | 2026-10-28 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_26 | fix(windows): admit local config writer phases after config-root ACL settlement (#7869) |
| fdcf20b74c | 2026-11-10 | CODE | REJECT:inferred without observed platform evidence | shell-pipeline-status-masks-producer-failure | coordinator | fix(link): keep the census reader quiet and bound to the first record (#8431) |
| fe05b0ae2c | 2026-08-29 | CODE | COVERED-NOT-CITED service-versioned-executable-path-stale | cluster member, not cited | coordinator | fix(service): harden stable systemd launcher contracts (#2916) |
| fe063d16ef | 2026-08-28 | MERGE | REJECT:refactor | Merge commit. | lidge-jun_opencodex_26 | Merge pull request #2747 from olddonkey/fix/update-recovery-orphan-cleanup |
| fe1a5ea2cc | 2026-07-15 | CODE | REJECT:windows-only |  | lidge-jun_opencodex_26 | fix(claude): elide blocked-skill bundles on Windows paths — normalize backslashes before basename split |
| fe2b8112f2 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(quota): support Venice USD/DIEM balances and custom provider aliases (#9250) |
| fe8864d678 | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(responses): report spend-ledger storage refusals as local 503s (#6890) |
| fe8fc6fe8f | 2026-08-20 | CODE | REJECT:release-ci |  | lidge-jun_opencodex_26 | ci(windows): give the Windows shards the timeout every other leg already has |
| fe94603725 | 2026-09-07 | CODE | REJECT:ui-only |  | lidge-jun_opencodex_26 | fix(usage): encode custom report identity as a tuple [skip ci] |
| feaf454096 | 2026-09-28 | DOCS | REJECT:docs-only | No platform failure documented. | lidge-jun_opencodex_26 | docs(train): reconcile held work and client guides |
| fec1b0c35b | 2026-07-19 | DOCS | REJECT:docs-only | No platform failure documented. | lidge-jun_opencodex_26 | docs(devlog): roadmap for community PR #152-#159 absorb onto dev |
| fec3add6ce | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | Export bounded request metrics through an opt-in scrape endpoint (#5183) |
| fecb77a913 | 2026-09-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(codex): serialize native-main refresh on the CODEX_HOME claim (rebase of #3112) (#3183) |
| fedbe0a40c | 2026-09-01 | CODE | REJECT:repo-specific | Supervisor configuration differences mentioned in application behavior. | lidge-jun_opencodex_26 | fix(two-plane): declare the machine plane, enable relay, and finish the D1/D2 client side |
| fee6e88cf6 | 2026-09-11 | MERGE | REJECT:refactor | Merge commit. | lidge-jun_opencodex_26 | Merge pull request #4249 from lidge-jun/codex/260911-l4-launchd-repair |
| feea002d72 | 2026-08-08 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(codex): keep doctor probe read-only and dedupe failure wording |
| ff0946764d | 2026-08-01 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(shells): give every background shell an owner, a deadline, and a fenced exit |
| ff130c1832 | 2026-11-14 | CODE | REJECT:test-only |  | lidge-jun_opencodex_26 | test(service): honor managerCascades in the fixture's Windows Part A |
| ff1ac6b8c9 | 2026-09-03 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(providers): add the direct Meta Model API provider (#3321) |
| ff1ce7e8c5 | 2026-10-02 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(chatgpt): close the #6361 review follow-ups (#6412) |
| ff4b0bb4e6 | 2026-08-18 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(devlog): a durable key is a claim its proofs passed, so it is written after them |
| ff524ae635 | 2026-09-09 | CODE | REJECT:repo-specific (dashboard teardown logic) | service-stop-self-terminates-cleanup | coordinator | wp4: fix four reported bugs with no owning pull request (#4058) |
| ff6916abcd | 2026-07-02 | CODE | NEW xdg-open-missing-headless #81 |  | coordinator | fix(platform): Windows/Linux deploy stability — encoding, graceful stop, loopback, spawn hardening |
| ff963b5708 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | docs: capture Desktop model visibility for PR 7769 |
| ff9f9463e1 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | fix(config): read Windows process command lines in process; confirm service restart replacement (#8487) |
| ffa6d0e25e | 2026-08-18 | CODE | REJECT:test-only |  | lidge-jun_opencodex_26 | test(gui): register zcode in the client-list and locale-allowlist suites |
| ffb9782864 | 2026-08-01 | MERGE | REJECT:refactor | Merge commit. | lidge-jun_opencodex_26 | merge(dev): pick up darwin worker OS-join settle |
| fff2b70390 | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | lidge-jun_opencodex_26 | feat(go/storage): port the cleanup policy run flow |

## Pull requests and issues

Totals: 502 rows; REJECT 291, SEE 174, NEW 19, REF 13, COVERED-NOT-CITED 5.

| item | state | disposition | case / note | decided-by | title |
|---|---|---|---|---|---|
| pr #9354 | OPEN | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(agy-acp): map ACP cache/thought usage fields and mid-turn usage_update snapshots |
| pr #9347 | OPEN | REJECT:windows-only |  | gh_lidge-jun_opencodex_00 | fix(windows): allow a slower process snapshot before package updates |
| pr #9346 | MERGED | REJECT:windows-only |  | gh_lidge-jun_opencodex_00 | fix(service): retry a lock directory rename Windows refuses for a moment |
| pr #9342 | OPEN | REJECT:synthetic fixtures only; native OS behavior unverified | darwin-netstat-partial-socket-table | coordinator | fix(darwin): require complete socket tables for listener ownership |
| pr #9341 | MERGED | SEE 0c1530906a | REJECT:docs-only | merge commit | docs(es): translate the one-time record cleanup for a refused start |
| pr #9336 | MERGED | SEE b4d30f5588 | REJECT:no-platform-mechanism | merge commit | fix(update): recognise a Debian package install and name its update command |
| pr #9332 | MERGED | SEE 8dc2dea94d | REJECT:inferred without observed platform evidence | merge commit | fix(service): pace a refused service start instead of restarting it every few seconds |
| pr #9319 | MERGED | SEE 85b9c58e33 | NEW macos-lsof-removable-volume-stall #86 | merge commit | fix(link): prove macOS tunnel ownership from the kernel TCP table |
| pr #9292 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(history): refuse legacy relabels when rollout evidence is incomplete |
| pr #9264 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | Explain unverified Codex journal baselines in ocx doctor |
| pr #9254 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(cli): refuse stale combo edits and renames |
| pr #9252 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(responses): set _admissionPrincipalId after _nativeReasoningRetention snapshot |
| pr #9243 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(xai): collapse repeated Responses text snapshots (carry #9224) |
| pr #9224 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(xai): collapse repeated Responses text snapshots |
| pr #9208 | OPEN | REJECT:ui-only |  | gh_lidge-jun_opencodex_00 | perf(gui): lazy-load non-English locale catalogs and non-Home page routes |
| pr #9194 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(codebuddy): refuse DeepSeek native tool-call markup printed as text |
| pr #9189 | MERGED | SEE d886a6d101 | REJECT:no-platform-mechanism | merge commit | feat(advisor): add external client MCP integration, stability fixes, and 12-locale UI copy (carry #8884) |
| pr #9186 | MERGED | SEE 45db3eeb70 | REJECT:no-platform-mechanism | merge commit | fix(codex): keep the main hard-lock refusal when a pool account refuses the model |
| pr #9183 | MERGED | SEE 83854558dd | REJECT:ui-only | merge commit | fix(desktop): collapse macOS native tray popover on toggle click |
| pr #9175 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(codex): keep the main hard-lock refusal when a pool account refuses the model |
| pr #9131 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | feat(adapters): carry video input where a wire publishes it, refuse it everywhere else |
| pr #9124 | MERGED | SEE 865c04fa89 | REJECT:product-feature | merge commit | feat(desktop): add macOS menu bar-only mode |
| pr #9095 | MERGED | REJECT:windows-only |  | gh_lidge-jun_opencodex_00 | fix(link): give the post-restart relay check room for SSH setup |
| pr #9085 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_00 | fix(service): refuse cleanly when starting an uninstalled service |
| pr #9076 | CLOSED | REJECT:ui-only |  | gh_lidge-jun_opencodex_00 | fix(desktop): collapse macOS native tray popover on toggle click |
| pr #9035 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(codebuddy): refuse DeepSeek native tool-call markup printed as text (#8447) |
| pr #9030 | MERGED | SEE 061e4aca8a | REJECT:inferred without observed platform evidence | merge commit | test(link): use the system BSD stat in the Darwin trust fixture |
| pr #8967 | MERGED | REJECT:test-only |  | gh_lidge-jun_opencodex_00 | test(windows): cover the snapshot refresh-read owner cutoff |
| pr #8965 | MERGED | REJECT:windows-only |  | gh_lidge-jun_opencodex_00 | fix(windows): keep snapshot owner reads inside the enumeration cap |
| pr #8958 | OPEN | REJECT:product-feature |  | gh_lidge-jun_opencodex_00 | feat(claude): add an opt-in command shim on Linux and macOS |
| pr #8944 | MERGED | SEE 24ae9b56f1 | REJECT:release-ci | merge commit | ci: raise the Ubuntu test shard timeout to 20 minutes |
| pr #8940 | CLOSED | REJECT:release-ci |  | gh_lidge-jun_opencodex_00 | ci: allow 18 minutes for measured full Ubuntu suites |
| pr #8929 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | Fix misleading CLI output when Codex refuses a desktop settings change |
| pr #8901 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(xai): name the Privacy Mode fix when xAI refuses a Legacy (no storage) account |
| pr #8884 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_00 | feat(advisor): add external client MCP integration, stability fixes, and 11-locale UI copy |
| pr #8868 | MERGED | SEE bfdb2bc43a | REJECT:no-platform-mechanism | merge commit | fix(auth): refuse Anthropic redirects, keep chat caller restrictions, gate explicit SSH routes |
| pr #8855 | MERGED | SEE 643ca8f844 | NEW linux-proc-tcp-table-unbounded #85 | merge commit | fix(messaging): stream the Linux listener table so a busy host is not refused |
| pr #8822 | MERGED | SEE 3a84020d79 | REJECT:test-only | merge commit | test(config): rerun an uninstall refused by a busy lock in the ownership race test |
| pr #8796 | MERGED | REJECT:repo-specific | Legacy application ownership marker ambiguity under supervisors. | gh_lidge-jun_opencodex_00 | fix(client): refuse a bare OCX_SERVICE=1 client runtime with the re-register advice |
| pr #8791 | MERGED | SEE 595de1e493 | REJECT:test-only | merge commit | test: repair the dev lane=all Windows failures (O7 paths, Messages overflow quarantine) |
| pr #8775 | MERGED | SEE d4a0382cea | REJECT:no-platform-mechanism | merge commit | feat(claude): support the Desktop picker on Linux through the user NSS database |
| pr #8769 | MERGED | SEE 915a5c86c4 | REJECT:windows-only | merge commit | fix: issue sweep 261115 (Qoder lazy MCP, ended OAuth paste, resolve on own Tailscale IP, Windows served runtim |
| pr #8758 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(anthropic): refuse redirects on the usage probe and reset-grant requests |
| pr #8754 | MERGED | SEE c99f8de631 | REJECT:no-platform-mechanism | merge commit | fix(link): refuse route edits during an unfinished removal; scope identity-file texts; close #8694 remedy gaps |
| pr #8750 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(antigravity): rotate to a sibling account when one pooled account is refused or failing |
| pr #8724 | MERGED | SEE 873ec9b3b8 | REJECT:test-only | merge commit | test(link): a POSIX identity-file check on Windows metadata refuses, as it must |
| pr #8718 | MERGED | SEE 450abd02cd | REJECT:no-platform-mechanism | merge commit | fix(link): refuse an identity file in a directory others can write, and correct the missing-key docs |
| pr #8717 | MERGED | SEE 256346356f | DUP | merge commit | ci: give each macOS shard 30 minutes (owner decision) |
| pr #8703 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(devin): rewrite the Claude Code sentences Cognition refuses (#8558) |
| pr #8701 | MERGED | SEE 1ba8deedbe | REJECT:test-only | merge commit | test(link): make the revoke journal unreadable the same way on every platform |
| pr #8693 | MERGED | REJECT:test-only |  | gh_lidge-jun_opencodex_00 | test(link): journal the Codex catalog path exactly as the fixture writes it |
| pr #8654 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(link): the CLI explains journal refusals and unfinished revokes from a truth table; the operation journal  |
| pr #8640 | MERGED | SEE 61dfb8be46 | COVERED sigterm-ignored-needs-kill-escalation | merge commit | fix(link): send SIGKILL to a one-route ssh that ignores SIGTERM, keep a stopped one-route child owned until it |
| pr #8638 | MERGED | SEE de85cf23cd | REJECT:no-platform-mechanism | merge commit | fix(link): operation journal follow-ups: a link kept down (and shown) after an uncertain revoke, durable revok |
| pr #8635 | MERGED | SEE 0c0888bed1 | REJECT:release-ci | merge commit | ci: lint and test ocx-child as a Linux step of the remote-helper job |
| pr #8630 | MERGED | SEE be429e3ae4 | REJECT:release-ci | merge commit | ci: install Rust for the Linux test shards and test-changed |
| pr #8623 | MERGED | SEE 600939db2c | REJECT:product-feature | merge commit | feat(link): journal ocx link add and revoke under an operation id, with --require-ephemeral |
| pr #8611 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(link): refuse a prepared relay body that ends before its declared Content-Length |
| pr #8586 | MERGED | SEE 62ffebbe90 | REJECT:no-platform-mechanism | merge commit | fix(responses): infer phases from terminal snapshot tool work |
| pr #8585 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(combos): reserve output headroom and margin estimates in target admission |
| pr #8578 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(oauth): keep an Anthropic refresh retryable when its first connection is refused |
| pr #8572 | MERGED | SEE 0472cc35d6 | REJECT:docs-only | merge commit | docs(service): scope unknown probes during launchd recovery |
| pr #8569 | MERGED | SEE 180ecc7c5c | COVERED-NOT-CITED keychain-locked-headless | merge commit | fix(claude): never spawn the Claude Keychain lookup synchronously (#8161) |
| pr #8556 | CLOSED | REJECT:test-only |  | gh_lidge-jun_opencodex_00 | test(config): accept a refused uninstall in the concurrent ownership race |
| pr #8530 | MERGED | SEE 7b4b3958d1 | REJECT:no-platform-mechanism | merge commit | fix(link): a refused Child disconnect rolls back, Codex-edited config.toml no longer blocks it, desktop refusa |
| pr #8521 | MERGED | SEE 9336ce8ff0 | REJECT:release-ci | merge commit | ci: run the unsharded macOS control only on its own lane |
| pr #8510 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(codex): refuse the provider-table switch on Codex 0.166+ with paginated openai threads |
| pr #8509 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(link): retry a timed-out or refused-forward Child every minute from the Home |
| pr #8465 | MERGED | SEE 5cb7d65915 | REJECT:release-ci | merge commit | ci: refresh the shared shard durations from Ubuntu and macOS logs |
| pr #8450 | CLOSED | REJECT:test-only |  | gh_lidge-jun_opencodex_00 | test(claude): guard healthz during pending Keychain probes |
| pr #8401 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(sidecars): preserve identities across partial snapshots |
| pr #8385 | MERGED | SEE f1a132eec2 | COVERED-NOT-CITED launchctl-bootout-bootstrap-race | merge commit | fix(service): wait out a manual launchd bootout before reporting failure |
| pr #8374 | MERGED | SEE c813ecc5c3 | REJECT:ui-only | merge commit | fix(gui): explain a refused Remember instead of reporting the admin token unverifiable |
| pr #8369 | MERGED | SEE 28b38f9150 | REJECT:release-ci | merge commit | ci: run heavy Linux jobs on the lidge self-hosted pool for trusted runs |
| pr #8337 | CLOSED | REJECT:correlation observed but causal platform mechanism unproven | macos-security-prompt-securityd-crash | coordinator | Bound Claude Keychain waits without terminating security |
| pr #8327 | MERGED | SEE 80d79b51a4 | REF keychain-locked-headless #87 | merge commit | fix(oauth): stop killing blocked Claude Keychain reads |
| pr #8297 | MERGED | SEE b540300df2 | REJECT:no-platform-mechanism | merge commit | Show passive API-key rate-limit headroom |
| pr #8285 | MERGED | SEE c61e957900 | REJECT:product-specific UI layout | merge commit | fix(desktop,gui): align macOS traffic lights on Sequoia and keep chips rounded in WKWebView |
| pr #8264 | MERGED | SEE 47f9e2dc42 | REJECT:test-only | merge commit | test: quarantine hosted Windows CI failures for 2.98.0 |
| pr #8245 | MERGED | SEE 2c8b3979fe | REJECT:test-only | merge commit | fix(tests): use native homes in launchd fixture |
| pr #8237 | MERGED | SEE f14a2c1045 | REJECT:repo-specific | merge commit | feat(link): add lightweight Rust ocx-child ephemeral Child relay and offline journal |
| pr #8233 | MERGED | SEE 553a6216f3 | REJECT:release-ci | merge commit | fix(ci): rebalance Ubuntu tests across five shards |
| pr #8226 | MERGED | SEE 92e8f87b07 | REJECT:repo-specific | merge commit | fix(tests): use native homes in systemd probe fixtures |
| pr #8197 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(sidecars): replace repeated text-done snapshots |
| pr #8195 | CLOSED | REJECT:release-ci |  | gh_lidge-jun_opencodex_00 | ci: use Linux-specific shard duration weights |
| pr #8136 | MERGED | SEE a98a6bfcae | REJECT:test-only | merge commit | test(diagnostics): fix macOS catalog async fixtures |
| pr #8102 | MERGED | SEE 09b5585807 | REJECT:windows-only | merge commit | fix: refuse links at SQLite store paths on Windows and rebalance CI shards for the new affinity tests |
| pr #8092 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(codex): place round-robin conversations on accounts with quota headroom |
| pr #8076 | MERGED | SEE 7385fc2237 | REJECT:docs-only | merge commit | docs(desktop): add Homebrew Cask installation guide across locales |
| pr #7996 | MERGED | SEE 261131d372 | COVERED-NOT-CITED systemd-service-stop-kills-detached-child | merge commit | fix(update): refuse dashboard restart under a systemd unit OpenCodex does not own |
| pr #7981 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(kiro): keep Advisor requests cloneable for the retry snapshot |
| pr #7970 | MERGED | REJECT:windows-only |  | gh_lidge-jun_opencodex_00 | fix(windows): snapshot ACL failure diagnostics |
| pr #7957 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | perf(responses): count snapshot text bytes incrementally |
| pr #7926 | MERGED | SEE 9c33e4658b | REJECT:release-ci | merge commit | ci(macos): split suite across four weighted shards |
| pr #7923 | MERGED | SEE b16bc0978b | REJECT:windows-only | merge commit | ci(windows): refresh shard weights and restore job-time headroom |
| pr #7914 | MERGED | SEE be6b6b9556 | COVERED-NOT-CITED macos-temp-path-realpath-alias | merge commit | test: fix config-root seed and macOS history-probe fixtures after #7903/#7900 |
| pr #7901 | MERGED | SEE 6ed7d6e487 | REJECT:unverified hardlink realpath assertion | merge commit | test: copy macOS bundle binary in remote workspace fixture |
| pr #7900 | MERGED | SEE e7778fe7d2 | COVERED macos-bash32-empty-array-nounset | merge commit | fix(ci): keep the bun install retry working on macOS bash 3.2 |
| pr #7851 | MERGED | SEE 7a1565bb96 | REJECT:no-platform-mechanism | merge commit | fix(cli): recheck live ownership before journal recovery |
| pr #7793 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(config): distinguish object and array snapshot identities |
| pr #7758 | MERGED | SEE c0014da53f | REJECT:no-platform-mechanism | merge commit | fix(codex): validate macOS app trust at execution boundaries |
| pr #7745 | MERGED | SEE fb81e53e96 | COVERED-NOT-CITED launchctl-domain-probe-errors | merge commit | fix(service): treat headless GUI-domain launchctl 125 as an unreachable domain (#7697) |
| pr #7710 | CLOSED | REF launchctl-domain-probe-errors #96 |  | coordinator | [WRONG BRANCH] fix(service): treat launchctl 125 on the GUI domain as an unreachable domain (#7697) |
| pr #7707 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | feat(sync): ocx sync --expect-link / --expect-hub-key refuses a different Home (#7694) |
| pr #7675 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | perf(responses): coalesce queued thought-signature snapshot writes |
| pr #7666 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(quota): bound snapshot persistence under sustained updates |
| pr #7650 | MERGED | REJECT:ui-only |  | gh_lidge-jun_opencodex_00 | fix(gui): cancel Remote Link sheet focus work (#7611) |
| pr #7646 | MERGED | REJECT:docs-only |  | gh_lidge-jun_opencodex_00 | docs: translate Mistral and OpenGateway provider behavior across locales |
| pr #7577 | MERGED | REJECT:windows-only |  | gh_lidge-jun_opencodex_00 | fix(codex): refuse uncertain prefix-local Node observations |
| pr #7527 | MERGED | REJECT:windows-only |  | gh_lidge-jun_opencodex_00 | fix(coding-agent): launch native Windows CLIs and refuse empty-arg-dropping dispatchers |
| pr #7521 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(qoder): refuse echoed tool replay envelopes |
| pr #7520 | MERGED | SEE 5f7f7db576 | REJECT:inferred without observed platform evidence | merge commit | fix(messaging): reject macOS ACL-exposed state |
| pr #7502 | MERGED | SEE bf4eb12096 | REJECT:test-only | merge commit | test(server): expect the platform's exit signal for a replacement that ignores SIGTERM |
| pr #7496 | MERGED | SEE f20afd9f09 | REJECT:windows-only | merge commit | fix(link): refuse Windows Children with a Hub-mode pointer and explain existing ones |
| pr #7470 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(auth): refuse Codex runtime AgentAssertion auth and scope dual_header assertions to Direct |
| pr #7408 | MERGED | SEE eb4bf96700 | REJECT:repo-specific | merge commit | fix(codex): pin Windows shim refresh identities on Linux and record the bypass-token cold-spawn disposition |
| pr #7359 | MERGED | SEE ee3ad33f9b | REJECT:test-only | merge commit | test(temp): let the final-EPERM quarantine see through Windows 8.3 TEMP aliases |
| pr #7336 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(usage): a leg refused before any send does not make the row unreported |
| pr #7286 | MERGED | SEE db2cf95e0e | REJECT:no-platform-mechanism | merge commit | feat(codex): opt-in OS desktop notification for low-quota protection |
| pr #7270 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_00 | feat(chatgpt): add opt-in macOS cloud-network relay |
| pr #7253 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_00 | fix(routing): price refused-then-served rows in routing analytics |
| pr #7241 | MERGED | SEE a7d3be1afe | COVERED-NOT-CITED macos-temp-path-realpath-alias | merge commit | fix(ci): preserve import cycles through macOS path aliases |
| pr #7233 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(usage): price refused-then-served rows and keep client cancels unknown |
| pr #7200 | CLOSED | REF launchctl-bootout-bootstrap-race #96 |  | coordinator | fix(service): wait out the evicted launchd job before repair bootstraps |
| pr #7187 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(combos): say a turn was refused locally when no combo target can fit it |
| pr #7180 | MERGED | SEE 041241a19e | REJECT:test-only | merge commit | test(claude): end the linger upload pump when the socket closes |
| pr #7166 | MERGED | SEE 973204b521 | REJECT:product-feature | merge commit | feat(claude-cli): refuse launches when the Claude subscription is exhausted (carry #6566) |
| pr #7145 | MERGED | SEE a738a5ee73 | COVERED-NOT-CITED keychain-locked-headless | merge commit | fix(oauth): recover Muse Keychain login and preserve actionable errors |
| pr #7142 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(cli): refuse uncertain ownership before publishing sibling runtime |
| pr #7133 | MERGED | SEE b43f931465 | COVERED-NOT-CITED pid-reuse-stale-process-identity | merge commit | fix(service): bind Linux health sentinel recovery to pidfd |
| pr #7119 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(cli): refuse uncertain ownership before publishing sibling runtime |
| pr #7116 | CLOSED | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | fix(client): treat connected client as ensure success and inject OPENCODEX_API_AUTH_TOKEN on macOS |
| pr #7078 | MERGED | SEE 79df0c9bb3 | REJECT:inferred without observed platform evidence | merge commit | fix(update): dashboard update restarts through launchd/systemd before an unsupervised fallback (#7043) |
| pr #7074 | MERGED | SEE b54a21cde3 | REJECT:inferred without observed platform evidence | merge commit | fix(update): recover through launchd/systemd before an unsupervised fallback (#7043) |
| pr #7062 | MERGED | SEE 94fa715df6 | REJECT:no-platform-mechanism | merge commit | fix(kiro): accept authorized social device grants and quarantine desktop Bad credentials (#7053, #7054) |
| pr #7061 | MERGED | SEE 16d36fb927 | REJECT:inferred without observed platform evidence | merge commit | fix(codex): preserve shim ownership across APFS reboots |
| pr #7052 | MERGED | SEE daf323de26 | REJECT:release-ci | merge commit | ci: run only the fast ubuntu subset on PRs; cross-platform matrix on push to dev/main |
| pr #7035 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(codex): serve the in-flight token when a native main save is refused |
| pr #7033 | MERGED | SEE 31cd723414 | REJECT:inferred without observed platform evidence | merge commit | fix(desktop): credit smd-submitted Start at Login job on macOS (#7019) |
| pr #7011 | MERGED | SEE bf57900f55 | REJECT:refactor | merge commit | fix(service,codex): recognize Desktop supervision on Windows and discover the Codex app CLI on macOS |
| pr #6997 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(responses): retry and fail over a pooled Codex turn the upstream refuses before any output (#6969) |
| pr #6985 | CLOSED | REJECT:release-ci |  | gh_lidge-jun_opencodex_01 | fix(ci): give macOS shards bounded whole-job headroom (#6978) |
| pr #6983 | MERGED | SEE 03a9d31544 | REJECT:release-ci | merge commit | ci(macos): split the macOS suite into three shards under the same 20-minute cap |
| pr #6965 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_01 | fix(claude): reject unverified picker metadata snapshots |
| pr #6918 | MERGED | SEE 19c71a5f02 | REJECT:no-platform-mechanism | merge commit | fix(logs): refuse upstream diagnostics that repeat a sent credential |
| pr #6863 | MERGED | REJECT:windows-only |  | gh_lidge-jun_opencodex_01 | test(cli): give cold Windows bun.exe probes room inside the spawn budget |
| pr #6861 | MERGED | SEE a47a1b52a9 | REJECT:test-only | merge commit | test(temp): quarantine a final Windows EPERM instead of failing the case |
| pr #6829 | MERGED | SEE e6950e03b4 | REJECT:no-platform-mechanism | merge commit | fix(responses): reclaim spill headroom before refusing a continuation |
| pr #6809 | MERGED | SEE 63d87f6370 | REJECT:no-platform-mechanism | merge commit | fix(cli): refuse to compete with a Desktop-supervised runtime in service, update, start and stop |
| pr #6774 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_01 | fix(codex): serialize config writes and bind recovery to locked journal |
| pr #6725 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_01 | fix(claude): close refused picker uploads and keep early replies intact |
| pr #6686 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(lifecycle): retryable restart-drain code and quiet journal no-op recovery |
| pr #6679 | MERGED | SEE 66a5c9fd9e | COVERED xdg-config-home-overrides-home | merge commit | fix(service): credit Linux desktop Start at Login as restart protection in doctor |
| pr #6649 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix: update restart with stale service record; silent journal no-op recovery |
| pr #6626 | MERGED | SEE bdcfa23576 | REJECT:docs-only | merge commit | docs(service): translate the busy-lease guidance on every locale page |
| pr #6583 | MERGED | SEE 584b92a53c | REJECT:test-only | merge commit | test(layout): compact the test-layout fixture to restore ratchet headroom |
| pr #6579 | MERGED | SEE a6bc60816c | REJECT:ui-only | merge commit | feat(gui): icon theme switch sharing a row with the zoom stepper |
| pr #6538 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(spend): refuse unbooked dispatches under applicable ceilings |
| pr #6458 | CLOSED | REJECT:ui-only |  | gh_lidge-jun_opencodex_01 | feat(gui): add Brazilian Portuguese (pt-BR) dashboard locale |
| pr #6419 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(claude): rebuild a CLI picker snapshot whose rows no longer decode |
| pr #6411 | MERGED | SEE 665e2bc15b | COVERED-NOT-CITED macos-temp-path-realpath-alias | merge commit | test(config): canonicalize the owner-registry ACL test root (macOS) |
| pr #6398 | MERGED | SEE 4448e98a60 | REJECT:inferred without observed platform evidence | merge commit | fix(spend): name the refused ledger file and condition, warn on synced state directories |
| pr #6393 | MERGED | SEE 0202cc68e8 | REJECT:inferred without observed platform evidence | merge commit | fix(codex): exclude macOS Electron helpers from client diagnostics (carry #6296) |
| pr #6391 | MERGED | SEE 8a3a7762fe | REJECT:windows-only | merge commit | fix(service): tolerate locale dates in Windows service wrappers (carry #6298) |
| pr #6361 | MERGED | SEE fcbfb16c00 | REJECT:no-platform-mechanism | merge commit | feat(chatgpt): experimental macOS app-server quota-gate shim (split from #5947) |
| pr #6360 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | perf(responses): reuse measured entry strings for the state snapshot |
| pr #6335 | CLOSED | REJECT:ui-only |  | gh_lidge-jun_opencodex_01 | feat(desktop): remember page zoom and add a sidebar zoom control on macOS and Linux |
| pr #6298 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_01 | fix(service): tolerate locale dates in Windows service wrappers |
| pr #6296 | CLOSED | REJECT:inferred without observed platform evidence | macos-ps-comm-args-truncates-spaced-path | coordinator | fix(codex): exclude macOS Electron helpers from client diagnostics |
| pr #6286 | MERGED | SEE e5705866b6 | REJECT:no-platform-mechanism | merge commit | fix: packaged macOS startup probes and desktop ownership safety |
| pr #6273 | MERGED | SEE 569e3e7dae | REJECT:refactor | merge commit | [WRONG BRANCH] release: carry the macOS keyring signing fix to main |
| pr #6272 | MERGED | SEE 0cdf0f1f64 | REJECT:refactor | merge commit | [WRONG BRANCH] release: carry the macOS keyring signing fix to preview |
| pr #6271 | MERGED | SEE 11782eedc3 | REF macos-nested-code-signing #87 | merge commit | fix(release): sign the packaged macOS keyring addons before notarization |
| pr #6264 | MERGED | SEE d4480b7a4b | REJECT:release-ci | merge commit | ci: run the Linux package E2E on pull requests only for packaging inputs |
| pr #6256 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(service): recognize macOS desktop startup and supervise bundled probe (#6222) |
| pr #6206 | CLOSED | REJECT:docs-only |  | gh_lidge-jun_opencodex_01 | docs(plan): define supported macOS quota admission |
| pr #6205 | MERGED | SEE 7f6b5b7389 | REJECT:product-feature | merge commit | fix(config): surface why macOS proxy "auto" refuses (exception shapes, SOCKS-only) |
| pr #6192 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | Antigravity 403 verify-account quarantine with needs-reauth(verify) marking |
| pr #6163 | CLOSED | NEW macos-hardened-runtime-extracted-addon-team-id #95 |  | coordinator | fix(desktop): load the keychain binding in the bundled ocx sidecar |
| pr #6124 | MERGED | SEE 296f0cee75 | REJECT:refactor | merge commit | Release train 4: clients/proxy lane (JEV notes, memory routing, macOS proxy, Kilo, Factory Droid, test recipe) |
| pr #6111 | CLOSED | REJECT:inferred without observed platform evidence | macos-system-proxy-env | coordinator | feat(proxy): opt-in macOS system proxy discovery for proxy auto |
| pr #6066 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | Merge train round 3 B5: GLM summary budget, skills catalog snapshots, Command Code 429 wait, remote session do |
| pr #6052 | MERGED | SEE f764765c64 | REJECT:windows-only | merge commit | fix: release 2.68.0 blockers and bring the menu bar patches to the Windows/Linux tray |
| pr #6037 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_01 | fix(update): avoid PATH lookup for systemd-run |
| pr #6027 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_01 | feat(prompt): snapshot skills catalog per session to preserve prompt cache |
| pr #6023 | CLOSED | NEW macos-acl-display-names-not-uid #88 |  | coordinator | fix(plugins): bind macOS ACL root trust to verified UID instead of a record name |
| pr #6012 | MERGED | SEE 2a3cfa5abe | REJECT:test fixture does not establish OS behavior | merge commit | fix(plugins): accept harmless macOS ACLs on trusted ancestors |
| pr #5967 | MERGED | SEE 6581b561a7 | REJECT:no-platform-mechanism | merge commit | fix(kiro): keep usage evidence across restart and refuse ARN-less probes |
| pr #5957 | MERGED | SEE 8258ef8075 | REJECT:test-only | merge commit | test(update): run the Linux mise launcher cases on POSIX hosts only |
| pr #5921 | MERGED | SEE 7ea48b9827 | REJECT:no-platform-mechanism | merge commit | fix(desktop): reload the widget after the app writes a changed snapshot |
| pr #5908 | MERGED | SEE 45ffcdc093 | REJECT:refactor | merge commit | fix: bug-PR merge train batch 4 (#5824 adaptive thinking display, #5750 Linux updater scope) |
| pr #5893 | CLOSED | REJECT:inferred without observed platform evidence | macos-system-proxy-env | coordinator | feat(proxy): macOS system proxy auto-discovery |
| pr #5888 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_01 | fix(cli): report refused Codex shim installation as failure |
| pr #5789 | MERGED | SEE 076ce7d258 | COVERED-NOT-CITED service-versioned-executable-path-stale | merge commit | fix(service): pin launchd to package-local Bun/CLI to avoid PATH-launcher hijack |
| pr #5766 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_01 | fix(scripts): refuse installing repo hooks into configured shared core.hooksPath |
| pr #5742 | MERGED | SEE dd7cb695a9 | REJECT:inferred without observed platform evidence | merge commit | fix(desktop,gui): bundle L5 — macOS reopen, hidden-window polling, Hermes affinity, web-search Off, quota bar |
| pr #5737 | MERGED | SEE 742ee168e4 | REJECT:no-platform-mechanism | merge commit | fix(desktop): make Cmd/Ctrl +/-/0 zoom the app window on every platform |
| pr #5735 | CLOSED | REJECT:ui-only |  | gh_lidge-jun_opencodex_01 | fix(desktop): reopen the dashboard from the macOS app icon |
| pr #5715 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(combo): refuse first dispatch when send budget is exhausted |
| pr #5682 | MERGED | SEE 7f8d5380bf | REF macos-bun-standalone-invalid-signature #87 | merge commit | fix(desktop,cli): bundle lane G — sidecar signing, restart warning, probe ceilings, hidden autostart, mise upd |
| pr #5680 | MERGED | SEE aa2406b965 | REJECT:no-platform-mechanism | merge commit | fix(codex): bundle lane D — Codex home and WSL runtime discovery, integration status, quota locks, discovery s |
| pr #5678 | MERGED | SEE 9d1fa87570 | REJECT:windows-only | merge commit | fix(claude): bundle lane C — routed windows with compact, picker descriptions, launchd levers, passthrough too |
| pr #5647 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(catalog): bind model discovery's token and destination to one snapshot |
| pr #5622 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(system-env): refresh and drop the launchd levers opencodex owns |
| pr #5615 | MERGED | SEE a6dae0ecb7 | REJECT:docs-only | merge commit | docs: fix stale docs links, check them at build time, and bring the desktop guides and locales current |
| pr #5579 | MERGED | SEE 53fa324025 | REJECT:no-platform-mechanism | merge commit | fix(codex): re-pin the upstream model snapshot to openai/codex 6cfe29984 |
| pr #5567 | MERGED | SEE ab5398b0fc | REJECT:release-ci | merge commit | ci: scope macOS, Rust and app-bundle jobs to the shipping boundary |
| pr #5559 | CLOSED | REF macos-bun-standalone-invalid-signature #87 |  | coordinator | fix(desktop): ad-hoc sign bun sidecar on macOS after prepare |
| pr #5526 | MERGED | SEE 482a3e0b6b | DUP | merge commit | fix(release): support preview MSI and universal macOS packaging |
| pr #5524 | MERGED | SEE b7301579a7 | REJECT:refactor | merge commit | [WRONG BRANCH] release: enable Linux package diagnostics on main |
| pr #5523 | MERGED | SEE c9c1d9940e | REJECT:refactor | merge commit | [WRONG BRANCH] release: enable Linux package diagnostics on preview |
| pr #5522 | MERGED | SEE c37f4f5f43 | DUP | merge commit | ci(release): expose Linux bundler diagnostics |
| pr #5520 | MERGED | SEE 2dec4be4fd | REJECT:release-ci | merge commit | ci: bound ordinary macOS shard process lifetimes |
| pr #5511 | MERGED | SEE 4e22ea6997 | REJECT:no-platform-mechanism | merge commit | [WRONG BRANCH] release: promote native macOS tray candidate to preview 2.61.0 |
| pr #5510 | MERGED | SEE e45692f8d8 | REJECT:refactor | merge commit | [WRONG BRANCH] release: promote native macOS tray candidate to main 2.61.0 |
| pr #5507 | MERGED | SEE 74490eee36 | REJECT:no-platform-mechanism | merge commit | fix(cursor): consolidate quarantine and replay allocation fixes |
| pr #5502 | CLOSED | REJECT:test-only |  | gh_lidge-jun_opencodex_01 | test(desktop): add Linux packaged app E2E |
| pr #5490 | MERGED | SEE 6c2f7676dc | REJECT:product-feature | merge commit | feat(desktop): native macOS usage panel and release regression fixes |
| pr #5483 | CLOSED | COVERED-NOT-CITED bun-spawnsync-timeout-hang | cluster member, not cited | coordinator | ci: root macOS test discovery and diagnose silent process waits |
| pr #5476 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(cursor): combine envelope-echo diagnostics retention with bounded reasoning quarantine |
| pr #5446 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(responses): refuse ambiguous OpenCode Go resets |
| pr #5423 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(retries): refuse transient 5xx after an operator-authorized reset replacement |
| pr #5415 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(routing): isolate policy retry body snapshot |
| pr #5402 | MERGED | SEE 24b6a7f6f9 | REJECT:test-only | merge commit | test(server): stop paying for eight route snapshots in the #848 provenance test |
| pr #5391 | MERGED | SEE d7ab63a4d9 | REJECT:release-ci | merge commit | feat(desktop): dual Linux updater targets and the installed-artifact release gate |
| pr #5353 | MERGED | SEE 64b0eca2b0 | REJECT:test-only | merge commit | test(release): locate the signing keychain steps by what they run |
| pr #5322 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_01 | fix(security): refuse plaintext remote hub origins and harden credential-file modes |
| pr #5314 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(adapters): strip the refused web_search fields on direct Meta for every Muse id |
| pr #5309 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_01 | feat(release): desktop packaging (DMG/MSI/AppImage/deb), signed updater, docs (desktop stack 5/5) |
| pr #5299 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_01 | feat(desktop): bundle WidgetKit appex into the Tauri app, Rust snapshot writer, retire Swift menu bar (desktop |
| pr #5284 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_01 | fix(integrations): refuse unsafe TOML integers instead of rewriting them rounded |
| pr #5234 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(oauth): require dashboard consent before Meta Muse keychain import |
| pr #5196 | MERGED | SEE 38a5ab9fc4 | REJECT:no-platform-mechanism | merge commit | feat(macos): menu bar companion + widget, with CodexBar-style usage monitor integrated into Usage |
| pr #5170 | MERGED | REJECT:test-only |  | gh_lidge-jun_opencodex_01 | test(devin): assert which error the refused send raises and what the caller sees |
| pr #5160 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_01 | feat(macos): bring CodexBar-style usage visibility to OpenCodex |
| pr #5157 | MERGED | SEE 4067004414 | REJECT:no-platform-mechanism | merge commit | feat(spend): require one writer lease per state directory for the spend journal |
| pr #5137 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(codex): refuse provider-table transitions that strand paginated openai threads |
| pr #5133 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(cursor): persist and enforce tool-suspended checkpoint snapshots |
| pr #5130 | MERGED | SEE acd43bf442 | REJECT:no-platform-mechanism | merge commit | fix(responses): refuse a continuation whose task scope does not match |
| pr #5105 | MERGED | REJECT:release-ci |  | gh_lidge-jun_opencodex_01 | fix(ci): defuse bot-authored mentions at punctuation and Markdown boundaries |
| pr #5028 | MERGED | SEE 89b7d880d9 | REJECT:release-ci | merge commit | ci(macos): size the unsharded control budget to its measured duration |
| pr #5020 | MERGED | SEE 88249ed750 | REJECT:ui-only | merge commit | fix(gui): complete the native-main namespace for the Vietnamese locale |
| pr #4968 | MERGED | SEE 277291f43b | REJECT:no-platform-mechanism | merge commit | fix(codex): refuse Reserve turns the Desktop authless opt-in cannot serve |
| pr #4931 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(openai-chat): bound reasoning_details snapshots and account them to TranslatorBudget |
| pr #4910 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | feat(codex): attest the selected CLI installation from the launch snapshot |
| pr #4887 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_01 | fix(codebuddy): refuse DSML scaffold with a bare tool name |
| pr #4839 | CLOSED | REJECT:test-only |  | gh_lidge-jun_opencodex_01 | diagnostic: parity probe for the macOS shard 1 wedge (not for merge) |
| pr #4830 | MERGED | REJECT:windows-only |  | gh_lidge-jun_opencodex_02 | test(budget): give a Windows child spawn the cold-start headroom it measures |
| pr #4815 | MERGED | SEE f4b52eebc0 | REJECT:repo-specific | merge commit | fix(cursor): quarantine textual TOOL_CALL markers off the text channel |
| pr #4798 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_02 | fix(retry): refuse ambiguous reset replay without inviting a client retry (#4741) |
| pr #4777 | MERGED | SEE 44392b56aa | REJECT:refactor | merge commit | [WRONG BRANCH] fix(responses): refuse an account change that would orphan an uploaded file (#4710) |
| pr #4776 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | fix(codebuddy): refuse leaked vendor tool-call scaffolding (#4596) |
| pr #4769 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | [WRONG BRANCH] fix(responses): refuse a combo failover that cannot replay mandatory reasoning (#4696) |
| pr #4767 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | fix(responses): refuse an account move that carries an uploaded file (#4710) |
| pr #4750 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | [WRONG BRANCH] fix(combos): reserve output headroom before a combo fallback |
| pr #4747 | MERGED | REJECT:test-only |  | gh_lidge-jun_opencodex_02 | fix(tests): refuse removals that reach a protected home (#4705) |
| pr #4732 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_02 | perf(core): cache static registry model lookups and eliminate snapshot traversal allocations |
| pr #4713 | MERGED | REJECT:ui-only |  | gh_lidge-jun_opencodex_02 | feat(gui): carry usage chart accessibility from archived PR #3982 |
| pr #4664 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | fix(combos): reserve output headroom before fallback |
| pr #4657 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | fix(server): name the ceiling that refused, and let an operator see and clear one root (#4546) |
| pr #4639 | MERGED | SEE c3106e3eed | REJECT:no-platform-mechanism | merge commit | fix(codex): stop retrying a doomed pool credential refresh, and say it was local (#4546) |
| pr #4627 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | fix(codebuddy): refuse leaked DSML scaffolding |
| pr #4562 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | [agent] fix: refuse lossy media conversion at the final adapter boundary |
| pr #4545 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(cli): refuse an in-place restart through a different-version CLI (carries #4529) |
| pr #4488 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | feat(reasoning): derive routed effort ladders from models.dev and replay a refused rung |
| pr #4476 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(cli): bind hub status credentials to connection snapshots |
| pr #4411 | MERGED | SEE 2d3c05fa9e | REJECT:no-platform-mechanism | merge commit | fix(codex): refresh the catalog when paginated history refuses injection |
| pr #4409 | CLOSED | REJECT:duplicate |  | gh_lidge-jun_opencodex_02 | feat(reasoning): derive routed effort ladders from models.dev and replay a refused rung |
| pr #4382 | CLOSED | REJECT:duplicate |  | gh_lidge-jun_opencodex_02 | fix(cli): bind hub status credentials to connection snapshots |
| pr #4371 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | feat: add journaled Cline CLI integration and catalog sync |
| pr #4368 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | fix(codex): stop a refused Codex account from winning the next pick |
| pr #4313 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(history): refuse external writes to paginated Codex rollouts |
| pr #4306 | MERGED | SEE fd7bde96c6 | REJECT:no-platform-mechanism | merge commit | feat(grok): reset-coupon inspection + gated redemption (gRPC-Web, journaled idempotency) |
| pr #4299 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | feat(oauth): model-family aware quota headroom ranking and failover |
| pr #4254 | MERGED | SEE 6d8ed37ad2 | REJECT:refactor | merge commit | docs(remote-hub): the one-port hub recipe, invite flow, and launchd semantics (en+ko, skill) |
| pr #4249 | MERGED | SEE fee6e88cf6 | REJECT:refactor | merge commit | fix(service): macOS repair no longer evicts a healthy launchd job, and verifies the one it loads |
| pr #4247 | MERGED | SEE b550d24e10 | REJECT:refactor | merge commit | docs(i18n): make the remote hub guide runnable in every locale |
| pr #4241 | MERGED | SEE 09e99eb357 | REJECT:refactor | merge commit | docs(remote-hub): make the setup runnable on a fresh config and close the macOS data plane |
| pr #4240 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(client): refuse a hub catalog the local Codex CLI cannot parse |
| pr #4234 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | fix(qoder): refuse vendor CLI scaffolding in routed output |
| pr #4227 | MERGED | NEW atomic-rename-replaces-file-ownership #89 |  | coordinator | fix(integrations): refuse a write that would take a config file from its owner |
| pr #4164 | MERGED | SEE 95a3f6a595 | REJECT:refactor | merge commit | fix(service): recover a stale launchd job with bootout before load |
| pr #4067 | MERGED | SEE 8026405d9a | REJECT:product-feature | merge commit | wp7: report the actual reason a proxy refused to stop |
| pr #4006 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(codex): preserve settings when journal injection hashes are missing |
| pr #3970 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(codex): serialize auto-redeem journal reservation and settlement |
| pr #3912 | CLOSED | REJECT:duplicate |  | gh_lidge-jun_opencodex_02 | fix(codex): serialize reset-credit auto-redeem journal updates |
| pr #3875 | MERGED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_02 | fix(service): add safe nonblocking startup-health snapshots |
| pr #3869 | MERGED | SEE 0719457d16 | REJECT:refactor | merge commit | fix(providers): refuse keychain restore across provider ownership (carry #3845) |
| pr #3845 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(providers): refuse keychain restore across provider ownership |
| pr #3727 | MERGED | SEE af344a28ea | REJECT:refactor | merge commit | ci(macos): isolate canonical serial tests with a bounded harness |
| pr #3726 | MERGED | SEE 85ecde86cf | REJECT:test-only | merge commit | ci(macos): honor canonical serial test isolation |
| pr #3669 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_02 | fix(integrations): refuse lossy TOML date rewrites |
| pr #3648 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_02 | docs(test): add Windows failure baseline (pre-stabilization snapshot) and issue drafts |
| pr #3616 | MERGED | SEE 4e2246c327 | COVERED-NOT-CITED service-versioned-executable-path-stale | merge commit | fix(service): carry stable launchd launcher ownership (#3554) |
| pr #3554 | CLOSED | COVERED-NOT-CITED service-versioned-executable-path-stale | cluster member, not cited | coordinator | fix(service): bake the stable ocx launcher into the launchd plist |
| pr #3540 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(integrations): reconcile journal deletion cleanup (carry of #3484) |
| pr #3534 | MERGED | SEE 6d96391655 | REJECT:docs-only | merge commit | docs(layout): closeout for the tests/ domain layout and macOS shard (#3497) |
| pr #3501 | MERGED | SEE 4cacdfbb6d | REJECT:release-ci | merge commit | ci(macos): shard the macOS suite 2-way and keep the unsharded control on dispatch (#3497) |
| pr #3484 | CLOSED | REJECT:duplicate |  | gh_lidge-jun_opencodex_02 | fix(integrations): reconcile journal deletion cleanup |
| pr #3477 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | feat(integrations): let an operator delete one rollback journal entry |
| pr #3437 | MERGED | SEE 5364ce01d2 | REJECT:product-feature | merge commit | feat(meta-muse): accept a pasted Muse Code key on Windows and Linux |
| pr #3215 | MERGED | SEE f84dbf91e4 | COVERED-NOT-CITED keychain-locked-headless | merge commit | fix(ci): declare the provider keychain capability and refresh the Cursor seed count |
| pr #3210 | MERGED | SEE 941cb45b6b | REJECT:product-feature | merge commit | feat(providers): opt-in OS keychain storage for provider API keys (#1221) |
| pr #3142 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | feat(responses): refuse oversized outbound bodies before dispatch |
| pr #3113 | MERGED | REJECT:ui-only |  | gh_lidge-jun_opencodex_02 | fix(gui): give restore focus somewhere to land when its trigger is gone |
| pr #3061 | CLOSED | REJECT:test-only |  | gh_lidge-jun_opencodex_02 | test(shutdown): give the launcher startup wait room on a loaded runner |
| pr #3050 | MERGED | REJECT:ui-only |  | gh_lidge-jun_opencodex_02 | fix(gui): stop the rollback journal from flooding the Integrations page |
| pr #3044 | MERGED | SEE e5d5886690 | REJECT:windows-only | merge commit | fix(windows): drain response spill publications before shutdown snapshot |
| pr #2980 | MERGED | SEE 9cd4e4b8ef | REJECT:docs-only | merge commit | docs: correct Kiro pooling, combo strategies, and undocumented config in every locale |
| pr #2925 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_02 | Windows (zh-CN): pair zh/ja locales with their code pages, make the localized task-not-found probe decisive, s |
| pr #2916 | MERGED | SEE fe05b0ae2c | COVERED-NOT-CITED service-versioned-executable-path-stale | merge commit | fix(service): harden stable systemd launcher contracts |
| pr #2909 | MERGED | SEE 4ec1cc9585 | REF service-versioned-executable-path-stale #80 | merge commit | fix(service): launch the systemd unit through the stable ocx executable |
| pr #2878 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | feat(oauth): choose the account with known headroom before dispatch |
| pr #2869 | MERGED | SEE 8d1dc1f5d7 | REJECT:inferred without observed platform evidence | merge commit | fix(systemd): support CentOS 7 service management |
| pr #2867 | CLOSED | NEW systemctl-value-unsupported-old-systemd #89 |  | coordinator | fix(service): support systemd 219 install cleanup |
| pr #2789 | MERGED | SEE 9232df0e6a | REJECT:release-ci | merge commit | feat(hardening): phase 6 — key rotation, adversarial gates, seven-locale docs |
| pr #2746 | MERGED | SEE 802f04adc8 | REJECT:refactor | merge commit | docs: stop shipping locale pages that contradict the code |
| pr #2736 | MERGED | SEE 06fa6801d9 | REJECT:refactor | merge commit | docs(devlog): close macOS restart repair |
| pr #2735 | MERGED | SEE 056d2996bc | REJECT:refactor | merge commit | fix(scripts): restart proxy without setsid on macOS |
| pr #2708 | MERGED | SEE ab63ded894 | REJECT:refactor | merge commit | docs: base prompt variants and commit attribution, in five locales |
| pr #2682 | MERGED | SEE 94b5d947d8 | REJECT:refactor | merge commit | docs(codex): document the prompt-layer panel in eight locales |
| pr #2653 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | fix(cursor): quarantine catalog models whose runs always fail upstream |
| pr #2651 | MERGED | SEE 58f5a294e6 | REJECT:refactor | merge commit | fix(cursor): gap program stack (gap-2..gap-9) — catalog suppression, checkpoints, quarantine, ultra mode, diag |
| pr #2632 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(server): refuse requests after the package tree is replaced under a live proxy (#2459) |
| pr #2525 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | feat: Antigravity safeguards (canonical destinations, strict affinity, snapshot pairing, TLS profile, and URI  |
| pr #2500 | MERGED | SEE 43227ac070 | REJECT:no-platform-mechanism | merge commit | fix(responses): reject malformed selector namespaces and re-harden skipped snapshots |
| pr #2476 | MERGED | SEE 02c302a547 | REJECT:no-platform-mechanism | merge commit | fix(responses): stop rewriting an unchanged snapshot every two seconds |
| pr #2205 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(codex): refresh journaled injection ownership |
| pr #2167 | MERGED | SEE c5fc969385 | REJECT:refactor | merge commit | fix(codex): stop the background main refresh from retracting a reauth quarantine (#327) |
| pr #1816 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_02 | fix(service): fail closed on systemctl probe errors |
| pr #1696 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | fix(responses): refuse input that cannot fit the model context window |
| pr #1609 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(config): harden preserved rollback snapshots |
| pr #1575 | MERGED | SEE be3597ff2d | REJECT:refactor | merge commit | test(native-profile): bound hosted macOS busy-probe case |
| pr #1538 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(codex): bind prompt journal recovery paths |
| pr #1531 | MERGED | SEE 4e0ffb2cbe | REJECT:no-platform-mechanism | merge commit | fix(openai-chat): refuse to emit an unnamed streamed tool call |
| pr #1457 | MERGED | REJECT:test-only |  | gh_lidge-jun_opencodex_02 | test(cli): add focused dispatch behavior tests |
| pr #1452 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_02 | fix(windows): preserve ARM64 ACL identity lookup |
| pr #1412 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_02 | fix(responses): refuse oversized input and stop compounding replayed history |
| pr #1362 | MERGED | SEE 98b29ce7c8 | REJECT:refactor | merge commit | fix(codex): pin Darwin process utility path |
| pr #1327 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | feat(management): publish vision describers and refuse the blind ones |
| pr #1285 | CLOSED | REJECT:release-ci |  | gh_lidge-jun_opencodex_02 | [WIP] Fix failing GitHub Actions job for cross-platform CI on macos |
| pr #1269 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_02 | fix(cli): check live proxy before journal recovery |
| pr #1204 | MERGED | SEE 6d8d9fcc05 | REJECT:refactor | merge commit | fix(ci): isolate storage policy tests from Linux shards |
| pr #1167 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_02 | fix(responses): refuse input beyond the advertised context window (#1128) |
| pr #1142 | MERGED | SEE abf430e837 | REJECT:refactor | merge commit | fix(streaming): relay Darwin rewrites eagerly (#1127) |
| pr #1025 | MERGED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | feat(responses): provider opt-in sparse lifecycle snapshot repair (#893) |
| pr #967 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_02 | fix(codex): accept monthly-classified snapshots and probe-owned refresh generations (#955 review) |
| pr #947 | CLOSED | NEW bun-darwin-tee-stream-rewrite-stalls #90 |  | coordinator | fix(streaming): prevent Darwin rewrite stalls |
| pr #928 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | fix(streaming): repair sparse Responses snapshots |
| pr #899 | MERGED | SEE 25c24774b4 | REJECT:refactor | merge commit | ci: shard the dev lane on Linux and move Windows to the shipping boundary |
| pr #894 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | fix(streaming): repair sparse Responses snapshots |
| pr #849 | MERGED | SEE 18352b4fb4 | REJECT:refactor | merge commit | test(storage): cap macOS isolate worker churn to avoid Bun segfault |
| pr #736 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_03 | fix(service): make Windows scheduler status locale independent |
| pr #614 | MERGED | SEE c48a6eee38 | REJECT:test-only | merge commit | test(usage): give the rolling-file bound test room on Windows |
| pr #558 | MERGED | SEE 40fdc3deec | REJECT:no-platform-mechanism | merge commit | feat(storage): restore quarantined archived sessions (phase 2.1 of #42) |
| pr #529 | MERGED | SEE 84f39c4bf7 | REJECT:no-platform-mechanism | merge commit | feat(storage): archived cleanup with quarantine (phase 2 of #42) |
| pr #502 | MERGED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_03 | fix(state): recover abandoned response snapshots |
| pr #421 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | feat(menubar): redesign as macOS status widget with auto-discovery & Apple-style UI |
| pr #387 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | feat: ship packaged macOS menu bar companion |
| pr #154 | CLOSED | REJECT:ui-only |  | gh_lidge-jun_opencodex_03 | fix(gui): dialog overlay frame and sticky Sub-agent focus ring |
| pr #79 | MERGED | SEE 033b68410c | REJECT:ui-only | merge commit | feat(gui): add German locale and language dropdown |
| pr #69 | MERGED | SEE 9ed1e08d55 | REJECT:refactor | merge commit | docs: document where to set unsafeAllowNativeLocalExec for Cursor |
| issue #9395 | OPEN | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | [Feature]: Support verified remote updates for macOS Desktop-owned Link Children |
| issue #9388 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_03 | Claude intercept requests are classified as remote, so antigravity-acp refuses Claude Code traffic |
| issue #9379 | CLOSED | NEW systemd-user-namespace-root-overflow-uid #89 |  | coordinator | [Bug] Dashboard update rejects trusted systemd-run inside hardened systemd user service (unmapped root UID) |
| issue #9365 | OPEN | REJECT:windows-only |  | gh_lidge-jun_opencodex_03 | Windows CI: codex-cli-update-windows-apply-outcomes intermittently refuses with windows_inspection_deferred |
| issue #9340 | OPEN | REJECT:windows-only |  | gh_lidge-jun_opencodex_03 | Windows: Desktop refuses to start on an unused local port and offers no recovery guidance |
| issue #9330 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_03 | [Bug][Linux] Dashboard/CLI transactional update aborts in authorize phase on low-IOPS hosts due to 8s timeout  |
| issue #9309 | OPEN | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | [Feature]: Add SubQ (Subquadratic) as a built-in provider with 4M-context Savant and Snap decision models |
| issue #9272 | CLOSED | REF macos-lsof-removable-volume-stall #96 |  | coordinator | macOS Remote Link returns 503 home_unreachable during USB writes when lsof exceeds the tunnel-owner deadline |
| issue #9217 | OPEN | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | Show combined Codex Pool usage in the macOS menu bar |
| issue #9185 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_03 | [Bug]: retryOnReset refuses requests carrying Codex agent_message / configuration_update items — multi-agent t |
| issue #9163 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_03 | [Provider compatibility] undeclared_tool_call from a combo child's committed function_call never reaches the h |
| issue #9123 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | [Feature][macOS] Add a menu bar–only option to hide the Dock icon |
| issue #8999 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_03 | [Bug]: Remote Link Child refuses the local admin token on the passive quota-pool read, so GOAT shows "OpenCode |
| issue #8971 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_03 | Combo stops instead of hopping when ollama-native refuses structured output on Ollama Cloud |
| issue #8960 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_03 | [Bug][Windows] ocx update wedges itself: admission budget counts orphaned teardown receipts with no cap, and a |
| issue #8955 | OPEN | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | Opt-in command shim for Claude Code on Linux and macOS |
| issue #8552 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_03 | [Bug]: Container hub repeatedly refuses startup with unverified proxy ownership |
| issue #8379 | CLOSED | REJECT:test-only |  | gh_lidge-jun_opencodex_03 | Cover refused uninstall in concurrent config ownership test |
| issue #8362 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_03 | [Bug][macOS] `ocx service restart/repair` after LaunchAgent bootout reports "not loaded" on the first call |
| issue #8333 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_03 | [Bug] OpenGateway empty-completion recovery can discard lifecycle snapshot output |
| issue #8320 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | [Feature][macOS] After ocx connect --clients codex, give GUI Codex apps the Hub key (or at least warn): follow |
| issue #8317 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_03 | [Bug][macOS] codex-shim restore lock with two owner files is never reclaimed, so the launcher stays broken |
| issue #8291 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | [Feature]: Surface rate-limit headroom from response headers for API-key providers (OpenAI, Anthropic API, xAI |
| issue #8281 | CLOSED | REJECT:ui-only |  | gh_lidge-jun_opencodex_03 | [Bug][macOS] Dashboard chips render as square corners instead of rounded pills in the desktop app |
| issue #8280 | CLOSED | REJECT:ui-only |  | gh_lidge-jun_opencodex_03 | [Bug][macOS] Desktop traffic lights misaligned with the title bar strip on macOS 15 Sequoia and earlier |
| issue #8262 | OPEN | REJECT:release-ci |  | gh_lidge-jun_opencodex_03 | Windows hosted CI quarantine for 2.98.0 (overflow matrix, client-link-stop, CLI plan) |
| issue #8257 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_03 | Native Chat passthrough never learns or downgrades a refused reasoning effort (Mistral 400/422) |
| issue #8191 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_03 | [Bug]: Codex Desktop 26.1029 (codex-cli 0.166.0-alpha.6) refuses to resume paginated openai-tagged threads whe |
| issue #8161 | CLOSED | REJECT:correlation observed but causal platform mechanism unproven | macos-security-prompt-securityd-crash | coordinator | [Bug][macOS] Killing a blocked `security` Keychain read after 5s crashes securityd and causes an endless login |
| issue #8045 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_03 | [Bug]: Proxy cannot start when bound to a Tailscale IP and no proxy is running ("Proxy ownership is unverified |
| issue #7967 | CLOSED | REF systemd-service-stop-kills-detached-child #96 |  | coordinator | [Bug] Dashboard self-update loses worker under custom systemd system service |
| issue #7860 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | Apply macOS app-bundle execution validation to ocx codex and the app-server launcher |
| issue #7827 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_03 | [Bug]: start can recover the Codex journal under a live owner when the first liveness probe misses it |
| issue #7756 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | [Feature]: support Homebrew Cask distribution for macOS desktop app |
| issue #7720 | OPEN | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_03 | [Bug]: Intermittent canonical OpenAI synthetic 429 upstream_reset_replay_refused on v2.91.0; request safe tran |
| issue #7697 | CLOSED | REF launchctl-domain-probe-errors #96 |  | coordinator | [Bug]: Headless GUI launchctl exit 125 prevents service-manager absence proof |
| issue #7685 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_03 | [Bug][macOS desktop] WebContent retains ~11 GiB after ~23 hours while idle (2.91.0) |
| issue #7611 | CLOSED | REJECT:test-only |  | gh_lidge-jun_opencodex_03 | test(gui): remote-link Add child focus-restore case is flaky on macOS |
| issue #7544 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_03 | [Windows] ocx service install refuses: effective-account SID lookup times out on cold PowerShell start |
| issue #7516 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_03 | [Bug]: qoder-cn refuses every image with 400 unsupported_input_modality, though qoderclicn accepts images and  |
| issue #7417 | CLOSED | REJECT:test-only |  | gh_lidge-jun_opencodex_03 | Service update recovery tests exceed default 5-second timeout on macOS |
| issue #7401 | CLOSED | REJECT:test-only |  | gh_lidge-jun_opencodex_03 | [Bug]: codex-shim-windows-revision round-4 identity bindings fail on Linux CI after #7397 |
| issue #7338 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_03 | GUI-added custom provider model never enters the effective config, so it is skipped by catalog admission (2.88 |
| issue #7041 | CLOSED | NEW apfs-device-number-changes-after-reboot #89 |  | coordinator | [Bug]: Persisted Codex shim device IDs cause false ownership refusal after an APFS restart |
| issue #7019 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_03 | [Bug][macOS] Startup Safety remains AT RISK on 2.84.0 with enabled current-app login item |
| issue #6989 | CLOSED | REJECT:no-platform-mechanism |  | gh_lidge-jun_opencodex_03 | [Bug] Anthropic pool: Retry-After-sourced cooldowns do not recover after a fresh usage read proves headroom (p |
| issue #6987 | CLOSED | REF pid-reuse-stale-process-identity #96 |  | coordinator | Health sentinel: bind the Linux kill to the proxy with pidfd |
| issue #6978 | CLOSED | REJECT:release-ci |  | gh_lidge-jun_opencodex_03 | [Bug][CI]: macOS test shards run up to their 20-minute limit and a full dispatch was cancelled mid-suite |
| issue #6973 | CLOSED | REJECT:product-feature |  | gh_lidge-jun_opencodex_03 | [Feature][macOS] Discover the Codex desktop app's bundled CLI (ChatGPT.app) as a runtime candidate |
| issue #6972 | CLOSED | REJECT:inferred disabled override without observed reproduction | launchd-plist-exists-disabled-override | coordinator | [Bug][macOS] Tray "Start at Login" checkbox reads plist existence only; Startup safety reports it unverified w |
| issue #6946 | CLOSED | REJECT:repo-specific |  | gh_lidge-jun_opencodex_03 | [Bug]: `ocx service install` on Linux always suggests `loginctl enable-linger`, even when linger is already on |
| issue #6923 | CLOSED | REJECT:windows-only |  | gh_lidge-jun_opencodex_03 | [Bug]: Credential-masking snapshot cache misses same-length store rewrites within mtime granularity (Windows) |
| issue #6912 | CLOSED | REJECT:test-only | Timing and fixture flakes under CI load. | gh_lidge-jun_opencodex_04 | [Bug]: Runner-load flakes in drip-feed timing, plugin-loader deadline, and desktop journal lock tests |
| issue #6842 | CLOSED | REJECT:product-feature | Credential pool feature. | gh_lidge-jun_opencodex_04 | Auth: paste Service Account JSON(s) as the API key — keychain-backed markers + key pool rotation (re: #6821) |
| issue #6720 | CLOSED | NEW tauri-package-resource-path #94 |  | coordinator | [Bug] 2.80.0 Linux desktop: a proxy the app did not start serves no dashboard, so the reopened app shows JSON |
| issue #6668 | CLOSED | REF umask-private-file-group-writable #96 |  | coordinator | [Bug][Linux] codex-shim install cannot migrate a legacy shim whose codex-shim.json was written group-writable  |
| issue #6667 | CLOSED | REJECT:repo-specific | Doctor omits application desktop supervisor from its classifier. | gh_lidge-jun_opencodex_04 | [Bug][Linux] doctor flags a desktop-owned runtime with Start at Login as AT RISK and recommends the refused 'o |
| issue #6643 | CLOSED | REJECT:no-platform-mechanism | Shared request drain deadline. | gh_lidge-jun_opencodex_04 | [Bug] The restart drain fence refuses new requests for the full 60s while Codex exhausts its retries in about  |
| issue #6575 | CLOSED | REJECT:no-platform-mechanism | Intermittent diagnostics; root cause not established. | gh_lidge-jun_opencodex_04 | [Bug]: ocx status/doctor flap service=viable vs service=absent while launchd service is running (2.77.0 macOS) |
| issue #6491 | CLOSED | REJECT:windows-only | Windows Task Scheduler. | gh_lidge-jun_opencodex_04 | [Bug][Windows]: disabled scheduler task is reported as stale, then repair/restart refuses it as "not a recogni |
| issue #6410 | CLOSED | REJECT:repo-specific | Profile restart selection and launch arguments. | gh_lidge-jun_opencodex_04 | macOS codex-restart crosses CODEX_HOME boundaries and loses custom launch context |
| issue #6314 | CLOSED | REJECT:no-platform-mechanism | Failing storage predicate not identified. | gh_lidge-jun_opencodex_04 | [Bug]: Intermittent spend-ledger storage safety refusal on macOS with native Codex traffic, including HTTP-onl |
| issue #6291 | CLOSED | NEW macos-process-argv-spaces #94 |  | coordinator | macOS: Codex.app Electron helpers are misclassified as Codex clients, inflating the pending-restart list |
| issue #6222 | CLOSED | REJECT:repo-specific | Compiled executable self-launch arguments and desktop ownership detection. | gh_lidge-jun_opencodex_04 | [Bug] macOS 2.70.0 Startup safety fails in bundled CLI and ignores desktop supervision (patch included) |
| issue #6196 | CLOSED | REJECT:repo-specific | Chromium proxy flag does not configure separate app-server process. | gh_lidge-jun_opencodex_04 | [Bug] Codex App (macOS): send button disabled at quota exhaustion - the #5947 intercept never sees the gate re |
| issue #6139 | CLOSED | REJECT:insufficient-evidence (missing module observed; packaging cause and fix unproven) | bun-compiled-native-addon-missing | coordinator | [Bug][macOS] Bundled 2.68.0 ocx cannot load @napi-rs/keyring |
| issue #6017 | CLOSED | NEW macos-acl-display-names-not-uid #88 |  | coordinator | macOS plugin ACL parser trusts display names as UID identity |
| issue #5999 | CLOSED | REJECT:no-platform-mechanism | Blank screen, no diagnostic or established cause. | gh_lidge-jun_opencodex_04 | Linux .Appimage and .deb package app not working after installation, (white screen with no response). |
| issue #5860 | CLOSED | REJECT:no-platform-mechanism | API quota response classification. | gh_lidge-jun_opencodex_04 | [Bug]: a spent Codex plan window is cooled for 60s because it arrives as HTTP 502, not 429 — 942 doomed sends  |
| issue #5853 | CLOSED | NEW macos-dynamic-system-proxy-not-networksetup #88 |  | coordinator | Feature: macOS system proxy discovery for proxy: "auto" (slice 2 of #1525) |
| issue #5799 | CLOSED | REJECT:repo-specific | Application health probe and client timeouts. | gh_lidge-jun_opencodex_04 | fix(widget): decouple quota/usage snapshot from startup-health timeout |
| issue #5760 | CLOSED | REJECT:no-platform-mechanism | npm staging and application lease deadlock, no OS-specific mechanism established. | gh_lidge-jun_opencodex_04 | [Bug][macOS]: strict npm staging fails with ENOENT; recovery blocks on its own mutation lease |
| issue #5750 | CLOSED | REF systemd-service-stop-kills-detached-child #81 |  | coordinator | [Bug][Linux]: dashboard updater is killed when stopping its own systemd service |
| issue #5686 | CLOSED | REJECT:no-platform-mechanism | Unbounded HTTP Retry-After handling. | gh_lidge-jun_opencodex_04 | [bug] combo Retry-After can quarantine a target effectively indefinitely |
| issue #5648 | CLOSED | REJECT:repo-specific | Application rejects chosen symlink root under its own safety policy. | gh_lidge-jun_opencodex_04 | [Bug]: Aside integration refuses a symlinked ~/.aside ("configured root is missing or is not a safe directory" |
| issue #5493 | CLOSED | REJECT:product-feature | Desktop startup optimization and release E2E. | gh_lidge-jun_opencodex_04 | Desktop: keep background startup lightweight and prove Linux packaged-shell E2E |
| issue #5439 | CLOSED | NEW macos-system-bash-and-gnu-timeout #93 |  | coordinator | Batched test runner cannot run on macOS, and one-process runs give batch-size-dependent failure counts |
| issue #5416 | CLOSED | NEW tauri-linux-asset-csp-script-nonce #91 |  | coordinator | Linux: the desktop bootstrap page runs no JavaScript, so the startup surface can never report |
| issue #5321 | CLOSED | REJECT:repo-specific | Provider history migration behavior. | gh_lidge-jun_opencodex_04 | [Bug]: 2.60.0 hard-refuses the authless provider-table transition on a home with paginated openai threads and  |
| issue #5093 | CLOSED | REJECT:windows-only | Windows batch locale handling. | gh_lidge-jun_opencodex_04 | [Bug][Windows] Service wrapper fails to parse on locales where %DATE% contains parentheses (e.g. ja-JP); proxy |
| issue #5044 | CLOSED | REJECT:no-platform-mechanism | Request log attribution. | gh_lidge-jun_opencodex_04 | [Bug]: send-budget-refused retries and failovers leave no attribution in request logs |
| issue #5037 | CLOSED | REJECT:release-ci | CI concurrency group configuration. | gh_lidge-jun_opencodex_04 | [Bug][CI]: a dispatched run shares its concurrency group with pushes, so the macOS control lane is cancelled b |
| issue #4997 | CLOSED | REJECT:test-only | Test timeouts. | gh_lidge-jun_opencodex_04 | [Bug]: four tests exceed their timeouts in the unsharded macOS control lane, first observed once the lane was  |
| issue #4956 | CLOSED | REJECT:no-platform-mechanism | CI child stall observed, underlying cause unproven and also occurs on Windows. | gh_lidge-jun_opencodex_04 | [Bug]: spawned Bun child processes stop producing output and never exit, on both macOS and Windows CI legs |
| issue #4943 | CLOSED | NEW sqlite-wal-readonly-missing-shm #88 |  | coordinator | ocx sync refuses Codex injection with generic history_injection_preflight_unavailable when state_5.sqlite is a |
| issue #4905 | CLOSED | REJECT:release-ci | CI execution budget. | gh_lidge-jun_opencodex_04 | [Bug]: macOS control is cancelled near its 30-minute limit in full dispatch CI |
| issue #4904 | CLOSED | NEW sqlite-wal-readonly-missing-shm #88 |  | coordinator | [Bug]: ocx refuses Codex config injection (history_injection_preflight_unavailable) when the WAL state DB has  |
| issue #4778 | CLOSED | REJECT:repo-specific | Account affinity for uploaded files. | gh_lidge-jun_opencodex_04 | [Bug]: a conversation carrying uploaded files should pin to its issuing account instead of being refused after |
| issue #4718 | CLOSED | REJECT:windows-only | Windows update teardown. | gh_lidge-jun_opencodex_04 | [Bug][Windows]: ocx update aborts on pending shared teardown when paginated-history restore is refused |
| issue #4716 | CLOSED | REJECT:windows-only | Windows duplicate update teardown. | gh_lidge-jun_opencodex_04 | [Bug][Windows]: ocx update aborts on pending shared teardown when paginated-history restore is refused |
| issue #4260 | CLOSED | REJECT:repo-specific | Configuration patching. | gh_lidge-jun_opencodex_04 | [Bug]: DSH integration refuses to apply when llm-pi-ai.providers is empty ("cannot patch without risking unrel |
| issue #4236 | CLOSED | REF launchctl-load-failure-zero-exit #96 |  | coordinator | macOS: `ocx service repair` unconditionally evicts the running LaunchAgent, accepts a no-op `launchctl load` a |
| issue #4200 | CLOSED | REJECT:docs-only | Remote hub configuration documentation. | gh_lidge-jun_opencodex_04 | docs: remote hub setup fails on missing parent objects and lacks macOS data TLS example |
| issue #4182 | CLOSED | REJECT:windows-only | Localized Windows UAC fallback. | gh_lidge-jun_opencodex_04 | Windows (non-English locales): fresh `ocx service install` never triggers the UAC elevated fallback — zh-CN "拒 |
| issue #4141 | CLOSED | COVERED-NOT-CITED launchctl-load-failure-zero-exit | cluster member, not cited | coordinator | [Bug]: Service fails to auto-start after ocx update due to legacy launchctl unload and strict launchctlLoadFai |
| issue #4023 | CLOSED | NEW launchd-unload-terminates-own-handler #89 |  | coordinator | [Bug][macOS][Dashboard] Stop button can unload launchd service before native Codex teardown completes |
| issue #4005 | CLOSED | REJECT:repo-specific | Application journal trust logic. | gh_lidge-jun_opencodex_04 | Hashless Codex journal can overwrite later settings and become trusted on reinjection |
| issue #3497 | CLOSED | REJECT:release-ci | Test layout and CI sharding. | gh_lidge-jun_opencodex_04 | [Feature]: move tests/ into domain directories and shard the macOS CI leg |
| issue #3464 | CLOSED | COVERED-NOT-CITED service-versioned-executable-path-stale | cluster member, not cited | coordinator | mise upgrade leaves launchd proxy running an old OpenCodex version |
| issue #3450 | CLOSED | REJECT:no-platform-mechanism | Old server version observed, update mechanism unknown. | gh_lidge-jun_opencodex_04 | [Bug][macOS]: ocx gui opens stale running proxy after CLI upgrade and shows admin-token prompt |
| issue #3245 | CLOSED | REJECT:no-platform-mechanism | Client stream proxy compatibility. | gh_lidge-jun_opencodex_04 | [Bug][Codex] macOS Codex 0.152.0 streams disconnect through ocx 2.39.0 |
| issue #3059 | CLOSED | REJECT:ui-only | Dialog focus lifecycle. | gh_lidge-jun_opencodex_04 | Restore dialog cannot return focus: the page unmounts before it closes |
| issue #3026 | CLOSED | REJECT:repo-specific | Application history metadata lookup. | gh_lidge-jun_opencodex_04 | [Bug][macOS] Forked-session rollouts permanently fail history restore: readLatestSessionMeta ignores thread id |
| issue #2948 | CLOSED | REJECT:windows-only | Reported unclean shutdown and service wrapper on Windows. | gh_lidge-jun_opencodex_04 | Journal restore replays an arbitrarily old Codex config, and unclean shutdown is the steady state |
| issue #2914 | CLOSED | REJECT:windows-only | Localized Task Scheduler output. | gh_lidge-jun_opencodex_04 | Windows (zh-CN): ocx sync always refuses — localized schtasks output breaks the task-absence probe, and the 2s |
| issue #2898 | CLOSED | REF service-versioned-executable-path-stale #80 |  | coordinator | [Bug]: mise upgrades can strand systemd on removed versioned OpenCodex paths |
| issue #2887 | CLOSED | REJECT:no-platform-mechanism | Credential refresh behavior. | gh_lidge-jun_opencodex_04 | [Bug]: a time-valid stored Codex pool token is quarantined on the first Responses 401 |
| issue #2866 | CLOSED | NEW systemctl-value-unsupported-old-systemd #89 |  | coordinator | `ocx service install` fails on CentOS 7.6 due to unsupported systemctl --value flag |
| issue #2713 | CLOSED | REJECT:product-feature | Credential injection feature request. | gh_lidge-jun_opencodex_04 | feat(ocx): native token injection for Codex without the wrapper shim (systemd --user drop-in or equivalent) |
| issue #2701 | CLOSED | REJECT:repo-specific | CLI and proxy versions differ across installs. | gh_lidge-jun_opencodex_04 | [Bug]: PATH ocx package can be older than the running launchd proxy (help/features lie) |
| issue #2696 | CLOSED | REJECT:repo-specific | Application service wrapper aliases management and data credentials. | gh_lidge-jun_opencodex_04 | [Bug]: loopback CLI management (models/accounts) is unusable because launchd aliases the admin token as OPENCO |
| issue #2465 | CLOSED | REJECT:product-feature | Model preset feature. | gh_lidge-jun_opencodex_04 | Feature: latest-only default model preset per provider (stop exposing 400+ OpenRouter models and every Claude  |
| issue #2460 | CLOSED | REJECT:duplicate | Re-report of #1385; observed on Windows. | gh_lidge-jun_opencodex_05 | [Bug] responses-state.json repeatedly rewrites a near-24 MiB snapshot under sustained traffic |
| issue #2399 | CLOSED | REJECT:product-feature | Restore-point deletion request. | gh_lidge-jun_opencodex_05 | Feature: allow deleting old "restore to this point" snapshots in the ZCode integration UI |
| issue #2114 | CLOSED | REF systemctl-user-needs-runtime-dir #97 |  | coordinator | [Bug][Linux] native-main 503 when systemctl exists but the user bus is unreachable (#1612 regression gap) |
| issue #1939 | CLOSED | REF systemctl-user-needs-runtime-dir #97 |  | coordinator | Sync failed: Refusing to write because ownership could not be proven: systemctl show exited 1: Failed to get D |
| issue #1683 | CLOSED | REJECT:repo-specific | Provider catalog discovery, no macOS mechanism shown. | gh_lidge-jun_opencodex_05 | [Bug]: v2.15.1 drops gemini-3.7-flash from Antigravity live discovery on macOS |
| issue #1612 | CLOSED | REJECT:repo-specific | Absent systemctl in a minimal container mishandled by product ownership preflight; #2114 covers the separate m | gh_lidge-jun_opencodex_05 | [Bug] Docker foreground start blocks native requests when systemd ownership is unprovable |
| issue #1599 | CLOSED | REJECT:repo-specific | Product migration backup collision causes launchd KeepAlive to repeatedly restart the failing service. | gh_lidge-jun_opencodex_05 | macOS launchd: ocx service crash-loops with OpenAiTierBackupCollisionError when current config differs from .p |
| issue #1563 | CLOSED | REJECT:test-only | Hosted runner test timing flake. | gh_lidge-jun_opencodex_05 | [Bug] CI: native-profile transaction test flakes on the hosted macOS runner at ~6000ms |
| issue #1449 | CLOSED | REJECT:windows-only | Windows VM ACL hardening. | gh_lidge-jun_opencodex_05 | ACL hardening Error - QEMU ARM64 Windows VM |
| issue #1439 | CLOSED | NEW unix-version-manager-shim-exec-recursion #94 |  | coordinator | [Bug][macOS]: Codex autostart shim can recurse indefinitely through a mise launcher |
| issue #1419 | CLOSED | REJECT:crash observed but TLS causal mechanism unproven | bun-sigtrap-tls | coordinator | [Bug][macOS] Bundled Bun 1.3.14 exits with SIGTRAP after connection reset and TLS verification failures |
| issue #1385 | CLOSED | REJECT:repo-specific | Repeated full JSON snapshot writes are application persistence design, despite macOS disk-write diagnostics. | gh_lidge-jun_opencodex_05 | [Bug] responses-state.json full-snapshot rewrite on a 2s debounce causes 34–137 GB/day of disk writes under ag |
| issue #1302 | CLOSED | REJECT:test-only | Bun test-shard hangs and epoll_ctl EEXIST observed, but common root cause is conjectural and tracked fix bound | gh_lidge-jun_opencodex_05 | [Bug] CI: Linux test shards intermittently hang ~15 minutes and are killed, leaving an orphan bun process |
| issue #1230 | CLOSED | REJECT:repo-specific | Journal recovery precedes the product's own live-owner check. | gh_lidge-jun_opencodex_05 | [Bug]: Concurrent ocx start restores journal before checking the existing healthy proxy |
| issue #1221 | CLOSED | REJECT:product-feature | Optional OS keychain storage request. | gh_lidge-jun_opencodex_05 | Store third-party provider API keys in the OS keychain (currently plaintext in config.json) |
| issue #1146 | CLOSED | REJECT:product-feature | Provider cooldown recovery notifications. | gh_lidge-jun_opencodex_05 | [Feature]: provider/key cooldown recovery notifications |
| issue #1127 | CLOSED | NEW bun-darwin-tee-stream-rewrite-stalls #90 |  | coordinator | #893 is not fixed on macOS: #1025 repairs snapshots but the transport gate from closed #928 is still missing — |
| issue #1061 | CLOSED | REJECT:test-only | CI harness teardown and partial JSON test race. | gh_lidge-jun_opencodex_05 | macOS CI: native-profile process-exit phase test fails or hangs on release-train runs |
| issue #893 | CLOSED | REJECT:no-platform-mechanism | Sparse provider lifecycle payloads. | gh_lidge-jun_opencodex_05 | [Bug]: Responses-compatible gateways can return sparse lifecycle snapshots that Codex clients do not commit |
| issue #718 | CLOSED | REJECT:test-only | Assertions hardcode macOS-specific product diagnostic label. | gh_lidge-jun_opencodex_05 | dev is red on ubuntu-latest and windows-latest: kiro-cli diagnostics tests hardcode the macOS location label |
| issue #716 | CLOSED | REJECT:windows-only | Missing Windows install instruction. | gh_lidge-jun_opencodex_05 | Kiro CLI install instructions are Unix-only in login copy and all docs locales |
| issue #477 | CLOSED | REJECT:repo-specific | Stale product journal; incident reported on Windows. | gh_lidge-jun_opencodex_05 | Journal snapshot frozen at first creation; crash-restore reverts config.toml days back, wiping plugin installs |
| issue #386 | CLOSED | REJECT:product-feature | Packaged menu bar companion request. | gh_lidge-jun_opencodex_05 | feat: ship a packaged macOS menu bar companion with release assets |
| issue #342 | CLOSED | REJECT:product-feature | Menu bar technology selection research. | gh_lidge-jun_opencodex_05 | Research: macOS Menubar Technology Stack Selection Research |
| issue #341 | CLOSED | REJECT:product-feature | Menu bar widget plan. | gh_lidge-jun_opencodex_05 | Wayfinder Map: opencodex macOS Menubar Widget |
| issue #287 | CLOSED | REJECT:repo-specific | Linux UI advertised an explicitly Darwin-only product integration. | gh_lidge-jun_opencodex_05 | [Bug][Linux] Claude Code 자동 연결 옵션이 일반 claude 명령에 적용되지 않음 |
| issue #146 | CLOSED | REJECT:insufficient-evidence (privilege/prefix failure not observed) | npm-global-allow-scripts-sudo-prefix | coordinator | [Feature]: Incorrect npm command shown after Bun postinstall script is blocked on Ubuntu |
| issue #49 | CLOSED | REJECT:repo-specific | Session restore issue; file-handle and SQLite WAL hypotheses conflict in the issue and OS is not established. | gh_lidge-jun_opencodex_05 | Sessions revert to the last `ocx start` snapshot after closing/reopening Codex app |
