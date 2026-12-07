# opencodex coverage (261207 Windows mining)

One row per candidate commit. disposition: NEW <case> (case added this round), REF <case>
(commit appended to that case's refs), COVERED <case> (mechanism already owned and cited), REJECT:<reason>,
DUP <sha> (same patch-id as the named commit). decided-by: the lane chunk, patch-id, auto or coordinator.

Totals: 5115 rows; REF 52, REJECT 4828, NEW 43, COVERED 113, COVERED-NOT-CITED 29, DUP 50.

| sha | date | class | disposition | case / note | decided-by | subject |
|---|---|---|---|---|---|---|
| 000abfce0f | 2026-09-24 | CODE | REF | unlink-while-open-ebusy #76 | coordinator | test(server): stop the sideband ceiling proxy before afterEach removes its home (#5747) |
| 000c0f1be6 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(providers): close the Devin rekey host window and diagnose Antigravity quota blocks (#4575) |
| 0025374d7b | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(chat): promote caller x-session-id on Chat Completions ingress (#6880) |
| 0031fac3b7 | 2026-07-27 | CODE | REJECT:docs-only | - | opencodex_01 | docs(release): bind cross-runtime gate ownership |
| 0033ede1cf | 2026-10-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(codex-shim): name the path and chmod fix when a private shim artifact is group-writable (#6680) |
| 003f7402f4 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(lab): implement CL-03 bounded live-route probes |
| 00425d2a4b | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(export): write the OpenClaw config its gateway actually reads |
| 00582311ba | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(update): stop persisting free-form vendor output (round 7) |
| 005c0dc537 | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(scripts): restart proxy without setsid on macOS |
| 005cbb8d65 | 2026-07-17 | CODE | REJECT:test-only | - | opencodex_01 | test: close OpenAI tier hardening audit |
| 00680193cb | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(integrations): leave Command Code credentials to the client (#8481) |
| 006cec99f5 | 2026-10-10 | CODE | REJECT:ui-only | - | opencodex_01 | feat(gui): add a Context accounting control to the Claude Code page (#6782) |
| 006fb4337a | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(go): finish management runtime parity and embed dashboard |
| 00785fd7d3 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(lab): reject symlink targets before artifact create |
| 007dbfd895 | 2026-11-01 | CODE | NEW | windows-posix-mode-does-not-secure-acl #69 | coordinator | fix(codex): isolate Pool installation identity per account (#8065) |
| 0082c4b92b | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(redact): fold by code point and widen the confusable table |
| 00834d7109 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(catalog,codex): carry Claude combo capabilities and give reset-credit redeems a stable identity (#3474) |
| 0099fc2ac3 | 2026-07-08 | CODE | REJECT:docs-only | - | opencodex_01 | docs: document where to set unsafeAllowNativeLocalExec for Cursor |
| 00b244e7a6 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_01 | docs: plan provider usage and account quota parity stack |
| 00b74c7200 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(responses): keep an oversized citation span verbatim before a later marker in the same delta [skip ci] |
| 00c2653040 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): plan the PR #536 Zhipu BigModel provider rework |
| 00c303b4c8 | 2026-11-19 | CODE | REJECT:test-only | - | opencodex_01 | test(windows): silence progress before the fixture runs in the checked-stop helper test |
| 00c69c38fc | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(update): recognize bindable stopped endpoints (carry #6477) |
| 00cf454b1e | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(antigravity): escape lone surrogates in canonical keys (ES2019) |
| 00d09a6469 | 2026-08-15 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): add bug resolution campaign plan for 260815 |
| 00da6d596e | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(link): gate overwrite sync flags on a Child that honours them |
| 00ddbb3ddf | 2026-11-25 | CODE | REJECT:repo-specific | - | opencodex_01 | fix(windows): check the stop deadline after reading the idle task state (#9058) |
| 00e1c4ae5d | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(routing): add validated routing policy profiles (RI-04) |
| 00f07929c0 | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_01 | test(link): hold large socket writes so pending-upload cases hold on Windows (#8627) |
| 00f13cec21 | 2026-08-07 | CODE | REJECT:repo-specific prior | - | opencodex_01 | fix(probe): harden Windows ownership evidence |
| 00f1762d03 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(lib): reserve tokens and output before dispatch, and keep the ledger across restart (#4546) (#4625) |
| 0108cf8581 | 2026-10-13 | CODE | REJECT:product-feature | - | opencodex_01 | fix(service): timestamp and rotate managed service logs (#7064) |
| 011b11dc44 | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(commandcode): share reasoning-facts table and fix GLM slug decoding for API-key preset |
| 0144cba8fc | 2026-09-23 | CODE | REJECT:release-ci | - | opencodex_01 | ci: release preflight, separate release outcomes, duration-balanced shards, narrow scope checks (#5653) |
| 015fedb63c | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(quota): correct GLM Coding Plan auth and exclude MCP allowance from model quota (#2976) |
| 0167b4156a | 2026-07-17 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(chase): add model provider reference lane |
| 017f03ba85 | 2026-08-16 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): fix Wave 0/1/2 plan defects found in adversarial review |
| 0180a51f69 | 2026-10-13 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): record the L5 sources, plan and audits for Muse Wonder and GPT-6.1 Sol 500k |
| 018a8c5bb8 | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(bug-stack): full diff-level decade docs 030-130 from four explorer batches |
| 01a99237c8 | 2026-10-05 | CODE | REJECT:ui-only | - | opencodex_01 | feat(gui): group the sidebar into eight rows and tidy the Claude surface (#6593) |
| 01acdc8874 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(cli): treat a Desktop-supervised runtime as the authority in status, doctor and resolve (#6802) |
| 01b212579f | 2026-08-17 | MERGE | REJECT:refactor prior | - | opencodex_01 | Merge pull request #1877 from lidge-jun/ingw/fix-windows-service-missing-install-1849 |
| 01b7e24d2d | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(prompt): snapshot one catalog, only for admitted requests |
| 01b8368392 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): name the real gap, not the flattering one |
| 01c23aedcd | 2026-09-08 | DOCS | REJECT:docs-only | - | opencodex_01 | docs: apply consistent retention to quota verification captures |
| 01ec325d1f | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(config): preserve disabled sidecars when targets retire (#7420) |
| 02042d14af | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_01 | [agent] docs: sync structure/ and GitHub Pages with recent changes |
| 02053f17bf | 2026-11-18 | CODE | REJECT:repo-specific | - | opencodex_01 | fix(windows): exclude foreign users from stop candidates (#8817) |
| 0209234e4b | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(kiro): send Kiro's service profile for AWS Builder ID accounts |
| 022f6c0b3a | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(server): relay standalone realtime voice websockets |
| 0252d31e25 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(providers): per-provider connectTimeoutMs and stallTimeoutSec overrides (carry of #8745) (#8907) |
| 0253193846 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): #1891 is a leak, and the 5D order inverts |
| 0254b66582 | 2026-06-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(codex-plugins): locate live bundled marketplace and flag path mismatch |
| 0256591571 | 2026-06-25 | DOCS | REJECT:docs-only | - | opencodex_01 | [agent] chore: sync bun.lock with bundled bun dependency (320) |
| 0266109baa | 2026-08-14 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(i18n): complete 1-to-1 full canonical Turkish documentation translations |
| 02728d2bb8 | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(openai-chat): strip the Responses-only encrypted tool annotation (#1779) |
| 028995f4d2 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(providers): add AbliteratedLLM API-key preset (#8747) |
| 02930e973b | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(oauth): xAI OAuth login end-to-end (Cycle 1) |
| 02b4703536 | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): sse_hardening closeout — all phases landed, WP5b post-hoc C notes, carried-out-of-scope list |
| 02b67b0303 | 2026-07-23 | MERGE | REJECT:refactor | - | opencodex_01 | Merge pull request #317 from lidge-jun/agent/fix-codex-monthly-window-315 |
| 02bc10e8af | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | wp6: pin Bun 1.4.2 and catch up the drifted workflow (#4064) |
| 02c302a547 | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(responses): stop rewriting an unchanged snapshot every two seconds (#2476) |
| 02c7e0829a | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(codex): re-derive pool plan from JWT chatgpt_plan_type between WHAM refreshes |
| 02c941d3fb | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(windows): lock post-merge quota and cancellation repair roadmap |
| 02ca5b561d | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(lab): document sensitive purge exception |
| 02ca79a37c | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(responses): close passthrough streams at terminal events |
| 02e14a915d | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): record the WP2 outcome and what the ablation found |
| 030818f6cf | 2026-08-20 | DOCS | REJECT:test-only prior | - | opencodex_01 | docs(devlog): record release readiness for 2.27.0 and the Windows gate decision |
| 030bdc3b59 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(messaging): list local Claude Code sessions (#8992) |
| 03100d4270 | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | [agent] feat: update advisory + npm-global CI + docs for bundled bun (320 P3+P4) |
| 0325a5afd1 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(adapters): stop the tool-catalog nudge from forbidding available tools |
| 0338b788fc | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(kimi): forward prompt_cache_key on the Kimi Coding Plan presets (#597) |
| 03397c789e | 2026-06-20 | CODE | REJECT:repo-specific | - | opencodex_01 | [agent] fix: ocx stop now disarms service manager before killing process |
| 0349ee5202 | 2026-09-12 | CODE | REJECT:docs-only | - | opencodex_01 | docs(devlog): plan ZCode Responses attachment, GLM-5.3 modality fix, and Z.AI Responses default |
| 036665a73e | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(usage): separate row-start accounting from window truncation |
| 037e8f5e4f | 2026-07-25 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): record dev integration and issue closure receipts |
| 0383530ebc | 2026-12-07 | MERGE | REJECT:refactor | - | opencodex_01 | Merge o3/fix-9396-integration-status-deadline into jun/wave-d-o3-windows-link-service |
| 038fbad633 | 2026-08-17 | DOCS | REJECT:test-only prior | - | opencodex_01 | devlog: close the r5 blockers on the Windows unit |
| 03a469c1dd | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(update): repair the Windows installer tests broken by #8534 (#8548) |
| 03a9d31544 | 2026-10-12 | CODE | REJECT:release-ci | - | opencodex_01 | ci(macos): split the macOS suite into three shards under the same 20-minute cap (#6983) |
| 03aa39340b | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(claude): independent first-party switch for the Claude Code CLI (#5866) |
| 03b865e273 | 2026-10-10 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): archive release-train coordination records to _fin (#6896) |
| 03c988cf3a | 2026-08-25 | DOCS | REJECT:docs-only | - | opencodex_01 | devlog: close the v2.32.1 train — GO/NO-GO, and two deferrals (#2504) |
| 03c9e14b28 | 2026-09-23 | CODE | REJECT:repo-specific | - | opencodex_01 | fix(security): carry luvs01 service and security hardening stacks (#5610) |
| 03ed9a3b1c | 2026-10-02 | CODE | REJECT:ui-only | - | opencodex_01 | feat(gui): top-level Claude page with Account, Code, Desktop and Settings tabs (#6430) |
| 03f4b557db | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(codex-auth): add default_mode_request_user_input feature toggle |
| 03f8843bf6 | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(claude): proxy-side bundled-skill elision for routed models (blockedSkills) |
| 040751a187 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(deepseek): align V4 Pro GA — Responses wire default and unified thinking ladder |
| 0408dfdd74 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(codex): add encrypted native main profiles |
| 041c48947c | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(go/cli): port the access and api-key commands |
| 041d87f0bc | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix: preserve tool safety on translated Messages fallbacks (#7919) |
| 0429c0a81d | 2026-09-19 | CODE | REJECT:test-only | - | opencodex_01 | test(ci): give the Windows nested live-lock case its own lock owner (#5078) |
| 042b3ac944 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(quota): read the Ollama Cloud quota from /api/balance (#6786) |
| 044980228a | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(plan): rebuild the harness spec after two failed audits |
| 0449c8df02 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(responses): preserve caller cancellation in eager SSE relay |
| 045fe42520 | 2026-07-31 | CODE | REJECT:test-only prior | - | opencodex_01 | test(storage): budget early cleanup SQLite setup on Windows CI |
| 04705e7230 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(v2): address second review round — multiline decode, runtime probe, GUI retry/clear |
| 04731c1247 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(xai): one Grok 4.7 row; OAuth Fast uses the faster build-fast lane (#6312) |
| 04761a1882 | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(responses): emit the tool name the undeclared-tool guard authorized (#5095) (#5100) |
| 0479e0465d | 2026-07-23 | CODE | REJECT:repo-specific | - | opencodex_01 | fix: resolve shim, summary, and main auth issues |
| 047a7a2c6b | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(codex): address native profile CLI review |
| 047c5dc606 | 2026-10-24 | CODE | REJECT:ui-only | - | opencodex_01 | feat(gui): expose JEV session pin in Combo editor (#7664) |
| 04861658a9 | 2026-10-10 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): record the cross-OS probe of the desktop-owned CLI path (#6855) |
| 0486998ade | 2026-09-18 | CODE | REJECT:ui-only | - | opencodex_01 | fix(gui): keep prototype-named model context drafts safe (#4922) |
| 048703eb3d | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_01 | test(sidebar): stop spawning real gh in star route tests |
| 04879bc886 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(codex): raise a stale runtime's client version to the measured gated floor (#3442) |
| 0491004a08 | 2026-08-03 | CODE | REJECT:docs-only | - | opencodex_01 | docs(codex): clarify process-exit recovery scope |
| 04a1138a79 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(combos): cool targets after committed output_limit/stall and hop commentary-only degenerate completions (# |
| 04a4361217 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(go): port Claude auth decision core |
| 04c1e9026b | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(quota): keep the sub-day burst window instead of discarding it |
| 04ccb7939a | 2026-08-03 | CODE | REJECT:release-ci | - | opencodex_01 | ci: sponsor the surfaces where a bad merge is expensive, and say so in the docs |
| 04cdf55423 | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(models): always-latest via Anthropic /v1/models + reconcile OAuth presets on start |
| 04d6a5bddb | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(subagents): settle fallback before normalize and share quota primes |
| 04f5ac7e95 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(substrate): one owner for every surface four authors collided on |
| 04f7ae4fc7 | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_01 | test(codex): the plan said assert the exact target; the tests asserted 'some ACL ran' |
| 04fdc4c7b4 | 2026-11-25 | CODE | REJECT:repo-specific | - | opencodex_01 | fix(link): restore guarded stop cleanup with native Windows owner proof (#8933) |
| 050548fc9c | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_01 | test(link): the Child's link WebSocket memory acceptance (design 6.3, 11.2-9), opt-in (#8686) |
| 0511f458f1 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(cli): name the real cause and next action in restart, update, and management refusals (#6615) |
| 0521f60a88 | 2026-06-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(cursor): expand static model catalog |
| 052e1d71d7 | 2026-09-23 | DOCS | REJECT:docs-only | - | opencodex_01 | devlog: record the 2.64 release round (#5677) |
| 0534b0f9cb | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(web-search): JSON-mode guard — render tool result as JSON in structured output |
| 0538cc1889 | 2026-07-31 | CODE | REJECT:repo-specific | - | opencodex_01 | fix(winsw): restore interactive install TTY guard after rebase |
| 053a0341ac | 2026-08-13 | CODE | REJECT:release-ci | - | opencodex_01 | ci(tests): scale timing watchdogs and per-test timeout for loaded CI runners |
| 053ad66063 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(codex): add opt-in native subagent defaults (#498) |
| 053cfda11a | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(responses): one send budget per logical request, and zero means zero (#4546) (#4609) |
| 053f2436b0 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix: address review findings on the egress guard and the localized end (#8872) |
| 05806482f3 | 2026-07-18 | CODE | REJECT:ui-only | - | opencodex_01 | feat(gui): quota rows from the normalized multi-window contract (pr139 rebuild WP070) |
| 05a10ad326 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(go): expand production reachability dashboard |
| 05b0ec8192 | 2026-07-15 | CODE | REJECT:repo-specific | - | opencodex_01 | fix(codex): relPath home containment — component boundary + platform case semantics |
| 05bea5a205 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(cli): use configured Codex runtime for profile login |
| 05d9c4840e | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(anthropic): validate streamed tool arguments the same way as non-stream |
| 05e052f2e0 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(lab): harden automation state persistence |
| 05eaaa3886 | 2026-11-07 | CODE | REJECT:test-only | - | opencodex_01 | test: stabilize Windows fixture setup and source checks (#8176) |
| 05ecb40181 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(issues): add orthogonal area labels for triage |
| 05fc7e1033 | 2026-08-01 | CODE | REJECT:refactor | - | opencodex_01 | refactor(tests): drain storage workers before home allocation |
| 06076d5a16 | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | chore: ignore leftover test temp FILES, not only directories |
| 060f51d9a6 | 2026-06-19 | CODE | REJECT:repo-specific prior | - | opencodex_01 | Fix Codex catalog injection on Windows |
| 06179a8e5c | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(integrations): fold round 3 into WP2 — unknown and incompatible are different inputs |
| 064c58396d | 2026-07-01 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): prune completed plan notes |
| 066146980a | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): record the triage gap closure and the review round (#3482) |
| 0662e3430d | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(service): finish the repair migration across update, doctor, and troubleshooting docs |
| 067f6231f6 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(combos): hop past a provider 413, keep proxy-owned 413s terminal (#9017) (#9021) |
| 06a974f91a | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(ci): widen stalled 400 body test budget; sync OAuth Copilot docs |
| 06ad07c5ea | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(codex): translate the v1/v2 thread limit across the root-agent slot |
| 06c9bc0780 | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_01 | devlog: add bucket-2 fix roadmap (010/020/030/040/041) + bucket-1 action record |
| 06df9d598d | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(sync): ocx sync now updates every client integration that is switched on |
| 06e1313577 | 2026-08-20 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): plan the bug-PR backlog consolidation as one stack plus siblings |
| 06ee2745e6 | 2026-08-07 | CODE | REJECT:test-only prior | - | opencodex_01 | test(probe): cover Windows ownership hardening gaps |
| 06ee963114 | 2026-07-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | oauth(pr132-stack): kind-aware state enforcement + sync submit validation, 4KiB input cap, modal i18n + aria-l |
| 0706074b80 | 2026-10-22 | CODE | REJECT:release-ci | - | opencodex_01 | ci(selector): flag process-signal code as Windows-sensitive (#7503) |
| 07142f9413 | 2026-09-18 | CODE | REJECT:docs-only | - | opencodex_01 | docs(structure): split runtime.md at the providers and adapters boundary (#4999) |
| 07161c5b95 | 2026-10-28 | CODE | NEW | windows-rooted-path-current-drive #68 | coordinator | fix(clients): reject drive-less rooted Windows path overrides (#7824) |
| 071b4d957f | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | perf(eventstream): use Bun native CRC32 for Kiro frame validation (#7631) |
| 071d291e65 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(cli): harden Orca home diagnostics |
| 0720efc6de | 2026-08-08 | CODE | REJECT:refactor | - | opencodex_01 | refactor(metadata): de-jawcode the bundled model-metadata pipeline |
| 072b8dfd5e | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(plan): close three of the four NEAR-PASS residuals before building |
| 072df52eb1 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(codex,gui): restore the plan and ticket badges on the main account card (#3423) |
| 072e7fe540 | 2026-10-22 | CODE | REJECT:test-only | - | opencodex_01 | test(update): let the test-scoped Windows ACL belt through the host-free helper (#7487) |
| 0735739665 | 2026-08-09 | CODE | REJECT:test-only | - | opencodex_01 | test(windows): assert the exact 8s identity-lookup timeout |
| 07376a7a28 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(claude): carry Claude Code's Advisor server tool on the translated Messages path (#8516) |
| 073ae69e26 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(cli): render quota bars in ocx provider quota (#2586) |
| 074344ff75 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(codex): make native process probe nonblocking |
| 0757b10e8f | 2026-08-09 | MERGE | REF | windowstyle-hidden-vs-windowshide #76 | coordinator | Merge pull request #1347 from wade19990814-hue/fix/windows-popup-hidden-spawn |
| 076c66d72b | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(providers): sanitize Claude Code Artifact tool schema for DeepSeek (#5892) |
| 076f588298 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(combos): address Codex review on catalog omission surfacing |
| 077668384a | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(ci): key the Bun crash retry on the signature that is actually stable |
| 077af3f9e1 | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(structure): correct the overview and runtime maps |
| 07886d776e | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(go): expand CLI management commands |
| 079f417c61 | 2026-08-17 | CODE | REJECT:test-only prior | - | opencodex_01 | test(windows): budget the thread-affinity LRU cases |
| 07a5cf2a7a | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(responses): scope the checkpoint continuation note to authorized work (#7003 review) |
| 07afa285de | 2026-07-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(cursor): upstream error mapping transport stability auto model request logs |
| 07d24f8e4f | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_01 | docs: record phase 80 path hardening |
| 07d7b91936 | 2026-07-22 | CODE | REJECT:release-ci | - | opencodex_01 | ci: improve issue intake, enforce minimum quality, and ping PR authors on wrong-branch retarget (#229) |
| 07e2ac9b41 | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | Derive the four telemetry pull requests from the landed recorder (#5347) |
| 07e6aeb41a | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(models): let the openai card set a context window per model |
| 07e7525b86 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(providers): register BigModel's Coding Plan endpoint, which #1100 was actually reported on |
| 07eb21136c | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(go/responses): keep the tool calls an upstream reports as non-function items |
| 07f943de1e | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(cli): stop logout and doctor --json reporting success for work they did not do |
| 07fab277a2 | 2026-07-26 | CODE | REJECT:repo-specific prior | - | opencodex_01 | feat(go): expose Windows service backend selection |
| 07fd19801f | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | chore(docs): update docs-site dependencies and fix audit findings |
| 081f64169f | 2026-11-11 | CODE | REJECT:release-ci | - | opencodex_01 | ci: run the three PR gates as one pull_request_target workflow (#8542) |
| 08428c439f | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(plan): lock model management identity and stacked delivery |
| 084829a634 | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): fix Wave 3/4 plan defects found in adversarial review |
| 084b0b7924 | 2026-07-23 | CODE | REJECT:docs-only | - | opencodex_01 | docs(devlog): archive finished plan units and record codex-rs research |
| 084e8af929 | 2026-09-10 | CODE | REJECT:docs-only | - | opencodex_01 | docs(readme): resync every non-English README and gate them against drift (#4151) |
| 0856b0cb77 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(providers): add Baseten to the free provider directory |
| 085be23e08 | 2026-07-31 | CODE | REJECT:repo-specific | - | opencodex_01 | fix: address issue #764 |
| 0866f2fa67 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(clients): honor PI_CODING_AGENT_DIR for the pi client |
| 0873b5c92c | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(dashboard): read management health and link the account-mode badge (#8535) |
| 0889973644 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(catalog): add modelPickerOrder to customize the Codex model-picker order |
| 088a4174d8 | 2026-07-18 | CODE | REJECT:repo-specific prior | - | opencodex_01 | fix(ci): make windows test paths and platform assertions cross-platform |
| 089320e88c | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_01 | docs: define lane D verification and handoff [skip ci] |
| 089b15fe26 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(catalog): refresh Azure vision and token metadata during discovery (#6794) |
| 08a85175f3 | 2026-09-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(anthropic): apply the live sampling and tool-choice contract to every Claude family (#6217) |
| 08a95ac2a1 | 2026-07-20 | DOCS | REJECT:docs-only | - | opencodex_01 | docs(devlog): 260720 toks/price observability roadmap — research 000-004 + decade docs 010-040 |
| 08bc64071f | 2026-06-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(cursor): enable live transport bridge |
| 08be16fe6a | 2026-07-23 | CODE | REJECT:refactor | - | opencodex_01 | refactor(catalog): split catalog.ts (2426) into 7 acyclic modules + 11-line facade |
| 08d7f3feca | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | feat(go): complete OAuth management injection parity |
| 08d80f24a9 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_01 | fix(link): restore local routing when a Link Child stops (#7736) |
| 08d8ed5e93 | 2026-08-02 | CODE | REJECT:docs-only | - | opencodex_01 | docs(plan): give the roadmap a compiler instead of lowering its bar |
| 08da451ef0 | 2026-06-26 | DOCS | REJECT:docs-only | - | opencodex_02 | [agent] docs: devlog 360 — plan PR #37 router effort hydration → dev |
| 091b7f3e0d | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(devlog): lock the L7 wordings for #4215 and #4200 |
| 0929e6efc6 | 2026-10-25 | CODE | REJECT:test-only | - | opencodex_02 | chore(test): align Bun runner with the 1.4.4 security baseline (#7627) |
| 092dd04084 | 2026-09-06 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(claude): apply hub-issued Desktop model identities remotely |
| 093968189d | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(catalog): preserve callable Kimi and Grok models |
| 095db442f4 | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(providers): identify opencode-free with the client User-Agent it claims |
| 0978221a17 | 2026-08-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(codex): address CodeRabbit round on the rebased head |
| 0996ecb59b | 2026-09-24 | CODE | REJECT:repo-specific | - | opencodex_02 | fix: close four regressions from the 260923 bundle round (#5720) |
| 09a50299e6 | 2026-08-30 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(windows): reuse unchanged startup task listing (#2928) |
| 09b29b9ac8 | 2026-08-02 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(service): confirm serving on Windows too, for both backends |
| 09b5585807 | 2026-11-02 | CODE | REJECT:repo-specific | - | opencodex_02 | fix: refuse links at SQLite store paths on Windows and rebalance CI shards for the new affinity tests (#8102) |
| 09cd45daa5 | 2026-10-02 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(update): check and pin the npm cache root before staging (#6288) (#6395) |
| 09f8e5ebfe | 2026-09-29 | CODE | REJECT:test-only | - | opencodex_02 | test: fix two Windows path regressions in service tests (#6202) |
| 09f9d43644 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(link): a Child carries Codex's Responses WebSocket over its link when the Home advertises it (behind a cl |
| 09fa0b5a97 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(gui): seed Home, SetupHub, and profile caches to stop refresh flicker |
| 0a051501ff | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_02 | fix(test): widen aborted/invalid JSON 400 auth budgets on Windows |
| 0a058d8d6a | 2026-07-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(claude): reclassify transient upstream 5xx as Anthropic 529 overloaded (parallel-session WIP, verified: t |
| 0a0a8821b1 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(management): preserve the account-failover opt-out across a provider overwrite (#2568d) (#2642) |
| 0a0ac409fa | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(export): resolve OpenClaw the way OpenClaw resolves itself |
| 0a10d0b5c9 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(lab): close CL-07 producer isolation and persistence gaps |
| 0a1d87eb35 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(command-code): strip post-prose tool_call echoes that match a native call (#6177) |
| 0a207207dc | 2026-08-14 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(windows): remove native service on fresh scheduler install |
| 0a30c55130 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(messages): normalize streamed Messages error events (#8164) |
| 0a6287865d | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | [agent] fix: carry tool-result images and state unsupported modalities instead of dropping them (#4539) |
| 0a720d1e72 | 2026-08-20 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(devlog): record CI state and the campaign end state |
| 0a89b416a9 | 2026-09-13 | CODE | REJECT:docs-only | - | opencodex_02 | docs(devlog): plan the Devin landing, TTFB deadline and prompt-cache work (#4446) |
| 0a89e8fbc6 | 2026-08-10 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(devlog): 260810 release train and triage — plan, two audit rounds, security gate |
| 0a8e1c6628 | 2026-07-20 | DOCS | REJECT:test-only | - | opencodex_02 | chore(devlog): archive 260720 windows-service + claude-authmode plans to _fin |
| 0a90477616 | 2026-08-14 | CODE | COVERED | bun-ps-windowstyle-argv | opencodex_02 | fix(windows): avoid PowerShell WindowStyle argv under Bun |
| 0a9815cf74 | 2026-09-05 | MERGE | REJECT:test-only | - | opencodex_02 | Merge pull request #3629 from lidge-jun/codex/win-native-fixture-fix |
| 0a99ba4111 | 2026-10-06 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(claude): migrate legacy Windows local-CA ACLs and stop re-inspecting unchanged files (#6645) |
| 0aa13c114e | 2026-07-26 | CODE | REJECT:repo-specific | - | opencodex_02 | feat(go): port Claude Desktop profiles and apply state |
| 0aa35f36ed | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(go/storage): delete matched threads and everything pointing at them |
| 0ab0d74745 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_02 | docs: record runtime landing and preserve mixed-pool follow-up |
| 0ab7bff2df | 2026-07-31 | MERGE | REJECT:refactor | - | opencodex_02 | Merge branch 'dev' into fix/764-winsw-env-and-liveness-probe |
| 0ae7e91d75 | 2026-09-16 | CODE | REJECT:ui-only | - | opencodex_02 | fix(gui): keep sidebar version badges fully readable (#4738) |
| 0aeaf0cb6b | 2026-10-24 | CODE | REJECT:docs-only | - | opencodex_02 | fix(i18n): complete Turkish dashboard copy and documentation (#7565) |
| 0af17fbfde | 2026-07-31 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | fix(windows): route every gh and release command through the shared launcher |
| 0b006b66aa | 2026-07-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(claude): bound native passthrough body occupancy — idle-only stall guard + byte cap (devlog 260716_passth |
| 0b13396af4 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(protocols): enforce explicit-empty tool catalogs across delivery paths (#7058) |
| 0b15ca57ca | 2026-08-09 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(v2): address integration review blockers |
| 0b30283b6d | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(providers): give Claude 4.6/4.7 their 1M context windows; authoritative [1m] in generated profiles |
| 0b64a44d3b | 2026-08-03 | CODE | REJECT:docs-only | - | opencodex_02 | docs(fab00): spike plan + disposable task-kernel spike source |
| 0b66aa76ac | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(go/cli): finish the JSON.parse alignment I broke reaching for it |
| 0b770b4fd6 | 2026-09-06 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(client): restore Desktop state across connection lifecycle |
| 0b77e39cc2 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(go/cli): match encodeURIComponent and prove the wp2 wire contracts |
| 0b7a771942 | 2026-08-22 | DOCS | REJECT:docs-only | - | opencodex_02 | devlog: record the late #2362 review and what retirement cost |
| 0b89a77b5a | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(catalog): bound custom native-id effort lists on gateways [skip ci] |
| 0b8d95c4a8 | 2026-06-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(openai-chat): strip bracketed [1m] suffix from wire model id |
| 0b8e608c06 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(deepseek): restore live upstream streaming on the Responses wire |
| 0bbbad5db0 | 2026-07-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix: alibaba-token-plan-intl reviewer fixes + tests |
| 0bbd34a7b0 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | 支持 DeepSeek Harness：接入一等客户端 |
| 0bccc8a0ae | 2026-08-03 | CODE | REJECT:test-only | - | opencodex_02 | test(responses-state): probe a genuinely dead pid for the symlinked-sweep test |
| 0bdf33468f | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(service): preserve unrelated authenticated loopback proxies (#7509) |
| 0be28c4b09 | 2026-07-26 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(update): skip redundant GUI restart after npm self-update |
| 0bf2a10f26 | 2026-08-28 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(devlog): audit the wp3 amendment and fix four defects in it |
| 0bf9d080b9 | 2026-09-04 | CODE | REJECT:docs-only | - | opencodex_02 | docs(devlog): record the 260904 bug backlog closeout (#3446) |
| 0c0359fec7 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_02 | Replace Models screenshot with cropped UI crop |
| 0c0888bed1 | 2026-11-13 | CODE | REJECT:release-ci | - | opencodex_02 | ci: lint and test ocx-child as a Linux step of the remote-helper job (#8635) |
| 0c1530906a | 2026-12-04 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(es): translate the one-time record cleanup for a refused start (#9341) |
| 0c1d5dd392 | 2026-09-09 | MERGE | REJECT:test-only | - | opencodex_02 | Merge pull request #4099 from lidge-jun/codex/ci-config-mutation-lock-windows |
| 0c30f9d766 | 2026-07-29 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(plan): record the unwired Cursor pre-commit retry |
| 0c32c8132d | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(claude): expose native Fast selectors with 1M context (#7748) |
| 0c3fd3fbb9 | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | Fix startup recovery on specific bind addresses (#8046) |
| 0c45969a84 | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(catalog): skip byte-identical models-cache writes so a start cannot claim disk state changed (#5108) |
| 0c58344be0 | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(log-guard): Reclaim - Part 3 (#1732) |
| 0c69c6b7f8 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(devlog): plan the governance intake — dev2-go PRs, PR split, maintainer addition |
| 0c6ef39646 | 2026-08-01 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(storage): disarm terminate timeout before OS-join settle |
| 0c745bd825 | 2026-09-15 | CODE | REJECT:refactor | - | opencodex_02 | refactor(codex): split the codex auth management API |
| 0c74947006 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(codex): stop scoring an elapsed 5-hour window against a pool account (#7994) |
| 0c8e483b49 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(server): single-use local capability for the desktop account switch (#5930) |
| 0ca81ff5c5 | 2026-11-14 | CODE | REJECT:release-ci | - | opencodex_02 | ci: give each macOS shard 30 minutes (owner decision) |
| 0caeba0a3a | 2026-09-18 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(oauth): keep Devin migration account-bound (#4937) |
| 0cb977666e | 2026-07-28 | CODE | REF | path-dot-hijacks-bare-npm #76 | coordinator | fix(windows): prevent update cwd command hijacking |
| 0cbd104eac | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(server): add per-provider upstreamHttpVersion to pin Bun fetch HTTP version |
| 0cc137bdbb | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(go/cli): add the management-plane primitives the ported commands need |
| 0cc5a5958d | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(workflow-budget): make per-task ceilings configurable from config and dashboard (#7960) |
| 0cd21698a8 | 2026-10-07 | DOCS | REJECT:docs-only | - | opencodex_02 | fix(deps): bump @modelcontextprotocol/sdk to 1.31.0 for GHSA-6qxp-vccf-f47h |
| 0cda6c7f04 | 2026-07-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix: strict arg parsing, mutating --json, richer model metadata |
| 0cf3df3417 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(ocx-child): bound WebSocket event retention (#8801) |
| 0d17425f5c | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(gui): give every OAuth login surface the same copy affordance (#544) |
| 0d2de73345 | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(claude): avoid retries for definite context overflow (#8211) |
| 0d3b1fa9f3 | 2026-11-14 | CODE | REJECT:test-only | - | opencodex_02 | test: compare the release-gate binary by native canonical path, and bound the cold ocx-child build apart from  |
| 0d3e1a85c2 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(gui): auto-retry npm update check on latest_unavailable with Retry button (#77) |
| 0d415bc732 | 2026-11-07 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(link): settle config ACL before native apply admission |
| 0d419a26f9 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(devlog): record A and M7/M8 landings [skip ci] |
| 0d42ebcbbe | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(triage): map the open bug surface and lock the stack order |
| 0d6424f80d | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(responses): surface provider 413 as terminal context overflow (#3177) |
| 0d691be839 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(anthropic): add Claude Fable 5.2 pricing, fast mode and provider rows (#8466) |
| 0d73d6557b | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(images): relay Codex image_gen to xAI Imagine with Grok OAuth (carry of #2083) (#2986) |
| 0d7fd9853a | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(codex-auth): add manual redirect-URL/code paste for headless account add (#183) |
| 0d8cde2132 | 2026-12-04 | DOCS | REJECT:docs-only | - | opencodex_02 | docs: remove ocx.pid and runtime-port.json once for a record from 2.100.13 or earlier; Windows identity check  |
| 0d98205fcd | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(codex): harden quota history dates and producer regression evidence |
| 0d99a23134 | 2026-10-03 | CODE | REJECT:test-only | - | opencodex_02 | test(nous): drain Windows ACL work before removing test homes |
| 0d9cfb8074 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(go/registry): make the two provider tables agree, and keep them that way |
| 0db639aeac | 2026-09-05 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(quota): complete reset route metadata and portable regression fixtures |
| 0db8066c01 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(gui): let Logs be filtered by model or provider (#3115) |
| 0dc01cdaaa | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(openai): allow canonical fake-IP addresses on provider PATCH (#3133) |
| 0dc315b95a | 2026-11-19 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(codex): write portable sibling model catalog bindings (#8912) |
| 0dd295839c | 2026-08-07 | DOCS | REJECT:docs-only | - | opencodex_02 | docs: add Turkish README translation (README.tr.md) |
| 0deb8fd480 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(subagents): initialize force settings on first run without replacement |
| 0deda7caff | 2026-07-25 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(service): use one UAC for create+run and fail closed on /run |
| 0e13d6b062 | 2026-09-14 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(devlog): close the 260914 triage round-lane unit (#4558) |
| 0e2a86dd79 | 2026-10-13 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(claude): reject non-regular Desktop configuration reads (#7036) |
| 0e37f38394 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(lib,claude,server,vision): fall back to the bind address for local inference |
| 0e443d8d8a | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(hardening): declare the four routes this phase adds |
| 0e6ac986a8 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(claude-desktop): per-client model visibility for the Desktop list (#7769) |
| 0e92714db3 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | docs(devlog): archive by what shipped, not by what the notes say |
| 0eaa7b2ee2 | 2026-11-30 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(windows): require opt-in for UAC during fresh scheduler installs (#9228) |
| 0eafdf8aba | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(combos): honor dotted Devin override keys for hyphenated requests (#8871 follow-up) (#8875) |
| 0eb5897682 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(responses): recognize exact case-insensitive media types (#7768) |
| 0eb8cd0eaa | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(cursor): use Bun glob matching for native grep (#7630) |
| 0ebb8fceba | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | chore: untrack .codexclaw goalplan artifacts |
| 0ed29aa055 | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(routing): surface unknown cost-cap outcomes on allow path |
| 0ef04e6403 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(cli): stop start shadowing a live configured-port proxy, and retry health (#3106) |
| 0efaeb7d10 | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(providers): protocol-based import criterion — add Kilo, Copilot, GitLab Duo, CF Gateway |
| 0f2105d784 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(responses): widen the agent_message ciphertext repair after review |
| 0f24f31384 | 2026-08-04 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(native-main): address review follow-ups |
| 0f2b1013cc | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(subagents): resolve bare combo aliases in entryParts and subagentModelForce (carry #9150) (#9315) |
| 0f2ec7adb0 | 2026-10-02 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(update): release the restart lease before the service refresh (#5760) (#6404) |
| 0f30b3959f | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(claude): do not let a non-registering row veto a bare context key (#2485) |
| 0f3286c375 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat: add opt-in plaintext V2 subagent mode (#7376) |
| 0f4b95bee1 | 2026-08-17 | CODE | REJECT:test-only | - | opencodex_02 | test(windows): budget the two-server lifecycle case |
| 0f4c8d4a0f | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(protocols): protocol paths as a first-class concern — PF-01..PF-12 (#5820) |
| 0f61ab6ed2 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(devlog): record the published lane branches and the wp2 publish plan |
| 0f642c45a9 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(codex): preserve credit recovery retry hints and scoped cooldowns (#7622) |
| 0f645e43f9 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(ci): require shared quantifiers to bind to concrete failure tokens |
| 0f7ba8c5ce | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_02 | docs: record combo quota carry roadmap |
| 0f8936b1f6 | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_02 | test(windows): retain an owned module cache in composed fixtures [skip ci] |
| 0f99666c85 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(substrate): define what the contract referenced, and stop overclaiming |
| 0fac612a93 | 2026-11-09 | CODE | REJECT:refactor | - | opencodex_02 | Revert 14 PRs admin-merged on CI alone without required review (#8402) |
| 0fb3603e03 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(providers): add Crusoe Serverless Inference preset (#4988) |
| 0fb3dcbf6a | 2026-09-25 | CODE | COVERED | unlink-while-open-ebusy | opencodex_02 | fix(lab): close the pinned scratch root after fixture write |
| 0fc96b0279 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(claude): label routed /v1/models rows from modelDisplayNames (#7817) |
| 0fd747aee5 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(go/config): honour modelReasoningSummaryDelivery per model |
| 0fecab8736 | 2026-07-20 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(service): abort native uninstall when the SCM registration is unverifiable |
| 100ab90fb6 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix: disable header-arrival deadline for local upstreams by default (#7472) |
| 101aee79e7 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(release): wait for npm to serve a new version before verifying it (#8477) |
| 1023db4403 | 2026-08-13 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(devlog): memory ownership re-audit and patch roadmap for Bun canary dogfood |
| 1025acd4b1 | 2026-10-22 | CODE | COVERED | unlink-while-open-ebusy | opencodex_02 | feat(fallback): OCX-11 fallback off per scope, with home_unreachable on Children (#7482) |
| 1029e37cdd | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_02 | test(subagent): raise fallback suite budget for Windows ACL hooks |
| 102ccee612 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(providers): guard MiniMax seed refresh by destination (#7829) |
| 102f8c659f | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | docs(site): Astro Starlight developer documentation site |
| 103310a8f5 | 2026-07-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(claude): ocx claude launcher + gateway model discovery aliases |
| 103d0f7bfa | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(usage): bucket Grok traffic under its own surface, and stop the codex filter swallowing claude-desktop |
| 10428d0120 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(codex): switch accounts at 100% by default and make spending ChatGPT credits opt-in (#6444) |
| 105afe8f39 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(go/server): trust loopback by hostname and gate Host before Origin |
| 105ce99314 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(cli): expose account policy and runtime settings workflows |
| 10683e3778 | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_02 | test(go): finalize CLI track compatibility |
| 1068f1d6ca | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(devlog): 260806 disposition sweep — audited 10-item plan, matrix, decade docs |
| 107d1adf2a | 2026-06-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(cursor): expose safe dashboard preset |
| 10972dd966 | 2026-11-08 | CODE | REJECT:repo-specific | - | opencodex_02 | Add offline signed-update verification and checkpoint codec (#8294) |
| 10ab2e8b01 | 2026-08-01 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(storage): join Workers via drainAndShutdown in isolate suites |
| 10b378251b | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(subagents): reject unverified force context markers |
| 10b3dee585 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(quota): tighten zai window matching and legacy fallback gate |
| 10c9498559 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(web-search): sanitize relayed citation sources |
| 10d063b302 | 2026-10-05 | CODE | REJECT:test-only | - | opencodex_02 | fix(test): keep armed test processes out of the real Codex home (#6591) |
| 10fbda2e03 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(responses): honor proxy routing for upstream websocket |
| 110235d470 | 2026-12-05 | CODE | REJECT:test-only | - | opencodex_02 | test(update): register the stderr reason write and the forwarded downgrade plan in the update lint (#9364) |
| 1112f5b958 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(qoder): forward Qoder CN images through shared coding-agent projection (#7536) |
| 11319c1948 | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_02 | docs: document Codex shim auto-restore |
| 1137946750 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(go/images): port image-bridge activation with the endpoint pinned |
| 1139363895 | 2026-09-06 | CODE | REJECT:test-only | - | opencodex_02 | test(catalog): distinguish inherited defaults from empty custom catalogs |
| 115fa0322c | 2026-10-02 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(service): keep backup names out of Windows cmd logging (#6455) |
| 11731c303b | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(claude-desktop): recover missing profile aliases from partial 3P registry (#9369) |
| 11751d9011 | 2026-06-29 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(storage): expand #42 epic to jawdev granularity |
| 118ba3241e | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(providers): address Codex + CodeRabbit findings on quota probes and UI |
| 118c766464 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(go/cli): add `models enable`, `disable`, and `provider` visibility |
| 119ed2b6db | 2026-09-23 | CODE | REJECT:refactor | - | opencodex_02 | chore(repo): retire docs/ and host PR screenshots on the pr-assets branch (#5593) |
| 11a0e095e3 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(providers): address review on the Command Code preset |
| 11c3f7e324 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(cli): add per-account quota to ocx account list (#2587) |
| 11e11795cf | 2026-09-13 | CODE | REJECT:refactor | - | opencodex_02 | refactor(service): split service.ts into platform leaves [skip ci] |
| 11ea34538e | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat: add Claude Opus 5.5 pricing, 1M context and provider rows (#5577) |
| 11f1119718 | 2026-09-15 | CODE | REJECT:refactor | - | opencodex_02 | refactor(bridge): split bridge.ts behind a facade (#4672) |
| 11f943ddcf | 2026-06-19 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(web-search): implementation log — Phase 1+2 done, runtime findings, remaining work |
| 12025981e5 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(codex): stop pool accounts from spending the native main account (#7398) (#7414) |
| 1205668272 | 2026-08-03 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(codex): lease native login staging writers |
| 1214d28542 | 2026-07-29 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(go/cli): close the account-auth review findings |
| 121ecbced5 | 2026-08-25 | CODE | REJECT:test-only | - | opencodex_02 | test(usage): stop asserting the overlay version against a moving oracle |
| 122f8dba98 | 2026-07-20 | CODE | REJECT:test-only | - | opencodex_02 | test(service): make winsw missing-exe probe test platform-aware |
| 1231e9a97d | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(providers): rename qwen-portal to Qwen Cloud + fix baseUrl (#185) |
| 123cf9e597 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(plan): fold audit-round-1 FAIL blockers into wt2 decade docs |
| 1241021d8b | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(kiro): key the Builder ID wire path off the resolver's own verdict |
| 124a2b1487 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(codex): keep native eligibility metadata off routed catalog rows (#2862) |
| 124c57b1f8 | 2026-09-03 | CODE | COVERED | spawn-npm-enoent-einval | opencodex_02 | feat(provider): add Qoder Global PAT provider |
| 124d1e09b6 | 2026-08-14 | CODE | REJECT:test-only | - | opencodex_02 | test(lab): remove duplicate source-shape regressions |
| 1251d31a59 | 2026-08-09 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(lab): close CL-02 phase-2 independent-review blockers |
| 125a6054c2 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(update): create the npm stage's lib directory for the strict script policy |
| 12760bb0e1 | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(accounts): auto-pause repeated permanent account refusals (#7153) |
| 1281d3696d | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_02 | test(update): align Windows restart import inventory (#8673) |
| 129406f1f0 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(claude): first-party Desktop Code tab model bindings (#5681) |
| 12a291b1d9 | 2026-08-23 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(codex): preserve routed history provenance |
| 12aff01022 | 2026-07-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(auth): multi-account OAuth store + API-key pool with management API |
| 12c0ec6edb | 2026-10-28 | CODE | REJECT:repo-specific | - | opencodex_02 | fix(windows): verify private lifecycle runtime roots before ACL propagation (#7903) |
| 12c248f52b | 2026-09-10 | DOCS | REJECT:docs-only | - | opencodex_02 | docs(devlog): Cursor ACP -> OpenCodex feasibility investigation (#4186) |
| 12cb129d42 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | fix(responses): reject Fernet-shaped agent plaintext (#5239) |
| 12d0374211 | 2026-09-18 | CODE | REJECT:product-feature | - | opencodex_02 | feat(codex): attest selected CLI installation safely (#4978) |
| 12d0c34d2e | 2026-08-15 | CODE | REJECT:ui-only | - | opencodex_02 | feat(gui): surface Codex staleness on the models tab |
| 12d5c1bfbd | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_02 | feat(claude): configure CLI tier defaults and explicitly apply user settings (#6934) |
| 12eae74ec2 | 2026-07-31 | MERGE | REJECT:refactor | - | opencodex_02 | Merge pull request #780 from lidge-jun/fix/764-windows-service-stop |
| 12eeebd1d9 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(integrations): patch Kimi's config.toml in place instead of rewriting it (#9196) |
| 12f5876fd2 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): classify a sub-day quota header window as the 5h burst (Plus/Team) (#2646) |
| 12fce68f3c | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | docs(devlog): archive the 48 units whose work landed on dev |
| 130165818f | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix: apply CodeRabbit auto-fixes |
| 130be8dbd2 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(catalog): carry native display labels with normalization contract [skip ci] |
| 131573e36a | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(oauth): stop OAuth login from deleting a stored provider API key (#491) |
| 13212e6ef8 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat: add provider-independent advisor runtime (#5955) |
| 1330dd6a5a | 2026-07-07 | CODE | NEW | wsl-custom-automount-root #71 | coordinator | fix(wsl): honor wsl.conf automount root + systemd/localhost guidance |
| 13429bedc6 | 2026-08-15 | CODE | REJECT:test-only | - | opencodex_03 | test(adapters): use canonical mimo-free endpoint in registry authority fixture (#1714 guard) |
| 135133683e | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(integrations): a management API that never guesses a home |
| 1361710d9f | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(devlog): close the campaign |
| 137164e3eb | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | Extend Windows takeover startup budget (#6400) |
| 1374efd739 | 2026-07-30 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(plan): record the storage read-direction port and split the delete direction |
| 1375a47b7d | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(proxy): activate macOS defaults with bounded exception translation |
| 1386e3d4a0 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): sustain quota window activation [skip ci] |
| 1394b3408a | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(devin): Cognition cloud provider, carried from #4078 and hardened (#4285) |
| 13a76a38a9 | 2026-07-31 | CODE | NEW | run-registry-command-260-limit #66 | coordinator | fix(tray): keep the Windows autostart Run entry under 260 characters (#696) |
| 13a870a7a6 | 2026-07-26 | CODE | REJECT:repo-specific | - | opencodex_03 | fix(service): address CodeRabbit Windows elevation review follow-ups |
| 13b129bfd6 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(go/management): answer /api/models with the oracle's row array |
| 13bbe72df6 | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_03 | test(storage): shorten non-Windows worker churn under isolate |
| 13c36cdee5 | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(plan): close the devlog publication unit against what actually landed |
| 13ca31d38d | 2026-09-11 | CODE | REJECT:test-only | - | opencodex_03 | test(service): cover the launchd repair protocol and the load tri-state |
| 13d5185970 | 2026-06-30 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(140): copy-paste-ready vertex(11/12) + antigravity(21/22) hardening specs |
| 13ecbdddc0 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(provider): add a Claude Code CLI subscription provider (#5712) |
| 13f48dbfc6 | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(integrations): name the two defects the toggle work actually has to fix |
| 1407f044c4 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(go): activate provider quota fetching |
| 1450238ee5 | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(lab): address PR review findings |
| 1465ed9999 | 2026-07-03 | CODE | REJECT:refactor | - | opencodex_03 | refactor(kiro): import shared abort/sleep helpers from upstream-retry |
| 14692abe3b | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): keep profile keys OpenCodex does not manage (#8074) |
| 14718280ed | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_03 | test(claude-cli): scope the async stdout-pipe probes to POSIX and pin the Windows outcome (#8666) |
| 148cfef814 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(startup): let the Codex shim run under OpenCodex Desktop without a competing proxy (#6971) (#7032) |
| 14913d98ad | 2026-09-27 | CODE | REJECT:test-only | - | opencodex_03 | test(plugins): pin the current user in the foreign ACL principal cases |
| 14a1f37c31 | 2026-06-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex-routing): re-evaluate quota for bound threads so long-lived sessions switch |
| 14a73cf6ec | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_03 | test(config): expect config-mutation ACL timeoutMemoKey |
| 14b20def27 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(codex): add exact account routing (#671) |
| 14bb4033f8 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(cli): bound connect readiness launcher inspection |
| 14bceabc41 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(plan): fold the A-gate blockers into the roadmap |
| 14c8214d8b | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(providers): route Copilot Responses-only models off chat completions |
| 14cc0d4216 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(codex): the history unit, off the caller thread and behind one message |
| 14d4f54b00 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(go/responses): an ordinary provider error belongs in the stream, not instead of it |
| 14dde562bb | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(ci): harden PR target draft conversion and issue-quality Version gates (#631) |
| 14e57661fe | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat: codexAccountMode surfaces — Providers Pool/Direct control, CodexAuth banner rework, mode PATCH, runtime  |
| 14eae93c89 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(plan): reclassify Plugins after reading the OR it actually depends on |
| 14fa422e02 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(meta): preserve destinations when refreshing saved model rosters (#7735) |
| 14fc3fc226 | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(oauth): Anthropic + Kimi true OAuth login (Cycle 2) |
| 14fd4e773b | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(providers): add the MiMo token-plan preset on the Chat wire (#1158) |
| 1525c2a9e0 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(go): activate provider and tray production routes |
| 153f8aab60 | 2026-08-06 | CODE | COVERED-NOT-CITED | localized-cli-output-parsing (REF dropped on verification: Inspects task definition XML ownership, not localiz | coordinator | fix(probe): walk the Windows service definition chain for ownership |
| 153fbfd15f | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(sse): reconcile delayed LF in terminal repair |
| 1540ad4a02 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(router): warn when a pinned provider discards a configured baseUrl |
| 1549a74f6a | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(providers): add DeepSeek Harness authenticated account provider (carry #6293) (#7164) |
| 15534e0bc2 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(ci): skip isolate worker-spawn hammers on linux |
| 1559b746dc | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | docs(site): show the SignPath attribution and code signing policy on the download section (#7571) |
| 155fc9c03f | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | docs(responses): align service_tier contract across types, docs, and locales |
| 156b10ead1 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(devlog): rewrite the governance plan after the audit found it would not take effect |
| 1584e9b2ea | 2026-11-28 | DOCS | REJECT:docs-only | - | opencodex_03 | pr-assets: #9172 Windows npm Child local-update guidance |
| 1593f3edf2 | 2026-07-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | docs: add sub-agent surface guide to Starlight docs-site |
| 159d2ab183 | 2026-08-17 | CODE | REJECT:repo-specific | - | opencodex_03 | fix(windows): keep catalog discovery off request event loop |
| 15b0f701eb | 2026-09-01 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(devlog): close merge train round 3 (#3140) |
| 15b38cb0e2 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | chore(ci): take every Bun pin from package.json (#7818) |
| 15b43e51c4 | 2026-09-03 | CODE | REJECT:test-only | - | opencodex_03 | test: make provider-option E2E hermetic (#3301) |
| 15cf4c9018 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(link): show a Child's tunnel state in ocx connect status (#8496) |
| 15d0e8bf78 | 2026-09-07 | MERGE | REJECT:refactor | - | opencodex_03 | chore(release): promote 2.45.0-preview.20260907 (#3814) |
| 15d83ba15d | 2026-07-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(adapters): forward prompt_cache_key through openai-chat adapter (#217) (#224) |
| 15dfa2700c | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(observability): response-store metrics + BizRouter preset |
| 15f39a3036 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): borrow the app-bundled catalog only when no Codex CLI resolved (#8419) |
| 16104310f4 | 2026-09-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(release): prepare preview platform bundles |
| 161a163e91 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): fence native-main metadata reads |
| 161a9f7492 | 2026-07-18 | CODE | REJECT:test-only | - | opencodex_03 | test(combos): prove catalog and usage closeout end to end |
| 163692a19b | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(service): write service definitions owner-only, they can carry a proxy credential |
| 163d013ca2 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(go/storage): port the satellite write locks |
| 163d7e50ee | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(devlog): record the post-split rebase and which deferrals still stand |
| 163e21c3ca | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(lab): refresh CL-00 acceptance after CodeRabbit |
| 164786a41e | 2026-10-05 | CODE | REJECT:test-only | - | opencodex_03 | test(cli): make audio device refusal and login child import portable to Windows (#6599) |
| 164bd2b36a | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | wp3: land four small contributor changes and the missing feedback-callback test (#4053) |
| 165f1a83a8 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix: preserve configured Alibaba Token Plan base URL (#189) |
| 166a4345ba | 2026-11-02 | DOCS | REJECT:docs-only | - | opencodex_03 | Add GUI design system v2 screenshots |
| 167881a850 | 2026-10-04 | CODE | REJECT:refactor | - | opencodex_03 | refactor(cli): separate capability data and task references |
| 16792a68f5 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(integrations): fold every accepted blocker back into the three failing phases |
| 1687636193 | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(runtime): close ownership mutation races (#5426) |
| 1689466ac8 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(lab): address third CodeRabbit round for CL-07 fabric producer |
| 16998e4828 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(go/config): accept fractional image numbers instead of failing the load |
| 16a4c46912 | 2026-12-03 | CODE | REJECT:test-only | - | opencodex_03 | test(quota): keep Mistral and Kimi budget fixtures valid across reset dates (#9265) |
| 16be33d9a3 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(devlog): 260726 PR rework v2 roadmap — 14 open PRs classified |
| 16bffe235f | 2026-08-16 | MERGE | REJECT:refactor | - | opencodex_03 | Merge pull request #1805 from ntdatt812/fix/windows-test-sandbox-known-folders |
| 16c7f1ee12 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(responses): apply a raw patch envelope submitted as the exec body (#3498) |
| 16cb65b414 | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | Rework #4942 and #4989 into one ambiguous-resend gate with one grant per request (#5342) |
| 16cd41b40a | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(grok): name the dashboard coupon surface in the API reference and structure docs |
| 16d36fb927 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): preserve shim ownership across APFS reboots (#7061) |
| 16ea244e46 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | Revert #5697 for the 2.65.0 release (#5770) |
| 16f18d6543 | 2026-09-11 | CODE | REJECT:test-only | - | opencodex_03 | test(oauth): await guardian fixture ACL hardening before cleanup (#4104) |
| 172c6047c7 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(devlog): correct the plan after the fourth audit — sticky automation, live PR state, real approval |
| 174f03b60f | 2026-08-22 | DOCS | REJECT:test-only | - | opencodex_03 | docs(lifecycle): sync Windows bare-service fail-closed caveat across all 7 locales |
| 174ff40952 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(devlog): issue/PR triage research inventory (260802) |
| 175c68cf54 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(command-code): restore upstream-required git config fields with real values |
| 17c4c4978b | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(go): restore provider capability roster parity |
| 17c657c887 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(diagnostics): distinguish spill ACL timeout origins [skip ci] |
| 17d5c5e6ae | 2026-09-16 | MERGE | REJECT:refactor | - | opencodex_03 | Merge pull request #4759 from lidge-jun/codex/win3-elevated-registration-length |
| 17d6e8498d | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(update): release the Bun updater lease around service-manager starts (#5760) (#6407) |
| 17dbbac08d | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | docs(devlog): archive 205 landed units from _plan to _fin (#6884) |
| 17ec899e40 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(cli): bound the star-prompt agent deferral (#879) |
| 17faddd240 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(bench): close the eight gaps the benchmark self-audit surfaced |
| 180ecc7c5c | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(claude): never spawn the Claude Keychain lookup synchronously (#8161) (#8569) |
| 18167766b2 | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(link): restore standalone file integrations on disconnect |
| 1824262731 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | docs(devlog): 260725 버그 스윕 종료 요약 |
| 18289dc9a9 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(responses): bound continuation admission, snapshot read, and spill replay |
| 1828cb150e | 2026-08-17 | CODE | REJECT:repo-specific | - | opencodex_03 | fix(windows): keep icacls spawn stdio types inferred |
| 182b356b30 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): refresh expired native main auth.json tokens (#2221) (#2848) |
| 182b4a95e4 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(claude): treat long windows as 1M on every Claude surface (#6780) |
| 1831193294 | 2026-09-17 | CODE | REJECT:test-only | - | opencodex_03 | test(budget): give a Windows child spawn the cold-start headroom it measures (#4830) |
| 1846fe6915 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(release): fail closed when draft state lookup fails (#5763) |
| 1849b947b3 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(moonshot): China endpoint choice and host-scoped CNY balance |
| 1865d1615e | 2026-09-06 | CODE | REJECT:test-only | - | opencodex_03 | test(ci): verify macOS serial ownership and failure propagation |
| 18728dab83 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(history): refuse legacy relabels when rollout evidence is incomplete (#9292) |
| 187a4ac7fb | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(providers): add Kimi K3 models |
| 1883f2fff9 | 2026-09-20 | DOCS | REJECT:docs-only | - | opencodex_03 | docs: record fourteen verified contract issue closures (#5218) |
| 188d925e7e | 2026-09-10 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(devlog): close the 2.50.0 unit with the delivery record |
| 18a6319b88 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_03 | docs: record verified descendant landing amendment for A stack |
| 18cf8435f7 | 2026-07-07 | CODE | NEW | wsl-inherits-windows-path #71 | coordinator | fix(wsl): guard against WSL+Windows dual Codex installs |
| 1907b906ab | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(lab): CL-04 CLI and management read surfaces |
| 1909deb61c | 2026-10-05 | MERGE | REJECT:refactor | - | opencodex_03 | Merge branch 'codex/cli-parity-foundation' into codex/cli-parity-providers |
| 191572b76c | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(claude): apply per-model compact windows at launch (#8688) |
| 192f6eb931 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(cli): complete transient restart failures without a second proxy (#6169) |
| 19642b3a8c | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(quota): preserve Codex and Anthropic quota windows (rebase of #2490) (#2572) |
| 1972cdb99d | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | Merge train 10A: idle windows, proxy and client enhancements (#5988) |
| 19a1d5557b | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(subagents): preview account before fallback and finalize terminals |
| 19ab113945 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(windows): admit config-root cache writes after the optional config-root ACL flight (#7998) |
| 19acf9e06c | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(combos): rank reset-window targets by the quota windows that gate them |
| 19afd9e37b | 2026-08-18 | CODE | COVERED-NOT-CITED | ps51-no-and-and (REF dropped on verification: Changes shell-neutral recovery guidance; no PowerShell 5.1 && sy | coordinator | fix(cursor): keep native-exec recovery guidance host-shell-neutral |
| 19b0157bb6 | 2026-09-02 | CODE | COVERED | async-child-holds-dir-after-stop | opencodex_03 | fix(windows): server.stop drains the config-dir ACL flight; retrying test teardown (#3257) |
| 19b217b554 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | docs(consent): fold the star deferral — only the agent is reading it |
| 19b42c5b08 | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): bound destroyed-shim diagnostics to the stable probe (#5136) |
| 19b7f19b70 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(config): skip optional hardening for non-directory homes (#7688) |
| 19bdcaaf68 | 2026-09-17 | CODE | REJECT:release-ci | - | opencodex_03 | ci(windows): restore the margin the six-shard leg lost, and make a breach legible (#4851) |
| 19c13db0fd | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | 修复模型上下文设置：保留草稿并准确反馈保存结果 |
| 19c71a5f02 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(logs): refuse upstream diagnostics that repeat a sent credential (#6918) |
| 19de0f536a | 2026-08-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): address history restore review findings |
| 19e124b084 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix: carry six small luvs01 fixes (crash guard, Kiro estimate, loopback proxy, OAuth, remote hub docs) (#5598) |
| 19f0c89552 | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(gui): replace the platform dialogs the desktop webview cannot draw (#5387) |
| 1a135f112e | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(ci): give a dispatched run its own concurrency group (#5048) |
| 1a15d62923 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(responses): strip search_content_types on web_search for Muse Spark (#2617) (#2621) |
| 1a46299b53 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(storage): wait for storage workers to exit before the test file boundary |
| 1a4e9d8dfe | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(oauth): add google-antigravity to OAuth 401 replay and force-refresh providers |
| 1a62418a1c | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(link): address policy, parity, ownership and recovery reviews |
| 1a76376ba8 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(clients): stop one rejected modality from poisoning a whole client config |
| 1a809be7c5 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(go): prepare native release distribution |
| 1aa839aa8e | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(oauth): import the Muse Code CLI credential behind a ToS warning (#3337) |
| 1ac3d3235d | 2026-08-09 | CODE | REJECT:test-only | - | opencodex_03 | test(lab): cover phase-2 evidence fixes |
| 1ace71adc9 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_03 | test(ci): count the windows runner-selector job in the bounded-jobs gate |
| 1ad131acb5 | 2026-08-19 | CODE | COVERED | unlink-while-open-ebusy | opencodex_03 | fix(update): stage, verify, and swap npm self-updates with rollback (#2079) |
| 1ad2be010e | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(claude): sanitize only protocol content blocks in token estimates |
| 1ad42a70ae | 2026-10-03 | CODE | REJECT:repo-specific | - | opencodex_03 | fix(update): resolve Scoop Node npm from user home (carry #6119) |
| 1ada8f5ff1 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(stop): name the real refusal cause instead of asserting ownership |
| 1adef3d46d | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(go): guard Claude Desktop 3P model writes |
| 1ae5c240ad | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(devlog): record the round PR and lane seed commits in the ledger |
| 1b32f82efb | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(codex): K, and why an opaque permit type cannot hold a lock |
| 1b3657ee45 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(plan): make the roadmap executable instead of deferring it |
| 1b53510bf8 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): default native GPT-6.1 Sol to the 500k context Codex now uses |
| 1b5f65f439 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat: preserve native Gemini payloads over Antigravity OAuth (#8757) |
| 1b626e4f81 | 2026-06-21 | CODE | COVERED | pathext-exe-beats-cmd | opencodex_03 | fix: detect Windows Codex updates that bypass .cmd shim via PATHEXT |
| 1b6518f818 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(catalog): keep per-model capability facts through registry enrichment (#4574) |
| 1b866d51f8 | 2026-07-29 | CODE | REJECT:test-only | - | opencodex_03 | test(go/images): prove retention serialization under concurrency |
| 1b86f0e18a | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): the owner had the same untested default, and threading was asserted not proven |
| 1b87631d51 | 2026-11-07 | CODE | REJECT:test-only | - | opencodex_03 | test: isolate Codex CLI update fixture process scans (#8283) |
| 1b8c399560 | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): decode TOML string escapes when reading injected routing values |
| 1b98b686be | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(devlog): record the launchd repair/status lane |
| 1ba8deedbe | 2026-11-14 | CODE | REJECT:test-only | - | opencodex_03 | test(link): make the revoke journal unreadable the same way on every platform (#8701) |
| 1bbd6b981e | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(cli): close the GUI-only gaps for storage, inspection, and native integrations |
| 1bc69e0c2b | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_03 | docs: add roadmap for untouched issue sweep (WP0) |
| 1bd3a6138d | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(go): compose update lifecycle dependencies |
| 1be5cb3d81 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(registry): declare deepseek/deepseek-v4.1-flash natively image-capable on CommandCode (#5039) |
| 1bea094540 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(anthropic): rank Fable accounts by its share of the weekly limit (#8469) |
| 1c1ca060a4 | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_03 | test(update): expose detached recovery failure evidence (#3623) |
| 1c27b3f176 | 2026-09-26 | CODE | COVERED | unlink-while-open-ebusy | opencodex_03 | test(chat): close the routing-history index before removing the combo test home |
| 1c3aecba4c | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(desktop): update vulnerable Cargo dependencies (#6148) |
| 1c49c384ef | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(oauth): let the operator decline a proxy-side browser open |
| 1c4bd7ddbe | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): keep native-main admission open across startup convergence and stop (#5748) |
| 1c55ca83fb | 2026-08-02 | CODE | REJECT:test-only | - | opencodex_03 | test(windows): pin ACL release contracts directly; prompt-journal uses the platform seam |
| 1c5e963f1d | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(service): never bake Claude first-party's own intercept proxy (#7327) |
| 1c6243f46b | 2026-09-04 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(devlog): record the PR and issue drawdown ledger |
| 1c7ab30978 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(cursor): seed Muse Spark 1.3 so live discovery can surface it (#4924) |
| 1c7c2fa56a | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(ollama): bound generated late-tool attribution (#6654) |
| 1c84515995 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | add MiniMax client integrations |
| 1c9227159c | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(zed): experimental Zed Hosted AI provider, use at your own risk (carry #5912) (#6362) |
| 1c97e3c16f | 2026-11-08 | CODE | REJECT:release-ci | - | opencodex_03 | ci: add targeted Windows native claim diagnostic lane (#8345) |
| 1ca08e6f1c | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(claude): sync agent roster on proxy startup (#2202) |
| 1ca1a56615 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(release): recover registry reads after acknowledged publication [skip ci] |
| 1cbb8c4702 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_03 | docs(devlog): plan stack layer 7 — NIM vision classification and service repair |
| 1cceebe5cb | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | chore(sponsors): remove PackyCode sponsorship (#7072) |
| 1cd9d25517 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(sponsors): TokenLab Standard sponsor placement, README row and docs (#6240) |
| 1ce6a2cfcf | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_03 | test(subagent): clarify Windows ACL hook timeout comment |
| 1ce921c5d6 | 2026-08-10 | CODE | REJECT:test-only | - | opencodex_03 | test(lab): cover registry auth compatibility identity |
| 1cf98c05d9 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(providers): carry Mistral rate-limit recovery and OpenGateway tool-result handling for 2.90 (#7395) |
| 1cfb2e7a40 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(models): save every edited context window, and stop stale drafts reverting concurrent changes |
| 1cfb4a8744 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(codex): pre-connection transport failures no longer rotate pool accounts (#914) |
| 1d02e2c264 | 2026-08-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(codex): expose native restore artifact outcomes |
| 1d25776487 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | feat(combos): suggested combos with paid-target consent (carry of #8739) (#8914) |
| 1d4fcd9955 | 2026-09-05 | CODE | REJECT:refactor | - | opencodex_03 | refactor(clients): extract low-fanout config export formats |
| 1d560e136f | 2026-07-28 | CODE | REJECT:test-only | - | opencodex_03 | test(go/cli): fold the number sweep into summary_test and drop the scratch file |
| 1d5c4dc0f2 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_03 | fix(usage): reuse the parsed usage tail across appends |
| 1d5c5c1c2b | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(oauth): require an explicit acknowledgement before any Google Antigravity sign-in (#8820) |
| 1d6775e118 | 2026-07-27 | CODE | REJECT:release-ci | - | opencodex_04 | ci(release): require exact Go release gates |
| 1d76525ebb | 2026-08-14 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(runtime): Bun 1.4 preview-dev roadmap with diff-level decade docs |
| 1d9b389c11 | 2026-08-30 | CODE | COVERED | test-budget-sized-from-local-timing | opencodex_04 | fix(codex): share one identity-lookup budget between desktops and CI (#2926) |
| 1d9e196e7d | 2026-07-30 | CODE | COVERED | localized-cli-output-parsing | opencodex_04 | fix(service): make Windows status locale independent |
| 1da366eaef | 2026-08-15 | CODE | REF | kill-hits-one-pid-or-the-whole-tree #76 | coordinator | feat(codex): give Windows a real termination path for app-servers |
| 1da8dae962 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | provider: stabilize the OpenCode Zen presets (#4274) |
| 1dab7717c8 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): record the final state of 050 after eight review rounds |
| 1dcded663a | 2026-07-16 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): WP2-P amendments — cleanup-oracle seam + delegation split |
| 1ddbc4e989 | 2026-09-07 | CODE | REJECT:docs-only | - | opencodex_04 | docs(skill): keep plaintext keys out of agent recipes [skip ci] |
| 1de2b71b02 | 2026-10-27 | CODE | REJECT:test-only | - | opencodex_04 | ci: run import-graph tests on pull requests and verify merged batches on dev (#7782) |
| 1de91840af | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(codex): keep a bound thread's prompt cache and tell configured routing apart from adopted routing (#4581) |
| 1df9c82c5a | 2026-07-31 | MERGE | REJECT:refactor prior | - | opencodex_04 | Merge remote-tracking branch 'upstream/dev' into fix/764-windows-service-stop |
| 1dfff9b007 | 2026-06-28 | CODE | REJECT:repo-specific prior | - | opencodex_04 | fix(windows): set websocket idle policy |
| 1e1e12add7 | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(lab): sync stack status after CL-00 remediation |
| 1e2095de89 | 2026-08-06 | CODE | REJECT:ui-only | - | opencodex_04 | feat(command-code): distinguish OAuth and API presets in the UI |
| 1e2eedb113 | 2026-06-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | Guard Codex shim internal commands |
| 1e3589531a | 2026-09-04 | CODE | REJECT:ui-only | - | opencodex_04 | feat(gui): make the brand a home control and add refresh-all-quotas to the provider overview (#3466) |
| 1e3cd678e4 | 2026-09-03 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | fix(provider): address CodeBuddy runtime review |
| 1e46430e3f | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(claude): derive response.failed status from the classified error payload (#2769) |
| 1e4d5e6e73 | 2026-12-07 | MERGE | REJECT:refactor | - | opencodex_04 | Merge o3/carry-9331 into jun/wave-d-o3-windows-link-service |
| 1e68556079 | 2026-09-05 | MERGE | REJECT:refactor | - | opencodex_04 | Cascade updated Windows fixture parent into process-bound repair |
| 1e6bd6d46f | 2026-07-20 | CODE | NEW | sc-exe-error-on-stdout #66 | coordinator | fix(service): scan all sc.exe streams for 1060 + sc-delete stale registration without exe |
| 1e6da364a3 | 2026-07-09 | DOCS | REJECT:docs-only | - | opencodex_04 | devlog: remove completed plan documents |
| 1e816ee81b | 2026-08-15 | CODE | COVERED | env-domain-principal | opencodex_04 | fix(errors): classify Windows ACL hardening failures as 503 not 401 (#1296) |
| 1e859672d1 | 2026-07-18 | CODE | REJECT:ui-only | - | opencodex_04 | feat(gui): wire Combos workspace into the dashboard |
| 1e873f4185 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): triage execution — wp2 results (2 merged, 4 blocked) |
| 1e8ed7c693 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(codex): join history worker before returning |
| 1e98e05ccc | 2026-07-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(providers): harden alibaba token plan entries + add qwen3.8-max-preview to intl |
| 1eab635492 | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): second audit round on the bug-fix roadmap |
| 1eaf529f3c | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_04 | docs: record track 2 protocol repair roadmap |
| 1eb8ce3c1f | 2026-08-10 | CODE | REJECT:repo-specific | - | opencodex_04 | fix(codex): keep unreadable shim checks advisory |
| 1ebc812dd9 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(go): activate server observability paths |
| 1ec6c8d657 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(clients): ZCode integration client — managed provider.opencodex in ~/.zcode/v2/config.json |
| 1ed2d7048e | 2026-08-01 | CODE | NEW | bun-windows-unref-drain-timer #65 | coordinator | fix(shells): ref the kill-grace timer so Windows shutdown drain can finish |
| 1edd55a093 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix: carry ChatGPT launcher, SOCKS5 TLS deadline and 429 triage docs (#7055, #7056, #6925) (#7065) |
| 1f011bd363 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | Use context cap as window when upstream omits it |
| 1f146adf45 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat: web-search stall timeout + progress stream, images proxy hardening, adapter error redaction |
| 1f3eddac32 | 2026-07-26 | CODE | REJECT:test-only prior | - | opencodex_04 | ci: allow Windows suite to finish |
| 1f55000b3a | 2026-07-14 | CODE | REJECT:test-only prior | - | opencodex_04 | test: skip symlink test on Windows without elevated symlink rights (EPERM) |
| 1f5c2e2c47 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(go/cli): register system and observe, and restore oracle ordering |
| 1f632d2e14 | 2026-11-19 | CODE | REJECT:ui-only | - | opencodex_04 | feat(claude): expose native Claude passthrough as a dashboard, CLI and API setting (#8860) |
| 1f6a6cdad7 | 2026-07-23 | CODE | REJECT:ui-only | - | opencodex_04 | feat(gui): add one-click startup installers |
| 1f794c6839 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(storage): resolve remaining CodeRabbit cleanup review notes |
| 1f7ea03ed6 | 2026-07-22 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): record #202/#209 fixes + push + green CI (pre-merge report) |
| 1f7fa2dae2 | 2026-08-02 | CODE | REJECT:release-ci | - | opencodex_04 | fix(ci): harden native profile platform checks |
| 1f83564a82 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(acl): dev:ino is not identity on ext4, where an unlinked inode comes straight back |
| 1f84057346 | 2026-10-28 | CODE | REJECT:test-only | - | opencodex_04 | test(claude): isolate the remaining Desktop lifecycle-lock fixtures (#7877) |
| 1f96e405a9 | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(claude): activate Windows picker after dormant startup (#7243) |
| 1fa020a908 | 2026-08-11 | CODE | COVERED-NOT-CITED | startup-artifact-is-not-a-process (REF dropped on verification: Preflights scheduler registration before teard | coordinator | fix(windows): preflight scheduler registration before teardown |
| 1fb4fdbc4b | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix: graceful shutdown drain + passthrough tee relay (Bun#32111) |
| 1fbac66f81 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(responses): close the directory iterator when a reclaim scan truncates |
| 1fc24f0399 | 2026-08-07 | MERGE | REJECT:refactor prior | - | opencodex_04 | Merge pull request #1154 from Wibias/fix/windows-ownership-probe |
| 1fe3dd758f | 2026-10-27 | CODE | REJECT:repo-specific | - | opencodex_04 | fix(windows): preserve bounded ACL failure diagnostics (#7773) |
| 1fe4dfe21c | 2026-08-13 | DOCS | REJECT:docs-only | - | opencodex_04 | docs: refine Cross-Platform CI description in Turkish PR quality docs |
| 1ff6ba11f8 | 2026-08-20 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): record the v2.28.0 release and its CI evidence |
| 1ff816a8d6 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): fold audit round 1 into the lane territories and packets |
| 20098e37e0 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(providers): refresh Neuralwatt models, reasoning replay and usage prices (#9036) |
| 202b516b5a | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(runtime): keep catalog probes async and reap aborted probe children (#6796) |
| 202ff8ab32 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(plan): wt2 root-cause delta + diff-level decade docs for the six bounds |
| 20401d3f3e | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(issues): address area-label review findings |
| 20470ca634 | 2026-07-27 | CODE | REJECT:test-only | - | opencodex_04 | test(update): prove durable restart activation |
| 206888ec1b | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(providers): persist API-key cooldowns across restarts (#9107) |
| 206fbc6b3f | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(anthropic): Claude usage-reset ticket badge and spend dialog on Anthropic OAuth rows (#5632) |
| 208cbe0f91 | 2026-07-31 | CODE | REJECT:test-only prior | - | opencodex_04 | test(storage): budget spawn-edge cleanup under Windows CI load |
| 20c380119d | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(go/images): port the xAI image client |
| 20c513198e | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | Add Traditional Chinese (zh-TW) localization for GUI, README, and docs (resync) (#1440) |
| 20c8922ba4 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(link): connect a client to its hub through an SSH tunnel (#5801) |
| 20cd56169f | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(codex): let Codex own the native main refresh when a supported binary exists (#7048) |
| 20d72015d8 | 2026-07-31 | CODE | REJECT:repo-specific prior | - | opencodex_04 | fix(service): propagate ACL opt-in into Windows service env |
| 20f3c11f81 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(connect): restore the catalog the user had, and stop calling a stuck profile a clean restore |
| 2101d50e57 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | chore: untrack accidentally committed retired-Go file |
| 211322b255 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(route-to): match Aside decision paths with one pattern the route registry does not read as routes |
| 2115563ca6 | 2026-09-28 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): record train 4 bug-hardening outcome (#6127) |
| 21197ab503 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(quota): show non-zero DeepSeek balance wallets across currencies (#9153) |
| 211e9071da | 2026-12-07 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(update): clarify npm and Node requirements for Bun updates |
| 213065e30b | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | refactor(devin): retire the ACP adapter and give the shared adapter the tool-catalog nudge (#4415) |
| 214b4adb44 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(anthropic,command-code): an upstream error stop reason fails the turn and keeps usage |
| 214c1f9cf3 | 2026-07-28 | CODE | REJECT:test-only | - | opencodex_04 | test(go/cli): drive the alias wrappers themselves, not a copy of their logic |
| 215677d53a | 2026-07-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | cursor(native-exec): default to codex-sandbox (approve most), align docs |
| 2156fbe7fc | 2026-09-10 | DOCS | REJECT:docs-only | - | opencodex_04 | devlog: open the codex credential health chain unit |
| 216032d89d | 2026-09-11 | CODE | REJECT:test-only | - | opencodex_04 | test(service): point the gui-url source oracle at selectDefaultGuiUrl |
| 21635c13d3 | 2026-07-26 | CODE | REJECT:ui-only | - | opencodex_04 | feat(grok): add a read-only Grok status surface to the dashboard |
| 217db04262 | 2026-07-31 | CODE | REJECT:test-only prior | - | opencodex_04 | fix(test): raise Windows timeout for CLI spawn smoke tests |
| 217fe0179f | 2026-09-16 | CODE | REJECT:release-ci | - | opencodex_04 | fix(catalog): normalize the custom-provider model-discovery join (#4724) [skip ci] |
| 2186b60c8f | 2026-07-26 | DUP | DUP | 0ebb8fceba | patch-id | chore: untrack .codexclaw goalplan artifacts |
| 2188fcac8d | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(quota): detect usage-window resets and notify on them (rebase of #2783) (#3592) |
| 21aec549db | 2026-08-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(vision): routed describer backend — options, gates, namespaced ids (#2188 roadmap 170) |
| 21aed9fee9 | 2026-10-02 | CODE | NEW | bun-npm-placeholder-exit-216 #65 | coordinator | fix(service): wait out the npm Bun placeholder instead of executing it (#6441) |
| 21c459b480 | 2026-07-14 | CODE | REJECT:release-ci | - | opencodex_04 | tooling: add pre-push hook matching the CI gate |
| 21ccf35dbe | 2026-09-29 | CODE | REJECT:repo-specific | - | opencodex_04 | fix(windows): run the proxy at ABOVE_NORMAL priority so a saturated host cannot starve /healthz (#6209) |
| 21e58b09e1 | 2026-07-12 | CODE | REF | atomic-rename-loses-to-scanner #76 | coordinator | fix: retry transient Windows atomic renames |
| 21f0384051 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(anthropic): resolve omitted output caps by Claude model id, not row name (#8533) |
| 21fb6e83e1 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix: resolve combos by what they are, and check the documented discovery limits (#5216, #5215) (#5294) |
| 21ff879a7d | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(go): align lifecycle catalogs and chat wiring |
| 2206f96066 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(codex): compensate native restore when history migrates during writes (#4380) |
| 221cf098f0 | 2026-07-25 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): A-gate blocker 6건 반영 — 기준점 규칙, 보안 정책, PR manifest, 활성화 테스트 |
| 223a0a2871 | 2026-08-30 | CODE | REJECT:test-only | - | opencodex_04 | test(windows): close the four residual shard-2 Windows failures (#2975) |
| 223e4c9568 | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_04 | test(acl): optional does not mean unattributed |
| 224db1a5dd | 2026-07-27 | CODE | REJECT:test-only | - | opencodex_04 | test(providers): cover the BigModel contract and the id-collision trap |
| 2255aff760 | 2026-09-26 | EMPTY | REJECT:no-windows-mechanism | empty diff | auto | fix(desktop): list only quota windows that report data (#5920) |
| 22561a4598 | 2026-07-06 | CODE | COVERED | lf-pure-transform-mixes-eol | opencodex_04 | fix: Windows/Linux hardening - readonly steady-state history gate + CRLF-preserving injection |
| 22690823bd | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(egress): per-account routes for Codex pool accounts (#9113) |
| 2275680ab3 | 2026-09-28 | MERGE | REJECT:refactor | - | opencodex_04 | Merge pull request #6113 from lidge-jun/codex/t4-bug-hardening-batch |
| 2296e485d6 | 2026-09-13 | MERGE | REJECT:refactor | - | opencodex_04 | Merge pull request #4474 from lidge-jun/codex/260913-carry-4077 |
| 22b22ae9cf | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix: P0 #5369 spill growth + P1 bug batch (#5421, #5008, #4191, #3522, #4779, #3661) (#5825) |
| 22bd5a9313 | 2026-12-02 | CODE | COVERED | env-path-vs-PATH-casing | opencodex_04 | fix(claude): keep project dotenv out of the Claude Code child |
| 22c0c1a460 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(web-search): add native Devin hosted search |
| 22cad01068 | 2026-08-13 | CODE | REJECT:repo-specific | - | opencodex_04 | fix(packaging): skip filesystem links during mode normalization |
| 22cd62cb53 | 2026-08-06 | CODE | REJECT:release-ci | - | opencodex_04 | fix(ci): require canonical maintainer for issue_comment gate reruns |
| 22e156e25a | 2026-08-02 | CODE | COVERED-NOT-CITED | bom-less-ps1-cp949 (REF dropped on verification: Retains an existing BOM while extending shim metadata; does n | coordinator | fix(doctor): report how the service actually got its Bun runtime |
| 2307e046ad | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(fallback): enforce hard-lock policy at first combo dispatch (#7588) |
| 233075a6c6 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): 260726 GUI/Grok improvement roadmap — 5 items, causes located |
| 2338d300e4 | 2026-08-17 | CODE | REJECT:ui-only | - | opencodex_04 | fix(gui): stop the compact-window dropdown from naming an old default |
| 2339562631 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(responses): handle replayed hosted web-search history (#7250, #7269) (#7353) |
| 233d3d8fd8 | 2026-12-02 | CODE | REJECT:repo-specific | - | opencodex_04 | fix(update): check Windows proxy liveness before detached recovery |
| 235d62a511 | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_04 | fix(test): drain policy job before storage mutation teardown |
| 236e90a2f9 | 2026-07-31 | MERGE | REJECT:refactor | - | opencodex_04 | Merge branch 'dev' into fix/764-winsw-env-and-liveness-probe |
| 238473ab49 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(go): mint the API key server-side so access key create works |
| 238bb76b46 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(cursor): stop grok-4.6 tool-result echo from poisoning later turns (#4929) |
| 23a63483e4 | 2026-08-26 | DOCS | REJECT:docs-only | - | opencodex_04 | devlog: terminal record for the backlog closeout loop (#2637) |
| 23acccbe55 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(codex): expose declared Ultra Fast in the desktop speed picker (#6927) |
| 23bbe8ea74 | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(usage): page filtered index reads in offset order (#8479) |
| 23ecdfc464 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(carry): record lane B integration outcomes |
| 24024b4d45 | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_04 | ci: run Windows tests in fourteen shards with refreshed weights (#8605) |
| 2405624f39 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(minimax): add MiniMax-M3.1-Flash-Preview with its always-on thinking contract (#6304) |
| 2416e5e304 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(service): resolve Codex home once in ownership check |
| 2421b4f6e1 | 2026-06-21 | DOCS | REJECT:docs-only | - | opencodex_04 | docs: v2.1.2 patch verification results |
| 2421e44ceb | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(fast-row): expose Codex Fast to external clients as a selectable --fast row (#3457) |
| 2429dc54eb | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(update): field-scoped persistence with rendered commands and withheld error text (round 10) |
| 242ac1e539 | 2026-07-27 | CODE | REJECT:repo-specific | - | opencodex_04 | feat(update): harden package-local native self-update |
| 2435836dd0 | 2026-07-18 | CODE | REF | windowstyle-hidden-vs-windowshide #76 | coordinator | fix: keep configured port after update restart and stop Windows console flashes |
| 243d4f3072 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(providers): split Kimi K3 context tiers |
| 24433825be | 2026-07-08 | CODE | REJECT:docs-only | - | opencodex_04 | docs: document where to set unsafeAllowNativeLocalExec for Cursor |
| 2456ace098 | 2026-08-07 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): record the campaign disposition matrix |
| 24628683a4 | 2026-08-10 | MERGE | REJECT:refactor | - | opencodex_04 | Merge pull request #1372 from luvs01/agent/fix-codex-shim-readiness |
| 2467ced060 | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(anthropic): preserve terminal SSE frames |
| 246b5cab43 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(web-search): assess the bridge search endpoint as a destination (#4519) (#4555) |
| 247d2d3296 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(lab): CL-02 immutable evidence ledger and SQLite projection |
| 247d621be1 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(go): recover interrupted response state writes |
| 247ec048df | 2026-08-11 | CODE | REJECT:test-only | - | opencodex_04 | test(lab): use canonical queued live runs |
| 247f1c8cae | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): fold the round-2 and round-3 audit findings |
| 249734da2f | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(models): infer unknown model capabilities by name, label their source, and probe what a relay accepts |
| 249c72ecfd | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(codex): accept the context route in Desktop observation (#9099) |
| 24ae9b56f1 | 2026-11-19 | CODE | REJECT:test-only | - | opencodex_04 | ci: raise the Ubuntu test shard timeout to 20 minutes (#8944) |
| 24b3f12f20 | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(cli): drop the stale native toggle exemption from the route registry |
| 24b483b510 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(providers): fallback to transport destination for registry model wire defaults (#5697) |
| 24c0409ae3 | 2026-09-04 | CODE | REJECT:ui-only | - | opencodex_04 | fix(gui): stop the Codex Set page head clipping and give it the real Codex mark (#3465) |
| 24ee3e3fce | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(claude): add a 200k context-accounting opt-in (#6781) |
| 24f053b8b7 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(catalog): raise Muse Spark context window to 1M on OpenCode Go (#2785) |
| 24f59966fb | 2026-07-23 | CODE | REJECT:ui-only | - | opencodex_04 | fix(gui): ignore stale settings polls |
| 250ef01aee | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(cli): preserve default bind identity for guarded stops (#8221) |
| 2520a68515 | 2026-07-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(antigravity): resolve client aliases to wire models |
| 25311bcc00 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(providers): refresh the Alibaba Token Plan catalogs against gateway probes (#4888) |
| 254db138cb | 2026-08-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(codex): warn when a startup write leaves an app-server stale (#1046) |
| 255fa828ba | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_04 | test: keep quota registration PR scoped to account readiness |
| 256346356f | 2026-11-14 | DUP | DUP | 0ca81ff5c5 | patch-id | ci: give each macOS shard 30 minutes (owner decision) (#8717) |
| 25689e1ec3 | 2026-09-07 | CODE | REJECT:release-ci | - | opencodex_04 | fix(responses): bound the streaming citation marker span [skip ci] |
| 2590e2e8d5 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(providers): R3 triage — Devin Claude Code rewrites, OpenCode Go include, Command Code root schemas, JEV co |
| 25a42c840d | 2026-09-23 | CODE | REJECT:docs-only | - | opencodex_04 | docs: put desktop downloads first in the README and on the landing page (#5638) |
| 25a6c3469d | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): correct the defect root causes after adversarial review |
| 25ae912acc | 2026-07-25 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): 260725 PR/이슈 rework 로드맵 — 9문서 diff-level 계약 |
| 25b0c11a96 | 2026-08-21 | CODE | REJECT:release-ci | - | opencodex_04 | fix(release): harden the deploy-key push path against three review findings |
| 25c24774b4 | 2026-08-03 | MERGE | REJECT:refactor | - | opencodex_04 | Merge pull request #899 from lidge-jun/codex/260803-ci-dev-shard |
| 25c70d5094 | 2026-09-12 | CODE | REJECT:test-only | - | opencodex_04 | test(clients): retain bounded phase evidence for coordinator refusal timeouts |
| 25e3c82873 | 2026-07-31 | CODE | REJECT:release-ci | - | opencodex_04 | fix(ci): drop ineffective Bun --shard under --isolate |
| 2606f6f922 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(models): add GPT-6.1 Terra alongside GPT-5.6 Terra (non-Cursor providers, catalog, pricing, docs) (#7779) |
| 261abb7ff7 | 2026-07-27 | CODE | COVERED | unlink-while-open-ebusy | opencodex_04 | fix(memory): observe external Windows retention |
| 262a900d9e | 2026-07-26 | CODE | COVERED | dollar-backslash-vars | opencodex_04 | fix(ci): preserve literal backslashes when repairing translation JSON |
| 2633c2ba5e | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(providers): send the Muse api version header and probe quota on demand |
| 263fba9a3d | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_04 | docs: finalize independent provider stack integration plan |
| 2652501d23 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(go): seed MiniMax reasoning split models |
| 265a21abe3 | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): fold audit round 1 into the reclaim roadmap |
| 26903c3a00 | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix: map xhigh reasoning effort to max for Ollama providers |
| 26acb40769 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(codex): show Codex credits under the Week bar behind a Codex Auth switch (#6310) |
| 26d3a862d6 | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(devin): admit every inference send through the shared budget (#5152) |
| 26dc5aa2b7 | 2026-08-02 | CODE | COVERED-NOT-CITED | windowstyle-hidden-vs-windowshide (REF dropped on verification: Adds a PowerShell process probe with WindowSty | coordinator | fix(codex): detect stale app-server catalogs and stop advertising them (#857) |
| 26fa36424a | 2026-09-07 | MERGE | REJECT:docs-only | - | opencodex_04 | docs(skill): keep plaintext keys out of agent recipes (#3789) [skip ci] |
| 270c33c2e6 | 2026-10-05 | MERGE | REJECT:refactor | - | opencodex_04 | Merge remote-tracking branch 'origin/dev' into codex/cli-parity-foundation |
| 2713b60e32 | 2026-09-30 | CODE | COVERED | lf-pure-transform-mixes-eol | opencodex_04 | fix(codex): preserve TOML values and routing marker ownership (#6308) |
| 271ee78527 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(codex): bound upstream websocket buffering |
| 275345a61b | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(cursor): add kimi-k3 with low/high/max effort tiers (#646) |
| 2753ef9e43 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(sse): align event framing before tool validation (carry #6461) |
| 2765d6b8c9 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(go/cli): add the provider runtime verbs and doctor --fix-codex-runtime |
| 276eaab87f | 2026-09-13 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): mark the stale test path inside the quoted reopen list |
| 27764f3425 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | chore(runtime): move the bundled Bun to 1.4.0 stable and retire the canary channel |
| 277d9771bc | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(combos): add machine-readable cause fields to combo_unavailable (#7965) (#8789) |
| 27867dc5cb | 2026-09-04 | CODE | REJECT:docs-only | - | opencodex_04 | docs: add a platform-support reference page (#3440) |
| 2787104a8f | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(openai-chat): normalize $ref-with-siblings for Moonshot tool schemas |
| 27aaaa492e | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(devlog): plan the vision sidecar model eligibility filter |
| 27abfcdc15 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(issue-quality): accept equivalent structured bug evidence |
| 27b01651b5 | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_04 | devlog: 260723_issue_fixes WP0 roadmap — diff-level docs for #315/#311/#252 (Sol-audited, 3 rounds) |
| 2809fe78c0 | 2026-07-09 | CODE | REJECT:docs-only | - | opencodex_04 | docs: GitHub Pages documentation site |
| 2817da817d | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(telemetry-collector): Cloudflare Worker + D1 collector and public stats API (#8304) |
| 281e70cbfa | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(claude): ocx-route directive — proxy re-routes injected-agent turns past the CLI's frontmatter fallback |
| 2843eb568b | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_04 | docs(plan): fold wp-c audit round-1 — generated metadata + pinned tests + full regression set |
| 2849da26d6 | 2026-09-27 | CODE | REF | cwd-locked-cannot-unlink #76 | coordinator | fix(update): isolate pnpm probes and mutation workspaces (#6048) |
| 2858ac3b17 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(link): add the #remote Remote Link page (#5807) |
| 285e2bf6de | 2026-07-28 | CODE | REJECT:repo-specific | - | opencodex_04 | fix(openai-responses): round-trip image-gen namespace (#588) |
| 28680d5c05 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | fix(codex): read the CLI update job ledger again when a concurrent write replaced it (#8712) |
| 286bddf279 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | feat(cli): add ocx account list/current/use for GUI credential parity (#180) |
| 287cbc2d82 | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_04 | fix(test): resolve release-helper merge conflict markers |
| 2886f76646 | 2026-07-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_04 | ux(claude): add red warning for auto-connect, remove confirm popup + stale i18n keys |
| 288dd8a90a | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(routing): address full-review findings and approved simplify (RI-07) |
| 289727ddaa | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(docs-site): public usage dashboard at opencodex.me/dashboard (#8308) |
| 28996a4cfb | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(kiro): use CLI wire contract without profiles |
| 289d528f42 | 2026-10-10 | CODE | REJECT:test-only | - | opencodex_05 | test: make the drip-feed probe and plugin lifecycle tests independent of runner load (#6914) |
| 28afa74c35 | 2026-07-12 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): 260712 PR batch landing unit (#96-#103) — plan, audits, DONE record |
| 28b38f9150 | 2026-11-09 | CODE | REJECT:release-ci | - | opencodex_05 | ci: run heavy Linux jobs on the lidge self-hosted pool for trusted runs (#8369) |
| 28bbad12bc | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(catalog): avoid leaking combo-only targets into the public catalog |
| 28be76778f | 2026-09-21 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): close the remaining-seams unit with its landed record (#5411) |
| 28c69b03ae | 2026-08-30 | CODE | REJECT:test-only | - | opencodex_05 | test(windows): tolerate loaded launcher startup (#2983) |
| 28f73f2db4 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(codex): ownership stops being a hardcoded string |
| 28ff3f93ed | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(zai): persist the Responses destination the router already applies |
| 2915b4b5ef | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(codex): document account selector picker rows |
| 29177a3ccd | 2026-07-02 | CODE | REJECT:product-feature | - | opencodex_05 | feat(gui): add maintenance sync and update actions |
| 293276e0de | 2026-08-14 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(runtime): record the green full-suite run under Bun 1.4 canary |
| 293494cfa0 | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(quota): identify OpenCode Go by where it routes, not what it is named |
| 293a2b8871 | 2026-08-31 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): record the wp3 shutdown-drain outcome and its five review rounds (#3046) |
| 293c37d682 | 2026-09-12 | CODE | COVERED | node-path-host-delimiter | opencodex_05 | fix(devin-cli): resolve credential paths for the selected platform |
| 293cc12d59 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(go/management): report the Codex runtime on /api/settings |
| 2941f959ad | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(responses): enforce the shutdown drain reserve on the injected spill clock (#4833) |
| 2945ebb364 | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(readyz): advertise peer features from one registry (#7477) |
| 2948775b7a | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(claude): keep picker CA signing key ephemeral (#6072) |
| 294f726400 | 2026-07-29 | CODE | COVERED | atomic-rename-loses-to-scanner | opencodex_05 | feat(go/storage): port the durable satellite-backup write |
| 295159fb59 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | perf(usage): index filtered ledger queries and resume append ingestion (#8391) |
| 2960430555 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(update): confirm the reinstalled service serves before skipping recovery |
| 296050e3a6 | 2026-08-05 | CODE | REJECT:repo-specific | - | opencodex_05 | fix(acl): my fix demanded that icacls not change permissions |
| 297f29939c | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(advisor): apply the caller's paid-combo consent and device fallback policy (#7894) |
| 29849bb00a | 2026-07-23 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | fix(codex): harden Windows Codex exec and isolate catalog resolve deps |
| 299cd2f420 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(anthropic): keep tool argument deltas incremental and fail malformed ones |
| 299f472dee | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(openai-chat): compose ref assertions and bound the schema walk |
| 29a5278c1c | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(link): gated remote ocx, Child update contract and observation cache (#8505) |
| 29b961d391 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(winsw): never embed OPENCODEX_ADMIN_AUTH_TOKEN in service XML |
| 29be898d19 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(test): control ACL time in concurrent config edits (#8629) |
| 29c5f7566d | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(test): set up and remove the default timings inside the lock cleanup |
| 29ce3dabf0 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(web-search): inert backend union + routed web_search field fix (#2188 L6) (#2238) |
| 29deed33db | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(go): finish config oauth and CLI parity |
| 29e796b0a5 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(codex): close the silent paths into a Codex lockout (#5288) |
| 29f2643a1d | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): fold the WP1 pre-build audit blockers into the path-fix plan |
| 29f8a38812 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(cli): show account health actions, paid-credit consent, and empty-list next steps (#6611) |
| 2a0f53089c | 2026-07-26 | CODE | REJECT:refactor | - | opencodex_05 | refactor(go): consolidate registry reachability owners |
| 2a1f8ca9a7 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_05 | docs: explain Windows Codex quota diagnostics and service proxy paths |
| 2a2c01a710 | 2026-09-20 | CODE | REF | kill-hits-one-pid-or-the-whole-tree #76 | coordinator | fix(adapters): terminate Windows coding-agent trees (#5224) |
| 2a30c9a251 | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_05 | test(windows): bound cold inject and restore process lifetimes |
| 2a30d48e1f | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_05 | docs: close verified C-lane integration record |
| 2a38d8a0bb | 2026-06-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(antigravity): bundle agy model list + google-family brevity steering |
| 2a3cfa5abe | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(plugins): accept harmless macOS ACLs on trusted ancestors (#6012) |
| 2a49525f1d | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(codex): key quota activation retries to the credential generation |
| 2a709df13e | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(lab): CL-10 public evidence operator and community integration |
| 2a72aa4a9b | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(routing): request history index and paginated query API (RI-02) |
| 2a93532f16 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(lab): CL-10 public evidence trust core |
| 2a9b985dd0 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(go/images): follow the oracle on degenerate sizes and an explicit zero count |
| 2aa4430c62 | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix: resolve unanswered auth and provider issues |
| 2aac0b6ae2 | 2026-09-07 | CODE | REJECT:release-ci | - | opencodex_05 | fix(catalog): bound proven native custom reasoning efforts [skip ci] |
| 2abba0f579 | 2026-07-30 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(plan): record the diagnostics re-measure and split codexAccountNamespaces out |
| 2acdb92522 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(clients): add Qoder client integration and config export (#5950) |
| 2ad1130f95 | 2026-07-23 | CODE | REJECT:repo-specific | - | opencodex_05 | fix(windows): distinguish missing tray registry keys |
| 2ad395a307 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(codex): fail conservative on enumeration errors and timestamp ties (#857) |
| 2ade543633 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(codex): scope the Bun provenance marker to the ensure call |
| 2af46f3a33 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(lab): make sensitive purge progress explicit |
| 2b01f50f1f | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(update): canonicalize Scoop home before persist-bin checks |
| 2b0ac07170 | 2026-09-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(cursor): surface the Private Inference local-mode installer for regular Cursor (#5905) |
| 2b15325824 | 2026-09-05 | CODE | REJECT:refactor | - | opencodex_05 | refactor(vision): split planning and image rewriting out of the vision index (split S06 L1/2) |
| 2b19983bfd | 2026-09-17 | CODE | REJECT:release-ci | - | opencodex_05 | fix(ci,runtime): stop hiding the Bun runtime crash and pin back to 1.4.0 (#4821) |
| 2b2190ff8f | 2026-08-20 | CODE | REJECT:test-only | - | opencodex_05 | test(composed): route the last two hardcoded budgets through the CI scale |
| 2b43c14c03 | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(responses): drop account-bound continuation when the serving account changes (#4546) (#4641) |
| 2b5148b124 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(xai): publish the subscription lane's widest context rung for Grok 4.5-4.7 (#7701) |
| 2b7aff8662 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(catalog): register the canonical Antigravity discovery RPC (#4267) |
| 2b7e9a7453 | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_05 | test(go): cover combo management parity |
| 2b80061da4 | 2026-08-01 | CODE | COVERED-NOT-CITED | unlink-while-open-ebusy (REF dropped on verification: Fixes inherited listening socket preventing port reuse,  | coordinator | fix(update): spawn Windows GUI worker without inheriting LISTEN socket |
| 2b8b007775 | 2026-09-22 | CODE | REJECT:release-ci | - | opencodex_05 | fix(release): align checksum and Tauri signature verification (#5544) |
| 2b8c82cee7 | 2026-07-31 | CODE | REJECT:repo-specific | - | opencodex_05 | fix(security): retry required ACL harden after soft timeout |
| 2bd1958b0f | 2026-11-03 | CODE | REJECT:repo-specific | - | opencodex_05 | fix(security): reject inherited writes at Windows creation parents (#8011) |
| 2bdbdf64ed | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(go/cli): bring config to oracle parity |
| 2becb3f653 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(go): replan C4 release blockers |
| 2becc77197 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(codex): one owner for every byte gather reads, and for every absence |
| 2beeea6542 | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(usage): user-configurable per-model cost overlay (#1010) |
| 2bf3eefacc | 2026-09-13 | CODE | REJECT:release-ci | - | opencodex_05 | fix(responses): omit replayed agent_message ciphertext before dispatch |
| 2bf8ec6c19 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(providers): classify Meta's Muse Code refusal as a plan restriction (#8396) |
| 2c01f56484 | 2026-11-08 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): design Child-to-Home account move over Remote Link (OCX-4) (#7495) |
| 2c0a9ef0fb | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(link): decode the hold check body copy only after the request is accepted, under the resolved inbound limi |
| 2c123e8d93 | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | docs: stop shipping locale pages that state the opposite of the code |
| 2c15fcb45e | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(integrations): apply DSH into an empty providers container and name flow-style refusals (#4268) |
| 2c2bedae40 | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(claude): per-surface discovery ids — readable claude-ocx for CLI, hashed family isolated to Desktop |
| 2c2c113574 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | docs(plan): record UTF-16 key framing as the final antigravity design |
| 2c2cda32c1 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(combos): add random, least-used, and reset-window routing strategies (#2050) |
| 2c31b666a1 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(go/management): register the restart route so the dashboard button works |
| 2c37e6d10d | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(go/server): reach the image bridge from a real request, on the only surface that can |
| 2c385d0c4c | 2026-07-31 | MERGE | REJECT:repo-specific | - | opencodex_05 | merge: take the #780 Windows service-stop work onto preview |
| 2c4393b632 | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(oauth): report an explicit account plan field for OAuth providers |
| 2c4c851d17 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(go): port model routing and provider config merge |
| 2c53ff33d7 | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(docs): brand logo + Korean & Chinese localization |
| 2c5b74b7c1 | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(integrations): close the last two blockers — a cross-process race and a lock misclassification |
| 2c5e82fb04 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(codex): bound child-process reentry depth |
| 2c65267f3a | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(codex): sandbox runtime probe CODEX_HOME — codex --version no longer writes tmp/ into the user's real CODE |
| 2c68d2f97d | 2026-07-25 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): PR/Issue triage 260725 — tier analysis + priority matrix |
| 2c7c6c9ed1 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(management): normalize vision reasoning at write boundary |
| 2c83d62321 | 2026-07-31 | MERGE | REJECT:repo-specific | - | opencodex_05 | merge(dev): sync CI Windows isolate workaround onto tip |
| 2ca521a20e | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(codex): six audit rounds, and the plan that did not survive them |
| 2ca83754dd | 2026-07-30 | CODE | COVERED-NOT-CITED | unlink-while-open-ebusy (REF dropped on verification: Fixes inherited proxy sockets in tray host, not file del | coordinator | fix(tray): isolate Windows tray host from proxy sockets |
| 2cb135bc38 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(state): recover abandoned response snapshots |
| 2cb50938eb | 2026-08-30 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): record the lane N units and their outcomes (#2930) |
| 2cb8eddd40 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(history): stream request-history index ingestion (#1189) (#1287) |
| 2cc403756e | 2026-12-03 | CODE | REF | localized-cli-output-parsing #76 | coordinator | fix(windows): report Korean Task Scheduler access denial on fresh installs (#9278) |
| 2cccfda293 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(deepseek): route the Responses wire to the documented /responses path |
| 2cd5f38db8 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(quota): record main-login responses under the observed main credential (#6830) |
| 2cf1d16783 | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_05 | [agent] docs: record RC2 passthrough fix (RC2 complete on both paths) |
| 2cf35c840a | 2026-09-10 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): write the 2.50.0 execution runbook |
| 2d0c6a99c4 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(service): verify the proxy is really gone before reporting a stop (#764) |
| 2d2472f167 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(clients): add guarded Kilo managed config export |
| 2d30d3e7df | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(update): accept dated preview versions with a publication attempt (#8977) |
| 2d3bbe25e7 | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_05 | test(go): deepen stateful runtime parity |
| 2d3c05fa9e | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(codex): refresh the catalog when paginated history refuses injection (#4411) |
| 2d5228e048 | 2026-09-28 | CODE | REJECT:repo-specific | - | opencodex_05 | fix(service): keep shell-local multishell paths out of service launchers (#6168) |
| 2d5dc2a686 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(responses): cover non-streaming passthrough and case-insensitive model gate |
| 2d5e080dea | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(substrate): make the contract complete, so it can actually be collected |
| 2d68a3e081 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): absorb audit r3 FAIL — five workflow findings, and restore the stacked PR |
| 2d71f1406e | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(service): enforce Windows stop evidence and deadline boundaries (#8931) |
| 2d79b39699 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): record the upstream evidence behind the Flash deferral |
| 2d82ddfc8f | 2026-08-01 | MERGE | REJECT:refactor | - | opencodex_05 | merge(dev): sync base for isolate hang fixes and Windows runner select |
| 2da2d734d7 | 2026-09-01 | DOCS | REJECT:docs-only | - | opencodex_05 | fix(design): finish removing insecure-http pairing across the unit |
| 2daf3ddb0d | 2026-08-07 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): record the merge and its post-merge audit |
| 2db5ee9470 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(substrate): two requests that share a fetch do not share its authority |
| 2dc60a30a9 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): triage execution — author-work request plan (050) |
| 2dd3f822a0 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(codex): honor consented credits after included quota exhaustion (#6572) |
| 2dd4f59b67 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): adopt close-on-dev-merge for this run only |
| 2dec4be4fd | 2026-09-22 | CODE | REJECT:release-ci | - | opencodex_05 | ci: isolate macOS shard subprocesses in bounded fresh batches (#5520) |
| 2df82f412f | 2026-09-13 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): close the Devin unit and record why AssignModel is not implemented (#4464) |
| 2df92a2703 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(service): fail closed on unknown installation state |
| 2e1c211e96 | 2026-08-20 | CODE | REJECT:repo-specific | - | opencodex_05 | fix(ci): give the Windows leg the budgets and the crash retry it never had |
| 2e28fb2cca | 2026-08-16 | CODE | REJECT:release-ci | - | opencodex_05 | chore(ci): remove temporary patch workflow |
| 2e3f6630d8 | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(codex): derivable is not persistable, and the row is never resolved today |
| 2e4c646aa4 | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): wp1 A fold-back — VALID_COMBO must be copied (used by mgmt tests); correct mgmt slice to :676-12 |
| 2e6a0316b9 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(web-search): end a mixed-tool bridge leg instead of failing it, and serve alpha/search from a configured s |
| 2e6ef45530 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_05 | docs: record lane C manual-chain roadmap [skip ci] |
| 2e74a35d4d | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(combos): skip exhausted provider quotas (#3302) |
| 2e8ef03428 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(responses): classify encrypted task recovery failures |
| 2e8f63da8b | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(start): recover a same-host record left by an earlier lifetime of this PID (#8562) |
| 2ea15d854a | 2026-07-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(providers): add Cloudflare Workers AI provider (#191) |
| 2ea6313241 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(hardening): recover client key rotation through token backup |
| 2ea9ba7df4 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(diagnostics): preserve bounded launcher failure evidence |
| 2eb709dcef | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | chore(go/server): re-embed the GUI for the reconciled dev2-go head |
| 2eb7499434 | 2026-07-31 | DOCS | REJECT:test-only | - | opencodex_05 | docs(plan): separate the Windows CI red into three failure modes |
| 2ed0e9030c | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(go): activate provider parity policies |
| 2ee32ab25f | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(qoder): bound CN PNG raster dimensions (#8021) |
| 2ee9019bbc | 2026-09-08 | CODE | REJECT:test-only | - | opencodex_05 | test(responses): use a verified foreign PID for ENOENT reclaim (#3985) |
| 2f025814f3 | 2026-09-18 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): record the 2.58.0 release evidence (#4918) |
| 2f242bb7cc | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(codex): reach custom-named providers, and keep summary defaults off disk (#1100) |
| 2f2629f274 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | docs(skill): teach ocx the remote hub roles, pairing boundary, and disconnect halves (#3165) |
| 2f38a6d43e | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(codex): reduce repeated uploads and continuation storage (#7806) |
| 2f3f826805 | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(sponsors): PackyCode Standard sponsor preset, README row and docs (#3915) |
| 2f641cc44e | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(link): add /api/link routes, the tunnel supervisor and ocx link (#5803) |
| 2fb11f4a02 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): record the admin-token local-UX unit (#3504) |
| 2fb2dfb947 | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | Make background-service runtime ownership durable, and stop every path that would undo it (#5386) |
| 2fb7a052ae | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(go/cli): make the management client actually reach an authenticated proxy |
| 2fc92a8136 | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): native GPT-5.6 1M context unit — measured evidence + 7-round audit trail |
| 2fd8e0537e | 2026-07-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(providers): complete intl token-plan context metadata |
| 2fdf0428c6 | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(structure): split the two injection forms and correct the catalog doc |
| 2fe3787c8d | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(cli): redact add-key label before JSON serialization (#180) |
| 2ff7f3385d | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(desktop): land the desktop application stack on dev (#5318) |
| 300e426569 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(claude): carry translated-lane server tools, refusal/cap/TTL fixes and usage metering (#7194, #7201, #7176 |
| 3023be06da | 2026-08-23 | DOCS | REJECT:docs-only | - | opencodex_05 | devlog: owner backlog closeout — inventory and disposition roadmap (wp0, docs-only) (#2444) |
| 302c0559da | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(go): persist refresh intent and update channels |
| 302c4c37ed | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(account-pool): show what the usage threshold means per strategy (#4982) |
| 304a450aab | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(codex): drop expired non-blocking quota evidence (#4955) |
| 3055a2f0ab | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(cli): load the installed data-plane token before a foreground start binds |
| 305775588d | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): 260726 issue loop roadmap — 21 issues triaged, 3 phases at diff level |
| 306946801b | 2026-08-08 | CODE | REJECT:test-only | - | opencodex_05 | test(codex): pin first-use zero-byte coordinator race |
| 307c139f8c | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(go): preserve lone surrogates and leave empty SSE payloads alone |
| 308787a477 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat: add subagent effort and stabilize preview CI |
| 308d60040a | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_05 | test(update): isolate npm orchestration scenarios (#8641) |
| 3092b55578 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(packaging): ship keyring native addon with desktop sidecar (#6161) |
| 30bd1f2d68 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_05 | test(ci): expect 30-minute Cross-platform Windows job timeout |
| 30bd705265 | 2026-07-27 | CODE | REJECT:release-ci | - | opencodex_05 | fix(ci): close freeform issue-quality template bypass |
| 30c7e97f20 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_05 | test(server): cover the first-tier reasoning default fallback |
| 30e79d003d | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(gui): manage Aside sync per profile with scoped recovery |
| 31066bb357 | 2026-08-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(integrations): add OMP client support |
| 31151acfa9 | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(lab): treat an FQDN root dot as part of the host; split encoded paths on every delimiter |
| 312602ce04 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): close the 260818 merge campaign with its outcome ledger |
| 3130356b33 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(substrate): close audit round 1 — a contract phase, because four parallel authors collided |
| 313dac3633 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(update): make the code allowlist an actual allowlist, and close single-line path leaks (round 8) |
| 316147bb37 | 2026-07-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(responses): ocxr1 reasoning-envelope scaffold (parked WIP) |
| 316190447e | 2026-08-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(vision): routed describe executor via loopback self-fetch (#2188 roadmap 180) |
| 316a8855c1 | 2026-08-13 | DOCS | REJECT:docs-only | - | opencodex_05 | docs: enrich Turkish documentation pages preserving full technical tables and specs |
| 3183a990c9 | 2026-07-19 | CODE | REJECT:repo-specific | - | opencodex_05 | fix(windows): honest timeout diagnostics, bounded retry, and configurable ACL budget |
| 318600af34 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(go/storage): port policy due evaluation and selection |
| 3187ecf302 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(codex-cli-update): recognize the Windows standalone Codex installer (#9255) |
| 3195c71942 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(plan): stop journal recovery from overwriting other people's edits |
| 31c8d5554d | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(providers): unlock Kimi K3 reasoning tiers |
| 31e3fc5058 | 2026-12-07 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(update): explain when the updater looks for Node |
| 31ee7a683d | 2026-08-20 | MERGE | REJECT:refactor | - | opencodex_05 | Merge pull request #2129 from ntdatt812/fix/ws-relay-eager-marker-win32 |
| 31fc2489ce | 2026-11-06 | DOCS | REJECT:docs-only | - | opencodex_05 | docs: add PR 8105 platform comparisons |
| 3204d4371a | 2026-08-20 | MERGE | REJECT:refactor | - | opencodex_05 | Merge pull request #2178 from lidge-jun/codex/fix-windows-ci-shards |
| 320814a2cb | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_05 | fix(win): record the fsync attempt and degrade coordination-path ACL stalls |
| 322ff6c78d | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(gui): collapse desktop sidebar into a 56px icon rail |
| 32529c2b24 | 2026-08-20 | CODE | REJECT:release-ci | - | opencodex_05 | chore(release): move dev's version line past the published channel |
| 32593510f2 | 2026-07-14 | DUP | DUP | 1f55000b3a | patch-id | test: skip symlink test on Windows without elevated symlink rights (EPERM) |
| 325c8f37f9 | 2026-07-27 | MERGE | REJECT:refactor | - | opencodex_05 | Merge origin/dev: keep Desktop's own -3p config-library root |
| 32669e34f3 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(governance): permit explicit maintainer dev integration |
| 326d980897 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | feat(providers): add Opper as a built-in API-key gateway provider (#4981) |
| 326da8f81d | 2026-08-01 | CODE | REJECT:refactor | - | opencodex_05 | refactor(update): clarify reclaim kill policy and dedupe wrapper stop |
| 3275b5a274 | 2026-09-01 | DOCS | REJECT:docs-only | - | opencodex_05 | docs(devlog): remote hub restack planning unit (#3149) |
| 327e3eed3b | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_05 | fix(update): drop wrap indentation before redacting, and accept a symlinked cache root (round 4) |
| 328931265a | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(providers): glm-5.3-flash is a VLM, and drop Ox Alpha entirely |
| 328ce95814 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(spend): classify synced state paths with POSIX rules on every host (#6414) |
| 329d91b077 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(advisor): carry bounded retention and adaptive consultation (#7134, #7124) (#7219) |
| 32a1b7fdc6 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(providers): free-tier pricing contract distinct from key-optional (pr139 rebuild WP010) |
| 32abcc363d | 2026-10-09 | CODE | REJECT:repo-specific | - | opencodex_06 | fix(launcher): fall back to a validated PATH Bun and warn on lifecycle version skew (#6807) |
| 32c56a8295 | 2026-08-03 | CODE | REJECT:release-ci | - | opencodex_06 | ci: build the GUI in every job that runs the root suite |
| 32ceae6055 | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(plan): plan the API tab around what it gets wrong |
| 32f4ea1ded | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(usage): fail closed on ledger read errors (#5836) |
| 330350d7cd | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(fastwire): address B0 review findings |
| 330470e740 | 2026-09-01 | CODE | REJECT:repo-specific | - | opencodex_06 | fix(stop): typed stop outcome so a history-only failure does not abort the update (#3008) (#3118) |
| 330d6c499c | 2026-09-04 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): plan cross-platform parity and the Windows identity decode fix (#3436) |
| 331e803f83 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | docs(resolve): align runtime contract and test Windows IPv6 EACCES refusal |
| 332a30e6d3 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(responses): preserve termination scope across recovery replay |
| 334f7c22c0 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix: gate websocket transport by explicit opt-in |
| 335449e7ac | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(desktop): preserve native mode and owned route transactions |
| 336c621a35 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(grok): honor SSE event order and empty resets |
| 33726958ed | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(gui): preserve provider drafts and bind saves to their dashboard target (#8438) |
| 338bcf5319 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(codex): preserve native source priority behind featured subagent models (#7839) |
| 339077bc88 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): bugfix 857 — stale-roster fix plan (050) |
| 33a8e08c9d | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_06 | test(responses): select inspection tee for read-ahead assertions (#8671) |
| 33b1920cce | 2026-09-27 | CODE | REJECT:repo-specific | - | opencodex_06 | fix(link): gate join credential on tunnel survival (#6042) |
| 33c1572ef3 | 2026-08-21 | MERGE | REJECT:refactor | - | opencodex_06 | Merge remote-tracking branch 'origin/dev' into fix/pi-agent-dir-env |
| 33caf33640 | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_06 | test(windows): retry one transient CIM timeout (#801) |
| 33e9b4124c | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(fastwire): address A1 review blockers |
| 33ec795e40 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(gui): short sidebars, Claude sidecar rows, Save errors and legacy #debug after the GUI regroup (#6612) |
| 33ee626999 | 2026-07-22 | DOCS | REJECT:docs-only | - | opencodex_06 | devlog: archive antigravity effort routing to _fin (WP0-WP3 DONE) |
| 3400a40266 | 2026-06-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(cursor): expose safe static provider metadata |
| 3415a0e186 | 2026-06-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(oauth): register Cursor as a standalone OAuth provider |
| 341d4863a5 | 2026-07-29 | CODE | COVERED | unlink-while-open-ebusy | coordinator | fix(windows): async ACL harden for response-state writes (#645) |
| 342911fec7 | 2026-08-26 | CODE | REJECT:repo-specific | - | opencodex_06 | fix(codex): serve the last catalog reading while the Windows probe refreshes (rebase of #2542) (#2580) |
| 3435d03983 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | refactor(cursor): split tool-definitions into naming, schema, and guidance leaves (split S04 L1/5) |
| 343c87bcfb | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(antigravity): consolidate multi-account discovery and model-denial routing (#7835) |
| 34449998d2 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(go): close Cursor and Google adapter gaps |
| 344b6971ba | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): wp2 plan audit amendments — WS-REBIND-01, ELIGIBLE-01, 10-test negative matrix |
| 345e2175c5 | 2026-09-02 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): Cursor bundle effort-table roadmap (260902_cursor_bundle_effort_table wp0) (#3272) |
| 34688f641a | 2026-07-29 | DOCS | REJECT:test-only | - | opencodex_06 | docs(windows): spell out scheduler create predicate |
| 347ca0c6d1 | 2026-11-16 | CODE | REJECT:test-only | - | opencodex_06 | test(storage): wait for native-main startup before comparing the storage scan (#8819) |
| 34998c18e5 | 2026-11-30 | CODE | REJECT:repo-specific | - | opencodex_06 | fix(cli): distinguish inconclusive startup ownership checks (carry #9231) (#9242) |
| 3499f3d2e6 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(gui): port upstream dashboard health and guidance into workspace dashboard |
| 34a19a5985 | 2026-06-20 | CODE | REJECT:repo-specific | - | opencodex_06 | Fix Windows proxy stop verification |
| 34a42b393a | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(subagents): add opt-in Claude Code model force |
| 34a872c3b4 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(anthropic-pool): lift 429 quota cooldowns from a background usage read (carry #8504) (#8531) |
| 34bf006fd9 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(link): verify Child runtime relay and add fingerprint-bound CLI enrollment (#6955) |
| 34c9e98025 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(responses): stop the background write storm on responses-state.json (#3289) |
| 34ddb4d5fd | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(release): pipeline correctness for Windows packaging, checksums, publication ordering, and process identit |
| 34de6063a9 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(codex): pace quota recovery queries (#6179) |
| 34ef9b12d6 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | perf: make fragmented stream work linear (#5837) |
| 34f1a00846 | 2026-06-21 | CODE | REJECT:repo-specific | - | opencodex_06 | Skip Unix shim execution test on Windows |
| 35017b8bf2 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_06 | devlog: docs overhaul roadmap unit (docs-first cycle, 010-060 decade docs) |
| 355640da90 | 2026-08-07 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): reuse the existing trusted System32 resolver in the #1149 plan |
| 356515f63f | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(providers): add GLM-5.3 across all providers where GLM-5.2 is registered\n\nZ.AI's devpack "How to Switch |
| 3569242637 | 2026-07-31 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | fix(ci): repair the three failures the Windows panic was hiding |
| 356ae7b0a7 | 2026-08-03 | CODE | REJECT:repo-specific | - | opencodex_06 | fix(ready): keep readiness discovery free of killable-pid OS verification |
| 357d907a72 | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): plan the dev CI lane restructure before touching a workflow |
| 3580fc9d68 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(responses): preserve Codex client metadata on routed requests (#8193) |
| 358e1ee1e4 | 2026-09-08 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): archive the 2.48.0 release train record |
| 359616ef20 | 2026-09-24 | CODE | REJECT:test-only | - | opencodex_06 | test(claude): skip POSIX mode checks for picker files on Windows (#5734) |
| 35969857f2 | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | refactor(codex,providers): split routing and quota behind facades |
| 359d31b26c | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(codex): carry canonical subagent limits across modes (#7125) (#7128) |
| 35a5f0e9ed | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | [agent] fix: detect bun placeholder stub by size, not just 0-byte (320) |
| 35a89903ca | 2026-08-24 | DOCS | REJECT:docs-only | - | opencodex_06 | devlog: owner backlog closeout — wp6-wp11 records and closing reconciliation (#2456) |
| 35ab42b627 | 2026-08-20 | DOCS | REJECT:docs-only | - | opencodex_06 | fix(devlog): unbreak privacy:scan on dev |
| 35c70e895a | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | Fix gateway client restore after profile or settings edits (#8943) |
| 35d96de889 | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | Fix leading BOM handling in JSONC configuration (#8205) |
| 35ddb123a8 | 2026-09-06 | MERGE | REJECT:refactor | - | opencodex_06 | Merge pull request #3696 from lidge-jun/codex/a-00-windows-fixtures |
| 35f267d409 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat: integrate non-GUI enhancement batch 10B (#5992) |
| 360b66b3c9 | 2026-08-20 | CODE | COVERED-NOT-CITED | env-domain-principal (REF dropped on verification: Makes credential ACL hardening fail closed; no environment- | coordinator | fix(service): fail closed on the Windows ACL when a definition holds a credential |
| 3613094349 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): plan the 260727 bug triage loop (issue/PR matrices + #539 RCA) |
| 3618baac41 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(cli): hand package launchers off to the Desktop ocx (#6818) |
| 361e56ec93 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(codex): validate shim refresh transactions |
| 362377a03d | 2026-08-22 | CODE | REJECT:test-only | - | opencodex_06 | test(vision): pin routed GET verbatim reporting (live-found regression) |
| 362771a2e9 | 2026-08-04 | CODE | REJECT:test-only | - | opencodex_06 | test(service): make the preflight guard call the production selector |
| 362f1b9fb8 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(cursor): expose structured edit tools that convert to valid apply_patch calls (#1017) |
| 36356a667e | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(codex): avoid reauthentication advice for rate-limited warmup |
| 363667d5a2 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(update): clear respawned listeners before pinned start |
| 3649d58f5f | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | test: report the sibling-recycle child's state when it stalls (#6893) |
| 364e8a9ade | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(link): show the Child's own reason when ocx link add fails (#8390) (#8407) |
| 365707a17d | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(codex): a coordinator created by the other process is not unsafe |
| 365f78c55c | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(plan): name the six fixes we can actually land, in dependency order |
| 367c642764 | 2026-06-21 | DOCS | REJECT:docs-only | - | opencodex_06 | [agent] docs: devlog/210 plan — Anthropic SDK adapter port |
| 368d85b71e | 2026-08-28 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): record wp9 and the audit finding that disproved my own scan |
| 36a886cafe | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(usage): draw one timeline series per model across pool accounts (#5587) |
| 36ab8cd3ea | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(opencode): separate local management catalog authority from inference |
| 36dd6b98ac | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(hardening): WP7 CN providers — model refresh + scoped bracket-strip |
| 36ee226e78 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(link): cap a late grant at the first deadline and keep the orphan flag for an unreadable pidfile (#8610) |
| 371aa579d6 | 2026-07-31 | CODE | COVERED | env-path-vs-PATH-casing | opencodex_06 | fix(windows): resolve PATH whatever casing the child was handed |
| 372642757c | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | docs: fold the desktop app into a beta section and record install locations (#5417) |
| 372d7136db | 2026-11-17 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): R5 platform, test-hygiene and resource-bound triage roadmap |
| 3732baf029 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(integrations): Gemini API inbound and one-click Antigravity app and agy CLI connection (#8742) |
| 3755aee4ba | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): repair the last stale anchors after audit round 2 |
| 37597869e6 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | refactor(cli): fold internal-dispatch and pin help banner (#1456) |
| 376c0c5ef6 | 2026-06-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat: preserve provider catalog metadata caps |
| 377c4adebc | 2026-06-29 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(openai-chat): note GLM-5.2 1M [1m] suffix handling for issue #41 |
| 377f22991f | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(sidecar): shared auth module with login-shaped flags and auth slots (#2188 L1) (#2203) |
| 377fa52237 | 2026-10-27 | CODE | REJECT:test-only | - | opencodex_06 | test(providers): fix ASL server fixture cleanup and budgets (#7778) |
| 3780253c69 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(desktop): integrate the title bar into the sidebar top strip (#5910) |
| 3781448a57 | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(stream): runtime stream-capability gate + persisted streamMode setting (#314 WP1) |
| 3785915d78 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(responses): carry incomplete reasons, terminal refusals, offline continuation tests and MiMo envelope repa |
| 37909c670d | 2026-08-26 | DOCS | REJECT:docs-only | - | opencodex_06 | devlog: record the third Spark projection found during wp2 (#2657) |
| 3790ef58e3 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(go/bridge): relay freeform tool calls as custom_tool_call |
| 37ad7e771b | 2026-09-29 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): record Claude contract hardening and PR carries outcome (#6219) |
| 37b4b2d6c6 | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | test: isolate aggregate test files |
| 37cf30ceda | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix: close validated CodeQL parser and quality-gate findings (#1750) |
| 37f93da6ac | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | docs(readme): show desktop chips openly and fold the full desktop section under the CLI install (#5719) |
| 37fcd2470a | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(oauth): code-display login mode for hosts with no reachable localhost (carry #6239) (#7170) |
| 381946eed9 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(messages): preserve split CRLF through the empty-tool guard (#8968) |
| 384253a7d6 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(codex): guard the first read in the history injection preflight (#5007) |
| 3842ebcc59 | 2026-11-10 | CODE | REJECT:release-ci | - | opencodex_06 | ci: refresh the Windows shard durations from batch 42694893702 (#8463) |
| 384df7c6c5 | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(catalog): apply custom-model capabilities before combo derivation (#4697) |
| 385389b6a4 | 2026-12-03 | CODE | REJECT:test-only | - | opencodex_06 | test(providers): bound and reap the nested Mihomo fixture (#9286) |
| 385d2d9637 | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat: show Kimi subscription quotas |
| 386303af1c | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(responses,codex): stop charging a send that never happened, and let a reauthenticated account back in (#46 |
| 3883e1ec8e | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(test): arm the real-home write guard when bun test skips the preload (#7467) |
| 388c4c2517 | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(anthropic): normalize tool call ids so cross-provider history replays |
| 3898f8f585 | 2026-10-04 | MERGE | REJECT:refactor | - | opencodex_06 | merge: reconcile release lane D with current dev |
| 38a2d9fb84 | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(codex): give V2 threads real lineage and place a child on its parent's serving account (#4546) (#4640) |
| 38a5ab9fc4 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(macos): menu bar companion + widget, with CodexBar-style usage monitor integrated into Usage (#5196) |
| 38bca18016 | 2026-06-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat: allow static provider model catalogs |
| 38c9b35535 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | refactor(cli): add command registry as single metadata source (#1446) |
| 38d1fea11b | 2026-07-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(responses): codex-rs wire compat, continuation cache, remote compaction v1+v2 |
| 38e7824d63 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(lab): make CL-03 live evidence fail closed |
| 390b69f2c8 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(claude): report a Windows system proxy that bypasses Desktop first-party (#6065) |
| 391aba10ec | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(claude): build Desktop 3P registry at startup + filter disabled models |
| 3920954f08 | 2026-08-28 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): interview round 4 — usage renders from whichever store served the traffic; no mirroring |
| 3932acb83f | 2026-07-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | provider(pr128-stack): restore header precedence, drop unused icon hints + premature mimo alias, bound non-JSO |
| 393d72a779 | 2026-08-18 | CODE | COVERED | bun-ps-windowstyle-argv | opencodex_06 | fix(windows): stop the service wrapper killer using the argv Bun rejects |
| 39409f9e81 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): plan the 260911 lane dispatch round |
| 39459adb24 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_06 | docs: record final Windows six-shard green evidence |
| 394b96dee1 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(codex): pull an authenticated remote catalog into local Codex state |
| 3953f11fa6 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(codex): skip non-executable POSIX PATH entries in readiness checks (#6493) |
| 3955e10402 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(codex): fence main quota activation recovery [skip ci] |
| 396d3ee401 | 2026-10-10 | CODE | REJECT:test-only | - | opencodex_06 | test(cli): give cold Windows bun.exe probes room inside the spawn budget (#6863) |
| 3972613e4c | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | perf(zed): skip repeated scans of fragmented frames (#8695) |
| 3982bb76c6 | 2026-09-01 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): scan the priority-70 backlog for round 2 and lock the roadmap (#3087) |
| 3982dae47e | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(providers): apply registry model renames to saved configs |
| 39984bdc88 | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(claude): native CLI context accounting + subagent tier slots + smarter caching |
| 3998bb4390 | 2026-08-30 | CODE | REJECT:test-only | - | opencodex_06 | test(responses): pin every transient-retry leg to the shared send budget |
| 39abf4cca5 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(plan): design the Codex Set prompt composer against upstream evidence |
| 39b0eeedaa | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_06 | devlog: open the Windows stability program unit |
| 39dd29630e | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | refactor(fastwire): land FastWire policy resolution behind byte-identical behavior |
| 39dfcf223a | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(catalog): reject loopback HTTP routed through Bun proxies |
| 39fcb1a28e | 2026-08-17 | DOCS | REJECT:test-only | - | opencodex_06 | devlog: close the r2 blockers on the Windows unit |
| 3a3323b3dd | 2026-08-06 | CODE | COVERED-NOT-CITED | lf-pure-transform-mixes-eol (REF dropped on verification: Preserves a rollout JSON BOM and rescans lines; no m | coordinator | fix(codex): re-stat rollout pathname, scan lines once, and preserve BOM |
| 3a4ad2c376 | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(openai-chat): forward apply_patch to go models via custom_tool_call round-trip |
| 3a5658952b | 2026-08-01 | CODE | REF | kill-hits-one-pid-or-the-whole-tree #76 | coordinator | fix(update): reclaim leftover ocx listeners after Windows self-update |
| 3a5c3a3c22 | 2026-09-27 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): plan train 3 B5 |
| 3a87829fc4 | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_06 | devlog: integration record — maintainer dev a0b9688d joined with local stack (ab72fc10, tree d31cce0d), 3676 t |
| 3a9835ca91 | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(codex): reconcile the refreshed plan on the shared flight, not the owner's wait (#2933) |
| 3a9c4d2974 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat: close the three verified triage gaps (fable-5-1 metadata, #3284 credit, Ultra Fast opt-in) (#3478) |
| 3a9e498f09 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat: atomic three-tier OpenAI activation — route-aware auth, central sidecar, startup migration, legacy chatg |
| 3a9e84db9c | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(go/management): return created API keys in the oracle's field order |
| 3aa2a6e484 | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(claude): Desktop effort capabilities + usage/cache transparency |
| 3aab264e3c | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_06 | test(layout): move lib, config, clients, usage, vision, web-search into tests/<domain>/ (#3497) (#3510) |
| 3abde54377 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(ci): run Bun test batches without GNU timeout (#5456) |
| 3aee9c5b28 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(integrations): know what is on disk and whether we put it there |
| 3b1d5c3c9c | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(storage): settle worker teardown on Linux |
| 3b1fdd8d8b | 2026-09-21 | CODE | COVERED | windowstyle-hidden-vs-windowshide | opencodex_06 | fix(desktop): make the Windows shell load its own origin and hide the console (#5399) |
| 3b457aa5c1 | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(models): explain the discovery dependency when model sync fails |
| 3b45e50f24 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(go/images): port SSRF controls for provider-returned image URLs |
| 3b4c76e334 | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_06 | test(go): rehearse native release transition |
| 3b4e04ae10 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(test): bind and serialize queue lock ownership (#7508) |
| 3b4ed70c82 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(update): append only complete package tool PATH entries |
| 3b6b6ce066 | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_06 | test(git): compare the linked worktree's config with native canonical paths (#8690) |
| 3b82b16e20 | 2026-07-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(server): production hardening from security + robustness audit |
| 3b8414d3d6 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(integrations): add opt-in alias naming for Hermes and Command Code exports (#7867) |
| 3b8f948767 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(lab): CL-08 bounded automation with trusted live-route dispatch (#1447) |
| 3b90c7a939 | 2026-07-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat: add non-interactive provider and models CLI commands |
| 3b9cddf00a | 2026-09-02 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): close the multiplatform QA and GUI unit (#3181) |
| 3b9fc865fa | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(service): preflight the selected Bun before baking it into Windows launchers (replaces #6695) (#6812) |
| 3ba0ad51f9 | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix: add opt-in responses item id repair |
| 3ba754df72 | 2026-06-28 | CODE | REJECT:test-only | - | opencodex_06 | fix(test): skip file permission checks on Windows |
| 3bae88cce7 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(antigravity): group discovered effort families across versions (#6501) |
| 3bba8e7627 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(config): preserve symlinked destinations in atomic writes |
| 3bbad09f9e | 2026-08-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(codex-catalog): relabel Command Code picker rows with registry names |
| 3bc34e67ac | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(gui): collapse account pool settings to title and switch; stack quota rows again (#9004) |
| 3bc89c2831 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(integrations): four ways the feature could destroy what it promised to keep |
| 3bda3e5fe0 | 2026-10-30 | CODE | REJECT:test-only | - | opencodex_06 | test(codex): assert the cold keyring refusal kind and report its cause (#8001) |
| 3bdaf61962 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(models): reject an invalid custom-model context window instead of dropping it (#4890) |
| 3be3e55ffd | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(management): validate the sidecar pair against the submitted backend (#2514) |
| 3be8c402fe | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(vision): vision sidecar — give text-only models eyes via gpt vision describe |
| 3bf0ae126a | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(remote): carry bounded executor and hub runtime adapters |
| 3bfea6132f | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(kiro): enable the code-mode catalog nudge so ALL_TOOLS discovery reaches Kiro |
| 3bffca3ac4 | 2026-10-07 | CODE | REJECT:repo-specific | - | opencodex_06 | fix(service): avoid Windows executable lookup in lease diagnostics (carry #6655) (#6715) |
| 3c0b3de07c | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_06 | docs: record websocket correctness verification |
| 3c0ed3bc68 | 2026-11-25 | CODE | REF | localized-cli-output-parsing #76 | coordinator | Fix checked stop on localized Windows Task Scheduler states (#9041) |
| 3c19337e75 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | docs: lift docstring coverage on the retryOn429 diff |
| 3c2eb3fe3e | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(aside): centralize profile mutations and preserve backup sources |
| 3c2ff0788f | 2026-07-29 | CODE | REJECT:product-feature | - | opencodex_06 | feat(go/storage): port the quarantine staging primitives |
| 3c40df2092 | 2026-08-09 | CODE | REJECT:test-only | - | opencodex_06 | test(ci): bind the Windows shard assertion to an executable command (#1185) (#1301) |
| 3c497c63a4 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(quota): expire a carried weekly reading once its window is over (#8185) |
| 3c7c021ece | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(providers): save the dashboard provider editor atomically (#3296) |
| 3c8e1e7285 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(desktop): headless Windows Desktop updater (ocx update --desktop) (#8795) |
| 3c920af5f7 | 2026-09-05 | CODE | REJECT:release-ci | - | opencodex_06 | ci(windows): six shards instead of four, ceiling unchanged (#3572) |
| 3ca4d67598 | 2026-09-13 | MERGE | REJECT:refactor | - | opencodex_06 | merge: resolve origin/dev into the Codex Spark retirement branch |
| 3cab4a74e4 | 2026-10-30 | CODE | REJECT:test-only | - | opencodex_06 | test(anthropic): await the admitted provider quota cache write (#8004) |
| 3cb0484ad8 | 2026-08-09 | CODE | REJECT:test-only | - | opencodex_06 | test(config): cover fixed POSIX ps fallback |
| 3cd78023cf | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat(models): edit a routed model's capability axes in place |
| 3cd9419477 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | fix(go/cli): route validate and import through the same normalizer as reads |
| 3cde9dd50d | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_06 | docs(devlog): WP4 A-gate 반영 — 호환형 접근 A 확정, 정책 분리표, 2원인 활성화 테스트 |
| 3ce5f9c080 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_06 | feat: add cursor gpt-5.6 preview models |
| 3d3c4fe267 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(models): roll out Gemini 3.8 Flash across Antigravity, Google, and the sidecar (#3286) |
| 3d4a3fb531 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(doctor): close audit round 3 blockers on the reclaim surface |
| 3d5e7037b5 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(remote): plan layered workspace carry from PR 3458 |
| 3d5efc7255 | 2026-09-19 | CODE | REJECT:release-ci | - | opencodex_07 | fix(ci): classify the merged regression tests explicitly in the layout inventories (#5075) |
| 3d69a14c0b | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(fab00): spike A/B/C evidence + results |
| 3d6b7f2aaf | 2026-08-11 | CODE | REJECT:test-only | - | opencodex_07 | test(lab): harden automation authority and lifecycle |
| 3d77e3dacf | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(claude): start the intercept pair on demand instead of asking for a restart (#6428) |
| 3d7ab9637a | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(link): stop intent controllers before runtime recycle |
| 3d7cf637e9 | 2026-06-30 | CODE | REJECT:test-only | - | opencodex_07 | test(models): cover global cap value and set-all toggles |
| 3d7ebe75dc | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(cli): expose nested help and preserve generated option tables |
| 3d83dd0468 | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): 260724_gpt_live_hotfix P — #379 status + release plan |
| 3dafc9c6f3 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(go): lock current-dev native cutover roadmap |
| 3dc4060516 | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(claude): preserve translated system cache boundary (#8212) |
| 3dc590bf0c | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(export): say which clients can only reach a loopback bind |
| 3dcb3f4afb | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(go): apply Codex account selection immediately |
| 3dcdc49a5e | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(quota): keep the Mistral budget helper off the core load path (#8498) |
| 3dda89fae5 | 2026-10-13 | CODE | REJECT:test-only | - | opencodex_07 | test(compaction): keep the pre-route prime off the shared-probe teardown (Windows EBUSY) (#7088) |
| 3ddcf5bc53 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(codex): keep npm Node cache within inspection lifetime (#7585) |
| 3e130d239a | 2026-08-21 | DOCS | REJECT:docs-only | - | opencodex_07 | devlog: record the 260821 model-catalog-refresh unit |
| 3e19534ef3 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(usage): keep large dashboard logs responsive |
| 3e3a028fe8 | 2026-08-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(anthropic): classify capitalized/dotted Claude ids as adaptive thinking (#2483) |
| 3e3a5470c5 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(advisor): keep workers running after optional consultation failures (#9215) |
| 3e5620752f | 2026-08-03 | MERGE | REJECT:refactor | - | opencodex_07 | Merge pull request #925 from lidge-jun/codex/hosted-tools-followup |
| 3e5cd53745 | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): release-train main-reconcile plan (260809) |
| 3e6035d57b | 2026-10-05 | MERGE | REJECT:refactor | - | opencodex_07 | Merge branch 'codex/cli-parity-accounts-settings' into codex/cli-parity-integrations-maintenance |
| 3e889a3565 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix: one hosted declaration per request, and one transport decision per validation |
| 3e95ba33f4 | 2026-07-31 | CODE | REJECT:test-only (prior) | - | opencodex_07 | test(storage): raise cleanup suite timeout for Windows CI load |
| 3e9b7483ed | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(codex): stop reporting every history failure as a Codex DB lock |
| 3eaddbfe34 | 2026-08-15 | CODE | COVERED | env-path-vs-PATH-casing | opencodex_07 | fix(cli): harden MiniMax wrapper isolation |
| 3ebdbd45e5 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(registry): reclassify the Zen Go DeepSeek route as native vision (#5164) |
| 3ec89d2662 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(egress): keep an explicit provider proxy authoritative over process NO_PROXY (#9112) |
| 3ec8f532ba | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_07 | test(gui): assert the Claude tab wrapper mounts the stacked ClaudeCode page |
| 3efd463674 | 2026-07-22 | CODE | REJECT:test-only | - | opencodex_07 | test(kiro): complete integration hardening rollout |
| 3f05fa007f | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(gui): give the Codex account modal the login URL, not just a copy button |
| 3f07a72937 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(go): wire CLI OAuth and diagnostics |
| 3f12051f67 | 2026-07-01 | CODE | REJECT:test-only | - | opencodex_07 | test(codex-catalog): add golden oracle for the future build/discovery/persistence split (WP5) |
| 3f269a3612 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(usage): retain same-account credential recovery attempt outcomes (carries #8882) (#8900) |
| 3f2ea5cffa | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): API tab client-connect simplification roadmap unit |
| 3f448e58aa | 2026-06-28 | CODE | REJECT:repo-specific (prior) | - | opencodex_07 | fix(windows): keep passthrough sse body native |
| 3f5530ba86 | 2026-11-13 | CODE | NEW | killed-child-null-signal #65 | coordinator | test(link): verify activity-holds crash points portably on Windows (#8669) |
| 3f5d1412ce | 2026-09-09 | CODE | REJECT:test-only | - | opencodex_07 | test(config): give the config-lock holder child a platform-policy readiness budget and stop masking readiness  |
| 3f6dc6e102 | 2026-06-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(cli): add 'ocx doctor' for WSL/network diagnostics |
| 3f7a504584 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(providers): honour the registry private-network default at the fetch too (#758) |
| 3fa4053567 | 2026-08-20 | DOCS | REJECT:test-only (prior) | - | opencodex_07 | docs(devlog): record the Windows leg, and the pre-existing verdict that was wrong |
| 3fb532b2dc | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix: rank request-owned main without reading its plan; pass the remote helper lint gate (#5655) |
| 3fc1eff434 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | docs: carry agent guidance hardening onto dev2-go (#583) |
| 3fc24da7c5 | 2026-08-07 | CODE | REJECT:repo-specific (prior) | - | opencodex_07 | fix(probe): preserve Windows probe compatibility |
| 3fc82f6c2c | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | docs(skill): add the repo-owned ocx operating skill with a generated surface map |
| 3fcf75eaa3 | 2026-09-14 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): plan the round 2/3 delivery lanes and closure policy (#4573) |
| 3fd2399a66 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(codex): H, held across the database, the manifest and the rollouts together |
| 3fd27a92e4 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | docs-site: add agent quickstart, combos guide, proxy formats and management API references |
| 3fd293d841 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | Deliver an upstream refusal as a terminal error instead of a retryable one (#5200) |
| 3fda507490 | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): carry the unclaimed-bug selection unit onto the fix branch |
| 3ff19c33e7 | 2026-08-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(vision): GUI/CLI routed surfaces + GET reports the routed describer verbatim |
| 3ffb7e6329 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(repo): untrack the retired Go file that reached dev, and guard it mechanically |
| 400bc82686 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(service): do not bake Claude Desktop's picker egress proxy into the service definition (#9190) |
| 4025d92464 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(tray): let service wrapper exit 0 on live proxy and scope wrapper kill |
| 403b6b2ac2 | 2026-09-21 | CODE | REJECT:test-only | - | opencodex_07 | test(ci): derive the release-verify fixture's signed set from the updater table (#5425) |
| 40567c7d23 | 2026-10-03 | MERGE | REJECT:refactor | - | opencodex_07 | merge: integrate bounded readiness and Windows regression fixes |
| 406606a87e | 2026-09-17 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): record the 2.57.0 release and its registry propagation state (#4832) |
| 4067004414 | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(spend): require one writer lease per state directory for the spend journal (#5157) |
| 4080bdb340 | 2026-09-01 | DOCS | REJECT:docs-only | - | opencodex_07 | fix(design): close the review findings the first D-fix pass left open |
| 4091ed1ca8 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(plan): restore provenance instead of inferring it |
| 40ad1c74b5 | 2026-08-26 | DOCS | REJECT:docs-only | - | opencodex_07 | devlog: quota-window and backlog roadmap (260826) (#2644) |
| 40cf944e89 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(cli): stop sync-cache reporting a failed refresh as a deliberate skip |
| 40e183e1e2 | 2026-09-10 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(provider): mirror the Zen lock-in note into the seven translated locales |
| 40fdc3deec | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(storage): restore quarantined archived sessions (phase 2.1 of #42) (#558) |
| 410a48a4fc | 2026-09-02 | CODE | REJECT:refactor | - | opencodex_07 | refactor(cursor): canonical Claude-id normalizer replaces the three Fable 5.1 seeds (#3275) |
| 410f44682a | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(go/responses): ask the live catalog before sending reasoning_summary_delivery |
| 4110670bd3 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(go/storage): port the SQL row primitives for cleanup reconciliation |
| 4111e93e31 | 2026-10-27 | CODE | REJECT:repo-specific | - | opencodex_07 | fix(claude): drain parent ACL flights before intercept secret writes (#7777) |
| 4118b90ba4 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(codex): add confirmed POSIX CLI updates and durable job status (#7586) |
| 411e5f87d8 | 2026-08-24 | DOCS | REJECT:docs-only | - | opencodex_07 | devlog: v2.32.1 hotfix train roadmap unit (260824) |
| 4121827b43 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(responses): routed-destination sanitize + opaque-state recovery series (#2254 rebased) (#2258) |
| 4132278889 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(integrations): let an operator delete one rollback journal entry (#3477) |
| 413b6b2a76 | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(live): relay sideband turn metadata and client closes, and stage realtime voice fixtures (#4748) |
| 415078c343 | 2026-10-26 | CODE | REJECT:test-only | - | opencodex_07 | test(cli): let the forged sibling-env start bind its own port (#7740) |
| 4155cf4dc0 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(anthropic-pool): recover aggregate 429 cooldowns once the spent window reopens (#9237) |
| 4163de5635 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): triage execution — merge-candidate gate checklist (010) |
| 4168b6f74a | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(gui): preserve retryable reauth cancellation and settle terminal failures (#4594) |
| 4179e8a1df | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | perf(usage): fast-path ASCII metadata folding (#7886) |
| 417ce9ea8d | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | docs: retire the 350k figure the compact window no longer uses |
| 4180067b4a | 2026-08-31 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): close wp2 planning after four audit rounds and record the wp3 review (#3036) |
| 4189cd0bc2 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(go/cli): port the combo and route commands |
| 419860b72e | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(codex): deduplicate unchanged effort clamp observations (#7005) |
| 41b66be6d8 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix: preserve caller constraints on the request path (#5211, #5210, #5212, #5213) (#5271) |
| 41b9ec0370 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(codex): let operators choose the injected provider display name (#4965) |
| 41ba8028cf | 2026-09-23 | CODE | COVERED | unlink-while-open-ebusy | opencodex_07 | fix: keep fenced proxies restartable and failed Windows updates recoverable (#5496, #5624) (#5643) |
| 41bd7e45eb | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(startup): verify live Desktop recovery before CLI cold start (#7797) |
| 41d03b2cd0 | 2026-12-07 | MERGE | REJECT:refactor | - | opencodex_07 | Merge o3/fix-9365-windows-inspection-gate into jun/wave-d-o3-windows-link-service |
| 41d7d4c3e4 | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(windows): repair the two dispatch-only Windows test failures (#2968) |
| 41ec40f7e3 | 2026-09-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(release): accept standard binary checksum markers (#5550) |
| 41f316f40e | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(messaging): add opt-in stored Codex turn reply reads (#8053) |
| 4204e3fbcf | 2026-06-25 | DOCS | REJECT:docs-only | - | opencodex_07 | [agent] docs: devlog 290 rate-limit reset credits plan + API research |
| 421e4a6b46 | 2026-10-18 | CODE | REJECT:release-ci | - | opencodex_07 | ci(release): sign Windows binaries and MSI via SignPath (#7207) (#7356) |
| 4220f313af | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | docs(runtime): describe packaged Go cutover |
| 422257795e | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(claude): fill the unset Sonnet tier with claude-sonnet-5-5 (#6874) |
| 4222989ff4 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(anthropic): add anthropic2, an independent Anthropic account pool with a green Pool 2 mark (#6743) |
| 422e5ad448 | 2026-09-28 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): record clients/proxy lane outcome |
| 42549ba1b0 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(providers): add Runcrate to the free directory (#7726) |
| 4254fce00f | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): record #1891 landing and the one full-suite failure |
| 42650711c4 | 2026-08-14 | CODE | REJECT:repo-specific (prior) | - | opencodex_07 | fix(usage): align 7d and 30d range windows to start-of-day calendar boundaries (#1580) |
| 42a571f13a | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix: demote developer to user for OrcaSAQ-2 leading-system template (#6711) |
| 42ad9c44dc | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(routing): treat a live full burst window as exhausted, not unknown (#3029) (#3110) |
| 42b88dc939 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(windows): keep installed tray alive after launch (#2856) |
| 42e958fd4d | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix: complete OpenAI API hardening audit |
| 4302961886 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(go): port update orchestration |
| 430570548d | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(go/management): reach the ported storage layer from the dashboard |
| 43227ac070 | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(responses): close two post-merge review findings (#2500) |
| 433764e9d8 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(grok): keep coupon callers on an operation that may still be spending (#6916) |
| 4368bb3520 | 2026-08-11 | CODE | REJECT:repo-specific (prior) | - | opencodex_07 | fix(windows): type ARM64 principal fallback failure |
| 438b36c31f | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(plan): split WP4 into release gates and deferred updater rework |
| 438b8dcf43 | 2026-07-29 | CODE | COVERED | localized-cli-output-parsing | opencodex_07 | fix(windows): compare scheduler action values, not their encodings (#608) |
| 438b9cc772 | 2026-08-24 | DOCS | REJECT:docs-only | - | opencodex_07 | devlog: model/provider UX design unit — aliases, new-models-off, default preset (#2463 #2464 #2465) (#2466) |
| 43970794fe | 2026-09-07 | MERGE | REJECT:refactor | - | opencodex_07 | fix(storage): publish cleanup manifests atomically (#3786) [skip ci] |
| 43a3e39795 | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(cli): preserve startup with IPv6 loopback disabled (#7262) |
| 43b02ef7ee | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(service): prove the Windows manager behind guarded stops (#6165) |
| 43b4f6513a | 2026-07-28 | CODE | REJECT:test-only | - | opencodex_07 | test(security): align source invariants with hardening |
| 43dbcee265 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(service): keep a vanished recorded home foreign |
| 43e2e4e576 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(link): keep Windows containment refusal at 126; correct the #8100 fan-out test fixture (#8106) |
| 43ed4353ca | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | docs(gui): expose Factory Droid integration and documented setup |
| 43f442968d | 2026-07-29 | MERGE | REJECT:refactor | - | opencodex_07 | merge: security hardening batch 1 (#697) |
| 43f4450a53 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(catalog): opt-in periodic model-catalog auto-refresh (#4584) |
| 43f65d18b5 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(codex-auth): bound toggle PUT body, preserve CLI stderr, unify CLI fallback |
| 43fd06bc3b | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | docs(devlog): close the docs-only roadmap cycle for the governance intake |
| 44138d50bd | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(go): expand server responses and transport parity |
| 441aeb179e | 2026-09-29 | CODE | REJECT:test-only | - | opencodex_07 | test(codex): give the 32-profile transaction case the bulk durable-IO budget |
| 441f0bf2b7 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(codex): absence of a marker in config.toml was not native-clean |
| 4430742f6e | 2026-08-21 | CODE | COVERED-NOT-CITED | startup-artifact-is-not-a-process (REF dropped on verification: Restarts the Windows desktop application; no s | coordinator | scripts: add Windows Codex desktop full-restart helper |
| 443310e5dc | 2026-09-07 | MERGE | REJECT:refactor | - | opencodex_07 | fix(config): add exclusive initial configuration publication (#3796) [skip ci] |
| 44466771f5 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(lab): tolerate unsupported directory fsync |
| 4448e98a60 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(spend): name the refused ledger file and condition, warn on synced state directories (#6398) |
| 444cf77012 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(proxy): implement real SOCKS5 outbound transport (#4986) |
| 44527209f2 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(desktop): keep Codex Desktop Send open while another provider has usage (#9258) |
| 4460ac2863 | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_07 | test(sync): expect Pi's server-owned refresh after #8287 (#8606) |
| 446e278841 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(cli): make the star prompt an explicit Yes/No choice |
| 447ac22ca6 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(adapters,server): output budgets, adapter queue memory, and per-key model policy (#5265) |
| 447b7769fc | 2026-08-15 | MERGE | REJECT:refactor | - | opencodex_07 | Merge PR #1714 into dev (triage 260815) |
| 447c99f5a0 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(go): harden provider adapter streams |
| 449a9c9ae5 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(command-code): keep System One decision models off chat surfaces (#8997) (#9009) |
| 44a0040138 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(gui): clear a stale install failure once that action succeeded (#1245) |
| 44a393cc5f | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(gui): warn before high-risk subscription OAuth login (#176) |
| 44b256c032 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(server,client): hub state exports only enabled providers and names every failure |
| 44b4de39da | 2026-08-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(gui): give the last three export clients their real marks (#3082) |
| 44c3d7c951 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(link): let a Remote Link use several SSH routes, preferring direct ones over the relay (#8602) |
| 44ea9576e2 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix: unblock Windows lifecycle tests and reduce Cursor blob admission cost (#3771) |
| 44efa741c3 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(kiro): send the full tool contract and native effort to Kiro Claude models (#8451) |
| 45045623bf | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(catalog): preserve captured discovery authority with agy aliases (carry of #3531) (#3601) |
| 450abd02cd | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(link): refuse an identity file in a directory others can write, and correct the missing-key docs (#8718) |
| 451cd39cbc | 2026-11-17 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): record the #8817 deferral and the #8853 re-measure note |
| 4530db46b8 | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(gui): let the openai native group manage its own context window |
| 4556f253f4 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(service): pin elevated scheduler staging paths (#5777) |
| 455833266e | 2026-07-24 | CODE | REJECT:product-feature | - | opencodex_07 | feat(go): WP22 Codex features + inject + shim + home + journal |
| 45628da3b2 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(responses): alias >64-char tool names for Meta Muse wire compatibility (#4410) |
| 45861703c3 | 2026-06-25 | CODE | REJECT:repo-specific (prior) | - | opencodex_07 | fix: add process.on(exit) handler for Windows SIGTERM gap |
| 458c363a9a | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(quota): per-account Claude rate limits, canonical 5-hour window (#493) |
| 459ebbd41f | 2026-12-07 | CODE | REJECT:test-only | - | opencodex_07 | test: report Windows update inspection refusals |
| 45a99a350b | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(codex): default native GPT-5.6 to Codex 272k until 1M is opted in |
| 45ae409f6f | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): release-readiness note for the cursor-call integration |
| 45bf88cbc2 | 2026-07-26 | CODE | REJECT:test-only (prior) | - | opencodex_07 | test(proxy): raise Windows CI budgets for OpenAI auth matrix |
| 45c3482c16 | 2026-07-26 | CODE | REJECT:refactor | - | opencodex_07 | refactor(gui): react-doctor cleanup for Providers |
| 45c512dbd6 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(accounts): per-account probe and quota table, Antigravity quota-family rotation, verified Vertex ADC (#87 |
| 45db3eeb70 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(codex): keep the main hard-lock refusal when a pool account refuses the model (#9186) |
| 45e9dc43ec | 2026-07-30 | CODE | REJECT:release-ci | - | opencodex_07 | fix(ci): credit takeover authors and exempt stacked PR bases (#742) |
| 45f4062ab3 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(go): finalize package reachability scorecard |
| 45f66d8aea | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(service): elevate only structured schtasks create denials |
| 45f7bb7caf | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(substrate): WP10 was waiting on a convergeCodex that does not exist |
| 45fca0ad62 | 2026-09-15 | CODE | REJECT:test-only | - | opencodex_07 | test(ci-workflows): add file-size ratchet gate |
| 46116473d2 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(service): report one outcome when a repair or restart fails (#4967) |
| 461de39615 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | chore: stop tracking local agent session state (#567) |
| 4625516ee5 | 2026-06-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(update): interactive update-available prompt on ocx start |
| 4632127fe3 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(claude): decide native toggle after ACL admission |
| 463a0ee0b7 | 2026-10-29 | CODE | COVERED | path-case-sensitive-map | opencodex_07 | fix(test): judge protected-tree containment per path component (#7884) |
| 4640bbbcd6 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(service): fail closed on unverifiable Task Scheduler probes |
| 46466a5a4c | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(go): close codex runtime and catalog parity gaps |
| 464ca6afea | 2026-08-18 | MERGE | REJECT:refactor | - | opencodex_07 | Merge pull request #1960 from lidge-jun/codex/wave5-wp8-shim-env |
| 464fd7d43b | 2026-07-12 | MERGE | REJECT:refactor (prior) | - | opencodex_07 | Merge pull request #100 from Wibias/codex/stabilize-windows-fixtures |
| 4685876328 | 2026-08-05 | CODE | COVERED | path-case-sensitive-map | opencodex_07 | fix(codex): avoid false project config warnings (#1000) |
| 468e635abd | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(grok): honor disable and shutdown during startup sync (#8017) |
| 46a3db0d75 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(advisor): enable Claude Messages replay consultation (#8484) |
| 46a9bed9c3 | 2026-10-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(claude): retain approved Desktop picker trust across restarts (#6639) |
| 46a9e973fa | 2026-10-21 | CODE | REJECT:test-only | - | opencodex_07 | test: bound shell integration scenarios independently (#7449) |
| 46c3383e1e | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(anthropic): add quota-window account pool routing (carry of #2560) (#2982) |
| 46d41505cc | 2026-08-23 | CODE | REJECT:test-only | - | opencodex_07 | test(codex): follow #2398 on the oversized pool-retry 400 body (#2404) |
| 46d9f8d3f3 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(resolve): format endpoints in observeLiveness refusal and update docs |
| 46dc1a64db | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(desktop): hand the stop deadline to ocx stop and read the Windows stop reasons (#7771 slice 3) (#8560) |
| 46f23cab5e | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(usage): price and seed Kimi K3.1 Pro on Kimi Code and Moonshot (#7657) |
| 470618d0e0 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(plan): fold audit blockers into bugfix worktree units |
| 47065fd00d | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(test): keep a developer's live OpenCodex credentials out of the test sandbox (#5830) |
| 47072be35c | 2026-07-12 | MERGE | REJECT:refactor (prior) | - | opencodex_07 | Merge pull request #102 from Wibias/codex/retry-windows-atomic-rename |
| 470758088a | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(streaming): decode CR, LF and CRLF server-sent events across chunks (carry #6439) (#6446) |
| 471d7b243e | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | feat(go): port Codex account routing and auth |
| 471eb5f09d | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(substrate): a test helper mutates the registry the flight key ignores |
| 4729b37d60 | 2026-08-21 | CODE | REJECT:test-only | - | opencodex_07 | test(quota): lock real Z.AI v2 and new-protocol responses as fixtures |
| 472a1bad60 | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(lab): record CL-03 PR #1352 and validation state |
| 47316142fe | 2026-10-24 | CODE | REJECT:release-ci | - | opencodex_07 | ci: run docker/keyring smoke and React Doctor on PRs only when their inputs change (#7658) |
| 4746fa4997 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(claude): carry a provider's own encrypted reasoning, bound to its minting route (carry #6741) (#6804) |
| 47494a2d9b | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_07 | docs(devlog): wp1 ledger — 19 GitHub dispositions executed and live-verified |
| 474ecabd5f | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_07 | fix(codex): harden native profile staging locks |
| 4765008686 | 2026-10-13 | CODE | COVERED | unlink-while-open-ebusy | opencodex_07 | fix(history): rebuild large request-history indexes on a worker thread (#6990) (#7070) |
| 4767233d6e | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_08 | devlog: 260723 issue triage r2 — new-pile sweep (#314 memleak, Sol lanes) |
| 47a31d76ed | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(codex): report a destroyed shim instead of bailing silently (#2519) |
| 47a962741e | 2026-09-09 | DOCS | REJECT:docs-only | - | opencodex_08 | devlog: plan the xAI OAuth retry hardening unit (#4045, #4046, #4047, #4048) |
| 47b1879af9 | 2026-09-15 | CODE | REJECT:refactor | - | opencodex_08 | refactor(catalog): split provider-fetch into six leaves |
| 47cae4df02 | 2026-07-12 | CODE | REJECT:test-only | - | opencodex_08 | fix(claude): isolate agent registry tests and resync definitions |
| 47e7cac277 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(substrate): round 3 closes five, and names the one omission behind four more |
| 47e7d618fe | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(plan): split wt3 roadmap into per-bug decade docs with researched mechanisms |
| 47f9e2dc42 | 2026-11-07 | CODE | REJECT:test-only | - | opencodex_08 | test: quarantine hosted Windows CI failures for 2.98.0 (#8264) |
| 480eb3ce56 | 2026-08-05 | CODE | COVERED | path-case-sensitive-map | opencodex_08 | feat(codex): N exists — one bounded writer per canonical CODEX_HOME |
| 480f1578a5 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(routing): address review threads on quota evidence (RI-07) |
| 4822294216 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(go/config): expand env references in credentials, not in every string |
| 482a3e0b6b | 2026-09-22 | DUP | DUP | 16104310f4 | patch-id | fix(release): prepare universal targets and numeric MSI versions (#5526) |
| 484dcf5c14 | 2026-09-17 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): plan the L3 retry, admission and combo-recovery unit (#4881) |
| 484fb71755 | 2026-07-07 | CODE | REJECT:test-only prior | - | opencodex_08 | fix(tests): timeout headroom for install-scripts on slow Windows runners |
| 4852cfbf26 | 2026-06-25 | CODE | REJECT:repo-specific | - | opencodex_08 | fix: guard stale proxy pid files |
| 4853f90d9a | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(streaming): carry three transport hardening PRs and close the reordered freeform wrapper gap (#5203) |
| 4854254566 | 2026-08-07 | CODE | REJECT:refactor | - | opencodex_08 | refactor(server): make composite listener shutdown testable, and pin two blind seams |
| 485a525aa9 | 2026-09-15 | CODE | REJECT:refactor | - | opencodex_08 | refactor(responses): split core.ts behind a facade (#4677) |
| 48602ce5cd | 2026-08-26 | DOCS | REJECT:docs-only | - | opencodex_08 | devlog: backlog closeout unit and wp6/wp8 execution record (#2588) |
| 48633161e2 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): seed the L4 dispatch packet |
| 487d2e771a | 2026-07-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(claude): harden system-env with shell hook auto-install + ensure path + uninstall cleanup |
| 488d5f13ef | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(link): keep a connected client's integrations across ocx stop; status names ocx sync --restart-codex (#756 |
| 48a0f9eca8 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(zed): relay OpenAI tool calls instead of ending on the first sentence (#7599) |
| 48b77eecc0 | 2026-10-26 | CODE | REF | kill-hits-one-pid-or-the-whole-tree #76 | coordinator | fix(update): join the Windows npm tree before stage cleanup (#7751) |
| 48b985d079 | 2026-07-27 | CODE | REJECT:no-windows-mechanism prior | - | opencodex_08 | fix(desktop): resolve the Claude Desktop config library the way Desktop does |
| 48bbac6ba3 | 2026-08-07 | CODE | REJECT:test-only | - | opencodex_08 | test(probe): cover WinSW exe-missing fail-closed case |
| 48fdc3c085 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(codex): share native profile metadata by home |
| 4929cd10f5 | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): WP3 P stale check — post-#363 anchors (incomplete case :348, collectChatCompletion :479) |
| 492c1a1522 | 2026-10-28 | CODE | REJECT:release-ci | - | opencodex_08 | ci: bound frozen installs and retry only deadline stalls (#7870) |
| 493047255b | 2026-07-22 | DOCS | REJECT:docs-only | - | opencodex_08 | devlog: antigravity effort routing docs-first WP0 (000_plan + 001_research + 010_models + 020_adapter) |
| 4931e85803 | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(kiro): send native reasoning effort for the GPT-5.6 family and replay its blob on the right field |
| 4936202549 | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(responses): classify non-streaming provider input overflow |
| 49410b677b | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_08 | test(link): hold the large Child write so the relay overload case holds on Windows (#8670) |
| 4948c04d9c | 2026-11-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(sync): Home ocx sync fans out to linked Children (sync.home-fanout/1) (#8100) |
| 494c50d02f | 2026-10-14 | CODE | REJECT:release-ci | - | opencodex_08 | fix(ci): remove the shared root causes of flaky Windows CI (#7107) |
| 494ed13fe7 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(go/toolcalls): stop merging distinct tool calls and inventing empty arguments |
| 49554a1221 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | docs(devlog): proxy upstream catch-up roadmap (CLIProxyAPI, cc-switch, sub2api, magpie) (#9106) |
| 4962ba36ea | 2026-07-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(sidecar): claude-inbound auth reachability + anthropic vision backend |
| 4968d0f26f | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(responses,combos): reject unpaired tool results and fail over provider context caps (#3471) |
| 49775ecaf9 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(catalog): opt in to omitting disabled native models (#7889) |
| 497b643380 | 2026-08-17 | CODE | REJECT:test-only prior | - | opencodex_08 | test(windows): pin every field the snapshot parser returns |
| 4985402416 | 2026-07-30 | CODE | REJECT:repo-specific | - | opencodex_08 | fix(launcher): honor OPENCODEX_BUN_PATH |
| 49a023147e | 2026-12-04 | CODE | REF | atomic-rename-loses-to-scanner #68 | coordinator | fix(service): retry a lock directory rename Windows refuses for a moment (#9346) |
| 49a3d0b09e | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): fold A-gate round-1 blockers into sse_hardening roadmap (runTurn abort, decoder comment yield, P |
| 49c5a1fa3c | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(go/cursor): send a real IANA timezone in the request env |
| 49d8062cdb | 2026-07-22 | CODE | REJECT:ui-only | - | opencodex_08 | fix(gui): i18n combo effort-none option + avoid ref access during render in codex-auth modal (lint) |
| 49dcdbf535 | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(server): name the ceiling that refused, and let an operator see and clear one root (#4546) (#4657) |
| 49e50ccbbc | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(claude): keep loopback MCP servers off the intercept proxy with NO_PROXY (#6936) (#6938) |
| 49e586d97a | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(kiro): harden completion and transport integration |
| 49ed552989 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(antigravity): per-family rotation, sibling hop on 403/5xx, verified Vertex ADC (carries #8740, #8750) (#87 |
| 49f0885b0b | 2026-08-20 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): close the unit with what shipped, what stayed open, and what is unverified |
| 49f9700992 | 2026-07-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(lifecycle): loop 5 — service-aware update stop gate, purge install state on helper uninstall |
| 49ffccdaab | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(vertex): accept credential JSON with secure marker lifecycle (carry #6843) (#7139) |
| 4a0cbb55c0 | 2026-08-26 | CODE | REJECT:test-only | - | opencodex_08 | fix(tests): reap the recovery proxy instead of trusting `stop` |
| 4a0d03884a | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(integrations): say what the round trip actually guarantees |
| 4a22eda849 | 2026-11-09 | CODE | REJECT:ui-only | - | opencodex_08 | docs(site): redesign landing, navigation, and theme (#8005) |
| 4a412f8c03 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(go/cli): correct oracle divergences found reviewing the wp2 slice |
| 4a4df12f24 | 2026-08-27 | CODE | REJECT:test-only | - | opencodex_08 | test(catalog): pin Muse image input against a text-only discovered row |
| 4a4f95f73c | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(responses): preserve unknown upstream usage fields through the bridged rebuild (#3364) |
| 4a59dbc2b7 | 2026-07-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(anthropic): extended-thinking signature round-trip (ocxr1 envelope) |
| 4a5b0c697a | 2026-10-13 | CODE | REF | bigint-file-identity-on-windows #76 | coordinator | test(history): perturb dev, not ino, for the stale-ledger build case (Windows file ids exceed 2^53) (#7087) |
| 4a759716a9 | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_08 | test: own Windows shim advisory process deadline [skip ci] |
| 4a76818e93 | 2026-07-21 | CODE | REJECT:ui-only | - | opencodex_08 | fix(gui): restore Providers workspace parity (#169) |
| 4a7d96e165 | 2026-10-05 | CODE | REJECT:ui-only | - | opencodex_08 | fix(gui): integration dialog starts on Close; client status failure offers Retry (#6623) |
| 4a84ca22c8 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | Make v1 the default sub-agent surface and ask before base or v2 (#4462) |
| 4a855c71db | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(go/cli): materialize schema defaults and report why a config was rejected |
| 4a976c387a | 2026-12-07 | MERGE | REJECT:already-covered-elsewhere 32bb8af6a0 | - | opencodex_08 | Merge o3/fix-9394-child-integration-guidance into jun/wave-d-o3-windows-link-service |
| 4ac6e714c5 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(desktop): list only quota windows that report data (#5920) |
| 4ad0d93229 | 2026-09-12 | CODE | REJECT:ui-only | - | opencodex_08 | feat(gui): read and redeem Grok reset coupons from the xAI account rows |
| 4adfd23e44 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix: repair three regressions from the #2463/#1478 landings (#2614) |
| 4aec53a218 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(go/storage): port the state-dependent snapshot capture |
| 4b01aab0cd | 2026-10-03 | DOCS | REJECT:docs-only | - | opencodex_08 | docs: record bounded Lane A recovery plan |
| 4b1e8b24cb | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(usage): cap token estimates at the model context window |
| 4b2fc8dea9 | 2026-10-28 | CODE | REJECT:test-only | - | opencodex_08 | test: assert the specific refusal gate in the fixture preload tests (#7861) |
| 4b379b9ecb | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(sponsors): OrcaRouter placement, overview introduction and links (#3914) |
| 4b38e9a072 | 2026-11-10 | CODE | REJECT:test-only | - | opencodex_08 | test(rust): derive toolchain homes from the rustup proxy and report them on failure (#8458) |
| 4b48ebaae8 | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(link): capture Children's native defaults once from the Home's switches |
| 4b6e8ccc7e | 2026-09-13 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): close devin image passthrough unit with merge record (#4518) |
| 4b74668332 | 2026-10-03 | CODE | REJECT:ui-only | - | opencodex_08 | fix(gui): remove blank tail from account-page scrolling (#6475) |
| 4b76c78509 | 2026-07-27 | CODE | REJECT:test-only | - | opencodex_08 | test(ci): pin the PR-target workflow by allowlist instead of deny-list |
| 4b80612e08 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): WP8 실행 영수증 — dev ebc62d1f, CI 6/6, PR 8건+이슈 3건 close, 리뷰 11건 |
| 4b821cf299 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(workflows): enforce root send ceilings at physical admission (#8149) |
| 4b950101a1 | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(google): carry Gemini thought signatures through the Responses round trip (#1781) |
| 4b98328dca | 2026-10-03 | MERGE | REJECT:already-covered-elsewhere 2b01f50f1f | - | opencodex_08 | Merge pull request #6494 from lidge-jun/codex/train-windows-final-fixes |
| 4baedc3071 | 2026-06-29 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(issue-43): plan + phase1 completion for bundled-plugin diagnostic |
| 4bb4474094 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | Harden aggregator provider catalog paths |
| 4bcd561500 | 2026-10-05 | MERGE | REJECT:already-covered-elsewhere dabaed4840 | - | opencodex_08 | Merge remote-tracking branch 'origin/dev' into codex/cli-parity-foundation |
| 4bdc0f6fb0 | 2026-08-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(codex): restore GPT-5.6 for entitled accounts by raising the gated client-version floor (#3035) |
| 4bdf45183a | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_08 | fix(storage): await Worker join in test beforeEach under isolate |
| 4be4326d7d | 2026-09-02 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): drop remote home-path citations the privacy scanner flags (#3197) |
| 4bef58bf82 | 2026-09-15 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): record the round5 outcome, the oracle lesson, and a local-suite incident (#4684) |
| 4bf0844a0c | 2026-08-01 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(plan): harden the continuation spill transaction through eight review rounds |
| 4bf2ec8de7 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(claude): keep the Chat tool catalog stable across ToolSearch loads (opt-in dispatcher) (#8502) |
| 4bf30709a3 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(cli): stop connect runtime discovery after a valid selection (#4383) |
| 4bfc451c4a | 2026-08-22 | DOCS | REJECT:docs-only | - | opencodex_08 | devlog: WP4 consolidated audit findings — 0 P0/P1, 2 new P2s, full suite 14264 pass |
| 4c0124acbd | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(cli): preserve absent OAuth plan fields (#4996) |
| 4c05c12221 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(go/images): strip the whitespace JavaScript strips, not just ASCII |
| 4c0f46e0f6 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): record #3887 landing [skip ci] |
| 4c303865b2 | 2026-09-07 | MERGE | REJECT:already-covered-elsewhere 2dd3f822a0 | - | opencodex_08 | Merge Windows diagnostic contract correction [skip ci] |
| 4c314c2c16 | 2026-06-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(ci): stabilize service lifecycle checks |
| 4c376d3b98 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_08 | docs: explain partial quota window coverage |
| 4c4392d8ac | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(integrations): plan four more toggles, and let three audits reshape it |
| 4c46e00b53 | 2026-08-05 | CODE | REJECT:test-only prior | - | opencodex_08 | fix(test): the CI shape test pins the Windows shard it now has |
| 4c48f64cba | 2026-09-13 | CODE | REJECT:test-only | - | opencodex_08 | test(responses): fix Muse 64-char tool-name alias fixtures (#4410) |
| 4c52e82341 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(go/cli): escape ids like encodeURIComponent and finish the help lines |
| 4c6582cf35 | 2026-08-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(xai): stop stripping web_search fields xAI accepts |
| 4c6871d84a | 2026-06-19 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(web-search): scaffold gpt-5.4-mini web-search sidecar plan (plan only) |
| 4c70fc10c5 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(update): redact wrapped profile paths line-aware, not by guessing continuations (round 6) |
| 4c7b3ceb8b | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(release): reject credential-bearing SSH remotes |
| 4c82763516 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): open the bug-PR resolution campaign with its disposition matrix |
| 4c8814e44a | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(providers): seed glm-5.3-flash across the GLM-5.2 catalogs |
| 4c8bc612f0 | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(plan): open the macOS RSS retention unit with measured evidence |
| 4c986e49ee | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | chore(typescript): bump to TypeScript 7.0.2 (native port) |
| 4c9c64b184 | 2026-08-06 | CODE | REJECT:test-only | - | opencodex_08 | test(providers): pin the renamed-preset destination-fallback boundary |
| 4cacdfbb6d | 2026-09-05 | CODE | REJECT:release-ci | - | opencodex_08 | ci(macos): shard the macOS suite 2-way and keep the unsharded control on dispatch (#3497) (#3501) |
| 4cb36310ba | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): record the 1933 implementation and the vacuous test it replaced |
| 4cbe4beb00 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(devin): handle denied Codex boilerplate and optional history rewrites (#8590) |
| 4cc6ec9918 | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix: show codex auth submission state |
| 4cdcb50d9d | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | perf(tooling): use Bun 1.4.4 native type checking (#7632) |
| 4ce1b8fe00 | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_08 | test: clean composed fixture on cache setup failure [skip ci] |
| 4cea48c24d | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(go): close server byte parity gaps |
| 4d044d6489 | 2026-09-11 | CODE | REJECT:test-only | - | opencodex_08 | test(claude,server,vision): pin both local destinations per module |
| 4d22be4c01 | 2026-08-06 | CODE | REJECT:test-only | - | opencodex_08 | test(fixtures): make Linux service ownership explicit |
| 4d2560f3ea | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(windows): reuse spare bind time for scheduler install checks (#9232) |
| 4d2fb613a7 | 2026-07-26 | CODE | REJECT:ui-only | - | opencodex_08 | fix(combos): distinguish incomplete vs incompatible omission reasons |
| 4d3d2716e0 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(google): stabilize thought-signature replay and evict rejected signatures on every mode (rebase of #2513)  |
| 4d41db3e62 | 2026-09-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(claude): persist committed gateway state before old-mode cleanup (#5519) |
| 4d46290248 | 2026-09-08 | CODE | REJECT:repo-specific | - | opencodex_08 | fix(codex): restore Windows shim caller token state (#3956) |
| 4d495e9653 | 2026-07-31 | MERGE | REJECT:already-covered-elsewhere e743660fca | - | opencodex_08 | Merge pull request #808 from estelledc/codex/deepseek-v4-flash-responses |
| 4d569329bf | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(opencode-go): publish DeepSeek V4.1 context |
| 4d7ee28b28 | 2026-08-01 | CODE | REJECT:repo-specific prior | - | opencodex_08 | fix(storage): lengthen Windows Worker OS-join settle under isolate |
| 4d89cef300 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): release-readiness record for the next train (2.26.0 recommendation) |
| 4d93716dd7 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(update): orchestrated ocx update plan/apply contract (update.orchestrated/1) (#8103) |
| 4da08ddfd9 | 2026-06-19 | CODE | REJECT:release-ci | - | opencodex_08 | ci(release): retry npm registry smoke |
| 4da9c16767 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat: single openai provider with codexAccountMode pool/direct option, v2 migration absorbing openai-multi (si |
| 4db9d98f08 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_08 | docs: record resumed V2 verification and isolate contract paragraph |
| 4dcc551d98 | 2026-12-04 | CODE | REJECT:ui-only | - | opencodex_08 | fix(gui): restrict unload suppression to pagehide and gate rank fetches on confirmed handle |
| 4dd8184308 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(go/management): expose the Codex subagent-defaults sync the dashboard toggles |
| 4dfc2d69bc | 2026-08-20 | CODE | REF | path-case-sensitive-map #68 | coordinator | fix(log-guard): accept the OS's own canonical spelling on Windows |
| 4e073bb27a | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(responses): warn once per session on eagerly expanded Codex MCP catalogs (#8133) |
| 4e0d673560 | 2026-07-23 | CODE | REJECT:repo-specific prior | - | opencodex_08 | fix(codex): classify monthly WHAM windows |
| 4e0ffb2cbe | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(openai-chat): refuse to emit an unnamed streamed tool call (#1531) |
| 4e14f0627c | 2026-06-30 | DOCS | REJECT:docs-only | - | opencodex_08 | docs: harden README + docs to current code (v2.6.11) |
| 4e2246c327 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(service): carry stable launchd launcher ownership (#3554) (#3616) |
| 4e4d8d4206 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(link): update, sync and restart Codex on linked Children from the Home (#8513) |
| 4e77139761 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(grok): return HTTP 429 for Devin pre-output rate limits (#5890) |
| 4e83a8e364 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(providers): opt-in skip of invalid model discovery rows (#8503) |
| 4ec1cc9585 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(service): launch the systemd unit through the stable ocx executable (#2909) |
| 4ed3202808 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(go): expand Cursor schema and adapter parity |
| 4ed45e9516 | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(cli): carry usage comparison, log history, restart and Codex controls (#7211, #7212, #6381, #7172, #6152) |
| 4ed97f191d | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(service): checked Windows stop primitives and operations, unwired (#7771 slice 1) (#8564) |
| 4ef04ff37b | 2026-10-03 | CODE | REJECT:repo-specific | - | opencodex_08 | fix(codex): stabilize fnm shims and report connect readiness (carry #6415) |
| 4ef32b0892 | 2026-07-31 | MERGE | REJECT:already-covered-elsewhere cd9ad73967 | - | opencodex_08 | Merge branch 'dev' into fix/764-winsw-env-and-liveness-probe |
| 4f0a2e4ff7 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(codex): treat a revoked main session as needing sign-in and keep its last plan |
| 4f0a502d22 | 2026-07-18 | CODE | REJECT:ui-only | - | opencodex_08 | fix(gui): ClaudeCode page helper extraction and button types (pr140 rebuild WP150) |
| 4f0ce85e3e | 2026-07-20 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): v2.7.27 release record |
| 4f345c7ced | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix: address Droid defaults and dashboard late-review findings |
| 4f3530f19e | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_08 | docs: record Codex App catalog integration |
| 4f41a8e936 | 2026-08-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(usage): answer today's cost from the CLI in one command (#2396) |
| 4f49a9508a | 2026-07-23 | CODE | REJECT:repo-specific | - | opencodex_08 | fix(codex): harden runtime resolver edge cases and keep sync stdout clean |
| 4f662ef09c | 2026-07-24 | MERGE | REJECT:already-covered-elsewhere 916351f591 | - | opencodex_08 | Merge pull request #356 from lidge-jun/codex/260724-shim-autorestore |
| 4f6cd1ad3f | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_08 | docs: preserve cache lane handoff and final evidence export |
| 4f757e94b6 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(reasoning): opt in to Chat raw reasoning on the summary channel (#8773) |
| 4f76160923 | 2026-06-27 | CODE | REJECT:repo-specific prior | - | opencodex_08 | fix(windows): log service wrapper startup |
| 4f788f916e | 2026-09-14 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): record the 2.55.0 release evidence and the pending registry read (#4546) (#4620) |
| 4f8656cc0d | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(web-search): replay executed bridge searches to the destination (#4919) |
| 4fbfb27d1d | 2026-08-21 | CODE | REJECT:test-only | - | opencodex_08 | test(clients): assert the Pi override with join, not a POSIX separator |
| 4fce2c7d50 | 2026-09-18 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): open the 2.58.0 release train (#4909) |
| 4feb9ace47 | 2026-07-25 | CODE | REJECT:no-windows-mechanism prior | - | opencodex_08 | fix(update): reclaim configured port after stop instead of hopping |
| 4ff8456e4a | 2026-08-19 | CODE | REJECT:test-only prior | - | opencodex_08 | test(windows): give the async catalog enumeration a real oracle |
| 5001aa5cb9 | 2026-11-06 | CODE | REJECT:test-only | - | opencodex_08 | fix(tests): isolate Windows uninstall privilege scenarios (#8218) |
| 5036fa7feb | 2026-06-26 | CODE | REJECT:release-ci | - | opencodex_08 | chore(bin): track dist command symlinks |
| 50386c1487 | 2026-08-20 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): record the fence fixes and the ownership model that was wrong three times |
| 504417f0ef | 2026-10-28 | CODE | REJECT:repo-specific | - | opencodex_08 | fix: land ten small jsonc, search, retry, plain-data and stream fixes (#7821) |
| 5070175af3 | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(moonshot): intersect nested schema bounds |
| 507604a288 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix: address issue #766 |
| 507ec7ea3f | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(go/management): give codexAccountMode its own path and its side effects |
| 508a535634 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(link): hedge leftover-pin refusal and count in-flight readiness reads (#8261) |
| 50961560c8 | 2026-11-09 | CODE | REJECT:test-only | - | opencodex_08 | test(usage): state the filter index availability contract Windows can reach (#8440) |
| 5097e66faa | 2026-09-06 | CODE | REJECT:test-only | - | opencodex_08 | test(quota): join observation work before resetting fixtures |
| 509802d0cc | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(go): align CLI and config parity |
| 50a057e20c | 2026-08-17 | CODE | REJECT:test-only | - | opencodex_08 | test(codex): say what the writer ordering assertion does not prove |
| 50aa116a9a | 2026-07-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(server): sanitize plaintext encrypted_content before parse so routed sub-agents receive spawn payloads |
| 50c5ca6ccc | 2026-10-03 | CODE | REJECT:test-only | - | opencodex_08 | test(update): make bind fallback fixture independent of socket reuse |
| 50c6ccdbe5 | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): record the 2108 phase-1 implementation and the header the audit killed |
| 50cbf51627 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(privacy): stop the scanner flagging its own publication proof |
| 50d72a1d09 | 2026-09-18 | CODE | REJECT:test-only | - | opencodex_08 | test(server): hold the prototype-named override case in a sibling file (#5011) |
| 50e0d3e67f | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(codex): close profile bounded-read races |
| 51057b6118 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(codex): observe probe group disappearance after EPERM |
| 512d1c7597 | 2026-08-20 | CODE | REJECT:test-only | - | opencodex_08 | test(composed): scale the WP13 start watchdogs to the CI floor |
| 513bb5656d | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(oauth): rank Antigravity failover by Gemini vs Claude quota family (#4676) |
| 514350e6f7 | 2026-09-08 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): close the C track config/init stack unit (#3948) |
| 516850518a | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | fix(catalog): apply combo retention on cache and flight boundaries |
| 51775ceb6c | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(combos): opt-in capabilityPolicy "union" advertises member capabilities and filters per request (#8651) |
| 51857c9f03 | 2026-08-17 | CODE | REF | file-symlink-needs-privilege #76 | coordinator | fix(windows): three more cases that described the machine, not the code |
| 519a6a6933 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | docs: three-tier OpenAI SoT sync across docs-site locales, structure invariants, chase inventory (openai-harde |
| 519db59b31 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(responses): preserve native mid-turn steering over WebSocket (#4782) |
| 51c6d7d493 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(go): prove production protocol parity |
| 51c78e74e4 | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_08 | feat(link): fan out Home catalog changes to Children automatically; ocx link policy (#8557) |
| 51d577c3fc | 2026-09-15 | DOCS | REJECT:docs-only | - | opencodex_08 | docs(devlog): record the 2.56.0 release evidence (#4700) |
| 51d9c56210 | 2026-07-31 | CODE | REF | env-path-vs-PATH-casing #76 | coordinator | fix(test): set Path on Windows so release shims win |
| 520865e31a | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(startup): skip unused native Codex ownership probes (#7184) |
| 522a6cd479 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(desktop): GUI pairing local step-up authorization for Desktop mutations (#8427) |
| 5242b387b7 | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_09 | devlog: WP5 merge record — #279 landed locally (eebd4977 + 2 audited fixups), 3651 tests green |
| 524b481c05 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(update): preflight npm cache before shutdown |
| 524c829300 | 2026-08-10 | CODE | REJECT:test-only | - | opencodex_09 | test(lab): cover CL-06 routing boundaries |
| 5252744857 | 2026-08-20 | MERGE | REF | path-case-sensitive-map #68 | coordinator | Merge pull request #2143 from lidge-jun/fix/log-guard-windows-canonical-path |
| 525316422e | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(qoder): provider-only catalog, replay-envelope refusal and isolated status (#7545) |
| 52598de073 | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(antigravity): align User-Agent token order and auth_method with 2.5.5 decompilation |
| 525fc58f6d | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(combos): surface catalog omissions in sync and GUI (#484) |
| 526aa03a76 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(issues): tighten area-label heuristics against template noise |
| 526aef857a | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): record the WP5 outcome for #1849 and #1049 |
| 5279155649 | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(codex): label the round-6 findings as history, and strike the 'N bounds it' argument |
| 5279c91bf0 | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(gui): configure Google Vertex ADC (#8311) |
| 527d97f4cf | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(lab): bound invalidation target lookup |
| 527e4db768 | 2026-09-10 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): lock the round-2 two-lane delivery roadmap |
| 5285074886 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(deepseek): canonical item-id repair for UUID message/reasoning ids (#938) |
| 528b455037 | 2026-08-03 | MERGE | REJECT:already-covered-elsewhere | - | opencodex_09 | merge(dev): resolve upstream/dev conflicts for #865 |
| 5291840e42 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(codex): prepare Spark retirement across catalog quota and UI |
| 5295e65924 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): close out the apply_patch envelope unit (#3505) |
| 529639a579 | 2026-09-03 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(cursor): identify the Private Inference build, gateway precedence, bundle table, effort rows (#3278) |
| 529d6fcb77 | 2026-09-05 | CODE | REJECT:refactor | - | opencodex_09 | refactor(claude): split records, model options, and content options out of the inbound translator (split S08 L |
| 529d79633b | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(link): reconcile per-device route intent from Home (#8274) |
| 52c326b479 | 2026-10-19 | CODE | REJECT:test-only | - | opencodex_09 | test(launcher): assert the scoped env and versioned bundled runtime in source oracles (#7365) |
| 52d8d5ca84 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(aside): synchronize profiles with independent CLI controls |
| 52dd19fb78 | 2026-11-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(codex): place round-robin conversations on accounts with quota headroom (#8092) |
| 52ebe52800 | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(claude): stop re-attaching the token footer as a user turn (#6714) |
| 52ec0a5e76 | 2026-09-16 | CODE | NEW | schtasks-xml-output-encoding #66 | coordinator | fix(service): decode schtasks output with the Windows text decoder (#4691) [skip ci] |
| 52f2b490e0 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(cli): never hop off a busy port into a duplicate proxy (#5015) |
| 52f85f6652 | 2026-08-20 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): record the final audit and the 0644 credential exposure it caught |
| 53021fb04b | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_09 | docs: plan thinking presentation and transport carries |
| 5317d4f2ff | 2026-07-23 | CODE | REJECT:test-only | - | opencodex_09 | fix(test): isolate suite from user state |
| 53257cad99 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(anthropic): withhold hosted advisor under captured spend ceilings (#8815) |
| 532913525c | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): wp1 P stale-check — verify combos.test.ts structure + tsconfig include:[src] (tests not typechec |
| 533d578286 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(responses): separate raw reasoning from provider summaries |
| 5343d9af79 | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): record wp5 - the fix that traded a hang for a wrong answer |
| 5346fa1024 | 2026-06-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(cursor): add composer-2.5-fast and align static catalog limits to jawcode SOT |
| 535ac31346 | 2026-07-27 | CODE | REJECT:test-only | - | opencodex_09 | test(ci): build the harness scope from the pinned action, not by hand |
| 535bed7c3e | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(kiro): seed GPT-5.6 Sol/Terra/Luna from official Kiro catalog (#141) |
| 535e3c256b | 2026-08-17 | CODE | REJECT:repo-specific | - | opencodex_09 | fix(windows): stop serving an unreadable process list for a full 5s |
| 53649bab49 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(plan): lock attributable lane B catalog stack roadmap |
| 5364ce01d2 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(meta-muse): accept a pasted Muse Code key on Windows and Linux (#3437) |
| 53654291cd | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(responses): consolidate native control bounds, authorization and Lite catalogs (#5508) |
| 53725b0dec | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(codex,usage): bind account-scoped evidence to credential generation and add privacy-bounded cache diagnost |
| 53860b456f | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | chore(go/server): regenerate the embedded GUI bundle from current gui/src |
| 5387377712 | 2026-09-11 | CODE | REJECT:test-only | - | opencodex_09 | test(service,cli): pin token provisioning, the hub block, and invite refusals |
| 5395e7d98a | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(catalog): advertise the measured 1.05M window for native GPT-5.6 |
| 539cb89e96 | 2026-11-17 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): record R5 classifications and the #8865 deferral design |
| 53a98e9f45 | 2026-10-28 | CODE | REJECT:repo-specific | - | opencodex_09 | fix(codex): address Windows updater release and observation reviews (#7875) |
| 53b8369848 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(spend): preserve v1 pool history with bounded physical-send accounting (#6763) |
| 53cf97e17e | 2026-07-23 | CODE | REJECT:refactor | - | opencodex_09 | refactor(gui): extract hooks + components from Providers.tsx (1426→844) |
| 53d9ac235a | 2026-09-13 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): roadmap for the contributor carry train |
| 53e5152848 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(codex): the classifier read one catalog filename and demanded a slash |
| 53f0f81aeb | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_09 | test(codex): I wrote the rule and then broke it in the same commit |
| 53f1495719 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): decide the Cursor order by simulating it |
| 53f46dd30b | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(models): add context window controls (#1073) |
| 53fa324025 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(codex): re-pin the upstream model snapshot to openai/codex 6cfe29984 (#5579) |
| 53ffc9eb9a | 2026-08-18 | CODE | REJECT:repo-specific | - | opencodex_09 | fix(windows): preserve short unknown catalog retries |
| 540100d2c1 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(sync): report skipped connected children as partial (#8248) |
| 540af24384 | 2026-09-30 | CODE | COVERED | node-path-host-delimiter | opencodex_09 | fix(keyring): target-platform path rules for packaged addon candidates (#6261) |
| 5424ad465f | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_09 | test(layout): move cli, oauth, routing, claude-integration into tests/<domain>/ (#3497) (#3511) |
| 5444d343e2 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(responses): display hosted image results in local Codex clients (carry #6233) (#6394) |
| 5445ce3e62 | 2026-08-20 | DUP | DUP | 293494cfa0 | patch-id | fix(quota): identify OpenCode Go by where it routes, not what it is named |
| 549c4bcb92 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(catalog): port Together top-level /models arrays to Go (#639) |
| 549c81daa7 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_09 | test: model native profile crash recovery |
| 54a13e1503 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_09 | test(ci): budget Anthropic messages e2e for windows-latest |
| 54a9c9b7ba | 2026-08-03 | CODE | REJECT:test-only | - | opencodex_09 | ci: run the packaging and GUI jobs only when their inputs move |
| 54aa3ed40a | 2026-08-01 | MERGE | REJECT:already-covered-elsewhere | - | opencodex_09 | merge(dev): restore mergeability so Cross-platform CI can run |
| 54afa1071f | 2026-07-28 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(plan): roadmap the Go-port parity unit against current dev |
| 54d84305b0 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(go/storage): port satellite row binding, defect included |
| 54e0bbf88c | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_09 | devlog: add 260723 overnight PR review unit (docs-only Phase 0) |
| 54fcc688d7 | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_09 | test(anthropic): keep probe fixtures inside live reset windows [skip ci] |
| 54ffbe71ff | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix: move star prompt to start flow |
| 5511a424ce | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(responses): coalesce buffered deltas so a stalled consumer cannot false-abort a healthy turn (#2774) |
| 5511f62a64 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | docs(telemetry): telemetry and privacy guide plus configuration reference (#8305) |
| 5515dac654 | 2026-07-23 | CODE | REJECT:repo-specific | - | opencodex_09 | fix: address tray and startup review feedback |
| 5529011798 | 2026-11-07 | CODE | REJECT:repo-specific | - | opencodex_09 | fix(desktop): recheck ACL settlement at native decision commit |
| 552e460280 | 2026-09-27 | DOCS | REJECT:docs-only | - | opencodex_09 | pr-assets: 260927-windows-tray-parity/tray-use.png |
| 5530b8c632 | 2026-07-31 | CODE | REJECT:repo-specific | - | opencodex_09 | fix(service): only pay the restart-window wait where a supervisor can respawn |
| 5535cbeb1e | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(oauth): offer the Muse device grant from the login itself |
| 553a6216f3 | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(ci): rebalance Ubuntu tests across five shards (#8233) |
| 55400efd54 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(anthropic): add claude-fable-5-1 with official Fable 5.1 pricing (#3203) |
| 554525c0f0 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(providers): address Codex findings on limits resolution and probes |
| 554b3919e6 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(codex): H gets its own database, keyed by the history it guards |
| 55557dc64e | 2026-10-10 | CODE | REJECT:test-only | - | opencodex_09 | ci: add portable catalog async contracts and a Windows liveness diagnostic (#6806) |
| 5557772b7d | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(openai): exclude user-owned alias overlays from canonical seed validation (rebase of #3121) (#3189) |
| 555ef68ac6 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(oauth): pause and resume generic OAuth accounts (#6106) |
| 555f0cacdf | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | Make the logs page, the ledger and the exporter agree (#5300) |
| 559ac289d1 | 2026-07-27 | CODE | REJECT:product-feature | - | opencodex_09 | feat(npm): enforce packaged Go-first launch |
| 55c236bbe2 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(vision): resolve describer eligibility against the effective provider |
| 55cf8d223e | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_09 | docs: compact README with human/agent quick-start paths and star-prompt consent note |
| 55df018e6f | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_09 | test(v2): read the feature transition, not the Windows launcher argv (Windows stack 1/3) (#3548) |
| 55e780a48c | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(storage): add opt-in auto-cleanup policy (phase 3) |
| 55ebbcc3d7 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(go/storage): port restore finalization behind a pending-work guard |
| 5605c6e20c | 2026-07-18 | CODE | REJECT:test-only | - | opencodex_09 | test: update Windows restart source contract for pinned --port startArgs |
| 560db33fb8 | 2026-09-24 | CODE | COVERED | unlink-while-open-ebusy | coordinator | fix(codex): keep the WSL home state list out of the module's dead zone (#5721) |
| 561347cca9 | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(responses): handle Codex 0.164 request controls (#7473) |
| 561a7c29f6 | 2026-08-26 | CODE | REJECT:test-only | - | opencodex_09 | test(catalog): pin the 5.6 context width against a stale on-disk row (#2599) |
| 5639c6ce27 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(lab): close remaining Protocol V1 gaps |
| 566d216004 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(go): wire hosted image detection into the parser and honour an empty model |
| 56845b9654 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(integration): require a supplied required array for strict and keep the shim exit note within the runtime  |
| 568a3e89cb | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_09 | docs: record code-mode delivery and qualify Desktop model switching [skip ci] |
| 568a4967b2 | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(grok): deterministic fence on ensure/restart + heartbeat safety regression |
| 5695d5bb61 | 2026-07-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(providers): add anthropic-apikey built-in for direct Anthropic API-key billing |
| 569bacd67e | 2026-11-08 | CODE | REJECT:release-ci | - | opencodex_09 | Release preview and stable from verified dev commits (#8328) |
| 569eb3e345 | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(openai-chat): classify malformed tool calls as upstream failures |
| 56be8f6714 | 2026-08-27 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): plan the Kiro Responses text-control guard fix |
| 56c0852655 | 2026-08-14 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): bug resolution campaign roadmap unit |
| 56c3362ada | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(go/storage): port the satellite commit block |
| 56d9ab4dbc | 2026-11-08 | DOCS | REJECT:docs-only | - | opencodex_09 | docs: plan automatic update parity (#8275) |
| 56ea4847c7 | 2026-07-24 | CODE | REJECT:product-feature | - | opencodex_09 | feat(go): WP12 CLI + service + platform utilities |
| 56ea6d76e3 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(exports): preserve OpenCode and Kilo model controls (carry #6405) |
| 56f17f45c4 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(routing): execute capability-aware policy profiles (RI-05) |
| 56f356d65f | 2026-09-07 | CODE | REJECT:release-ci | - | opencodex_09 | fix(release): bind registry checks to package metadata [skip ci] |
| 56fb7e8ac0 | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | [agent] docs: finish Phase 4 — translated READMEs + docs-site (320) |
| 57036a1a48 | 2026-09-22 | DUP | DUP | 2b8b007775 | patch-id | fix(release): carry checksum and signature repair to preview (#5545) |
| 571e70a7a8 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix: bound canonical patch prefix scanning (#8012) |
| 572467f21d | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | perf(history): move integrity scans off the serving thread (#7972) |
| 572e65cd72 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(codex): use confirmed roster capabilities for built-in native models (#8898) |
| 5734a1caff | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(doctor): diagnose the broken Codex env_key launch path (#2844) |
| 5740576a9b | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(codex): the write lock finally has a production caller |
| 5740cf010b | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(mistral): scope queue_full to the waiting identity; address #7474 review (#7493) |
| 5744e7a19f | 2026-09-27 | CODE | REJECT:repo-specific | - | opencodex_09 | fix: carry Child link, restart, desktop, routing and combo fixes (batch 9E) (#5998) |
| 574f1d5eb9 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(lab): align CL-01 harness with merged CL-00 #1286 contracts |
| 575936257f | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(server): sideband URL policy hardening with a bounded override knob |
| 5759d9ea2f | 2026-09-07 | MERGE | REJECT:already-covered-elsewhere | - | opencodex_09 | Merge pull request #3808: integrate Claude compatibility and Windows fixture repairs [skip ci] |
| 5760ce9b19 | 2026-07-26 | CODE | REJECT:product-feature | - | opencodex_09 | feat(go): harden codex shim injection and warnings |
| 5769237045 | 2026-09-23 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): plan P5 CI and release scope gaps (#5652) |
| 577bce695b | 2026-08-29 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): close bug-PR zero-remaining campaign (#2855) |
| 5786e89d98 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(providers): recover a config migrated across Alibaba regions |
| 57ae094deb | 2026-08-13 | DOCS | REJECT:docs-only | - | opencodex_09 | Update typecheck and test guidelines in AGENTS.md |
| 57b1df792e | 2026-09-19 | DOCS | REJECT:docs-only | - | opencodex_09 | docs: record contract gap analysis and delivery evidence (#5175) |
| 57b5eefa1a | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(grok): make orphan cleanup TOML-safe |
| 57cb4bb357 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(codex): probe the app-bundled CLI when no Codex CLI resolves (#8395) |
| 57d9e2a051 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(codex): discover the Codex app's bundled CLI on macOS (#6973) |
| 57e07ba74a | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): record the Wave 3/4 second pass, audit corrections and deferrals |
| 57f0ec5c3e | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(config): trust the registry adapter only when the transport still matches |
| 57fc9cc57e | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(devin): bound held signature-type payloads (#6315) |
| 583d6a91b7 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(providers): rebase key failover on persisted state (carry of #3529) (#3546) |
| 583f5a2717 | 2026-08-27 | CODE | NEW | prepended-text-displaces-utf8-bom #70 | coordinator | fix(codex): keep a BOM at byte 0, and roll back a refused write |
| 584b525c5e | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(claude): list opencodex models in the Claude Code CLI first-party /model picker (#6418) |
| 584b92a53c | 2026-10-04 | CODE | REJECT:test-only | - | opencodex_09 | test(layout): compact test-layout fixture to restore ratchet headroom (#6583) |
| 584ba3f346 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(codex): estimate effective capacity from observed quota intervals |
| 584d3810dc | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_09 | ci: raise Windows Cross-platform job timeout to 45m |
| 58540fcb0d | 2026-07-26 | CODE | COVERED | tcp-tcb-survives-listener | opencodex_09 | feat(go): reclaim Windows listener TCP state safely |
| 585e1dc823 | 2026-07-26 | CODE | REJECT:repo-specific | - | opencodex_09 | feat(go): activate service lifecycle owners |
| 5865f01d80 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(codex): bind prompt journal recovery paths (#1538) |
| 58726ae418 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(transport): carry opt-in Antigravity TLS profile onto provider egress (carry #3741) (#6359) |
| 5875a0b553 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(claude): defend proxy routing from leftover settings.json env hijack |
| 58824e823b | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(go/images): drive the image bridge, and stop it from spending without an answer |
| 58a26f0c13 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(router): preserve policy authorization across fallback redirects (carry #6380) (#6396) |
| 58ad4971df | 2026-10-03 | CODE | REJECT:test-only | - | opencodex_09 | test(gui): verify standalone pairing over real CLI and HTTP |
| 58b840005b | 2026-09-17 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): plan the L6 contract and quality fix lane (#4879) |
| 58bb9a6d31 | 2026-08-03 | CODE | REJECT:repo-specific | - | opencodex_09 | fix(doctor): require the binary half for Bun provenance; never settle permanent scheduler XML |
| 58be3c5bb4 | 2026-09-01 | CODE | REJECT:test-only | - | opencodex_09 | test: probe for a free pid instead of assuming 4242 is dead (#3137) |
| 58be7303c6 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(storage): settle the OS Worker join on darwin too, and cap isolate churn |
| 58c15b819a | 2026-09-14 | CODE | REJECT:release-ci | - | opencodex_09 | chore(release): promote the verified 2.55.0 product tree to main |
| 58c36c9e9f | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(proxy): resolve review-bot round on retryOn429 (fail-closed auth, deadlines, recovery labels) |
| 58ce7fea12 | 2026-09-26 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): close the 2.67.0 release round (#5903) |
| 58e8718b73 | 2026-08-03 | DUP | DUP | 2101d50e57 | patch-id | chore: untrack the retired-Go file again (re-added by 2c2c11357's broad add) |
| 58ed1643f2 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(go): replan bounded release reconciliation |
| 58ed4c8d3f | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_09 | test(storage): cap macOS isolate worker churn to avoid Bun segfault |
| 58f31a1a4b | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(go/images): allowlist IPv6 for image URLs instead of blocklisting |
| 58f46e1428 | 2026-06-20 | CODE | REJECT:test-only | - | opencodex_09 | test: harden provider registry parity guard |
| 592c5cfc04 | 2026-09-30 | CODE | REJECT:test-only | - | opencodex_09 | test: budget reserve catalog lifecycle children for cold Windows runners (#6321) |
| 593978db01 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(codex): auto-activate quota reset windows (#3588) |
| 595482acad | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(cli): admit update restart past an inactive service record bound to a full record fingerprint (#6808) |
| 595cc01fbe | 2026-12-07 | MERGE | REJECT:already-covered-elsewhere | - | opencodex_09 | Merge o3/fix-9393-route-to-sync-proof into jun/wave-d-o3-windows-link-service |
| 595de1e493 | 2026-11-16 | CODE | COVERED | path-case-sensitive-map | coordinator | test: repair the dev lane=all Windows failures (O7 paths, Messages overflow quarantine) (#8791) |
| 595f11df05 | 2026-07-22 | CODE | REJECT:test-only | - | opencodex_09 | chore(governance): add CodeRabbit config, AGENTS.md, and branch policy docs |
| 596525686b | 2026-10-04 | DOCS | REJECT:docs-only | - | opencodex_09 | docs: record 2.77.0 candidate acceptance and publication (#6561) |
| 59964ad775 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(codex): emit modern env_key admission line on non-loopback inject (#2076) |
| 59a2f0d01f | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(quota): align Antigravity probes with fixed outbound destinations |
| 59aac5a6fc | 2026-09-13 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): close wave 1 with the lane S security review |
| 59ae05f118 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(cli): expose existing management workflows in help and skill |
| 59bc0b7b2d | 2026-07-24 | CODE | COVERED | versioned-task-action-standard-token | coordinator | fix(service): retry Windows background install with UAC elevation |
| 59c222d5db | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(codex): fence main quota publication after credential rotation (#6183) |
| 59c45c1504 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(structure,devlog): record the local-destination review round |
| 59d2dc48f8 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | docs(remote-hub): make the setup runnable on a fresh config and close the macOS data plane |
| 59d6367d41 | 2026-08-21 | CODE | NEW | git-ssh-command-windows-key-path #74 | coordinator | fix(release): quote the deploy-key path in GIT_SSH_COMMAND |
| 59d9bc95f1 | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix: stop deleting reused branches, and finish the glm-5.3-flash correction |
| 5a29b47a5a | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(gui): isolate debug PUT-order test from client-resource cache |
| 5a4d968e6c | 2026-08-17 | CODE | REJECT:test-only | - | opencodex_09 | fix(windows): keep git, platform and path assumptions honest under test isolation |
| 5a5d566cb9 | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_09 | test(go): refresh TypeScript parity oracle |
| 5a5edf9d5b | 2026-09-27 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): plan merge train round 3 batch 1 |
| 5a655121c8 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(go/storage): decide archived cleanups before anything is moved |
| 5a7c48c580 | 2026-09-22 | DUP | DUP | 16104310f4 | patch-id | fix(release): prepare stable platform bundles |
| 5a86e37df5 | 2026-07-05 | CODE | REJECT:repo-specific | - | opencodex_09 | fix(service): harden cursor exec and service setup |
| 5a88530764 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(routing): evaluate effective provider capabilities |
| 5a8bffe44a | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_09 | docs(devlog): record the review round of the launchd repair lane |
| 5a9476e522 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_09 | docs: archive verified A runtime and routing delivery |
| 5a98bf1205 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(oauth): add the Meta Muse Code device-authorization grant |
| 5aa1971123 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(codex): warn when codex-shim install cannot prove routing (#1169) (#1289) |
| 5ab63b3a0d | 2026-11-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(codex): retire a carried monthly window when Plus reports its 5-hour window (#9097) |
| 5ab8aa9a2d | 2026-09-05 | MERGE | REJECT:already-covered-elsewhere | - | opencodex_09 | Merge pull request #3610 from lidge-jun/codex/win-7-postmerge-stability |
| 5b11dada34 | 2026-07-24 | CODE | REJECT:repo-specific | - | opencodex_09 | fix: auto-restore replaced Codex shims |
| 5b3df2ed5a | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix: admit reasoning envelope allocations before materialization [skip ci] |
| 5b4221214a | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(cursor): add Router optimization levels |
| 5b4662043b | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | fix(help): correct the export client count and hold it in lockstep |
| 5b573ac9d6 | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(grok): migrate managed block to model_providers inheritance (#2890) |
| 5b65e8e92c | 2026-10-07 | CODE | REF | max-path-260 #76 | coordinator | test(cli): shorten recover-history temp prefixes to stay under Windows MAX_PATH (#6694) |
| 5b71dafac6 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | perf(codex): validate audit UTF-8 without round-trip Buffer copies (#7672) |
| 5b7f777522 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(provider): add StepFun provider support (#5313) |
| 5b864ad4c8 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_09 | feat(codex): give Luna Reserve its own setting, seeded once from authless (#8788) |
| 5b8e9e284a | 2026-07-02 | CODE | COVERED-NOT-CITED | unlink-while-open-ebusy (REF dropped on verification: Retries in-place writes blocked by locks; no unlink or d | coordinator | fix(platform): loop 7 — OAuth ::1 conflict fallback, bind-race retry, Windows service write order |
| 5bbdf2f6ca | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(codex): scope Reserve compatibility to trusted request ingress |
| 5bbff34c88 | 2026-07-27 | CODE | REJECT:release-ci | - | opencodex_10 | fix(release): reconcile draft native assets safely |
| 5bc6939d85 | 2026-09-02 | CODE | REJECT:product-feature | - | opencodex_10 | feat(proxy): startup Windows system-proxy discovery behind proxy "auto" (#1525) (#3209) |
| 5bc982f32b | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat: single-source provider registry |
| 5be4bb4530 | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(responses): Codex 5505daf388 passthrough parity (stream exclusions, advertised WS limit) (#9140) |
| 5bf66df262 | 2026-07-30 | CODE | REJECT:test-only | - | opencodex_10 | ci: give the Windows test job real timeout headroom (#717) |
| 5bf9cc0009 | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(devlog): plan the 260806 stacked bug campaign with contributor attribution |
| 5c008e0032 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(claude): avoid repeated disabled model scans at launch (#8946) |
| 5c0c131942 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(responses): notice an unreadable MESSAGE reply, not just NEW_TASK (#3116) |
| 5c176d72b1 | 2026-08-04 | CODE | COVERED | homedir-escapes-test-sandbox | opencodex_10 | feat(codex): the substrate's four owned modules |
| 5c350d0132 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | Fix injected foreground advisory probes on Windows (#9201) |
| 5c3fa9af54 | 2026-06-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix: strip trailing /v1 from baseUrl before appending /v1/responses |
| 5c462fec1a | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(remote): close startup cleanup races and preserve dashboard intent |
| 5c5b1b30c6 | 2026-09-23 | CODE | COVERED | env-path-vs-PATH-casing | opencodex_10 | test: fix the Windows-only failures from full-platform dev CI (#5634) |
| 5c5d7d97b5 | 2026-12-07 | MERGE | REJECT:refactor | - | opencodex_10 | Merge o3/fix-8947-link-recovery into jun/wave-d-o3-windows-link-service |
| 5c645e398a | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(cli): make existing management workflows discoverable (#6526) |
| 5c6be04ef6 | 2026-08-17 | CODE | COVERED | unlink-while-open-ebusy | opencodex_10 | fix(lab): finalize projection statements so a rebuild can replace its own file |
| 5c7c761d17 | 2026-12-06 | CODE | REJECT:docs-only | - | opencodex_10 | docs(liveness): update probeEndpointLiveness docblock for bind-proof rules |
| 5c8056cacf | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(go/config): stop quarantining configs over an account pointer the oracle never checks |
| 5c80a9dfbf | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(route-to): keep Child route-intent reads pure |
| 5ca4ffe274 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_10 | devlog: record what the implementation review changed |
| 5caa376414 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(go/storage): port the satellite backup read and the handle-free restore preflight |
| 5cb7d65915 | 2026-11-10 | CODE | REJECT:release-ci | - | opencodex_10 | ci: refresh the shared shard durations from Ubuntu and macOS logs (#8465) |
| 5ccc671816 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(update): bound GUI retries and remove sync backoff |
| 5ccf7c8001 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(cli): let an explicit different --port start a sibling (rebase of #3144) (#3188) |
| 5cdd97ea17 | 2026-09-25 | CODE | REJECT:test-only | - | opencodex_10 | test(windows): keep the badge tick budget off the offline health request (#5772) |
| 5cdef72371 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(client): a hub without client state is disconnected, not mismatched (first oracle dogfood boot) |
| 5ce9358aba | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(providers): add live Command Code quota probe |
| 5cedfcb90c | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(claude): avoid Desktop alias date collisions (#5862) |
| 5cfd0ac11f | 2026-11-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(codex): keep Codex pool session pins across proxy restarts (#8098) |
| 5d0c508966 | 2026-07-23 | CODE | REJECT:ui-only | - | opencodex_10 | fix(windows): keep tray recovery controls actionable |
| 5d1c6bd0b4 | 2026-09-13 | CODE | NEW | schtasks-unscoped-logon-trigger #66 | coordinator | fix(service): keep the scoped Windows logon trigger after the split |
| 5d3a2fc0b8 | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(claude): replay Anthropic server-tool exchanges on the translated lane (carry #7205) (#7251) |
| 5d3f5db84a | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(integrations): write the ZCode provider store the client actually reads (#5380) |
| 5d6287ea62 | 2026-08-16 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(devlog): roadmap opencodex's response to codex-rs multi-agent v2 + paginated history |
| 5d664b1a6b | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(codex): retire gpt-5.4 and gpt-5.4-mini from the Codex login surface |
| 5d6bd71dd2 | 2026-08-03 | CODE | REJECT:repo-specific | - | opencodex_10 | fix(config): guard before directory mutation in pid/port writers and hardenConfigDir |
| 5d7efbb749 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(gui): add Brazilian Portuguese dashboard locale (carry #6458) |
| 5d8c4fe5a1 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | refactor(cli): registry-driven command dispatch module (#1451) |
| 5d98281eea | 2026-09-17 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(devlog): correct the 2.57.0 Windows evidence and record the after-the-fact dispatch (#4840) |
| 5da68917c0 | 2026-10-04 | DOCS | REJECT:docs-only | - | opencodex_10 | docs: lock observation and explicit-key CLI workflow contracts |
| 5da7ad8ad7 | 2026-06-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(codex-auth): treat main account as a first-class rotation member |
| 5da9f17b84 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(hardening): repair phase six full-suite regressions |
| 5db7ccd918 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(go/server): resolve the storage home the management API reads |
| 5dbeef5b79 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(update): require evidence before skipping npm GUI restart |
| 5dc4a40f54 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(providers): add GPT-6 Sol and Luna ahead of every GPT-5.6 Sol provider except Cursor (#5584) |
| 5dd527c803 | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(lab): address second CodeRabbit round for CL-07 fabric producer |
| 5dd670fc31 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(update): reject stub Bun probes and re-kill reused reclaim PIDs |
| 5df664cda5 | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_10 | test(layout): tests/ domain map, mover and verifier tooling, repo-root helper (#3497) (#3500) |
| 5e1efbb8ec | 2026-07-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | catalog: decouple ultra from v2 toggle — always advertise ultra |
| 5e26c6f0c4 | 2026-07-31 | MERGE | REJECT:refactor | - | opencodex_10 | Merge branch 'dev' into fix/764-winsw-env-and-liveness-probe |
| 5e4ec14980 | 2026-08-20 | DUP | DUP | 095db442f4 | patch-id | fix(providers): identify opencode-free with the client User-Agent it claims |
| 5e4fda5b34 | 2026-12-07 | CODE | REJECT:repo-specific | - | opencodex_10 | fix(claude-cli): harden 2.1.337 reset parsing, quiet env, binary lookup, and replay |
| 5e514ee015 | 2026-06-27 | CODE | REJECT:repo-specific | - | opencodex_10 | fix(windows): avoid passthrough stream rewrap |
| 5e72d3578c | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(codex): the history mutation boundary, behind a permit checked at runtime |
| 5ea37069b9 | 2026-07-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(quota): accurate Cursor totals and restore missing Kimi usage |
| 5ea63751d8 | 2026-10-02 | CODE | REF | node-path-host-delimiter #76 | coordinator | fix(chatgpt): build the bundled app-server path with posix.join on every host (#6413) |
| 5eb58b7e2c | 2026-09-01 | DOCS | REJECT:docs-only | - | opencodex_10 | fix(design): close five trust-boundary defects in the remote hub contract |
| 5ee7f63262 | 2026-09-16 | CODE | REJECT:docs-only | - | opencodex_10 | docs(routing): cite what the prompt-caching guide actually says (#4546) |
| 5eedd2f820 | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_10 | test(codex): C7/C18 — one OS user takes one lock however HOME is spelled |
| 5ef84b61ec | 2026-09-01 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(devlog): plan brand marks for the 38 providers that render bare (#3092) |
| 5f0b39048b | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(responses): bound the durable spill directory with an aggregate byte cap (#3097) |
| 5f2c151a9c | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | perf(responses): reduce terminal repair and credential masking work (#8774) |
| 5f2fe0baeb | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(quota): pool-wide capacity estimate for the Anthropic account pool card (#8137) |
| 5f3481b2a7 | 2026-10-13 | CODE | REJECT:test-only | - | opencodex_10 | test(codex): drain quota fixture owners before home removal (#7001) |
| 5f4a210db3 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(update): tolerate healthz blips and skip non-elevated service reinstall |
| 5f4d837ae6 | 2026-07-23 | CODE | REJECT:repo-specific | - | opencodex_10 | feat(windows): add branded tray icons |
| 5f637de17b | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(go/storage): port the two read-direction cleanup primitives |
| 5f748cf41d | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(fastwire): address B1 review findings |
| 5f7f7db576 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(messaging): reject macOS ACL-exposed state (#7520) |
| 5f898f0754 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(go/oauth): accept the ISO 8601 Retry-After the oracle accepts |
| 5f8a1938d4 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(venice): upscale inline images below the 64px minimum edge (#8083) |
| 5f8bf52845 | 2026-10-21 | CODE | REJECT:test-only | - | opencodex_10 | test: cover Claude CLI JSON schema contract (#7387) |
| 5f9434ab23 | 2026-08-01 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(plan): scope the park-state finding to the probe and fix the gate ledger |
| 5faaff7d10 | 2026-09-07 | CODE | REJECT:repo-specific | - | opencodex_10 | fix(storage): publish cleanup manifests atomically [skip ci] |
| 5fc7d073e0 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(cursor): seed claude-fable-5-1 at 1M ahead of the Cursor lineup update (#3211) |
| 5fe6566095 | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_10 | [agent] docs: phase 120 implementation plans (120.2-120.5) |
| 5fe8afb34b | 2026-07-31 | MERGE | REJECT:refactor | - | opencodex_10 | merge(dev): sync #751 onto tip; keep DeepInfra + Hyperbolic |
| 5ff20dc00f | 2026-07-27 | CODE | REJECT:repo-specific | - | opencodex_10 | fix(grok): adopt our own pre-fence model entries so context windows are honoured |
| 5ffef49be2 | 2026-10-03 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(cli): record published help UX stack and verification |
| 600939db2c | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(link): journal ocx link add and revoke under an operation id, with --require-ephemeral (#8623) |
| 600e323ccd | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(kimi): K2.8 registry refresh — adjustable thinking, 1M context, kimi-for-coding default (#5403) |
| 600ef52f2b | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_10 | test(sidebar): give github/star route tests room for gh timeouts |
| 601c36adab | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(update): compare installed previews by base version on latest channel |
| 604086504b | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(cli): add live provider lifecycle and editor workflows |
| 604e87b15c | 2026-09-04 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(devlog): dashboard-minimal roadmap — inventory, three reviewer opinions, decisions, nine decade docs (#33 |
| 60752ec3cc | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(service): require stable numeric health sentinel endpoints (#7031) |
| 608b35b888 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(codex): derive shim ownership from the inode we wrote |
| 609105cf91 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_10 | docs: plan lane D manual release chain [skip ci] |
| 609ce905e9 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(minimax): move to GA MiniMax-M3.1-Flash and rename the retired preview id (#7746) |
| 60a973642e | 2026-10-09 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(devlog): close the N3 test-infra unit (#6840) |
| 60ac8efc0e | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(claude): answer uncoded context-window refusals as prompt too long (#8128) |
| 60b196ed26 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(lab): reject file URI privacy bypasses (#3432) |
| 60b417c326 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(plan): design the unified Integrations surface with guaranteed rollback |
| 60be0c50b5 | 2026-08-01 | CODE | COVERED | bun-windows-unref-drain-timer | coordinator | fix(oauth): keep short mutation wait timers ref'd on Windows |
| 60c5f57ce7 | 2026-09-23 | CODE | REJECT:test-only | - | opencodex_10 | test(providers): include GPT-6 Sol/Luna in the OpenAI API key roster parity oracle (#5589) |
| 60cec195ee | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(codex): emit max/ultra efforts unconditionally and expire stale clamp diagnostics |
| 60d80f7c0d | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(logs): identify decode estimate timing basis (#6582) |
| 60d9e5d535 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(claude): write the roster on a connected client, from the hub's list |
| 60e1004846 | 2026-07-30 | CODE | REJECT:test-only | - | opencodex_10 | test(storage): give the policy suite an explicit harness budget (#732) |
| 60fd850a3f | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(responses): share one transient send budget with the Codex passthrough (#4546) (#4605) |
| 60fd91c4c0 | 2026-08-01 | CODE | REJECT:release-ci | - | opencodex_10 | ci: touch config ACL helper comment to retrigger path-filtered CI |
| 6104de00f6 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(update): reliable update signal and a blue update dot on the tray (#5765) |
| 61147ec681 | 2026-11-11 | CODE | REJECT:test-only | - | opencodex_10 | test(link): keep the constrained-mode prefix out of the cmd.exe budget (#8517) |
| 611bd064d0 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(codex): answer the main hard lock as a usage limit, clamp retry to pool recovery (#7046) (#7076) |
| 613d40e1e3 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(go/codex): port the rollout thread-field parser |
| 61545e590f | 2026-08-03 | DUP | DUP | 3d69a14c0b | patch-id | docs(fab00): spike A/B/C evidence + results |
| 616650b5bc | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(openai): drop patternProperties keys Python re cannot compile |
| 618809da1d | 2026-08-27 | DOCS | REJECT:docs-only | - | opencodex_10 | devlog(260827): review dev against main, and plan the base variants |
| 6188458ae3 | 2026-09-08 | CODE | NEW | bun-windows-numeric-exclusive-open-enoent #69 | coordinator | fix(config): portable exclusive creation for config temps and clearer init publication recovery (#3941) |
| 61a1edace6 | 2026-08-19 | CODE | REJECT:repo-specific | - | opencodex_10 | fix(windows): degrade an invalidated in-flight catalog observation to unknown |
| 61a775ca2d | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_10 | docs: record lane B manual delivery roadmap [skip ci] |
| 61b0092021 | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_10 | test(go): finalize port parity verdict |
| 61b18541f3 | 2026-07-24 | MERGE | REJECT:refactor | - | opencodex_10 | Merge pull request #362 from lidge-jun/fix/windows-mgmt-test-timeouts |
| 61bc4428b7 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(combos): carry combo hop, attempt timing, Devin admission and Anthropic pool failover fixes (#8871) |
| 61c1527547 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(gui): address rail accessibility, escape handling, and docs review findings |
| 61c87c6bb3 | 2026-09-20 | CODE | REJECT:test-only | - | opencodex_10 | test(tray): prove hung-probe cleanup behaviorally (#5258) |
| 61dcec2369 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | [agent] feat: idle keep-alive heartbeat to prevent codex SSE idle-timeout (RC3) |
| 61ddc9bfe9 | 2026-06-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(redact): add redactUserPath to mask home-path usernames |
| 61dfb8be46 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(link): send SIGKILL to a one-route ssh that ignores SIGTERM, keep a stopped one-route child owned until it |
| 61ee64747b | 2026-09-18 | CODE | REJECT:test-only | - | opencodex_10 | test(cli): measure cold status setup before timed projections (#4948) |
| 622cdc0a41 | 2026-07-30 | CODE | REJECT:test-only | - | opencodex_10 | test: stop two suites from sharing one fixture home |
| 62327fbdc4 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix: preserve Daybreak Blue Codex capabilities |
| 6240176119 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(usage): bound dashboard summary caching |
| 6240549e3f | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(go/codex): manage Codex's native subagent defaults without touching what the user owns |
| 624c86dcba | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(devlog): record the elapsed short-carry unit |
| 624ce71b8b | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(link): bind every failed-enrollment step to the attempt's link id, and finish a bound detach killed while  |
| 624f339fc8 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(cursor): silent-redirect framing for native-tool denial payloads |
| 624f4a64e5 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(update): make the budget fix actually reach the caller, and redact wrapped paths (round 3) |
| 627274b8f5 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(routing): bound recovery with a half-open probe lease and honour Retry-After in full (#4546) (#4626) |
| 62775439c9 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(go): complete server parity track |
| 627eecf6ef | 2026-08-17 | CODE | REJECT:repo-specific | - | opencodex_10 | fix(windows): resolve icacls from trusted System32 path |
| 62873e3717 | 2026-10-10 | CODE | REJECT:test-only | - | opencodex_10 | test(cli): warm the update-badge CLI graph before timing it (#6856) |
| 62b905eeab | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(devlog): record the hub single-port companion unit (PR2) |
| 62bd558d9a | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(proxy): strip content-encoding/length on gpt passthrough (stream errors) |
| 62c4017470 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(service): keep install lock across elevation request timeouts |
| 62df78d8dd | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(cursor): keep checkpoint-suffix history intact through pruning and the envelope (#2940) |
| 62edb7b665 | 2026-06-20 | CODE | REJECT:repo-specific | - | opencodex_10 | Harden Windows service Codex home handling |
| 62fa24d70d | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(cli): reject arguments to uninstall and redact credential values in argument errors (#6608) |
| 62ffebbe90 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(responses): infer phases from terminal snapshot tool work (#8586) |
| 6312aef832 | 2026-08-11 | CODE | COVERED-NOT-CITED | startup-artifact-is-not-a-process (REF dropped on verification: Proves scheduler registration ownership for ro | coordinator | fix(windows): prove rollback task ownership or report residual state |
| 6329f30389 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(devin): preserve the catalog image-support flag as a tri-state (#4547) |
| 632cd20900 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_10 | docs: plan phase-correct reconstruction of reviewed status split |
| 635a3d1238 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | client: report local Codex readiness instead of bare connected state |
| 6361110b0f | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(codex): the ownership probe was asking the wrong question |
| 637d20138d | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix: report real npm version + restore logo visibility in light mode |
| 63820c415f | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(codex): add protected Windows CLI update job storage (#7626) (#7626) |
| 6388ec7cce | 2026-09-07 | MERGE | REJECT:refactor | - | opencodex_10 | Merge pull request #3818 from lidge-jun/codex/platform-lane4-oauth |
| 63924495e7 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(routing): add validated routing policy profiles (RI-04) |
| 63c0943685 | 2026-09-26 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(devlog): close the 2.66.0 release round (#5857) |
| 63c7da75bb | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(link): a revoke names its link (disconnect --expect-link), and no revoke removes a tombstone it did not wr |
| 63cac58218 | 2026-06-21 | CODE | REJECT:repo-specific | - | opencodex_10 | fix: repair Codex shim after ocx update on Windows |
| 63d87f6370 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(cli): refuse to compete with a Desktop-supervised runtime in service, update, start and stop (#6809) |
| 63e8512ab0 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(go/images): send an explicitly empty model instead of the paid default |
| 63ff32a399 | 2026-11-07 | CODE | REJECT:test-only | - | opencodex_10 | test(config): honor ownership test platform exclusions on Bun (#8239) |
| 641466db6e | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(test): isolate per-user test run locks (#2984) |
| 6415f4d626 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(devlog): record B landing and CI serialization policy [skip ci] |
| 6428a8ecad | 2026-09-15 | CODE | REJECT:test-only | - | opencodex_10 | test(codex): compare the injected catalog path as a decoded TOML value (#4568) |
| 6429e9c415 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(acl): give one harden sequence a 30s envelope, not 5s (#1156) |
| 642cb61df1 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(search): bind Devin OAuth to routed provider (#6038) |
| 64321f79aa | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(bridge): recognize truncation regardless of adapter stop-reason vocabulary |
| 643b668f23 | 2026-06-21 | DOCS | REJECT:docs-only | - | opencodex_10 | docs: v2.1.2 patch plan — 2nd round release gate remediation |
| 6467207147 | 2026-10-05 | MERGE | REJECT:refactor | - | opencodex_10 | Merge remote-tracking branch 'origin/dev' into codex/cli-parity-foundation |
| 6467235a85 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | perf(sse): scan SSE data payloads in place and share the empty byte view (#4979) |
| 646aa07f9e | 2026-07-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(claude): inject system-wide env vars via launchctl on ocx start/stop |
| 64722db8e3 | 2026-12-05 | CODE | REJECT:repo-specific | - | opencodex_10 | fix(update): find the install's own npm or Bun when PATH has none (#9360) |
| 647e52f307 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(cli): ocx account main reauth --device with registry, docs, and structure sync (#3898) |
| 648cbe91f1 | 2026-10-06 | CODE | REJECT:release-ci | - | opencodex_10 | ci: typecheck gui/ in prepush when the branch changes it (carry #6485, #6592) (#6637) |
| 648fbdb4ab | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(substrate): every test asked whether B may join, none asked what A does next |
| 649b5e757d | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(update): name the reason on stderr when an orchestrated apply does not succeed (#9361) |
| 649f36c6dd | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(providers): explicit single-model completion test (#7287) |
| 649fdf91a1 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_10 | test(ci): budget OAuth CAS and translator typecheck under windows load |
| 64b039830f | 2026-08-13 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(devlog): D record for standalone realtime voice relay |
| 64b994c0f6 | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(gui): correct the record and lock the test constants (#2915) |
| 64ba54edbe | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(openai-chat): treat a non-string repeat as padding once that field is known |
| 64bad3eb4f | 2026-09-20 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(devlog): record the 2.60.0 regression, promotion and publication run (#5251) |
| 64bfd29355 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(anthropic): report monthly usage from extra_usage when no plan window is present (#8889) |
| 64d2978388 | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_10 | docs(integrations): rewrite the four phases around per-client semantic restore |
| 64e74f26b4 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_10 | docs: plan deterministic Windows shutdown fixture repair |
| 64ed834c04 | 2026-10-16 | CODE | REJECT:test-only | - | opencodex_10 | test: fix Windows default-home isolation fixtures (#7242) |
| 64f961ecd7 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(update): rebake durable runtime through native launcher |
| 6503602c1a | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(cursor): guard external replay against [Tool Result] envelope echo priming |
| 65186c95d2 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(go/images): port image download and materialization |
| 6538001e2f | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(catalog): discover new native models from the live Codex roster and refresh by default (#6285) |
| 65452127c5 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(codex): admission compares the bytes it actually read |
| 6556b76503 | 2026-11-17 | CODE | REF | localized-cli-output-parsing #76 | coordinator | fix(windows): read zh-CN and ko-KR schtasks status words in the checked stop |
| 65584900e6 | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(codex): complete the provider-table transition on a paginated openai home (#5331) |
| 655aada2b5 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(go/server): correlate request logs by conversation, without persisting what the client sent |
| 655ecaa0b5 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_10 | test(catalog): raise restore spawnSync case budget under isolate |
| 6578cab2ab | 2026-09-10 | CODE | REJECT:docs-only | - | opencodex_10 | docs(provider): explain the opencode-free Zen lock-in instead of leaking MissingSessionID |
| 6581b561a7 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(kiro): keep usage evidence across restart and refuse ARN-less probes (#5967) |
| 658970ba6c | 2026-11-21 | CODE | REJECT:test-only | - | opencodex_10 | test(settings): align isolated route tests with their child deadline (#8984) |
| 659d59a7be | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(messages): keep fragmented native streams moving (#8883) |
| 65ad37d497 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(catalog): preserve context inference through provider edits (#7077) |
| 65b4dd2f61 | 2026-07-23 | CODE | REJECT:repo-specific | - | opencodex_10 | fix(tray): normalize equivalent home paths to consistent Run registry value |
| 65c88c92ad | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | fix(cli): diagnose and refuse a colliding service token file |
| 65e3fee1f8 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(google): enable Gemini inline image output (#355) |
| 65ec0dd22e | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(providers): register the Morph Ultra plan preset (#8663) |
| 65ef8b3e7c | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_10 | feat(responses): carry compaction capabilities and reasoning retention (#6759, #6930, #6603, #6758) (#7217) |
| 660e0a77af | 2026-09-08 | DOCS | REJECT:docs-only | - | opencodex_10 | docs: archive completed six-item bug stack delivery |
| 66210e6b0b | 2026-08-03 | CODE | REJECT:docs-only | - | opencodex_10 | docs(fab00): fix mojibake/encoding (normalize all output to pure ASCII); correct spike-a evidence refs |
| 6621ac9612 | 2026-07-31 | CODE | COVERED-NOT-CITED | process-exit-fastfail-0xc0000409 (REF dropped on verification: Bun worker isolate-reclaim panic differs from N | coordinator | fix(storage): await Worker exit before isolate reclaim on Windows |
| 66241a1130 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(desktop): keep admin tokens off proxy transports with scoped capabilities (#5759) |
| 6625a3bd84 | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(plan): open the PR merge round with a full 43-PR disposition |
| 662dfe170e | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(devin): apply Cognition blocklist rewrites to the system prompt (#6328) |
| 66367b7c5b | 2026-11-25 | CODE | REJECT:repo-specific | - | opencodex_11 | fix(service): explain a missing Windows scheduled task on start (#9043) |
| 6638459740 | 2026-07-12 | CODE | REJECT:docs-only | - | opencodex_11 | docs(claude-code): comprehensive 3-locale guide rewrite + types.ts comment fix |
| 663fdbb0a1 | 2026-09-05 | CODE | REJECT:repo-specific | - | opencodex_11 | fix(tests): arm the home guard before the run lock can throw (#3507) |
| 6647c21f35 | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(plan): record the CI stabilization unit and its attribution rule |
| 664d80c76f | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(gui): plain-dollar cost cells, effort-only cell, and overlap clip on the Logs table (#3367) |
| 665b656432 | 2026-07-23 | CODE | REJECT:test-only | - | opencodex_11 | refactor(tests): split provider-management validation tests into management-provider-validation.test.ts (60 ca |
| 665cc48093 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(link): restore owned integrations before native signal exit (#8036) |
| 665e2bc15b | 2026-10-02 | CODE | REJECT:test-only | - | opencodex_11 | test(config): canonicalize the owner-registry ACL test root (macOS) (#6411) |
| 666c887c44 | 2026-07-26 | CODE | REJECT:refactor | - | opencodex_11 | refactor(go): remove duplicate router after consolidating into registry |
| 6678cfa404 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(update): stop the preflight from blocking legitimate updates (#557 replacement, round 2) |
| 66813eb6d3 | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(fastwire): record per-attempt tier outcomes and price from them |
| 66a5c9fd9e | 2026-10-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(service): credit Linux desktop Start at Login as restart protection in doctor (#6679) |
| 66b5208084 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(release): bound native archive preparation |
| 66ca126526 | 2026-09-13 | CODE | REJECT:refactor | - | opencodex_11 | refactor(adapters): split kiro.ts into cohesive leaf modules |
| 66d4cf9133 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(claude): gateway by default, first-party risk warning, and Desktop picker mode (#5728) |
| 66e045b00e | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(go): activate management runtime backends |
| 66e089242f | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(ci): verify installer signature before administrative extraction (#7421) |
| 66ef8993f9 | 2026-08-08 | MERGE | REJECT:refactor prior | - | opencodex_11 | Merge pull request #1216 from lidge-jun/codex/260807-windows-acl-token-sid |
| 66f037017a | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | perf(test): weigh unrecorded test files at the table median |
| 6703aba88e | 2026-08-29 | CODE | NEW | child-env-missing-systemroot #65 | coordinator | fix(windows): unblock the isolated fabric producer and unpin CI-scaled waits (#2873) |
| 672ac60768 | 2026-09-10 | MERGE | REJECT:refactor | - | opencodex_11 | Merge pull request #4135 from lidge-jun/codex/mid-thread-agent-task-recovery |
| 67445710c5 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): rank 27 next-release landing recommendations for dev after v2.46.0 |
| 67548d901a | 2026-09-12 | CODE | REJECT:test-only | - | opencodex_11 | test(console): exercise the effective noncanonical endpoint |
| 67549e8653 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(codex): close the prompt-route gaps an audit found |
| 675eb6ac75 | 2026-08-01 | CODE | REJECT:test-only prior | - | opencodex_11 | test(ci): stop the OAuth queue tests from stalling the Windows runner |
| 67657b9655 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): add the plan-unit index and work-phase map |
| 6774f0f6f2 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(gui): require one-use config write intent for standalone pairing (#6605) |
| 6779edb02c | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(gui): repair log tooltip encoding (#1935) |
| 6788d42242 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(update): verify pnpm global-store installs against the store pnpm names (#8331) |
| 67bdeb03a3 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(adapters): strip safety_identifier at the canonical ChatGPT forward destination (#8030) |
| 67c731e655 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | chore(metadata): resync jawcode bundle, re-block hy3-preview, add a drift guard |
| 67d226156e | 2026-06-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(usage): add diagnostic capture for upstream response shape |
| 67ef97c841 | 2026-06-20 | CODE | REJECT:docs-only | - | opencodex_11 | docs: use scoped opencodex install spec |
| 67fe12cbde | 2026-06-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(shutdown): forward signals to Bun child so Ctrl-C never orphans the proxy |
| 68137e2000 | 2026-08-14 | CODE | REJECT:test-only | - | opencodex_11 | test(codex): stop relying on Bun 1.3.14 leaking PATH into children |
| 681dd0ecdc | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(catalog): ingest llama.cpp multimodal and dual-envelope metadata (#1807) |
| 6830b01906 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): record the Wave 6 gate and promotion |
| 683b85db41 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(routing): execute capability-aware policy profiles (RI-05) |
| 685b7c4b00 | 2026-07-03 | CODE | REJECT:repo-specific | - | opencodex_11 | feat(passthrough): clean response.failed terminal on mid-stream SSE reset |
| 686cb127cf | 2026-09-07 | MERGE | REJECT:refactor | - | opencodex_11 | Merge pull request #3875: unblock settings load from the Windows health probe (carry #3863) [skip ci] |
| 687533ef5b | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(gui): widen client-resource-poll waitFor on busy CI |
| 6876fd080f | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(devin): add SWE-2.1 to the Devin provider (#9127) |
| 6879d15e74 | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(codex): address remaining CodeRabbit comments on runtime PR |
| 687dec84e8 | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | Show observed Claude CLI quota for the current account (#7916) |
| 688326f17d | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(agy-acp): official Antigravity CLI over ACP as a separate provider (#8794) |
| 68951a16c1 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(routing): separate auth identity, quota domain and cache domain (#4546) (#4624) |
| 689e6daa7d | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(go/storage): port restore entry validation, and fix an overflow defect in the pending parser |
| 68aa19afce | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(link): identity-file refusal advice never reads as changing /tmp (#8722) |
| 68af8f97c1 | 2026-08-05 | CODE | REJECT:release-ci prior | - | opencodex_11 | fix(ci): align platform-windows pin with sharded 15m legs |
| 68b8c6918d | 2026-07-26 | CODE | REJECT:test-only prior | - | opencodex_11 | test: raise Windows timeout for multi-agent boolean/inline migration |
| 68c9d35457 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(desktop): point to a manual download when an update install fails (#6789) |
| 68ca3bfa90 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(codex): heal lost catalog rows only from the idle owner |
| 68cd2af1a5 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(subagents): preserve explicit launch selection and fresh exposure |
| 68d929a550 | 2026-08-19 | MERGE | REJECT:refactor | - | opencodex_11 | Merge remote-tracking branch 'upstream/dev' into codex/fastwire-b2-xai |
| 68f88fb348 | 2026-07-24 | CODE | REJECT:docs-only | - | opencodex_11 | docs(devlog): 260724_sse_hardening roadmap — 000 plan, research 001-002, decade docs 010-050 |
| 68fad32613 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(antigravity): preserve diagnostic per-model quota evidence (carry #6718) (#7163) |
| 69076632bc | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(claude): resolve the auth mode from detection and fix the marker ordering |
| 6911be6910 | 2026-07-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(catalog): add GPT-5.6 Sol Terra Luna rollout metadata |
| 692657b361 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(release): bind the Windows signing record to the published asset's digest (#8847) |
| 693454f541 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(gui): report consumed quota share in the per-account quota table (#9077) |
| 6944cc3657 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(desktop): open dashboard links in the default browser (#6303) |
| 69483768ab | 2026-07-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(migration): dev->dev-B side-effect closure — deterministic legacy oauth ids, cli.ts compat stub, image-gua |
| 695bac700c | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(aliases): opt-in per-provider alias templates (#8512) |
| 696c7b52ce | 2026-11-14 | CODE | REJECT:test-only | - | opencodex_11 | test(clients): keep route-intent scenario children off real Windows ACL processes (#8707) |
| 6975fc37fe | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(cli): accept an account alias and "auto" in the Codex pool verbs (#5006) |
| 6981310041 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(codex): reject failed launcher probes |
| 69a3c62d77 | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(quota): classify monthly primary_window via limit_window_seconds (issue #315) |
| 69b548546a | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(codex): gate context relay and ownership recording on the experimental opt-in |
| 69c3520336 | 2026-08-31 | CODE | REJECT:test-only | - | opencodex_11 | test(service): block live scheduler mutation under the test guard (#2992) |
| 69ca2513cf | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(go/cli): match JSON.parse on malformed and out-of-range payloads |
| 69ce37c24e | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(integrations): write DSH routes to the Desktop profile patch it reads (#6522) |
| 69d8ec7c5d | 2026-07-10 | DOCS | REJECT:docs-only | - | opencodex_11 | docs: record preview release gates |
| 69fcbeb671 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(go/errors): keep the upstream classification instead of reducing it to prose |
| 6a09cb7ab3 | 2026-08-01 | MERGE | REJECT:refactor prior | - | opencodex_11 | Merge pull request #838 from Wibias/fix/update-proxy-recovery |
| 6a0f5b5dd2 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(web-search): bound sidecar search deadline to 60s + graceful degradation (#398) (#416) |
| 6a23ea98e9 | 2026-08-17 | MERGE | REJECT:refactor prior | - | opencodex_11 | Merge dev into preview: Windows suite green |
| 6a2b148f5a | 2026-09-16 | CODE | REJECT:test-only | - | opencodex_11 | test(service): move elevated-staging cover out of the ratcheted service suite (#4692) |
| 6a377ca169 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(cli): close the audit findings my own logout fix left open |
| 6a3e5dff27 | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(codex): stop reporting a 5-hour window as the weekly quota |
| 6a4ae9d6e1 | 2026-11-20 | CODE | REJECT:repo-specific | - | opencodex_11 | fix(windows): keep snapshot owner reads inside the enumeration cap (#8965) |
| 6a51f048e7 | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_11 | test(oauth): drain ACL flights before fixture teardown [skip ci] |
| 6a670bcefe | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(doctor): service memory/runtime section via /api/system/memory (#314 WP4) |
| 6a69e54666 | 2026-10-13 | CODE | REJECT:test-only | - | opencodex_11 | test(codex): pin cache retention for omitted tertiary and malformed or stale quota reads (#7002) |
| 6a6bcc6ae7 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(devin-cli): harden the imported CLI session against path, read, and cache defects (#4418) |
| 6a6efa928a | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(catalog): per-provider retainModels opt-in (#1690, carries #2860) (#3206) |
| 6a7632db2a | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(qoder): bridge Codex-owned tools through MCP (#6289) |
| 6a788c6009 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): record C and E#3864 landings [skip ci] |
| 6a7e5f05ee | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): record WP6 and WP17 of the bug campaign (#1314) |
| 6a864ded91 | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): record the #572 provider-preset stack outcome |
| 6a86bd82f6 | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_11 | [agent] docs: phase 110 codex stream-error RCA, transport eval, patch direction |
| 6a8e862a48 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(workbuddy): keep exact decimals for quota rounding (#8566) |
| 6aa0890dcf | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): triage every open bug issue and PR against dev |
| 6ab4d5f82b | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(substrate): write all four implementation phases to diff level |
| 6ad49c8b5b | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(windows): record current-base process fixture verification |
| 6afa20844a | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(codex): a write journal that refuses to overwrite other people's edits |
| 6b033f1f1a | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(integrations): refuse an integration write that would take the file from its owner |
| 6b03796900 | 2026-08-03 | CODE | REJECT:test-only prior | - | opencodex_11 | ci: make the aggregate gate refuse a silently skipped windows leg |
| 6b0851921e | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(cli): route ocx login codex to the Codex account-pool login (#4266) |
| 6b0f61f642 | 2026-08-24 | CODE | REJECT:test-only | - | opencodex_11 | test: stabilize Windows WP13 acceptance (#2452) |
| 6b28478ef1 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(clients): add omo as an export and integration client |
| 6b2b66d194 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix: isolate sibling routing and unblock Remote Link and OAuth dashboards (batch 9D) (#5986) |
| 6b36883891 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(remote-link): name the Windows purge for a Windows Child and show Child commands as chips (#8637) |
| 6b41c9185f | 2026-08-01 | CODE | REJECT:repo-specific | - | opencodex_11 | fix(update): retry pinned start on missing healthz after ghost ports |
| 6b5af62fb8 | 2026-07-19 | CODE | REJECT:test-only | - | opencodex_11 | test(release): teach the gh shim to answer service-lifecycle run lists |
| 6b5daee0d0 | 2026-07-03 | CODE | COVERED | spawn-npm-enoent-einval | opencodex_11 | fix(deploy): close windows-deploy-stability audit — restart EINVAL, systemd SSH, localhost bind |
| 6b62524e72 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(service): repair on the tri-state probe, and evict both launchd domains |
| 6b70112ced | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(plan): open the PR/issue triage round with a 27-PR disposition |
| 6b83c13602 | 2026-09-28 | DOCS | REJECT:docs-only | - | opencodex_11 | docs: record GUI model settings build and browser evidence |
| 6b85485f32 | 2026-09-05 | MERGE | REJECT:refactor | - | opencodex_11 | Merge pull request #3637 from lidge-jun/codex/win-restore-readiness |
| 6b976e66a6 | 2026-09-29 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): record the 2.71.0 local regression results |
| 6b9f734745 | 2026-08-06 | CODE | REJECT:repo-specific | - | opencodex_11 | fix native-main ACL timeout recovery |
| 6ba1e67502 | 2026-09-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(gui): give Qoder its brand mark and name the CLI providers |
| 6ba36c3076 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(catalog): publish opencode-go context windows so live rows stop falling back to 128k (#4962) |
| 6ba4093d31 | 2026-09-05 | MERGE | REJECT:refactor | - | opencodex_11 | Merge remote-tracking branch 'origin/dev' into codex/provider-usage-attribution |
| 6bae884cbc | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(cursor): bound tool-envelope echo filtering work (#8809) |
| 6bc48b79be | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat: add combo rename and public aliases (#238) |
| 6bc511d1b5 | 2026-10-28 | CODE | REJECT:repo-specific | - | opencodex_11 | fix(windows): gate config and Desktop writer phases on config-root ACL settlement (#7826) |
| 6bf7bc837c | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(go/storage): port thread reconcile and wire the restore continuation |
| 6c0bde453d | 2026-08-18 | CODE | REJECT:no-windows-mechanism prior | - | opencodex_11 | fix: stabilize dev head after the 260818 merge train |
| 6c171aa5a6 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(codex): bundle L4 — service uninstall key, startup rollout budget, sub-agent identity, agent-message recov |
| 6c2f7676dc | 2026-09-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(desktop): native macOS usage panel and release regression fixes (#5490) |
| 6c33ea5dd1 | 2026-08-21 | DOCS | REJECT:docs-only | - | opencodex_11 | devlog: record provider verification and PR fallback for restart helper |
| 6c3930fdd0 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | chore(claude): drop the unused shouldMarkOneMillion import from the picker |
| 6c4b6f5d9e | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(go/bridge): an omitted phase continues the message instead of splitting it |
| 6c5f94a130 | 2026-08-13 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): record WP11 security review of #1540 and #1541 |
| 6c70924bac | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(openai-chat): compose shared properties and leave data keywords alone |
| 6c86d0fad2 | 2026-10-31 | CODE | COVERED | bigint-file-identity-on-windows | opencodex_11 | fix: compare Codex and remote workspace file identity with bigint stat (#8023) |
| 6c8dda3f87 | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_11 | devlog(win-mem-safestream): docs-first roadmap — 000 plan, 001 research, 010-050 diff-level phase docs (#314 m |
| 6c9ef8e4d4 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(integrations): WP2 evidence — A/B against gajae's own schema, not a unit test |
| 6cb641c844 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_11 | test(win): scope ACL timeout fakes |
| 6ccb47abea | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(combos): carry OAuth combo cooldown, account rotation and health evidence fixes (#7191, #7204, #7187, #720 |
| 6cced969e0 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(update): restore diagnostics by reading npm's named fields (round 14) |
| 6ce37ebce5 | 2026-08-03 | DUP | DUP | 0b64a44d3b | patch-id | docs(fab00): spike plan + disposable task-kernel spike source |
| 6ce65a5a44 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(quota): read Kimi Coding Plan usage from the regional kimi.ai origin (#8399) |
| 6cf016f8d5 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(native-main): address final review follow-ups |
| 6cf8cea2c8 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(build): embed standalone workers without rewriting the checkout (#9276) |
| 6d036876fe | 2026-09-01 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): rescan the bug backlog after wp5 and wp6 (#3120) |
| 6d19642f2d | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(relay): report an untyped SSE error envelope as response.failed (re-land #8299) (#8415) |
| 6d19a07369 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(deps): bump hono, astro, and docs-site overrides to resolve audit CVEs (#4873) |
| 6d2ee6d729 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(claude-cli): stable conversation replay and capture-only client tools (carry #6566) (#7165) |
| 6d42723387 | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | Add versioned structure contract authority (#5155) |
| 6d42a00f09 | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | chore(deps): declare wreq-js as optional TLS runtime dependency (#5083) |
| 6d45c2eeac | 2026-08-01 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(plan): retarget the registry caps at the owners that actually leak |
| 6d49244113 | 2026-08-09 | CODE | REJECT:test-only prior | - | opencodex_11 | docs(windows): reference internal popup issue 1278 |
| 6d4cf85948 | 2026-07-22 | CODE | REJECT:test-only prior | - | opencodex_11 | test(storage): give fixture-home scanner tests an explicit 15s timeout (Windows CI flake) |
| 6d5f0cf2cf | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(codex): recover zero-byte coordinator remnants |
| 6d732d3dca | 2026-09-01 | MERGE | REJECT:refactor | - | opencodex_11 | Merge pull request #2786 from lidge-jun/codex/remote-hub-p5 |
| 6d84e4468d | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(cli): stabilize guarded-stop re-verification and report the failing guard fact (#6402) |
| 6d890ddbb1 | 2026-09-11 | CODE | REJECT:docs-only | - | opencodex_11 | docs(structure): answer the independent verification pass |
| 6d93d0abe3 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(clients): refresh owned Pi and Aside model selections |
| 6d960c9a12 | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_11 | test(acl): 76 tests proved the primitive; nothing proved production still called it |
| 6d96391655 | 2026-09-05 | CODE | REJECT:docs-only | - | opencodex_11 | docs(layout): closeout for the tests/ domain layout and macOS shard (#3497) (#3534) |
| 6db526a8a1 | 2026-09-11 | CODE | REJECT:docs-only | - | opencodex_11 | docs(providers): state which account each provider login spends |
| 6dbba75d9d | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(runtime): keep transpiler cache scopes within configured paths (#7422) |
| 6dbe278a21 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(go/google): keep the image Gemini answered with |
| 6dcb69051f | 2026-09-15 | DOCS | REJECT:docs-only | - | opencodex_11 | docs: describe desktop regression coverage precisely |
| 6dd2774dc2 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(server): relay /v1/images to an OpenAI upstream for built-in image_gen (#83) |
| 6dde3bde48 | 2026-07-26 | CODE | REJECT:refactor | - | opencodex_11 | refactor(go): remove duplicate cursor schema after consolidating into codec |
| 6de12f72af | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix: keep lifecycle diagnostics backend-consistent |
| 6df428d5ee | 2026-08-15 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): record dev release readiness and the raw-bun-test harness trap (#1783) |
| 6df43d5f47 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(xai): device-code login for Grok accounts on headless hosts (#8436) |
| 6e08402d8d | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | [agent] fix: send Google structured output on the generateContent wire and map Anthropic parallel=false (#4536 |
| 6e0e912ebd | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(chat): honour a recorded developer-role setting on the native Chat route (#5372) |
| 6e15dad6a4 | 2026-09-06 | MERGE | REJECT:refactor | - | opencodex_11 | Merge pull request #3690 from lidge-jun/codex/a-03-recovery |
| 6e31683928 | 2026-08-14 | CODE | REJECT:refactor | - | opencodex_11 | refactor(core): keep Compatibility Lab off the request path of users who never opted in (#1681) |
| 6e41fedd67 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(update): allow-list what gets persisted instead of redacting what does not (round 9) |
| 6e5101115c | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(config): require owner-only no-follow registry publication (#6375) |
| 6e5cf45c27 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(chatgpt): say why a dropped chatgptDesktop block reads as off (#6486) |
| 6e6a52b67c | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): correct the campaign roadmap after the A-phase audit |
| 6e85f5fbb4 | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(devlog): close dev2-go CI stabilization |
| 6ea0e35ba3 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(gui): telemetry consent popup on first run and after updates, with an Advanced toggle (#8303) |
| 6ebc81ab1b | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(codex): probe reset-derived cooldowns without waiting to be selected (#915) |
| 6ebe85a250 | 2026-10-06 | CODE | COVERED | bigint-file-identity-on-windows | opencodex_11 | fix(cli): accept NTFS file ids above 2^53 in the update restart marker (#6644) |
| 6ec6ffc755 | 2026-08-03 | CODE | REJECT:test-only prior | - | opencodex_11 | test(app-server): tolerate a thrown CIM deadline in the live enumeration test |
| 6ed8986c64 | 2026-09-17 | CODE | REJECT:test-only | - | opencodex_11 | test: fix the causes behind two disabled test families and re-enable them (#4835) |
| 6edaeaaff1 | 2026-11-08 | CODE | REJECT:docs-only | - | opencodex_11 | docs(release): remove the stale resume refusal from cross-platform CI notes (#8329) |
| 6ee1b913a2 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(link): settle a gaining link from its pidfile when a reload restarts it, and let every pidfile removal fai |
| 6f0d5eb374 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix: Stream completion-stable canonical apply_patch input (#7506) |
| 6f1b12cf3f | 2026-07-23 | CODE | REJECT:test-only | - | opencodex_11 | refactor(tests): split combo management API tests into combo-management-api.test.ts (49 cases preserved, 333 e |
| 6f1d3e65c5 | 2026-11-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(anthropic): show both 5-hour and weekly meters for Max and Team accounts (#8088) |
| 6f2be35148 | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | perf: route ChatGPT Codex upstream turns over responses_websockets |
| 6f36088f2e | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_11 | docs(plan): collapse packaged update worker to a single Go owner |
| 6f58f626b7 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(link): recover a force-revoked ephemeral Child by its link id (ocx-child owner record /2, detach --expect |
| 6f5e1032ce | 2026-08-22 | DOCS | REJECT:docs-only | - | opencodex_11 | devlog: work-phase 4 record — #2292, and the audit that arrived after retirement |
| 6f672b650f | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | Fix Droid export admission and recorded cleanup |
| 6f6acf65e4 | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(gui): report the measured cache hit rate and make the usage models table readable (#5333) |
| 6f82b8984f | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(integration): register the combo cooldown tests and keep provider-quota.test.ts at its cap |
| 6f8943eea4 | 2026-10-05 | MERGE | REJECT:refactor | - | opencodex_11 | Merge branch 'codex/cli-parity-integrations-maintenance' into codex/cli-parity-observation-api |
| 6f8b1d64e1 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(config): honor registry wire defaults and own-property lookup for hosted-tool preferences |
| 6f915d865f | 2026-11-03 | CODE | REJECT:repo-specific | - | opencodex_11 | fix(ci): make the Windows batch shards green after #8103 (#8109) |
| 6fa9d9585e | 2026-07-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(lifecycle): loop 3 — identity-checked runtime-first liveness, stale-path detection, stop-before-update |
| 6fc3c88427 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | feat(integrations): connect named Hermes profiles (#7674) (#7700) |
| 6fc8289db6 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(providers): restore glm-5.3 to both Alibaba Token Plan catalogs (#5010) |
| 6ffb4751e0 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(go/images): fall back on argument type, not on emptiness |
| 700803f34c | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(cli): share proxy ownership preflight |
| 70129acd6b | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(providers): give Kimi the Responses tool-result adjacency repair (#4726) [skip ci] |
| 701e5232d1 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_11 | fix(command-code): use promisified execFile and reject incomplete identities |
| 702f2ef096 | 2026-11-06 | DOCS | REJECT:docs-only | - | opencodex_11 | docs: add PR 8105 collapsed layout comparison |
| 7036175ff8 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(go/destination): allowPrivateNetwork is not a metadata switch |
| 70483eef0c | 2026-07-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(oauth): harden GitHub Copilot device flow — key compat, grant renewal, redaction, identity |
| 70734c0132 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(adapters): carry video input where a wire publishes it, refuse it everywhere else (#9131) |
| 70796251b9 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(integrations): carry created-container ownership through a stale refresh |
| 708cd065ef | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(web-search): report incomplete Anthropic search results (#8210) |
| 70b7254f8c | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_12 | test(go): promote registry and protocol reachability |
| 70cebd4de1 | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(logs): sanitize at the addRequestLog ingress so both surfaces agree |
| 70d6ac6215 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(minimax): report Coding Plan quota from model_remains (#5832) |
| 70de53256d | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(cli): close filtered observation and per-key quota gaps |
| 70e8bab425 | 2026-08-20 | MERGE | REJECT:refactor | - | opencodex_12 | Merge pull request #2153 from lidge-jun/docs/windows-known-issues |
| 7103141446 | 2026-09-18 | CODE | REJECT:release-ci | - | opencodex_12 | fix(ci): gate the directory that is itself a gate (#5050) |
| 7111b2e96c | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(codex): harden probe cleanup edges |
| 711485159e | 2026-10-05 | MERGE | REJECT:refactor | - | opencodex_12 | Merge branch 'codex/cli-parity-providers' into codex/cli-parity-models-routing |
| 7116ed92f9 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): absorb audit r4 FAIL — four execution-procedure findings |
| 712c493d84 | 2026-08-05 | CODE | REJECT:release-ci | - | opencodex_12 | fix(ci): the Windows leg was killed mid-cleanup, past a green suite |
| 7132828b36 | 2026-07-31 | MERGE | REJECT:refactor | - | opencodex_12 | merge: the 260731 PR round into dev |
| 713fdfbe22 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(config): keep a protected recovery copy before persisting the opencode-free retirement (#7836) |
| 71598fa455 | 2026-08-21 | CODE | REJECT:test-only | - | opencodex_12 | test(release): close SSH target log bypasses |
| 716f39cb67 | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(codex): key catalog cache by runtime and address CodeRabbit follow-ups |
| 71820f7791 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(go): diagnose Orca Codex home mismatch |
| 718692b4ae | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(combos): absorb community failover fixes (#7317, #7329, #7339, #7320) (#7355) |
| 718a7ccf00 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(codex): add reset-first pool ordering through canonical settings |
| 7194060fdb | 2026-11-09 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(link): Home-only integration decisions, ephemeral Children and the overwrite sync gate |
| 71ac00af8f | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat: manage provider headers via PATCH and ocx provider edit --headers |
| 71b3701834 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): withdraw two WP7 claims the audit disproved |
| 71be051990 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(windows): resolve ACL principal natively without cold PowerShell (#7656) |
| 71c4ae3c8e | 2026-10-09 | CODE | REJECT:test-only | - | opencodex_12 | fix(test): keep the default Bun transpiler cache inside the test sandbox (#6805) |
| 71d02e3619 | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(desktop): make the startup surface unable to wait forever (#5451) |
| 71d8dc6a00 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(codex): read usage once before a stale main hard-lock refusal (#8113) (#8786) |
| 71e1419165 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(triage): fold the audit's five blockers into the plan |
| 71ed29de91 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(cli): report model capabilities the way the runtime resolves them |
| 71f69edd7a | 2026-08-17 | CODE | REJECT:test-only | - | opencodex_12 | test(windows): budget the non-loopback refusal case |
| 71f6ef8f18 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(go/cli): port the system and observe commands |
| 720ea9730e | 2026-09-13 | CODE | REJECT:test-only | - | opencodex_12 | test(devin-cli): anchor the empty-data-dir fallback at the host home (#4448) |
| 722a74762a | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(cli): report refused Codex shim installation as failure (#5888) |
| 7232a60a76 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(cursor): umbrella capability catalog — single source of truth for model identities (#2801) |
| 72335fc6ac | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(devin): propagate catalog supportsImages to the advertised catalog (#4556) |
| 723b2aa530 | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(mistral): keep replayed images within each model's per-request cap (#8174) |
| 725288022e | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(update): explain managed release directories in the update dialog (carry of #8116) (#8911) |
| 72584206d2 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(codex): pick, clear and auto-assign each LazyCodex role's reasoning effort (#6960) |
| 726294f7d0 | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_12 | Document Codex path handling research |
| 726bd713a6 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | docs(link): move the link WebSocket gate-opening work to a devlog unit, and make the fingerprints test assert  |
| 727683f44e | 2026-09-08 | CODE | REJECT:test-only | - | opencodex_12 | test: bound home-guard probe completion and cleanup |
| 7277371783 | 2026-08-04 | CODE | REJECT:test-only | - | opencodex_12 | test(codex): six tests that passed under a broken substrate now fail |
| 7279a6f849 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_12 | ci: correct the security claim in the windows routing comment |
| 728677beaf | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(cli): add model ordering and routing editor workflows |
| 729bcfdfab | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(codex): add opt-in Windows desktop compatibility controls (#6079) |
| 729f01e003 | 2026-08-27 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): close out the 260827 bug-PR merge round |
| 72a7c4a459 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | docs: Cursor Private Inference connector guide (#3231) |
| 72ab420996 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(update): show verified Windows stop refusals in dashboard jobs (#9281) |
| 72e1d2b8f9 | 2026-08-11 | CODE | REJECT:test-only | - | opencodex_12 | test(google-antigravity): cover UTF-8 replay byte limits |
| 72e3346a54 | 2026-09-26 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(combos): document the ten-minute hold for spent windows and rejected credentials |
| 72e65439f7 | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(codex): reject unpaired surrogates in discovered model metadata (#6368) |
| 72e80d280d | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(codex): validate legacy shim restore paths before restoring (#8143) |
| 72f1168aa2 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(go): expand CLI management commands |
| 72fedcaf3a | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(service): prove OpenCodex Desktop supervision on Windows (#6853) |
| 731513bf08 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(codex): keep a next-line comment out of the v2 thread limit (#8478) |
| 7316cb7d6b | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(link): Child link WebSocket counters and a Child-local opt-out (#8620) |
| 7317dde30d | 2026-08-22 | DOCS | REJECT:docs-only | - | opencodex_12 | devlog: bug merge-train roadmap (260821) — triage, dependency analysis, audited disposition order |
| 733a930d9b | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(claude): Desktop context/effort levers — static supports1m config + opt-in env pair |
| 733c0dd616 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(service): stopwait race, transactional backend switch enforcement, conflicting flags rejection (sol audit  |
| 733c6f233b | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(service): keep elevation spawn tests working without System32 |
| 734f65a437 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(quota): address A6API review findings |
| 735f915871 | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(providers): stop the Antigravity rename migration re-announcing itself on every boot (#5077) |
| 73606a8650 | 2026-12-04 | CODE | REJECT:test-only | - | opencodex_12 | test(windows): finish management fixture work before teardown |
| 7371ca25b8 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(go/oauth): match the oracle's quota normalization exactly |
| 7374c3ac81 | 2026-06-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(kiro): use context usage percentage for totals |
| 737ae8cf59 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): record the real workflow state at the gated SHA |
| 738eed7dd8 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(web-search): live gemini executor on the Antigravity CCA transport (#2188 L8) (#2243) |
| 7390c5db70 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(privacy): detect SSH endpoints per token, and stop scanning on import (#4975) |
| 73a3030f74 | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(codex): stabilize Codex runtime selection across sync and clamp |
| 73a69e6619 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_12 | docs: plan opaque preflight transport and inspection finality repair |
| 73b5a9bf3e | 2026-07-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | docs-site: liquid-glass redesign — aside-grammar landing, pill header, ima2 hero fields, SEO |
| 73bca7daa8 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(integrations): support new Antigravity gateway config path (#9219) |
| 73e12b8fbe | 2026-07-02 | CODE | COVERED | unlink-while-open-ebusy | coordinator | fix(history): surface skipped Codex history restore instead of silent no-op, retry on lock |
| 73f8a42643 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | docs(devlog): triage complete #355/#356/#366/#368 DEFER + #336 MERGED; wp2 goalplan state |
| 7406d84e5d | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(go): WP03 OpenAI adapters — Responses + Chat + Azure + MiMo + helpers |
| 7416f18a7a | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(deps): ship Bun 1.4.4 runtime to drop the compromised eMudhra root (#7606) |
| 7418ef8eb2 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(gui): carry scoped quota evidence for Combo editing |
| 741d4d4c34 | 2026-11-13 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(es): mirror English changes that landed after the previous parity fix (#8648) |
| 742029662c | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(ssrf): resolve hostnames at provider write time + reserved IPv4 ranges |
| 7424719abd | 2026-09-02 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): Windows CI repair and v2.40.0 release outcome (#3267) |
| 742585554f | 2026-08-06 | MERGE | REJECT:refactor | - | opencodex_12 | Merge pull request #1097 from lidge-jun/codex/260806-disposition-sweep |
| 742ee168e4 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(desktop): make Cmd/Ctrl +/-/0 zoom the app window on every platform (#5737) |
| 74463a2f73 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(providers): carry Gemini, MiMo, DeepSeek, Mistral, opencode-go and audio adapter fixes for 2.90 (#7394) |
| 744678faeb | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(startup): dashboard installer on compiled ocx and clearer Desktop Start at Login state (#6963) (#6980) |
| 74490eee36 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(cursor): consolidate quarantine and replay allocation fixes (#5507) |
| 7459eda054 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(lifecycle): consolidate restart and service install cleanup |
| 746492bbfb | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(go/kiro): a stream that said nothing is not an upstream failure |
| 746c7386e6 | 2026-09-23 | CODE | REJECT:test-only | - | opencodex_12 | test(providers): include GPT-6 Sol/Luna in the OpenAI API and DigitalOcean roster oracles (#5586) |
| 746f52bb9c | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(google): add gemini-3.5-flash-lite to catalog |
| 7481715219 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(gui): address review findings on dashboard/startup stack |
| 7495014dda | 2026-07-25 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): 260725 dev2-go dev delta roadmap — 000_plan + 010/030/050/060/070 decade docs |
| 74a7f2be33 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(go): wire provider-aware adapter factories |
| 74cd423e15 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(anthropic): keep Claude fast mode off until the provider opts in (#5727) |
| 74cfcfb113 | 2026-06-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(cursor): real MCP tool executor — make MCP tool-calls work end-to-end |
| 74ddd96d7a | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(kiro): honor native stop reasons and Opus 5 effort (#460) |
| 74e8ce557d | 2026-07-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(gui): add OAuth manual redirect URL / code paste fallback |
| 751dd8e4f7 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(update): backend-aware Windows stop and safer restart edges |
| 75251bb038 | 2026-08-20 | CODE | REJECT:test-only | - | opencodex_12 | test(service): pin the file mode on POSIX only, not on Windows |
| 75344b091d | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(server): forward Frameless voice protocol headers on /v1/live relay |
| 75351861ae | 2026-08-19 | CODE | REJECT:test-only | - | opencodex_12 | test(update): re-pin launcher invariants to the transactional install contract (#2081) |
| 75415170ba | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix: admit final Claude request copies before serialization [skip ci] |
| 75422fa6db | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): bugfix-train roadmap unit — 000 master plan + diff-level decade docs 010-061 |
| 754fcef2f1 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(desktop): surface version skew and never offer a downgrade takeover (#6164) |
| 7556be8ec1 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): record the #4201 quota admission and the Flash decision |
| 755fac5fa0 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(deepseek): route direct DeepSeek image input through the vision sidecar (#88) |
| 7563d35ae4 | 2026-08-17 | CODE | COVERED | unlink-while-open-ebusy | coordinator | fix(tests): await the lock holder before removing its temp root |
| 7586a229be | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(liveness): bound stop probes and harden WinSW secret tests |
| 758cd4af3c | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(go/update): tell users an update exists before the proxy takes the port |
| 758d81bbd1 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(gui): match the Getting started startup step to OpenCodex Desktop (#8476) |
| 759e999003 | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): fold audit corrections into the roadmap decade docs |
| 75a1b3147e | 2026-08-18 | CODE | REJECT:test-only | - | opencodex_12 | fix(test): sanitize both shim recursion-guard variables |
| 75aa9b5833 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(substrate): close all three architecture blockers |
| 75ad3787b3 | 2026-08-20 | DUP | DUP | 06e1313577 | patch-id | docs(devlog): plan the bug-PR backlog consolidation as one stack plus siblings |
| 75af635c74 | 2026-07-24 | CODE | REJECT:test-only | - | opencodex_12 | fix(tests): widen management-server suite timeouts for Windows full-suite load |
| 75bd272d69 | 2026-07-29 | CODE | REJECT:release-ci | - | opencodex_12 | feat(ci): enforce PR ancestry and description quality gates (#648) |
| 75c9ec4a2e | 2026-07-12 | CODE | REJECT:release-ci | - | opencodex_12 | ci: fix privacy-scan token-looking fixture + platform-correct claudeConfigDir assertion |
| 75cf985ff7 | 2026-09-06 | MERGE | REJECT:refactor | - | opencodex_12 | Merge branch 'codex/a-00-windows-fixtures' into codex/a-01-sse |
| 75f8a02376 | 2026-08-14 | CODE | REJECT:test-only | - | opencodex_12 | test(lab): reject publisher key publication on ACL failure |
| 76079571d3 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(proxy): safely discover macOS static system proxy |
| 760b287bc5 | 2026-07-31 | CODE | COVERED | curl-alias | opencodex_12 | fix(kiro): give Windows users an install command they can run |
| 7612e4c4f8 | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(routing): source capability evidence from explicit catalog provenance (#1799) |
| 7618c83f95 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(clients): add opt-in Factory Droid settings integration |
| 762df264d1 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(desktop,cli): make the build report its own state (#5327) |
| 764f63abbb | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): fold probe plan A-gate fix — mkdtemp failure returns probe-sandbox-unavailable, nested cleanup c |
| 7652700444 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(codex-ws): keep commitResponse for the body-error path; step the never-pongs oracle |
| 76609c16fe | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(service): status distinguishes registered, stale-plist, and serving |
| 7666f7d2a1 | 2026-08-31 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): close out the Kiro blocked-on-user unit (#3033) |
| 7687584f24 | 2026-09-23 | CODE | REJECT:release-ci | - | opencodex_12 | fix(release): keep the desktop version sources in step with package.json (#5585) |
| 768c7d1540 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): record final chain landing and train-head CI [skip ci] |
| 7695900faa | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(link): reconcile Codex enable during fresh enrollment |
| 7697bd1889 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): verify Grok extra_headers and the native-1M writer gap |
| 7699b9d1af | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix: surface restart-unsafe Codex routing |
| 76b0d0e160 | 2026-10-13 | CODE | REJECT:test-only | - | opencodex_12 | test: preserve generation diagnostics and wait for tray probe readiness (#7038) |
| 76b26a0881 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix: bug-PR merge train batch 6 (tool-call id remint, native Chat reset replacement, test stability) (#5918) |
| 76b52a6912 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(gui): Claude returns to the sidebar, as navigation only |
| 76d9a59e96 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(codex): import Orca-managed accounts (#4985) |
| 76db92a4cd | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat: add optional JEV Auto routing (#5473) |
| 76e38ce9fb | 2026-07-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | refactor(server): extract adapter resolution to server/adapter-resolve (WP4.2) |
| 76e3cfb951 | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): triage decisions #360 MERGED, #356 DEFER with review comment |
| 76fdacc959 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(responses): retain bounded canonical upstream WS sessions |
| 7710185c05 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix stale update jobs and combo quota fallback |
| 77243d9329 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(memory): enforce an app-owned retained-state byte budget |
| 772d375fed | 2026-08-20 | DUP | DUP | 64ba54edbe | patch-id | fix(openai-chat): treat a non-string repeat as padding once that field is known |
| 772fc666f9 | 2026-07-25 | CODE | REF | windows-sigterm-skips-handler #76 | coordinator | fix(update): harden port reclaim against foreign sockets and fake Windows signals. |
| 773c24bbbb | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(fastwire): let a relay declare its service_tier echo non-authoritative (#6112) |
| 773d7746d5 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(cursor): single-line call_id codec + response.in_progress parity |
| 7750922d83 | 2026-11-21 | CODE | NEW | unused-loopback-connect-times-out #73 | coordinator | fix(windows): treat a denied loopback connect like a connect timeout at startup (#8987) |
| 7757a2fe1f | 2026-11-06 | CODE | REJECT:test-only | - | opencodex_12 | test(messages): restore Windows fixture coverage (#8214) |
| 776aca71e2 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | docs: complete independently reviewed CLI task acceptance |
| 776b1dc79c | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(quota-pool): adopt a concurrent winner's identity instead of refusing it (#7489) |
| 77707eabf1 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(launcher): harden override handling |
| 77741836fe | 2026-11-09 | MERGE | REJECT:refactor | - | opencodex_12 | Merge remote-tracking branch 'origin/dev' into lane/8276-r7 |
| 777b377b53 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(accounts): admit reset Anthropic accounts and report OAuth subscription plans (supersedes #6933) (#6953) |
| 7796c67f6c | 2026-11-11 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): design for a Windows service stop that frees the port (#8546) |
| 77a260f954 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(codex): preserve prompt drafts and validate base imports (#6866) |
| 77a91ec0c1 | 2026-07-07 | CODE | REJECT:test-only | - | opencodex_12 | fix(tests): fail-fast sqlite busy timeout knob for history sync tests |
| 77ac748ce8 | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_12 | test: remove host timing dependencies from readiness checks |
| 77b10ec66a | 2026-07-12 | MERGE | REJECT:refactor | - | opencodex_12 | Merge branch 'claudecode' into preview (agent registry isolation) |
| 77b28e1a7b | 2026-06-27 | CODE | REJECT:test-only | - | opencodex_12 | fix cross-platform CI test paths |
| 77b966ca6c | 2026-07-20 | CODE | NEW | wsh-bomless-vbs-codepage #67 | coordinator | fix(service): launch Windows service wrapper hidden via wscript VBS launcher (#165) |
| 77cdeea2f8 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(plan): fix four real writer faults and finish the executable bodies |
| 77d12813d8 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(cli): show cached Codex quota on account list --quota |
| 77d97d2909 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(link): raise Child preflight output cap and name the limit (#8380) |
| 77eeb81844 | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_12 | fix(test): budget ocx provider CLI spawns for Windows CI |
| 77f5ae9bdd | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(runtime): record which binary the provenance marker describes |
| 781ee9728d | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | docs(devlog): close eight shipped units to _fin and open the merge campaign |
| 782655d231 | 2026-10-23 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): record the 2.92.0 sweep wave plan (#7535) |
| 782bfb8e27 | 2026-09-23 | CODE | REJECT:test-only | - | opencodex_12 | test(update): spell expected mise owner paths the way the detector reports them (#5685) |
| 782cdb7f7a | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(gui): configure Codex auto-switch threshold (#337) |
| 7839be03f2 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): plan Grok orphan adoption and triage the open PRs |
| 783e4f2b53 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(providers): fill rate-limit gaps in the providers overview |
| 78416d9fde | 2026-08-01 | MERGE | REJECT:refactor | - | opencodex_12 | Merge pull request #782 from Wibias/fix/766-admin-acl-opt-in |
| 7841946a54 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(devin): bind tenant hosts to the transmitted key and sanitize Connect trailers (#5574) |
| 7853e8e050 | 2026-08-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(gui): give Aside its real mark and stop single-ink logos vanishing (#3065) |
| 785a3a2985 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(qoder): refuse vendor CLI scaffolding in routed output |
| 786586d5d2 | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(fab00): live repository assessment + research landscape + alternatives |
| 7876350e9b | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(openai-api): keep models the live API returns (#9357) |
| 787bd15417 | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(models): add claude-opus-5 to anthropic/cursor/kiro catalogs |
| 78a726f838 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(go): validate service install contracts |
| 78b6e40171 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(codex): close shim upgrade safety gaps |
| 78be782a99 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(codex): detect detached probe reentry |
| 7904af5db8 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(codex): support autostart shims from standalone ocx (#6284) |
| 790a581cf3 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(xai): normalize web search on the Grok CLI proxy, not just the public API |
| 791efd02ba | 2026-08-03 | CODE | REJECT:release-ci | - | opencodex_12 | feat(release): render OpenAI-style release notes with optional LLM polish |
| 792b238cfc | 2026-08-06 | CODE | REJECT:test-only | - | opencodex_12 | test(codex): isolate toggle regression fixtures |
| 7932717714 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(doctor): name the cause of an ownership-unknown native-main fence (#8988) |
| 794d8eb094 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(catalog): synthesize incomplete combo members with context fallback (#1305) |
| 7957756eab | 2026-08-22 | DOCS | REJECT:docs-only | - | opencodex_12 | devlog: 2289 review round — locale parity fixed, re-verdict pass |
| 795b99f025 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(codex): a cross-process lock that cannot delete its successor |
| 797dec1a55 | 2026-08-01 | CODE | NEW | bun-windows-unref-drain-timer #65 | coordinator | fix(relay): keep post-cancel drain timer ref'd so silent bounds fire |
| 798c07c7a4 | 2026-09-23 | CODE | REJECT:release-ci | - | opencodex_12 | chore(ci): consolidate development hooks and hosted reliability fixes (#5509) |
| 79a91359ea | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(gui): show weighted Codex pool capacity |
| 79af226eca | 2026-09-14 | DOCS | REJECT:docs-only | - | opencodex_12 | docs(devlog): close the round 2/3 delivery unit (#4591) |
| 79ba4f29ff | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(usage): wait for a concurrently created filter index instead of calling it foreign (#8439) |
| 79d9a9b409 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | feat(go): WP09 provider registry + model catalog + routing |
| 79e03643d7 | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_12 | test(layout): move server, storage, ci-workflows into tests/<domain>/ (#3497) (#3518) |
| 79f923dc5d | 2026-07-30 | CODE | COVERED | path-dot-hijacks-bare-npm | opencodex_12 | fix(go/update): a bare npm must not resolve out of the working directory |
| 79fa350662 | 2026-10-22 | CODE | REJECT:release-ci | - | opencodex_12 | ci(windows): flag Windows-sensitive PRs for a lane=all dispatch (policy unchanged) (#7488) |
| 79faa24ee2 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(service): match canonical Codex home ownership (#6036) |
| 79fec5d6cc | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_12 | fix(responses): let a combo shadow-call target enter the failover loop |
| 7a0c989c30 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(go): close WP4 audit design gaps |
| 7a0fb255dd | 2026-08-22 | DOCS | REJECT:docs-only | - | opencodex_13 | devlog: bun 1.4 follow-up memory roadmap (000-040) — research ledger, diagnostics/GC-relief/smol-worker plans, |
| 7a1565bb96 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(cli): recheck live ownership before journal recovery (#7851) |
| 7a29e7b663 | 2026-09-17 | CODE | REJECT:test-only | - | opencodex_13 | test(responses): assert the stream completed, not that it lacks the digits "502" (#4860) |
| 7a4286052f | 2026-10-15 | CODE | REJECT:refactor | - | opencodex_13 | refactor(oauth): break the ChatGPT OAuth and auth-api import cycles (59 -> 35) (#6594) |
| 7a529a2e8e | 2026-09-03 | CODE | REJECT:release-ci | - | opencodex_13 | docs+ci: record contributor work landed without a co-author trailer, and gate it (#3318) |
| 7a6d9c23f6 | 2026-08-21 | CODE | REJECT:release-ci | - | opencodex_13 | fix(release): derive the ssh push target from origin instead of hardcoding it |
| 7a8323c0a9 | 2026-08-03 | CODE | COVERED | file-url-pathname-drive-slash | opencodex_13 | fix(tests): stop assuming a POSIX home layout and a built GUI |
| 7a8756cc6d | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(providers): reconcile DeepSeek deprecation note with retired aliases |
| 7a8a10713a | 2026-10-06 | CODE | NEW | powershell-cold-module-autoload-timeout #67 | coordinator | fix(gui): read pairing-intent ACLs without PowerShell cmdlet autoload (#6651) |
| 7aa64bb0bf | 2026-09-02 | CODE | REJECT:product-feature | - | opencodex_13 | feat(cursor): derive the picker seed from the capability table and label every row (#3222) |
| 7aae44dabb | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | perf(anthropic): scan SSE inspection fragments incrementally (#7913) |
| 7ac3531769 | 2026-07-22 | CODE | REJECT:ui-only | - | opencodex_13 | feat(gui): add per-model cost breakdown to provider Usage tab |
| 7acc2c0772 | 2026-10-04 | CODE | REJECT:product-feature | - | opencodex_13 | feat(cli): complete observation and explicit-key API workflows |
| 7ad5cbc633 | 2026-07-26 | CODE | REJECT:product-feature | - | opencodex_13 | feat(go): expand doctor environment diagnostics |
| 7ae67f04ff | 2026-07-26 | CODE | REJECT:product-feature | - | opencodex_13 | feat(go): close config and native release gaps |
| 7ae8a36c3a | 2026-08-03 | CODE | REJECT:ui-only | - | opencodex_13 | feat(gui): one status model for every client the Integrations page reaches |
| 7aef44e300 | 2026-08-28 | CODE | REJECT:product-feature | - | opencodex_13 | feat(cli): add ocx capabilities as the machine-readable surface index |
| 7b0e4abd16 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(socks5): deliver partial response payloads promptly and release terminal sockets (#7662) |
| 7b13e38206 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(cli): report an unclean prior proxy exit instead of a silent outage (#2861) |
| 7b1ac51eb8 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(container): persist Codex home separately [skip ci] |
| 7b377ce569 | 2026-08-11 | MERGE | REJECT:refactor | - | opencodex_13 | Merge pull request #1427 from lidge-jun/agent/fix-wsl-service-home |
| 7b454645f2 | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): lock dev2-go rebase + residual Go port roadmap |
| 7b4b3958d1 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(link): a refused Child disconnect rolls back, Codex-edited config.toml no longer blocks it, desktop refusa |
| 7b514759e2 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(link): follow up orphan-token and client_state_changed reviews (#8243) (#8256) |
| 7b53e0087e | 2026-07-01 | CODE | REJECT:ui-only | - | opencodex_13 | feat(gui): add cyberpunk routing mockup |
| 7b57b25a7d | 2026-07-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(claude): systemEnv defaults to OFF + enable warning popup |
| 7b6f4f4eca | 2026-08-01 | MERGE | REJECT:refactor | - | opencodex_13 | Merge pull request #813 from Wibias/fix/ci-windows-no-isolate |
| 7b6ff430cf | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(storage): hold mutation slot until worker join completes |
| 7b7648e17a | 2026-09-15 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): plan godfile round2 decomposition and file-size ratchet |
| 7b875559dd | 2026-09-29 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(cli): describe the Windows priority boost as best-effort |
| 7b9dd62e30 | 2026-08-22 | DOCS | REJECT:docs-only | - | opencodex_13 | devlog: release-readiness unit (inventory, risk matrix, lock) + probe corrections and 300/310 docs |
| 7ba65f41e7 | 2026-07-17 | CODE | REJECT:ui-only | - | opencodex_13 | feat(gui): provider workspace data helpers with three-tier classification (pr139 rebuild WP030) |
| 7ba7cfdd90 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(devin): report the context windows Cognition actually serves (#4323) |
| 7baffd64eb | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(go/server): rebuild an empty completed output from the items already sent |
| 7bb4baf9a0 | 2026-07-26 | CODE | REJECT:product-feature | - | opencodex_13 | feat(go): harden Claude Desktop parity |
| 7bc6647b6d | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): record the docs and skill unit (PR5) |
| 7bc9a2a733 | 2026-07-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | clarify doctor proxy env diagnostics (#60) |
| 7bcd99276f | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(sse): accept unspaced `data:` fields across six parsers (#1170) |
| 7bdc8f86cd | 2026-08-13 | MERGE | REJECT:refactor | - | opencodex_13 | Merge dev: add source install instructions (curl) for macOS/Linux and Windows |
| 7bee15ff83 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(claude): reach plain claude launches when auth mode is auto |
| 7bf28233df | 2026-08-28 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): clisu-oracle dogfood record — full connect lifecycle proven live |
| 7bfcec4041 | 2026-08-20 | CODE | REJECT:test-only | - | opencodex_13 | test(ws-upstream): prove the rewrite chain through handleResponses, not the factory |
| 7c0ffecc0f | 2026-09-21 | CODE | REJECT:product-feature | - | opencodex_13 | feat(desktop): generate every app icon from one SVG source (#5329) |
| 7c23b5a93c | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(service): bake outbound proxy env into installed service definitions |
| 7c59baf959 | 2026-10-03 | MERGE | REJECT:refactor | - | opencodex_13 | Merge pull request #6495 from lidge-jun/codex/train-windows-test-lifecycle |
| 7c6fc74ae4 | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_13 | test(windows): budget quota restart process startup [skip ci] |
| 7c74e0a22e | 2026-07-27 | CODE | COVERED | node-path-host-delimiter | coordinator | fix(claude): resolve Desktop 3P paths by target platform |
| 7c78c5b813 | 2026-07-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | responses: v1-surface ultra delegation prompt + encrypted-slot sanitizer for native children |
| 7c80ffb91a | 2026-08-13 | CODE | REJECT:test-only | - | opencodex_13 | test(codex): address websocket relay review |
| 7c8e9619d2 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(xai): seed Responses tool-result adjacency for interrupted Codex threads (#4871) |
| 7c9b10b7df | 2026-09-13 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): fold the wp1 audit findings into the Muse device plan |
| 7ca00ffe7c | 2026-09-13 | CODE | REJECT:product-feature | - | opencodex_13 | feat(xai): classify Grok OAuth service tier per model and relay the tier echo (#4431) |
| 7cb15bff4e | 2026-07-28 | DUP | DUP | 461de39615 | patch-id | chore: stop tracking local agent session state (#567) |
| 7cccab33ca | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(dashboard): guide hub pairing without restarting healthy clients |
| 7ce68d1035 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(update): allow npm below trusted cwd ancestors |
| 7cf1b7624a | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(cli): guard standalone update restart with exact replacement verification (#6556) |
| 7d280d6530 | 2026-09-13 | CODE | REJECT:test-only | - | opencodex_13 | test(server): stop reading a pure delegation guard as an unresolved route |
| 7d3daace33 | 2026-07-25 | CODE | REJECT:product-feature | - | opencodex_13 | feat(go): port portable lib utilities |
| 7d49790ee1 | 2026-08-27 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): record the status/created_at asymmetry found at the L3 audit |
| 7d4ac11212 | 2026-08-15 | CODE | REJECT:product-feature | - | opencodex_13 | feat(i18n): add complete French localization (#1733) |
| 7d503b897f | 2026-09-27 | CODE | REJECT:test-only | - | opencodex_13 | test(windows): observe recycled sibling process exit (#5997) |
| 7d5fbafcb6 | 2026-08-26 | CODE | REJECT:ui-only | - | opencodex_13 | fix(gui): make the preset picker disabled state real, and close it on choose |
| 7d6b5b4a88 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | docs(remote-hub): ocx service restart now restarts a healthy launchd job |
| 7d785980ee | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(claude): label alias tier slots in /model; count Anthropic cache tokens as input (#6950) |
| 7d8c2eafa6 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): absorb audit r1 FAIL — six findings, all verified, all accepted |
| 7d9de0d895 | 2026-11-19 | CODE | REJECT:product-feature | - | opencodex_13 | feat(routing): add reset-near-weighted account pool strategy (#8180) |
| 7dc2405461 | 2026-09-09 | CODE | REJECT:test-only | - | opencodex_13 | test(stop): exercise parent restoration through the real CLI module graph |
| 7dd1db22ac | 2026-09-23 | CODE | REJECT:test-only | - | opencodex_13 | fix(tests): bundle lane A — test hygiene, desktop restart guard and README inventory counts (#5672) |
| 7dd89bed19 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(update): name a witnessless update marker and its recovery on refusal (#8541) |
| 7dda9028ad | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(codex): address review findings on failure wording, path redaction, junctions |
| 7de9149183 | 2026-11-30 | CODE | REJECT:product-feature | - | opencodex_13 | feat(agy-acp): named accounts, live ACP model discovery, and per-model reasoning levels (carry #9166 #9167 #91 |
| 7defec1117 | 2026-07-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | feat: anthropic image guard/normalize, kiro image retry, claude authMode proxy, GUI model info improvements |
| 7dfc1412b4 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(runtime): scope server children's transpiler cache and keep scoping idempotent (#7364) |
| 7e041d7b65 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(auth): stop management ACL timeout tests from poisoning startServer |
| 7e1a6212d5 | 2026-07-20 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): wrap-up plan for devlog-lane finish + PR/issue triage + main/preview prep |
| 7e2343326a | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | docs(structure): split byte accounting out of the Responses transport doc [skip ci] |
| 7e3cefd162 | 2026-11-13 | CODE | REJECT:product-feature | - | opencodex_13 | feat(link): the Home accepts the Responses WebSocket over a Remote Link, behind a closed release gate (#8593) |
| 7e3f5b9c96 | 2026-08-07 | CODE | REJECT:product-feature | - | opencodex_13 | feat(server): optional unauthenticated loopback listener for direct-spawn Codex (#1102) |
| 7e63d2e0aa | 2026-07-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | feat: add alibaba-token-plan-intl provider for international token plan |
| 7e679c545c | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(plan): diff-level roadmap for the client-integration toggle |
| 7e7468af0d | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(web-search): budget batched results per query so none are dropped (#6638) |
| 7e7c7cb7f0 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(context): validate own remembered selections and cover lifecycle edges |
| 7e7e782660 | 2026-08-02 | CODE | REJECT:ui-only | - | opencodex_13 | fix(gui): align routing copy with persisted strategy |
| 7e83855699 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): fold the plan audit back into the model UX roadmap |
| 7e86ac28b7 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(bridge): keep compaction suppression and terminal status in agreement |
| 7e877c4d70 | 2026-08-07 | CODE | REJECT:test-only | - | opencodex_13 | test(probe): skip dangling-plist symlink test when symlinks are unavailable |
| 7e8b300604 | 2026-08-17 | CODE | REJECT:product-feature | - | opencodex_13 | feat(fastwire): separate Fast capability from caller-tier forwarding |
| 7e95fc6f44 | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(probe): an unaskable WinSW query with no assets on disk is absence |
| 7eab2439c1 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(windows): recover interrupted Codex CLI child publication (#7909) |
| 7ebcbb4d74 | 2026-11-20 | CODE | REJECT:test-only | - | opencodex_13 | test(update): classify the managed-release launch-context read in the update lint (#8962) |
| 7eddfb3eb4 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(responses): expose continuation spill write health (carry of #3525) (#3542) |
| 7ef3f67452 | 2026-09-17 | CODE | REJECT:test-only | - | opencodex_13 | test: assert these contracts by behaviour instead of by source shape (#4846) |
| 7efb6e8428 | 2026-08-04 | CODE | REJECT:product-feature | - | opencodex_13 | feat(control-plane): add indexed cursor-paginated request history (RI-02) |
| 7f0c0679d1 | 2026-07-30 | CODE | REJECT:product-feature | - | opencodex_13 | feat(go/storage): snapshot satellite rows before a cleanup deletes them |
| 7f18569eaa | 2026-08-05 | CODE | REJECT:repo-specific | - | opencodex_13 | fix(ci): drop the Windows leg from the release gate |
| 7f34fc02ec | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(proxy): harden Retry-After client vs cooldown split |
| 7f3f3689a3 | 2026-10-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(lifecycle): retryable restart-drain code and quiet journal no-op recovery (#6686) |
| 7f5f9c92b2 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(codex): reject profile FIFOs without blocking |
| 7f60c12bd7 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(link): skip creating an absent initial selection on disconnect (#8989) |
| 7f642e30e8 | 2026-10-09 | CODE | REJECT:test-only | - | opencodex_13 | fix(test): keep test processes out of the real Claude config directory (#6835) |
| 7f7abdb484 | 2026-06-24 | DOCS | REJECT:docs-only | - | opencodex_13 | docs: summarize codex auth verification results |
| 7f8d5380bf | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(desktop,cli): bundle lane G — sidecar signing, restart warning, probe ceilings, hidden autostart, mise upd |
| 7f97c4c278 | 2026-07-26 | CODE | REJECT:product-feature | - | opencodex_13 | feat(go): complete Claude outbound policy |
| 7fa29759e1 | 2026-08-01 | CODE | REJECT:refactor | - | opencodex_13 | refactor(update): drop unused post-update bind wait helper |
| 7fd629f746 | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(grok): normalize integral Responses timestamps (#5071) |
| 7fda2c5244 | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(lab): sanitize provider text before it reaches persisted evidence |
| 7fdb2cb8e7 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | docs-site: split configuration and CLI references into domain subpages, restructure sub-agent guide, dedupe co |
| 7fe4e767f4 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(codex): report the pin routing will release instead of a bare accepted 200 (#4521) (#4970) |
| 7fead8d10b | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(desktop): give the widget an entry point and sign it at release time (#5339) |
| 7ff8d07dae | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(service): make macOS repair verify, roll back, and stop evicting healthy jobs |
| 8004975d12 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(oauth): register legacy recovery backups for owned cleanup (#4572) |
| 800aa98da9 | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_13 | test(go): cover continuation parity verdict |
| 800ec754e1 | 2026-07-24 | CODE | REJECT:product-feature | - | opencodex_13 | feat(go): WP08 OAuth + credential store + token guardian |
| 8026405d9a | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | wp7: report the actual reason a proxy refused to stop (#4067) |
| 802f9b45aa | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): integration results — dev pushed, CI green, 5 issues closed |
| 8034cd7c06 | 2026-08-05 | CODE | REJECT:release-ci | - | opencodex_13 | fix(ci): shard the Windows leg like the Linux legs |
| 805660e176 | 2026-09-05 | CODE | REJECT:refactor | - | opencodex_13 | refactor(codex): extract encoding, revision, paths, and TOML leaves from prompt-layers (split S10 L1/2) |
| 805e28fc07 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(go): deliver Anthropic outcomes to the pool and port the session key |
| 8066099651 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(codex): list pool accounts without a native home and expose safe slot identity metadata (#7551) |
| 8066328f9b | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(claude): verify Desktop backup and optional metadata reads (carry #7084) (#7129) |
| 808b3dca3f | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(docker): validate copied compatibility snapshot bytes (#3619) |
| 8091f2ea0b | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(storage): bound the cold Codex log inspection and surface when it is skipped (#2605) (#2627) |
| 80940782c5 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(codex): bind catalog writes to home ownership and intent |
| 80ac900f48 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): triage matrix classifying all 37 issues and 32 PRs |
| 80c49cfbf3 | 2026-08-03 | CODE | REJECT:test-only | - | opencodex_13 | test(storage): budget the two cleanup-mode tests on loaded Windows runners |
| 80e251a4db | 2026-08-28 | CODE | COVERED | fsync-readonly-handle-eperm | opencodex_13 | fix(codex): fsync coordinator adoption files with a writable handle (#2815) |
| 80e8952357 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(link): restore Child file integrations before shutdown on Windows (#8937) |
| 810fa1152d | 2026-07-07 | CODE | REJECT:test-only | - | opencodex_13 | fix(tests): explicit timeouts for Windows-CI-slow sqlite and child-spawn suites |
| 8119b3c129 | 2026-08-15 | CODE | REJECT:product-feature | - | opencodex_13 | feat(models): per-custom-model reasoning effort in the Models dashboard |
| 81236807f8 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(antigravity): parameterize authMethod and drop undocumented PI_AI env var |
| 8131535cdd | 2026-10-29 | CODE | REJECT:test-only | - | opencodex_13 | test(claude): give native passthrough success paths the internal header deadline (#7951) |
| 8142a85d30 | 2026-09-11 | CODE | REJECT:test-only | - | opencodex_13 | test(cli,service): pin the review-round refusals and the admin-collision state |
| 8143cc0537 | 2026-10-30 | DOCS | REJECT:docs-only | - | opencodex_13 | build(deps): bump rustls from 0.23.45 to 0.23.46 in /desktop/src-tauri (#7942) |
| 8145d52f90 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(responses): enforce required tools in native combo streams (#7831) |
| 81474259ef | 2026-08-23 | CODE | REJECT:refactor | - | opencodex_13 | refactor(codex): centralize history manifest contract (#2437) |
| 81518016b5 | 2026-07-31 | CODE | REJECT:repo-specific | - | opencodex_13 | fix(ci): soft-fail OpenAI-tier backup ACL harden on Windows |
| 815897f161 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(go/cli): let a pool account be deleted after its credential is gone |
| 815a38c1e7 | 2026-08-26 | DOCS | REJECT:docs-only | - | opencodex_13 | devlog: backlog triage - 18 stale PRs and 21 open issues (260826) (#2658) |
| 815af90464 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(providers): refresh dated Token Plan catalogue and metadata (#7555) |
| 815b1f609f | 2026-10-04 | CODE | REJECT:product-feature | - | opencodex_13 | feat(service): name the holder when the runtime mutation lease is busy (#6512) |
| 81645d5e8d | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(go): promote cli to S3 all packages activation locked |
| 816e84b1df | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(combo): reject buffered required-tool false successes (#7741) |
| 81710143e9 | 2026-09-05 | CODE | REJECT:refactor | - | opencodex_13 | refactor(server): isolate the shell-hook side of system-env (split S09 L1/3) |
| 8178745ba4 | 2026-10-28 | CODE | REJECT:product-feature | - | opencodex_13 | feat(codex): add proof-bound Windows CLI update planning (#7596) |
| 8182562648 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(claude-intercept): authenticate local proxy clients (#5757) |
| 8182735193 | 2026-07-29 | CODE | REJECT:product-feature | - | opencodex_13 | feat(go/cli): serve the derived startup health instead of a liveness ping |
| 818bf26a34 | 2026-07-26 | CODE | REJECT:product-feature | - | opencodex_13 | feat(go): harden Grok fence restoration |
| 81a1fc1cc4 | 2026-09-03 | CODE | REJECT:ui-only | - | opencodex_13 | feat(gui): give both Meta providers their brand mark (#3338) |
| 81a6a9560c | 2026-07-26 | CODE | REJECT:repo-specific | - | opencodex_13 | fix(grok): send native context windows so Sol stops reporting 200k |
| 81ada7cd09 | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(codex): restore an unprobeable launcher on shim rollback (#1625) |
| 81aea0f043 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix: integrate six proxy reliability fixes in batch 9C (#5987) |
| 81ce59591c | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(update): keep Codex routing for the restarted proxy during an update (#7747) |
| 81f3f689af | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_13 | test(tray): budget the socket-inheritance proof for what it actually does |
| 820186fe65 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(link): report native decision failures with publication evidence |
| 820fd8c749 | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix: treat unknown codex quota conservatively |
| 823f65eb07 | 2026-09-18 | CODE | REJECT:product-feature | - | opencodex_13 | feat(claude): opt-in ENABLE_TOOL_SEARCH injection for launched Claude Code sessions (#5029) |
| 824a7affdb | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(claude): detect Windows Desktop policy conflicts (#2924) |
| 8258ef8075 | 2026-09-27 | CODE | REJECT:test-only | - | opencodex_13 | test(update): run the Linux mise launcher cases on POSIX hosts only (#5957) |
| 829a18ba94 | 2026-10-05 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): close the CLI update restart unit with its delivery outcome (#6595) |
| 82a47dbe5f | 2026-07-26 | CODE | REJECT:product-feature | - | opencodex_13 | feat(minimax): support split reasoning and adaptive thinking (#431) |
| 82a4955196 | 2026-10-01 | CODE | REJECT:test-only | - | opencodex_13 | test(anthropic): follow the renamed refusal rotators in source oracles (#6349) |
| 82acf305e7 | 2026-08-20 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): record the preview publish and the two runner-bound CI failures |
| 82bf76a97c | 2026-09-13 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): plan the Meta Muse 64-char tool-name alias unit (#4410) |
| 82dbb1a3a7 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(codex): adopt pre-substrate homes into coordinator (#2612) |
| 82fbe0797f | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(update): never kill arbitrary ocx listeners during port reclaim |
| 82fcb62b09 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | docs(devlog): record open bug issue/PR triage for 2026-08-13 |
| 83062fcf7c | 2026-10-28 | CODE | REJECT:test-only | - | opencodex_13 | test: expose Windows recovery proof state and drain failed fixtures (#7902) |
| 8308c9ff00 | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(lab): correct CL-03 focused test totals |
| 830cf7b51b | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(structure): reverse the Claude Desktop path claim and document both sidecar backends |
| 831283d061 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(kiro): never split a surrogate pair at the instruction budget |
| 831810c136 | 2026-08-22 | CODE | REJECT:product-feature | - | opencodex_13 | feat(cursor): expose the Opus Fast families with live-verified effort tiers |
| 831d14f719 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(route-to): save Children's defaults before Home-only integration writes and record Aside and restore decis |
| 832c07d1fd | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_13 | fix(test): fake codex app-server exits when its parent dies (leak fix) (#1035) |
| 833406628c | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(catalog): custom model rows inherit provider reasoning metadata |
| 833419d7cd | 2026-06-29 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(kiro): plan model catalog resolver |
| 833a804997 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(launcher): enforce the pinned Bun patch floor for PATH fallback (#7734) |
| 834e86ab89 | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(combos): hop on a definite zero-output context overflow (#4659) [skip ci] |
| 835a82785c | 2026-08-07 | CODE | REJECT:test-only | - | opencodex_13 | test(server): exercise the loopback listener over real sockets, and reserve its port |
| 835f064610 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(go/oauth): keep a pristine copy before migrating a legacy credential store |
| 836511b9c4 | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(lib): bound the root workflow ceilings by a window instead of a lifetime (#4546) (#4654) |
| 8369eb949f | 2026-08-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(providers): normalize GitHub Copilot Responses streams |
| 836de2987a | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): fold A-gate blockers (CatalogModel/RawEntry, isShadowSourceModel, safeConfigDTO anchors) into 01 |
| 837189646f | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(fab00): architecture, contracts, state machines, threat model, conformance |
| 83838e7fab | 2026-09-02 | CODE | REJECT:product-feature | - | opencodex_13 | feat(cursor): let the Codex Fast toggle reach Cursor's fast variant (#3225) |
| 838af40f1b | 2026-09-20 | CODE | REJECT:product-feature | - | opencodex_13 | feat(registry): derive selector decode hints from a classified registry (#5177) |
| 83a21cc71f | 2026-08-07 | CODE | NEW | schtasks-xml-output-encoding #66 | coordinator | fix(probe): address CodeRabbit findings on winsw, raw schtasks, and chains |
| 83af6f92f5 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(link): keep retrying failed Home tunnels, report Child link readiness, record tunnel diagnostics (#7560) |
| 83bf0c124b | 2026-10-15 | CODE | REJECT:product-feature | - | opencodex_13 | feat(codex): opt in to remaining included quota (carry #6629) (#7158) |
| 83c9c3e6c6 | 2026-11-09 | CODE | REJECT:product-feature | - | opencodex_13 | feat(link): sync route intent and materialize clients per device (#8274) (#8276) |
| 83ca75f085 | 2026-08-13 | CODE | REJECT:ui-only | - | opencodex_13 | fix(gui): slim Codex Auth account cards to three default rows |
| 83ce2188f6 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_13 | docs(devlog): record the hub local-clients unit (PR3) |
| 83e2275596 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(claude): validate managed Fast bases and bound snapshot lifetime |
| 83f76672c6 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(kimi): report monthly Coding Plan quota (#8077) |
| 8401b68db0 | 2026-09-04 | CODE | REJECT:test-only | - | opencodex_13 | fix(tests): repair two dev regressions from the 260904 merge train (#3439) |
| 8417b00e81 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | docs(structure): register Claude 1P remote test layout, skill surface, and contract doc |
| 8427efe6e8 | 2026-08-30 | CODE | REF | split-n-leaves-cr #76 | coordinator | fix(adapters): classify failed exec wrappers by forward scan, not backtracking (#2945) |
| 84311893a5 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(cli): explain Codex shim overlay migration and activation in status and doctor (#6607) |
| 843e7fd534 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(codex): validate shim installs before commit |
| 844885ab1f | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_13 | fix(xai): stop advertising text.verbosity, including on combo and live-discovered rows (rebase of #2503) (#257 |
| 84532ebe0b | 2026-07-26 | CODE | REJECT:refactor | - | opencodex_13 | refactor(gui): react-doctor cleanup for Codex accounts |
| 846dfadf7a | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | provider: seed GLM-5.3-Flash on the BigModel Responses preset |
| 847c63f8e7 | 2026-08-11 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(devlog): plan the seven paired bug-fix landings |
| 84897204d3 | 2026-08-01 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(sweep): reconcile every keyed store against the live topology |
| 848a66d159 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix: gate root skip-permissions bypass and ship the auto-review model override (#1688 #1225) (#2631) |
| 84959de391 | 2026-07-29 | CODE | REJECT:test-only | - | opencodex_14 | test(go/server): pin the loopback trust differential against the oracle |
| 84ac7f1b54 | 2026-07-28 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(plan): close 4 audit rounds on the Go-port parity roadmap |
| 84ade0f155 | 2026-08-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(codex): keep oversized Responses turns off the WS transport (#2473) |
| 84b9e88286 | 2026-10-10 | CODE | COVERED | session-path-stale | coordinator | fix(desktop): judge machine-path-conflict from a fresh logon PATH (#6888) |
| 84cef2f16c | 2026-07-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(google): list Generative Language models via x-goog-api-key + /v1beta |
| 84d5523a9a | 2026-08-21 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(web-search): exa executor and the non-LLM search lane (#2188 L9) (#2245) |
| 84d601f934 | 2026-07-12 | CODE | REJECT:test-only | - | opencodex_14 | test: stabilize Windows integration fixtures |
| 84ee2e2844 | 2026-08-22 | MERGE | REJECT:refactor | - | opencodex_14 | Merge pull request #2382 from lidge-jun/codex/wp4-windows-picker |
| 84efd2460e | 2026-08-03 | CODE | REJECT:test-only | - | opencodex_14 | test(gui): poll the visibility catch-up with >= instead of exact equality |
| 84f6db7837 | 2026-06-29 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(codex-plugins): close secret-leak and malformed-entry gaps |
| 85030c7dea | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_14 | ci: raise Windows Cross-platform job timeout to 30m |
| 850affb646 | 2026-08-03 | CODE | REJECT:test-only | - | opencodex_14 | ci: shard the suite on Linux and move Windows to the shipping boundary |
| 850c62531a | 2026-08-05 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(routing): address CodeRabbit review on quota evidence (RI-07) |
| 851b1ec168 | 2026-11-11 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(combo): continue reasoning effort fallback (#8173) |
| 852bc147b6 | 2026-11-11 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(service): keep health probes responsive under contention (#8456) |
| 853508eb62 | 2026-10-30 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(windows): snapshot ACL failure diagnostics (#7970) |
| 855ed7a507 | 2026-07-28 | CODE | REJECT:ui-only | - | opencodex_14 | chore(gui): React Doctor 100, 0.9.2 pin, block findings (#589) |
| 856b37cfae | 2026-08-02 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(codex): procfs absence and owner-verification gaps are enumeration failures (#857) |
| 85726d5709 | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(catalog): include native OpenAI slugs in combo member resolution (issue #268) |
| 858e15e7fe | 2026-09-16 | MERGE | REJECT:refactor | - | opencodex_14 | Merge dev into the win1 layer for the Windows desktop-restart fix [skip ci] |
| 858ea8d88d | 2026-11-16 | CODE | COVERED | unlink-while-open-ebusy | opencodex_14 | fix(test-lock): finish a decided stale retirement through transient rename refusals (#8823) |
| 858f14f596 | 2026-07-02 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(lifecycle): loop 8 — adversarial-review findings on loops 6-7 |
| 8590a5e01a | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(go/cli): use the oracle's exact null-row message, and ignore go/ocx |
| 85a5706a6a | 2026-08-19 | CODE | REF | redirected-ps-output-mojibake #66 | coordinator | fix(tray): decode reg.exe output as console text, not UTF-8 |
| 85b9c58e33 | 2026-12-04 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(link): prove macOS tunnel ownership from the kernel TCP table (#9319) |
| 85d40ca350 | 2026-09-03 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(usage): aggregate complete ledger incrementally (#3270) |
| 85fbba8817 | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_14 | test(link): record the attested digest of the pinned Codex for the link WebSocket release gate (#8668) |
| 861988ef91 | 2026-09-16 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(responses): read the native Codex catalog key for generated windows [skip ci] |
| 861b99adc0 | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(claude): production hardening — 2 BLOCKERs + 8 MAJORs from sol gap audit |
| 862b8f1c80 | 2026-10-11 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(cli): harden hub disable, log filters and service startup diagnostics (#6954) |
| 863a88ea3c | 2026-08-28 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(connect): persist fail-closed client ownership |
| 8640c2f30e | 2026-10-18 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(messaging): add explicit enrolled Codex SSH peers (#6891) |
| 864108e760 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(link): warn once when a draining stop holds the lifecycle queue on an exit never seen, and finish the drai |
| 865082b4de | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(responses): recover encrypted agent tasks on mid-thread model switches |
| 865a36ef04 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(claude): keep proxy admission keys out of subscription launches (carry of #3148) (#3182) |
| 866073e99e | 2026-08-27 | CODE | REJECT:test-only | - | opencodex_14 | test(providers): move two stale allowlist counts to what the registry serves |
| 866683a46a | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(go/config): a blank hostname must not cost the user their configuration |
| 86691c76ca | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(registry): add modelResponsesTerminalRepair for muse-spark on OpenCode gateways (#5240) |
| 867dcb7061 | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_14 | test(windows): reserve spawn time for profile readiness [skip ci] |
| 868eb00bca | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(go/cli): reproduce the oracle's config key order and schema defaults |
| 86a3dc145d | 2026-07-29 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(go/management): saving settings answers with the recomputed startup health |
| 86a82246b8 | 2026-08-01 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(fin): close the DeepSeek Responses wire unit |
| 86ac102611 | 2026-09-29 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(devlog): record the 2.71.0 release (#6229) |
| 86b3613a2b | 2026-09-12 | CODE | REJECT:test-only | - | opencodex_14 | test(providers): pin the rebuild contract and the Responses core path |
| 86b72a689c | 2026-10-31 | CODE | REJECT:repo-specific | - | opencodex_14 | fix: compare file identity with bigint stat (#8019) |
| 86be8805c8 | 2026-11-14 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(link): an explicit route may name its SSH identity file (link.route/2) (#8714) |
| 86cc5b44cf | 2026-10-09 | CODE | COVERED | unlink-while-open-ebusy | coordinator | fix(test): drain ACL work and close history before Windows fixture removal (#6797) |
| 86da613586 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(codex): keep native main available after keyring migration (#7774) |
| 86e382dffb | 2026-08-07 | CODE | REJECT:ui-only | - | opencodex_14 | fix(gui): restore React Fast Refresh and split documented-limits logic |
| 870a2adb6e | 2026-08-31 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(release): repair dev version line and open future bumps as PRs (#3013) |
| 870f39e75e | 2026-09-28 | CODE | REJECT:test-only | - | opencodex_14 | test(proxy): skip case-distinct bypass cases on Windows (#6134) |
| 871662932b | 2026-08-11 | CODE | REJECT:repo-specific | - | opencodex_14 | docs(providers): table-safe Kiro install pipes in translations; fix live-test account read (follow-up to #1397 |
| 871e96f47d | 2026-08-01 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(ci): skip bun --isolate on macOS to avoid Bun 1.3.14 segfault |
| 872b945499 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(two-plane): add client machine and hub GUI planes |
| 872c5268a5 | 2026-08-13 | DOCS | REJECT:test-only | - | opencodex_14 | docs(readme): add source install instructions for macOS/Linux and Windows |
| 872ea9ec29 | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_14 | test(codex): the admission fixtures still described the old contract |
| 873ec9b3b8 | 2026-11-14 | CODE | REJECT:test-only | - | opencodex_14 | test(link): a POSIX identity-file check on Windows metadata refuses, as it must (#8724) |
| 87447a7d48 | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(openai): drop tool-schema patterns Python re cannot compile |
| 87550774de | 2026-09-25 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(tray): let Windows tray probes run when CODEX_HOME does not exist yet (#5769) |
| 8756daa55c | 2026-07-26 | DUP | DUP | 0ebb8fceba | patch-id | chore: untrack .codexclaw goalplan artifacts |
| 875bb70c33 | 2026-08-14 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(antigravity): switch User-Agent to IDE family to ungate gemini-3.7-flash |
| 876dc25011 | 2026-09-15 | CODE | COVERED | path-case-sensitive-map | coordinator | fix(codex): normalize both Windows membership separators |
| 878d986e06 | 2026-08-29 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(windows): scope scheduler ownership by home (#2857) |
| 878f754170 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(models): add Muse Spark 1.3 on the 1.2 spec (#3317) |
| 87986100cc | 2026-08-03 | DUP | DUP | 66210e6b0b | patch-id | docs(fab00): fix mojibake/encoding (normalize all output to pure ASCII); correct spike-a evidence refs |
| 879d7487d7 | 2026-09-02 | CODE | REJECT:ui-only | - | opencodex_14 | feat(gui): Cursor integration tab, overview card, DSH label (#3248) |
| 87afa8601f | 2026-09-28 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(devlog): record release train 4 bug hardening lane |
| 87b685d8ac | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(provider): add official CodeBuddy Global and CN providers |
| 87bc4ed9a5 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(plan): stop treating markdown bodies as the executable artifact |
| 87bee294a3 | 2026-09-26 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(server): stop dashboard routes from blocking the proxy on Windows probes (#5886) |
| 87d0b15fdf | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(hardening): WP3 google family — loud auth/envelope failures, AI Studio model refresh |
| 87e005f93c | 2026-11-11 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(link): show Child version, install kind and catalog freshness; ocx link check (#8508) |
| 87e182f110 | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(claude): record why a native passthrough failed in its request-log row (#6330) |
| 87e1d000b6 | 2026-07-07 | CODE | REJECT:refactor | - | opencodex_14 | refactor(server): split index.ts into responsibility modules |
| 87e3ff9f63 | 2026-08-11 | CODE | REJECT:refactor | - | opencodex_14 | refactor(cli): move CLI head dispatch into src/cli/root.ts (#1444) |
| 87e6dc0d9b | 2026-10-06 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(cli): let ocx ensure wait for a slow cold start while its child lives (#6681) |
| 87ed40977a | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(integrations): test the native-restore thesis against the code, not the prior plan |
| 87edd827bc | 2026-11-20 | CODE | REJECT:test-only | - | opencodex_14 | test(claude): inject NSS stat failures across platforms (#8963) |
| 87f7f970bc | 2026-08-18 | MERGE | REJECT:refactor | - | opencodex_14 | Merge pull request #1961 from lidge-jun/codex/wave5-shim-env-helper |
| 87fe2aa919 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(go): activate Claude auth resolution |
| 8804bc3fa5 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(go/cli): re-serialize JSONL rows instead of echoing server bytes |
| 88050b4476 | 2026-06-20 | CODE | COVERED | native-stderr-errorrecord | coordinator | [agent] fix: center-align README tagline + fix Windows CI schtasks query exit code |
| 8833b040e3 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(runtime): bound overflow parsing and batch replay scrubs (#7020) |
| 883bf0fd7d | 2026-11-07 | CODE | REJECT:repo-specific | - | opencodex_14 | Clarify Desktop startup safety and mask OAuth account labels (#8271) |
| 8845f63cc5 | 2026-09-12 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(codex): exclude unknown capacity scope and report insufficient evidence |
| 8860964a48 | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_14 | test(catalog): budget the K-owner file and reap children before teardown (Windows stack 3/3) (#3550) |
| 888e434fa3 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(storage): address CodeRabbit review on cleanup APIs and i18n |
| 88aa0fce78 | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(claude): roster agent injection — dispatch any routed model as a subagent_type |
| 88b7cc0578 | 2026-08-24 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(combos): fail over zero-output stream failures, recording each terminal once (#2449) |
| 88b9da8c51 | 2026-09-25 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(link): join a Home from a standalone Child dashboard (#5818) |
| 88be06fd55 | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(combos): derive catalog capabilities from every member |
| 88c4275229 | 2026-09-02 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(combo): adapt reasoning effort to target capabilities (#2731) (#3190) |
| 88c4f1561a | 2026-08-20 | CODE | NEW | node-access-x-ok-windows #69 | coordinator | fix(ci): stop the Windows leg from truncating and mismeasuring its own shards |
| 88c5cba462 | 2026-08-09 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(lab): harden sensitive purge defaults and durability reporting |
| 88cba663d3 | 2026-07-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(opencode-free): avoid persisting registry-only auth headers |
| 88de3762fd | 2026-10-30 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(ci): distinguish install failures from owned deadlines (#7977) |
| 88eac5dda2 | 2026-09-21 | CODE | REJECT:repo-specific | - | opencodex_14 | Desktop shell: one exit path, one startup surface and a real tray probe (#5384) |
| 890eb6d660 | 2026-09-28 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(catalog): carry the main account's model availability prompt onto native rows (#6117) |
| 891ff60400 | 2026-09-23 | CODE | REJECT:release-ci | - | opencodex_14 | ci: bundle review-gate hardening, release-gates lane and sandbox teardown (#5483, #5549) (#5597) |
| 8946a10261 | 2026-08-15 | CODE | COVERED | homedir-escapes-test-sandbox | coordinator | fix(tests): give the Windows test sandbox a real profile shape |
| 8949c49406 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(deps): clear the two high advisories blocking the release audit |
| 895a859893 | 2026-11-04 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(messages): normalize Messages error responses and Anthropic headers (#8153) |
| 895b0f4f6f | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(devlog): 260726 PR close/rework 로드맵 — 11문서 diff-level 계약 |
| 89931a157c | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(web-search): carry raw reasoning into the replayed web_search turn |
| 89a21bf768 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(doctor): add unified Claude Desktop / CLI 1P & SSH Remote diagnostics |
| 89aa88031a | 2026-09-25 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(link): add the key-authenticated hub-link listener (#5798) |
| 89ae572f2d | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(config): guard first writes beneath symlinked parent dirs |
| 89cad95b6f | 2026-10-08 | CODE | REJECT:ui-only | - | opencodex_14 | docs-site: mobile homepage polish, persistent GitHub link and star count (#6753) |
| 89cc22bf7a | 2026-07-28 | CODE | REJECT:test-only | - | opencodex_14 | test(go): stop asserting a backup config show never writes |
| 89cf04f212 | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(codex): stop reporting every convergence failure as a disk failure |
| 89db85ff05 | 2026-10-02 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(service): bound every Windows manager command the guarded stop depends on (#6403) |
| 89fbd6f896 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(openrouter): enable Fast on the OpenAI-backed slugs, without route pinning |
| 89fe18acd6 | 2026-11-07 | CODE | REJECT:repo-specific | - | opencodex_14 | Measure overflow config and cleanup phases |
| 8a0709790d | 2026-09-13 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(devlog): open the god-file round 1 unit [skip ci] |
| 8a0de6c44f | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(agents): keep ChatGPT-native models on v1 when catalog is v2 (#1728) |
| 8a1b01011d | 2026-09-16 | MERGE | REJECT:refactor | - | opencodex_14 | Merge the win2 layer into win3 to carry the dev absorption |
| 8a212aec8f | 2026-11-25 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(oauth): per-account diagnostics with eligibility, refresh outcome and cooldown (#9109) |
| 8a26a79a99 | 2026-09-27 | CODE | REJECT:repo-specific | - | opencodex_14 | fix: integrate merge train round 2 batch 9A (#5984) |
| 8a30fa2a95 | 2026-07-26 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(go): activate update lifecycle policies |
| 8a364c1dcd | 2026-08-02 | CODE | REJECT:test-only | - | opencodex_14 | test(claude): pin the delegated request shape and isolate the registry guard (#859) |
| 8a3a7762fe | 2026-10-02 | CODE | NEW | cmd-date-parentheses-break-block #67 | coordinator | fix(service): tolerate locale dates in Windows service wrappers (carry #6298) (#6391) |
| 8a3be7716c | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(deepseek): restore official V4 Pro availability (#7591) |
| 8a5175f520 | 2026-07-29 | CODE | REJECT:ui-only | - | opencodex_14 | fix(gui): label the memory card for the runtime that answered |
| 8a7d003546 | 2026-09-02 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(devlog): bug-label drawdown campaign record and main->dev regression audit (#3218) |
| 8a8323f788 | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(substrate): observing ENOENT is not the same as having created the file |
| 8a857dff89 | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_14 | test(codex): pin the feature-flag delegation boundary |
| 8a9c0efa79 | 2026-08-08 | CODE | REJECT:repo-specific | - | opencodex_14 | Revert "Merge branch 'main' of https://github.com/lidge-jun/opencodex into fab/00-agent-fabric" |
| 8a9ed4d1e6 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_14 | Add Models page screenshot for unknown-window copy |
| 8ac098a2c3 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(catalog): harden alias encoding and gather single-flight identity |
| 8ac597aee2 | 2026-10-15 | CODE | REJECT:test-only | - | opencodex_14 | test(cli): keep audio readiness waits inside their test budget (#7183) |
| 8ad261e000 | 2026-10-01 | CODE | REJECT:ui-only | - | opencodex_14 | fix(gui): bridge quota popover hover gap and link account management (#6345) |
| 8adda594fd | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(subagents): default roster to the GPT-6 trio (#5640) |
| 8ae52e4291 | 2026-07-31 | CODE | REJECT:refactor | - | opencodex_14 | refactor(devlog): publish devlog as tracked files and retire the private submodule |
| 8aff79ed29 | 2026-10-04 | MERGE | REJECT:refactor | - | opencodex_14 | Merge pull request #6560 from lidge-jun/codex/next-release-261004-catalog-a3 |
| 8b04e02d1b | 2026-08-01 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(update): skip non-elevated service reinstall after ghost-port reclaim timeout |
| 8b1dcb3685 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(chat): strip replayed reasoning_content from message history for Mistral Chat (#8432) |
| 8b23fe340a | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(claude): rebuild a CLI picker snapshot whose rows no longer decode (#6419) |
| 8b3736779b | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(go/management): stop reporting a saved cleanup policy as a failed save |
| 8b55e44658 | 2026-10-04 | DUP | DUP | 3d7ebe75dc | patch-id | fix(cli): expose nested help and preserve generated option tables |
| 8b562bfc79 | 2026-09-24 | CODE | REJECT:test-only | - | opencodex_14 | test(codex): share one Bun transpiler cache across write-lock children (#5732) |
| 8b6e4542ae | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_14 | test(layout): move providers and codex-integration into tests/<domain>/ (#3497) (#3516) |
| 8b6f161348 | 2026-08-02 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(server): preserve unchanged blocks, order decoder tail, release rewrite budget (#864) |
| 8b6f217cf5 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(devlog): record the v2.25.0 release that 060 only prepared |
| 8b8197dbe2 | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(xai): expose grok-4.20-multi-agent on the Responses lane (carry of #2498) (#2985) |
| 8b8783bdd2 | 2026-09-21 | CODE | COVERED | atomic-rename-loses-to-scanner | opencodex_14 | Close the review findings on runtime ownership: one install-state contract, locked resolution, atomic replace  |
| 8b9347aec0 | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(plan): record the last three, which had three different causes |
| 8b961b198b | 2026-09-05 | CODE | REJECT:ui-only | - | opencodex_14 | feat(gui,docs): explain the admin token where it is asked for (#3493) |
| 8b97812d5b | 2026-06-24 | DOCS | REJECT:docs-only | - | opencodex_14 | docs: plan codex multi-auth security fixes |
| 8bad67c27c | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(go/oauth): cache Anthropic per-account 5-hour quota |
| 8bbfde74e3 | 2026-09-13 | MERGE | REJECT:refactor | - | opencodex_14 | [skip ci] Merge capabilities+dev into 60plus-models-text-only |
| 8bc830a638 | 2026-06-25 | DOCS | REJECT:docs-only | - | opencodex_14 | [agent] docs: register bundled-bun in structure SOT + 320 verification doc |
| 8bc9e4ee22 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | docs: publish the sponsorship rule set (SPONSORS.md + README section) (#3910) |
| 8bdd1ac25b | 2026-11-21 | CODE | REJECT:ui-only | - | opencodex_14 | feat(gui): drop Start at Login from the desktop Getting started and let Home hide it (#9007) |
| 8bde6c4226 | 2026-08-08 | CODE | REJECT:test-only | - | opencodex_14 | test(catalog): pin the custom-provider reasoning-summary opt-in (#1100) |
| 8be812e247 | 2026-11-21 | CODE | REJECT:ui-only | - | opencodex_14 | feat(gui): live quota updates for provider account lists (#8993) |
| 8bfac71466 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(oauth): activate multi-account 429 failover on account presence (#2568d) (#2640) |
| 8bfe0872e7 | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(devlog): correct the modelRecordValue contract and record the four verdicts |
| 8c1294828f | 2026-08-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(clients): add Aside as an export and integration client (#3047) |
| 8c1edce0e5 | 2026-09-12 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(providers): rank API keys by quota headroom |
| 8c3681eb49 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(responses): close the four audit blockers in continuation admission |
| 8c3c349748 | 2026-07-27 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(storage): avoid Windows CI timeouts in cleanup/policy tests |
| 8c3fcddb2e | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(plan): record WP4 release-gate verification receipt |
| 8c450a4aeb | 2026-08-15 | CODE | REJECT:ui-only | - | opencodex_14 | feat(gui): pair stop-proxy with restart-Codex in the sidebar |
| 8c5917448e | 2026-09-17 | CODE | REJECT:release-ci | - | opencodex_14 | ci: fail on the first timeout or Bun crash instead of retrying to green (#4837) |
| 8c6313353f | 2026-06-25 | DOCS | REJECT:docs-only | - | opencodex_14 | [agent] docs: fix 10 audit issues in devlog 290 plan |
| 8c6e2736fe | 2026-10-07 | DUP | DUP | 0cd21698a8 | patch-id | fix(deps): bump @modelcontextprotocol/sdk to 1.31.0 for GHSA-6qxp-vccf-f47h (#6709) |
| 8c6fa8132e | 2026-08-16 | CODE | REJECT:test-only | - | opencodex_14 | test(service): assert the relative sqlite home is actually absolutized |
| 8c7e05dd15 | 2026-09-27 | CODE | REJECT:test-only | - | opencodex_14 | test(compaction): drain fixture state and close routing history (#6057) |
| 8c7f01451e | 2026-09-14 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(codex): hold a bound thread's account for its prompt cache (#4546) (#4580) |
| 8c822dc5da | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(codex): hold selection ownership through dashboard feature toggles (#8009) |
| 8c90026cff | 2026-11-08 | CODE | REJECT:repo-specific | - | opencodex_14 | docs(release): align the contributing guide and resume wording with the merged flow (#8329) |
| 8cab7040a0 | 2026-11-10 | CODE | REJECT:test-only | - | opencodex_14 | test(usage): read the warm base after the stage's work and name a Windows ChangeTime move (#8462) |
| 8caf0a5126 | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(responses): put combo hops and adapter inner retries on the shared send budget (#4546) (#4637) |
| 8cd2f8ab7b | 2026-09-12 | CODE | REJECT:test-only | - | opencodex_14 | test(codex): repair retirement fixtures and attach verified UI evidence |
| 8cf05824db | 2026-11-09 | CODE | REJECT:repo-specific | - | opencodex_14 | chore: remove retired release branch references (#8381) |
| 8cf4e47785 | 2026-08-03 | CODE | REJECT:test-only | - | opencodex_14 | test(config): cover the preserved-destination mirror of the wire-defaults case |
| 8d12a3cb0c | 2026-10-12 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(kiro): keep same-organization users as separate accounts (#6981) |
| 8d1dc1f5d7 | 2026-08-29 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(systemd): support legacy service managers (#2869) |
| 8d290153ec | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(telemetry): opt-in public profile and personal usage rank (#8393) |
| 8d2ccf9a58 | 2026-10-05 | MERGE | REJECT:refactor | - | opencodex_14 | Merge branch 'codex/cli-parity-models-routing' into codex/cli-parity-accounts-settings |
| 8d2dd66398 | 2026-09-02 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(cursor): expose -fast identities to clients without a Fast toggle (#3233) |
| 8d30945d50 | 2026-10-08 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(runtime): ship Bun 1.4.2 and keep the CI test runner on 1.4.0 (#6713) |
| 8d43c92f84 | 2026-11-25 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(service): stop an update wedging on its own teardown receipts (#8960) (#9062) |
| 8d4acc805b | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | Per-provider outbound egress: direct, inherit, HTTP(S) and SOCKS5 per provider (#5289) |
| 8d53c21383 | 2026-09-29 | CODE | REJECT:repo-specific | - | opencodex_14 | feat(command-code): opt-in projectContext envelope for /alpha/generate (carry #4228) (#6190) |
| 8d686743e2 | 2026-06-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(proxy): OAuth passthrough for gpt-*, provider routing, namespaced models |
| 8d69128c24 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(go/images): port the synthetic image tool and hosted-tool detection |
| 8d69372d27 | 2026-07-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(providers): add claude sonnet 5 parity |
| 8d7a35f0ab | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(chat): isolate Anthropic reasoning state from native passthrough (#7504) |
| 8d8561dc97 | 2026-06-25 | CODE | REJECT:release-ci | - | opencodex_14 | ci: add macOS to CI matrix and service lifecycle tests |
| 8d92a696a1 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | feat(copilot): per-model GitHub Copilot context tier (carry #3282) (#6191) |
| 8d9b1ab8b1 | 2026-08-16 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(devlog): make Wave 2 plan diffs executable against real code |
| 8da1d7e4b2 | 2026-08-01 | MERGE | REJECT:refactor | - | opencodex_14 | merge(dev): keep oauth admission gate cleanup with STORE_BUDGET_MS |
| 8db0dd982a | 2026-12-04 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(windows): reserve deadline slack for the pre-update process snapshot |
| 8dc2dea94d | 2026-12-04 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(service): pace a refused service start instead of restarting it every few seconds (#9332) |
| 8dcd1c10e9 | 2026-09-11 | CODE | REJECT:test-only | - | opencodex_14 | test(codex): pin the boot-probe guard by what it wraps, not by adjacency |
| 8dd330a3f5 | 2026-10-26 | CODE | REJECT:repo-specific | - | opencodex_14 | fix(link): preserve literal SSH include names on Bun 1.4.4 (#7629) |
| 8dda936cf8 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_14 | fix(go/cli): canonical array indexes and an oracle-shaped default document |
| 8ddb04689c | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_14 | docs(devlog): wp10 follow-up designs + campaign phase records |
| 8ddf196fef | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_14 | test(storage): budget satellite restore-failure cleanup on Windows |
| 8df7051201 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(cursor): name the invocation inside a replayed tool result (#2900) |
| 8dfb56a144 | 2026-12-07 | MERGE | REJECT:refactor | - | opencodex_15 | Merge o3/carry-9342 into jun/wave-d-o3-windows-link-service |
| 8e08f26f86 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(codex): activate quota from saved deadlines (#6020) |
| 8e0ced368d | 2026-10-04 | CODE | REJECT:docs-only | - | opencodex_15 | docs: bind task acceptance to source and executed evidence |
| 8e18e6018c | 2026-10-26 | CODE | REJECT:test-only | - | opencodex_15 | test(launcher): copy only Node launcher modules into runtime selection fixtures (#7733) |
| 8e199dd30f | 2026-06-19 | DOCS | REJECT:docs-only | - | opencodex_15 | docs: dashboard screenshot hero + collapsible bun-install |
| 8e1fdea1c0 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(security): request-scoped transport pinning and managed-write symlink refusal (#5264) |
| 8e2b2475b6 | 2026-07-24 | CODE | REJECT:test-only | - | opencodex_15 | test(codex): cover bounded pool model retry |
| 8e58c9683d | 2026-10-30 | CODE | REJECT:test-only | - | opencodex_15 | test(cli): name the pinned-port holder when a sibling misses its deadline (#8003) |
| 8e6c99608c | 2026-09-13 | MERGE | REJECT:refactor | - | opencodex_15 | Merge pull request #4498 from lidge-jun/codex/260913-4454-encrypted-agent-message-egress |
| 8eb970d9dc | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(claude): fail native Messages streams that end before message_stop (#7928) |
| 8ec6fdbde2 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(retry): bound context-overflow negation matching (#8980) |
| 8ec9ff2a9e | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(claude): ocx-self pins the picker-saved default model — frontmatter 'inherit' disproven live |
| 8ecf91fc88 | 2026-09-07 | CODE | REJECT:ui-only | - | opencodex_15 | feat(gui): add guarded routed model picker drag ordering [skip ci] |
| 8ef6ad949e | 2026-10-05 | CODE | NEW | bun-windows-deleted-env-stale #65 | coordinator | test(oauth): make the startup-proxy refresh test hold on Windows (#6600) |
| 8f02f24d58 | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_15 | test(layout): move windows, service, update into tests/<domain>/ (#3497) (#3509) |
| 8f04c9a526 | 2026-08-20 | DUP | DUP | 2e1c211e96 | patch-id | fix(ci): give the Windows leg the budgets and the crash retry it never had |
| 8f0c1e6749 | 2026-08-19 | CODE | REJECT:test-only | - | opencodex_15 | test(types): pin the split barrel to re-export identity, not copies |
| 8f1471bcac | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(devin): stop Cognition refusing every Codex turn over two tool descriptions (#4318) |
| 8f199fcb62 | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(codex): scope refresh-flight cancellation to the caller that owns it (#2920) |
| 8f26e986d5 | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): record WP15, WP16, WP3, WP5 and lane D of the bug campaign (#1307) |
| 8f3334659b | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(runtime): make stale disposers, aborted refresh owners, and forced shutdown lease-exact |
| 8f3e0b890d | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): record the wp3 client-catalog work-phase |
| 8f403a138a | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(codex): the catalog writers we kept now queue behind the same lock |
| 8f43924bba | 2026-11-06 | CODE | REJECT:test-only | - | opencodex_15 | test(service): make service definition probes portable (#8201) |
| 8f499a45f7 | 2026-07-30 | CODE | REF | node-path-host-delimiter #76 | coordinator | fix(kiro): make native-store resolution platform-correct off macOS (#718) |
| 8f526d6995 | 2026-07-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | openai-chat: parallel tool calls opt-in + provider registry parity |
| 8f6d9b64e9 | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_15 | test(ocx-child): skip the Cargo link WebSocket runs on Windows, where the link_websocket target does not finis |
| 8f702b2b51 | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(kiro): reserve catalog room for the code-mode execution path |
| 8f80caa6f7 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(config): admit integration and client-disconnect writes after config-root ACL work (#8532) |
| 8f94a6fee9 | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(desktop): open a usage popup from the tray icon (#5452) |
| 8f94fd1f40 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(codex): require dashboard consent for deferred validation |
| 8fba9d1b8d | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(adapters): annotate empty tool outputs, keeping an explicit provider false (#2978) |
| 8fc20a4a4c | 2026-07-30 | CODE | REJECT:refactor | - | opencodex_15 | refactor(launcher): share Bun binary validation |
| 8fdd5fbb94 | 2026-06-27 | CODE | REJECT:repo-specific | - | opencodex_15 | fix(windows): record responses close reasons |
| 8fe32c55a8 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(chat): bound native stream stalls and preserve completion state |
| 8fe789b0ff | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(google): retain generic parser fallback for custom gateways and add dedupe tests |
| 8fe960cba7 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(storage): address Codex review on cleanup safety and recovery |
| 8fe9a1c72d | 2026-09-12 | MERGE | REJECT:refactor | - | opencodex_15 | Merge pull request #4379 from lidge-jun/codex/260912-combo-pnpm-ci-repair |
| 8fed82073f | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(go/cursor): refuse native file mutation when apply_patch is available |
| 8ffd32357c | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(providers): bundle lane F1 — Cursor fast continuation, Meta Muse web_search, artifact connect deadline, Al |
| 9004987684 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(coding-agent): harden stream-json protocol parity, POSIX process-group reap, and [1m] context scaling |
| 902fc02336 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): record the PR4 review round |
| 9042f26a09 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat: OpenAI API official GPT-5.6 metadata and Pro virtual aliases (wp-030) |
| 9052ddf752 | 2026-09-17 | CODE | REJECT:test-only | - | opencodex_15 | test(combos): hold the zero-output bare-error case in a sibling file (#4908) |
| 90579d4419 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_15 | test(ci): give bulk durable-IO tests a real budget and a clean memo slate |
| 90640b8a27 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | pr-assets: proxy lever and sidebar foot screenshots for #8105 |
| 90668e862a | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(catalog): opt-in admit policy for curated selections and honest arrival status (#8511) |
| 907c6f4dbe | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(codex): keep Unix autostart shims off package-manager paths (carry of #6301) (#6589) |
| 907e99aa09 | 2026-09-27 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): plan train 3 B8 |
| 909607ab4d | 2026-09-13 | MERGE | REJECT:refactor | - | opencodex_15 | Merge origin/dev into codex/260912-60plus-models-destination [skip ci] |
| 9099e4bf99 | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(cursor): use factual tool redirects for Claude-family models (#6664) |
| 909ce21d4f | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(routing): add evidence-based route health scoring (RI-06) |
| 90ac60d0e0 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(go/images): assemble the bridge transports, and record where the wiring actually belongs |
| 90aeffa702 | 2026-09-15 | CODE | REJECT:refactor | - | opencodex_15 | refactor(adapters): split the openai-chat adapter and update owner docs |
| 90c7e8fac9 | 2026-08-28 | CODE | REJECT:test-only | - | opencodex_15 | test(two-plane): cover machine relay and GUI routing |
| 90d9a1885b | 2026-07-19 | CODE | REJECT:docs-only | - | opencodex_15 | docs(providers): correct preset counts and Copilot OAuth guidance across locales |
| 90dae8af4c | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(go/protocol): port the SSE payload rewrite relay |
| 90dee1a3f3 | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): 030 amendments — workstation-only composed acceptance, #1048 stays open |
| 90e0daa093 | 2026-09-04 | CODE | REJECT:ui-only | - | opencodex_15 | fix(gui): show passively observed quota and add an operator refresh control (#3448) |
| 90eabcc426 | 2026-08-14 | CODE | REJECT:release-ci | - | opencodex_15 | ci(runtime): qualify Bun 1.4 from the GitHub canary channel |
| 90f28260f9 | 2026-08-14 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): overnight triage, Gemini 3.7 Flash migration, and release roadmap |
| 910b4c7364 | 2026-09-01 | CODE | REJECT:ui-only | - | opencodex_15 | feat(gui): source brand marks for 23 providers that rendered a letter tile (#3095) |
| 9110c86483 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(cli): add ocx account refresh/auto-switch/remove/add-key (#180) |
| 911373dbbe | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_15 | test(grok): resolve the writer-boundary paths cross-platform for Windows CI |
| 911443e83d | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(qoder): 30 s background discovery, still-discovering answer for slow dashboard tests (#8125) |
| 9119efdba9 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | [agent] fix: restore opencode-go CLI parity + backfill minimax metadata |
| 9122d5ebee | 2026-08-17 | CODE | COVERED | known-folder-empty-not-error | opencodex_15 | fix(windows): resolve LocalAppData independently of USERPROFILE |
| 9125074e34 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(codex): stop carrying an elapsed account-level short window |
| 9129c0e232 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(update): keep bun's postinstall enabled on npm 11 and diagnose a skipped one (#8387) (#8409) |
| 912cb99f33 | 2026-08-08 | CODE | REJECT:test-only | - | opencodex_15 | test(server): prove the direct-spawn path with a real Codex app-server |
| 913e0d071f | 2026-09-15 | CODE | REJECT:refactor | - | opencodex_15 | refactor(responses,codex): split state and shim behind facades |
| 914f70ca8b | 2026-06-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat: Codex autostart ensure fallback + port fallback + uninstall |
| 9158cd9090 | 2026-08-03 | DUP | DUP | 837189646f | patch-id | docs(fab00): architecture, contracts, state machines, threat model, conformance |
| 915a5c86c4 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix: issue sweep 261115 (Qoder lazy MCP, ended OAuth paste, resolve on own Tailscale IP, Windows served runtim |
| 915f737774 | 2026-07-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(claude): subscription-preserving launch + native Anthropic passthrough |
| 9162b3b05f | 2026-09-06 | MERGE | REJECT:refactor | - | opencodex_15 | Merge pull request #3758 from lidge-jun/codex/release-244-quota-proxy-07c0 |
| 916351f591 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix: harden shim restore lock ownership |
| 9164950d92 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(jev): publish Antigravity family quota as decision evidence (carry #7442) (#7549) |
| 917514e0ce | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(go): harden Claude Desktop state transitions |
| 9177663665 | 2026-09-27 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): close the 2.68.0 release round (#6060) |
| 918a0c8de9 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(cli): add headless dashboard parity |
| 919f8074cb | 2026-06-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(kiro): preserve root schema fields when flattening composition |
| 91a05c8afc | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(go): add Grok managed config fence |
| 91a4f6c409 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(connect): add remote hub CLI and sync |
| 91adb29ffe | 2026-09-22 | CODE | REJECT:release-ci | - | opencodex_15 | fix(ci): run privacy:scan on the diffs it exists for (#5469) |
| 91b2c4e198 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(cli): let the terminal resolve a conflict too (#3088) |
| 91b3921a17 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(plan): rebuild the prompt-composer design around its audit blockers |
| 91db6c2f27 | 2026-09-09 | MERGE | REJECT:refactor | - | opencodex_15 | Merge pull request #4128 from lidge-jun/codex/spark-short-quota-4122 |
| 91db7c05e8 | 2026-07-26 | CODE | REJECT:refactor | - | opencodex_15 | refactor(go): consolidate Claude package state |
| 91e7723cb9 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(go): add revision-safe usage snapshots |
| 91f0875960 | 2026-06-19 | CODE | REJECT:repo-specific | - | opencodex_15 | feat(70): extract cross-platform openUrl() utility — Windows + Linux browser open |
| 91fba4b4cd | 2026-09-07 | CODE | REJECT:release-ci | - | opencodex_15 | ci: gate source-build Docker lifecycle verification [skip ci] |
| 921070b637 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(plan): drop the TOML dependency after measuring Bun's parser |
| 922d534245 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(cursor): observe mid-stream envelope echoes and call-id corruption (#2803) |
| 9238f90da7 | 2026-10-03 | CODE | REJECT:test-only | - | opencodex_15 | test(codex): assert credit-only snapshots without usage windows |
| 9240bdec3b | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(openai): preserve composed tool schema contracts |
| 92533a9b8b | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_15 | docs: amend A stack with deterministic Windows verification |
| 9256f6d70a | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(runtime): make self-launch argv standalone-aware |
| 926c62e192 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(cli): refuse a loopback data origin and name the origin an invite binds |
| 9296f2d524 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | Clarify apply patch envelope |
| 929aed97c8 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix: claim native main credential lifetimes |
| 929d4ff8e1 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(cursor): fail closed without shell containment (#5839) |
| 929d756314 | 2026-06-27 | CODE | REJECT:repo-specific | - | opencodex_15 | fix(windows): stop proxy before service cleanup |
| 92a1e5ae62 | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(web-search): anthropic-backed sidecar + backend-pluggable SidecarPlan |
| 92b1214369 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(update): reclaim npm-rename respawns that fail ocx identity |
| 92b83b3b93 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): fix the marker ordering and split the auth-auto phases after round 2 |
| 92e8f87b07 | 2026-11-06 | CODE | REJECT:test-only | - | opencodex_15 | fix(tests): use native homes in systemd probe fixtures (#8226) |
| 930ff8571b | 2026-06-25 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): 140 phased execution roadmap — all remaining provider ports |
| 93145fd0a4 | 2026-06-21 | DOCS | REJECT:docs-only | - | opencodex_15 | docs: add autostart shim documentation (service vs shim comparison) |
| 931ad7ae04 | 2026-08-15 | CODE | REJECT:test-only | - | opencodex_15 | test(codex): use a non-home-shaped path in the redaction fixture |
| 932e2043cb | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(bridge,command-code): treat pause_turn as unfinished and error as a failure |
| 9336a27ffe | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_15 | test(providers): distinguish BigModel upstream and bridge modalities |
| 9336afe7e1 | 2026-08-14 | CODE | REJECT:test-only | - | opencodex_15 | test(lab): cover expired private file stages |
| 9336ce8ff0 | 2026-11-11 | CODE | REJECT:release-ci | - | opencodex_15 | ci: run the unsharded macOS control only on its own lane (#8521) |
| 93385503e0 | 2026-07-29 | DOCS | REJECT:test-only | - | opencodex_15 | docs(windows): clarify scheduler fallback scope |
| 933d00974f | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(openai-chat): log redacted invalid tool-call shape |
| 933f3e6e73 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(update): reclaim allowlisted PIDs that fail ocx identity mid-teardown |
| 93406f66fb | 2026-06-19 | CODE | REJECT:product-feature | - | opencodex_15 | feat(70): platform compat patches, install scripts, README platform table |
| 9340872831 | 2026-07-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(cursor): loop 9 — answer interactionQuery, complete shellResult frames, WP2b/WP1/P0 |
| 9351746820 | 2026-10-04 | CODE | REJECT:test-only | - | opencodex_15 | test: isolate release fixtures and cooperatively release child leases |
| 935c15d11f | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(launcher): verify PATH ancestry and reject temporary app bundles (#7022) |
| 936e9ea392 | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(bug-stack): campaign plan — triage matrices, 400 research, stack roadmap |
| 937c8192fb | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(anthropic): show inactive model-scoped quota rows without routing on them (#8186) |
| 93a083d1fc | 2026-08-09 | CODE | COVERED | windowstyle-hidden-vs-windowshide | opencodex_15 | fix(windows): stop console popups from proxy-internal PowerShell lookups (#1236) |
| 93a4572f8f | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(windows): verify service owners when WMI evidence is missing (#9027) |
| 93a9016a36 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(launcher): scope an inherited transpiler cache to the Bun version it starts (#7362) |
| 93abd0f251 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): plan release train 260907 lanes and merge protocol [skip ci] |
| 93b8a5e18b | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(codex): keep local account cooldowns from quarantining combo targets (#7887) |
| 93c9e8c3d6 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_15 | docs: record credited A stack integration and verification |
| 93d7102311 | 2026-10-04 | CODE | REJECT:docs-only | - | opencodex_15 | docs(cli): plan GUI workflow parity stack |
| 93f3313049 | 2026-07-20 | CODE | REJECT:release-ci | - | opencodex_15 | fix(ci): unbreak React Doctor on fork PRs + local eslint gate (#172) |
| 93fd0897fc | 2026-07-12 | MERGE | REJECT:refactor | - | opencodex_15 | Merge pull request #96 from Wibias/codex/harden-request-provider-security |
| 93fe7e1b60 | 2026-07-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(xai): case-insensitive user override for Grok CLI default headers |
| 940c83bd0f | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(structure): complete the workflow map and fix the tier backup rule |
| 94181ba708 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(codex): retain live policy authority through Claude replay |
| 941cb45b6b | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(providers): opt-in OS keychain storage for provider API keys (#1221) (#3210) |
| 942bb61344 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(codex): sentinel on all owner-verification failures; real timeout bounds (#857) |
| 942fc292b2 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(link): fill ocx-child builds under ocx-child-builds/ when an upgraded Home starts, from digests in its ve |
| 9441ed382c | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(xai): declare grok image input so combos are not advertised text-only |
| 9442956707 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(logs): cover composed filters and responsive controls |
| 9443c416fb | 2026-10-06 | CODE | REJECT:test-only | - | opencodex_15 | test(runner): share Bun's transpiler cache across sandboxed homes (#6683) |
| 944647100c | 2026-10-21 | CODE | REJECT:test-only | - | opencodex_15 | test: make update recovery, messages cancellation, and CLI parity harnesses deterministic (#7468) |
| 944902b142 | 2026-10-13 | DOCS | REJECT:docs-only | - | opencodex_15 | pr-assets: #6971 Startup Desktop shim screenshot |
| 9475feb26f | 2026-10-03 | DOCS | REJECT:docs-only | - | opencodex_15 | docs: preserve recovered contributor attribution |
| 94822f33ca | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | [agent] fix: normalize inbound Chat images before route selection and preserve an explicit reasoning disable ( |
| 948fb5db11 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(service): restart existing installations without re-registering |
| 9490cfc4f5 | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix: guard non-loopback opencodex APIs |
| 9499167a4c | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(codex): protect the desktop authority key in-process on Windows x64 (#7181) |
| 94a1ce72cb | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(decompress): enforce body cap during inflation via zlib maxOutputLength |
| 94a83bc0f0 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(dashboard): drain-and-restart from memory observability card (#563) (#580) |
| 94d3f639b6 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): integration plan audit repair (070) |
| 94ecc29b83 | 2026-08-20 | DOCS | REJECT:test-only | - | opencodex_15 | docs(devlog): record the local Windows verification behind the 2.27.0 promotion |
| 9501018f11 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): fold A-gate audit into the roadmap — B1 reverts to refusing non-loopback auto-registration (env_ |
| 950a5f7b00 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(codex): audit catalog writes with bounded private records |
| 950b7d9570 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(images): enforce the resolved destination for video submit and poll (#8838) |
| 95164a429f | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): close out the admin-token unit with the preload guard fix (#3514) |
| 95314c1619 | 2026-08-27 | DOCS | REJECT:docs-only | - | opencodex_15 | docs: finish the adapter-count sweep the first pass left half-done |
| 9532563a6c | 2026-11-13 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(es): mirror English changes that landed after the Spanish docs base (#8633) |
| 9534c0c94b | 2026-10-23 | CODE | REF | oss-native-arg-quoting #76 | coordinator | fix(coding-agent): launch native Windows CLIs and refuse empty-arg-dropping dispatchers (#7527) |
| 953fb5b9c7 | 2026-07-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat: model ordering docs + v2 thread-limit transition + GUI model reorder groundwork |
| 955ca0334c | 2026-07-29 | CODE | COVERED | icacls-inheritance-r-empty-dacl | coordinator | feat(go): port apiKeyTransport and fix the Windows ACL step order |
| 955d8c211d | 2026-10-19 | CODE | REJECT:test-only | - | opencodex_15 | test(combos): await the fallback lease release on both passthrough relays (#7360) |
| 955dd806fe | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_15 | test(codex): a denied ACL is a refusal, not contention, and 'it rejected' cannot tell |
| 955f3dd5f0 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | [agent] fix: abort upstream on client disconnect (passthrough path) |
| 9562b08aba | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(shim): scan all args for internal commands, not just $1 (#322) |
| 956fa598f0 | 2026-06-20 | CODE | REJECT:release-ci | - | opencodex_15 | ci: add cross-platform release gate |
| 9579bbe7b0 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(responses,usage): bundle L5 continuation, retry and usage boundary work (#5608) |
| 957dc3dd9c | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(go): expand reliability parity |
| 9587750cef | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | wp2: land seven contributor bug fixes (quota, catalog, streaming, storage, history) (#4051) |
| 959a07a5ea | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(sync): ocx sync --expect-link / --expect-hub-key refuses a different Home (#7694) (#7707) |
| 95ae27237b | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(usage): engage the incremental read on over-window ledgers |
| 95bb715bdb | 2026-11-12 | CODE | REJECT:ui-only | - | opencodex_15 | feat(gui): choose which Claude reset grant to spend (#8595) |
| 95bee2781f | 2026-10-13 | CODE | REJECT:release-ci | - | opencodex_15 | fix(ci): run the test runner on Bun 1.4.3 so spawnSync stops losing child exits (#4956) (#6986) |
| 95cfa30ec7 | 2026-10-28 | CODE | REF | max-path-260 #76 | coordinator | fix(windows): support long compaction recovery paths (#7823) |
| 95f21f438c | 2026-10-02 | CODE | REJECT:test-only | - | opencodex_15 | test(codex): match the canonical role path in the role-route write-failure test (#6399) |
| 95fbcbcb5f | 2026-09-06 | CODE | REJECT:test-only | - | opencodex_15 | test(codex): cover transient and persistent probe group EPERM |
| 960013e312 | 2026-08-16 | CODE | COVERED | node-path-host-delimiter | opencodex_15 | fix(service): keep an absolute POSIX sqlite home literal in POSIX service files |
| 96041e7833 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_15 | docs: define accounts delivery roadmap and acceptance boundaries |
| 960c7a934e | 2026-08-17 | CODE | REJECT:refactor | - | opencodex_15 | perf(windows): memoize the per-process identity lookups |
| 9627fe2d61 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(client): refuse a hub catalog the local Codex CLI cannot parse |
| 962e8a35e5 | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(codex): preserve legacy history manifest targets for history jobs (#5107) |
| 964ed2814a | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(gui,claude): surface the Desktop 1M capability as a read-only chip |
| 964f7722c9 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(go): complete claude and runtime parity |
| 9664c6e2d5 | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_15 | [agent] docs: address review gaps in 110/120 plans (anchors + WsData spec) |
| 968f68355e | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix: name service locks, the mutation lease, the update marker and more lock owners by identity (#9335) |
| 9693a01546 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(combos): reserve output headroom and margin estimates in target admission (#8585) |
| 96a6937bc6 | 2026-08-07 | CODE | REJECT:refactor | - | opencodex_15 | refactor(vision): remove duplicated config route base |
| 96a6de86b7 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | Reject lossy Google tool schemas on opt-in (#5167) |
| 96a90fd4da | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(codex): the two WP8b primitives WP9 cannot land without |
| 96bae5467e | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(images): route video_gen to images.videoProvider (#8783) |
| 96bff09862 | 2026-06-25 | DOCS | REJECT:docs-only | - | opencodex_15 | docs: highlight codex multi-account auth |
| 96ecd651b3 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(lab): harden CL-02 evidence ledger per review findings |
| 96f0a21cb8 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | fix(cli): stop echoing values in claude desktop apply argument errors (#6618) |
| 96f288d595 | 2026-08-20 | MERGE | REJECT:refactor | - | opencodex_15 | Merge pull request #2182 from lidge-jun/codex/windows-shard-truncation-and-budgets |
| 96f2f47725 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(codex): restore LazyCodex role models from a change history (#7693) |
| 972ed0ed38 | 2026-08-07 | CODE | REF | env-domain-principal #76 | coordinator | fix(windows): grant secret ACLs to effective token SID |
| 973204b521 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_15 | feat(claude-cli): refuse launches when the Claude subscription is exhausted (carry #6566) (#7166) |
| 974283269c | 2026-09-04 | CODE | COVERED | test-budget-sized-from-local-timing | opencodex_15 | ci(npm-global): give the Windows leg a timeout it can meet (#3455) |
| 974ecc07eb | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_15 | test(oauth): raise mutation admission case budget and always release gate |
| 97681a9e51 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(devlog): add router intelligence master plan and stack ledger |
| 976ff3a210 | 2026-08-01 | DOCS | REJECT:docs-only | - | opencodex_15 | docs(plan): map the RSS retention fixes before touching the streams |
| 977c4d5c43 | 2026-07-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(claude): guard routed agents from blocked skills |
| 9790cf9e2f | 2026-09-28 | CODE | REJECT:refactor | - | opencodex_16 | refactor(clients): keep Droid settings inspection in integration layer |
| 9792498520 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(quota): expose credential-scoped account and key readings |
| 97a12fd6d3 | 2026-10-17 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(chatgpt): clarify the app-server shim transport limit (#7227) |
| 97a5e5a5cc | 2026-07-31 | MERGE | REJECT:refactor | - | opencodex_16 | merge(dev): sync #784 onto tip, keep upstream star-deps seam |
| 97bfb91af5 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | Show Mistral API and Vibe budget usage (#8295) |
| 97e4cdba07 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(quota): report Devin account quota from GetUserStatus (carry #6090) (#6173) |
| 9808755efb | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(release): harden release-notes render and polish per review |
| 98087ae50b | 2026-09-09 | CODE | REJECT:docs-only | - | opencodex_16 | docs(devlog): post-2.49 reconciliation — 101 units to _fin, cleanup records |
| 980a9fbede | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(openai): align Astra configuration and Fast pricing (#3537) |
| 981765cbae | 2026-12-04 | CODE | REJECT:release-ci | - | opencodex_16 | fix(deps): override cross-spawn and ws to resolve audit advisories (#9325) |
| 981a3ac2d9 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(usage): yield within indexed row decoding and aggregation (#8800) |
| 981b53e7d0 | 2026-09-13 | MERGE | REJECT:refactor | - | opencodex_16 | Merge pull request #4477 from lidge-jun/codex/260913-carry-4447-openai-overlays |
| 9824aa55bb | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(transport): settle SOCKS5 uploads on abort and early final responses (#5127) |
| 982fbf43b0 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(quota): normalized multi-window quota contract with cursor probe and race-safe caching (pr139 rebuild WP0 |
| 98394cba1a | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(codex): terminate recursive probe trees |
| 9880c3cad2 | 2026-09-20 | CODE | REJECT:repo-specific | - | opencodex_16 | fix(codex): stop a stopped proxy from locking users out of Codex sign-in (#5267) |
| 9894045f6c | 2026-09-10 | CODE | REJECT:test-only | - | opencodex_16 | test(codex): describe unobserved candidate evidence precisely |
| 98a6fb9224 | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(integrations): write every implementation phase to diff level, retire the superseded two |
| 98a9fc8b92 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(codex): observe startup catalog promptly and fence path aliases |
| 98b9b344e1 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | Provider discovery and model surface: outbound User-Agent, Volcengine Responses, Token Plan opt-in, Command Co |
| 98bd8c07bd | 2026-11-01 | CODE | REJECT:test-only | - | opencodex_16 | test(cli): await sibling startup signal instead of polling deadline (#8062) |
| 98d2576774 | 2026-07-31 | DOCS | REJECT:test-only | - | opencodex_16 | docs(plan): the Windows red was Bun crashing, not our tests |
| 98d37c22ee | 2026-08-15 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): plan the dashboard-driven Codex app-server restart |
| 990732f733 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(gui,probe): clear react-doctor findings, keep legacy modalities, sync es dashboard doc |
| 991031ff83 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(service): keep supervised children from resurrecting over a foreign owner (#6166) |
| 991074e476 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(codex): bound warmup response bodies (#1725) |
| 9931337bde | 2026-08-01 | MERGE | REJECT:refactor | - | opencodex_16 | merge(dev): resolve isolate settle and ACL stub conflicts |
| 99337bd985 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_16 | docs: describe stream accounting and native Chat lifecycle |
| 993e39a82d | 2026-07-31 | DOCS | REJECT:test-only | - | opencodex_16 | docs(plan): adopt two corrections from the parallel Windows investigation |
| 994d15e8a3 | 2026-10-21 | CODE | REJECT:release-ci | - | opencodex_16 | fix(deps): clear high-severity audit findings blocking the 2.90.0 release (#7481) |
| 995dee54a0 | 2026-10-03 | DOCS | REJECT:docs-only | - | opencodex_16 | docs: lock recovered train integration roadmap |
| 998ebada1e | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(cli,docs): surface proxy-down restart guidance and Kiro CLI prerequisite |
| 999c1ba4d5 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): scope wp3 to the ordering criterion c-4 actually states |
| 99b2f3ada8 | 2026-07-20 | CODE | REJECT:repo-specific | - | opencodex_16 | fix(service): fail-closed WinSW status probe — unknown ≠ nonexistent |
| 99b8de7080 | 2026-08-22 | MERGE | REJECT:refactor | - | opencodex_16 | Merge pull request #2361 from chilung-cgu/fix/issue-2356-reasoning-effort-omit-sentinel |
| 99b99bb828 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(multi-agent): v2 surface prompt injection with sub-agent roster |
| 99c515371f | 2026-11-06 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(credits): record #8176 credit lost in #8214's squash (#8219) |
| 99c977d7be | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(openai-chat): bound flattened tool wire names for strict gateways (#4679) [skip ci] |
| 99ccfeaee4 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(substrate): research the four parts of a safe-interruption write path |
| 9a15cf2d8d | 2026-11-17 | CODE | NEW | git-windows-global-config-nul #69 | coordinator | fix(tests): use /dev/null as the empty global git config on Windows too |
| 9a23efdee4 | 2026-06-28 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(cli): map help surface gaps |
| 9a280a7706 | 2026-09-05 | CODE | COVERED | path-case-sensitive-map | coordinator | test(windows): canonicalize native fixtures and own per-process readiness |
| 9a52731a51 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): triage execution — close/defer rationale + drafts (030) |
| 9a61bd96b9 | 2026-10-26 | CODE | NEW | windows-dotdot-reparse-lexical #68 | coordinator | fix(codex): fence uncertain catalog entry identity (#7610) |
| 9a6e20e6a1 | 2026-07-18 | CODE | REJECT:docs-only | - | opencodex_16 | docs(install): correct bun postinstall recovery command across install surfaces |
| 9a9c090727 | 2026-08-19 | CODE | REJECT:test-only | - | opencodex_16 | test(ws-upstream): hold the eager-relay marker to the win32 rule, not to a constant |
| 9aaf8d5863 | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): split scheduling advice out of the triage dependency column |
| 9adf58a044 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(deepseek): pick the wire by inbound protocol instead of by model alone |
| 9b01323ce5 | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_16 | fix(test): stop tests from ever writing the real OpenCodex home |
| 9b0c5a02d9 | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(codex): retain the K12 short-window quota end to end |
| 9b15ec1910 | 2026-07-03 | MERGE | REJECT:refactor | - | opencodex_16 | Merge dev into main — issue #44 request-log cancel finalization + windows-deploy close-out fixes |
| 9b30902ba0 | 2026-09-13 | MERGE | REJECT:refactor | - | opencodex_16 | Merge the stream-allocation link into the lane C tip |
| 9b3955a334 | 2026-09-06 | MERGE | REJECT:refactor | - | opencodex_16 | Merge pull request #3682 from lidge-jun/codex/c-lane-3638-d778 |
| 9b412d8ed8 | 2026-07-21 | DUP | DUP | 165f1a83a8 | patch-id | fix: preserve configured Alibaba Token Plan base URL (cherry-pick #189) |
| 9b556266b4 | 2026-09-12 | CODE | COVERED | dot-sh-association-exits-zero | coordinator | test(remote): use portable subprocess fixtures on Windows |
| 9b56622254 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | perf(adapters): use native SHA-256 for tool identity digests (#7670) |
| 9b5861c1a1 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(providers): add AI/ML API as a built-in provider (#8935) |
| 9b5b670db3 | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_16 | test(claude): correct replay and closure overflow oracles |
| 9b5b827ccd | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(kiro): harden CLI auth metadata |
| 9b711073ab | 2026-09-15 | CODE | REJECT:refactor | - | opencodex_16 | refactor(adapters): split openai-responses.ts behind a facade (#4671) |
| 9b78a16f4f | 2026-10-29 | CODE | REJECT:test-only | - | opencodex_16 | test(windows): budget hosted fixture phases without weakening contracts (#7946) |
| 9b7cbabf9b | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(usage): match cold-read truncation metadata in every truncation state |
| 9b9a344380 | 2026-08-29 | CODE | REJECT:repo-specific | - | opencodex_16 | fix(windows): contain the fabric producer and remove timeout-only stabilizers (#2879) |
| 9b9f8aee7a | 2026-09-05 | CODE | COVERED | cwd-locked-cannot-unlink | opencodex_16 | test(update): skip the unlinked-cwd case on Windows (Windows stack 2/3) (#3549) |
| 9ba04b64dc | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(service): stop the test suite from mutating a live service manager (#4152) |
| 9ba34005db | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(go/cli): port the ocx opencode launcher |
| 9ba4d44ef5 | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): record wp5 and wp6 composition |
| 9bb410ab34 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(codex): the prompt-layer write path, transaction and all |
| 9bb58342f7 | 2026-08-14 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(i18n): format and wrap Turkish documentation paragraphs for canonical parity |
| 9bc26b9610 | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(claude-cli): keep model text out of inferred cooldowns (#7424) |
| 9bc2fee106 | 2026-07-29 | CODE | REJECT:product-feature | - | opencodex_16 | feat(go/images): port the bridge round budget and single-call fulfillment |
| 9be3f2b3c8 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_16 | docs: record verified settings landing and final Reserve base |
| 9bea7707ba | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(agents): add opt-in encrypted v2 recovery (#1540) |
| 9c110d87a6 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(codex): accept monthly-classified recovery snapshots and probe-owned refresh generations |
| 9c24de4ade | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(responses): strip ChatGPT-only fields and stale WS headers on model switch |
| 9c25559696 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(oauth): retain operator settings across provider login |
| 9c28acf6a1 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(uninstall): remove only recorded catalog backups (#5780) |
| 9c33e4658b | 2026-10-29 | CODE | REJECT:release-ci | - | opencodex_16 | ci(macos): split suite across four weighted shards (#7926) |
| 9c36822dee | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(claude): preserve distinct Desktop aliases with effort fallback (#7007) |
| 9c39523ef5 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(lab): protect publisher key before final link |
| 9c3ddc4f56 | 2026-11-25 | CODE | REJECT:test-only | - | opencodex_16 | test: stabilize Link preflight and standalone stop checks (#9064) |
| 9c4a5a16d7 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(plan): bind the whole integration store to one root |
| 9c58e7bf22 | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(codex): the snapshot could not answer even the question I claimed for it |
| 9c5f594101 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(go/destination): judge the address actually dialed, not the one looked up |
| 9c67cd17d7 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(go/relay): a mid-stream failure must not corrupt the SSE block it lands in |
| 9c7b222352 | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(integrations): a fourth audit, and the scope decision it forces |
| 9c8bbbf66b | 2026-09-01 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): record the v2.39.0 release train (#3126) |
| 9c8f66b9df | 2026-09-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(release): normalize enforcement markers in release notes |
| 9c938e89c7 | 2026-06-21 | CODE | REJECT:test-only | - | opencodex_16 | test: extend shim tests — marker detection, bypass env, round-trip write |
| 9c9ca092a1 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(codex): preflight sync injection before catalog writes |
| 9ca5923921 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(usage): claude-opus-5 가격 등록 (WP7) |
| 9cab1aebc1 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(start): report auxiliary listener failures without public-port retries |
| 9cba9753e3 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(ci): silence English translation bookkeeping and harden related-issue matches |
| 9cc03571d6 | 2026-10-04 | DOCS | REJECT:docs-only | - | opencodex_16 | docs: state the deferred Windows audit stream coverage |
| 9cc825ff01 | 2026-09-11 | CODE | REJECT:docs-only | - | opencodex_16 | docs(i18n): make the remote hub guide runnable in every locale |
| 9cdb0da2ee | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_16 | test: set USERNAME in win32 ACL opt-in test on CI |
| 9ce40e9bc0 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(claude): state strict on a translated json_schema instead of letting it default (#5885) |
| 9d016eb27f | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(gui): WP5 리뷰 블로커 + docs-site 동기화 (WP6) |
| 9d06161482 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): fold the A-phase audit blockers into the triage plan |
| 9d0b5a9525 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(redact): canonicalize label candidates instead of listing characters |
| 9d0f4932c9 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): record the catalog presentation and effort projection unit |
| 9d155272a2 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(codex): expose opt-in Flex tier for eligible routed models (#7534) |
| 9d1bb14606 | 2026-07-26 | MERGE | COVERED | english-and-not-separator | opencodex_16 | Merge pull request #505 from lidge-jun/agent/fix-orca-powershell-separator |
| 9d1fa87570 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(claude): bundle lane C — routed windows with compact, picker descriptions, launchd levers, passthrough too |
| 9d271d091d | 2026-08-02 | CODE | REJECT:repo-specific | - | opencodex_16 | fix(server): route win32 rewrite traffic through the eager relay (#864) |
| 9d4c82a17e | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(chat): restore DeepSeek reasoning on native tool continuations (#7118) (#7140) |
| 9d53661bd5 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): roadmap for the add-provider catalog unified search, note clamp and Local tab |
| 9d6c32b4d3 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(go): wire runtime parity seams |
| 9d7a581515 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(routing): keep percentless Codex quota unknown |
| 9d7d3f7e0c | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(codex): the source-evidence boundary the contract already promised |
| 9d8689dfc0 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(uninstall): remove only manifest-owned config state |
| 9d8d11abde | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(service): carry startup-health cache portion of #3863 [skip ci] |
| 9dae4c6842 | 2026-07-28 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): roadmap lock for the bug-label resolution unit |
| 9db1676a99 | 2026-08-16 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): correct the 122-failure root cause to the missing --isolate (#1787) |
| 9dc286e36e | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(claude-cli): recognise paid usage and recheck stale plan limits (#8599) |
| 9dc39230af | 2026-09-06 | CODE | REJECT:test-only | - | opencodex_16 | test(oauth): isolate key-login live reload from public DNS |
| 9df45a977d | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): plan the Wave 5A-5D + Wave 6 execution campaign |
| 9e0e298ef9 | 2026-11-21 | CODE | REJECT:release-ci | - | opencodex_16 | ci: raise the Windows shard timeout to 40 minutes (#9033) |
| 9e0ed51c41 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(providers): carry opt-in API key round-robin and per-key pacing (#6937) (#7135) |
| 9e11d4ff29 | 2026-08-20 | CODE | REJECT:test-only | - | opencodex_16 | test(composed): pass CI through to the CLI children |
| 9e2feca038 | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): wp2 ledger — #1090 regression test landed, issue kept open with status comment |
| 9e40a8d5b0 | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_16 | test(acl): the directory half was uncovered too, and that is four production callers |
| 9e4654afb0 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): record the wp2 stop-refusal work-phase |
| 9e48f782cb | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(providers): add AI Stupid Level API-key preset (#7623) |
| 9e49cc25ca | 2026-06-18 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): phase-4 plan — OAuth passthrough + routing + model namespacing |
| 9e4d034d98 | 2026-07-30 | MERGE | REJECT:refactor | - | opencodex_16 | Merge dev: silent loopback dashboard session renewal, effort restoration hardening, Windows scheduler fixes |
| 9e613716ba | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(catalog): stop respawning the codex --version probe on every catalog read |
| 9e777fbaa5 | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(usage): disclose the window a truncated read actually covers (#1532) |
| 9e7b3ea9bb | 2026-11-09 | CODE | REJECT:product-feature | - | opencodex_16 | fix(link): serve ocx link status over a private local control socket (#8370) |
| 9e7cc304f1 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_16 | test(storage): budget multi-satellite quarantine restore on Windows |
| 9e863b1816 | 2026-11-09 | CODE | REJECT:product-feature | - | opencodex_16 | feat(desktop): Windows installer page to disclose telemetry and opt out at install time (#8348) |
| 9e917da9fa | 2026-11-16 | CODE | REJECT:test-only | - | opencodex_16 | test(cli): list the price-list refresh route in the headless parity sweep |
| 9eaff97974 | 2026-07-15 | CODE | COVERED | spawn-npm-enoent-einval | opencodex_16 | fix(windows): launch .cmd shims and platform shells correctly — win-exec launcher + 4 call sites |
| 9eb7072ee2 | 2026-08-28 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): correct wp3's plan against the tree before implementing it |
| 9eb7f0b36c | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(registry): fill per-model modality defaults beneath user overrides |
| 9ec3bb4a8c | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(go/catalog): honor a disabled model whichever slug form stored it |
| 9edeeaf4c1 | 2026-08-11 | CODE | REJECT:repo-specific | - | opencodex_16 | fix(lab): address fifth CodeRabbit round for CL-07 fabric producer |
| 9f09568435 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(oauth): preserve operator model policy during reconciliation (#7141) |
| 9f109cf3a6 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(codex): revalidate fresh shim installs |
| 9f1537df90 | 2026-11-18 | CODE | REJECT:test-only | - | opencodex_16 | test: isolate updater and client fixtures from host installs (#8905) |
| 9f318cb7ff | 2026-09-13 | CODE | REJECT:test-only | - | opencodex_16 | test(routing): accept native-vision DeepSeek Flash in inherited registry seeds |
| 9f34ea78a0 | 2026-10-10 | CODE | REJECT:test-only | - | opencodex_16 | test: isolate host settings and bound native Windows fixtures (#6864) |
| 9f50bddfe8 | 2026-09-28 | CODE | REF | ps-quoted-path-is-expression #76 | coordinator | fix(link): invoke sh bare and surface non-UTF-8 ssh errors |
| 9f5194c96d | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(service): keep backup names out of cmd logging (carry #6455) |
| 9f6df9992f | 2026-08-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(usage): raise the management read entry cap from 200k to 500k |
| 9f7dbb0eb9 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix: close final OpenAI hardening audit blockers |
| 9f801e3c65 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(providers): keep service-tier/reasoning capabilities registry-only |
| 9f94ca2c58 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(go/codex): port the account pause control the rebase brought in |
| 9fa762c568 | 2026-08-17 | DOCS | REJECT:test-only | - | opencodex_16 | devlog: fold the r1 plan audit back into the Windows unit |
| 9fb295bfd2 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(codex): reclaim stale shim restore lock with several dead owners (#8349) |
| 9fc1d486d2 | 2026-08-08 | CODE | REJECT:test-only | - | opencodex_16 | test(codex): cover vault FIFO replacement race |
| 9fdc0c4582 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(combos): hold a spent token-plan window for ten minutes |
| 9fe986d84a | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(codex): add window-aware 99% main-account hard lock (#3552) |
| 9fec48a1f8 | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(combo): fallback on provider moderation refusal (#8428) |
| 9ff863704d | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(cli): reject stale companion timeline windows |
| a00f1a4618 | 2026-07-26 | CODE | COVERED | english-and-not-separator | opencodex_16 | fix(cli): separate PowerShell recovery commands |
| a02cecd96e | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix: carry account recovery, server-tool buffer, and usage corrections (#7230, #7231, #7232, #7233) (#7236) |
| a039fdbd3c | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(codex): report a deferred Windows CLI inspection instead of an absent candidate |
| a03f85de83 | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_16 | test(go): harden real-world CLI flows |
| a047ddb409 | 2026-09-27 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): plan release train 4 clients-proxy lane |
| a050ba0e60 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(go/server): restore the image-gen namespace on client-facing payloads |
| a055b67d73 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(cli): correct help and CLI reference text and show declared flags in leaf help (#6609) |
| a0676af29b | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(devin): shorten the Devin provider label to one word (#4326) |
| a070c464cc | 2026-07-07 | CODE | REJECT:repo-specific | - | opencodex_16 | fix(compat): cross-platform Claude Code token detect + gcloud ADC path resolution |
| a077087b74 | 2026-09-23 | CODE | REJECT:test-only | - | opencodex_16 | test(cli): exercise the Windows installed-root isolation control with a real executable (#5595) |
| a0806af939 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(chat): finish with length when a Responses upstream reports incomplete reason "length" (#7539) |
| a089ac7cf6 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(link): recover waits while another link names the alias, and a forced revoke's tombstone no longer outlive |
| a08c76824f | 2026-06-21 | DOCS | REJECT:docs-only | - | opencodex_16 | [agent] chore: remove devlog/210 — anthropic-sdk adapter plan cancelled |
| a09506fd58 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(link): verify recorded installations before probing (#8981) |
| a09e882ae5 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(cli): attest connected-stop preflight reads (#7762) |
| a0d4b4045a | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(models): list router-known IDs with effective metadata (#8215) |
| a0ea106ceb | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(responses): enforce an explicit stallTimeoutSec on native Responses SSE (#8206) (#8782) |
| a0ea408977 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(plan): wp-c P — stale check narrows scope to registry map + agents-inject + generator override |
| a0ea6d3664 | 2026-10-04 | CODE | REJECT:test-only | - | opencodex_16 | test(clients): guard Kilo symlink regression on Windows (#6405) |
| a0f57c31b8 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(link): opt-in SSH log capture for Remote Link tunnels (#8551) |
| a0f8c0135b | 2026-08-19 | CODE | REJECT:refactor | - | opencodex_16 | refactor(types): move type clusters to leaves; types.ts becomes a pure barrel |
| a105d27526 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(cli): explain recovery from terminal startup readiness failure (#9025) |
| a11038cb25 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(gui): wire the provider marks that were already committed (#3093) |
| a1285fc648 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(responses): strip only citation spans, keep Codex App directives (#6039) (#6040) |
| a128d9045c | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(go/management): make the dashboard's connection test actually test something |
| a12e21adf8 | 2026-06-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix: address all critical/high issues from ChatGPT code review |
| a1398a0ab1 | 2026-06-29 | CODE | REJECT:product-feature | - | opencodex_16 | feat(codex-plugins): read-only bundled-marketplace staleness diagnostic |
| a13a908193 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(spend): make the durable token ceiling configurable and its refusal legible (#5032) |
| a1441404b1 | 2026-11-10 | CODE | REJECT:repo-specific | - | opencodex_16 | fix(usage): keep the filter index's WAL sidecars so filtered queries stop churning the config directory (#8442 |
| a159cdde84 | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(messaging): add read-only existing-session resume preflight (#8273) |
| a16e380afe | 2026-11-25 | CODE | NEW | windows-unix-socket-lstat-eacces #73 | coordinator | fix(link): serve ocx link status over the local control socket on Windows (#8998) (#9022) |
| a17e50b7ba | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(proxy): stop surfacing empty 503 bodies as Codex Unknown error |
| a18acd6ad1 | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_16 | test: stop two suites from waiting on the Windows runner |
| a18de03d4d | 2026-10-28 | CODE | REJECT:product-feature | - | opencodex_16 | feat(clients): add T3 Code as an export and integration client (#7529) |
| a190e5ca7f | 2026-07-22 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): 260722_issue_bug_sweep WP3 — diff-level patch plans 010/011/020/021/022/030/031 + 008 cursor-eff |
| a195ba6882 | 2026-08-27 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): close the dev hardening unit with a promotion-readiness statement |
| a1b0c043c9 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(go): wire desktop and Grok lifecycle |
| a1bdb6539c | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(redact): make decoding one-way, and fix the supplementary offset map |
| a1cdf49683 | 2026-07-22 | CODE | REJECT:repo-specific | - | opencodex_16 | fix(update): fall back to direct proxy start when service reinstall fails (#227) |
| a1d7d05eac | 2026-11-09 | CODE | REJECT:test-only | - | opencodex_16 | test(release): run the attach step from a script file so Windows keeps its backslashes (#8437) |
| a1da796d07 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(go/images): port artifact validation and retention |
| a1dba2ccbd | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | fix(openai-chat): Pi developer role and duplicated serialized tool calls (lane F2) (#5674) |
| a1fdbdc253 | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat: add Japanese (ja) localization across GUI, docs-site, and README (#244) |
| a1fe84b314 | 2026-09-17 | DOCS | REJECT:docs-only | - | opencodex_16 | docs(devlog): open the L4 Responses private-field and history-repair plan unit (#4880) |
| a209188fbd | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_16 | feat(stream): let macOS opt in to the eager single-reader relay |
| a211e6d9ec | 2026-08-22 | DOCS | REJECT:docs-only | - | opencodex_17 | devlog: record vision routed-backend live delivery evidence (190) |
| a223a25d3b | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(usage): report sends, spend and cache provenance per logical request (#4546) (#4638) |
| a257458efb | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(google): add Gemini 3.6 Flash tiers |
| a26b379e95 | 2026-08-02 | CODE | REJECT:repo-specific | - | opencodex_17 | fix(windows): scope ephemeral ACL release to temps, keep stable-path memos |
| a26d6a7347 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(deepseek): backfill the registry item-id repair policy on the live route path (#938) |
| a28aca0931 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(service): tighten fail-open lifecycle + fix regression gate assertions (sol pre-push audit) |
| a2979979b1 | 2026-09-13 | CODE | NEW | schtasks-unscoped-logon-trigger #66 | coordinator | fix(service): scope the Windows logon trigger and stop blaming elevation for the denial [skip ci] |
| a29cb3d8b8 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(zcode): bound default bootstrap file reads (#7039) |
| a2ad310fa0 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(gui): add fallback presets and a route preview to the Combo editor (#9091) |
| a2ae482535 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(codex): validate CLI and desktop launcher execution boundaries (#7876) |
| a2b3f0fe6b | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fixup(#279 local): keep /v1/models on requireApiAuth; drive chat-completions SSE via shared decoder (Sol audit |
| a2c6a8f1d4 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(docker): build compatibility manifest in image (#5030) |
| a2c72cc6d2 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(go/management): let the provider editor read and write the fields it shows |
| a2d35a609e | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(desktop): draw the app icon and menu bar mark from the brand artwork (#5355) |
| a2d97c8fb3 | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(router): hydrate registry reasoning effort defaults for stale persisted provider configs |
| a2e4fcf47e | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(codex): fence native reads for foreign service-home ownership |
| a2e6860c80 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(go/server): match the oracle's JSON encoding, including where it loses precision |
| a300b57c81 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(anthropic): classify 429s and admit by per-model weekly quota in the Claude account pool (#6443) |
| a302bf8bb4 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(go/destination): check the destination on the URL the request will use |
| a312f75747 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | revert(providers): drop Command Code quota probe (cookie-only billing API) |
| a3169db770 | 2026-08-18 | CODE | REF | startup-artifact-is-not-a-process #76 | coordinator | fix(windows): one scheduler-wrapper killer, scoped to one installation |
| a33b51eba5 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(codex): relay experimental context history under a least-privilege owner |
| a358896122 | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(codex): WP11 round 6 — the lock has no production caller, and I claimed it did |
| a369a4a322 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(responses): preserve late Devin signatures for DSH clients (#8230) |
| a36cc72a65 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(go/codex): make failover and manual selection strategy-aware too |
| a380a2dc13 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(go): add rebase activation proof |
| a381251c59 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(update): wait for Node bind probe before optimistic pinned start |
| a3b4a998f9 | 2026-07-07 | CODE | COVERED | node-path-host-delimiter | opencodex_17 | fix(ci): make WSL path logic host-independent (posix ops) + generic test fixtures |
| a3bb255101 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(go/storage): port the single-flight storage mutation coordinator |
| a3bbcdb03c | 2026-08-22 | CODE | COVERED-NOT-CITED | startup-artifact-is-not-a-process (REF dropped on verification: Adds desktop application restart; unrelated to | coordinator | feat(cli): add an opt-in Windows desktop-app restart for a stale model picker |
| a3c2eb5621 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(anthropic): expire retained quota measurements at known resets [skip ci] |
| a3ca64f605 | 2026-09-13 | MERGE | REJECT:no-windows-mechanism | - | opencodex_17 | Merge pull request #4486 from lidge-jun/codex/260913-carry-i1-4442 |
| a3dae346ee | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_17 | docs: refine fenced quota history contracts for the follow-up |
| a3dde46b42 | 2026-09-11 | CODE | REJECT:docs-only | - | opencodex_17 | docs(cli): say that a macOS restart is a no-op and that --management-url only confirms |
| a3dfe75f03 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(responses): frame retained compaction requests as history (#7138) |
| a3e1758dd9 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(provider): add ClinePass subscription provider |
| a3e22148ab | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(codex): renew credit evidence for namespace-bound Direct accounts (#7621) |
| a3f2fbcd16 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(cursor): keep background-shell term-grace timers ref'd under isolate |
| a3f5335839 | 2026-08-27 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): record the remote gate, including the locale check it caught |
| a404a45791 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(gui): await provider refresh before notes editor closes |
| a4053df95a | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(web-search): gpt-5.4-mini sidecar — real web search for non-OpenAI models (Phase 1) |
| a40689c080 | 2026-07-30 | CODE | REJECT:release-ci | - | opencodex_17 | chore(devlog): advance the plan submodule to 7dff38d |
| a410436b6a | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | Skip unaddressable Droid model selectors |
| a42e319741 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(provider): treat deepseek-flash as native multimodal |
| a451fff237 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(go/storage): reconcile the database half of an archived cleanup |
| a460e75bc6 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(cli): refuse uncertain ownership before publishing sibling runtime (#7142) |
| a4686528e6 | 2026-08-03 | CODE | REJECT:test-only | - | opencodex_17 | test(windows): pin transient-vs-invalid fixtures and the zero-delay permanent path |
| a4794302a5 | 2026-09-06 | CODE | REJECT:test-only | - | opencodex_17 | test(codex): budget transition probe startup from identity lookups |
| a47a1676f8 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(plan): research API-side client-integration toggles (cc-switch reference) |
| a47a1b52a9 | 2026-10-10 | CODE | COVERED | unlink-while-open-ebusy | opencodex_17 | test(temp): quarantine a final Windows EPERM instead of failing the case (#6861) |
| a47aa3fecb | 2026-07-29 | DUP | DUP | 3fc1eff434 | patch-id | docs: harden and scope agent guidance (#583) |
| a480569fba | 2026-06-22 | MERGE | REJECT:no-windows-mechanism | - | opencodex_17 | merge: resolve conflicts between dev and main |
| a4878de383 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(codex): converge account picker catalogs |
| a499746395 | 2026-09-21 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): close the brand icon unit with its on-screen and CI record (#5364) |
| a4a594ccfb | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(providers): import the rest of jawcode's API providers into the catalog |
| a4bdc03054 | 2026-09-23 | CODE | COVERED | env-path-vs-PATH-casing | opencodex_17 | test: repair Windows-only and roster regressions surfaced by full-platform dev CI (#5592) |
| a4cc3e6197 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): record the WP7 outcome |
| a4d9fb879b | 2026-08-27 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): record wp2 check evidence and the live parallel-delegation proof |
| a4f06beb0c | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(update): side-effect-free update --help (#168) + pipe GUI-worker child stdio (port #167) |
| a4f532190a | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(providers): add Nous Portal (Nous Research) OAuth provider — device grant + free/paid live catalog (#1397 |
| a507eced64 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(go): port codex quota fallback and history |
| a50f07abe1 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(go/cli): handle a malformed login-start the way the oracle does |
| a50f1de287 | 2026-09-17 | CODE | REJECT:test-only | - | opencodex_17 | test(windows): report a dead child instead of an opaque readiness timeout (#4902) |
| a52a483cfe | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(gemini): expose discovered Antigravity models and native log traces (#8957) |
| a53163f0b1 | 2026-08-07 | CODE | REJECT:test-only | - | opencodex_17 | test(storage): cover Linux worker join settle |
| a53775103e | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(gui): add confirmed 99% main-account protection controls (#3560) |
| a56136d9af | 2026-08-02 | CODE | REJECT:test-only | - | opencodex_17 | test(codex): cover native profile crash matrix |
| a585417f56 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(go/kiro): a failure after output reached the client is not replay-safe |
| a5899038aa | 2026-11-07 | CODE | COVERED | path-case-sensitive-map | opencodex_17 | test(link): hand the stop/sync fixtures the native CODEX_HOME spelling (#8265) |
| a5923a1d34 | 2026-07-23 | MERGE | REJECT:no-windows-mechanism | - | opencodex_17 | Merge remote-tracking branch 'origin/dev' into dev |
| a5bd908206 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | Address Kilo configuration review findings |
| a5cd5a2b83 | 2026-10-13 | CODE | REJECT:test-only | - | opencodex_17 | fix(diagnostics): preserve home guards in isolated child environments (#7023) |
| a5d4c826bc | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(go): verify standalone runtime |
| a5ecb91292 | 2026-10-28 | CODE | REJECT:test-only | - | opencodex_17 | test(messaging): reserve distinct remote fixture ports (#7820) |
| a6008d1b85 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(codex): safely unlink generated profiles (#7021) |
| a604d46b4e | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(go/storage): chain the restore stages into one entry point |
| a60574dd70 | 2026-11-25 | CODE | REJECT:refactor | - | opencodex_17 | refactor(combos): move pool-account failure helpers into core-combo-failure (#9088) |
| a6096a45e5 | 2026-11-30 | CODE | REJECT:test-only | - | opencodex_17 | perf(test): scale local workers, match the CI timeout and start slow files first |
| a6114b62ed | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(codex): pick the model for each LazyCodex agent role (carry #6262) (#6366) |
| a632c878fb | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(service): the auth preflight must not recommend a command that refuses |
| a635b09387 | 2026-07-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(lifecycle): loop 6 — stale-pid purge, orphan-proxy recovery, IPv6 URL/NO_PROXY parity |
| a63a47363f | 2026-09-15 | CODE | REJECT:refactor | - | opencodex_17 | refactor(server): split server/index.ts behind a facade (#4675) |
| a63aa7612a | 2026-06-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(kiro): harden tool fallback payloads |
| a676f80b50 | 2026-07-19 | CODE | REJECT:repo-specific | - | opencodex_17 | fix(windows): timeout-only ACL soft-fail with honest error codes and shared deadline |
| a68b4d9077 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(substrate): move transition state into a real coordinator, and stop the suite from killing the proxy |
| a6bc60816c | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(gui): icon theme switch sharing a row with the zoom stepper (#6579) |
| a6cc5e2cd2 | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(providers): Baseten routed rows must not advertise `text.verbosity` (#4660) |
| a6d1065cfb | 2026-09-06 | MERGE | REJECT:no-windows-mechanism | - | opencodex_17 | Merge pull request #3686 from lidge-jun/codex/a-02-ws |
| a6d2d62c5b | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_17 | test(acl): the retirement branch broke its own four-entry-point rule on arrival |
| a6dae0ecb7 | 2026-09-23 | CODE | REJECT:docs-only | - | opencodex_17 | docs: fix stale docs links, check them at build time, and bring the desktop guides and locales current (#5615) |
| a6de95a679 | 2026-08-17 | CODE | NEW | file-symlink-needs-privilege #68 | coordinator | fix(windows): skip the file-symlink cases and survive one more teardown race |
| a6eb03b82e | 2026-09-15 | MERGE | REJECT:no-windows-mechanism | - | opencodex_17 | Merge branch 'codex/m2k-l3-state-shim' into codex/m2k-l4-inject-sync |
| a6ee24f5be | 2026-09-02 | CODE | COVERED | fsync-readonly-handle-eperm | opencodex_17 | fix(windows): writable fsync handles, hermetic ACL test lanes, teardown codemod (#3258) |
| a6f3b2fc21 | 2026-08-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(zen): strip images for the Zen models that reject them (#1043) |
| a6fc6b8bfa | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(chat): rebuild native chat transport (#1467) |
| a7072ec664 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(quota-pool): compute pooled windows from held account rows (#7862) |
| a70bb78d4f | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(google): route Gemini Flash to the renamed -tiered wire ids |
| a70c3d274a | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(codex): scope refresh lock acquisition and release to file identity |
| a71353224b | 2026-11-14 | CODE | REJECT:test-only | - | opencodex_17 | test: stop spawning POSIX binaries in two cases that run on Windows (#8713) |
| a71d81adbb | 2026-08-17 | CODE | REJECT:test-only | - | opencodex_17 | test(windows): pin request catalog cache boundaries |
| a728bcb472 | 2026-06-28 | CODE | REJECT:repo-specific | - | opencodex_17 | fix(windows): install scheduler task from xml |
| a72c52220a | 2026-11-09 | CODE | NEW | readonly-destination-blocks-atomic-replace #68 | coordinator | fix(codex): retry a read-only Windows catalog replacement (#8382) |
| a738a5ee73 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(oauth): allow Muse Keychain approval and surface actionable login errors (#7145) |
| a73a4c9984 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(codex): refresh a stored token before quarantining it on a WHAM 401 (#3019) (#3119) |
| a7402e8f41 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(link): a link with an explicit route reads no ssh_config (#8657) |
| a7444f7a83 | 2026-07-20 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): fix winsw /p argv order + WP3 state relocation phrase (audit round 2) |
| a758bfcf25 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(providers): allow a per-model wire override on mixed gateways (#404) |
| a76bf413a5 | 2026-07-30 | CODE | REJECT:test-only | - | opencodex_17 | test(ci): follow the test job's raised timeout ceiling |
| a77dbcbe49 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(go): compose canonical provider quotas |
| a78b4333d6 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(go): WP20 Cursor native-exec + MCP + tools + policy |
| a79193fc05 | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(codex): bound the startup policy-binding credential read |
| a79dde2301 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | perf(windows): opt in to batching private ACL restrictions (#8996) |
| a79ea7c24f | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(go/oauth): add same-request 429 failover for the Anthropic pool |
| a7a6908f12 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(mimo): carry MiMo V2.6 across presets and metadata, fix MiMo Free cancellation and Command Code MiMo gaps  |
| a7a7affc54 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(plan): lock audited release gates and maintainer authority |
| a7a99d3f3f | 2026-07-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(xai): prompt-cache affinity — x-grok-conv-id from prompt_cache_key + grok reasoning_content replay |
| a7aa3d1632 | 2026-08-07 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): split phase 2 and specify the mechanisms audit round 2 demanded |
| a7af5f55c4 | 2026-08-01 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): record zero-leak proxy benchmark evidence |
| a7b72a16e7 | 2026-09-13 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(credits): record the xAI Fast proposal overtaken by independent work |
| a7d3be1afe | 2026-10-16 | CODE | REJECT:release-ci | - | opencodex_17 | fix(ci): preserve import cycles through macOS path aliases (#7241) |
| a7fccc3c94 | 2026-07-27 | CODE | REJECT:release-ci | - | opencodex_17 | ci(release): make native asset publish resumable |
| a7fd87188d | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(logs): retain reset focus and use the proxy clock for windows |
| a80a329e1e | 2026-11-11 | CODE | REJECT:refactor | - | opencodex_17 | refactor(codex): read the native-main auth.json through one module (#7345 part 1a) (#7918) |
| a80f18b971 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(codex): retain native-main process ownership |
| a80f79a418 | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(lab): restore PR stack status and test totals |
| a818004472 | 2026-07-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(nvidia): harden NIM provider for kimi family + surface openai-chat upstream error detail (#126) |
| a83ac8176a | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): triage #366 merged after author rebuild (Hypatia r2 closed); dedupe rows |
| a83b3a1154 | 2026-10-04 | DOCS | REJECT:docs-only | - | opencodex_17 | docs: record scoped release stabilization and verification gates |
| a83d03eb83 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(codex): retire the main account's carried monthly window when WHAM shows none (#8698) |
| a849366dc8 | 2026-07-25 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): 260725_bug_sweep r2 — A-gate blocker 12건 반영 |
| a86da2680f | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(catalog): let routed models serve as V2 subagents (option B) |
| a86ee03cf9 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix: fold the CodeRabbit review round (journal hardening, recovery TOCTOU, canonical depth, frame pinning, aba |
| a87195061e | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(go/codex): port the project Codex config diagnostics |
| a8ab28ca07 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(update): allow an explicit pinned downgrade with --allow-downgrade (#9362) |
| a8b26e1342 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): plan the gpt-5.4 retirement on the Codex login surface |
| a8b5b64266 | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_17 | test(codex): the row that stayed empty longest was the successful one |
| a8c80cb16f | 2026-07-17 | DOCS | REJECT:docs-only | - | opencodex_17 | docs: plan non-openai provider chase |
| a8d1bb8d14 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(gui): carry Combo visibility, workspace panes, Windows picker and Gentle Shell (#7195, #6767, #6691, #721 |
| a8d526f983 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(providers): bundle L3 — MiMo, DeepSeek, Google, Command Code and xAI adapter fixes (#5739) |
| a8e1bffc2b | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): roadmap for the 260805 bug-fix stack |
| a8ea0777bb | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | Allow additional instructions for routed compaction summaries (#9205) |
| a8f689f2c7 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(link): Remote Link Child auth, Child status page and Windows probe (#8972, #8999, #8985) (#9018) |
| a9196674b8 | 2026-08-15 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): plan the 260815 dual-lane release train |
| a91ebbdbe4 | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(plan): map the next implementation round and close the triage unit |
| a92beb6350 | 2026-08-13 | CODE | REJECT:docs-only | - | opencodex_17 | docs: add full Turkish coverage for all guides, reference, benchmarks, and troubleshooting pages |
| a938448d30 | 2026-08-28 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): fold roadmap audit r3 — pairing form mount chain + orphan .prev crash-window recovery |
| a94275c349 | 2026-07-22 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): 260722_issue_bug_sweep WP2 — RCA docs 002-007 (W/N/O/R/S/V clusters) |
| a95fed3835 | 2026-12-07 | MERGE | REJECT:refactor | - | opencodex_17 | Merge o3/carry-9287 into jun/wave-d-o3-windows-link-service |
| a971442f18 | 2026-07-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix: relay Codex alpha search requests (#89) |
| a9963bfc34 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(providers): backfill Token Plan output limits on roster refresh (#7576) |
| a9a17b40bb | 2026-09-13 | CODE | REJECT:test-only | - | opencodex_17 | test(service): retarget launchd-repair source oracles at split leaves [skip ci] |
| a9a2e41c22 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(plan): correct deferred updater requirement citations |
| a9bc24739b | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): split 050 into 051 (abort guard + queue cap) / 052 (pull-driven) with DECIDED semantics folds |
| a9c5f16f0a | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(rss-harness): clamp pauses to monotonic deadlines and split warm-gate errors |
| a9c6f8e875 | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_17 | test(routing): cover review-round fixes for health, policy, and indexer (RI-06) |
| a9d5a80c2d | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(codex): verify service manager identity before census delegation (carry #6379) (#6397) |
| a9dd24f086 | 2026-06-19 | CODE | REJECT:repo-specific | - | opencodex_17 | feat(70): Windows/Linux use own OAuth storage, drop secret-tool detection |
| a9e389578c | 2026-08-02 | CODE | REJECT:test-only | - | opencodex_17 | test: reset ACL runner before fixture cleanup |
| a9ea013786 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(client): read hub state over the data plane, and never degrade to local state |
| a9fb95053d | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | Harden durable runtime ownership against stale consent and unsafe replacement (#5406) |
| a9fc942332 | 2026-06-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(web-search): support native action.search.queries (batched queries) |
| aa09c2ce3f | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(zcode): carry reasoning ladders and image input into the provider_config.json store (#6828) |
| aa09facfa4 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(codex): report the selected model's base prompt in the prompt probe (#4964) |
| aa0bb805f7 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(link): restore Child file integrations before shutdown (#8803) |
| aa0e221216 | 2026-08-07 | CODE | REJECT:repo-specific | - | opencodex_17 | fix(probe): harden Windows ownership evidence |
| aa16a71e01 | 2026-08-30 | CODE | REJECT:test-only | - | opencodex_17 | test(windows): preserve external prompt path semantics (#2972) |
| aa2220726e | 2026-07-30 | DOCS | REJECT:docs-only | - | opencodex_17 | docs: require primary-source evidence for canonical provider presets |
| aa2406b965 | 2026-09-23 | CODE | REJECT:repo-specific | - | opencodex_17 | fix(codex): bundle lane D — Codex home and WSL runtime discovery, integration status, quota locks, discovery s |
| aa3dfcc7d3 | 2026-09-10 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): record the 2.50.0 release-readiness decision |
| aa660dc0cb | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(update): fail-closed reclaim and port probes after review |
| aa829d536f | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(dashboard): Codex CLI update tab over the existing plan/apply/jobs API (#8540) |
| aa8851f38d | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(codex): propagate routed DeepSeek and GLM effort |
| aa9df919a5 | 2026-08-17 | MERGE | REJECT:no-windows-mechanism | - | opencodex_17 | Merge pull request #1925 from lidge-jun/codex/wave5-windows-failclosed |
| aaa3c20f3f | 2026-11-07 | CODE | REJECT:repo-specific | - | opencodex_17 | Fix launcher signal race and chat-completions network flake (#8289) |
| aabee91d88 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(quota): report unlimited A6API keys instead of hiding them (#1171) |
| aac6ce7840 | 2026-06-25 | CODE | COVERED | windowstyle-hidden-vs-windowshide | opencodex_17 | fix: add windowsHide to detached proxy spawns |
| aaccef7381 | 2026-08-30 | CODE | REF | localized-cli-output-parsing #76 | coordinator | fix(service): decode CJK schtasks output and let the task listing finish (#2918) |
| aae9426ea6 | 2026-08-02 | CODE | REJECT:test-only | - | opencodex_17 | test(ci): budget the server-bind and tsc-spawn cases the windows runner measured over 5s |
| aaf7aefc62 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(providers): add OrcaRouter (OpenAI-compatible adaptive router) |
| ab13a77f35 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(i18n): add Spanish dashboard and README (#8706) |
| ab20600d98 | 2026-09-06 | CODE | REJECT:release-ci | - | opencodex_17 | ci(macos): apply canonical serial test isolation policy |
| ab4478d155 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): root-cause the NIM classification failures, land a smaller honest design |
| ab48beb09b | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(darwin): require complete socket tables for listener ownership |
| ab53742752 | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(server): serve the desktop bundle's dashboard from an ocx the app did not start (#6722) |
| ab5398b0fc | 2026-09-23 | CODE | REJECT:release-ci | - | opencodex_17 | ci: scope macOS, Rust and app-bundle jobs to the shipping boundary (#5567) |
| ab5807267e | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(adapters): bound GLM checkpoint envelope detection work (#6193) |
| ab5a20cc38 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(server): match browser extension CORS origins by scheme+authority |
| ab5b04a77c | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | feat(codex): carry account pause controls onto dev2-go (#667) |
| ab6d0114c0 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(go): replan retained release assets |
| ab8850e62c | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(providers): make the Muse quota mint spacing atomic, and stop overclaiming |
| ab9a39743a | 2026-08-05 | CODE | REJECT:docs-only | - | opencodex_17 | docs(codex): the spec still described the implementation two fixes ago |
| ab9e517780 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(link): show local-update guidance instead of Update for Windows npm Children (#9181) |
| abae31a4c3 | 2026-09-17 | CODE | COVERED | async-child-holds-dir-after-stop | opencodex_17 | fix(lib): let a killed child actually die before anyone deletes what it holds (#4849) |
| abb402e53c | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(integrations): round 2 fails too — the phase map is the defect, not the fixes |
| abb4dbc326 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(go/cli): force a fresh browser identity when adding or reauthing an account |
| abc932d143 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(desktop): provide paired authority for compatibility controls (#7775) |
| abcda8e134 | 2026-09-01 | DOCS | REJECT:docs-only | - | opencodex_17 | docs(devlog): record the 2026-08-31 non-priority-70 bug triage round (#3114) |
| ac0833bc55 | 2026-10-30 | CODE | COVERED | bigint-file-identity-on-windows | opencodex_17 | fix(windows): bigint probe identity in runtime preflight; release CC-Switch F3 WAL handles (#7986) |
| ac2e7dfb0e | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | Honor max omission before native ultra clamping (#8284) |
| ac387f8d9b | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_17 | fix(go/server): send the CSP framing directive, not just the legacy header |
| ac39093a7f | 2026-08-18 | MERGE | COVERED | atomic-rename-loses-to-scanner | opencodex_17 | Merge pull request #1947 from lidge-jun/codex/win-031-retry-counters |
| ac402f3323 | 2026-08-02 | CODE | REJECT:ui-only | - | opencodex_18 | fix(gui): collapse the API tab overview to a single column |
| ac48d382f4 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): split the PR-target gate out after three audits broke three designs |
| ac4bfead2e | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(go/cli): give config the oracle's dot-path surface |
| ac65aa7924 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(quota): bound snapshot persistence under sustained updates (#7666) |
| ac87703657 | 2026-09-16 | CODE | REF | createprocess-cmdline-32767 #76 | coordinator | fix(service): stage elevated Task Scheduler XML instead of inlining it (#4692) |
| ac8c0d2dfd | 2026-08-17 | CODE | COVERED | join-semicolon-splits-startprocess | opencodex_18 | fix(windows): preserve scheduled-task elevation launcher arguments (#1860) |
| ac8f15816d | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(go): complete CLI composition parity |
| aca5ccfcc2 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(catalog): infer custom-provider context windows from model metadata (#7024) |
| acb064acd3 | 2026-09-12 | CODE | REJECT:test-only | - | opencodex_18 | test(update): use native host pnpm shim fixtures |
| acbb1f75a0 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(lab): retain unconfirmed scratch without marker writes or age sweeps |
| acca283535 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(service): one service-manager probe, not two |
| accd560399 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(go/cli): make the shared client race-safe and stop dropping empty filters |
| accd69444c | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(server): wait for a complete Bun before restarting onto a replaced package tree (#6569) |
| acf40a2446 | 2026-12-04 | CODE | REJECT:test-only | - | opencodex_18 | test(update): register identity reads and the dpkg-query lookup in the update lint; let a quota prime finish b |
| ad09340d79 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(opencode): advertise per-model image capabilities in the exported config (#4300) |
| ad1a6a94d7 | 2026-12-02 | CODE | REJECT:repo-specific | - | opencodex_18 | fix(claude): address review on project dotenv stripping |
| ad3e3d1871 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(providers): default Moonshot API to K3.1 Pro and retire K2.5 (#7880) |
| ad3eb91895 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(link): keep the orphan checks working when a stale pidfile cannot be removed, and check a gained link's pi |
| ad5285e415 | 2026-09-07 | MERGE | REJECT:refactor | - | opencodex_18 | fix(container): persist Codex home separately (#3788) [skip ci] |
| ad57ced800 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): 2.8.0 bugfix loop — root-cause research (000) |
| ad58656e7c | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(codex): merge WP11 into WP12 and rewrite the body, not just the preamble |
| ad5c1d9bfd | 2026-07-03 | MERGE | REJECT:refactor prior | - | opencodex_18 | Merge dev into preview — issue #44 cancel finalization + windows-deploy close-out |
| ad5cb62137 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(service): stop reporting success for a launchctl load that failed |
| ad6283191d | 2026-08-16 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): record the Wave 0/1/2 closeout outcome |
| ad634017e3 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(claude-remote): add SSH reverse-tunnel 1P provisioning, API, and CLI |
| ad70ec2a84 | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): fix round-2 review findings in the Wave 3/4 plan |
| ad886010be | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_18 | docs: expand phase 100 Codex parity research |
| ad8eaa31bf | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(bridge): stop a quoted memory-citation tag from truncating answers (#8044) |
| ad90489421 | 2026-08-13 | CODE | REJECT:test-only | - | opencodex_18 | test(chat): prove native bounded reader releases on overflow (#1467) |
| ad968e6033 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): plan auth-detected auto mode for the Claude connection |
| ada8582931 | 2026-09-05 | CODE | REJECT:refactor | - | opencodex_18 | refactor(providers): isolate OpenAI destination classification (split S02 L1/4) |
| adae0d925d | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(providers): add Command Code preset with live model discovery |
| adb380f70c | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(cli): ocx service — run as a background service (Cycle 6) |
| adcf8a7536 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(claude): fall back to native launch when routing is off (#3563) |
| ade27f4ebd | 2026-10-15 | CODE | REF | bigint-file-identity-on-windows #76 | coordinator | fix(usage): keep usage-ledger file ids exact so Windows NTFS ids stop colliding (#7089) |
| ade8155c3c | 2026-09-17 | CODE | REJECT:test-only | - | opencodex_18 | test(budget): restore the 45s spawn signal and stop hardening a disposable port (#4834) |
| adf3072185 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(ci): isolate storage policy tests from Linux shards |
| ae057c4211 | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(service): recover a stale launchd job with bootout before load |
| ae133467ee | 2026-06-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(provider): add google-vertex (Vertex AI) provider port |
| ae18374966 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix: commit shim state inside guarded repair |
| ae2c3297da | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(control-plane): expose route decision explanations (RI-09) |
| ae3bcf9d1a | 2026-08-26 | DOCS | REJECT:docs-only | - | opencodex_18 | devlog(260826_cursor_responses_gap): wire/NDJSON QA round (W1-W8) |
| ae4b0d753b | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): fix the clamp plan's child-scan guard before it reintroduces #511 |
| ae6f3e1f3d | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | Fix stale Codex shim repair |
| ae95f2da51 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(test): isolate service state from the shared startup home (#7161) |
| aea911fa26 | 2026-06-28 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(usage): Phase 6 plan for provider pool merging |
| aeb16e1cea | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(doctor): carry Bun provenance through execPath relaunches too |
| aeb74231da | 2026-08-01 | CODE | REJECT:test-only prior | - | opencodex_18 | ci: route the windows leg to a self-hosted runner on trusted events only |
| aeb86cb647 | 2026-09-10 | MERGE | REJECT:refactor | - | opencodex_18 | Merge the terminal-validation fix (#4120) into quota-deferred registration |
| aec37c1e7a | 2026-11-07 | CODE | REJECT:ui-only | - | opencodex_18 | feat(gui): design system v2 — redesigned dashboard, navigation and desktop app (#8105) |
| aeebf11e5a | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat: add Claude Haiku 5.5 pricing, catalog rows and request contract (#6744) |
| aeeddfc24f | 2026-09-10 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): record the verified 2.50.0 release artifacts |
| af0f452ce8 | 2026-06-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(lib): add AWS eventstream decoder (kiro/bedrock foundation) |
| af11b4e5b2 | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(service): align WSL Codex home ownership |
| af11c58797 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(connections): read-only client connection view and Claude first-party preview (#9108) |
| af1229de8e | 2026-08-18 | MERGE | REF | bun-ps-windowstyle-argv #76 | coordinator | Merge pull request #1944 from lidge-jun/codex/win-010-powershell-argv |
| af190effa9 | 2026-09-10 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): record the 2.50.0 promotion through main |
| af30dd90c5 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(adapters): carry Codex identity neutralize onto dev2-go (#638) |
| af314b0a71 | 2026-09-03 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): close out the bug-labelled drawdown campaign (#3311) |
| af358141e5 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(cli): succeed ensure for validated connected clients (#6427) |
| af38c95668 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(desktop): switch the active account from the menu bar panel (#5931) |
| af3f8f8427 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | Serialize uninstall manifest updates under one cross-process lock (#8121) |
| af4f744c75 | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(transport): decode content-coded responses on the pinned direct route (#5126) |
| af5f4ac11c | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(go/oauth): accept the oracle's string utilization and bound the probe |
| af692bb7ae | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(routing): address CodeRabbit review round (RI-06) |
| af708f4628 | 2026-09-16 | CODE | REJECT:test-only | - | opencodex_18 | test(combos): pin the upstream context_length_exceeded terminal shape [skip ci] |
| af73ffcb7e | 2026-08-14 | CODE | REJECT:test-only | - | opencodex_18 | test(lab): harden provenance recovery regressions |
| af9d608d81 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(cli): make the transport fixes reachable and cover tray |
| afafe6d360 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(cli): preserve server-issued batch for role suggestion --apply (#8022) |
| afb011f1cf | 2026-07-10 | CODE | REF | caller-picks-interpreter-not-shebang #66 | coordinator | fix(win): skip non-executable shim backups in codex probe candidates |
| afb11755db | 2026-08-31 | CODE | REJECT:test-only | - | opencodex_18 | test(responses): stop the shutdown-cleanup reserve from expiring under load (#3055) |
| afc6697ea9 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(lab): lstat symlink squatters before artifact create |
| afd0bcf607 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(oauth): reset-first strategy for generic OAuth pools (carry #5408) (#7167) |
| afd473c08a | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix: reject ambiguous local routing state |
| afd487b6d0 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(release): stream progress while watching a dispatched release (#8330) (#8367) |
| afd76e0b81 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(mistral): ship per-model effort ladders and fold native Chat ultra (#8259) |
| afdd38ff43 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(windows): align quota closeout with exact-head check receipt |
| afdd5a5686 | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(codex): the non-gating snapshot does not typecheck as a design |
| afe22b204f | 2026-08-27 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): hardening inventory and remediation roadmap for dev |
| aff83eb49f | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(server): RSS memory watchdog + authed /api/system/memory endpoint (#314 WP3) |
| b006be1cf3 | 2026-06-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(p5): React GUI 대시보드 — Dashboard, Providers, Logs |
| b01a705191 | 2026-07-16 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): grok-build hardening roadmap unit — 000 plan + 010-050 diff-level decade docs, 6-round audit syn |
| b031cd18e2 | 2026-08-01 | MERGE | REJECT:refactor | - | opencodex_18 | merge(dev): absorb #827 isolate settle and ACL stub fixes |
| b04b8729ea | 2026-07-28 | DUP | DUP | 461de39615 | patch-id | chore: stop tracking local agent session state (#567) |
| b0571c9ce6 | 2026-06-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(quota): forward configuredPlan through pool quota fetch for Go/Free accounts |
| b0599916a6 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(link): teach a Child its Home's link WebSocket state and open the Home leg (not wired yet) (#8614) |
| b0839efd42 | 2026-07-31 | MERGE | REJECT:refactor | - | opencodex_18 | merge upstream/dev into fix/764-winsw-env-and-liveness-probe |
| b0870755d9 | 2026-06-21 | DUP | DUP | 367c642764 | patch-id | [agent] docs: devlog/210 plan — Anthropic SDK adapter port |
| b08e14e914 | 2026-09-04 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(site): describe the refresh-all-quotas control in zh-cn and ru (#3472) |
| b08ea715cf | 2026-08-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(cursor): classify bare 0-token resource_exhausted as context overflow (#2320) |
| b0900e556e | 2026-09-07 | MERGE | REJECT:refactor | - | opencodex_18 | chore(release): promote 2.45.0 to main (#3813) |
| b09c9302c4 | 2026-10-29 | CODE | REJECT:test-only | - | opencodex_18 | test(codex): retain bounded Windows plan refusal diagnostics (#7937) |
| b09ef15c6f | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(devin-cli): import the CLI credential and make it an account provider (#4335) |
| b09f88c46e | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(chatgpt): spendCredits lifts the credit-variant limit gates in the app-server shim (carry #9053) (#9320) |
| b0b884b2c9 | 2026-10-03 | CODE | NEW | unquoted-run-executable-path #66 | coordinator | fix(desktop): quote Windows login executable paths (carry #6479) |
| b0ca829066 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(providers): grok-4.7 parity with grok-4.6 across xAI, Devin, OpenCode Go, Command Code and Cursor (#5599) |
| b0cde12082 | 2026-07-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(claude): honor Claude Code /effort via adaptive output_config wire |
| b0cecd9a21 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(integrations): close the feature — localized refusals, honest docs, invariants |
| b0dee82ff9 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(service): drop wait keyed on schtasks /end failure |
| b0e2a41f67 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(update): stop copying Error.name, and validate the /healthz version at entry (round 12) |
| b0e893e715 | 2026-08-27 | CODE | REJECT:test-only | - | opencodex_18 | test(ci): import the cleanup helper without a lint suppression |
| b0ee2f4e84 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(go/google): carry the Cloud Code Assist project id to the adapter |
| b0f1739742 | 2026-08-18 | CODE | REJECT:test-only | - | opencodex_18 | test(codex): centralize shim recursion-guard sanitization |
| b11446c0b2 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(go): surface OAuth account health |
| b114822057 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(sync): ocx sync --child and --restart-children for linked Children (#8526) |
| b124c4b353 | 2026-10-03 | DOCS | REJECT:docs-only | - | opencodex_18 | docs: plan independent Lane C stabilization carries |
| b12658e4a3 | 2026-08-25 | DOCS | REJECT:docs-only | - | opencodex_18 | devlog: OAuth login UX roadmap unit (260825) |
| b13161e978 | 2026-09-28 | CODE | REJECT:test-only | - | opencodex_18 | test(proxy): assert split transport bypass precedence |
| b14b741dc2 | 2026-09-01 | CODE | NEW | schtasks-xml-output-encoding #66 | coordinator | fix(service): Windows cold-start budget and code-page-mangled scheduler paths (rebase of #3104) (#3134) |
| b16bc0978b | 2026-10-29 | CODE | REJECT:release-ci | - | opencodex_18 | ci(windows): refresh weights and spread suite over eleven shards (#7923) |
| b1755d41fa | 2026-08-12 | CODE | REJECT:ui-only | - | opencodex_18 | chore(gui): migrate linting from ESLint to Oxlint |
| b1832a3e37 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(codex): retire stale short-window quota after plan changes (#7002) |
| b18430a284 | 2026-12-07 | CODE | REJECT:test-only | - | opencodex_18 | test: isolate CODEX_HOME and apply SERVER_BUDGET_MS to classifier and model-switch server tests |
| b197bc95f7 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(codex): bundle luvs01 client, catalog, prompt and account-pool fixes (L6) (#5609) |
| b19daa42a8 | 2026-11-06 | CODE | REJECT:ui-only | - | opencodex_18 | fix(gui): prioritize critical credits in quota summary (#8223) |
| b1a659e7a2 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(tray): fail tracked actions before state success |
| b1ae178ec5 | 2026-09-22 | DUP | DUP | 2b8b007775 | patch-id | fix(release): carry checksum and signature repair to main (#5546) |
| b1b60e880c | 2026-09-23 | CODE | REJECT:release-ci | - | opencodex_18 | ci: limit service and issue-quality push runs to release lines (#5568) |
| b1b6dcae83 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(link): let a Remote Link carry an explicit, exclusive SSH route (#8615) |
| b1be256471 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(history): repair resumed relay contracts and hosted regression fixtures |
| b1cf248e79 | 2026-08-28 | MERGE | REJECT:refactor | - | opencodex_18 | Merge pull request #2778 from lidge-jun/codex/ocx-capability-registry |
| b1cfd25188 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(clients): carry audited split plan for config-export foundation |
| b1d0f8a74c | 2026-07-31 | MERGE | REJECT:refactor | - | opencodex_18 | Merge branch 'dev' into fix/764-winsw-env-and-liveness-probe |
| b1f299dfb3 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(config): complete wt4 cherry-pick resolution — keep ephemeral ACL release with symlink targets |
| b1f33ab8e1 | 2026-07-31 | MERGE | REJECT:refactor | - | opencodex_18 | Merge pull request #805 from lidge-jun/fix/764-winsw-env-and-liveness-probe |
| b1f39cd76f | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix: verify configured credentials by content, route the tray to the connected hub, and make the headerless pr |
| b2005b493b | 2026-07-25 | CODE | REJECT:repo-specific | - | opencodex_18 | fix(service): replace elevated temp-file IPC with protocol exit codes |
| b20af6668c | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_18 | test(layout): move adapters, responses, lab, gui into tests/<domain>/ (#3497) (#3513) |
| b20ea69ebc | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(link): Remote Link recovery texts never send the operator to disconnect a Child another link owns (#8685) |
| b2142586ad | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(codex): attribute Spark 5h header windows to the model limit, not the account short slot |
| b233a8efee | 2026-11-17 | CODE | COVERED | localized-cli-output-parsing | opencodex_18 | fix: R5 platform and test-hygiene lane (zh-CN/ko-KR checked stop, Windows git config, test network guard) (#88 |
| b25274bf12 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(cursor): harden structured-edit apply_patch conversion |
| b263b0866b | 2026-11-09 | DUP | DUP | 6ce65a5a44 | patch-id | fix(quota): read Kimi Coding Plan usage from the regional kimi.ai origin (#8399) (#8403) |
| b284bcfeee | 2026-07-23 | CODE | REJECT:refactor | - | opencodex_18 | refactor(server): split management-api.ts (1940) into 7 domain route modules + facade |
| b28f23d780 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(update): recognize standalone installs in CLI update checks (#7063) |
| b2921e82d2 | 2026-06-28 | CODE | REJECT:repo-specific prior | - | opencodex_18 | fix(windows): clean stale service pid files |
| b29bbb440a | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(clients): preserve exact Aside file identities [skip ci] |
| b2a175f9b5 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(update): recover dashboard proxy without requiring Background Service |
| b2bbbb23b4 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(go): read the effective active account everywhere rotation can move it |
| b2bd6ce530 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(service): backend-preserving update paths + README SoT correction (#165, #166) |
| b2d1761f3a | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(status): name a standing startup refusal in ocx status and ocx doctor (#9334) |
| b2d27e35a2 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(clients): read role mirrors through nonblocking descriptors (carry #6460) |
| b2db36f70e | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(release): gate dry-run, Go CI, and embedded GUI |
| b2dc3c3c58 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): 260726 grok build production roadmap — blocker inventory + upstream source evidence + 5 implemen |
| b2e47bd26d | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | perf(ollama): count fragmented NDJSON bytes incrementally (#8015) |
| b2fdc46b4f | 2026-12-03 | CODE | REJECT:test-only | - | opencodex_18 | test(storage): finish server teardown before switching fixture homes (#9294) |
| b304e8dfed | 2026-07-18 | CODE | REJECT:ui-only | - | opencodex_18 | feat(gui): provider workspace rail slice with kind classification (pr139 rebuild WP080a) |
| b310d1826a | 2026-08-12 | CODE | REJECT:repo-specific prior | - | opencodex_18 | fix(providers): keep hand-edited context windows through a POST overwrite (#1535) |
| b3210158aa | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(link): keep implicit Home Desktop and Grok intent to startup scope |
| b3373c96c7 | 2026-11-08 | CODE | REJECT:ui-only | - | opencodex_18 | fix(gui): show WorkBuddy credit balance in quota bar (#8323) |
| b33fc56656 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(cli): add `ocx codex` launcher mirroring `ocx claude` (#7346) |
| b349601817 | 2026-06-29 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(kiro): record model resolver evidence |
| b35c7544dc | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(test): keep test git off the developer's repository when GIT_DIR is inherited (#8652) |
| b378414488 | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_18 | test(update): isolate recovery child Codex home |
| b378a43d81 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(codex): retain the native-main login only through a rewrite (#7345) (#8766) |
| b383b1fa83 | 2026-10-29 | CODE | REJECT:test-only | - | opencodex_18 | test(link): give Windows Child HTTP non-deadline scenarios a realistic budget (#7921) |
| b394b035bf | 2026-08-20 | CODE | REF | lf-pure-transform-mixes-eol #76 | coordinator | fix(claude): remove a CRLF hook block instead of reporting a false success |
| b398a7cc91 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(api-keys): give every key an identity you can act on |
| b3acb71d5f | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_18 | test(acl): closing the shortcut was not the same as closing the axis |
| b3cd913176 | 2026-10-15 | CODE | REJECT:refactor | - | opencodex_18 | refactor: break config-facade import cycles (189 -> 59 static cyclic modules) (#6454) |
| b3d445d8ec | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | chore(repo): remove agent scratch files and guard against them (#6140) |
| b3dfdc23bd | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(startup): keep the repair choice across the health cache and the remaining advice |
| b412f8880a | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | Run overflow diagnostic controls before batch failures |
| b419045b58 | 2026-07-17 | DOCS | REJECT:docs-only | - | opencodex_18 | docs: lock OpenAI hardening roadmap |
| b42239a3df | 2026-08-12 | DUP | DUP | 6f2be35148 | patch-id | perf: route ChatGPT Codex upstream turns over responses_websockets |
| b42d573331 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(responses): gate service_tier by provider capability, preserve DeepSeek reasoning replay |
| b4303bb9eb | 2026-09-01 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(devlog): record the wp6/wp5/wp4 entitlement stack outcome (#3079) |
| b438ca5603 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(ci): scan markdown fences in linear time (#5779) |
| b43c2c6d3e | 2026-08-11 | CODE | REJECT:test-only | - | opencodex_18 | test(codex): cover failed refresh probes |
| b43f931465 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(service): bind Linux health sentinel recovery to pidfd (#7133) |
| b46db27b55 | 2026-10-29 | CODE | REJECT:test-only | - | opencodex_18 | test: separate recovery PID evidence and budget cold Windows fetches (#7915) |
| b476c6851e | 2026-06-28 | DOCS | REJECT:docs-only | - | opencodex_18 | docs(cli): plan gpt pro hardening follow-up |
| b47c72bc97 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(go): ignore any supplied key shape, and stop lowercasing access sections |
| b496370217 | 2026-07-20 | DOCS | REJECT:test-only prior | - | opencodex_18 | docs(devlog): windows service implementation roadmap (040-070) after sol audit round 1 |
| b499227d7c | 2026-09-09 | DOCS | REJECT:docs-only | - | opencodex_18 | devlog: match the plan example to the implemented waitForOwnedChildReady helper |
| b4b7220217 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(go/cli): validate config candidates against the defaults, not a zero value |
| b4cc5e8b40 | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(update): validate configuration before stopping services (#8227) |
| b4d30f5588 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(update): recognise a Debian package install and name its update command (#9336) |
| b4f7f30a12 | 2026-06-28 | CODE | REJECT:repo-specific prior | - | opencodex_18 | fix(windows): expose bun runtime diagnostics |
| b4f963d868 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix: address provider capacity review feedback |
| b5074291f8 | 2026-08-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(codex): selection order for the account pool |
| b509b01b7a | 2026-09-23 | CODE | REJECT:ui-only | - | opencodex_18 | feat(gui): autosave featured subagent roster edits (#5644) |
| b50cc8050f | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(management): passive GET /api/quota-pool (ocx.quota-pool/1 producer) (#7476) |
| b51425be2f | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(go): WP10 Claude Code compatibility |
| b52f316d83 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(catalog): preserve on-disk rows on default sync |
| b538531bd9 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(combos): enroll text-only members in vision sidecar (carry #4932) (#7162) |
| b53b5d26e2 | 2026-10-30 | CODE | REJECT:test-only | - | opencodex_18 | test(cc-switch): finalize the F1/F2 fixture statements before cleanup (#8002) |
| b540300df2 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | Show passive API-key rate-limit headroom (#8297) |
| b54a21cde3 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(update): recover through launchd/systemd before an unsupervised fallback (#7043) (#7074) |
| b551d297a0 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(command-code): address review findings on OAuth, images, and metadata |
| b5563d438d | 2026-08-26 | DOCS | REJECT:docs-only | - | opencodex_18 | devlog: record the community bug sweep (#2636) |
| b55b69b59e | 2026-11-12 | CODE | REJECT:ui-only | - | opencodex_18 | feat(gui): Child versions, actions and automation policy on the Remote Link page (#8581) |
| b5777aa2d6 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | feat(meta): surface the active account's observed subscription windows at provider level (#3363) |
| b57c062663 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | Bun 1.3.14 isolated-worker panic: runtime bug, no standalone Windows reproduction | coordinator | fix(ci): skip bun --isolate on Windows runners |
| b597f5f03d | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_18 | docs: attach hosted-build Console recovery label evidence |
| b59c3fb835 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(go/server): decode zstd request bodies instead of rejecting them |
| b5aabc02f0 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(codex): never unlink a shim wrapper we did not write |
| b5c484839e | 2026-06-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(codex-catalog): allowlist native slugs so legacy models never advertise |
| b5d44a5346 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(google): anchor the CCA session id on the client thread id (#1297) (#1311) |
| b5f627550c | 2026-07-15 | CODE | COVERED-NOT-CITED | ps-file-extension-dispatch (REF dropped on verification: Adjusts a Windows .cmd test fixture; no PowerShell -F | coordinator | test: make v2 mode CLI fixture accept Windows codex.cmd enable args |
| b5f690bdbb | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix: preserve shadow-call user turns, honor ZCode dataBaseDir, forward Qoder Global images (#6921, #6932, carr |
| b5f81ac4b9 | 2026-07-19 | CODE | REJECT:test-only prior | - | opencodex_18 | fix(tests): widen kiro sqlite suite timeout for Windows CI cold runners |
| b60a6283cc | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(codex): close pool eligibility inside the caller-owned preview read fence (#4883) |
| b60d596bdd | 2026-12-07 | MERGE | REJECT:refactor | - | opencodex_18 | Merge o3/carry-9384 into jun/wave-d-o3-windows-link-service |
| b61a86e80f | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_18 | fix(kiro): count bonus credits and retry a burst 429 on the same account (#9307) (#9321) |
| b62d378e76 | 2026-07-24 | CODE | REJECT:release-ci | - | opencodex_19 | ci: add Go CI workflow — build + test + race + cross-compile + e2e on 3 platforms |
| b6337374d8 | 2026-07-10 | CODE | REJECT:docs-only | - | opencodex_19 | docs: refresh guides and localized site |
| b633b98323 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(client): fence loopback-bootstrapped GUI sessions from machine mutations (#4994) |
| b63e86a8b1 | 2026-08-06 | CODE | COVERED-NOT-CITED | lf-pure-transform-mixes-eol (REF dropped on verification: Tests preserving an external-provider CRLF config un | coordinator | test(codex): #1090 regression — CRLF external-provider config survives inject byte-for-byte |
| b63f5c80fa | 2026-06-25 | CODE | COVERED-NOT-CITED | bom-less-ps1-cp949 (REF dropped on verification: Handles BOM in JSON configuration, not BOM-less PowerShell sc | coordinator | fix: harden Windows Codex integration |
| b65c470ced | 2026-08-07 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): plan the #1102 loopback listener after five audit rounds |
| b669369aa2 | 2026-08-14 | CODE | REJECT:refactor | - | opencodex_19 | fix(lab): address public evidence review findings |
| b669e282b2 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(go): sync server with latest TypeScript |
| b66ec3db66 | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(responses): fail closed when a routed provider calls an undeclared tool |
| b670ddb3eb | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(combo): stop the prompt-cache usage leak — replay native Messages on Anthropic children (#7374) |
| b692a8a333 | 2026-10-30 | CODE | REJECT:test-only | - | opencodex_19 | test(history): corrupt the index the health query plan actually reads (#7995) |
| b697756cdb | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(update): avoid PATH lookup for systemd-run (#6037) |
| b6a2d284a0 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(gui): add sidebar star and update orbs |
| b6c39ac844 | 2026-08-01 | CODE | REJECT:repo-specific (prior) | - | opencodex_19 | revert(ci): keep Windows Cross-platform job at 30m |
| b6c7c0afee | 2026-08-23 | CODE | REJECT:refactor | - | opencodex_19 | refactor(config): extract proxy process-state ownership (#2387) |
| b6c9f2e862 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(go/oauth): port the opt-in Anthropic account pool |
| b6cd260dff | 2026-07-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(config): two-setting sidecar GUI + Claude override + management API |
| b6d325079f | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(responses): relay Darwin rewrites eagerly |
| b6dffa0584 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(codex): preserve signed-in quota across duplicate pool entries (#7144) |
| b6ec62ae43 | 2026-10-08 | CODE | REJECT:test-only | - | opencodex_19 | test(claude): drain config-dir ACL hardening before removing picker-startup roots (#6748) |
| b6ece844d7 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(codex): sandbox runtime probe CODEX_HOME so --version side effects never dirty the user's home |
| b6ed7ebcaf | 2026-07-31 | CODE | REJECT:docs-only | - | opencodex_19 | plan(structure): map the SOT refresh with a measured drift inventory |
| b6fd05c670 | 2026-12-04 | CODE | NEW | optional-vbscript-wsh-launcher #67 | coordinator | fix(windows): complete standard-user scheduler installs without VBScript (#9275) |
| b70f504e96 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(server): carry hub quota-window projection from #7959 (#8909) |
| b711ddf4aa | 2026-07-26 | CODE | REJECT:repo-specific | - | opencodex_19 | fix(service): use path-aware trusted executable containment |
| b7351ddef3 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(web-search): bound search replay ownership, reset replacement answers, and sidecar sends (#5575) |
| b78bfb8f00 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(oauth): recover Anthropic reset cooldowns (#6203) |
| b7b34a9ff4 | 2026-08-20 | CODE | REJECT:repo-specific (prior) | - | opencodex_19 | fix(windows): widen the identity-lookup budget on CI runners only |
| b7b6a58b27 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(gui): render the whole prompt-layer taxonomy, with a read-only dialog |
| b7c47f55cc | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(gui): check the probe response status before trusting its body |
| b7c678c0d7 | 2026-07-29 | DUP | DUP | 341d4863a5 | patch-id | fix(windows): carry async ACL harden onto dig2-go (#645) |
| b7e01c16ee | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | security(desktop): bump updater to 2.14.1 and align Rust 1.90 (#8039) |
| b7f106ea3f | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(claude): log a stalled or over-cap passthrough stream as a 502 incomplete row (#6354) |
| b7f6272a55 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(go): promote codex providers server update to S3 |
| b7fd7882e9 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(gui): make the layer-copy maps actually exhaustive, and finish the dialog |
| b80e74abaa | 2026-07-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | Revert "feat(gui): add cyberpunk routing mockup" |
| b81a984443 | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(lab): record CL-02 merge and hardening follow-up |
| b81c435518 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(minimax): align split-reasoning wire schema with the official reasoning_details contract (#3132) |
| b829320b87 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(hardening): bound pairing attempts and add session logout |
| b82c5a9d9f | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(cli): resolve nested help without running commands |
| b83abd6630 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_19 | docs: plan verified A stack closeout and strict merge gates |
| b8548fb359 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(responses): scope custom tools by model (#7507) |
| b8678353ac | 2026-07-24 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): refresh dev2-go rebase evidence |
| b897324060 | 2026-09-13 | CODE | REJECT:docs-only | - | opencodex_19 | docs(codex): distinguish missing captured candidates from unusable paths |
| b8983f88c8 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): bugfix 864 results |
| b89bbfb083 | 2026-10-09 | CODE | REJECT:product-feature | - | opencodex_19 | feat(desktop): own the ocx terminal command on PATH (#6816) |
| b8ad97abfc | 2026-08-27 | CODE | REJECT:release-ci | - | opencodex_19 | ci: fetch tags on the Windows suite leg too |
| b8d06ea059 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(catalog): resolve the verbosity default from config, not the registry (#2582) |
| b8d9036950 | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): close release-train unit with v2.11.1 outcome record |
| b8f6db2a49 | 2026-09-10 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): record the six-lane regression audit result for 2.50.0 |
| b913faeb03 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(storage): settle Worker join on darwin under isolate |
| b9211c4520 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(gui): custom prompt layers, editable and reorderable, with a linter |
| b925854c54 | 2026-08-01 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(plan): fence the background shells before shutdown ever snapshots them |
| b933aa2923 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(cursor): bound local installer manifests (#6319) |
| b93415e7e3 | 2026-09-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(server): honor rejected identity checks during port reclaim |
| b93b34ba64 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(link): preserve Codex cleanup ownership and defer local writers |
| b954c93a27 | 2026-08-20 | DUP | DUP | 077668384a | patch-id | fix(ci): key the Bun crash retry on the signature that is actually stable |
| b95dc5d429 | 2026-08-30 | CODE | REJECT:test-only | - | opencodex_19 | fix(test): scope test lock to user runtime (#2962) |
| b95f3e5905 | 2026-06-28 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(usage): Phase 7 plan + OPENCODEX_USAGE_DEBUG cue |
| b96cc1d8ea | 2026-08-13 | CODE | REJECT:test-only (prior) | - | opencodex_19 | docs: address CodeRabbit feedback on video bridge, opencode caution, windows memory table, and frontier string |
| b96ef7671e | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(go/server): report resident memory, not reserved address space |
| b97580fe55 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(codex): the shared substrate contract, as types |
| b98405af54 | 2026-07-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | harden(cursor): fail-closed native-local-exec default (revert permissive codex-sandbox default) |
| b993e662c7 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(link): read-only Home management, Home Codex settings and one CLI refusal on Remote Link Children (#6959) |
| b9ae6592da | 2026-07-29 | CODE | COVERED-NOT-CITED | execution-policy-file-block (REF dropped on verification: Scheduler elevation changes do not address execution | coordinator | fix(windows): tighten scheduler elevation boundary |
| b9c3b77b23 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(windows): archive verified six-shard stabilization evidence |
| b9d430bb5b | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | Migrate static policy consumers onto the resolved policy (#5174) |
| b9ddb31f54 | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(responses): lower ocx envelopes on native v1 compact (#8042) (#8151) |
| b9ebfd74dd | 2026-08-28 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): record wp4, including a test that could not detect its own bug |
| b9fb2c7366 | 2026-10-29 | CODE | NEW | windows-fast-pid-reuse #72 | coordinator | test(windows): use a never-allocated PID for the pending-child recovery fixture (#7949) |
| ba00ac79e8 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(routing): aggregate Codex pool quota evidence |
| ba0556d001 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(codex): retire a pool account's carried 5-hour window when WHAM shows none (#7980) |
| ba22ffd2d4 | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): close WP6 criterion 7 with a live spawn and its control |
| ba38dd62a6 | 2026-07-29 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(plan): map the remaining go-runtime parity work against the oracle and cli-proxy-api |
| ba68e9037b | 2026-08-04 | CODE | REJECT:docs-only | - | opencodex_19 | docs(service): document the repair subcommand and fix the stale launchd hint |
| ba7083f6c9 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(codex): the catalog writers, behind a permit they must present first |
| ba74a7c4af | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(go/bridge): relay tool_search calls and restore the MCP namespace |
| ba77eb8e9b | 2026-07-31 | CODE | COVERED-NOT-CITED | spawn-npm-enoent-einval (REF dropped on verification: Resolves a missing kiro executable and directory EACCES, | coordinator | fix(kiro): resolve the Windows kiro-cli executable without PATH |
| ba865da725 | 2026-10-13 | CODE | COVERED | async-child-holds-dir-after-stop | coordinator | test(compaction): stub the in-handler pre-route prime for the native pool block (Windows EBUSY) (#7091) |
| baa66c293a | 2026-11-12 | CODE | REJECT:docs-only | - | opencodex_19 | docs(i18n): add Spanish website and documentation (#7559) |
| baa7eae173 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(substrate): the writers we chose to keep were never excluded |
| baae9057b6 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(catalog): backfill a published context window onto a live routed row (#5023) |
| baaedf05ed | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(lab): make automation budgets rolling and attempt-safe |
| bab704bf7a | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(go): harden server concurrency and restart parity |
| bab8781648 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(integrations): sync MCode model capabilities (#2220 rebased) (#2276) |
| babf254b1d | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(responses): refuse input that cannot fit the model context window |
| bac82bdbc0 | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(integrations): re-scope to the two toggles that need no rollback engine |
| bada676a64 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(desktop): bind usage trials to fresh package proof (#7709) |
| baf3d023ed | 2026-08-15 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): plan the bug-PR merge loop disposition |
| bafb2e31a7 | 2026-08-01 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(plan): write the DeepSeek Responses wire roadmap to diff level |
| bb003b7aff | 2026-09-24 | CODE | REJECT:docs-only | - | opencodex_19 | docs(readme): put npm first and fold desktop downloads into small chips (#5718) |
| bb02e97dde | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(codex): require primary-window provenance before monthly evidence recovers a weekly plan |
| bb1b79859d | 2026-09-08 | CODE | REJECT:test-only | - | opencodex_19 | test(codex): isolate routing scratch homes and drain ACL work (#3974) |
| bb2c1c047d | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(lab): add bounded automation orchestration |
| bb36029ef9 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(codex): treat a missing Codex home as nothing to restore (#6820) |
| bb3826e5ff | 2026-06-28 | CODE | REJECT:repo-specific (prior) | - | opencodex_19 | feat(kiro): add per-model context windows from official Kiro catalog |
| bb38c4d5b1 | 2026-08-20 | DUP | DUP | 0a720d1e72 | patch-id | docs(devlog): record CI state and the campaign end state |
| bb3f3c2d0d | 2026-09-26 | CODE | REJECT:ui-only | - | opencodex_19 | fix: post-merge title bar layout fixes and the tests/cli batch hang (#5936) |
| bb3f9ad2d9 | 2026-06-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix: replace exec with spawn in openUrl to prevent shell injection |
| bb4a19a1af | 2026-11-25 | CODE | REJECT:test-only | - | opencodex_19 | test(cli): follow the per-endpoint inherited receipt count in the sibling stop oracle (#9114) |
| bb4c4a4f29 | 2026-08-01 | CODE | NEW | bun-windows-unref-drain-timer #65 | coordinator | fix(ci): stop Windows suite hang and ACL-timeout start abort |
| bb5aa976ea | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(go/management): let the dashboard restore a quarantined session |
| bb86289370 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(usage): bind the retained window to maxReadBytes and the digest to it |
| bb95d8c887 | 2026-07-31 | CODE | REF | startup-artifact-is-not-a-process #76 | coordinator | fix(service): harden Windows stop and verified PID kills |
| bb984ad472 | 2026-08-17 | MERGE | REJECT:refactor (prior) | - | opencodex_19 | Merge pull request #1881 from lidge-jun/fix/windows-icacls-trusted-path |
| bbc1a25681 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(go/usage): emit cost JSON keys the dashboard actually reads |
| bbd4e3350a | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(codex): renew opted-in main credits before expiry (#6692) (#6669) |
| bbe1fc19da | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(anthropic-pool): answer spent quota as a usage limit and lift Retry-After quota cooldowns on fresh reads ( |
| bbe473fdcc | 2026-12-04 | CODE | REJECT:repo-specific | - | opencodex_19 | fix: release lock and pidfile owners only on positive evidence the holder is gone (#9329) |
| bbe8355d11 | 2026-08-16 | CODE | REJECT:product-feature | - | opencodex_19 | feat(storage): protect Codex diagnostic logs - Part 2 (#1729) |
| bbf2aadeca | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(codex): keep the identity-change retry from upgrading a background refresh |
| bc00433e56 | 2026-08-11 | CODE | REJECT:docs-only | - | opencodex_19 | docs(lab): add JSDoc to CL-07 fabric module for CodeRabbit coverage |
| bc11e730d6 | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(claude): auto-context — conditional [1m] marking + AUTO_COMPACT_WINDOW 350k default |
| bc36d5b052 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(link): link WebSocket readiness follow-ups: settled memory acceptance, the Home counts link sockets, and t |
| bc5599921e | 2026-06-25 | DOCS | REJECT:docs-only | - | opencodex_19 | [agent] docs: devlog 320 bundled-bun npm install plan + research |
| bc62253247 | 2026-09-13 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(codex): link inspection contract from every source owner |
| bc628a95bb | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): carry the sweep plan onto the hosted-tool branch |
| bc648a2f84 | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(combos): reserve output headroom before a combo fallback (#4664) [skip ci] |
| bc668a2b2a | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_19 | docs: plan the upcoming Codex Spark retirement |
| bc774699b1 | 2026-07-02 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | fix(platform): loop 2 — catalog .cmd probe, OAuth dual-bind, hostname-aware stop, ~ expansion, Git-Bash shim |
| bc79e57db8 | 2026-07-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(provider): add MiMo Free -- keyless Xiaomi MiMo public tier |
| bc811e77d0 | 2026-07-29 | MERGE | REJECT:refactor | - | opencodex_19 | Merge dev: security hardening batch 1 and account-pool card fix |
| bc8dfdbd9a | 2026-08-11 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): correct the overclaims an independent audit found |
| bca30e5c63 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(provider): clamp Xiaomi MiMo public reasoning tiers (#1485) |
| bca36a1858 | 2026-07-27 | CODE | REJECT:docs-only | - | opencodex_19 | docs(plan): the second review found four more leaks, all reproduced first |
| bca6184281 | 2026-10-15 | CODE | REJECT:test-only | - | opencodex_19 | test(codex): use shared Windows attest spawn budgets (#7151) |
| bcb2b92e6f | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(cli): expose ocx resolve and ocx stop --json for embedding shells (#5383) |
| bcdbfc6ba7 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(claude): mark native Claude tiers 1M without an anthropic provider (#5826) |
| bd1065a85c | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(substrate): round 4 — a Critical that would have torn down the real proxy |
| bd1864905f | 2026-09-11 | CODE | REJECT:docs-only | - | opencodex_19 | docs(structure): restructure the maintainer SOT and gate it mechanically (#4276) |
| bd1b5f8624 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(codex): synchronize manual account pause across matching main and pool entries (#6624) |
| bd2f05e0c3 | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_19 | test: avoid incidental Windows ACL subprocesses in route intent fixtures |
| bd3049edbe | 2026-09-23 | CODE | REJECT:docs-only | - | opencodex_19 | docs(structure): split oversize docs and describe every source area (#5596) |
| bd3aa31923 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(lab): report the model gates the way the adapters actually match them (#2059) |
| bd4822bcea | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(integrations): preserve legacy selector grammar (#5401) |
| bd5c2ea906 | 2026-10-24 | CODE | REJECT:test-only | - | opencodex_19 | test: keep cold first-exec and PowerShell start out of two timed cases (#7598) |
| bd5d6ad481 | 2026-08-18 | MERGE | REJECT:refactor | - | opencodex_19 | Merge pull request #1945 from lidge-jun/codex/win-020-wrapper-killer |
| bd712ac0f4 | 2026-11-15 | CODE | REJECT:docs-only | - | opencodex_19 | docs(providers): split the API-key preset catalog into its own guide page (#8768) |
| bd79ab5a67 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(web-search): backend registry and executor-runnable candidate set (#2188 L3) (#2206) |
| bda490df6b | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): 260726 배치 실행 영수증 — 통합 5건, close 5건, 보안보류 리뷰 5건 |
| bdb03fb492 | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(responses): reclaim least recently used idle WebSocket at capacity (#7095) |
| bdb4f7fce3 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(cursor): stop hide-from-user policy and user-role tool-result replay |
| bdc455a8f2 | 2026-08-16 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): plan Wave 0/1/2 closeout with diff-level decade docs |
| bdcfa23576 | 2026-10-05 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(service): translate the busy-lease guidance on every locale page (#6626) |
| bddea24446 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(antigravity): add Gemini 3.7 Flash and retire the 3.6 generation |
| bdf21ff32d | 2026-08-26 | DOCS | REJECT:docs-only | - | opencodex_19 | devlog(260802): record why local green missed three CI rounds |
| be1025d2d0 | 2026-09-06 | CODE | REJECT:repo-specific | - | opencodex_19 | fix(client): validate lifecycle fixtures and report cleanup failures |
| be112e4fae | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_19 | docs: close axis1 bug-fix delivery record [skip ci] |
| be16c1d8d8 | 2026-07-26 | CODE | REJECT:docs-only | - | opencodex_19 | docs(providers): add free-provider directory as inert metadata (#405) |
| be1ec9bf2c | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(substrate): discovery policy is its own component, not a combo-gated field |
| be203dd4a4 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_19 | docs: plan history containment and continuation review phases |
| be218ba688 | 2026-09-30 | CODE | REJECT:repo-specific | - | opencodex_19 | fix(service): accept standalone Windows wrappers in ownership probe (carry #6238) (#6258) |
| be2ee7d53f | 2026-08-28 | CODE | REJECT:test-only | - | opencodex_19 | test(hardening): cover rotation pairing catalog and relay negatives |
| be429e3ae4 | 2026-11-13 | CODE | REJECT:release-ci | - | opencodex_19 | ci: install Rust for the Linux test shards and test-changed (#8630) |
| be4397b04b | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(70): add Linux systemd user unit service support |
| be55b0a9f6 | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(gui): provider workspace detail panels — overview, models, usage (pr139 rebuild WP090) |
| be56c79d1d | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(lab): align registry auth compatibility identity |
| be5c40eef7 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(t3code): declare model efforts and tint the provider badge (#8085) |
| be5f550589 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(go/codex): port the stale app-server handling behind --restart-codex |
| be6b6b9556 | 2026-10-29 | CODE | REJECT:test-only | - | opencodex_19 | test: stub the owner-ACL verifier in mocked config-root fixtures and canonicalize the history probe path (#791 |
| be8110ea1e | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(storage): settle Worker OS join on darwin under isolate |
| be95030e68 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(go): activate Claude production ingress |
| bea573abee | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(meta): read Muse subscription usage from the response stream (#3358) |
| beb5f18b7b | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(go/storage): port the restore move phase with continuation-owned locks |
| bec123e6c6 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | Instrument overflow diagnostic phases |
| becad999f5 | 2026-08-01 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(plan): fence eviction against stale writers and prune by combo target |
| beccd6f1b8 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(diagnostics): warn when project .codex/config.toml bypasses OpenCodex (cherry-pick PR #70) |
| bed084413e | 2026-07-29 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(plan): record the wp6 registry-scope outcome and the two adapted tests |
| bed14bf9ee | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(cli): attest Codex listener before token injection (#8007) |
| bed3b4777f | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(meta): seed Muse Wonder on the Meta Model API and Muse Code providers |
| bedbfb4808 | 2026-09-11 | CODE | REJECT:docs-only | - | opencodex_19 | docs(structure): close the review findings on the SSOT gate |
| bee1cc75e7 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(startup): recommend repair for an installed service, not re-registration |
| bee5c226a3 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(service): warn on a foreground start when the managed service is not serving (#9198) |
| bee796f746 | 2026-11-20 | CODE | REJECT:test-only | - | opencodex_19 | test(windows): cover the snapshot refresh-read owner cutoff (#8967) |
| bef8c40d34 | 2026-07-20 | DOCS | REJECT:test-only (prior) | - | opencodex_19 | docs(devlog): windows service console-window investigation + issues #165/#166 |
| bef8e9c961 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_19 | test(ci): bind macOS isolate skip assertions to full step blocks |
| bf0185e2ed | 2026-08-28 | CODE | REJECT:test-only | - | opencodex_19 | test(cli): make capability/route parity bidirectional with a dated ratchet |
| bf04176b67 | 2026-09-27 | CODE | REJECT:repo-specific | - | opencodex_19 | fix: integrate bug train 9B provider, Claude, and Windows repairs (#5985) |
| bf07b72f73 | 2026-09-16 | CODE | REJECT:docs-only | - | opencodex_19 | docs(lanes): correct the Kiro reasoning-text claim and the Desktop alias range |
| bf09e1afb0 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(desktop): explicitly unlock the CLI record lock before closing (#6917) |
| bf116ec8ce | 2026-12-07 | MERGE | REJECT:refactor | - | opencodex_19 | Merge o3/carry-9376 into jun/wave-d-o3-windows-link-service |
| bf1536607a | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(usage): resolve account prices through provider identity [skip ci] |
| bf17187290 | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix: add output defaults and hide web-search replay markers (#269) |
| bf221bc26f | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(hub): the hub role never rewrites its host client configs on start (oracle dogfood) |
| bf36080db0 | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(openai-chat): forward caller-selected service tier (#1512) |
| bf3dfd1b00 | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(transport): admit SOCKS scheme variables on both sides of the proxy decision (#5269) |
| bf4eb12096 | 2026-10-22 | CODE | NEW | windows-sigterm-skips-handler #65 | coordinator | test(server): expect the platform's exit signal for a replacement that ignores SIGTERM (#7502) |
| bf57900f55 | 2026-10-12 | MERGE | REJECT:refactor | - | opencodex_19 | Merge #7011: recognize Desktop supervision on Windows and discover the Codex app CLI on macOS |
| bf73afee50 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(gui): hide the Codex Spark quota by default behind a Codex Auth switch (#2649) |
| bf7585a440 | 2026-09-11 | CODE | REJECT:product-feature | - | opencodex_19 | fix(update): support native pnpm self-updates |
| bf7cd18646 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | feat(combos): persist target cooldowns across restarts (#8117) |
| bf8b0157ab | 2026-08-01 | MERGE | REJECT:repo-specific (prior) | - | opencodex_19 | merge(dev): sync tip Windows drain/ACL fixes into update recovery |
| bf8bc443b8 | 2026-09-05 | CODE | REJECT:test-only | - | opencodex_19 | test: budget every sub-floor internal wait that gates on a child or server (Windows stack 5/5) (#3558) |
| bfacc3bcf7 | 2026-07-30 | CODE | REJECT:test-only | - | opencodex_19 | test(kiro): clear the platform store between seeds, not just the macOS one |
| bfbdbcfd11 | 2026-07-29 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(plan): re-measure the external parity audit against the merged tree |
| bfcc66ceb3 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(update): never persist error message text, and delete the unwired provenance code (round 11) |
| bfdb2bc43a | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(auth): refuse Anthropic redirects, keep chat caller restrictions, gate explicit SSH routes (#8868) |
| bfdb5ea257 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(models): bind provider controls to canonical inventory identity |
| bfe1a3cdeb | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(logs): find a Claude Code session by any turn's user_id (#8423) |
| bff287d981 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(claude): preserve million-token context in Desktop picker (#6078) |
| bff544e7ae | 2026-08-16 | DOCS | REJECT:docs-only | - | opencodex_19 | docs(devlog): GUI loading/performance campaign plan unit 260816 |
| c0014da53f | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_19 | fix(codex): validate macOS app trust at execution boundaries (#7758) |
| c035ee0934 | 2026-08-19 | MERGE | REJECT:repo-specific (prior) | - | opencodex_19 | Merge pull request #1876 from lidge-jun/ingw/fix-windows-v2-catalog-blocking-1852 |
| c03e992620 | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | docs(devlog): retire completed plans to _fin, drop renamed account-mode test, update zh-CN README |
| c03eafd46b | 2026-10-15 | CODE | REJECT:refactor | - | opencodex_20 | refactor(proxy): share opaque transport with desktop relay (#7120) |
| c054d48cb9 | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(devlog): roadmap for the split merge, bug queue, and dogfooding gate |
| c055608bed | 2026-08-20 | CODE | REJECT:test-only | - | opencodex_20 | test(composed): stop a timed-out case from killing the next one |
| c06ad2526f | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(combos): let a combo set its catalog row description (#7229) (#7284) |
| c07f2d63dc | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | antigravity: collapse effort-variant models into base IDs with effort routing infrastructure |
| c0ae9fd826 | 2026-08-26 | CODE | REJECT:ui-only | - | opencodex_20 | feat(gui): Codex Auth becomes Codex Set, with a working Prompt panel |
| c0cbe494e3 | 2026-08-21 | MERGE | REJECT:refactor prior | - | opencodex_20 | Merge pull request #2293 from lidge-jun/codex/windows-restart-helper |
| c0d80ef869 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | perf(sse): avoid rescanning and flattening fragmented SSE carry (carry #7497, #7498) (#7541) |
| c0db2be907 | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(v2): address latest review blockers |
| c0f59e4542 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(videos): OpenAI Videos wire for images.videoProvider and public /v1/videos (#9128) |
| c0fedf266e | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(telemetry): default-on anonymous telemetry core with a human-only consent boundary (#8300) |
| c120eead41 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(responses): recover cold opaque state and harden replay, archive and lifecycle paths (#7388) |
| c125b612e4 | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat: add OpenCode Go quota usage (#1545) |
| c12838fea6 | 2026-08-01 | MERGE | REJECT:refactor | - | opencodex_20 | merge(dev): clear conflicts so Cross-platform CI can run again |
| c14075868d | 2026-08-18 | MERGE | REJECT:refactor | - | opencodex_20 | Merge pull request #1946 from lidge-jun/codex/win-030-atomic-replace |
| c15037b324 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(claude): word context overflow as "prompt is too long" so Claude Code compacts (#6778) |
| c156e87702 | 2026-08-01 | CODE | COVERED | tcp-tcb-survives-listener | opencodex_20 | fix(update): retry pinned start when first post-update bind is lost |
| c17a7b8368 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(codex): distinguish a failed desktop probe from an absent app (#2593) |
| c17ddac6af | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | Fix historical framing of retained external tasks after compaction (#9235) |
| c182c69044 | 2026-08-13 | DOCS | REJECT:docs-only | - | opencodex_20 | docs: translate all remaining guide and reference pages into full Turkish |
| c1905d4b33 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(xai): bundle lane B — reasoning-model stop/penalty drops, policy 403 as content_filter, tool-result echo f |
| c19061f389 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(devlog): plan the Muse Code device-authorization login |
| c193f06165 | 2026-09-20 | CODE | REJECT:ui-only | - | opencodex_20 | fix(tray): read restart safety through the CLI instead of the admin-gated API (#5184) |
| c197610616 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(hardening): WP1 openai-responses family — azure loud failures, dead branch removal, template-preset baseU |
| c1bae496b6 | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(substrate): a finally block does not run when the process is killed |
| c1ce2560ea | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | provider: follow the DeepSeek V4.1 transition through the registry (#4282) |
| c1d63e1477 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(update): validate field VALUES, not just field names (round 15) |
| c1ecbe1b54 | 2026-07-23 | CODE | REJECT:repo-specific prior | - | opencodex_20 | feat(windows): add restart-safe tray controls |
| c203c86859 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(routing): inspect hard-lock fallback without selecting candidates (#7683) |
| c21976e542 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | docs(plan): one parse sentinel, one meaning for a failed stat |
| c2206c9a61 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(usage): expand price overlay to 35 keys + model-level official-price fallback (WP5) |
| c220eec4b8 | 2026-10-13 | CODE | REJECT:release-ci | - | opencodex_20 | ci(test): refresh shard durations from a full dispatch and give Windows its own table (#6982) (#6994) |
| c2233b697e | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(codex): list GPT-6 Sol and Luna, gate GPT-6 Astra Minor (#5580) |
| c23ac7e82e | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_20 | docs: plan attributed D integration stack (#3681) |
| c252de94e9 | 2026-08-02 | CODE | REJECT:release-ci | - | opencodex_20 | ci: verify release audit and OS keyring |
| c25ff04f6c | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(integrations): a Grok toggle that reports the state it read, never the state it intended |
| c272309b37 | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(logs,web-search): bound response inspection and withheld search events (#4775, #4743) (#4801) |
| c27ae18b17 | 2026-12-02 | CODE | REJECT:ui-only | - | opencodex_20 | fix(update): distinguish occupied endpoints and verify the captured address |
| c28747ee49 | 2026-11-12 | CODE | REJECT:repo-specific | - | opencodex_20 | fix: platform-native path in the update-marker hint; an error line survives a full SSH capture queue (#8559) |
| c294e58119 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(desktop): remember zoom with sidebar controls (carry #6335) |
| c29a79bad2 | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(routing): alias slash-containing model ids for Codex one-slash tagging |
| c29ee783ed | 2026-06-27 | CODE | REJECT:release-ci | - | opencodex_20 | harden opencodex release and runtime paths |
| c2a1497e76 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | docs(plan): add a drift checker and prove it fails on real drift |
| c2b1077943 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(go/config): reject the whole presence-only defect class, not just apiKeyTransport |
| c2b4dc0696 | 2026-09-07 | MERGE | REJECT:refactor | - | opencodex_20 | fix(diagnostics): distinguish spill ACL timeout origins (#3790) [skip ci] |
| c2b64dbc3e | 2026-08-30 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(devlog): record the release-readiness train and its outcome (#2974) |
| c2b72fa22c | 2026-08-23 | DOCS | REJECT:docs-only | - | opencodex_20 | devlog: record the eleven reviewer verdict blocks verbatim (wp0) (#2445) |
| c2c90a36a2 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(go/config): reject a presence-only invalid apiKeyTransport at load |
| c2fa265fb5 | 2026-09-27 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(devlog): record train 3 B2 plan, reviews and local proof |
| c300c6ffbf | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(plan): validate the sampler on workload runs too |
| c311f9bf7f | 2026-09-12 | MERGE | REJECT:refactor | - | opencodex_20 | Merge pull request #4400 from lidge-jun/codex/260912-60plus-models-devin-windows |
| c31b440779 | 2026-09-16 | MERGE | REJECT:refactor | - | opencodex_20 | Merge the win1 layer into win2 to carry the dev absorption [skip ci] |
| c320932c19 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(models): add GPT-6.2 Sol and Astra and upgrade subagent defaults (#8893) |
| c327fdb53d | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(plan): make the journal one state machine and finish the WP1 contract |
| c3424e9ae1 | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_20 | test(service): pin the platform default, not just the explicit flag |
| c344c6ca10 | 2026-10-19 | CODE | REJECT:test-only | - | opencodex_20 | test(temp): compare the default containment result through the native resolver (#7361) |
| c34c4d20db | 2026-09-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat: add Claude Sonnet 5.5 pricing, catalog rows and request contract (#6210) |
| c34d26ff2b | 2026-10-31 | CODE | REJECT:test-only | - | opencodex_20 | test(claude): report the hardened local-CA ACL in the first-party apply suite (#8016) |
| c35392169c | 2026-10-10 | CODE | REJECT:test-only | - | opencodex_20 | test(desktop): read only marked lines from the real-shell PATH probe (#6851) |
| c36793a933 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(providers): add Kimi (Responses) as its own row under the Kimi login (#8798) |
| c37161c512 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(codex): show last Windows desktop build assessment (#7113) |
| c372771dc3 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(security): split management and data credentials |
| c380ef72ae | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(auth): account pool round-robin and fill-first strategies (#593) |
| c38677004f | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_20 | test(codex): cover quota activation regressions [skip ci] |
| c3882214f4 | 2026-08-17 | CODE | REF | file-symlink-needs-privilege #76 | coordinator | fix(windows): restore the core/Lab boundary guard and two platform-bound fixtures |
| c38c766568 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(providers): provider cache affinity for multi-key routes (#7738) |
| c39098ba3d | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(providers): keep operator headers off the canonical OpenAI forward row |
| c39b61646e | 2026-07-28 | CODE | REJECT:release-ci | - | opencodex_20 | fix(ci): keep dev2-go off the ci.yml push trigger, and pin go paths |
| c3bbaaa342 | 2026-10-09 | CODE | COVERED | atomic-rename-loses-to-scanner | opencodex_20 | fix(codex): serialize config writers under one canonical lock and bind recovery to it (carry #6774) (#6811) |
| c3da277bc7 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(codex): ask upstream for the entitlement roster under a real client version (#2891) |
| c3ef630239 | 2026-08-27 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(devlog): intake matrix and lane roadmap for the 260827 bug-PR merge round |
| c3f1941e0e | 2026-06-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(codex-quota): prime pool-account quota at startup and lazily pre-route |
| c40e819774 | 2026-07-26 | CODE | REJECT:ui-only | - | opencodex_20 | fix(gui): harden Codex OAuth typing and update seam tests after extract |
| c420755190 | 2026-08-10 | CODE | REJECT:test-only prior | - | opencodex_20 | test(windows): await proxy teardown before cleanup |
| c426a90fcd | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(test): make the auth-detect fixtures platform-neutral |
| c4391f17f6 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(go/cli): serve the oracle's default config when none is readable |
| c43a86b3a7 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(service): pin resolved homes in service definitions (#8111) |
| c43eebf8d6 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_20 | docs: plan the release regression train |
| c43f29ce21 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(config): preserve user edits and harden restore diagnostics (#5506) |
| c44c6de873 | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_20 | test(usage): use approved synthetic email domains [skip ci] |
| c46c22f3e4 | 2026-09-08 | CODE | REJECT:test-only | - | opencodex_20 | test: isolate Santiago timezone state and prove child completion |
| c4701938c1 | 2026-09-05 | CODE | REJECT:ui-only | - | opencodex_20 | feat(gui): unify quota activation in Advanced settings (#3662) |
| c48a6eee38 | 2026-07-28 | CODE | REJECT:test-only prior | - | opencodex_20 | test(usage): give the rolling-file bound test room on Windows (#614) |
| c48d45a299 | 2026-07-25 | CODE | REJECT:release-ci | - | opencodex_20 | fix(ci): harden triage related matching and translation state safety |
| c4924740bd | 2026-09-07 | CODE | REJECT:release-ci | - | opencodex_20 | feat(usage): add inclusive custom time windows [skip ci] |
| c49908d3f6 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(update): protect live allowlisted listeners from TCP row resets |
| c4ac021021 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(export): serialize configs for Hermes, OpenClaw, Kimi Code and Gajae |
| c4b83693d2 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(providers): stop probing a models endpoint Antigravity does not serve |
| c4c80a8c7c | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(claude): relay remote control websocket upgrades |
| c4c87c8c3e | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(codex): serve the prompt-layer state over /api/codex-prompt |
| c4c98c0e7c | 2026-07-30 | CODE | REJECT:ui-only | - | opencodex_20 | fix(gui): gate Codex pool writes until hydrated and ignore stale strategy polls |
| c4d4bb2da2 | 2026-10-23 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(providers): qualify Qoder native executable precedence across PATH folders (#7615) |
| c4dbcc0ae7 | 2026-10-28 | CODE | COVERED | localized-cli-output-parsing | coordinator | fix(service): explain elevated scheduler uninstall failures on Windows (#7825) |
| c4e8638ab3 | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(quota): flag a Codex pool account flipping between two weekly windows (#8579) |
| c4fb80ba72 | 2026-08-06 | CODE | REJECT:repo-specific prior | - | opencodex_20 | fix(probe): address Codex review findings on the Windows chain walk |
| c4fdc5e264 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(grok): inject per-model reasoning effort into Grok Build config (#1756) |
| c5062becb4 | 2026-08-02 | CODE | REJECT:test-only | - | opencodex_20 | test: isolate Codex refresh tests from ACL subprocesses |
| c51b0b4c87 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(providers): fold developer role to system for moonshot (#7583) (#7584) |
| c52884787e | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(openai-chat): gate orphan placeholder on preserve list, keep opt-outs durable |
| c55db9d9ff | 2026-07-25 | CODE | REJECT:repo-specific prior | - | opencodex_20 | fix(service): resolve elevated Windows binaries via GetSystemDirectoryW |
| c560b81231 | 2026-10-05 | MERGE | REJECT:refactor | - | opencodex_20 | Merge remote-tracking branch 'origin/dev' into codex/cli-parity-foundation |
| c56d980af6 | 2026-06-21 | DOCS | REJECT:docs-only | - | opencodex_20 | [agent] docs: devlog/200 final merge record — main v2.1.2 patches + PR #7 history sync |
| c573bd9de3 | 2026-07-27 | CODE | COVERED | atomic-rename-loses-to-scanner | opencodex_20 | fix(storage): harden #558 satellite backup writes and zst restore (#571) |
| c58e74ed66 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(codex): bind CLI update plans to installation content and pre-dotenv transport (#7546) |
| c5c21962d1 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(antigravity): request quota summary with the CLI fingerprint so Argon usage shows (#7804) |
| c5c6644d73 | 2026-08-18 | CODE | COVERED prior NEW | atomic-rename-loses-to-scanner | opencodex_20 | refactor(windows): share the atomic-replace retry instead of one writer owning it |
| c5f9ba3a55 | 2026-11-15 | CODE | REJECT:test-only | - | opencodex_20 | test(ci): make platform fixtures deterministic and pin lint runtime (#8429) |
| c618c77b1e | 2026-10-31 | CODE | REJECT:test-only | - | opencodex_20 | test: select injected stat targets by canonical path (#8029) |
| c637be2cc7 | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(tests): pair Windows job store route fixture (#8225) |
| c63e9ea676 | 2026-09-15 | CODE | REJECT:refactor | - | opencodex_20 | refactor(codex): split inject and catalog sync behind facades |
| c655484d9c | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(codex): apply Windows CLI updates with owned transactions (#7648) (#7648) |
| c65f75a96e | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(go): wire server port policy in CLI |
| c661e92c50 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(go/cli): port the runCliAction exit-code contract and the oracle config schema |
| c6679bd465 | 2026-06-29 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(devlog): review open PRs and issues (#17,#41-45) |
| c68885b5f1 | 2026-10-31 | CODE | REJECT:test-only | - | opencodex_20 | test: give the Windows apply x64 fixture compile the shared spawn budget (#8032) |
| c6abff4d6f | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_20 | docs: plan isolated port-probe disposal prerequisite |
| c6af7f90cd | 2026-07-12 | CODE | REJECT:release-ci | - | opencodex_20 | chore: strengthen CI and release safeguards |
| c6b00e9e5a | 2026-07-27 | CODE | REJECT:test-only | - | opencodex_20 | test(ci): make the PR-target harness behave like the real runner |
| c6c8d8b7e5 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | docs(devlog): archive eleven closed units, and say why thirty-one stay |
| c6d8678f73 | 2026-09-06 | MERGE | REJECT:refactor | - | opencodex_20 | Merge pull request #3683 from lidge-jun/codex/a-01-sse |
| c6fa2563d0 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(clients): add Prime Agent as an export and integration client |
| c701cc7e62 | 2026-08-19 | MERGE | REJECT:refactor | - | opencodex_20 | Merge pull request #2117 from lidge-jun/fix/tray-registry-encoding |
| c710c51d8d | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(antigravity): drop only the stale effort map when a Flash model retires |
| c712e786ae | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_20 | test(providers): expect Alibaba Coding Plan custom baseUrl choice |
| c71c82749a | 2026-08-15 | CODE | REJECT:release-ci | - | opencodex_20 | fix(release): never publish an empty changelog (commit-based fallback) (#1766) |
| c7203bd081 | 2026-08-03 | CODE | REJECT:test-only | - | opencodex_20 | test(codex): pin native process probe contract |
| c729c89c3f | 2026-07-28 | CODE | REJECT:test-only | - | opencodex_20 | test(go/cli): pin the wp3 wire contracts and guard wording exactly |
| c75e68ecd0 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(codex): preserve routed models in desktop picker (#1244) |
| c777c8e76c | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(plan): fold the five audit blockers back into the RSS unit |
| c78a2dff31 | 2026-11-08 | CODE | REJECT:test-only | - | opencodex_20 | test: include claim diagnostics in positive-selection failures (#8342) |
| c7924b8fe5 | 2026-09-16 | MERGE | REJECT:refactor | - | opencodex_20 | Merge pull request #4749 from lidge-jun/codex/win2-schtasks-gbk |
| c79fe409c6 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(settings): bound Codex ownership config reads (#6049) |
| c7a74d096d | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(service): bake WinSW admin env and retry stop-path probes |
| c7a96b14f2 | 2026-09-07 | CODE | REJECT:test-only | - | opencodex_20 | test: allocate Windows competing OFF preparation separately [skip ci] |
| c7aa61ddce | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(config): validate provider send paths before management writes (#4523) |
| c7af1dcc8b | 2026-08-01 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(plan): give reconciliation unique attempt generations and live-object triggers |
| c7dc85a270 | 2026-11-17 | CODE | REJECT:test-only | - | opencodex_20 | test(config): hold a racing uninstall to its guarantee whatever its outcome (#8379) (#8876) |
| c7e4d5c666 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(devin): give both Devin providers a mark and make the CLI one addable (#4322) |
| c7e93e2ac8 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(workbuddy): add subscription support (#7604) |
| c7f06eb03b | 2026-10-03 | CODE | REJECT:test-only | - | opencodex_20 | test(update): remove Windows junction fixtures as directories |
| c7f3928a21 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(config): re-arm the atomic writer's ACL timeout memo per destination (#7891) |
| c7f6ba730f | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(providers): carry static BigModel Responses preset from #3641 |
| c7fe9e8081 | 2026-07-30 | CODE | REJECT:repo-specific prior | - | opencodex_20 | fix(kiro): discover the Windows kiro-cli token DB on login import (#710) |
| c8108ef4c1 | 2026-10-09 | CODE | COVERED | bigint-file-identity-on-windows | opencodex_20 | fix(claude): compare picker metadata file identity with BigInt stats (#6772) |
| c81d43053b | 2026-09-20 | CODE | REJECT:refactor | - | opencodex_20 | refactor(codex,tests): split two files back under their size caps (#5201) |
| c84badac70 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(service): fail closed on scheduler cleanup |
| c8534f631e | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(grok): close orphan lifecycle review gaps |
| c85c482490 | 2026-09-04 | CODE | COVERED | redirected-ps-output-mojibake | opencodex_20 | fix(windows): decode the principal lookup with the console code page (#3438) |
| c89b08342f | 2026-12-07 | CODE | REJECT:refactor | - | opencodex_20 | refactor(types): move Claude classifier effort and remote host types out of config.ts |
| c8badd0409 | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat: expand ocx status diagnostics |
| c8c238265d | 2026-09-10 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(devlog): record the post-2.49 delivery round outcome |
| c8c4178c09 | 2026-08-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(update): recover npm 12 self-updates (#2383) |
| c8c8dc3387 | 2026-09-01 | CODE | REJECT:test-only | - | opencodex_20 | test(auth): close the startup-prime window that rotates the credential mid-fixture (#3139) |
| c8cd868ada | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | chore: untrack .codexclaw (gitignored local state; fixes privacy:scan home-path flags) |
| c8d136c21e | 2026-08-16 | CODE | REJECT:release-ci | - | opencodex_20 | chore(ci): apply openai-chat diagnostic patch |
| c8ddfec7ff | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(go): preserve and validate extended runtime config |
| c8e411e73d | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix: Aside/Prime send system instead of developer; name DashScope's developer-role rejection (#8864) (#8867) |
| c8ee26074b | 2026-08-02 | CODE | REJECT:repo-specific prior | - | opencodex_20 | fix(windows): release ephemeral ACL memos and key timeouts by destination |
| c8f438b882 | 2026-09-07 | CODE | REJECT:release-ci | - | opencodex_20 | fix(responses): preserve precommit WebSocket refusals [skip ci] |
| c928f347a2 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(go/cli): treat trailing content in a response body as raw text |
| c9438dfb6d | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(responses): read deferred V1 collaboration tools from the Codex <tools> fragment |
| c9468abd71 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(go): port provider registry and quota logic |
| c96145bf68 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(windows): read the effective SID in-process so service install does not wait on a cold PowerShell (#7548) |
| c96e71161d | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(opencode-go): normalize Grok web_search instead of dropping it (#5873) |
| c9793b0859 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(vision): let an explicit custom row outrank the provider vision hints (#5163) |
| c97b9e1005 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(context): synchronize remembered selections and setAll semantics |
| c99f8de631 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(link): refuse route edits during an unfinished removal; scope identity-file texts; close #8694 remedy gaps |
| c9a202e38f | 2026-08-24 | CODE | REJECT:ui-only | - | opencodex_20 | feat(gui): surface combo target quota state (#2454) |
| c9b3755f97 | 2026-08-17 | MERGE | REJECT:refactor | - | opencodex_20 | Merge pull request #1908 from lidge-jun/promote-main |
| c9ca685d1b | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(cli): use attested capabilities for local usage comparisons (#7514) |
| c9d97d754e | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(export): refuse a relative OpenClaw selector instead of pretending to fix it |
| c9e4cf0d7b | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(logs): add composable log filter engine (#3508) |
| c9e9d54ce0 | 2026-11-21 | CODE | COVERED | localized-cli-output-parsing | opencodex_20 | fix(windows): recognize Korean disabled and queued task states (#8976) |
| c9fd114cfa | 2026-09-18 | CODE | REJECT:ui-only | - | opencodex_20 | feat(gui): add Dashboard Fast row toggle and refresh integrations (#4987) |
| c9fe14ae68 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(ocx-child): carry Codex's Responses WebSocket over the Remote Link when the Home advertises it (closed ga |
| ca015f7479 | 2026-08-06 | CODE | COVERED-NOT-CITED | localized-cli-output-parsing (REF dropped on verification: Adds English-only not-found matching without addres | coordinator | fix(probe): treat only definitive "not found" as absent in Windows task probe |
| ca0a51246b | 2026-08-15 | CODE | REJECT:test-only | - | opencodex_20 | test(adapters): derive routed tool conformance from registry |
| ca0f495e04 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix: allow disconnect with empty desktop state directory |
| ca1114fcb0 | 2026-08-28 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(devlog): fold roadmap audit r2 — 7 blockers closed (synthesis in 003) |
| ca2083dd55 | 2026-12-07 | CODE | REJECT:release-ci | - | opencodex_20 | fix(test): bound local workers by memory and preserve CI defaults |
| ca32042a2a | 2026-08-18 | MERGE | REJECT:refactor prior | - | opencodex_20 | Merge pull request #1949 from lidge-jun/codex/windows-stability-program |
| ca376d96e5 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(lab): name the ACL failure code in the publisher key error (#2265) |
| ca381ea764 | 2026-09-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(responses): recover expired forward continuation and fence late WebSocket quota (#3937) |
| ca3bd5fdbb | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(responses): harden opt-in empty completion retry |
| ca4a90b5c5 | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(xai): advertise grok-4.6 xhigh instead of clamping it to high |
| ca73ac1b4f | 2026-08-28 | CODE | REJECT:release-ci | - | opencodex_20 | fix(cli): unblock dest CI after the agentic-control stack |
| ca7923a59b | 2026-08-19 | CODE | REJECT:test-only prior | - | opencodex_20 | test(windows): make the #1852 oracles portable and timing-free |
| ca7b1049f6 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(codex): warn about stale Codex app-servers after a catalog write (#576) |
| ca882fe2f2 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | feat(anthropic): experimental per-message effort keeps the prompt cache across effort changes (#8787) |
| ca8c5d3e9f | 2026-07-31 | MERGE | COVERED | env-path-vs-PATH-casing | coordinator | merge(dev): take upstream Path-casing release-helper shim fix |
| ca8cb9a7ef | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(go/cli): stop at a null log row the way the oracle does |
| ca9618af61 | 2026-08-07 | CODE | REJECT:repo-specific prior | - | opencodex_20 | fix(probe): address bot review findings on the Windows service probe |
| ca96ead01a | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | fix(claude): fill the unset Fable tier with claude-fable-5-2 (#8818) |
| cab9980d41 | 2026-06-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_20 | [agent] fix(router): review nits for PR #37 effort hydration (360) |
| cabf11dccd | 2026-07-25 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(devlog): 260725_bug_sweep 로드맵 — 미해결 비-GUI 버그 5건 diff-level 계획 |
| cac1192506 | 2026-07-15 | CODE | REF | file-symlink-needs-privilege #76 | coordinator | tooling(pr130-stack): hooks-dir via git rev-parse, backup-then-install policy, prepush single source + privacy |
| cac6f7265b | 2026-10-29 | CODE | REJECT:ui-only | - | opencodex_20 | fix(gui): preserve Muse reset countdown after quota exhaustion (#7730) |
| caca89879d | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_20 | docs(devlog): close the 260818 bug-PR resolution campaign to _fin |
| cacd6c365b | 2026-07-24 | CODE | REJECT:repo-specific prior | - | opencodex_20 | fix(service): address Windows elevation review feedback |
| cad1df3bc7 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(update): keep the configured pnpm store during update planning (#8906) |
| caec115138 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(catalog): restore DeepSeek V4 context window on routed rebuilds |
| caf20353fa | 2026-08-20 | MERGE | REJECT:refactor | - | opencodex_21 | Merge pull request #2158 from lidge-jun/codex/windows-verification-2270 |
| cafb65c974 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(combos): scope a per-model quota window to the requested model (#5868) |
| cb234aa15e | 2026-09-20 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): open the Codex sign-in lockout incident lane (#5263) |
| cb23cbe33d | 2026-07-25 | CODE | REJECT:docs-only | - | opencodex_21 | docs(devlog): #433 유닛 분리 — probe lease 구현 계약 |
| cb2e15ba6f | 2026-09-13 | MERGE | REJECT:refactor | - | opencodex_21 | Merge pull request #4515 from lidge-jun/codex/260913-4429-passthrough-web-search-bridge-backends |
| cb33f59f15 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): plan the qwen3.8-max rename and close the round-4 residuals |
| cb4417d19a | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(lab): harden CL-01 conformance review findings |
| cb483626c8 | 2026-10-30 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(codex): await recovery ACL checks in async parent admission (#7931) |
| cb5c88562c | 2026-11-14 | CODE | REJECT:test-only | - | opencodex_21 | test(link): run the POSIX identity-file assertion off Windows only |
| cb6241fe22 | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(cli): ocx update — self-update to the latest published version |
| cb669ee18c | 2026-10-19 | CODE | REJECT:test-only | - | opencodex_21 | test(windows): keep ACL subprocess work out of cache and registration assertions (#7358) |
| cb78b9c9d2 | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_21 | test(go): audit parity coverage and CI behavior |
| cb84ad895d | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | perf(logs): poll verified request-history deltas without losing updates |
| cb8f59614b | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(devin): give every model the reasoning ladder its catalog already names (#4490) |
| cb9bb9b763 | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(responses): bridge bare code-mode helper calls through exec |
| cba2482094 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(codex): a shared fetch does not confer shared authority |
| cba8a3d15c | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(models): harden per-model settings writes and dialog recovery |
| cbd3ee0e63 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(gui): restore OpenAI account setup paths（恢复入口） |
| cbdaf5068e | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(reasoning): derive routed effort ladders from models.dev and replay a refused rung [skip ci] |
| cbf5faaf33 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(bridge): preserve rate-limit retry advice for Codex (carry #6225) (#6248) |
| cc139c06bd | 2026-11-28 | CODE | REF | localized-cli-output-parsing #76 | coordinator | fix(windows): recognize Traditional Chinese Task Scheduler states (#9160) |
| cc304ef4e7 | 2026-11-21 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(windows): query the named task within the stop deadline (#8974) |
| cc48263c51 | 2026-08-04 | CODE | COVERED-NOT-CITED | split-n-leaves-cr (REF dropped on verification: Tests CRLF heading recognition; no split-based carriage-return | coordinator | test(ci): cover valid CRLF maintainers heading |
| cc4960eb1f | 2026-07-28 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): fold the A-gate audit into the bug-bundle roadmap |
| cc50c16e82 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(v2): add Ultra mode toggle for proactive delegation on every model/effort |
| cc59cc5967 | 2026-07-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(adapters): tool-catalog nudge for non-OpenAI models + cursor live model discovery |
| cc5ba67d2c | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_21 | devlog: correct the invalid-config backup chmod line |
| cc5c06c734 | 2026-08-03 | CODE | REJECT:release-ci | - | opencodex_21 | ci(hygiene): fold the CodeRabbit review round |
| cc6f500ccc | 2026-08-05 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(codex): the POSIX chmod was swallowed, and nothing proved a claim still hardened |
| cc97b6cd9a | 2026-08-07 | CODE | REJECT:test-only | - | opencodex_21 | test(probe): wire the trusted System32 resolver seam for Linux CI |
| cca6d5f8df | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(combo): advance on the undeclared-tool guard refusal without cooling the target (#9188) |
| ccb7454a2d | 2026-09-15 | MERGE | REJECT:refactor | - | opencodex_21 | Merge pull request #4642 from lidge-jun/codex/m2k-l3-state-shim |
| ccb9191498 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(catalog): preserve uncapped native maximum context windows (#7130) |
| ccbf0edd50 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(go/server): exclude forward-auth routes and close five encoding gaps |
| ccc317c682 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_21 | docs: archive verified D integration outcomes |
| ccda2d23af | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): regenerate the ledger from live git and gh output |
| cd032e7e7f | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(go/cli): give the ordered decoder JavaScript's JSON semantics |
| cd26e920c3 | 2026-10-28 | CODE | REJECT:test-only | - | opencodex_21 | test: stop restarting the proxy per row in the bearer admission matrix (#7866) |
| cd2ffb4d89 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(usage): bound concurrent filtered scans (#5231) |
| cd4263a709 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(go): bound parity runtime gate |
| cd58bd17d7 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): record the hub token UX unit (PR4) |
| cd73c151f3 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(openai-chat): scope reasoning placeholder to models that require it |
| cd813d3d9a | 2026-09-10 | MERGE | REJECT:refactor | - | opencodex_21 | Merge pull request #4150 from lidge-jun/codex/combo-413-overflow-4149 |
| cd8d26d431 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(kiro): emulate structured output instead of refusing it (#8071) |
| cd8f9b8ab8 | 2026-08-20 | MERGE | REJECT:refactor | - | opencodex_21 | Merge pull request #2139 from lidge-jun/fix/windows-mode-assertions |
| cd91bee077 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(go/storage): port the read-only archived-cleanup preview |
| cd9866b2ac | 2026-09-26 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(codex): block the main account when either the 5h or weekly window reaches 98% (#5870) |
| cd98a69e6e | 2026-09-04 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(codex): inject experimental_realtime_ws_base_url so desktop voice sideband joins go through the proxy (#33 |
| cda19e0150 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(codex): harden launcher probe transactions |
| cda8ff4e4e | 2026-09-30 | CODE | REJECT:test-only | - | opencodex_21 | test: keep the suite runnable from Codex-managed worktrees and beside a live proxy (#6307) |
| cdab3ec99c | 2026-09-18 | CODE | REJECT:test-only | - | opencodex_21 | test(ci): warm a spawned child module graph before it is timed (#5038) |
| cdb0dbd164 | 2026-11-16 | CODE | REJECT:release-ci | - | opencodex_21 | fix(release): the release notes state whether this release's Windows files were signed (#8780) |
| cdc16e5a78 | 2026-07-29 | CODE | REF | localized-cli-output-parsing #76 | coordinator | fix(windows): classify localized scheduler denial |
| cdcd39ed45 | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(auth): refuse Codex runtime AgentAssertion auth and scope dual_header assertions to Direct (#7470) |
| cdd64f3034 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(server): bind a same-port loopback companion on a non-loopback hub |
| cde614a152 | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix: harden request and provider security |
| cdff5be18f | 2026-08-01 | CODE | REJECT:release-ci | - | opencodex_21 | fix(ci): harden storage worker isolate teardown against Bun segfaults |
| ce15bf9ffe | 2026-08-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(cursor): fail OAuth polling on terminal statuses and shut the discovery H2 pool down at lifecycle exit |
| ce30d712ea | 2026-07-25 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): plan local dev integration and issue closure |
| ce4b5fa023 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(hardening): WP2 anthropic family — loud credential failures, ctx map completion |
| ce4d2b4453 | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): plan the #572 provider-preset stack landing |
| ce4e526368 | 2026-07-02 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(lifecycle): loop 4 — review findings: update transaction hardening, IPv6 probe URLs, ~ parity |
| ce65a75aa6 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix: harden Codex shim auto-restore |
| ce6e441824 | 2026-08-03 | DUP | DUP | 786586d5d2 | patch-id | docs(fab00): live repository assessment + research landscape + alternatives |
| ce778cad46 | 2026-10-03 | DOCS | REJECT:docs-only | - | opencodex_21 | docs: distinguish resolve and updater liveness probes |
| ce7e7c6a13 | 2026-09-28 | CODE | REJECT:refactor | - | opencodex_21 | refactor(test-layout): move regex seeds beside the explicit table |
| ce7ffb4005 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(accounts): classify Antigravity quota probe failures safely |
| ce863a65e1 | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_21 | devlog: add 260723 issue triage unit — 11 overnight issues, 3 buckets, 6 Sol investigation lanes |
| ce883a5e19 | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(gui): give both sidecar cards one shared control band |
| ce97299e15 | 2026-10-13 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(desktop): tray Start at Login shows only what Startup safety verifies (#6996) |
| ceb90b55d7 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(warmup): surface upstream error detail and retry fallback models on 400 |
| ceca43d804 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(pr): replace component preview with dashboard registration evidence |
| ceddae7e67 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(cursor): fail closed on malformed tool arguments |
| cee420764c | 2026-08-10 | MERGE | REJECT:refactor | - | opencodex_21 | Merge pull request #1351 from luvs01/agent/fix-winsw-uninstall-failure |
| cee71f4247 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(go/responses): normalize image_gen client tools instead of deleting the capability |
| ceef4889e4 | 2026-10-24 | CODE | COVERED | async-child-holds-dir-after-stop | coordinator | test: settle Windows ACL work and owner locks before fixture removal (#7528) |
| cef096db46 | 2026-09-11 | CODE | REJECT:test-only | - | opencodex_21 | test(service): cover the probe-driven repair, PATH reuse and both domains |
| cf0a3230fd | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(providers): add the Zhipu BigModel provider under a non-colliding id |
| cf1589fde5 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | chore(providers): remove opencode-free and migrate saved configs (#7351) |
| cf26fe3b45 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(cli): diagnose Orca Codex home mismatch |
| cf280990a0 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(go/management): editing a provider must not delete its fallback keys |
| cf30878fcc | 2026-07-30 | CODE | REJECT:test-only | - | opencodex_21 | test(scripts): name CPU contention instead of letting it look like a hang |
| cf4436225a | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(catalog): apply providerContextCaps.openai to native OpenAI rows (#1435) |
| cf46eac268 | 2026-11-08 | CODE | REJECT:test-only | - | opencodex_21 | fix(tests): use native Windows paths for release shell (#8335) |
| cf5910ab10 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(hosted-tools): one effective-transport decision, one hosted declaration |
| cf5f91e468 | 2026-08-20 | CODE | REJECT:test-only | - | opencodex_21 | test(composed): put the CLI output in the restore-back assertion message |
| cf626d14c8 | 2026-08-09 | CODE | REJECT:test-only | - | opencodex_21 | test(lab): add CL-02 review regression coverage and update status |
| cf6e939534 | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(routing): wire the pool recovery limiter into production dispatch (#4784) |
| cf762b1f55 | 2026-08-25 | MERGE | REJECT:refactor | - | opencodex_21 | Merge pull request #2551 from lidge-jun/dev |
| cf7c30aeb2 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(cli): make Orca recovery guidance executable |
| cf9965c3f6 | 2026-10-21 | DUP | DUP | 994d15e8a3 | patch-id | fix(deps): clear high-severity audit findings blocking the 2.90.0 release (#7480) |
| cf9f662190 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(credits): record four-track contributor attribution (#3811) [skip ci] |
| cfa1f5692b | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_21 | test(acl): the tests covered the twin, not the path production takes |
| cfa4d1f9fe | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(link): restore standalone native intent on disconnect and failed enrollment |
| cfa56e34df | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(models): GPT-6.1 Sol across providers as the Sol default, and TokenLab per-model wires (#6263) |
| cfc6e473a2 | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix: record codex sidecar auth outcomes |
| cfc7e5e917 | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(lab): grade marker confidence; cover full-word labels, both MAC notations, IDN mail |
| cfde167436 | 2026-10-02 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(service): scope Windows scheduler probes to the root task and re-probe deleted registrations (#6401) |
| cfdf5c3795 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | perf(windows): stop hardening every secret temp twice (#4836) |
| cfe58b4aff | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(responses): preserve tool catalog boundaries across inbound wires (#7030) |
| cfeb364c7a | 2026-06-25 | CODE | REJECT:test-only | - | opencodex_21 | fix: use os.tmpdir() instead of hardcoded /tmp in auth context tests |
| cfff026d58 | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | wp1: land the luvs01 fixture and bug-fix train (9 PRs) (#4049) |
| d00dfdba1e | 2026-08-14 | DUP | DUP | 356515f63f | patch-id | feat(providers): add GLM-5.3 across all providers where GLM-5.2 is registered\n\nZ.AI's devpack "How to Switch |
| d00ec9f46e | 2026-10-05 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(codex): enforce stored-account credit policy through dispatch (#6606) |
| d0141e7c8a | 2026-07-30 | CODE | REJECT:release-ci | - | opencodex_21 | fix(ci): repair the prepush gate after the 260730 GUI stack |
| d0157e0f59 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(link): reject forged ss owner tuples before trusting a PID (#6194) |
| d01a619ef6 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(lab): address public evidence review findings |
| d01d36d1b5 | 2026-10-06 | CODE | REJECT:release-ci | - | opencodex_21 | ci(windows): run the Windows shards on Windows-sensitive PRs and nightly; size cold-start test budgets (#6670) |
| d035cd698d | 2026-09-20 | CODE | NEW | proxyserver-per-scheme #66 | coordinator | fix(proxy): preserve Windows per-scheme proxy scope (#5227) |
| d03755ee96 | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(server): settle upstream bodies on the failure paths too (#1539) |
| d04f36e19e | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(go): complete adapter usage and vision parity |
| d05867a7cd | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_21 | test: isolate Windows identity lookup in route intent fixtures |
| d05ec6636e | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(claude): apply Desktop config inside the serving process (#859) |
| d0675aa0ce | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_21 | test(codex): proving the hardener runs is not proving its failure matters |
| d071c47450 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): correct the Wave 5B merge record |
| d096620abc | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_21 | test(link): the ocx-child cache fill tests account for a Windows Home, which never fills (#8687) |
| d09c752999 | 2026-08-17 | CODE | COVERED-NOT-CITED | startup-artifact-is-not-a-process (REF dropped on verification: Stops restart loops when runtime or CLI files  | coordinator | fix(windows): stop service loop on missing install |
| d0b44e7a67 | 2026-08-01 | MERGE | REJECT:repo-specific | - | opencodex_21 | merge(dev): sync tip Windows budgets and management-auth fixtures |
| d0b5989b79 | 2026-06-20 | CODE | COVERED | pwsh-leaks-lastexitcode | opencodex_21 | fix(ci): reset exit code in windows schtasks uninstall step |
| d0bec2a2b7 | 2026-09-27 | MERGE | REJECT:refactor | - | opencodex_21 | Merge pull request #6071 from lidge-jun/codex/train3-b8 |
| d0f197dea8 | 2026-11-14 | CODE | REJECT:test-only | - | opencodex_21 | test(service): fake the Windows manager stop in the parent-stop fixture too (#8716) |
| d111f8d63b | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(gui): main-card Re-login with device code on the native reauth namespace (#3898) |
| d11f06711c | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(anthropic): default prompt-cache TTL to 1h on first-party Anthropic (#7341) |
| d11f1e65b0 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(responses): opt in to client transport hint suppression |
| d12f4e1729 | 2026-07-21 | DOCS | REJECT:docs-only | - | opencodex_21 | chore(devlog): archive 260718_provider_workspace + workspace_design_parity → _fin |
| d1408b92fc | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(responses): hard-cap continuation state with durable spill |
| d16ba6cc61 | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | Stop sidecar parsing at terminal events (#8209) |
| d17a9f2239 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(catalog): refresh already-connected clients after a background catalog change (#6836) |
| d17bd7c6da | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(go/jawcode): mirror the model price catalog into Go |
| d17d323e65 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(responses): classify incomplete quota terminals [skip ci] |
| d19a2c9504 | 2026-08-20 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(log-guard): make the Windows path widening link-aware |
| d1ccd9f9f5 | 2026-07-25 | CODE | NEW | start-process-null-exitcode #65 | coordinator | fix(service): address CodeRabbit elevation review comments |
| d1f36eda24 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(service): wire the checked Windows stop into every stop path (#7771 slice 2) (#8573) |
| d1f38713d9 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(gui): address Codex review on v2 strut, quota aggregation, session bootstrap |
| d20bda822a | 2026-07-29 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(plan): inventory every oracle behavior the Go runtime has not caught up to |
| d210c46dab | 2026-09-16 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(codex): classify refresh failures on the structured code and stop per-entry store reads (#4814) |
| d225b2d24d | 2026-08-28 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): remote hub decade docs 030-080 — diff-level roadmap for all six phases |
| d23c3179f8 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(providers): Ox Alpha (stealth 1M multimodal) and the DeepSeek vision preview across the catalog |
| d2493a147d | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(providers): allow a baseUrl override for Anthropic and Antigravity |
| d25391ddcc | 2026-10-10 | CODE | REJECT:test-only | - | opencodex_21 | test(codex): bound Windows shell shim spawns inside the spawn budget (#6862) |
| d25f023605 | 2026-07-18 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(ci): widen web-search heartbeat test timing margin for windows runners |
| d25f972e78 | 2026-09-27 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): record merge train round 2 wave 2 plan and outcome (#6031) |
| d2779262d5 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | pool: name the account when a refresh fails or its models vanish |
| d27aac553d | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(catalog): config-first routed catalog row defaults (#8797) |
| d2c71eb66e | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(combos): opt-in advisory quota signals for JEV decisions (P1) (#6814) |
| d2ca1abca1 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(providers): rebuild the route when the pre-dispatch key pick fires |
| d2cce051b7 | 2026-07-25 | CODE | REJECT:docs-only | - | opencodex_21 | docs(devlog): #422 capability gate 구현 계약 (A-gate PASS) |
| d2d35e02e2 | 2026-09-15 | CODE | REJECT:refactor | - | opencodex_21 | refactor(config): split config.ts behind a facade |
| d2e20dca64 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix: keep holders whose probe fails for an unknown reason; name credential ticket writers by identity (#9337) |
| d2e9a8726d | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(security): drop accidental service.ts tip merge from ACL pivot |
| d2eb93d777 | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_21 | test(server-auth): stop three tests from racing the runner instead of the clock |
| d2f1dcc1e3 | 2026-08-20 | CODE | REJECT:test-only | - | opencodex_21 | test(composed): show the child's output when a start never publishes its port |
| d30ab74af8 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(responses): stop previous_response_id replay from compounding history |
| d30d12074c | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(diagnostics): keep credentials and private hosts out of diagnostic and config output (#5573) |
| d331210a28 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(go/storage): port the runtime database writability preflight |
| d33beb1b2d | 2026-06-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix: preserve Codex updates during shim repair |
| d3481ee577 | 2026-08-28 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): plan the ocx agentic control surface roadmap |
| d3491d5a27 | 2026-11-09 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(pr-assets): add CI lint tooling preview evidence |
| d34b3ffb53 | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): 260723_large_file_restructure roadmap (000 + 010-050 diff-level decade docs) |
| d34e8ba5d1 | 2026-07-24 | CODE | REJECT:docs-only | - | opencodex_21 | docs: move public site to opencodex.me |
| d34f9cc00f | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(devin): forward the selected model's input ceiling (#4877) |
| d36f673791 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(go): activate Cursor continuity and live catalog policy |
| d374bb8931 | 2026-08-22 | DOCS | REJECT:docs-only | - | opencodex_21 | devlog: backlog disposition program roadmap (work-phase 0, docs-only) |
| d380b1b0e3 | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(plan): record the round outcome, including what was wrong |
| d384becccd | 2026-09-18 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(service): bind lifecycle to CODEX_SQLITE_HOME (#4951) |
| d385a56e87 | 2026-09-19 | CODE | REJECT:test-only | - | opencodex_21 | test(ci): move fixture and host-probe cost out of the #4997 measured windows (#5082) |
| d3a2907cbf | 2026-09-13 | MERGE | REJECT:refactor | - | opencodex_21 | merge origin/dev into the god-file round 1 tip |
| d3a84c2bc8 | 2026-10-15 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(service): carry log rotation identities, Windows lock folder and remote-list RFC (#7186, #7203, #6157) (#7 |
| d3b3b6d525 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(remote): integrate opt-in workspace dashboard and admission |
| d3c3def840 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(gui): show each client's own bytes instead of re-serializing as JSON |
| d3c70f9d8c | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(anthropic): normalize retained quota metadata and guard test transport [skip ci] |
| d3dafd39e2 | 2026-10-19 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(codex): renew pool credit evidence, recheck predicted-reset hard locks, and scope Direct fallback to the l |
| d3eaa41256 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(plan): define sequential release follow-up integration |
| d40367c0cf | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(providers): rename qwen3.8-max-preview to qwen3.8-max and price it from the vendor |
| d42b9b1b23 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(sidecars): accept CR-delimited Responses events (#7989) |
| d435ce3854 | 2026-07-25 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(service): harden elevation scripts and timeout reconciliation |
| d44e567352 | 2026-07-29 | CODE | COVERED | ps51-no-and-and | opencodex_21 | fix(cursor): steer Windows bridge shell away from PS 5.1 syntax loops (#627) |
| d459659ad3 | 2026-08-26 | CODE | REJECT:test-only | - | opencodex_21 | fix(responses): normalize SSE terminal tails and policy failures (rebase of #2488) (#2581) |
| d4680905fd | 2026-07-15 | CODE | REJECT:test-only | - | opencodex_21 | test: update TicketBadge i18n expectation and soft-skip Windows symlink EPERM |
| d482086bf3 | 2026-07-28 | CODE | REF | icacls-inheritance-r-empty-dacl #76 | coordinator | fix(windows): grant owner ACE before ACL inheritance removal (#601) |
| d486515cfa | 2026-12-07 | MERGE | REJECT:refactor | - | opencodex_21 | Merge o3/union-9347-9284 into jun/wave-d-o3-windows-link-service |
| d48e3d2749 | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(lib): keep an exhausted ceiling exhausted across a restart (#4546) |
| d49df2f7b9 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(grok): claim coupon redemptions before dispatch and reconcile uncertain outcomes (#6870) |
| d4a0382cea | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(claude): support the Desktop picker on Linux through the user NSS database (#8775) |
| d4ac0dba3c | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(catalog): bound eager tool warning diagnostics (#8810) |
| d4c5ab94df | 2026-08-09 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(service): propagate native uninstall failures |
| d4ca4d914b | 2026-09-19 | CODE | REJECT:test-only | - | opencodex_21 | fix(tests): judge cold-spawn warm-up registration structurally (#5080) |
| d4dfa24e3d | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(cli): let the OAuth code reach the proxy without passing through argv |
| d4ecea1a52 | 2026-10-22 | CODE | REJECT:test-only | - | opencodex_21 | test(launcher): place PATH-Bun fixtures under a trusted ancestry (#7466) |
| d4f2567932 | 2026-11-19 | CODE | REJECT:test-only | - | opencodex_21 | test(windows): give PowerShell-backed proofs the spawn budget (#8926) |
| d4fe9caf14 | 2026-08-30 | CODE | REJECT:test-only | - | opencodex_21 | fix(test): install gui dependencies the local runner needs (#2964) |
| d5034499e5 | 2026-11-09 | DUP | DUP | 364e8a9ade | patch-id | fix(link): show the Child's own reason when ocx link add fails (#8390) |
| d517e4d768 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): integration plan for landing codex/bugfix-280 (070) |
| d52b387dbc | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | clarify Codex pool routing semantics |
| d5432d5a9f | 2026-07-23 | CODE | REJECT:repo-specific | - | opencodex_21 | fix(windows): fail closed on stale lifecycle state |
| d54407972a | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_21 | docs(devlog): fold the audit into the bug-fix roadmap |
| d55084ecd1 | 2026-06-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | feat(models): add provider context cap toggles |
| d5585a021a | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(lib): make the dispatch permit the charge, and close the uncounted send paths (#4546) (#4634) |
| d55b221507 | 2026-07-21 | CODE | REJECT:docs-only | - | opencodex_21 | feat: add russian (ru) localization for gui, docs-site, and readme (#207) |
| d55bc920db | 2026-08-19 | CODE | REJECT:repo-specific | - | opencodex_21 | test(windows): guard all three async wirings behind #1852 |
| d56f721d1b | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_21 | fix(opencode): select the Connect protocol per model (#8856) |
| d5708c37c0 | 2026-11-01 | CODE | REJECT:test-only | - | opencodex_21 | test(messaging): observe descriptor closure without probing reused fd numbers (#8058) |
| d5742f2492 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(codex): load native GPT models from providers.openai.models (#5645) |
| d588ca9d22 | 2026-10-29 | CODE | REJECT:test-only | - | opencodex_22 | test(windows): warm the PowerShell ancestry probe before its timed run (#7854) (#7885) |
| d591c4f74a | 2026-06-20 | CODE | REJECT:product-feature | - | opencodex_22 | Add Codex autostart shim (#4) |
| d59d0c19cf | 2026-08-01 | CODE | REJECT:refactor | - | opencodex_22 | fix(stream): make the darwin eager selector honest about tee and the probe honest about parking |
| d5a38458be | 2026-08-06 | CODE | REJECT:test-only | - | opencodex_22 | test(codex): compose native toggle entry-point acceptance |
| d5b88632a1 | 2026-08-02 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(windows): close the three residual ACL lifecycle edges |
| d5b933834e | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(claude): stop a project dotenv from overriding claude.ai subscription auth |
| d5c1abe99e | 2026-08-31 | CODE | COVERED | env-path-vs-PATH-casing | opencodex_22 | feat(cli): add candidate-only Codex CLI provenance check (#2818) |
| d5d6f9bc54 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(cli): name the reviewed recovery for Aside profiles that read off (stale) (#6825) |
| d5ea14a2d5 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(router): backfill the xAI web-search capability into routed provider config |
| d5f80c9eec | 2026-11-14 | CODE | REJECT:test-only | - | opencodex_22 | test: isolate Windows parent stop teardown fixture |
| d600278e20 | 2026-07-26 | CODE | REJECT:product-feature | - | opencodex_22 | feat(go): prepare partial packages for production wiring |
| d60245432c | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(ci): carry PR-target/issue-quality harden onto dig2-go (#631) |
| d617a042b4 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | chore(codex): pin the shipped gpt-6-astra upstream row |
| d61cca122d | 2026-11-20 | CODE | REJECT:product-feature | - | opencodex_22 | feat(step-cli): run StepCode as a Step Plan transport (#7267) |
| d62276cfd0 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): a sixth false positive changes the method, not the design |
| d624a5268e | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(api): provider field-mask PATCH, honest connectivity probe, guarded local auth (pr139 rebuild WP040) |
| d628e4b690 | 2026-08-05 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(acl): reading the path after icacls answers the wrong question |
| d642e2f78f | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(cli): guide recovery from command typos |
| d64b10d199 | 2026-09-11 | CODE | REJECT:product-feature | - | opencodex_22 | feat(service): provision the hub's data-plane token instead of demanding it |
| d659c542f7 | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(codex): add per-model ChatGPT compaction budgets (#1905) |
| d693361cb7 | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(skills): declare --account in the capability registry, not only the rendered page |
| d697e2553e | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(config): validate codexToolMode instead of passing it through |
| d6ab332a35 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(link): warn once when a stopped one-route child's exit stays unseen, and describe the tunnel drain accurat |
| d6b457462c | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): open the 260905 open-work closeout roadmap unit (#3538) |
| d6b8f8b5de | 2026-08-22 | DOCS | REJECT:docs-only | - | opencodex_22 | devlog: round-3 live-probe evidence and lock (docs-only) |
| d6c03b1d93 | 2026-09-05 | MERGE | REJECT:refactor | - | opencodex_22 | Merge current dev into Windows fixture repair before final verification |
| d6c079134e | 2026-09-29 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): script the 2.71.0 verification gates |
| d6c256ebef | 2026-09-21 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): open the remaining-seams unit for the next release (#5392) |
| d6cf8764ff | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(integrations): carry Raycast client from #3733 |
| d6dbc1d04a | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(transports): opt-in classical TLS groups for hosts that reset on the 1.4.x ClientHello (#9197) |
| d6e7045359 | 2026-08-07 | CODE | REJECT:release-ci | - | opencodex_22 | build(hooks): rebuild the packaged GUI after a merge brings gui/ changes |
| d6fb87197a | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): close the devin-cli account-provider unit (#4348) |
| d70b2d680e | 2026-08-22 | DOCS | REJECT:docs-only | - | opencodex_22 | devlog: work-phase 2 record — one merged, three held on reproduced defects |
| d70fde4d94 | 2026-08-02 | CODE | REJECT:repo-specific | - | opencodex_22 | feat(codex): adopt and salvage, so refusing is never a dead end |
| d71aa07c02 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(gui): give the Add-Provider catalog its logos (#3099) |
| d72e2d0f56 | 2026-08-01 | CODE | COVERED | tcp-tcb-survives-listener | opencodex_22 | fix(update): require Bun bind and drop ghost TCBs before pinned start |
| d736876b07 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(lifecycle): keep the Grok fence and the service in agreement on teardown |
| d73e9abe2b | 2026-10-15 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(desktop): serialize shim publication with production process creation (ETXTBSY) (#7106) |
| d74127d437 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(go): complete Claude track parity |
| d7453af975 | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_22 | docs: document ci and release workflows |
| d766c89a4a | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_22 | docs: plan contributor-preserving A runtime stack |
| d782adfd54 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(codex-pool): stabilize account health and reuse WS per thread under concurrency (#6860) |
| d7859bdb13 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(substrate): round 2 — I declared ownership without transferring it |
| d78a02a63d | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(gui): unify current and per-account quota views |
| d78be30da7 | 2026-09-17 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): record the 2.57.0 release train (#4828) |
| d78c53ffdc | 2026-11-06 | CODE | REJECT:test-only | - | opencodex_22 | test: bound Windows overflow slices and preserve child cleanup |
| d78d7e9786 | 2026-06-27 | CODE | REJECT:release-ci | - | opencodex_22 | chore: update docs and dashboard tooling |
| d79e6e7052 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): record D landing [skip ci] |
| d7ab63a4d9 | 2026-09-21 | CODE | REJECT:release-ci | - | opencodex_22 | feat(desktop): dual Linux updater targets and the installed-artifact release gate (#5391) |
| d7b4cc9ba2 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(codex): preserve policy and notification evidence during display expiry |
| d7b649d8e2 | 2026-09-04 | DOCS | REJECT:docs-only | - | opencodex_22 | fix(credits): mask the contributor emails that fail privacy:scan |
| d7c7b493bf | 2026-09-13 | CODE | REJECT:product-feature | - | opencodex_22 | Make the Codex desktop-app restart cross-platform and fold it into --restart-codex (#4510) |
| d7caaa9bf5 | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): record the 2107 implementation and its red-drive |
| d7dc6ecddc | 2026-07-15 | CODE | REJECT:test-only | - | opencodex_22 | test(cursor): make executor fixtures cross-platform |
| d7e8015f62 | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | Refresh provider model catalogs against vendor sources (Gemini, Copilot, GLM-5.4, qwen4-max, DeepSeek, OpenRou |
| d7ea2c49f3 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(go): expand Codex OAuth and provider coverage |
| d7f1a8e1fa | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(codex): another process can retarget the home symlink, so adjacency was never the mechanism |
| d80a045d92 | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_22 | test(acl): 'how the memo can be wrong' was two axes, not one |
| d8200ea7a0 | 2026-07-22 | CODE | REJECT:repo-specific | - | opencodex_22 | fix: verify GUI update restarts stay healthy |
| d82b3049d5 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(kiro): per-account quota display and quota-aware account pool (#2875) |
| d83a07c82a | 2026-08-02 | CODE | NEW | scheduler-registration-view-lags #66 | coordinator | fix(windows): let post-create scheduler verification settle before rollback |
| d846ad4e06 | 2026-08-22 | DOCS | REJECT:docs-only | - | opencodex_22 | devlog: 2289 cycle plan — live-head scope after author rebase |
| d886a6d101 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(advisor): add external client MCP integration, stability fixes, and 12-locale UI copy (carry #8884) (#918 |
| d88a33a95a | 2026-08-14 | DUP | DUP | 356515f63f | patch-id | feat(providers): add GLM-5.3 across all providers where GLM-5.2 is registered\n\nZ.AI's devpack "How to Switch |
| d896882f5b | 2026-08-28 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): fold seven audit blockers into the ocx roadmap |
| d8b28be56e | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(link): give the post-restart relay check room for SSH setup (#9095) |
| d8b707eafa | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix: fold the wp6 re-audit round (house bounded-body primitive, exact UTF-8 cap) |
| d8b85adc9a | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(gui): native Kiro device login and auto-selection chips in the dashboard (#6016) |
| d8bf2bcb72 | 2026-08-17 | MERGE | REJECT:refactor | - | opencodex_22 | Merge dev into main: Windows suite green |
| d8c5fea1a4 | 2026-08-07 | CODE | REJECT:refactor | - | opencodex_22 | refactor(management): preserve current config route base for takeover |
| d8cdff7523 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(go): plan final upstream rebase |
| d8d0b2ffe7 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(claude): narrow the no-context fallback to the destination slot |
| d8d18ead6f | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(transports): default the stall budget to disabled for local upstreams (#5876) |
| d8fc764711 | 2026-07-29 | CODE | REJECT:repo-specific | - | opencodex_22 | feat(go/storage): port the restore-pending journal and stop previewing in-flight restores |
| d9120dfbde | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(quota): await vendor quota probes inside maybeFetchProviderQuota try/catch (#8948) |
| d934632184 | 2026-10-13 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(integrations): bound managed config reads and writes (#7029) |
| d93965b024 | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(ci): keep carry-attribution references whole at the window cap (#7252) |
| d942937b98 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(go/management): register the cooldown and pool-strategy routes the dashboard calls |
| d96b31136c | 2026-09-04 | CODE | REJECT:test-only | - | opencodex_22 | test(codex): pin the shipped Astra projection and record the unit |
| d975feaa47 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(catalog): durable display names for discovered models (#2201, carry of #2715) (#3212) |
| d9849942a5 | 2026-09-12 | CODE | REJECT:product-feature | - | opencodex_22 | feat(devin-cli): local Devin CLI provider over ACP stdio (#4288) |
| d9a1a8e465 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(go/chat): strip the sampling parameters the native Responses backend rejects |
| d9ae8e595e | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(anthropic): keep pool session affinity across restarts and transient detours (#7828) |
| d9ba7810f9 | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): overnight triage round 2 — six PR verdicts, #1065 RCA, two audited fix plans |
| d9ba82e9c1 | 2026-06-29 | CODE | COVERED-NOT-CITED | lf-pure-transform-mixes-eol (REF dropped on verification: Tests CRLF parsing of plugin config; does not modify | coordinator | test(codex-plugins): cover stale/healthy/non-Windows + CRLF and inline comments |
| d9c34d0dd6 | 2026-08-03 | CODE | REJECT:repo-specific | - | opencodex_22 | refactor(codex-auth): dedupe feature-flag toggle fallback and guard GUI poll |
| d9d2eb3733 | 2026-08-02 | CODE | REJECT:test-only | - | opencodex_22 | test(antigravity): make the canonical-abort assertions regression-tight |
| d9e0c05788 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(responses): promote additional_tools to top-level tools for xAI and strict gateways (#7983) |
| d9f594b011 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(integrations): refresh connected Hermes configs after catalog changes (#7704) (#7719) |
| d9faa02030 | 2026-09-13 | CODE | REF | canonicalize-verbatim-path #76 | coordinator | fix(codex): normalize the Win32 extended-length prefix in history path identity |
| da021e37dc | 2026-11-16 | CODE | REJECT:test-only | - | opencodex_22 | test(update): admit the package launcher's 'ocx update --desktop' refusal in the update lint allowlist (#8824) |
| da098a43d4 | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(anthropic): allocate tool call ids per request instead of per id |
| da106c75d1 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(videos): hold active turn capacity through content delivery (#9156) |
| da13a02727 | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(codex): auto-assign LazyCodex role models by sizing each role (carry #6269) (#6367) |
| da65838626 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(go/cli): keep the oracle's JSON key order and alias help text |
| da65f9c549 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): record the client hub-state unit (PR6) |
| da662a30ee | 2026-09-23 | CODE | REJECT:release-ci | - | opencodex_22 | fix(ci): make the privacy gate the exact complement of gates on pull requests (#5662) |
| da6cbfcd55 | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(gui): render the login hint during a first-time provider add |
| da707ccb6a | 2026-09-07 | MERGE | REJECT:refactor | - | opencodex_22 | Merge pull request #3905: select inclusive custom usage time windows (#3379 slice, from #2956) [skip ci] |
| da708910df | 2026-08-07 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(vision): enforce reasoning in canonical sidecar route |
| da721e33a3 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | docs: record runtime-verified client results on the support page (#7927) |
| da72b783e5 | 2026-11-19 | CODE | REJECT:repo-specific | - | opencodex_22 | feat(desktop): admit proof-verified Codex package builds for compatibility (#8114) |
| da76b27338 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(integrations): seed Command Code's auth store so the desktop app can open (#8340) |
| da874dd824 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(devin): compact on oversized history, accept Gemini type arrays, flag tool errors, system prompt in #2 (ca |
| da963ef341 | 2026-08-14 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): plan the usage lifecycle and memory-defense roadmap |
| daa4669b2f | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | refactor(gui): extract CodexAccountPool from the Codex Auth page (pr139 rebuild WP060) |
| daa5564abd | 2026-08-02 | CODE | REJECT:product-feature | - | opencodex_22 | feat(export): teach the client registry four more clients |
| dab39d012b | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(go/management): mint every API key, never one the caller chose |
| dabaed4840 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(cli): default config flags-only calls to show (carry #6483) (#6585) |
| dabbce6eb6 | 2026-11-03 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(codex): serialize automatic v1 reconciliation with CLI updates (#8014) |
| dac1d25f48 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | Shadow-call intercept follows GPT-6 Luna; fold Models settings and pin the provider rail (#5875) |
| dac34a6a1c | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): close the catalog presentation and effort projection cycle |
| dad107c4ef | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(responses): support canonical non-streaming delivery (#6200) |
| dad534889e | 2026-08-17 | CODE | REJECT:test-only | - | opencodex_22 | fix(windows): stop three v2-gate cases reporting the machine instead of the code |
| dadda32511 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | refactor(providers): remove documented-rate-limits display |
| daf323de26 | 2026-10-13 | CODE | REJECT:release-ci | - | opencodex_22 | ci: run only the fast ubuntu subset on PRs; cross-platform matrix on push to dev/main (#7052) |
| dafd1f9999 | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_22 | [agent] docs: plan provider-catalog single-sourcing (devlog 130) |
| db2a08328c | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(catalog): reuse provider policy across static model rows (#8952) |
| db2cf95e0e | 2026-10-17 | CODE | REJECT:product-feature | - | opencodex_22 | feat(codex): opt-in OS desktop notification for low-quota protection (#7286) |
| db31c44669 | 2026-07-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(providers): show OAuth quota on provider cards |
| db37bc2fbd | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(cursor): detect echoed tool-result envelope and retry once with corrective action |
| db3a8991ed | 2026-09-11 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(service,cli): re-check the admin-token collision on the reused token file |
| db3d69ed05 | 2026-08-04 | CODE | REJECT:test-only | - | opencodex_22 | test(codex): assert the property, not the example that happened to be chosen |
| db6b9f2ed3 | 2026-09-15 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): plan godfile round3 for the remaining five src modules |
| db7531006a | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(lab): case-insensitive labels, validated host context, boundary-safe identifiers |
| db7bdc5e3d | 2026-10-30 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(cli): explain tracked runtime stop refusals (#7973) |
| db870551a8 | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_22 | [agent] docs: rewrite all READMEs — add provider guide, model routing, richer highlights |
| db8e6abdef | 2026-08-10 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(lab): address CodeRabbit findings for CL-07 fabric producer |
| db962fb762 | 2026-07-26 | DUP | DUP | 0ebb8fceba | patch-id | chore: .codexclaw 추적 해제 — gitignore 원래 의도로 복원 |
| db9ed1a82d | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(grok): add per-model selection state with alias-stable exclusion and guarded re-apply routes |
| dbb908f7d8 | 2026-10-19 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(oauth): harden OAuth login/import, quota diagnostics, service/update paths and shim token handling (B5) (# |
| dbec900400 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(remote-gui): drop plaintext pairing and bound the unauthenticated exchange body |
| dbed8c1592 | 2026-07-25 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): archive 260724_bugfix_train to _fin (all 6 cycles complete, PR #337 merged) |
| dc0e88bd0d | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(gui): providers workspace shell with hash-addressable view (pr139 rebuild WP080b) |
| dc0ed96077 | 2026-10-28 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(agents): treat lane=all as a batched dev check, not a per-PR gate (#7855) |
| dc130dd655 | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_22 | test(go): move registry parity to canonical router |
| dc19654b0c | 2026-08-09 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(config): pin pid identity probes to trusted binaries |
| dc1df7d44d | 2026-08-17 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(windows): fail closed when the top-level process query fails |
| dc45bb2ca9 | 2026-10-12 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(service): opt-in health sentinel recovers a hung but listening service proxy (#6979) |
| dc49f32f5b | 2026-10-26 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(service): preserve Windows probe support across Node and Bun (#7722) |
| dc52f1ffb3 | 2026-07-23 | MERGE | REJECT:refactor | - | opencodex_22 | feat(windows): add tray controls and restart-safety diagnostics |
| dc6bcdaec7 | 2026-09-16 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(tests): refuse removals that reach a protected home (#4705) [skip ci] |
| dc728af43b | 2026-07-17 | CODE | REJECT:repo-specific | - | opencodex_22 | feat(update): immutable update target with pre-flight integrity metadata check (pr140 rebuild WP160) |
| dc755b2f9e | 2026-07-26 | CODE | REJECT:product-feature | - | opencodex_22 | feat(go): align status and tray CLI parity |
| dc784d3e6f | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(responses): give routed models the Codex App visualization directive in ASCII (#6045) |
| dc9d1fabc8 | 2026-09-16 | CODE | COVERED | unlink-while-open-ebusy | coordinator | fix(test): contain and reclaim Windows temporary roots (#4785, #4789) (#4796) |
| dcad281868 | 2026-08-01 | CODE | REJECT:repo-specific | - | opencodex_22 | refactor(sweep): simplify the eviction fences to the generation contract |
| dcaede6e58 | 2026-07-29 | DUP | DUP | d44e567352 | patch-id | fix(cursor): steer Windows bridge shell away from PS 5.1 syntax loops (#627) |
| dcbc280740 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(gui): give every provider card the same control row (#3096) |
| dcda7fa59e | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(quota): support GLM coding plan quota on z.ai and bigmodel.cn |
| dcdad53b86 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(quota): support Google Antigravity weekly quota and Ollama Cloud quota (carry of #3447) (#3587) |
| dcdf0a4d89 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(gui): satisfy react-doctor on the coupon hook's sort copy and fetch status check |
| dce4469721 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(devin): resolve models through catalog family metadata (carry #6091) (#6172) |
| dcea949956 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(go): activate Claude runtime discovery |
| dcef3b2c12 | 2026-07-23 | CODE | REJECT:product-feature | - | opencodex_22 | feat(grok): fenced managed-block inject/strip module for ~/.grok/config.toml |
| dcf15fc060 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | Revert "fix(link): restore Child file integrations before shutdown (#8803)" (#8930) |
| dcfae4610b | 2026-09-07 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(cli): preserve existing config during setup [skip ci] |
| dcfbb2f708 | 2026-09-29 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): script the 2.71.0 land and final CI |
| dd020296c6 | 2026-08-08 | CODE | COVERED-NOT-CITED | windowstyle-hidden-vs-windowshide (REF dropped on verification: Uses windowsHide for a Bun launcher child, wit | coordinator | fix(windows): hide npm launcher proxy child |
| dd07be531d | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): roadmap decade docs for the 260819 queue-drain loop |
| dd1e1a8dca | 2026-08-07 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(probe): fail closed on broken scheduler chains and WinSW exe gaps |
| dd3ff4231b | 2026-08-30 | CODE | REJECT:repo-specific | - | opencodex_22 | perf(windows): skip proven ACL mutations (#2963) |
| dd40e31818 | 2026-07-20 | CODE | REJECT:product-feature | - | opencodex_22 | feat(service): opt-in native Windows service backend via WinSW (--native) (#166) |
| dd5594bd1d | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(command-code): make workspace/git metadata collection async and bounded |
| dd5ee13a32 | 2026-07-31 | MERGE | REJECT:refactor | - | opencodex_22 | Merge branch 'dev' into fix/764-winsw-env-and-liveness-probe |
| dd6118aa5a | 2026-09-28 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): record release train 4 provider-compat lane (#6129) |
| dd6c60b31f | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(runtime): cap the registries, flights, and retained diagnostics |
| dd7c7ce374 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(providers): address latest Codex + CodeRabbit findings |
| dd7cb695a9 | 2026-09-24 | CODE | REJECT:ui-only | - | opencodex_22 | fix(desktop,gui): bundle L5 — macOS reopen, hidden-window polling, Hermes affinity, web-search Off, quota bar  |
| dd883e8b41 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(devin): carry reasoning signatures across turns (carry #6116) (#6184) |
| dd8bf1d657 | 2026-10-27 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(claude): report a timed-out first-party rollback as incomplete (#7781) |
| dd8c3e6ca5 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(cli): declare ocx connect rotate as a capability |
| dd9d4c0d90 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(responses): preserve literal spans in citation escaping (#8811) |
| dda9fa38da | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): plan the vertical, collapsible model UX for Desktop and Grok |
| ddd74a757e | 2026-07-07 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(site): restructure paths, multiauth + API key pool guides (en/ko/zh) |
| dddd16c278 | 2026-09-23 | CODE | COVERED | bigint-file-identity-on-windows | opencodex_22 | fix(log-guard): verify full-width reclaim file identity (#5656) |
| dde5893720 | 2026-08-13 | DUP | DUP | 1023db4403 | patch-id | docs(devlog): memory ownership re-audit and patch roadmap for Bun canary dogfood |
| ddee2c2003 | 2026-11-11 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): roadmap for Home-orchestrated Child updates and operations (#8500) |
| de0914a1a8 | 2026-11-12 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(link): Children owned by the desktop app or a service can leave and re-link from the Home (#8529) |
| de12fc88ef | 2026-07-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(catalog): 260709 model refresh — grok-4.5, live-first discovery |
| de15caf449 | 2026-08-04 | CODE | REJECT:repo-specific | - | opencodex_22 | fix(codex): the classifier parsed config.toml more strictly than production does |
| de1d887395 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(codex): let an operator keep a downgraded account out of pool rotation |
| de315e76ad | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(cli): preserve Codex opt-out and usage comparison ownership (#7244) |
| de35caa4d8 | 2026-07-28 | CODE | REJECT:product-feature | - | opencodex_22 | feat(images): Grok image bridge (maintainer takeover of #424) (#577) |
| de37c3ebb4 | 2026-06-29 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(issue-43): record live locator and path-mismatch diagnostics |
| de4b2e2a20 | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(xai): authorize the Fast wire model across API endpoints (#6373) |
| de60ea5a34 | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_22 | fix(test): stop Windows star-route hangs and raise trash restore timeout |
| de828619f8 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(droid): preserve per-model reasoning defaults (carry #6151) |
| de85cf23cd | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(link): operation journal follow-ups: a link kept down (and shown) after an uncertain revoke, durable revok |
| de8674f5d6 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(skill): teach the ocx skill the one-port hub, invites, and launchd no-ops |
| de87f49570 | 2026-08-01 | CODE | COVERED-NOT-CITED | unlink-while-open-ebusy (REF dropped on verification: Handles respawning service and occupied port, not file d | coordinator | fix(update): stop Windows service wrapper respawn from blocking port reclaim |
| de8afe2e86 | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(subagents): suggest a delegation model by sizing the work (carry #6274) (#6389) |
| de935f888a | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(darwin): reject unterminated socket table output |
| dea62e4959 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(codex): add account picker lifecycle controls |
| decb08ba2a | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(anthropic): normalize the messages baseUrl and harden stream quirks (#765) |
| decee5f3db | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | feat(providers): add Featherless preset (#1317) |
| def60bcece | 2026-07-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(alibaba): preserve reasoning_content for qwen3.8-max-preview (#197) |
| df0e6ccc41 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(combo): recognize generic context-window overflow wording (#8130) |
| df1480d80b | 2026-07-24 | CODE | REJECT:test-only | - | opencodex_22 | docs: Windows memory troubleshooting page + structure SoT sync (#314 WP5) |
| df16e0a78d | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(responses): lower apply_patch for upstreams that reject custom tools |
| df17820e7d | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_22 | docs(devlog): bugfix 864 — ws-terminal fix plan (040) |
| df23423c1e | 2026-07-27 | CODE | REJECT:test-only | - | opencodex_22 | test(storage): close read-only SQLite handles in busy-satellite regression |
| df416a439c | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_22 | fix(providers): advertise the reasoning-effort ladder for native Anthropic models (#3454) |
| df54552a9c | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(messaging): add local Codex queued session messaging (#6544) |
| df5fafcb65 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(ci): sync workflow hardening test with isolate shards |
| df61bcecd5 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(responses): bundle L2 — Responses and streaming fixes (#5706, #5683, #5714, #5704, #5707) (#5738) |
| df6f311184 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(go): promote activation-locked packages |
| df7661c1e3 | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(server): sanitize reasoning content in v1 compact endpoint |
| df7cbd5b7b | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(providers): let field-masked writes reach canonical OpenAI past stored overlays |
| df7dc1be53 | 2026-09-13 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): record the desktop-restart verification outcome (#4520) |
| df82431544 | 2026-08-03 | MERGE | REJECT:release-ci | - | opencodex_23 | Merge pull request #924 from lidge-jun/codex/837-hosted-tool-preferences |
| df851a13d9 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | docs(devlog): archive 22 completed/stale _plan units to _fin |
| df951bc2ee | 2026-09-29 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(plan): define supported macOS quota admission (#6206) |
| dfa02fe96a | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(codex): restore routing without waiting on paginated history (#4896) |
| dfa0e2f985 | 2026-09-14 | CODE | COVERED | spawn-npm-enoent-einval | opencodex_23 | fix(codex): resolve the Codex App runtime on Windows and stop a stale pin from overriding it (#4585) |
| dfe1bb3d8d | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_23 | test(codex): 'after the ACL' has to mean after it finished |
| dfea21d2d2 | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(clients): add native Command Code integration and catalog sync (carry #3833) (#6728) |
| e00a6408e3 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(lab): address fourth CodeRabbit round for CL-07 fabric producer |
| e0238355da | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(integrations): show the missing-store remedy in the dashboard (#6597) |
| e03a7a2f91 | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): decode the Cursor tool-call and tool-result wire path |
| e03e5904df | 2026-11-16 | CODE | REJECT:repo-specific | - | opencodex_23 | fix(link): run the served install for Windows link sync and update planning (#8359) (#8781) |
| e04474b83a | 2026-12-06 | CODE | COVERED | unused-loopback-connect-times-out | coordinator | fix(resolve): apply Windows loopback bind proof and add recovery guidance |
| e04aae068e | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(anthropic): align Claude Code 2.1.280 OAuth profile and isolate session/device IDs (#7838) |
| e04cb73403 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix: unify manual and automatic credential selection |
| e052a87408 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(closeout): preserve reviewed split records and defer unfinished plans |
| e0530a7452 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | [agent] feat: Responses WebSocket endpoint (120.2 MVP) |
| e05ae26dd8 | 2026-09-17 | CODE | REJECT:release-ci | - | opencodex_23 | ci: gate the docs site build on pull requests (#4895) |
| e07ba888b9 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(oauth): keep mutation wait timers ref'd under isolate |
| e084890076 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(codex): add explicit owned Reserve compatibility with routed models |
| e090ad65cd | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(update): retire observed exited pinned-start children |
| e0a07e2976 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(lab): harden salt publication durability |
| e0a1a8836e | 2026-09-07 | CODE | REJECT:ui-only | - | opencodex_23 | docs: complete Raycast status and model-name recovery guidance [skip ci] |
| e0af52c8a2 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(providers): add OpenGateway (Sionic AI) preset with live discovery and Sionic-first ordering (#6448) |
| e0b15feb04 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(codex): prompt-layer inventory and a TOML encoder we can trust |
| e0c4a95ee7 | 2026-09-27 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): record the train 3 outcome |
| e0c7caba89 | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(stream): eager bounded single-reader SSE relay behind runtime gate (#314 WP2) |
| e0cdd80bed | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(codex): refuse uncertain prefix-local Node observations (#7577) |
| e0d156f55c | 2026-08-07 | CODE | REJECT:ui-only | - | opencodex_23 | feat(gui): add Turkish translation for Web Dashboard UI |
| e0d4a3195e | 2026-07-27 | CODE | COVERED | unlink-while-open-ebusy | opencodex_23 | fix(update): externalize packaged Go self-update |
| e0eb1e031b | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_23 | docs: keep investigation records outside public devlog |
| e0f7e25a56 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_23 | docs: plan canonical upstream WS protocol parity |
| e0fc3f059d | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_23 | test(uninstall): supply Windows restart proof in cleanup fixtures (#8665) |
| e10630a731 | 2026-07-25 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): 260725_bug_sweep r3 — 계획 정밀도 정책 전환 + 사실 오류 정정 |
| e10b1d4e5c | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(codex): observe closed-fd probe reentry |
| e114bc97b5 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(claude): parse canonical cache notices in one linear scan |
| e116aaa613 | 2026-09-04 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): design the release version line so dev never inherits red |
| e117b447fa | 2026-09-08 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): record C-lane delivery and verification limits |
| e12333907d | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix: record codex terminal stream outcomes |
| e12919ed59 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(link): add pure SSH link building blocks (#5788) |
| e132048063 | 2026-09-13 | CODE | REJECT:test-only | - | opencodex_23 | test(service): retarget service source-contract guards at the split leaves [skip ci] |
| e1388c0981 | 2026-11-17 | DUP | DUP | 053f2436b0 | patch-id | fix: address review findings on the egress guard and the localized end |
| e16ada6e2d | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(providers): cap MiMo Free reasoning effort to low/medium/high (#1483) |
| e18ca24630 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | perf(cli): stop config show from importing the connect graph to read one flag (#4862) |
| e1a26840cb | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(claude): keep the NO_PROXY receipt across a failed removal, and doc follow-ups (#6936) (#6952) |
| e1a60c218c | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(kiro): add IAM Identity Center login to dashboard (#7690) |
| e1a8036879 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(hooks): stop executing pulled code after merges (#5771) |
| e1b511e292 | 2026-08-11 | DUP | DUP | 9c9ca092a1 | patch-id | fix(codex): preflight sync injection before catalog writes |
| e1c8943670 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(link): bind relay authentication and streaming to one connection (#6068) |
| e1d15acd5e | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(cli): mark provider list rows active when they serve (OCX-12) (#7492) |
| e1d71f14d8 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): root-cause the context, claude-api, tag, and usage defects |
| e1d73f59b1 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(release): retain and verify native assets |
| e1d9b99ab1 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(go): WP05 Google/Gemini adapter family |
| e1eb8c5c1c | 2026-09-02 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(cli): explain shim-free Codex token injection boundaries (#2713) (#3208) |
| e1f240fe82 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(go/oauth): port the account-pool rotation contract |
| e1fb675595 | 2026-08-25 | MERGE | REJECT:release-ci | - | opencodex_23 | Merge pull request #2549 from lidge-jun/codex/api-usage-overlay-version-oracle |
| e218f75cea | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | [agent] feat: bundle Bun so npm install works without separate Bun (320 P1+P2) |
| e2304ce0e3 | 2026-09-17 | CODE | COVERED | async-child-holds-dir-after-stop | opencodex_23 | fix(lib): wait for a killed subprocess to die before abandoning it (#4825) |
| e23eb63b81 | 2026-09-07 | CODE | REJECT:ui-only | - | opencodex_23 | fix(gui): render subscription credit quota bars consistently |
| e2453085b9 | 2026-09-21 | CODE | REJECT:test-only | - | opencodex_23 | test(release): take the asset basename the way the platform spells it (#5404) |
| e246b9d10b | 2026-07-21 | CODE | NEW | windows-filename-forbidden-characters #68 | coordinator | fix(test): clean WAL/SHM residue in storage-scanner fixture + remove Windows-illegal ? from URI test path |
| e24800fada | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | pr-assets: restore every asset dropped by 90640b8a2 and keep the #8105 lever screenshots |
| e24c1dd380 | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(oauth): keep an Anthropic refresh retryable when its first connection is refused (#8578) |
| e25ec099a1 | 2026-08-17 | MERGE | REJECT:release-ci | - | opencodex_23 | Merge pull request #1907 from lidge-jun/promote-preview |
| e260e67c9a | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(go/chat): do not run the search sidecar on a passthrough route |
| e26d5bb80f | 2026-07-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(cursor): strip cursor- wire prefix from GetUsableModels IDs (#117) |
| e27f44c287 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix: harden responses websocket protocol |
| e2886a64a1 | 2026-10-13 | CODE | REJECT:release-ci | - | opencodex_23 | ci: cross-platform CI manual-only on dev; document CI policy (#7057) |
| e2a0eda4fa | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(storage): archived cleanup with quarantine default (phase 2) |
| e2ca660272 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(xai): preserve oneOf exclusivity and bound schema flattening |
| e2d213b3f1 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(codex): retain bounded credential-fenced quota observations |
| e2da6f6df3 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(server): treat forwarded loopback ports as loopback |
| e2ea3312f8 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | docs(lab): define compatibility evidence contracts |
| e2f7f2ba7f | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(providers): add the Daybreak alias models to the OpenAI API provider |
| e2f96707e5 | 2026-08-17 | CODE | COVERED | unlink-while-open-ebusy | coordinator | fix(tests): never fail a finished test on a Windows teardown race |
| e2fc5ab0aa | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(remote): bound runtime admission and retain cleanup ownership |
| e30f1d27ee | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(cli): refuse an in-place restart through a different-version CLI (#4545) |
| e322f40443 | 2026-07-07 | CODE | REJECT:refactor | - | opencodex_23 | refactor(src): restructure top-level modules into semantic folders |
| e33729947e | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(go/cli): keep the login-start key order in --json |
| e33a2ce166 | 2026-10-13 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): record the L2 contributor carry plan, audit and review |
| e33feced57 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(codex): harden pool plan refresh under config lock contention |
| e3541d55d7 | 2026-07-23 | CODE | REJECT:release-ci | - | opencodex_23 | ci: rebuild issue triage, PR labeler, and release note categories |
| e3629f12fa | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): plan Wave 3/4 closeout against verified code state |
| e37ee40add | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(server): apply per-key model and provider scope to the unrouted data planes (#5290) |
| e3a2a21bee | 2026-07-22 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): plan Gemini 3.6 rollout |
| e3a4f0ae77 | 2026-09-09 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): move the closed Spark short-quota unit to _fin |
| e3ac5bea04 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(claude-desktop): land the local intercept chain on dev (#5319) |
| e3b1d5b9c1 | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(codex): cover mkdir persist, surface persist errors, tighten SemVer compare |
| e3d4694541 | 2026-11-14 | CODE | COVERED | unlink-while-open-ebusy | opencodex_23 | fix(client): stop the local-credential observer when the runtime recycles to standalone (#8710) |
| e3dae0ebdb | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(update): echo only our own package spec and known registry hosts (round 16) |
| e3e0ca2b03 | 2026-07-24 | CODE | COVERED | file-url-encodes-backslash | coordinator | fix(go): skip Unix permission checks on Windows + fix SQLite readonly test |
| e3e92ebfa0 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(go/cli): keep the server key order on every account-auth payload |
| e3ea7a56b8 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): bugfix 857 results |
| e3ebd82a5b | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(openai-chat): send LM Studio one leading system message (#7882) |
| e3fa8e8489 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(go): audit Claude production reachability |
| e4153e11b7 | 2026-07-30 | CODE | REJECT:test-only | - | opencodex_23 | test(kiro): use an allowlisted home fixture in the macOS path case |
| e428058747 | 2026-07-30 | DOCS | REJECT:test-only | - | opencodex_23 | docs(cli): describe Windows service status |
| e42c374951 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(test-layout): keep layout.json under the file-size threshold (#7943) |
| e43bbc40ca | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(go/management): expose the Anthropic account-pool routes |
| e43fce7fdd | 2026-08-02 | CODE | REJECT:ui-only | - | opencodex_23 | fix(gui): identify partial quota windows |
| e448abd125 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(antigravity): make key hashing injective and prove bounded canonicalization |
| e449165481 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(codex): normalize quota auto-refresh reset markers (#3607) |
| e449974fc8 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(codex): show the five-hour quota on account cards (#2616) (#2620) |
| e456db532b | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(plan): wt2 campaign close-out (070) |
| e45f6f116e | 2026-07-30 | CODE | REJECT:ui-only | - | opencodex_23 | feat(gui): finish the loading contract on Storage, API keys and Models |
| e461562c12 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(anthropic): native Claude fast mode wire with standard-speed downgrade (#5604) |
| e46fde069c | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | chore: stop tracking devlog/ (internal planning docs) |
| e476acd43f | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(oauth): keep post-commit intent cleanup from masking a durable credential |
| e4879a54a1 | 2026-07-29 | DUP | DUP | 75bd272d69 | patch-id | feat(ci): enforce PR ancestry and description quality gates (#648) |
| e48affd456 | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(issue-triage): harden quality and duplicate closure (#1764) |
| e4a85d134f | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(release): stop dev from carrying a version behind its own releases |
| e4aebd7ba1 | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(release): verify everything before publication and add a resumable publish path (#5405) |
| e4af84a97c | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(logs): keep the Codex WebSocket error wrapper's 5xx status and record the terminal frame kind (#6974) |
| e4b32ed3cf | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(zai): default to the Responses protocol and keep Chat as a per-model opt-in |
| e4ceeb38da | 2026-09-22 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): land the app runtime ownership record and close the unit (#5467) |
| e4d4c077de | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(start): stop refusing startup forever when a recorded PID is reused by another user (#9230) (#9326) |
| e4e74ac2cc | 2026-08-08 | CODE | REJECT:ui-only | - | opencodex_23 | chore(gui): update dashboard dependencies |
| e4ea3c6433 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(anthropic): opt-in one-shot image-413 recovery (carry of #7308) (#8927) |
| e4f0b337ac | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(plan): disposition all 41 open issues against dev head |
| e50137142d | 2026-10-22 | CODE | REJECT:test-only | - | opencodex_23 | test: make ten Windows-sensitive flaky tests deterministic (#7501) |
| e535c655ac | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(ci): bundle L6 — re-attestation timestamps, event-driven sideband wait, one-process test leaks (#5740) |
| e53c8077e4 | 2026-10-05 | CODE | REJECT:test-only | - | opencodex_23 | test: make catalog audit and provider proxy fixture robust on Windows; state unhealthy in-place shim status (# |
| e545512321 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(server): harden drain-and-restart spawn failure path (#580 follow-up) (#594) |
| e56dfbdc1b | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(provider): address headers PATCH review threads |
| e5705866b6 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix: packaged macOS startup probes and desktop ownership safety (#6286) |
| e57243aff9 | 2026-10-04 | CODE | REJECT:repo-specific | - | opencodex_23 | fix(codex): harden fresh Windows audit files before diagnostics |
| e57b554121 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(windows): record quota repair and fault-injection evidence |
| e582aee214 | 2026-09-02 | CODE | REJECT:ui-only | - | opencodex_23 | fix(gui): stop the mobile topbar and integration cards overflowing (#3174) |
| e5c9e3fc26 | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | Fix supplementary Han token estimates (#8207) |
| e5cb307119 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(service): let a service child defer to a newer recorded install (#6167) |
| e5d5886690 | 2026-08-31 | CODE | COVERED | async-child-holds-dir-after-stop | opencodex_23 | fix(windows): drain response spill publications before shutdown (#3044) |
| e5e757afd5 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(link): zero-preinstall SSH ocx-child planting, --purge detach, and #remote UX (#8255) |
| e5f3e1acac | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_23 | [agent] docs: phase 110 closure implementation plans (F1-F5) |
| e60c1ff846 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(aside): keep recovery diagnostics in the backend stack layer |
| e60d5506c0 | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(catalog): treat the native GPT-5.6 window as a budget, not a label |
| e6350b0e86 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(plan): harden WP4 repair plan after second audit round |
| e635288546 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | Provider state continuity: keep compatibility settings across saves; fail clearly on a dead shadow-call target |
| e6354c2090 | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(quota): probe Command Code 5h/weekly credits (#1761) |
| e63de8d46f | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(codex): honor split SQLite state homes (#1425) |
| e64a00e9fb | 2026-07-31 | CODE | REJECT:ui-only | - | opencodex_23 | fix(gui): close the WP3 audit blockers and stop the startup chip waiting 30s |
| e64d6994eb | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | Add server-owned integration mutation previews (#5185) |
| e66f864f67 | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(providers): recover static model discovery |
| e67c0dfdeb | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(providers): Copilot Responses-only GPT-5 defaults + modelAdapters escape hatch |
| e69347a202 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(kiro): GPT-5.6 context windows follow Kiro's 1M listing (#6008) |
| e6950e03b4 | 2026-10-09 | CODE | COVERED | unlink-while-open-ebusy | opencodex_23 | fix(responses): reclaim spill headroom before refusing a continuation (#6829) |
| e69b48f71e | 2026-09-29 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): plan the 2.71.0 integration and release |
| e6a7f4c040 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(go/oauth): stop retrying a grant the provider already revoked |
| e6d7e561f5 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(test): isolate diagnostic servers from live Codex restart (#7018) |
| e6df67e415 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(providers): add cheapaimodel API-key preset (#7899) |
| e6e3b5b1d8 | 2026-09-12 | DUP | DUP | 53021fb04b | patch-id | docs: plan thinking presentation and transport carries |
| e6ed7a4c7f | 2026-09-05 | CODE | COVERED | ntfs-atime-disabled-by-default | opencodex_23 | test(routing): observe the quorum-cache store read with a spy, not atime (Windows stack 4/4) (#3555) |
| e6ee1e3a97 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(go): harden provider config schema validation |
| e7317b6ed8 | 2026-11-19 | CODE | REJECT:repo-specific | - | opencodex_23 | fix(windows): silence helper progress and count the pnpm owner probe in the update lint (#8917) |
| e733fbb5fd | 2026-07-26 | CODE | REJECT:repo-specific | - | opencodex_23 | fix(gui,claude): show 1M contexts and real native windows on Desktop and Grok |
| e73546464e | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(google): CLIProxyAPI parity for Gemini inbound, Interactions API and Google outbound fidelity (#8771) |
| e73e8e0360 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | docs(config): clarify active and remembered context contracts |
| e74856605f | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(responses): keep the passthrough relay source-oracle invariants intact around the bridge |
| e7517bbbaf | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_23 | docs: record final dev freshness requirement |
| e752fab455 | 2026-06-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix: redact codex auth privacy surfaces |
| e753651673 | 2026-11-11 | CODE | REJECT:repo-specific | - | opencodex_23 | fix(update): release an interrupted Windows update marker once its supervisor is gone (#8534) |
| e772bdb228 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(kiro): learn each account's model list and prefer accounts that serve the model (#5996) |
| e78fff1dc9 | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_23 | test: give slow-work budgets one home and one rule |
| e792c9dce4 | 2026-11-15 | CODE | REJECT:test-only | - | opencodex_23 | test: time continuation streams from fixture readiness; wait for the SSH capture file on Windows (#8767) |
| e7b63cb6a6 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(go/cli): add `provider edit`, which the management route already served |
| e7bb07132d | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(go): replan native runtime cutover |
| e7bc903ed4 | 2026-08-08 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): 260808 bug campaign - dispositions, execution, and faults |
| e7c6337e38 | 2026-08-11 | CODE | REJECT:test-only | - | opencodex_23 | test(lab): reproduce infrastructure symlink path alias |
| e7ca2f0f7d | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(oauth): keep spent siblings out of account rotation (#9304) (#9313) |
| e7d144fc74 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(adapters): restore desktop config and reasoning summaries |
| e7f023df31 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): GUI update leaves a launchd service that cannot serve (260802) |
| e7f24b9527 | 2026-07-23 | CODE | REJECT:refactor | - | opencodex_23 | refactor(server): split responses.ts (2146) into 5 modules + 8-line facade |
| e7f4ec73d5 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(ci): keep macOS --isolate; skip darwin Worker hammer cases |
| e7f5bef5ee | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(cli): redact the space-separated --code, and refuse a repeated one |
| e80b8aab64 | 2026-09-05 | CODE | REJECT:refactor | - | opencodex_23 | refactor(lib): isolate redaction lexical folding (split S01 L1/3) |
| e80e571f63 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(i18n): carry Vietnamese localization from #4265 (#4984) |
| e80f02312e | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(go/cli): add the five models verbs that only existed in the oracle |
| e80f29f2c0 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(codex): harden native profile recovery invariants |
| e81e57446f | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(go/routing): the configured providers are the routable ones |
| e821f95f0b | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(registry): retain verified CommandCode image capabilities (#2659) |
| e82b1aecc4 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(responses): stop treating a Responses wire as compaction-trigger support (#422) |
| e830d8adee | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(standalone): address review feedback on worker embedding |
| e832345017 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(cli): ocx status on a connected client reports the hub, and labels what is local |
| e838c30f2c | 2026-11-07 | CODE | REJECT:test-only | - | opencodex_23 | test: bound Windows overflow slices and preserve child cleanup (#8229) |
| e84e3aa219 | 2026-07-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(update): hard-pin listen port after update, preserve port=0 ephemeral (#193) |
| e85a975567 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(link): add, remove and reorder a Remote Link's routes with ocx link routes (#8603) |
| e8674d6303 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(substrate): a source that was absent is still evidence |
| e86a6fb4c4 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(responses): defer the serving-identity commit + passthrough findings (#2264 rebased) (#2273) |
| e87300809c | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_23 | docs(devlog): record verified protocol delivery and remainders |
| e875dd797a | 2026-06-27 | CODE | REJECT:repo-specific | - | opencodex_23 | fix(windows): harden scheduler task args |
| e89de8f532 | 2026-09-27 | CODE | REJECT:repo-specific | - | opencodex_23 | fix(plugins): do not trust ACL display names as root (#6019) |
| e8a21dc2e4 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(catalog): retain configured combo targets omitted by live discovery |
| e8c504ba0d | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(test): pass --parallel so the full suite finishes instead of reading as hung (#2427) |
| e8d2915079 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(search): bound upstream response bodies |
| e8ec8d1918 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(google): discover Antigravity live models (#1178) |
| e9007429c5 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | feat(codex): bind quota observations to credential publication identity |
| e90379b2dc | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(ci): harden web-search byte-liveness timing and address #470 review notes |
| e9109192df | 2026-08-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(oauth): redact public authentication errors |
| e9213462a2 | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_23 | fix(codex): stop the background main refresh from retracting a reauth quarantine |
| e928ed75b7 | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(logs): record the configured shadow prefix, not the caller's model string |
| e933af6ab4 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | docs(cli): document the hub topology, invites, and token auto-provisioning |
| e9574325d4 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(go/providers): add zhipu-bigmodel, and stop trusting a bundle Go never reads |
| e958961b21 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(codex): report the hub gate only when the toggle is on, and refuse every wildcard spelling |
| e95b8cf680 | 2026-08-20 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(codex): let an unknown ownership fence re-ask instead of holding for the process |
| e963aa6bde | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_24 | docs: plan platform validation follow-up |
| e963af305d | 2026-11-10 | CODE | REJECT:test-only | - | opencodex_24 | test(usage): name the input that moved when the warm aggregate rebuilds (#8459) |
| e9643875f0 | 2026-09-23 | CODE | REJECT:repo-specific | - | opencodex_24 | L7: carry luvs01 desktop takeover, reasoning, provider and management fixes (#5619) |
| e964e04fa1 | 2026-09-27 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): fold the B3 audit into the plan |
| e966c9b31a | 2026-09-12 | DUP | DUP | 53021fb04b | patch-id | docs: plan thinking presentation and transport carries |
| e968d6701d | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(go/usage): resolve prices through the full oracle chain |
| e96b5c52e0 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(responses): make whole-string citation stripping agree with the streaming filter |
| e972776ece | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(anthropic): support Ultra quota windows and show subscription names (#8055) |
| e97ed7afd0 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(devin): fold counter-read findings into the propagation layer (#4557) |
| e97f8167e7 | 2026-11-21 | CODE | COVERED | localized-cli-output-parsing | opencodex_24 | fix(windows): recognize Japanese Task Scheduler states (#8959) |
| e98ab6d292 | 2026-11-07 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(desktop): retain diagnostics at early ACL admission |
| e9a5936af2 | 2026-09-25 | DOCS | REJECT:docs-only | - | opencodex_24 | assets: update indicator screenshots |
| e9b6df2914 | 2026-07-17 | DOCS | REJECT:docs-only | - | opencodex_24 | docs: three-tier OpenAI provider table in README, final integration verification (wp-050) |
| e9c0bb3d1e | 2026-08-04 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(update): repair the background service instead of re-registering it (#970) |
| e9d5908e3a | 2026-10-05 | DOCS | REJECT:docs-only | - | opencodex_24 | docs: sync Connect, Claude settings and DSH profile-patch guides with the dashboard (#6613) |
| e9df82cb5f | 2026-10-24 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(codex): preserve sync edits with canonical sandbox checks (#7659) |
| e9fdc0043a | 2026-11-11 | CODE | REJECT:repo-specific | - | opencodex_24 | feat(messaging): add bounded waits for stored Codex replies (#8090) |
| ea00643811 | 2026-08-17 | CODE | REJECT:test-only | - | opencodex_24 | test(gui): pin the compact-window default mirror to the runtime constant |
| ea29e25b05 | 2026-09-02 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(service): report the wait that was actually spent, not the budget (#3186) |
| ea36cb5b3a | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_24 | test(desktop): record how the cert-trust warm-up child ended (#8631) |
| ea3d03aecc | 2026-09-07 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(integrations): repair Raycast #3733 ownership and plan guidance |
| ea5c5a8e3f | 2026-08-05 | DOCS | REJECT:test-only | - | opencodex_24 | docs(codex): F4 closes at NEAR-PASS; widen the Windows gate and stop overstating one mutation |
| ea6ff8fe62 | 2026-08-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(responses): carry text.format into parsed request options |
| ea7970a4c0 | 2026-08-04 | CODE | REJECT:repo-specific | - | opencodex_24 | feat(codex): gather may look at the runtime, not run it |
| ea7a6d15a3 | 2026-09-27 | DOCS | REJECT:docs-only | - | opencodex_24 | pr-assets: 260927-windows-tray-parity/tray-web.png |
| ea84db0c72 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(go/server): normalize a Host the way the WHATWG URL parser does |
| ea8bcc096a | 2026-09-28 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): record release train 4 issue triage lane (#6126) |
| ea9a884bf5 | 2026-08-11 | CODE | REJECT:test-only | - | opencodex_24 | test(codex): allow shim probe observation window |
| eaa9513ed3 | 2026-08-01 | CODE | COVERED | tcp-tcb-survives-listener | opencodex_24 | fix(update): wait out non-elevated ghost LISTEN instead of SetTcpEntry |
| eabe7ce602 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_24 | docs: plan axis1 bounded bug fixes [skip ci] |
| eacba28a92 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(claude-intercept): route headless Linux SSH desktop sessions and rescue routed aliases |
| eae4800b2f | 2026-06-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(pool): use 30d quota for go and free plans |
| eae9fb4f16 | 2026-08-25 | CODE | REJECT:ui-only | - | opencodex_24 | fix(gui): show the device code and authorization link on every login surface |
| eafa6bcf08 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(oauth): add per-account Anthropic usage thresholds (#6207) |
| eb0301fd48 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_24 | docs: record user-authorized admin landing after verified CI |
| eb0923e719 | 2026-08-06 | CODE | REJECT:test-only | - | opencodex_24 | fix(test): give the contended restore its real production wait budget |
| eb0ab29667 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(proxy): preserve OpenAI cyber_policy errors end-to-end |
| eb1d4850f3 | 2026-08-10 | CODE | REJECT:release-ci | - | opencodex_24 | fix(ci): preserve dev isolation with storage API fix |
| eb4188a9f2 | 2026-09-08 | CODE | REJECT:test-only | - | opencodex_24 | test(codex): reuse stored JWT in admission substitution (#3962) |
| eb44a77b4a | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(responses): never read non-regular snapshot targets |
| eb4bf96700 | 2026-10-19 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(codex): pin Windows shim refresh identities on Linux and record the bypass-token cold-spawn disposition (# |
| eb503751d9 | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): fold four audit rounds into the triage unit |
| eb5064271d | 2026-08-04 | CODE | REJECT:test-only | - | opencodex_24 | test(codex): teach the exact-shape quota assertions about window provenance |
| eb52973c5d | 2026-08-29 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(codex): match the shim's launcher backups in --restart-codex (#2888) |
| eb5f7b3561 | 2026-08-02 | CODE | REJECT:ui-only | - | opencodex_24 | fix(gui): harden pool capacity presentation |
| eb6f1e52c1 | 2026-10-31 | CODE | REJECT:repo-specific | - | opencodex_24 | feat(messaging): add opt-in MCP tools for stored Codex queues (#7999) |
| eb727e1bab | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_24 | test(link): release-gate harness for the link WebSocket: a no-Origin assertion, the gate scenarios through the |
| eb7a250e0c | 2026-08-16 | CODE | REJECT:release-ci | - | opencodex_24 | chore(gui): bump oxlint to 1.78.0 |
| eb7f0f0970 | 2026-09-28 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): record the 2.69.0 release (#6145) |
| eb9890e515 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(proxy): maintainer review round (watchdog-fed backoffs, one cached request per target, deadline/stall regr |
| eb99cf0fa2 | 2026-07-24 | CODE | REJECT:release-ci | - | opencodex_24 | ci(go): stabilize dev2-go branch checks |
| eba52e37b6 | 2026-08-05 | DOCS | REJECT:test-only | - | opencodex_24 | docs(devlog): close the Windows-gate removal and 2.10.1 release unit |
| eba7974ef1 | 2026-08-13 | CODE | REJECT:test-only | - | opencodex_24 | test(responses): compare incremental frames, not just the final snapshot |
| ebcb6640b2 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | Normalize upstream error details in request logs and Retry-After advice (#8104) |
| ebd4cdf027 | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(plan): record why Windows CI was red three different ways |
| ebd58d2b73 | 2026-08-07 | MERGE | REJECT:repo-specific | - | opencodex_24 | Merge pull request #1135 from lidge-jun/codex/260806-stack03-acl-timeout |
| ebd80edda4 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(go/cli): keep the server's key order through access key create --json |
| ebdf864971 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(ci): store English translation cooldown off the issue timeline. |
| ebe74ce70c | 2026-08-01 | CODE | REJECT:release-ci | - | opencodex_24 | fix(ci): skip darwin Worker hammer cases under isolate |
| ebeae29578 | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(vision): send images as image blocks, not inlined text (token-limit explosion) |
| ebeb1dc8ad | 2026-11-07 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(link): preserve orphan token files for confirmed recovery (#8253) |
| ebf947ec57 | 2026-07-27 | MERGE | COVERED | join-semicolon-splits-startprocess | opencodex_24 | Merge pull request #408 from Wibias/codex/fix-windows-service-install-elevation |
| ec003c8d32 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(link): complete restart recovery and retry scheduled disconnect handoff (#9135) |
| ec29d803f6 | 2026-09-13 | MERGE | REJECT:no-windows-mechanism | - | opencodex_24 | merge: carry the refreshed #4357 usage-totals base into the client usage tip |
| ec316e8059 | 2026-07-26 | CODE | REJECT:repo-specific | - | opencodex_24 | feat(go): harden cross-platform service diagnostics |
| ec32a8d526 | 2026-08-22 | CODE | REJECT:test-only | - | opencodex_24 | test(responses): pin canonical forward custom-tool passthrough against explicit denial |
| ec3b4a1788 | 2026-07-26 | CODE | REJECT:test-only | - | opencodex_24 | test(proxy): align #452 Retry-After: 0 expectation with client preserve |
| ec516d93c3 | 2026-08-31 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(service): recover the Windows proxy task after a session disconnect (#2991) |
| ec76393372 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(quota): report A6API credit usage |
| eca432d6a8 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(acceptance): disposable-host service acceptance and the uninstall bug it found (#1048) (#2618) |
| eca65bd350 | 2026-09-17 | CODE | REJECT:test-only | - | opencodex_24 | test(budget): size the competing-OFF bounds on the preparation window they now measure (#4843) |
| ecd3adae75 | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(transport): match freeform streaming to its completion grammar and decode SOCKS5 content-codings (#5070) |
| eceaf0b6e0 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(admission): resolve the per-model window the way the catalog does |
| ecf4ffb04b | 2026-06-26 | CODE | REJECT:repo-specific | - | opencodex_24 | feat: add crash-safe config transaction journal |
| ed07f0f49d | 2026-10-13 | CODE | REJECT:test-only | - | opencodex_24 | test(web-search): run the pacing deadline cases on a virtual clock (#6988) (#6993) |
| ed08c079c2 | 2026-08-04 | CODE | REJECT:test-only | - | opencodex_24 | test(codex): five more mutations the strengthened tests still let through |
| ed0d5af35f | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): record the WP3 outcome, including two self-inflicted defects |
| ed4b31e14c | 2026-08-02 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(service): confirm the service actually serves before reporting success |
| ed66b6bdba | 2026-09-08 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): record the provider runtime stack landing |
| ed719b568c | 2026-08-23 | DOCS | REJECT:docs-only | - | opencodex_24 | devlog: wp1-wp5 disposition records for PRs #2439 #2437 #2435 #2433 #2387 (#2446) |
| ed7ca4cf05 | 2026-09-05 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(service): use normal Windows scheduler priority |
| ed8e079418 | 2026-08-10 | CODE | REJECT:repo-specific | - | opencodex_24 | feat(lab): CL-07 task effectiveness evidence producer |
| ed929181ff | 2026-08-01 | CODE | COVERED-NOT-CITED | atomic-rename-loses-to-scanner (REF dropped on verification: Directory fsync support differs on Windows; it do | coordinator | fix(responses): record dir-fsync after best-effort attempt on Windows |
| ed9921eae5 | 2026-06-20 | DOCS | REJECT:docs-only | - | opencodex_24 | docs: plan phase 100 Codex native parity |
| ed9f0b9fef | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(providers): declare Anthropic image input capabilities |
| eda63563d2 | 2026-09-11 | CODE | REJECT:docs-only | - | opencodex_24 | docs(remote-hub): the one-port recipe, invite flow, and launchd semantics (en+ko) |
| edca291a3a | 2026-07-27 | CODE | REJECT:test-only | - | opencodex_24 | test(release): lock retained archive recovery contract |
| edd46b5554 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(security): require paired dashboard session for CLI updates (#8008) |
| ede2304e58 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(usage): classify Antigravity desktop and agy CLI requests as their own apps |
| edecfbf900 | 2026-09-26 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(update): restart mise-managed services onto upgraded versions (#5878) |
| edf1e3dd36 | 2026-07-26 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): fold the auth-auto audit blockers back into the roadmap |
| edf3b2c61b | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): triage the overnight merges, open PRs, and issue backlog |
| ee0098a032 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(link): remedies check the machine before any disconnect, and a bound detach finishes its own interrupted a |
| ee043e75c5 | 2026-08-13 | DOCS | REJECT:test-only | - | opencodex_24 | docs: clarify Windows CI matrix trigger in Turkish PR quality docs |
| ee14555f4a | 2026-08-03 | CODE | REJECT:repo-specific | - | opencodex_24 | fix: harden local credential and runtime boundaries |
| ee182744af | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(substrate): collect the contract — four docs become consumers |
| ee24bab400 | 2026-09-02 | CODE | REJECT:release-ci | - | opencodex_24 | ci(service-lifecycle): trigger on release.yml; devlog for the bot-PR toggle (#3269) |
| ee3845fb10 | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(claude): preserve Devin answers with late reasoning signatures (#6344) |
| ee3ad33f9b | 2026-10-19 | CODE | REJECT:test-only | - | opencodex_24 | test(temp): let the final-EPERM quarantine see through Windows 8.3 TEMP aliases (#7359) |
| ee3eaa2c0d | 2026-07-30 | CODE | COVERED | ps51-no-and-and | opencodex_24 | perf(gui): progressive dashboard paint and Startup safety CLS |
| ee538d575f | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(xai): add grok-composer-2.5-fast + drop reasoning param for it & grok-build-0.1 |
| ee56d838fe | 2026-11-16 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(client): refuse a bare OCX_SERVICE=1 client runtime with the re-register advice (#8796) |
| ee61b4822a | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): record the #4215 delivery and what three audits changed |
| ee6a20a0e8 | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(service): make ocx service restart restart a healthy launchd job |
| ee6cbe23a7 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(codex): route hard-locked main-account traffic to a configured fallback model (carry #7123) (#7146) |
| ee6f6509d5 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(go/cli): close the sibling malformed-state and number-format gaps |
| ee7be1a5c4 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_24 | docs: close port-probe audit and record serial CI coordination |
| ee7c252fcb | 2026-07-31 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(plan): finish the flake taxonomy — four classes, two opposite fixes |
| ee8a8fc9bd | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(advisor): add opt-in question-only consultations (#7526) |
| ee9f4df7b1 | 2026-09-15 | CODE | REJECT:refactor | - | opencodex_24 | refactor(providers): split the provider registry declaration table |
| eea1454782 | 2026-10-30 | CODE | NEW | ancestor-watch-child-churn #65 | coordinator | fix(credentials): stop Windows ancestor-watch feedback loops (#7976) |
| eecd53bfc4 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | docs(integrations): correct which clients can only reach a loopback bind |
| eed2b7c7e9 | 2026-09-06 | CODE | REJECT:test-only | - | opencodex_24 | test(responses): make Windows shutdown spill fixtures deterministic |
| eee8fd82f6 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(devin): apply explicit SWE-2 effort before model suffix (#4445) |
| eeedbb6a5c | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(config): start when proxy settings hold values the schema never constrained (#2967) |
| eeef701221 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(export): client config export for Pi and OpenCode (#852) |
| ef086abb70 | 2026-09-03 | CODE | REJECT:docs-only | - | opencodex_24 | docs(meta): correct the Muse quota story across the note, docs, CLI and skill (#3360) |
| ef2cf1c1e4 | 2026-06-20 | CODE | REJECT:docs-only | - | opencodex_24 | docs: refresh opencodex documentation |
| ef2e5a4396 | 2026-08-04 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): fold five audit blockers into the stack 7 plan |
| ef4e99405b | 2026-09-28 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(standalone): recognize encoded Bun virtual module URLs (#6098) |
| ef5143db9b | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(go/codex): make the account-pool strategy actually reachable |
| ef605e439f | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(link): read-only Remote Link diagnostics viewer (CLI, route, dashboard) (#8555) |
| ef63ed0c30 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(clients): surface Codex Desktop env_key shim-bypass caveat for Hub-connected clients (#9180) |
| ef6d2748b8 | 2026-07-22 | DOCS | REJECT:docs-only | - | opencodex_24 | devlog: remove archived antigravity effort routing originals (moved to _fin) |
| ef711801e9 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(plan): allocate 12 must-fix bugs across 5 bugfix worktrees |
| ef747670d1 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(go): WP21 Claude Desktop 3p + agent injection + gateway cache + debug ring |
| ef7b3c9cf4 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(quota): per-account Gem/Cla quota for Google Antigravity (#1082) (#3213) |
| ef84c3ef08 | 2026-07-31 | MERGE | REJECT:repo-specific | - | opencodex_24 | merge(dev): sync before windows flake re-run |
| ef867c95b5 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(web-search): live xai executor with opt-in x_search (#2188 L7) (#2242) |
| efabcaa362 | 2026-08-01 | DOCS | REJECT:docs-only | - | opencodex_24 | docs: design native main profile switching |
| efb55e71e5 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | Resolve static model policy once for catalog and routing (#5171) |
| efd20b1545 | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_24 | docs: plan bounded Unix probe cleanup verification |
| efd711e76e | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(google-vertex): nest tool-result images for Gemini 3+ and catalog gemini-4-neon (#8970) |
| efdd699e71 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(go): lock audited native cutover candidate |
| eff399c9fb | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(agy-acp): expand seeded models and allow Claude models (#9192) |
| eff7204467 | 2026-09-11 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(cli): lifecycle reference no longer calls restart an alias of repair |
| f008a553dc | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(anthropic): inherit context window for numeric variants (#3521) |
| f01c2ce47d | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(providers): add live quota probes for clinepass, z.ai, and minimax |
| f04c33c7dd | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(go/images): refuse the whole 0.0.0.0/8 block, and pin the userinfo decision |
| f05d0f5f46 | 2026-09-05 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(service): sync Windows priority migration across locales |
| f0867e8d4a | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(codex): account pause controls and bulk exhaustion (#667) |
| f089fdf5ec | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(claude): bind intercept test ports without probe-and-release races (#7174) |
| f091942278 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix: carry remaining #6723 change (picker CA persistence + log admission test) (#6847) |
| f0a48cd4a1 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(go/cli): port the account auth surface |
| f0afdfce75 | 2026-07-25 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(service): read omitted Task Scheduler defaults as defaults (#432) |
| f0bbaaf6ae | 2026-09-03 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): Gemini 3.8 Flash rollout closeout (#3292) |
| f0bf610bee | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(providers): seed Kimi K3.1 Pro on the Moonshot API preset (#7695) |
| f0c880f49a | 2026-09-12 | CODE | REJECT:test-only | - | opencodex_24 | fix(tests): deny the Codex profile for real instead of mocking fs |
| f0eb40ea28 | 2026-09-13 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): record the contributor carry train outcome |
| f0f34d09a0 | 2026-11-09 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(link): run the install serving the Child before Desktop or PATH copies (#8424) |
| f10c506078 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(cli): close four more ways the authorization code reached stderr |
| f138dac159 | 2026-08-19 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(devlog): fold audit round 2 into the phase 1 plan |
| f148ea9967 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix: carry Spark quota scope onto dev2-go (#599) |
| f14a2c1045 | 2026-11-09 | CODE | REJECT:repo-specific | - | opencodex_24 | feat(link): add lightweight Rust ocx-child ephemeral Child relay and offline journal (#8237) |
| f15b5e5793 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | [agent] feat: simplify Add Provider modal for presets + rename ZAI/MiniMax labels |
| f160524e21 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(gui): five prompt presets, authored rather than copied |
| f169bcfe48 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(copilot): negotiate Auto for positively restricted accounts (carry #6472) (#6885) |
| f170198f68 | 2026-11-28 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(connections): bound Claude settings reads during status and preview (#9130) |
| f17510e795 | 2026-07-15 | MERGE | REJECT:no-windows-mechanism | - | opencodex_24 | merge: PR #129 MiMo Free keyless provider (Wibias) |
| f18541b8f5 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(combos): carry credential-scoped inference quota evidence |
| f189b3327e | 2026-10-10 | CODE | REJECT:test-only | - | opencodex_24 | test(usage): keep the credential-shape case off a same-size rewrite (#6924) |
| f18bdaaaa0 | 2026-08-13 | CODE | REJECT:docs-only | - | opencodex_24 | docs: add Turkish (tr) localization to documentation site |
| f193e87b3c | 2026-07-23 | DOCS | REJECT:docs-only | - | opencodex_24 | devlog: 260723 open PR review — 4 merge-ready, 1 security-review, 1 hold, 1 close, 1 draft |
| f195e90bcb | 2026-07-27 | CODE | REJECT:product-feature | - | opencodex_24 | feat(cli): add ocx opencode launcher (#568) |
| f19b229e83 | 2026-09-21 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(cli): warn only for proven stale app servers (#5394) |
| f19d622ccf | 2026-07-10 | CODE | REJECT:release-ci | - | opencodex_24 | ci: harden cross-platform CI and service-lifecycle workflows |
| f1a132eec2 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(service): wait out a manual launchd bootout before reporting failure (#8385) |
| f1a708adfa | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(videos): carry Grok video bridge onto dev2-go (#582) |
| f1aaca0bae | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(go): harden release recovery plan |
| f1ab21069e | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(server): add a management route that restarts stale Codex app-servers |
| f1b218004e | 2026-09-22 | DUP | DUP | 41ec40f7e3 | patch-id | fix(release): carry Windows checksum record support to main (#5552) |
| f1c895e978 | 2026-11-09 | CODE | REJECT:test-only | - | opencodex_24 | test: use independent expected paths in the Windows release PATH contract (#8336) (#8366) |
| f1d1893a00 | 2026-07-31 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(security): propagate directory ACL unverified into management auth |
| f1d1a32109 | 2026-11-07 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(cli): keep Desktop CLI selected when its executable is missing (#8240) |
| f1d2b19ba3 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(claude): persist dashboard authMode and reconcile system env on subscription switch-back |
| f1d60977db | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(cursor): forbid native-tool probing outright + checkpoint refusal diagnostics |
| f1dfda8e48 | 2026-09-17 | CODE | REJECT:release-ci | - | opencodex_24 | ci(windows): the batch leg is one test run, so it must not queue against itself (#4876) |
| f1f903bf0d | 2026-09-28 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(cli): keep a second-home proxy off a live proxy's client config |
| f1fa46435e | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_24 | fix(test): narrow management-auth icacls stubs for real win32 |
| f1fdb824af | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(google): eliminate Antigravity request-shape 400s |
| f209d4283b | 2026-10-28 | CODE | REJECT:repo-specific | - | opencodex_24 | feat(dashboard): revocable server-side remembered device sessions (#7593) |
| f20afd9f09 | 2026-10-22 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(link): refuse Windows Children with a Hub-mode pointer and explain existing ones (#7496) |
| f210595bf1 | 2026-10-23 | CODE | REJECT:release-ci | - | opencodex_24 | docs(release): end release notes with the SignPath code signing attribution (#7570) |
| f215f79b45 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(anthropic): attribute quota headers and honor measured reset deadlines [skip ci] |
| f23504249e | 2026-11-19 | CODE | REJECT:product-feature | - | opencodex_24 | feat(providers): add M365 Copilot with live account model discovery (#7757) |
| f23910ab2d | 2026-11-13 | CODE | REJECT:repo-specific | - | opencodex_24 | feat(link): sync route intent and materialize clients per device (re-land #8276) (#8416) |
| f23e446992 | 2026-07-31 | CODE | REJECT:refactor | - | opencodex_24 | refactor(release): reuse the shared win-exec launcher |
| f25dab8047 | 2026-08-27 | CODE | REJECT:test-only | - | opencodex_24 | test(providers): move two more assertions that pinned the incomplete state |
| f2641871d0 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | fix(oauth): quarantine Antigravity verify-account refusals (carry #6192) |
| f26f397f8f | 2026-08-14 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(lab): harden publisher stage before key bytes |
| f27ed583b8 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_24 | fix(test): skip isolate Worker hammers off Windows |
| f29091a531 | 2026-10-28 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(restart): retire drained parent ownership and preserve bind scope (#7874) |
| f2978eba67 | 2026-07-27 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(plan): address round-5 findings in split WP4 plans |
| f2b13c9c43 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_24 | feat(go): harden anthropic messages passthrough |
| f2b143baf8 | 2026-10-10 | CODE | REJECT:test-only | - | opencodex_24 | test(service): expect the env-indirect Bun path in Windows preflight wrappers (#6852) |
| f2d0a7af47 | 2026-12-02 | DOCS | REJECT:docs-only | - | opencodex_24 | docs(claude): note when project dotenv filtering does not apply |
| f2deaa092e | 2026-06-27 | CODE | REJECT:repo-specific | - | opencodex_24 | fix(windows): expose service diagnostics |
| f2e5e767ae | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(update): stage global-style so dependencies land inside the package (#2087) |
| f2eb047afb | 2026-08-03 | CODE | REJECT:test-only | - | opencodex_25 | test: close three coverage gaps the post-merge audit found mutation-surviving |
| f2ebc5a8d6 | 2026-09-21 | CODE | REJECT:ui-only | - | opencodex_25 | fix(desktop): let the tray's left click reach the usage popup (#5462) |
| f2fdbfd520 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(go/server): encode preserved strings anywhere they appear, and match the oracle's escape casing |
| f306e4f476 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(management): one pool-settings contract for all three kinds |
| f30fa2d77d | 2026-06-24 | DOCS | REJECT:docs-only | - | opencodex_25 | docs: refine codex multi-auth security plan |
| f3162b495b | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_25 | test(codex): a terminal snapshot cannot prove something never happened |
| f3163da7cf | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(gui): preserve Codex pool capacity freshness |
| f329892401 | 2026-11-16 | CODE | REJECT:repo-specific | - | opencodex_25 | fix(usage): ignore a ChangeTime-only move in the ledger revision key on Windows (#8799) |
| f32f9aabd7 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix: bug-PR merge train batch 7 (multi-account OAuth 429 budget with a per-request ceiling) (#5924) |
| f3393aa711 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(providers): native Ollama /api/chat transport with /api/show metadata for ollama-cloud (#2863) |
| f33a29f46a | 2026-08-02 | CODE | REJECT:repo-specific | - | opencodex_25 | fix(service): reload and restart systemd when the unit changed on disk |
| f341b786a1 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(responses): read V1 collaboration tools rendered inside code-mode exec (#6977) |
| f355104140 | 2026-08-11 | CODE | REJECT:test-only | - | opencodex_25 | test(lab): cover CodeRabbit automation regressions |
| f35fbe8ef6 | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(codex): stop selecting accounts that cannot serve the request (#4768, #4778) (#4797) |
| f3657d3f35 | 2026-11-09 | DUP | DUP | 9fb295bfd2 | patch-id | fix(codex): reclaim stale shim restore lock with several dead owners (#8349) (#8413) |
| f3707cc16a | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(cli): interactive [Y/n] GitHub-star prompt that stars via gh (agbrowse-style) |
| f375325a27 | 2026-08-03 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(integrations): re-plan the unit around desired state, not a rollback engine |
| f37ffe8696 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(server): declare every management route and reconcile it against source |
| f387719bd9 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(docs): claim "opencodex" as the Google site name |
| f3a360c5da | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(cli): stop discarding fields the API already returns |
| f3a47c6759 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(images,videos,codex): Grok Imagine 2.0/Video 1.5 bridges and quota/reset parity (#9013) |
| f3a612054c | 2026-08-17 | CODE | REJECT:repo-specific | - | opencodex_25 | fix(windows): mark the Unix-only and symlink-only preflight cases |
| f3bbc60c12 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_25 | test(ci): pin Cross-platform timeout ownership per job |
| f3bcc67a7d | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(responses): strip ChatGPT citation control markers before the client (#3195) |
| f3cb520400 | 2026-09-18 | CODE | REJECT:repo-specific | - | opencodex_25 | fix(service): bind service start to the installed environment (#5026) |
| f3cd8b43d2 | 2026-07-17 | CODE | REJECT:docs-only | - | opencodex_25 | docs: close out three-tier OpenAI hardening unit, archive to _fin (openai-hardening cycle C) |
| f3d08ea502 | 2026-11-13 | CODE | REJECT:test-only | - | opencodex_25 | test(link): run the activity-holds directory-sync seam on Windows too (#8628) |
| f3d22696e2 | 2026-07-22 | CODE | REJECT:test-only | - | opencodex_25 | antigravity: effort routing fixtures + oauth reconcile test for collapsed model list |
| f3d3dfc807 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(codex): close rollback review gaps |
| f3d4885753 | 2026-09-13 | CODE | REJECT:refactor | - | opencodex_25 | refactor(storage): split cleanup.ts into cohesive leaf modules [skip ci] |
| f3ef7c1c4a | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(link): keep the Home's own native switches over captured defaults |
| f3fbf82a84 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(oauth): bound refresh consumers and retain stale owners (carry #7117) (#7136) |
| f40c97b10f | 2026-11-09 | DUP | DUP | 57cb4bb357 | patch-id | fix(codex): probe the app-bundled CLI when no Codex CLI resolves (#8395) (#8404) |
| f41f4be104 | 2026-09-08 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(devlog): plan the six-item manual bug stack |
| f43110286e | 2026-08-11 | CODE | REJECT:test-only | - | opencodex_25 | test(catalog): give the convergence suite the timeout its runtime needs |
| f4386e79a5 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(responses): while the link WebSocket feature is on, a stalled Remote Link reader no longer makes the Home  |
| f43f6fbe36 | 2026-08-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(semver): remove exponential backtracking from the prerelease pattern (#3075) |
| f443f49ed0 | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(antigravity): show the Gemini 4 Argon quota group separately (#7283) |
| f44abedc0f | 2026-08-01 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(plan): map the zero-leak state-store unit before touching the stores |
| f45d619251 | 2026-09-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(codex): restore main policy binding after owned recovery |
| f46a1796fe | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(claude): support 2-stage Auto Mode classifier routing and per-stage effort |
| f47eae5078 | 2026-06-29 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(models): design provider context cap toggle |
| f487431d86 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(codex): stop recursive launcher shims |
| f4a253b9d7 | 2026-07-31 | MERGE | REJECT:already-covered-elsewhere | - | opencodex_25 | Merge branch 'dev' into fix/764-winsw-env-and-liveness-probe |
| f4a377425e | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | perf(go): cache compact usage summaries |
| f4a4b468fe | 2026-09-07 | MERGE | REJECT:no-windows-mechanism | - | opencodex_25 | Merge pull request #3864: recover release registry smoke after an accepted publish [skip ci] |
| f4ac1e4cd9 | 2026-09-26 | CODE | COVERED | async-child-holds-dir-after-stop | coordinator | test(search): settle the Windows home harden before removing the search test home |
| f4b3d445ef | 2026-06-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat: detect and repair stale Codex autostart shim |
| f4b52eebc0 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(cursor): quarantine textual TOOL_CALL markers off the text channel (#4815) |
| f4bb6daa6b | 2026-09-06 | CODE | REJECT:test-only | - | opencodex_25 | test(server): budget direct-management probe startup and requests |
| f4bd853449 | 2026-06-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(oauth): add kiro import-first OAuth (SQLite + desktop refresh) |
| f4f04cba2e | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(client): carry the authenticated Hub management relay from #8079 (#8925) |
| f4f69aa8d4 | 2026-08-11 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(lab): freeze CL-08 automation contract |
| f50068541b | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(go/cli): port the agent, grok, and integration commands |
| f502afd449 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(devlog): release-train readiness record for dev after v2.46.0 [skip ci] |
| f51404f167 | 2026-08-04 | CODE | REJECT:test-only | - | opencodex_25 | test(codex): an allowlist of three aliases is not a property |
| f53830690d | 2026-06-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(status): surface codexPlugins diagnostic in ocx status |
| f53f0c63af | 2026-09-30 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(devlog): record the 2.72.0 TokenLab release (#6250) |
| f548303400 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(claude): bound picker catalog row expansion (carry #6449) |
| f5572a0031 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(chatgpt): recognize snake-case quota usage windows (carry #6463) |
| f557f91731 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(providers): classify NVIDIA NIM vision capability (#956) |
| f5586bcf09 | 2026-08-03 | CODE | COVERED-NOT-CITED | basename-split-slash-only (REF dropped on verification: Fixes slash-only dirname extraction, not basename extr | coordinator | fix(codex): name the salvage backup directory correctly on Windows |
| f5769fd401 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(state): make stale cleanup race-safe |
| f583224737 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(gui): translate Claude subagent force controls |
| f583ae9b6b | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(codex): restart the npm wrapper that supervises the app-server |
| f593498e4c | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_25 | docs: document cache affinity and the pre-dispatch key pick |
| f59a757dd2 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(logs): keep proxy-enforced web-search deadlines out of upstream failure evidence (#8744) |
| f5a0004d34 | 2026-11-19 | DUP | DUP | 00c303b4c8 | patch-id | test(windows): silence progress before the fixture runs in the checked-stop helper test (#8921) |
| f5a5e5bcf0 | 2026-10-29 | CODE | REJECT:test-only | - | opencodex_25 | test: partition Windows apply coverage and refresh shard weights (#7917) |
| f5a625cf3f | 2026-08-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(kiro): advertise the completion tool as terminal so finished turns stop calling tools (#3012) |
| f5b031224c | 2026-09-06 | DOCS | REJECT:docs-only | - | opencodex_25 | docs: plan source-backed Windows quota diagnostics guidance |
| f5b2a0d00e | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(devlog): close the Devin ACP removal unit (#4417) |
| f5bce1b43e | 2026-08-18 | MERGE | REJECT:no-windows-mechanism | - | opencodex_25 | Merge pull request #1821 from luvs01/agent/trust-scheduledtasks-module |
| f5be7531ed | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(go): port provider catalogs and key utilities |
| f5c0f50733 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(startup): launch the registered Desktop bundle and executable (#7137) |
| f5d78a2ab9 | 2026-07-22 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(devlog): 260722_issue_bug_sweep WP1 — issue inventory + roadmap MOC (000/001) |
| f5d9f83b9a | 2026-08-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(claude): compact at the same point Codex does, not at 350k |
| f5da1b29c4 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(codex): name the native-main gate reason when the fence returns 503 |
| f5e66fbadd | 2026-08-02 | CODE | REJECT:test-only | - | opencodex_25 | test(server): red regression for #864 — inline rewrite in the eager relay |
| f5f47b0579 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(provider): add keyless CC-Switch provider import with preview, apply and restore (#7935) |
| f5f73ff397 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(codex): offer Ultrafast for GPT-6 Astra and GPT-6.1 Sol in the speed picker (#7050) |
| f5f87e8822 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(devlog): fold the quota-selection plan blockers |
| f607233151 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(server): advertise api_types and capabilities on the raw /v1/models list (#3230) |
| f621cd1c98 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(go/management): drain and restart from the dashboard, without stranding Codex |
| f642a7b1f5 | 2026-08-14 | CODE | COVERED | redirected-ps-output-mojibake | opencodex_25 | fix(windows): preserve localized profile paths |
| f6506e7274 | 2026-11-09 | CODE | REJECT:release-ci | - | opencodex_25 | ci: pin release evidence policy to the current ci.yml (#8377) |
| f65de982a1 | 2026-06-27 | CODE | REJECT:repo-specific | - | opencodex_25 | fix(windows): disable responses request timeout |
| f67788e90c | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(responses): fail closed on replayed agent_message ciphertext (#4454) |
| f69918c7c7 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(codex): retire main short lock on explicit absent primary (#6287) |
| f6cddd7d69 | 2026-09-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(providers): add TokenLab API-key preset (#6221) |
| f6d841b6ba | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(terminal-guard): opt-in no-tool-call continuation guard for openai-chat providers |
| f6e6f1bbd4 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(catalog): carry Ultra Fast discovery, vision sidecar, model alias ids and auto-review override (#7115, #71 |
| f708d2b551 | 2026-07-29 | MERGE | REJECT:no-windows-mechanism | - | opencodex_25 | Merge pull request #675 from Wibias/sync/627-to-dev2-go |
| f716508b73 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(shadow-call): add per-source interception toggles (#7760) |
| f71d560024 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(cli): cover the bounded startup health probe read (#6587) |
| f722e5d476 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(codex): observe upstream quota before dispatch |
| f726daab62 | 2026-08-29 | CODE | REJECT:docs-only | - | opencodex_25 | docs(devlog): bug-PR zero-remaining campaign roadmap + executable review gate (#2837) |
| f72aa112a2 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(go/responses): keep the message phase and end_turn Codex uses to continue a turn |
| f73bf04b60 | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(go): add tray management CLI |
| f764765c64 | 2026-09-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix: release 2.68.0 blockers and bring the menu bar patches to the Windows/Linux tray (#6052) |
| f76b320e79 | 2026-06-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(adapter): add kiro adapter (CodeWhisperer over AWS eventstream) |
| f779f3d90e | 2026-07-17 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(chase): audit jawcode model imports |
| f7952358c1 | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(go): WP17 vision sidecar — planner + executors + cache + replacement |
| f79c147309 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(codex): repair desktop restart membership and POSIX-only cases on Windows |
| f7a9aa6803 | 2026-08-06 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(devlog): record final CI state; the 1072 macos flake was #1061 firing live |
| f7acbdeac9 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(google-vertex): support live Publisher Models discovery, gemini-4-carbon, and gemini-4-hydrogen (#8583) |
| f7b06bd946 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix: carry luvs01 small fixes (Qoder offsets, malformed UTF-8 cyber stop, reauth unknown_flow, Raycast probe,  |
| f7b4fd6c79 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(link): Windows Remote Link Children and Child credential/connection attestation (#7832) |
| f7c0a8cf95 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(lab): enforce restricted state directories |
| f7c213150f | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(link): keep a multi-route link blocked while an unreadable pidfile or a reload may hide an earlier tunnel  |
| f7d6c04952 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(compaction): keep hosted search history as bounded reference notes in portable summaries (carry #6746) (#6 |
| f7d9dbad03 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(providers): merge devin-cli into devin (import-first login, deprecated alias) (#4484) |
| f7e4af0805 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(cursor): refund spare envelope bytes to clipped invocation arguments (#4543) |
| f7f07fd07a | 2026-08-27 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(devlog): plan the dev -> preview -> main release train |
| f7f5b1bda8 | 2026-08-02 | CODE | REJECT:repo-specific | - | opencodex_25 | fix(windows): gate the migration memo release on both residual classes |
| f8065e04d1 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat: Gemini 4 Argon + per-account Antigravity lineup (CLI UA for Argon, 4.6/5.5 by account roster) (#7071) |
| f80ea8758b | 2026-09-18 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(cli): clarify platform-specific service repair behavior (#4920) |
| f80f39d20e | 2026-09-08 | CODE | REJECT:test-only | - | opencodex_25 | test(cli): bound subprocess exit and output capture |
| f813db1090 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(xai): preserve reasoning overrides |
| f815a419d2 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(go/management): regenerate the Claude agent definitions when the roster changes |
| f81807c751 | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(lab): harden CL-06 compatibility routing |
| f81a73556b | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(providers): bound reasoning-effort diagnostic analysis (#8983) |
| f81e98acac | 2026-07-31 | CODE | REJECT:test-only | - | opencodex_25 | test(bun-runtime): resolve the temp root so macOS paths compare equal |
| f825858da5 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(oauth): add the OpenAI deviceauth grant for headless ChatGPT login (#3369) |
| f83ae9d7ca | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(codex): config-surface parity for agents.enabled, agents.max_depth, subagent_developer_instructions |
| f840986927 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_25 | docs: plan operations fixes and remote verification slices |
| f86344976f | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(go): WP06 Kiro adapter + Smithy event-stream |
| f86ad0ad59 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(codex): window-aware main-account hard-lock thresholds and outside-usage warning (#6363) |
| f87698c0d4 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(xai): enable Priority Processing on the API-key transport |
| f88191d531 | 2026-09-16 | CODE | REJECT:repo-specific | - | opencodex_25 | fix(service): report an unreadable staged payload with its cause (#4692) |
| f88a4e6284 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(cli): distinguish inactive and unverified shim readiness |
| f89b815090 | 2026-09-07 | MERGE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(cli): preserve existing config during setup (#3802) [skip ci] |
| f89e42ab79 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(update): stop-first manual reinstall guidance; refresh shim, update-failed, and ZCode guide text (#6619) |
| f8b964fa47 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(catalog): isolate fresh guidance ranks from cached templates |
| f8c8f6dd15 | 2026-09-07 | DOCS | REJECT:docs-only | - | opencodex_25 | docs: qualify Desktop model switching in translated guides [skip ci] |
| f8c97a338e | 2026-08-21 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(devlog): record the three-issue round, including the blocked verdict on #2156 (#2181) |
| f8cfaea6a9 | 2026-07-26 | CODE | REJECT:repo-specific | - | opencodex_25 | fix(go): preserve service path case semantics |
| f8d1dc108a | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | chore: move devlog to a private submodule and require scratch-only security notes |
| f8dfc2f836 | 2026-11-08 | CODE | REJECT:test-only | - | opencodex_25 | Diagnose Windows native-main claim setup failures (#8341) |
| f8f54e6895 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(cursor): catalog Gemini 4 Hydrogen and Carbon (#8932) |
| f92312a088 | 2026-09-16 | MERGE | REJECT:no-windows-mechanism | - | opencodex_25 | merge dev into lane L3 after the Codex account and catalog lane landed |
| f924820652 | 2026-10-06 | CODE | REJECT:test-only | - | opencodex_25 | test(responses): keep the post-refresh replay inside the pacing window on Windows (#6652) |
| f92e107374 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(kiro): support browser-based multi-account login (#447) |
| f945f40542 | 2026-06-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(codex-routing): rotate off over-threshold active when all pool quotas are unknown |
| f986b4e05f | 2026-07-24 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | chore: untrack .codexclaw again (local FSM/goalplan state is gitignored; keeps privacy:scan green) |
| f99113113b | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(codex): low-quota protection policy for pool accounts (#6182) |
| f997eb835f | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(providers): carry Zed, Qoder, and OpenCode Gemini compatibility (#7210, #7066, #7099, #7155) (#7216) |
| f99e46190c | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(integrations): render YAML and TOML we can actually round-trip |
| f9a3f1b103 | 2026-08-05 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(codex): the Worker does not derive its operation from intent, and never did |
| f9b96b733c | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(kiro): surface a dead refresh token as needing re-auth (#6716) |
| f9c224b70a | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(routing): resolve model-keyed lookups the way the runtime resolves them |
| f9cb0fcd48 | 2026-08-17 | DOCS | REJECT:docs-only | - | opencodex_25 | devlog: record the seven audit rounds and what they corrected |
| f9d30b0361 | 2026-06-19 | CODE | REJECT:release-ci | - | opencodex_25 | ci(npm): publish to npm on version tag (provenance) + release runbook |
| f9dc9640c4 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(google-antigravity): persist thought-signature replay across restarts |
| f9e7d939d1 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(update): preserve service-home authority during recovery (#7154) |
| fa115411e7 | 2026-10-13 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(devlog): record the L4 lane plan, reviews and outcome for #6853 and #6973 |
| fa1af1b2ad | 2026-07-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(gui): Classic 뷰 경로 철거 (WP5) |
| fa255e0d81 | 2026-09-26 | CODE | REJECT:repo-specific | - | opencodex_25 | fix(codex): canonicalize junction-backed default Codex home (#5865) |
| fa2d8dbcf7 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(go): port Vertex ADC token resolution |
| fa3ceede33 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(devlog): triage audit repair — reclassify PRs 744/653 per independent review |
| fa46080b6c | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix: bug-PR merge train batch 8 (CodeBuddy parallel tool-use, ci-privacy-gate hang) (#5945) |
| fa4ddb9e54 | 2026-08-13 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(usage): stop per-append /api/usage reparses |
| fa4ed8e1ad | 2026-07-26 | CODE | REJECT:repo-specific | - | opencodex_25 | feat(go): harden Windows services and runtime diagnostics |
| fa5780d597 | 2026-08-01 | CODE | REJECT:test-only | - | opencodex_25 | test(ci): budget the 128-mutation OAuth tail case for windows-latest |
| fa610fdd8e | 2026-08-05 | CODE | COVERED-NOT-CITED | bigint-file-identity-on-windows (REF dropped on verification: Uses bigint for zero-valued file identity; no nu | coordinator | fix(acl): the harden memo remembered a pathname, so a replaced file inherited its ACLs |
| fa659ca387 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(providers): add live quota probes for five more API-key providers |
| fa81e5a2a7 | 2026-09-23 | CODE | REJECT:test-only | - | opencodex_25 | test(codex): stub the async icacls runner in the policy startup child (#5657) |
| faa31e207b | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(cli): decide pending-teardown ownership by identity, not bare PID liveness (#4960) |
| faa8b9d80a | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(responses): scope keyless loopback replay to its WebSocket (#8816) |
| faaa78dc05 | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(responses): reject malformed selectors at the authorization gate (#2501) |
| faaeebba87 | 2026-07-24 | CODE | REJECT:repo-specific | - | opencodex_25 | feat(go): WP23 Windows tray + system-env + startup helpers |
| fab4dd23d7 | 2026-08-05 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(deepseek): transport-neutral bounded-JSON policy with terminal SSE synthesis (#875) |
| fab7e427c7 | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(catalog,bridge): write every slug once and scope declared-tool membership by wire (#4736, #4735) (#4799) |
| fabc448f66 | 2026-08-20 | DOCS | REJECT:docs-only | - | opencodex_25 | fix(devlog): stop the audit record from breaking its own privacy gate |
| fabc69ee1a | 2026-11-08 | CODE | COVERED | bigint-file-identity-on-windows | opencodex_25 | fix: serialize Lab public-evidence mutation with an OS-held lock and compare Lab file identity with bigint sta |
| fac611ea5b | 2026-11-08 | DOCS | REJECT:docs-only | - | opencodex_25 | docs(devlog): plan default-on (opt-out) telemetry and the opencodex.me usage dashboard (#8293) |
| faf946e8bf | 2026-10-01 | CODE | NEW | windows-case-sensitive-directory-lowercase #68 | coordinator | fix(command-code): preserve canonical path case in project confinement (#6323) |
| fb0926e6fb | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(cursor): prefer observed checkpoint maxTokens as the overflow ceiling (#4816) |
| fb22d055e0 | 2026-10-28 | CODE | REJECT:test-only | - | opencodex_25 | test: isolate Windows fixture children from the account-wide runtime namespace (#7852) |
| fb2ce7d20a | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(update): keep a history-preflight refusal from aborting the update (#4718) [skip ci] |
| fb2e3db897 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(cli): wait once for the config-root ACL flight before a CLI command writes (#8547) |
| fb363e6eb2 | 2026-07-07 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(catalog): advertise image input for vision-sidecar-covered models |
| fb3c220a66 | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_25 | docs-site: sync ko/ja/ru/zh-cn locales with expanded English docs, refresh stale version pins |
| fb5ceee35f | 2026-08-17 | CODE | REJECT:test-only | - | opencodex_25 | test(codex): bind the writer effects to one temp path, in order |
| fb81e53e96 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(service): treat headless GUI-domain launchctl 125 as an unreachable domain (#7697) (#7745) |
| fb9287978e | 2026-07-27 | CODE | REJECT:release-ci | - | opencodex_25 | build(npm): ship verified native runtimes |
| fbac9f05e3 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(gui): warn before high-risk subscription OAuth login (#176) |
| fbb04105a6 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(providers): persist explicit per-model capability declarations |
| fbb0f9b7cc | 2026-07-25 | CODE | REF | localized-cli-output-parsing #76 | coordinator | fix(go): harden Windows task XML validation |
| fbb2fce71e | 2026-07-14 | DUP | DUP | 1f55000b3a | patch-id | test: skip symlink test on Windows without elevated symlink rights (EPERM) |
| fbb5b0216f | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(cursor): collapse the picker into umbrella rows routed through the catalog resolver (#2802) |
| fbd96c12f3 | 2026-07-22 | CODE | REF | localized-cli-output-parsing #76 | coordinator | fix(service): locale-safe sc.exe 1060 detection + tri-state lifecycle guards (#216, #199) |
| fbda6937ac | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(models): add none/minimal as declared reasoning efforts; fix review findings |
| fbdccd82a7 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(codex): support Business/Enterprise group-based spend_control quota (#8888) |
| fbfb3d13f8 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(grok): canonicalize both TOML key segments and restore user config byte-for-byte |
| fc034c84c7 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | feat(service): passive `ocx service status --json` and install-method verdict in `ocx status --json` (#7483) |
| fc0816c29a | 2026-11-19 | CODE | NEW | unused-loopback-connect-times-out #73 | coordinator | fix(windows): recover startup after loopback connect timeouts (#8920) |
| fc0f24a57b | 2026-10-02 | CODE | NEW | windows-utf8-bom-json-parse #70 | coordinator | fix(cli): carry oocheol's CLI validation and diagnostics fixes (#6429 #6431 #6432 #6433 #6434 #6435 #6437 #643 |
| fc149b1f5f | 2026-08-11 | MERGE | REJECT:test-only | - | opencodex_25 | test(windows): await proxy teardown before cleanup (#1414) |
| fc17ac23a1 | 2026-10-29 | CODE | REJECT:test-only | - | opencodex_25 | test(windows): resolve the atomic-write fixture root before matching cleanup paths (#7945) |
| fc3870ae50 | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(proxy): only wrap empty passthrough error bodies |
| fc446fdf3a | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(route-to): report saved Home native switches and keep route intent off unlinked Homes |
| fc5170049c | 2026-07-26 | CODE | REJECT:no-windows-mechanism | - | opencodex_25 | fix(kiro): report context pressure for compaction |
| fc60746431 | 2026-11-07 | CODE | REJECT:test-only | - | opencodex_26 | fix(tests): pair Windows CLI update plan session (#8228) |
| fc6997df57 | 2026-11-06 | CODE | REJECT:test-only | - | opencodex_26 | fix(tests): isolate Codex profile cases on Windows (#8217) |
| fc82c92d00 | 2026-08-16 | CODE | REJECT:already-covered-elsewhere | 631a7fd404 | opencodex_26 | fix(windows): trust ScheduledTasks module during elevation |
| fc8f4801ad | 2026-08-05 | CODE | REJECT:test-only | - | opencodex_26 | test(acl): parameterizing one property over four entry points is not parameterizing the others |
| fca0a7b0c6 | 2026-08-28 | DOCS | REJECT:docs-only | - | opencodex_26 | docs(devlog): fold roadmap audit r1 — 10 blockers closed across 010-080 (synthesis in 002) |
| fca17cd5ab | 2026-08-03 | CODE | REJECT:repo-specific | - | opencodex_26 | fix(codex): scrub crashed auth write residues |
| fca2cd7127 | 2026-08-07 | CODE | REF | env-domain-principal #76 | coordinator | fix(windows): make the ACL identity boundary testable and machine-readable |
| fca86eb241 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(responses): recover Azure OpenAI opaque reasoning rejections (#5639) |
| fcab4da3f5 | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | docs(commandcode): align provider copy and clean contract fixtures (#6756) |
| fcb337a180 | 2026-08-11 | CODE | COVERED-NOT-CITED | env-domain-principal (REF dropped on verification: Fixes ARM64 executable lookup for SID resolution, not env-d | coordinator | fix(windows): preserve ARM64 ACL identity lookup |
| fcb95e50f5 | 2026-08-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | docs(plan): stop unknown retention from looking healthy |
| fcbfb16c00 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | feat(chatgpt): experimental macOS app-server quota-gate shim (split from #5947) (#6361) |
| fcc9e50226 | 2026-08-18 | CODE | REF | atomic-rename-loses-to-scanner #76 | coordinator | feat(windows): count atomic-replace retries so the envelope can be argued from evidence |
| fd5ca50fa2 | 2026-08-03 | CODE | REJECT:test-only | - | opencodex_26 | ci: close the Windows gap the release gate could still walk through |
| fd5ccab0bb | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | feat(cursor): read-only Private Inference status route for the dashboard (#3247) |
| fd69aa6efc | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(go): match the oracle's exact-vs-lowercased selector split in access |
| fd6a2ed978 | 2026-09-12 | DOCS | REJECT:docs-only | - | opencodex_26 | docs(codex): document deferred Windows inspection in all CLI references |
| fd7bde96c6 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | feat(grok): reset-coupon inspection + gated redemption (gRPC-Web, journaled idempotency) (#4306) |
| fd8e6edb1b | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | chore(deps): update Hono to 4.13.23 and clear MCP transport advisories (#9177) |
| fd9d7cb795 | 2026-07-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | feat(hardening): WP6 xai/kimi group + shared openai-chat surface |
| fda51f7fbe | 2026-10-04 | DOCS | REJECT:docs-only | - | opencodex_26 | docs: plan residual read parity and final stack acceptance |
| fdad3daeab | 2026-11-04 | CODE | REJECT:repo-specific | - | opencodex_26 | fix(config): remove owned paths relative to the config root (#8141) |
| fdc6dd82d9 | 2026-10-28 | CODE | REJECT:repo-specific | - | opencodex_26 | fix(windows): admit local config writer phases after config-root ACL settlement (#7869) |
| fdcf20b74c | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(link): keep the census reader quiet and bound to the first record (#8431) |
| fdd86546e1 | 2026-09-22 | DUP | DUP | 41ec40f7e3 | patch-id | fix(release): carry Windows checksum record support to preview (#5551) |
| fddd1da4e4 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(kiro): cap inline images per request and mark malformed image references (#6171) |
| fde8eebd61 | 2026-10-06 | CODE | REJECT:test-only | - | opencodex_26 | test(update): stop the lease holder fixture from cold-importing the service graph on Windows (#6661) |
| fdf4177dfe | 2026-09-30 | CODE | REJECT:test-only | - | opencodex_26 | test: stabilize Windows catalog, picker, and log-guard fixtures (#6277) |
| fdf4ba4bd1 | 2026-06-21 | CODE | REJECT:repo-specific | - | opencodex_26 | fix: use rundll32 on Windows and add URL scheme guard in openUrl |
| fe015d4df1 | 2026-08-18 | DOCS | REJECT:docs-only | - | opencodex_26 | docs(devlog): correct the 020 capability claim — the encoder shipped, not the capability |
| fe05b0ae2c | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(service): harden stable systemd launcher contracts (#2916) |
| fe0dfce101 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(usage): bound the usage-log permission hardening cache (#4976) |
| fe1a5ea2cc | 2026-07-15 | CODE | COVERED | basename-split-slash-only | opencodex_26 | fix(claude): elide blocked-skill bundles on Windows paths — normalize backslashes before basename split |
| fe2b8112f2 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | feat(quota): support Venice USD/DIEM balances and custom provider aliases (#9250) |
| fe427aa278 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(responses): repair apply_patch envelopes |
| fe6768c704 | 2026-10-13 | DOCS | REJECT:docs-only | - | opencodex_26 | docs(devlog): record the L1 owner bundle and the #6999 split |
| fe766e1294 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(codex): throttle repeated failed pool quota primes (rebase of #3003) (#3185) |
| fe7ae543ae | 2026-08-09 | DOCS | REJECT:docs-only | - | opencodex_26 | docs(lab): sync final CL-00 remediation status |
| fe86368f45 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | feat(gui): put eight more surfaces on the shared loading contract |
| fe8fc6fe8f | 2026-08-20 | CODE | REJECT:test-only | - | opencodex_26 | ci(windows): give the Windows shards the timeout every other leg already has |
| feaf454096 | 2026-09-28 | DOCS | REJECT:docs-only | - | opencodex_26 | docs(train): reconcile held work and client guides |
| febc16d2a4 | 2026-09-29 | CODE | REJECT:repo-specific | - | opencodex_26 | fix(cli): prove cross-home ownership before deferring to a hinted port (#6198) |
| fec1b0c35b | 2026-07-19 | DOCS | REJECT:docs-only | - | opencodex_26 | docs(devlog): roadmap for community PR #152-#159 absorb onto dev |
| fec1e4c5a8 | 2026-07-19 | CODE | REJECT:repo-specific | - | opencodex_26 | fix(update): verify pid identity before kill targets and wait on captured pre-update port |
| fec3add6ce | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | Export bounded request metrics through an opt-in scrape endpoint (#5183) |
| fedbe0a40c | 2026-09-01 | CODE | REJECT:repo-specific | - | opencodex_26 | fix(two-plane): declare the machine plane, enable relay, and finish the D1/D2 client side |
| feea002d72 | 2026-08-08 | CODE | REJECT:repo-specific | - | opencodex_26 | fix(codex): keep doctor probe read-only and dedupe failure wording |
| fef90df1dc | 2026-08-02 | DOCS | REJECT:docs-only | - | opencodex_26 | docs(plan): record what WP1 actually landed, and what it did not |
| fefeb05016 | 2026-08-27 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(responses): backfill missing status for strict decoders |
| ff06437964 | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(oauth): harden generated account ids against collisions (#1513) |
| ff0946764d | 2026-08-01 | CODE | REJECT:repo-specific | - | opencodex_26 | feat(shells): give every background shell an owner, a deadline, and a fenced exit |
| ff130c1832 | 2026-11-14 | CODE | REJECT:test-only | - | opencodex_26 | test(service): honor managerCascades in the fixture's Windows Part A |
| ff19868a6c | 2026-10-15 | DOCS | REJECT:docs-only | - | opencodex_26 | docs(pr-assets): add Windows build diagnostics fixture |
| ff1ac6b8c9 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | feat(providers): add the direct Meta Model API provider (#3321) |
| ff1ce7e8c5 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(chatgpt): close the #6361 review follow-ups (#6412) |
| ff1e748d6f | 2026-11-07 | CODE | REJECT:test-only | - | opencodex_26 | Trace fixture SQLite commit costs |
| ff2f5dee4a | 2026-11-09 | DUP | DUP | 9129c0e232 | patch-id | fix(update): keep bun's postinstall enabled on npm 11 and diagnose a skipped one (#8387) |
| ff479c7738 | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(integrations): preserve unowned config fragments |
| ff524ae635 | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | wp4: fix four reported bugs with no owning pull request (#4058) |
| ff5996d97f | 2026-09-07 | CODE | REJECT:repo-specific | - | opencodex_26 | fix(config): add exclusive initial configuration publication [skip ci] |
| ff5d440a6e | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | fix(devin): wait out a stated rate-limit reset and replay the turn (#5041) |
| ff6916abcd | 2026-07-02 | CODE | COVERED | bom-less-ps1-cp949 | opencodex_26 | fix(platform): Windows/Linux deploy stability — encoding, graceful stop, loopback, spawn hardening |
| ff85b85a75 | 2026-07-16 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | refactor: remove 5-hour quota window from GPT plans |
| ff963b5708 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | docs: capture Desktop model visibility for PR 7769 |
| ff9f9463e1 | 2026-11-11 | CODE | REJECT:repo-specific | - | opencodex_26 | fix(config): read Windows process command lines in process; confirm service restart replacement (#8487) |
| fff2b70390 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | opencodex_26 | feat(go/storage): port the cleanup policy run flow |

## opencodex pull requests and issues

Every PR and issue whose title matches the Windows token set or carries a windows label (gh-listing.sh).

| item | state | disposition | case / note | decided-by | title |
|---|---|---|---|---|---|
| pr #9400 | MERGED | SEE jun/wave-d-o3-windows-link-service | squash merged 08:13 UTC, after the 08:05 UTC mirror snapshot; its branch commits are rows above (038 | coordinator | fix(service,windows,link): carry O3 Windows / Update / Link / Service wave |
| pr #9376 | OPEN | SEE | #9400 | gh lane | fix(resolve): apply Windows loopback bind proof and add recovery guidance |
| pr #9347 | OPEN | SEE | #9400 | gh lane | fix(windows): allow a slower process snapshot before package updates |
| pr #9346 | MERGED | SEE 49a023147e | REF atomic-rename-loses-to-scanner #68 | merge commit | fix(service): retry a lock directory rename Windows refuses for a moment |
| pr #9339 | MERGED | SEE 0d8cde2132 | REJECT:docs-only - | merge commit | docs: remove ocx.pid and runtime-port.json once for a record from 2.100.13 or earlier; Windows ident |
| pr #9331 | OPEN | SEE | #9400 | gh lane | test(windows): finish management fixture work before teardown |
| pr #9325 | MERGED | SEE 981765cbae | REJECT:release-ci - | merge commit | fix(deps): override cross-spawn and ws to resolve audit advisories |
| pr #9284 | OPEN | SEE | #9400 | gh lane | fix(update): check the original Windows endpoint before starting a second proxy |
| pr #9281 | MERGED | SEE 72ab420996 | REJECT:no-windows-mechanism - | merge commit | fix(update): show verified Windows stop refusals in dashboard jobs |
| pr #9278 | MERGED | SEE 2cc403756e | REF localized-cli-output-parsing #76 | merge commit | fix(windows): report Korean Task Scheduler access denial on fresh installs |
| pr #9275 | MERGED | SEE b6fd05c670 | NEW optional-vbscript-wsh-launcher #67 | merge commit | fix(windows): complete standard-user scheduler installs without VBScript |
| pr #9255 | MERGED | SEE 3187ecf302 | REJECT:no-windows-mechanism - | merge commit | fix(codex-cli-update): recognize the Windows standalone Codex installer |
| pr #9253 | OPEN | REJECT:product-feature | - | gh lane | fix(service): recognize S4U+AtStartup headless scheduled task on Windows |
| pr #9232 | MERGED | SEE 4d2560f3ea | REJECT:no-windows-mechanism - | merge commit | fix(windows): reuse spare bind time for Task Scheduler install checks |
| pr #9228 | MERGED | SEE 0eaa7b2ee2 | REJECT:repo-specific - | merge commit | fix(windows): require opt-in for UAC during fresh scheduler installs |
| pr #9201 | MERGED | SEE 5c350d0132 | REJECT:no-windows-mechanism - | merge commit | Fix Windows foreground advisory test launcher |
| pr #9181 | MERGED | SEE ab9e517780 | REJECT:no-windows-mechanism - | merge commit | fix(link): show local-update guidance instead of Update for Windows npm Children |
| pr #9160 | MERGED | SEE cc139c06bd | REF localized-cli-output-parsing #76 | merge commit | fix(windows): recognize Traditional Chinese Task Scheduler states |
| pr #9087 | CLOSED | REJECT:repo-specific | - | gh lane | fix(windows): raise GetOwnerSid CIM timeout and owner budget |
| pr #9058 | MERGED | SEE 00ddbb3ddf | REJECT:repo-specific - | merge commit | fix(windows): check the stop deadline after reading the idle task state |
| pr #9043 | MERGED | SEE 66367b7c5b | REJECT:repo-specific - | merge commit | fix(service): explain a missing Windows scheduled task on start |
| pr #9041 | MERGED | SEE 3c0ed3bc68 | REF localized-cli-output-parsing #76 | merge commit | Fix checked stop on localized Windows Task Scheduler states |
| pr #9033 | MERGED | SEE 9e0e298ef9 | REJECT:release-ci - | merge commit | ci: raise the Windows shard timeout to 40 minutes |
| pr #9031 | CLOSED | REJECT:repo-specific | - | gh lane | revert(windows): pull #8974 and #8931 from 2.100.8 (Windows service install fails without #9027) |
| pr #9027 | MERGED | SEE 93a4572f8f | REJECT:no-windows-mechanism - | merge commit | fix(windows): verify service owners when WMI evidence is missing |
| pr #9022 | MERGED | SEE a16e380afe | NEW windows-unix-socket-lstat-eacces #73 | merge commit | fix(link): serve ocx link status over the local control socket on Windows (#8998) |
| pr #9018 | MERGED | SEE a8f689f2c7 | REJECT:no-windows-mechanism - | merge commit | fix(link): Remote Link Child auth, Child status page and Windows probe (#8972, #8999, #8985) |
| pr #9015 | CLOSED | NEW | openssh-cmd-probe-trailing-quote (#75) | coordinator | fix(link): detect Windows Childs whose cmd echoes a stray quote |
| pr #9002 | CLOSED | REJECT:no-windows-mechanism | Bun 1.4.4 fetch reset against one Azure endpoint; not shown to be Windows-specific | coordinator | fix(deps): pin bundled Bun runtime to 1.3.8 (Windows connection-reset 429 storms) |
| pr #8996 | MERGED | SEE a79dde2301 | REJECT:no-windows-mechanism - | merge commit | perf(windows): opt in to batching private ACL restrictions |
| pr #8990 | OPEN | REJECT:product-feature | - | gh lane | Discover Antigravity CLI models and display account quota windows |
| pr #8987 | MERGED | SEE 7750922d83 | NEW unused-loopback-connect-times-out #73 | merge commit | fix(windows): treat a denied loopback connect like a connect timeout at startup |
| pr #8976 | MERGED | SEE c9e9d54ce0 | COVERED localized-cli-output-parsing | merge commit | fix(windows): recognize Korean disabled and queued task states |
| pr #8974 | MERGED | SEE cc304ef4e7 | REJECT:repo-specific - | merge commit | fix(windows): query the named task within the stop deadline |
| pr #8968 | MERGED | SEE 381946eed9 | REJECT:no-windows-mechanism - | merge commit | fix(messages): preserve split CRLF through the empty-tool guard |
| pr #8967 | MERGED | SEE bee796f746 | REJECT:test-only - | merge commit | test(windows): cover the snapshot refresh-read owner cutoff |
| pr #8965 | MERGED | SEE 6a4ae9d6e1 | REJECT:repo-specific - | merge commit | fix(windows): keep snapshot owner reads inside the enumeration cap |
| pr #8959 | MERGED | SEE e97f8167e7 | COVERED localized-cli-output-parsing | merge commit | fix(windows): recognize Japanese Task Scheduler states |
| pr #8937 | MERGED | SEE 80e8952357 | REJECT:no-windows-mechanism - | merge commit | fix(link): restore Child file integrations before shutdown on Windows |
| pr #8933 | MERGED | SEE 04fdc4c7b4 | REJECT:repo-specific - | merge commit | fix(link): restore guarded stop cleanup with native Windows owner proof |
| pr #8931 | MERGED | SEE 2d71f1406e | REJECT:no-windows-mechanism - | merge commit | fix(service): enforce Windows stop evidence and deadline boundaries |
| pr #8926 | MERGED | SEE d4f2567932 | REJECT:test-only - | merge commit | test(windows): give PowerShell-backed proofs the spawn budget |
| pr #8921 | CLOSED | COVERED | encodedcommand-clixml-stderr-pipe | gh lane | test(windows): silence PowerShell progress before the checked-stop helper fixture runs |
| pr #8920 | MERGED | SEE fc0816c29a | NEW unused-loopback-connect-times-out #73 | merge commit | fix(windows): recover startup after loopback connect timeouts |
| pr #8917 | MERGED | SEE e7317b6ed8 | REJECT:repo-specific - | merge commit | fix(windows): silence the checked-stop helper progress stream and count the pnpm owner probe in the  |
| pr #8904 | OPEN | REJECT:product-feature | - | gh lane | feat(codex): preserve long-term quota across mixed account windows |
| pr #8872 | MERGED | SEE 053f2436b0 | REJECT:no-windows-mechanism - | merge commit | fix: keep localized schtasks denials and harden the test egress guard (#8870 follow-up) |
| pr #8870 | MERGED | SEE b233a8efee | COVERED localized-cli-output-parsing | merge commit | fix: R5 platform and test-hygiene lane (zh-CN/ko-KR checked stop, Windows git config, test network g |
| pr #8847 | MERGED | SEE 692657b361 | REJECT:no-windows-mechanism - | merge commit | fix(release): bind the Windows signing record to the published asset's digest |
| pr #8817 | MERGED | SEE 02053f17bf | REJECT:repo-specific - | merge commit | fix(windows): exclude foreign users from stop candidates |
| pr #8799 | MERGED | SEE f329892401 | REJECT:repo-specific - | merge commit | fix(usage): ignore a ChangeTime-only ledger move on Windows (pricing-cache lane=all failure) |
| pr #8795 | MERGED | SEE 3c8e1e7285 | REJECT:no-windows-mechanism - | merge commit | feat(desktop): headless Windows Desktop updater (ocx update --desktop) |
| pr #8791 | MERGED | SEE 595de1e493 | COVERED path-case-sensitive-map | merge commit | test: repair the dev lane=all Windows failures (O7 paths, Messages overflow quarantine) |
| pr #8781 | MERGED | SEE e03e5904df | REJECT:repo-specific - | merge commit | fix(link): run the served install for Windows link sync and update planning (#8359) |
| pr #8780 | MERGED | SEE cdb0dbd164 | REJECT:release-ci - | merge commit | fix(release): the release notes state whether this release's Windows files were signed |
| pr #8769 | MERGED | SEE 915a5c86c4 | REJECT:no-windows-mechanism - | merge commit | fix: issue sweep 261115 (Qoder lazy MCP, ended OAuth paste, resolve on own Tailscale IP, Windows ser |
| pr #8767 | MERGED | SEE e792c9dce4 | REJECT:test-only - | merge commit | test: fix two Windows timing failures from the dev lane=all batch |
| pr #8746 | CLOSED | COVERED | git-windows-global-config-nul | gh lane | fix(tests): use /dev/null as the empty global git config on Windows too |
| pr #8727 | CLOSED | REJECT:release-ci | - | gh lane | test(service): answer the Windows checked stop in the parent-stop fixture |
| pr #8726 | CLOSED | REJECT:release-ci | - | gh lane | test(link): fake Windows ACL and identity lookups in route-intent child fixtures |
| pr #8725 | CLOSED | REJECT:release-ci | - | gh lane | test(link): run the POSIX identity-file assertion off Windows only |
| pr #8724 | MERGED | SEE 873ec9b3b8 | REJECT:test-only - | merge commit | test(link): a POSIX identity-file check on Windows metadata refuses, as it must |
| pr #8716 | MERGED | SEE d0f197dea8 | REJECT:test-only - | merge commit | test(service): fake the Windows manager stop in the parent-stop fixture too |
| pr #8713 | MERGED | SEE a71353224b | REJECT:test-only - | merge commit | test: stop spawning POSIX binaries in two cases that run on Windows |
| pr #8707 | MERGED | SEE 696c7b52ce | REJECT:test-only - | merge commit | test(clients): keep route-intent scenario children off real Windows ACL processes |
| pr #8689 | MERGED | SEE 8f6d9b64e9 | REJECT:test-only - | merge commit | test(ocx-child): skip the Cargo link WebSocket runs on Windows, where the link_websocket target does |
| pr #8688 | MERGED | SEE 191572b76c | REJECT:no-windows-mechanism - | merge commit | fix(claude): apply per-model compact windows at launch |
| pr #8687 | MERGED | SEE d096620abc | REJECT:test-only - | merge commit | test(link): the ocx-child cache fill tests account for a Windows Home, which never fills |
| pr #8673 | MERGED | SEE 1281d3696d | REJECT:test-only - | merge commit | test(update): align the Windows restart entry of the update import inventory |
| pr #8670 | MERGED | SEE 49410b677b | REJECT:test-only - | merge commit | test(link): hold the large Child write so the relay overload case holds on Windows |
| pr #8669 | MERGED | SEE 3f5530ba86 | NEW killed-child-null-signal #65 | merge commit | test(link): verify activity-holds crash points portably on Windows |
| pr #8666 | MERGED | SEE 14718280ed | REJECT:test-only - | merge commit | test(claude-cli): scope the async stdout-pipe probes to POSIX and pin the Windows outcome |
| pr #8665 | MERGED | SEE e0fc3f059d | REJECT:test-only - | merge commit | test(uninstall): supply Windows restart proof in cleanup fixtures |
| pr #8637 | MERGED | SEE 6b36883891 | REJECT:no-windows-mechanism - | merge commit | fix(remote-link): name the Windows purge for a Windows Child and show Child commands as chips |
| pr #8628 | MERGED | SEE f3d08ea502 | REJECT:test-only - | merge commit | test(link): run the activity-holds directory-sync seam on Windows too |
| pr #8627 | MERGED | SEE 00f07929c0 | REJECT:test-only - | merge commit | test(link): hold large socket writes so pending-upload cases hold on Windows |
| pr #8605 | MERGED | SEE 24024b4d45 | REJECT:test-only - | merge commit | ci: run Windows tests in fourteen shards with refreshed weights |
| pr #8579 | MERGED | SEE c4e8638ab3 | REJECT:no-windows-mechanism - | merge commit | fix(quota): flag a Codex pool account flipping between two weekly windows |
| pr #8575 | CLOSED | REJECT:repo-specific | - | gh lane | fix(combos): resolve devin context windows for combo input admission |
| pr #8573 | MERGED | SEE d1f36eda24 | REJECT:no-windows-mechanism - | merge commit | feat(service): wire the checked Windows stop into every stop path (#7771 slice 2) |
| pr #8564 | MERGED | SEE 4ed97f191d | REJECT:no-windows-mechanism - | merge commit | feat(service): checked Windows stop primitives and operations, unwired (#7771 slice 1) |
| pr #8560 | MERGED | SEE 46dc1a64db | REJECT:no-windows-mechanism - | merge commit | feat(desktop): hand the stop deadline to ocx stop and read the Windows stop reasons (#7771 slice 3) |
| pr #8559 | MERGED | SEE c28747ee49 | REJECT:repo-specific - | merge commit | fix: Windows dev-red from #8541 and #8551 (hint path separator, capture queue flood) |
| pr #8548 | MERGED | SEE 03a469c1dd | REJECT:no-windows-mechanism - | merge commit | fix(update): repair the Windows installer tests broken by #8534 |
| pr #8546 | MERGED | SEE 7796c67f6c | REJECT:docs-only - | merge commit | docs(devlog): design for a Windows service stop that frees the port |
| pr #8534 | MERGED | SEE e753651673 | REJECT:repo-specific - | merge commit | fix(update): release an interrupted Windows update marker once its supervisor is gone |
| pr #8517 | MERGED | SEE 61147ec681 | REJECT:test-only - | merge commit | test(link): keep the constrained-mode prefix out of the cmd.exe budget |
| pr #8487 | MERGED | SEE ff9f9463e1 | REJECT:repo-specific - | merge commit | fix(config): read Windows process command lines in process |
| pr #8463 | MERGED | SEE 3842ebcc59 | REJECT:release-ci - | merge commit | ci: refresh the Windows shard durations from batch 42694893702 |
| pr #8462 | MERGED | SEE 8cab7040a0 | REJECT:test-only - | merge commit | test(usage): read the warm base after the stage's work and name a Windows ChangeTime move |
| pr #8440 | MERGED | SEE 50961560c8 | REJECT:test-only - | merge commit | test(usage): state the filter index availability contract Windows can reach |
| pr #8437 | MERGED | SEE a1d7d05eac | REJECT:test-only - | merge commit | test(release): run the attach step from a script file so Windows keeps its backslashes |
| pr #8382 | MERGED | SEE a72c52220a | NEW readonly-destination-blocks-atomic-replace #68 | merge commit | fix(codex): retry a read-only Windows catalog replacement |
| pr #8366 | MERGED | SEE f1c895e978 | REJECT:test-only - | merge commit | test: use independent expected paths in the Windows release PATH contract |
| pr #8348 | MERGED | SEE 9e863b1816 | REJECT:product-feature - | merge commit | feat(desktop): Windows installer page to disclose telemetry and opt out at install time |
| pr #8345 | MERGED | SEE 1c97e3c16f | REJECT:release-ci - | merge commit | ci: add targeted Windows native claim diagnostic lane |
| pr #8341 | MERGED | SEE f8dfc2f836 | REJECT:test-only - | merge commit | Diagnose Windows native-main claim setup failures |
| pr #8335 | MERGED | SEE cf46eac268 | REJECT:test-only - | merge commit | Fix Windows release attachment contract test harness |
| pr #8265 | MERGED | SEE a5899038aa | COVERED path-case-sensitive-map | merge commit | test(link): give the sync-stop fixture the native CODEX_HOME spelling on Windows |
| pr #8264 | MERGED | SEE 47f9e2dc42 | REJECT:test-only - | merge commit | test: quarantine hosted Windows CI failures for 2.98.0 |
| pr #8229 | MERGED | SEE e838c30f2c | REJECT:test-only - | merge commit | test: bound Windows overflow slices and preserve child cleanup |
| pr #8228 | MERGED | SEE fc60746431 | REJECT:test-only - | merge commit | fix(tests): pair Windows CLI update plan session |
| pr #8225 | MERGED | SEE c637be2cc7 | REJECT:no-windows-mechanism - | merge commit | fix(tests): pair Windows job store route fixture |
| pr #8218 | MERGED | SEE 5001aa5cb9 | REJECT:test-only - | merge commit | fix(tests): isolate Windows uninstall privilege scenarios |
| pr #8217 | MERGED | SEE fc6997df57 | REJECT:test-only - | merge commit | fix(tests): isolate Codex profile cases on Windows |
| pr #8214 | MERGED | SEE 7757a2fe1f | REJECT:test-only - | merge commit | test(messages): restore Windows fixture coverage |
| pr #8179 | CLOSED | REJECT:product-feature | - | gh lane | fix(gui): prioritize exhausted credits over normal recurring windows in quota headline |
| pr #8176 | MERGED | SEE 05eaaa3886 | REJECT:test-only - | merge commit | test: stabilize Windows fixture setup and source checks |
| pr #8170 | CLOSED | REJECT:release-ci | - | gh lane | test(service): gate POSIX shell probes on Windows |
| pr #8109 | MERGED | SEE 6f915d865f | REJECT:repo-specific - | merge commit | fix(ci): make the Windows batch shards green after #8103 |
| pr #8106 | MERGED | SEE 43e2e4e576 | REJECT:no-windows-mechanism - | merge commit | fix(link): keep Windows containment refusal at 126; correct the #8100 fan-out test fixture |
| pr #8102 | MERGED | SEE 09b5585807 | REJECT:repo-specific - | merge commit | fix: refuse links at SQLite store paths on Windows and rebalance CI shards for the new affinity test |
| pr #8056 | CLOSED | REJECT:product-feature | - | gh lane | fix(anthropic): support Ultra quota windows and subscription labels |
| pr #8055 | MERGED | SEE e972776ece | REJECT:no-windows-mechanism - | merge commit | fix(anthropic): support Ultra quota windows and show subscription names |
| pr #8032 | MERGED | SEE c68885b5f1 | REJECT:test-only - | merge commit | test: give the Windows apply x64 fixture compile the shared spawn budget |
| pr #8011 | MERGED | SEE 2bd1958b0f | REJECT:repo-specific - | merge commit | fix(security): reject inherited writes at Windows creation parents |
| pr #7998 | MERGED | SEE 19ab113945 | REJECT:no-windows-mechanism - | merge commit | fix(windows): admit config-root cache writes after the optional config-root ACL flight |
| pr #7986 | MERGED | SEE ac0833bc55 | COVERED bigint-file-identity-on-windows | merge commit | fix(windows): bigint probe identity in runtime preflight; release CC-Switch F3 WAL handles |
| pr #7976 | MERGED | SEE eea1454782 | NEW ancestor-watch-child-churn #65 | merge commit | fix(credentials): stop Windows ancestor-watch feedback loops |
| pr #7970 | MERGED | SEE 853508eb62 | REJECT:repo-specific - | merge commit | fix(windows): snapshot ACL failure diagnostics |
| pr #7959 | CLOSED | REJECT:product-feature | - | gh lane | feat(server): add GET /v1/usage/windows quota-window projection |
| pr #7949 | MERGED | SEE b9fb2c7366 | NEW windows-fast-pid-reuse #72 | merge commit | test(windows): use a never-allocated PID for the pending-child recovery fixture |
| pr #7946 | MERGED | SEE 9b78a16f4f | REJECT:test-only - | merge commit | test(windows): budget hosted fixture phases without weakening contracts |
| pr #7945 | MERGED | SEE fc17ac23a1 | REJECT:test-only - | merge commit | test(windows): resolve the atomic-write fixture root before matching cleanup paths |
| pr #7937 | MERGED | SEE b09c9302c4 | REJECT:test-only - | merge commit | test(codex): expose bounded Windows plan refusal diagnostics |
| pr #7932 | CLOSED | REJECT:release-ci | - | gh lane | test(windows): budget management responsiveness and native stream fixtures |
| pr #7923 | MERGED | SEE b16bc0978b | REJECT:release-ci - | merge commit | ci(windows): refresh shard weights and restore job-time headroom |
| pr #7921 | MERGED | SEE b383b1fa83 | REJECT:test-only - | merge commit | test(link): stop racing a 250ms deadline in the Windows Child HTTP success case |
| pr #7917 | MERGED | SEE f5a5e5bcf0 | REJECT:test-only - | merge commit | test: partition Windows apply coverage and rebalance hosted shards |
| pr #7915 | MERGED | SEE b46db27b55 | REJECT:test-only - | merge commit | test: separate recovery PID evidence and budget cold Windows fetches |
| pr #7909 | MERGED | SEE 7eab2439c1 | REJECT:no-windows-mechanism - | merge commit | fix(windows): recover interrupted Codex CLI child publication |
| pr #7903 | MERGED | SEE 12c0ec6edb | REJECT:repo-specific - | merge commit | fix(windows): avoid repeat ACL propagation for lifecycle roots |
| pr #7902 | MERGED | SEE 83062fcf7c | REJECT:test-only - | merge commit | test: expose Windows recovery proof state and drain failed fixtures |
| pr #7885 | MERGED | SEE d588ca9d22 | REJECT:test-only - | merge commit | test(windows): warm the PowerShell ancestry probe before its timed run |
| pr #7875 | MERGED | SEE 53a98e9f45 | REJECT:repo-specific - | merge commit | fix(codex): address Windows updater release and observation reviews |
| pr #7869 | MERGED | SEE fdc6dd82d9 | REJECT:repo-specific - | merge commit | fix(windows): admit local config writer phases after config-root ACL settlement |
| pr #7862 | MERGED | SEE a7072ec664 | REJECT:no-windows-mechanism - | merge commit | fix(quota-pool): compute pooled windows from held account rows |
| pr #7852 | MERGED | SEE fb22d055e0 | REJECT:test-only - | merge commit | test: isolate Windows fixture children from the account-wide runtime namespace |
| pr #7832 | MERGED | SEE f7b4fd6c79 | REJECT:no-windows-mechanism - | merge commit | feat(link): Windows Remote Link Children and Child credential/connection attestation |
| pr #7826 | MERGED | SEE 6bc511d1b5 | REJECT:repo-specific - | merge commit | fix(windows): gate config and Desktop writer phases on config-root ACL settlement |
| pr #7825 | MERGED | SEE c4dbcc0ae7 | COVERED localized-cli-output-parsing | merge commit | fix(service): explain elevated scheduler uninstall failures on Windows |
| pr #7824 | MERGED | SEE 07161c5b95 | NEW windows-rooted-path-current-drive #68 | merge commit | fix(clients): reject drive-less rooted Windows path overrides |
| pr #7823 | MERGED | SEE 95cfa30ec7 | REF max-path-260 #76 | merge commit | fix(windows): harden long compaction recovery paths with the extended spelling |
| pr #7773 | MERGED | SEE 1fe3dd758f | REJECT:repo-specific - | merge commit | fix(windows): preserve bounded ACL failure diagnostics |
| pr #7751 | MERGED | SEE 48b77eecc0 | REF kill-hits-one-pid-or-the-whole-tree #76 | merge commit | fix(update): join the Windows npm tree before stage cleanup |
| pr #7722 | MERGED | SEE dc49f32f5b | REJECT:repo-specific - | merge commit | fix(service): preserve Windows probe support across Node and Bun |
| pr #7656 | MERGED | SEE 71be051990 | REJECT:no-windows-mechanism - | merge commit | fix(windows): resolve ACL principal natively without cold PowerShell |
| pr #7648 | MERGED | SEE c655484d9c | REJECT:no-windows-mechanism - | merge commit | feat(codex): apply Windows CLI updates with owned transactions |
| pr #7626 | MERGED | SEE 63820c415f | REJECT:no-windows-mechanism - | merge commit | feat(codex): add protected Windows CLI update job storage |
| pr #7619 | CLOSED | REJECT:product-feature | - | gh lane | feat(codex): verify Windows CLI archive and shim layouts |
| pr #7618 | CLOSED | REJECT:product-feature | - | gh lane | feat(codex): verify separate Windows metadata toolchains |
| pr #7614 | CLOSED | COVERED | kill-hits-one-pid-or-the-whole-tree | gh lane | feat(codex): add owned Windows CLI child lifetime |
| pr #7598 | MERGED | SEE bd5c2ea906 | REJECT:test-only - | merge commit | test: keep cold first-exec and PowerShell start out of two timed cases |
| pr #7596 | MERGED | SEE 8178745ba4 | REJECT:product-feature - | merge commit | feat(codex): add proof-bound Windows CLI update planning |
| pr #7595 | CLOSED | COVERED | pathext-exe-beats-cmd | gh lane | fix(windows): prefer real executables over .cmd shims when resolving coding-agent CLIs |
| pr #7548 | MERGED | SEE c96145bf68 | REJECT:no-windows-mechanism - | merge commit | fix(windows): read the effective SID in-process so service install does not wait on a cold PowerShel |
| pr #7528 | MERGED | SEE ceef4889e4 | COVERED async-child-holds-dir-after-stop | merge commit | test: settle Windows ACL work and owner locks before fixture removal |
| pr #7527 | MERGED | SEE 9534c0c94b | REF oss-native-arg-quoting #76 | merge commit | fix(coding-agent): launch native Windows CLIs and refuse empty-arg-dropping dispatchers |
| pr #7503 | MERGED | SEE 0706074b80 | REJECT:release-ci - | merge commit | ci(selector): flag process-signal code as Windows-sensitive |
| pr #7501 | MERGED | SEE e50137142d | REJECT:test-only - | merge commit | test: make ten Windows-sensitive flaky tests deterministic |
| pr #7496 | MERGED | SEE f20afd9f09 | REJECT:repo-specific - | merge commit | fix(link): refuse Windows Children with a Hub-mode pointer and explain existing ones |
| pr #7488 | MERGED | SEE 79fa350662 | REJECT:release-ci - | merge commit | ci(windows): flag Windows-sensitive PRs for a lane=all dispatch (policy unchanged) |
| pr #7487 | MERGED | SEE 072e7fe540 | REJECT:test-only - | merge commit | test(update): let the test-scoped Windows ACL belt through the host-free helper |
| pr #7408 | MERGED | SEE eb4bf96700 | REJECT:repo-specific - | merge commit | fix(codex): pin Windows shim refresh identities on Linux and record the bypass-token cold-spawn disp |
| pr #7359 | MERGED | SEE ee3ad33f9b | REJECT:test-only - | merge commit | test(temp): let the final-EPERM quarantine see through Windows 8.3 TEMP aliases |
| pr #7358 | MERGED | SEE cb669ee18c | REJECT:test-only - | merge commit | test(windows): keep ACL subprocess work out of cache and registration assertions |
| pr #7356 | MERGED | SEE 421e4a6b46 | REJECT:release-ci - | merge commit | ci(release): sign Windows binaries and MSI via SignPath (#7207) |
| pr #7313 | CLOSED | REJECT:repo-specific | - | gh lane | fix(service): stop scheduler wrappers before reinstalling on Windows |
| pr #7300 | CLOSED | REJECT:repo-specific | - | gh lane | fix(codex): clear stale failure windows on account replacement |
| pr #7243 | MERGED | SEE 1f96e405a9 | REJECT:no-windows-mechanism - | merge commit | fix(claude): activate Windows picker after dormant startup |
| pr #7242 | MERGED | SEE 64ed834c04 | REJECT:test-only - | merge commit | test: fix Windows default-home isolation fixtures |
| pr #7223 | MERGED | SEE a8d1bb8d14 | REJECT:no-windows-mechanism - | merge commit | feat(gui): carry Combo visibility, workspace panes, Windows picker and Gentle Shell |
| pr #7215 | MERGED | SEE d3a84c2bc8 | REJECT:repo-specific - | merge commit | fix(service): carry log rotation identities, Windows lock folder and remote-list RFC (#7186, #7203,  |
| pr #7203 | CLOSED | COVERED | powershell-cold-module-autoload-timeout | gh lane | fix(windows): resolve test-lock runtime known folder in process |
| pr #7181 | MERGED | SEE 9499167a4c | REJECT:no-windows-mechanism - | merge commit | fix(codex): protect the desktop authority key in-process on Windows x64 |
| pr #7151 | MERGED | SEE bca6184281 | REJECT:test-only - | merge commit | test(codex): use shared Windows attest spawn budgets |
| pr #7130 | MERGED | SEE ccb9191498 | REJECT:no-windows-mechanism - | merge commit | fix(catalog): preserve uncapped native maximum context windows |
| pr #7113 | MERGED | SEE c37161c512 | REJECT:no-windows-mechanism - | merge commit | fix(codex): show last Windows desktop build assessment |
| pr #7107 | MERGED | SEE 494c50d02f | REJECT:release-ci - | merge commit | fix(ci): remove the shared root causes of flaky Windows CI |
| pr #7091 | MERGED | SEE ba865da725 | COVERED async-child-holds-dir-after-stop | merge commit | test(compaction): stub the in-handler pre-route prime so Windows teardown can remove CODEX_HOME |
| pr #7089 | MERGED | SEE ade27f4ebd | REF bigint-file-identity-on-windows #76 | merge commit | fix(usage): keep usage-ledger file ids exact so Windows NTFS ids stop colliding |
| pr #7088 | MERGED | SEE 3dda89fae5 | REJECT:test-only - | merge commit | test(compaction): shared-probe cases leak the native-main claim into teardown on Windows (EBUSY) |
| pr #7087 | MERGED | SEE 4a5b0c697a | REF bigint-file-identity-on-windows #76 | merge commit | test(history): stale-ledger build case fails on Windows (ino + 1 loses precision) |
| pr #7024 | MERGED | SEE aca5ccfcc2 | REJECT:no-windows-mechanism - | merge commit | feat(catalog): infer custom-provider context windows from model metadata |
| pr #7011 | MERGED | SEE bf57900f55 | REJECT:refactor - | merge commit | fix(service,codex): recognize Desktop supervision on Windows and discover the Codex app CLI on macOS |
| pr #6994 | CLOSED | REJECT:release-ci | - | gh lane | ci(test): refresh shard durations from a full dispatch and give Windows its own table (#6982) |
| pr #6864 | MERGED | SEE 9f34ea78a0 | REJECT:test-only - | merge commit | test: isolate host settings and bound native Windows fixtures |
| pr #6863 | MERGED | SEE 396d3ee401 | REJECT:test-only - | merge commit | test(cli): give cold Windows bun.exe probes room inside the spawn budget |
| pr #6862 | MERGED | SEE d25391ddcc | REJECT:test-only - | merge commit | test(codex): bound Windows shell shim spawns inside the spawn budget |
| pr #6861 | MERGED | SEE a47a1b52a9 | COVERED unlink-while-open-ebusy | merge commit | test(temp): quarantine a final Windows EPERM instead of failing the case |
| pr #6852 | MERGED | SEE f2b143baf8 | REJECT:test-only - | merge commit | test(service): expect the env-indirect Bun path in Windows preflight wrappers |
| pr #6812 | MERGED | SEE 3b9fc865fa | REJECT:no-windows-mechanism - | merge commit | fix(service): preflight the selected Bun before baking it into Windows launchers (replaces #6695) |
| pr #6806 | MERGED | SEE 55557dc64e | REJECT:test-only - | merge commit | ci: add portable catalog async contracts and a Windows liveness diagnostic |
| pr #6797 | MERGED | SEE 86cc5b44cf | COVERED unlink-while-open-ebusy | merge commit | fix(test): drain ACL work and close history before Windows fixture removal |
| pr #6780 | MERGED | SEE 182b4a95e4 | REJECT:no-windows-mechanism - | merge commit | feat(claude): treat long windows as 1M on every Claude surface |
| pr #6715 | MERGED | SEE 3bffca3ac4 | REJECT:repo-specific - | merge commit | fix(service): avoid Windows executable lookup in lease diagnostics (carry #6655) |
| pr #6694 | MERGED | SEE 5b65e8e92c | REF max-path-260 #76 | merge commit | test(cli): keep recover-history temp paths under Windows MAX_PATH |
| pr #6691 | CLOSED | REJECT:repo-specific | - | gh lane | feat(claude): support Windows Desktop first-party picker |
| pr #6670 | MERGED | SEE d01d36d1b5 | REJECT:release-ci - | merge commit | ci: run Windows shards on Windows-sensitive PRs and nightly, with a shared PowerShell module cache |
| pr #6655 | CLOSED | REJECT:repo-specific | - | gh lane | fix(service): avoid Windows executable lookup in lease diagnostics |
| pr #6652 | MERGED | SEE f924820652 | REJECT:test-only - | merge commit | test(responses): keep the post-refresh replay inside the pacing window on Windows |
| pr #6651 | MERGED | SEE 7a8a10713a | NEW powershell-cold-module-autoload-timeout #67 | merge commit | fix(gui): read pairing-intent ACLs without PowerShell cmdlet autoload |
| pr #6645 | MERGED | SEE 0a99ba4111 | REJECT:repo-specific - | merge commit | fix(claude): migrate legacy Windows local-CA ACLs and stop re-inspecting unchanged files |
| pr #6602 | MERGED | SEE e53c8077e4 | REJECT:test-only - | merge commit | test: make catalog audit and provider proxy fixture robust on Windows; state unhealthy in-place shim |
| pr #6600 | MERGED | SEE 8ef6ad949e | NEW bun-windows-deleted-env-stale #65 | merge commit | test(oauth): make the startup-proxy refresh test hold on Windows |
| pr #6599 | MERGED | SEE 164786a41e | REJECT:test-only - | merge commit | test(cli): make audio device refusal and login child import portable to Windows |
| pr #6495 | MERGED | SEE 7c59baf959 | REJECT:refactor - | merge commit | test: drain Windows ACL work and startup child output |
| pr #6494 | MERGED | SEE 4b98328dca | REJECT:already-covered-elsewhere 2b01f50f1f - | merge commit | fix(update): normalize short Windows home paths for Scoop npm |
| pr #6479 | CLOSED | COVERED | unquoted-run-executable-path | gh lane | fix(desktop): quote Windows Start at Login executable path |
| pr #6455 | MERGED | SEE 115fa0322c | REJECT:repo-specific - | merge commit | fix(service): keep backup names out of Windows cmd logging |
| pr #6446 | MERGED | SEE 470758088a | REJECT:no-windows-mechanism - | merge commit | fix(streaming): decode CR, LF and CRLF server-sent events across chunks (carry #6439) |
| pr #6406 | CLOSED | COVERED | cmd-date-parentheses-break-block | gh lane | fix(service): keep % expansions out of parens in Windows scheduler wrapper (#6290) |
| pr #6405 | MERGED | SEE a0ea6d3664 | REJECT:test-only - | merge commit | test(clients): guard Kilo symlink regression on Windows |
| pr #6403 | MERGED | SEE 89db85ff05 | REJECT:repo-specific - | merge commit | fix(service): bound every Windows manager command the guarded stop depends on |
| pr #6401 | MERGED | SEE cfde167436 | REJECT:repo-specific - | merge commit | fix(service): scope Windows scheduler probes to the root task and re-probe deleted registrations |
| pr #6400 | MERGED | SEE 137164e3eb | REJECT:no-windows-mechanism - | merge commit | fix(desktop): allow Windows guarded takeover to finish within one bounded budget |
| pr #6391 | MERGED | SEE 8a3a7762fe | NEW cmd-date-parentheses-break-block #67 | merge commit | fix(service): tolerate locale dates in Windows service wrappers (carry #6298) |
| pr #6321 | MERGED | SEE 592c5cfc04 | REJECT:test-only - | merge commit | test: budget reserve catalog lifecycle children for cold Windows runners |
| pr #6298 | CLOSED | COVERED | cmd-date-parentheses-break-block | gh lane | fix(service): tolerate locale dates in Windows service wrappers |
| pr #6277 | MERGED | SEE fdf4177dfe | REJECT:test-only - | merge commit | test: stabilize Windows catalog, picker, and log-guard fixtures |
| pr #6258 | MERGED | SEE be218ba688 | REJECT:repo-specific - | merge commit | fix(service): accept standalone Windows wrappers in ownership probe (carry #6238) |
| pr #6238 | CLOSED | REJECT:repo-specific | - | gh lane | fix(service): accept standalone Windows wrappers in ownership probe |
| pr #6209 | CLOSED | SEE | PR#3638 | gh lane | fix(windows): run the proxy at ABOVE_NORMAL priority so a saturated host cannot starve /healthz |
| pr #6202 | MERGED | SEE 09f8e5ebfe | REJECT:test-only - | merge commit | test: fix two Windows path regressions in service tests |
| pr #6165 | MERGED | SEE 43b02ef7ee | REJECT:no-windows-mechanism - | merge commit | fix(service): prove the Windows manager behind guarded stops |
| pr #6158 | CLOSED | REJECT:repo-specific | - | gh lane | fix(service): prove the Windows manager behind guarded stops |
| pr #6134 | MERGED | SEE 870f39e75e | REJECT:test-only - | merge commit | test(proxy): skip case-distinct bypass cases on Windows |
| pr #6113 | MERGED | SEE 2275680ab3 | REJECT:refactor - | merge commit | fix: release train 4 bug-hardening batch (adapter bounds, SSH Link on PowerShell, sibling-home clien |
| pr #6079 | MERGED | SEE 729bcfdfab | REJECT:no-windows-mechanism - | merge commit | feat(codex): add opt-in Windows desktop compatibility controls |
| pr #6071 | MERGED | SEE d0bec2a2b7 | REJECT:refactor - | merge commit | Merge train round 3 B8: Remote Link enrollment and relay, sidecar probe, Windows Desktop proxy repor |
| pr #6065 | CLOSED | REJECT:repo-specific | - | gh lane | fix(claude): report a Windows system proxy that bypasses Desktop first-party |
| pr #6056 | CLOSED | REJECT:product-feature | - | gh lane | fix(codex): start opted-in idle quota windows before first reset |
| pr #6052 | MERGED | SEE f764765c64 | REJECT:no-windows-mechanism - | merge commit | fix: release 2.68.0 blockers and bring the menu bar patches to the Windows/Linux tray |
| pr #6008 | MERGED | SEE e69347a202 | REJECT:no-windows-mechanism - | merge commit | fix(kiro): GPT-5.6 context windows follow Kiro's 1M listing |
| pr #5997 | MERGED | SEE 7d503b897f | REJECT:test-only - | merge commit | test(windows): verify sibling recycle without POSIX cleanup assumption |
| pr #5988 | MERGED | SEE 1972cdb99d | REJECT:no-windows-mechanism - | merge commit | Merge train 10A: idle windows, proxy and client enhancements |
| pr #5985 | MERGED | SEE bf04176b67 | REJECT:repo-specific - | merge commit | fix: integrate bug train 9B provider, Claude, and Windows repairs |
| pr #5949 | CLOSED | REJECT:product-feature | - | gh lane | feat(codex): start idle 5-hour windows on real requests without synthetic warmup |
| pr #5938 | CLOSED | REJECT:repo-specific | - | gh lane | fix(service): restart Windows service wrapper on unexpected bun termination |
| pr #5920 | MERGED | SEE 2255aff760 | REJECT:no-windows-mechanism empty diff | merge commit | fix(desktop): list only quota windows that report data |
| pr #5886 | CLOSED | REJECT:repo-specific | - | gh lane | fix(server): stop dashboard routes from blocking the proxy on Windows probes |
| pr #5884 | CLOSED | REJECT:product-feature | - | gh lane | feat(tray): add Chinese localization for Windows system tray |
| pr #5883 | CLOSED | REJECT:repo-specific | - | gh lane | fix(tray): attach api token to Windows tray health probe |
| pr #5865 | CLOSED | REJECT:repo-specific | - | gh lane | fix(codex): canonicalize junction-backed default Codex home |
| pr #5834 | CLOSED | REJECT:product-feature | - | gh lane | feat(codex): start idle 5-hour windows with a real new-session request |
| pr #5782 | CLOSED | REJECT:repo-specific | - | gh lane | fix(windows): make manual stops durable and bound bridge delivery receipts |
| pr #5772 | MERGED | SEE 5cdd97ea17 | REJECT:test-only - | merge commit | test(windows): keep the badge tick budget off the offline health request |
| pr #5769 | MERGED | SEE 87550774de | REJECT:repo-specific - | merge commit | fix(tray): let Windows tray probes run when CODEX_HOME does not exist yet |
| pr #5747 | MERGED | SEE 000abfce0f | REF unlink-while-open-ebusy #76 | merge commit | fix(test): stop the sideband ceiling proxy before afterEach removes its home (Windows EBUSY) |
| pr #5734 | MERGED | SEE 359616ef20 | REJECT:test-only - | merge commit | test(claude): skip POSIX mode checks for picker files on Windows |
| pr #5721 | MERGED | SEE 560db33fb8 | COVERED unlink-while-open-ebusy | merge commit | fix: storage workers and CodeBuddy teardown on Windows after #5720 |
| pr #5680 | MERGED | SEE aa2406b965 | REJECT:repo-specific - | merge commit | fix(codex): bundle lane D — Codex home and WSL runtime discovery, integration status, quota locks, d |
| pr #5678 | MERGED | SEE 9d1fa87570 | REJECT:no-windows-mechanism - | merge commit | fix(claude): bundle lane C — routed windows with compact, picker descriptions, launchd levers, passt |
| pr #5673 | MERGED | SEE 8ffd32357c | REJECT:no-windows-mechanism - | merge commit | fix(providers): bundle lane F1 — Cursor fast continuation, Meta Muse web_search, artifact connect de |
| pr #5665 | CLOSED | REJECT:product-feature | - | gh lane | fix(claude): keep routed model windows without disabling compact |
| pr #5657 | MERGED | SEE fa81e5a2a7 | REJECT:test-only - | merge commit | test(codex): stub the async icacls runner in the policy startup child |
| pr #5643 | MERGED | SEE 41ba8028cf | COVERED unlink-while-open-ebusy | merge commit | fix: keep fenced proxies restartable and failed Windows updates recoverable (#5496, #5624) |
| pr #5634 | MERGED | SEE 5c5b1b30c6 | COVERED env-path-vs-PATH-casing | merge commit | test: fix the Windows-only failures from full-platform dev CI |
| pr #5595 | MERGED | SEE a077087b74 | REJECT:test-only - | merge commit | test(cli): exercise the Windows installed-root isolation control with a real executable |
| pr #5592 | MERGED | SEE a4bdc03054 | COVERED env-path-vs-PATH-casing | merge commit | test: repair Windows-only and roster regressions surfaced by full-platform dev CI |
| pr #5552 | MERGED | SEE f1b218004e | DUP 41ec40f7e3 | merge commit | [WRONG BRANCH] release(main): carry Windows checksum record support |
| pr #5551 | MERGED | SEE fdd86546e1 | DUP 41ec40f7e3 | merge commit | [WRONG BRANCH] release(preview): carry Windows checksum record support |
| pr #5550 | MERGED | SEE 41ec40f7e3 | REJECT:no-windows-mechanism - | merge commit | fix(release): accept Windows binary checksum records |
| pr #5548 | CLOSED | REJECT:repo-specific | - | gh lane | fix(codex-home): avoid WSL config import cycle |
| pr #5484 | CLOSED | COVERED | homedir-escapes-test-sandbox | gh lane | test: isolate Windows runtime discovery and reservation fixtures |
| pr #5477 | CLOSED | REJECT:repo-specific | - | gh lane | fix(service): combine token-binding, qualified-localhost bind, and WSL ownership state |
| pr #5472 | CLOSED | REJECT:product-feature | - | gh lane | fix(claude): keep routed model windows without disabling compact |
| pr #5441 | CLOSED | REJECT:repo-specific | - | gh lane | fix(codex): keep fresh WSL home before config exists |
| pr #5399 | MERGED | SEE 3b1fdd8d8b | COVERED windowstyle-hidden-vs-windowshide | merge commit | fix(desktop): make the Windows shell load its own origin and hide the console |
| pr #5388 | MERGED | SEE 34ddb4d5fd | REJECT:no-windows-mechanism - | merge commit | fix(release): pipeline correctness for Windows packaging, checksums, publication ordering, and proce |
| pr #5227 | MERGED | SEE d035cd698d | NEW proxyserver-per-scheme #66 | merge commit | fix(proxy): preserve Windows per-scheme proxy scope |
| pr #5224 | MERGED | SEE 2a2c01a710 | REF kill-hits-one-pid-or-the-whole-tree #76 | merge commit | fix(adapters): terminate Windows coding-agent trees |
| pr #5182 | CLOSED | REJECT:repo-specific | - | gh lane | fix(responses): enforce aggregate UTF-16 backlog budget for adapter event queue |
| pr #5082 | MERGED | SEE d385a56e87 | REJECT:test-only - | merge commit | test(ci): move fixture and host-probe cost out of the #4997 measured windows |
| pr #5078 | MERGED | SEE 0429c0a81d | REJECT:test-only - | merge commit | test(ci): give the Windows nested live-lock case its own lock owner |
| pr #4962 | MERGED | SEE 6ba36c3076 | REJECT:no-windows-mechanism - | merge commit | fix(catalog): publish opencode-go context windows so live rows stop falling back to 128k |
| pr #4902 | MERGED | SEE a50f1de287 | REJECT:test-only - | merge commit | test(windows): report a dead child instead of an opaque readiness timeout |
| pr #4876 | MERGED | SEE f1dfda8e48 | REJECT:release-ci - | merge commit | ci(windows): the batch leg is one test run, so it must not queue against itself |
| pr #4851 | MERGED | SEE 19bdcaaf68 | REJECT:release-ci - | merge commit | ci(windows): restore the margin the six-shard leg lost, and make a breach legible |
| pr #4840 | MERGED | SEE 5d98281eea | REJECT:docs-only - | merge commit | docs(devlog): correct the 2.57.0 Windows evidence and record the after-the-fact dispatch |
| pr #4836 | MERGED | SEE cfdf5c3795 | REJECT:no-windows-mechanism - | merge commit | perf(windows): stop hardening every secret temp twice |
| pr #4830 | MERGED | SEE 1831193294 | REJECT:test-only - | merge commit | test(budget): give a Windows child spawn the cold-start headroom it measures |
| pr #4796 | MERGED | SEE dc9d1fabc8 | COVERED unlink-while-open-ebusy | merge commit | fix(test): contain and reclaim Windows temporary roots (#4785, #4789) |
| pr #4785 | CLOSED | REJECT:release-ci | - | gh lane | fix(test): contain and reclaim Windows temporary roots |
| pr #4759 | MERGED | SEE 17d5c5e6ae | REJECT:refactor - | merge commit | fix(service): stage elevated Task Scheduler XML instead of inlining it (#4692) |
| pr #4749 | MERGED | SEE c7924b8fe5 | REJECT:refactor - | merge commit | [WRONG BRANCH] fix(service): decode schtasks output with the Windows text decoder (#4691) |
| pr #4585 | MERGED | SEE dfa0e2f985 | COVERED spawn-npm-enoent-einval | merge commit | fix(codex): resolve the Codex App runtime on Windows and stop a stale pin from overriding it |
| pr #4564 | MERGED | REJECT:repo-specific | - | gh lane | fix(codex): repair desktop restart membership and POSIX-only cases on Windows |
| pr #4486 | MERGED | SEE a3ca64f605 | REJECT:no-windows-mechanism - | merge commit | fix(codex): normalize the Win32 extended-length prefix in history path identity |
| pr #4483 | MERGED | SEE a2979979b1 | NEW schtasks-unscoped-logon-trigger #66 | merge commit | fix(service): scope the Windows logon trigger and stop blaming elevation for the denial |
| pr #4465 | CLOSED | COVERED | canonicalize-verbatim-path | gh lane | fix(manifest): normalize Windows extended-length and device path prefixes (#4442) |
| pr #4461 | CLOSED | REJECT:repo-specific | - | gh lane | fix(codex): read base prompt source on Windows |
| pr #4323 | MERGED | SEE 7ba7cfdd90 | REJECT:no-windows-mechanism - | merge commit | fix(devin): report the context windows Cognition actually serves |
| pr #4178 | MERGED | REJECT:repo-specific | - | gh lane | fix(codex): report a deferred Windows CLI inspection instead of an absent candidate |
| pr #4128 | MERGED | SEE 91db6c2f27 | REJECT:refactor - | merge commit | fix(codex): attribute Spark 5h header windows to the model limit, not the account short slot |
| pr #4015 | CLOSED | REJECT:release-ci | - | gh lane | test: stabilize Windows fixture waits and case cleanup |
| pr #3956 | MERGED | SEE 4d46290248 | REJECT:repo-specific - | merge commit | fix(codex): restore Windows shim caller token state |
| pr #3909 | CLOSED | REJECT:repo-specific | - | gh lane | fix(codex): restore caller token state in Windows shims |
| pr #3905 | MERGED | SEE da707ccb6a | REJECT:refactor - | merge commit | feat(usage): select inclusive custom time windows |
| pr #3900 | CLOSED | COVERED | bun-windows-numeric-exclusive-open-enoent | gh lane | fix: restore Windows atomic temp-file creation (ENOENT) |
| pr #3808 | MERGED | SEE 5759d9ea2f | REJECT:already-covered-elsewhere - | merge commit | test: stabilize Windows Codex integration fixtures |
| pr #3771 | MERGED | SEE 44ea9576e2 | REJECT:no-windows-mechanism - | merge commit | fix: unblock Windows lifecycle tests and reduce Cursor blob admission cost |
| pr #3758 | MERGED | SEE 9162b3b05f | REJECT:refactor - | merge commit | docs: explain Windows Codex quota network diagnostics |
| pr #3696 | MERGED | SEE 35ddb123a8 | REJECT:refactor - | merge commit | test(responses): make Windows shutdown spill fixtures deterministic |
| pr #3682 | MERGED | SEE 9b3955a334 | REJECT:refactor - | merge commit | fix(service): restore normal Windows scheduler priority |
| pr #3648 | CLOSED | REJECT:docs-only | - | gh lane | docs(test): add Windows failure baseline (pre-stabilization snapshot) and issue drafts |
| pr #3638 | CLOSED | NEW | scheduled-task-default-below-normal-priority (#75) | coordinator | fix(service): prevent Windows proxy starvation with normal scheduler priority |
| pr #3637 | MERGED | SEE 6b85485f32 | REJECT:refactor - | merge commit | test(windows): bound cold restore and injection process lifetimes |
| pr #3629 | MERGED | SEE 0a9815cf74 | REJECT:test-only - | merge commit | test(windows): fix native Codex path identity and process readiness |
| pr #3610 | MERGED | SEE 5ab8aa9a2d | REJECT:already-covered-elsewhere - | merge commit | fix(quota): repair Windows reset fixtures and route inventory |
| pr #3588 | MERGED | SEE 593978db01 | REJECT:no-windows-mechanism - | merge commit | feat(codex): auto-activate quota reset windows (carry of #2973) |
| pr #3572 | MERGED | SEE 3c920af5f7 | REJECT:release-ci - | merge commit | ci(windows): six shards instead of four, ceiling unchanged (Windows stack 6/6) |
| pr #3558 | MERGED | SEE bf8bc443b8 | REJECT:test-only - | merge commit | test: budget every sub-floor internal wait that gates on a child or server (Windows stack 5/5) |
| pr #3555 | MERGED | SEE e6ed7a4c7f | COVERED ntfs-atime-disabled-by-default | merge commit | test(routing): observe the quorum-cache store read with a spy, not atime (Windows stack 4/4) |
| pr #3550 | MERGED | SEE 8860964a48 | REJECT:test-only - | merge commit | test(catalog): budget the K-owner file and reap children before teardown (Windows stack 3/3) |
| pr #3549 | MERGED | SEE 9b9f8aee7a | COVERED cwd-locked-cannot-unlink | merge commit | test(update): skip the unlinked-cwd case on Windows (Windows stack 2/3) |
| pr #3548 | MERGED | SEE 55df018e6f | REJECT:test-only - | merge commit | test(v2): read the feature transition, not the Windows launcher argv (Windows stack 1/3) |
| pr #3509 | MERGED | SEE 8f02f24d58 | REJECT:test-only - | merge commit | test(layout): move windows, service, update into tests/<domain>/ (#3497) |
| pr #3455 | MERGED | SEE 974283269c | COVERED test-budget-sized-from-local-timing | merge commit | ci(npm-global): give the Windows leg a timeout it can meet |
| pr #3438 | MERGED | SEE c85c482490 | COVERED redirected-ps-output-mojibake | merge commit | fix(windows): decode the principal lookup with the console code page |
| pr #3437 | MERGED | SEE 5364ce01d2 | REJECT:no-windows-mechanism - | merge commit | feat(meta-muse): accept a pasted Muse Code key on Windows and Linux |
| pr #3436 | MERGED | SEE 330d6c499c | REJECT:docs-only - | merge commit | docs(devlog): plan cross-platform parity and the Windows identity decode fix |
| pr #3398 | CLOSED | COVERED | bun-windows-numeric-exclusive-open-enoent | gh lane | fix: prevent Windows config writes from failing with ENOENT |
| pr #3363 | MERGED | SEE b5777aa2d6 | REJECT:no-windows-mechanism - | merge commit | feat(meta): surface the active account's observed subscription windows at provider level |
| pr #3267 | MERGED | SEE 7424719abd | REJECT:docs-only - | merge commit | docs(devlog): Windows CI repair and v2.40.0 release outcome |
| pr #3258 | MERGED | SEE a6ee24f5be | COVERED fsync-readonly-handle-eperm | merge commit | fix(windows): writable fsync handles, hermetic ACL test lanes, teardown codemod |
| pr #3257 | MERGED | SEE 19b0157bb6 | COVERED async-child-holds-dir-after-stop | merge commit | fix(windows): server.stop drains the config-dir ACL flight; retrying test teardown |
| pr #3209 | MERGED | SEE 5bc6939d85 | REJECT:product-feature - | merge commit | feat(proxy): Windows system-proxy discovery behind proxy "auto" (#1525) |
| pr #3134 | MERGED | SEE b14b741dc2 | NEW schtasks-xml-output-encoding #66 | merge commit | fix(service): Windows cold-start budget and code-page-mangled scheduler paths (rebase of #3104) |
| pr #3104 | CLOSED | REJECT:repo-specific | - | gh lane | fix(service): Windows cold-start budget and code-page-mangled scheduler paths |
| pr #3044 | MERGED | SEE e5d5886690 | COVERED async-child-holds-dir-after-stop | merge commit | fix(windows): drain response spill publications before shutdown snapshot |
| pr #3039 | CLOSED | REJECT:repo-specific | - | gh lane | fix(service): do not fail a Windows cold start that is still coming up |
| pr #3018 | CLOSED | REJECT:repo-specific | - | gh lane | fix(windows): keep ACL stalls off the response event loop |
| pr #2991 | MERGED | SEE ec516d93c3 | REJECT:repo-specific - | merge commit | fix(service): recover the Windows proxy task after a session disconnect |
| pr #2983 | MERGED | SEE 28c69b03ae | REJECT:test-only - | merge commit | test(windows): widen the launcher health budget for loaded runners |
| pr #2975 | MERGED | SEE 223a0a2871 | REJECT:test-only - | merge commit | test(windows): close the four residual shard-2 Windows failures |
| pr #2973 | CLOSED | REJECT:repo-specific | - | gh lane | feat(codex): auto-activate quota reset windows |
| pr #2972 | MERGED | SEE aa16a71e01 | REJECT:test-only - | merge commit | test(windows): create the external prompt fixture parent directory |
| pr #2968 | MERGED | SEE 41d7d4c3e4 | REJECT:no-windows-mechanism - | merge commit | fix(windows): repair the two dispatch-only Windows test failures |
| pr #2963 | MERGED | SEE dd3ff4231b | REJECT:repo-specific - | merge commit | perf(windows): skip the ACL mutation when the DACL is proven compliant |
| pr #2928 | MERGED | SEE 09a50299e6 | REJECT:repo-specific - | merge commit | fix(windows): reuse unchanged startup task listing |
| pr #2925 | CLOSED | COVERED | localized-cli-output-parsing | gh lane | Windows (zh-CN): pair zh/ja locales with their code pages, make the localized task-not-found probe d |
| pr #2924 | MERGED | SEE 824a7affdb | REJECT:no-windows-mechanism - | merge commit | fix(claude): detect Windows Desktop policy conflicts |
| pr #2918 | MERGED | SEE aaccef7381 | REF localized-cli-output-parsing #76 | merge commit | fix(service): decode CJK schtasks output and let the task listing finish |
| pr #2879 | MERGED | SEE 9b9a344380 | REJECT:repo-specific - | merge commit | fix(windows): contain the fabric producer and remove timeout-only stabilizers |
| pr #2873 | MERGED | SEE 6703aba88e | NEW child-env-missing-systemroot #65 | merge commit | fix(windows): unblock the isolated fabric producer and unpin CI-scaled waits |
| pr #2857 | MERGED | SEE 878d986e06 | REJECT:repo-specific - | merge commit | fix(windows): scope scheduler ownership by OpenCodex home |
| pr #2856 | MERGED | SEE 42b88dc939 | REJECT:no-windows-mechanism - | merge commit | fix(windows): keep installed tray alive after launch |
| pr #2580 | MERGED | SEE 342911fec7 | REJECT:repo-specific - | merge commit | fix(codex): serve the last catalog reading while the Windows probe refreshes (rebase of #2542) |
| pr #2572 | MERGED | SEE 19642b3a8c | REJECT:no-windows-mechanism - | merge commit | fix(quota): preserve Codex and Anthropic quota windows (rebase of #2490) |
| pr #2542 | CLOSED | REJECT:repo-specific | - | gh lane | fix(codex): serve the last catalog reading while the Windows probe refreshes |
| pr #2490 | CLOSED | REJECT:product-feature | - | gh lane | fix(quota): preserve Codex and Anthropic quota windows |
| pr #2452 | MERGED | SEE 6b0f61f642 | REJECT:test-only - | merge commit | test(windows): remove WP13 CPU starvation and skip one platform-independent restore scenario |
| pr #2445 | MERGED | SEE c2b72fa22c | REJECT:docs-only - | merge commit | devlog: record the eleven reviewer verdict blocks verbatim (wp0) |
| pr #2382 | MERGED | SEE 84ee2e2844 | REJECT:refactor - | merge commit | feat(cli): add an opt-in Windows desktop-app restart for a stale model picker |
| pr #2373 | CLOSED | REJECT:docs-only | - | gh lane | [WRONG BRANCH] chore(fork): Windows-first 維護骨架 |
| pr #2293 | MERGED | SEE c0cbe494e3 | REJECT:refactor prior - | merge commit | scripts: add Windows Codex desktop full-restart helper |
| pr #2182 | MERGED | SEE 96f288d595 | REJECT:refactor - | merge commit | fix(ci): stop the Windows leg from truncating and mismeasuring its own shards |
| pr #2178 | MERGED | SEE 3204d4371a | REJECT:refactor - | merge commit | fix(ci): give the Windows leg the budgets and the crash retry it never had |
| pr #2158 | MERGED | SEE caf20353fa | REJECT:refactor - | merge commit | docs(devlog): record the local Windows verification behind the 2.27.0 promotion |
| pr #2153 | MERGED | SEE 70e8bab425 | REJECT:refactor - | merge commit | docs(devlog): record release readiness for 2.27.0 and the Windows gate decision |
| pr #2143 | MERGED | SEE 5252744857 | REF path-case-sensitive-map #68 | merge commit | fix(log-guard): accept the OS's own canonical spelling on Windows |
| pr #2139 | MERGED | SEE cd8f9b8ab8 | REJECT:refactor - | merge commit | test(service): pin the file mode on POSIX only, not on Windows |
| pr #2129 | MERGED | SEE 31ee7a683d | REJECT:refactor - | merge commit | test(ws-upstream): hold the eager-relay marker to the win32 rule, not to a constant |
| pr #1949 | MERGED | SEE ca32042a2a | REJECT:refactor prior - | merge commit | devlog: open the Windows stability program unit |
| pr #1947 | MERGED | SEE ac39093a7f | COVERED atomic-rename-loses-to-scanner | merge commit | feat(windows): count atomic-replace retries so the envelope can be argued from evidence |
| pr #1946 | MERGED | SEE c14075868d | REJECT:refactor - | merge commit | refactor(windows): share the atomic-replace retry instead of one writer owning it |
| pr #1945 | MERGED | SEE bd5d6ad481 | REJECT:refactor - | merge commit | fix(windows): one scheduler-wrapper killer, scoped to one installation |
| pr #1944 | MERGED | SEE af1229de8e | REF bun-ps-windowstyle-argv #76 | merge commit | fix(windows): stop the service wrapper killer using the argv Bun rejects |
| pr #1925 | MERGED | SEE aa9df919a5 | REJECT:no-windows-mechanism - | merge commit | fix(windows): fail closed when the top-level process query fails |
| pr #1908 | MERGED | SEE c9b3755f97 | REJECT:refactor - | merge commit | [WRONG BRANCH] Merge dev into main: Windows suite green |
| pr #1907 | MERGED | SEE e25ec099a1 | REJECT:release-ci - | merge commit | [WRONG BRANCH] Merge dev into preview: Windows suite green |
| pr #1899 | CLOSED | COVERED | windows-posix-mode-does-not-secure-acl | gh lane | fix(tests): stop asserting POSIX modes Windows cannot produce |
| pr #1881 | MERGED | SEE bb984ad472 | REJECT:refactor (prior) - | merge commit | fix(windows): make the suite pass on an unelevated Windows checkout |
| pr #1877 | MERGED | SEE 01b212579f | REJECT:refactor prior - | merge commit | fix(windows): stop service loop on missing install |
| pr #1876 | MERGED | SEE c035ee0934 | REJECT:repo-specific (prior) - | merge commit | fix(windows): keep catalog discovery off request event loop |
| pr #1860 | MERGED | SEE ac8c0d2dfd | COVERED join-semicolon-splits-startprocess | merge commit | fix(windows): preserve scheduled-task elevation launcher arguments |
| pr #1821 | MERGED | SEE f5bce1b43e | REJECT:no-windows-mechanism - | merge commit | fix(windows): trust ScheduledTasks module during elevation |
| pr #1805 | MERGED | SEE 16bffe235f | REJECT:refactor - | merge commit | fix(tests): give the Windows test sandbox a real profile shape |
| pr #1678 | CLOSED | COVERED | redirected-ps-output-mojibake | gh lane | fix(windows): preserve localized profile paths |
| pr #1674 | CLOSED | COVERED | bun-ps-windowstyle-argv | gh lane | fix(windows): avoid PowerShell WindowStyle argv under Bun |
| pr #1638 | CLOSED | REJECT:product-feature | - | gh lane | fix(usage): align 7d and 30d range windows to start-of-day calendar boundaries (#1580) |
| pr #1626 | CLOSED | REJECT:repo-specific | - | gh lane | fix(windows): remove native service on fresh scheduler install |
| pr #1535 | MERGED | SEE b310d1826a | REJECT:repo-specific prior - | merge commit | fix(providers): keep hand-edited context windows through a POST overwrite |
| pr #1465 | CLOSED | REJECT:repo-specific | - | gh lane | fix(windows): preflight scheduler registration before teardown |
| pr #1452 | CLOSED | REJECT:repo-specific | - | gh lane | fix(windows): preserve ARM64 ACL identity lookup |
| pr #1427 | MERGED | SEE 7b377ce569 | REJECT:refactor - | merge commit | fix(service): align WSL Codex home ownership |
| pr #1414 | MERGED | SEE fc149b1f5f | REJECT:test-only - | merge commit | test(windows): await proxy teardown before cleanup |
| pr #1347 | MERGED | SEE 0757b10e8f | REF windowstyle-hidden-vs-windowshide #76 | merge commit | fix(windows): stop console popups from proxy-internal PowerShell lookups (#1278) |
| pr #1301 | MERGED | SEE 3c40df2092 | REJECT:test-only - | merge commit | test(ci): bind the Windows shard assertion to an executable command (#1185) |
| pr #1279 | CLOSED | COVERED | detached-child-console-windows | gh lane | fix(windows): eliminate console windows from proxy-internal identity & process lookups |
| pr #1268 | CLOSED | COVERED | detached-child-console-windows | gh lane | fix(windows): hide npm launcher proxy child |
| pr #1216 | MERGED | SEE 66ef8993f9 | REJECT:refactor prior - | merge commit | fix(windows): resolve the secret ACL principal from the effective token SID (#1149) |
| pr #1197 | MERGED | REJECT:repo-specific | - | gh lane | fix(codex,acl): routed reasoning-effort propagation (#1100) and a workable Windows ACL envelope (#11 |
| pr #1185 | CLOSED | REJECT:release-ci | - | gh lane | test(ci): bind Windows shard assertion to executable command |
| pr #1180 | CLOSED | COVERED | env-domain-principal | gh lane | fix(windows): grant secret ACLs to effective token SID |
| pr #1154 | MERGED | SEE 1fc24f0399 | REJECT:refactor prior - | merge commit | fix(probe): walk Windows service definition chains (Task Scheduler + WinSW) for ownership |
| pr #1132 | CLOSED | REJECT:repo-specific | - | gh lane | fix(windows): retry native-main ACL timeout once |
| pr #1097 | MERGED | SEE 742585554f | REJECT:refactor - | merge commit | docs(devlog): 260806 ten-item disposition sweep + #1090 CRLF external-provider regression test |
| pr #899 | MERGED | SEE 25c24774b4 | REJECT:refactor - | merge commit | ci: shard the dev lane on Linux and move Windows to the shipping boundary |
| pr #889 | CLOSED | REJECT:repo-specific | - | gh lane | fix(providers): Copilot mixed-wire routing, DeepSeek service_tier + reasoning replay, Claude 4.6/4.7 |
| pr #887 | CLOSED | COVERED | scheduler-registration-view-lags | gh lane | fix(windows): settle scheduler verification and record Bun runtime provenance |
| pr #868 | CLOSED | COVERED | scheduler-registration-view-lags | gh lane | fix(windows): settle scheduler registration verification |
| pr #867 | CLOSED | COVERED | scheduler-registration-view-lags | gh lane | [WRONG BRANCH] fix(windows): settle scheduler registration verification |
| pr #854 | CLOSED | REJECT:product-feature | - | gh lane | fix(claude): honor authoritative context windows in generated profiles |
| pr #840 | CLOSED | REJECT:repo-specific | - | gh lane | fix: release Windows ACL temp-path memos |
| pr #839 | CLOSED | REJECT:product-feature | - | gh lane | fix(providers): give Claude 4.6/4.7 their 1M context windows |
| pr #838 | MERGED | SEE 6a09cb7ab3 | REJECT:refactor prior - | merge commit | fix(update): recover Windows dashboard proxy after self-update |
| pr #813 | MERGED | SEE 7b6f4f4eca | REJECT:refactor - | merge commit | fix(storage): await Worker exit before isolate reclaim on Windows |
| pr #805 | MERGED | SEE b1f33ab8e1 | REJECT:refactor - | merge commit | fix(service): bake WinSW admin env and retry stop-path probes |
| pr #801 | MERGED | SEE 33caf33640 | REJECT:test-only - | merge commit | test(windows): retry one transient CIM enumeration timeout |
| pr #789 | CLOSED | REJECT:repo-specific | - | gh lane | fix(service): make Windows scheduler stop actually stop the proxy |
| pr #780 | MERGED | SEE 12eae74ec2 | REJECT:refactor - | merge commit | fix(service): make Windows scheduler stop actually stop the proxy |
| pr #771 | CLOSED | COVERED | run-registry-command-260-limit | gh lane | fix(tray): keep Windows Run command under 260 chars |
| pr #768 | CLOSED | REJECT:repo-specific | - | gh lane | fix(kiro): resolve Windows kiro-cli executable without PATH |
| pr #752 | CLOSED | NEW | bun-windows-child-inherits-listener (#75) | coordinator | fix(tray): isolate Windows tray host from proxy sockets |
| pr #736 | CLOSED | COVERED | localized-cli-output-parsing | gh lane | fix(service): make Windows scheduler status locale independent |
| pr #698 | MERGED | COVERED | redirected-ps-output-mojibake | gh lane | fix(windows): classify localized scheduler denial (#591) |
| pr #686 | MERGED | SEE b7c678c0d7 | DUP 341d4863a5 | merge commit | fix(windows): carry async ACL harden onto dig2-go (#645) |
| pr #675 | MERGED | SEE f708d2b551 | REJECT:no-windows-mechanism - | merge commit | fix(cursor): carry Windows bridge shell guidance onto dev2-go (#627) |
| pr #645 | MERGED | SEE 341d4863a5 | COVERED unlink-while-open-ebusy | merge commit | fix(windows): async ACL harden for response-state writes (#612) |
| pr #644 | CLOSED | REJECT:repo-specific | - | gh lane | fix(windows): follow active Codex home for tray listener |
| pr #641 | CLOSED | REJECT:repo-specific | - | gh lane | fix(service): compare Task Scheduler Arguments after XML decode |
| pr #627 | MERGED | SEE dcaede6e58 | DUP d44e567352 | merge commit | fix(cursor): steer Windows bridge shell away from PS 5.1 syntax loops |
| pr #614 | MERGED | SEE c48a6eee38 | REJECT:test-only prior - | merge commit | test(usage): give the rolling-file bound test room on Windows |
| pr #601 | MERGED | SEE d482086bf3 | REF icacls-inheritance-r-empty-dacl #76 | merge commit | fix(windows): grant owner ACE before ACL inheritance removal |
| pr #554 | MERGED | SEE 261abb7ff7 | COVERED unlink-while-open-ebusy | merge commit | Fix Windows memory observability for external retention |
| pr #505 | MERGED | SEE 9d1bb14606 | COVERED english-and-not-separator | merge commit | fix(cli): separate PowerShell recovery commands |
| pr #408 | MERGED | SEE ebf947ec57 | COVERED join-semicolon-splits-startprocess | merge commit | fix(service): retry Windows background install with UAC elevation |
| pr #362 | MERGED | SEE 61b18541f3 | REJECT:refactor - | merge commit | fix(tests): widen management-server suite timeouts for Windows full-suite load |
| pr #317 | MERGED | SEE 02b67b0303 | REJECT:refactor - | merge commit | fix(codex): classify monthly WHAM windows |
| pr #306 | MERGED | SEE dc52f1ffb3 | REJECT:refactor - | merge commit | feat(windows): add tray controls and restart-safety diagnostics |
| pr #219 | CLOSED | NEW | bun-windows-exit-code-truncation (#75) | coordinator | fix(winsw): detect sc.exe error 1060 under Bun truncation and localized output |
| pr #167 | CLOSED | COVERED | scheduled-console-host-allocates-console | gh lane | fix(windows): stop GUI update from stacking visible terminals |
| pr #157 | CLOSED | REJECT:repo-specific | - | gh lane | fix(windows): soft-fail icacls ACL harden so Kimi auth is not blocked |
| pr #155 | CLOSED | COVERED | detached-child-console-windows | gh lane | fix(windows): hide icacls during secret ACL hardening |
| pr #102 | MERGED | SEE 47072be35c | REJECT:refactor (prior) - | merge commit | fix: retry transient Windows atomic renames |
| pr #100 | MERGED | SEE 464fd7d43b | REJECT:refactor (prior) - | merge commit | test: stabilize Windows integration fixtures |
| pr #96 | MERGED | SEE 93fd0897fc | REJECT:refactor - | merge commit | fix: harden request and provider security (body limits, SSRF policy, Windows ACLs) |
| pr #9 | MERGED | SEE 34f1a00846 | REJECT:repo-specific - | merge commit | [codex] Fix Windows shim test |
| issue #9365 | OPEN | REJECT:release-ci | - | gh lane | Windows CI: codex-cli-update-windows-apply-outcomes intermittently refuses with windows_inspection_d |
| issue #9359 | OPEN | REJECT:repo-specific | - | gh lane | Windows Child: link add fails with child_restart_failed when an older proxy is running, then Home an |
| issue #9344 | OPEN | REJECT:repo-specific | - | gh lane | [Bug]: Antigravity CLI (ACP) loses relevant context in long Codex App conversations on Windows |
| issue #9340 | OPEN | REJECT:repo-specific | - | gh lane | Windows: Desktop refuses to start on an unused local port and offers no recovery guidance |
| issue #9273 | OPEN | REJECT:repo-specific | - | gh lane | [Bug][Windows][Critical] Web dashboard self-update breaks OpenCodex, leaves the proxy and background |
| issue #9270 | OPEN | REJECT:repo-specific | - | gh lane | [Bug][Windows] GUI/CLI update fails at the pre-update stop on every release on a slow, process-heavy |
| issue #9266 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] GUI/CLI update fails at the pre-update stop on every release on a slow, process-heavy |
| issue #9230 | OPEN | COVERED | windows-fast-pid-reuse | gh lane | [Bug][Windows] OpenCodex startup stalls after its recorded PID is reused by a system process |
| issue #9172 | CLOSED | REJECT:repo-specific | - | gh lane | Home offers an unsupported update for Windows npm Remote Link Children |
| issue #9098 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug] Windows Desktop observation rejects OpenCodex's context-management route |
| issue #9038 | OPEN | REJECT:repo-specific | - | gh lane | Windows: `ocx service start` throws WindowsSchtasksError when the task is missing, and `ocx service  |
| issue #9026 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: ocx stop impossible when WMI GetOwnerSid exceeds the 1 s per-call cap |
| issue #9001 | CLOSED | REJECT:no-windows-mechanism | same Bun fetch regression as PR 9002 | coordinator | Bundled Bun 1.4.x on Windows resets connections to Azure OpenAI and surfaces them as synthetic 429 s |
| issue #8998 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] `ocx link status` still returns 403 on a Hub with a non-loopback public listener (Win |
| issue #8972 | CLOSED | NEW | openssh-cmd-probe-trailing-quote (#75) | coordinator | Remote Link: Home-initiated enrollment of a Windows Child always fails with opaque 502 — WINDOWS_OS_ |
| issue #8960 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] ocx update wedges itself: admission budget counts orphaned teardown receipts with no  |
| issue #8947 | OPEN | REJECT:repo-specific | - | gh lane | [Bug][Windows] Remote Link relay verification times out and leaves a stale Child connection after Ho |
| issue #8938 | OPEN | REJECT:repo-specific | - | gh lane | [Bug]: Windows Desktop auto-update advances the GUI to 2.100.5 but leaves the npm-installed CLI and  |
| issue #8865 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows/WSL] Windows-absolute model_catalog_json breaks Codex Desktop WSL configuration loadin |
| issue #8863 | CLOSED | COVERED | localized-cli-output-parsing | gh lane | [Bug][Windows] zh-CN schtasks status makes ocx stop and ocx update fail closed inside the 1s manager |
| issue #8858 | OPEN | REJECT:repo-specific | - | gh lane | [Bug] Repeated native Sol HTTP 400 entries when using V2 plaintext (2.100.4 / Windows) |
| issue #8779 | CLOSED | SEE | issue#9001 | gh lane | [Bug][Windows] Anthropic OAuth repeatedly requires re-login on 2.100.3; Bun 1.4.4 connection resets  |
| issue #8697 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Closed IPv4 loopback ports time out, causing ownership-fence startup crash loops (2.1 |
| issue #8577 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Anthropic OAuth refresh requires re-login after local proxy connection refusal at sta |
| issue #8574 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Prolite weekly quota alternates between two seven-day windows without a conflict warning |
| issue #8524 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: ocx update leaves a permanent update-in-flight tombstone on Windows after an interrupted upda |
| issue #8361 | CLOSED | COVERED | unlink-while-open-ebusy | gh lane | [Bug] npm upgrade path: npm 11 skips bun postinstall, and Windows reinstall fails EBUSY while the se |
| issue #8358 | CLOSED | COVERED | readonly-destination-blocks-atomic-replace | gh lane | [Bug][Windows] Remote Link enrollment fails (EPERM) when `.codex/opencodex-catalog.json` is read-onl |
| issue #8336 | CLOSED | REJECT:repo-specific | - | gh lane | Use independent expected paths in Windows release contract test |
| issue #8318 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Desktop never starts the runtime when hostname is the machine's own Tailscale IP (ocx |
| issue #8262 | OPEN | REJECT:release-ci | - | gh lane | Windows hosted CI quarantine for 2.98.0 (overflow matrix, client-link-stop, CLI plan) |
| issue #8260 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Batched dev CI is red on Windows (overflow corpus timeouts, windows plan ledger, sync signal  |
| issue #8246 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Windows Desktop lacks a verified headless updater and MSI leaves old runtime serving |
| issue #7872 | CLOSED | REJECT:repo-specific | - | gh lane | [Tracking] #7648 follow-up: Windows updater availability findings and four review corrections |
| issue #7854 | CLOSED | REJECT:release-ci | - | gh lane | Windows CI: desktop-compatibility build probe PowerShell child times out at 10 s on hosted runners |
| issue #7834 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] atomicWriteFile never re-arms its icacls timeout memo, so one stall freezes that file |
| issue #7815 | CLOSED | REJECT:repo-specific | - | gh lane | Windows: writers under the config root can overlap the optional config-root ACL flight |
| issue #7810 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: some CLI tests fail on Windows workstations with a long TEMP path or a running local proxy |
| issue #7808 | CLOSED | COVERED | windows-rooted-path-current-drive | gh lane | [Bug]: Windows client path overrides accept drive-less rooted paths |
| issue #7772 | CLOSED | COVERED | redirected-ps-output-mojibake | gh lane | [Bug][Windows]: ocx service uninstall fails opaquely on an elevated scheduled task, and appends moji |
| issue #7771 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: desktop 2.92.0 stuck at taking-over when an npm package runtime runs under the Task  |
| issue #7737 | CLOSED | COVERED | kill-hits-one-pid-or-the-whole-tree | gh lane | [Bug][Windows]: npm update timeout leaves npm running and floods TAR_ENTRY_ERROR after stage cleanup |
| issue #7716 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Windows GUI DST child passes but its parent times out on Bun 1.4.4 |
| issue #7569 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: desktop-compatibility-trust real CurrentUser Root inspection can return unknown on a loaded W |
| issue #7547 | CLOSED | REJECT:repo-specific | - | gh lane | [Windows] service install still starts a cold PowerShell for the ACL principal lookup (follow-up to  |
| issue #7544 | CLOSED | COVERED | powershell-cold-module-autoload-timeout | gh lane | [Windows] ocx service install refuses: effective-account SID lookup times out on cold PowerShell sta |
| issue #7518 | CLOSED | COVERED | oss-native-arg-quoting | gh lane | [Bug][Windows]: .cmd-resolved CLIs lose empty-string args — qoder setting-sources swallows max-turns |
| issue #7515 | CLOSED | COVERED | unlink-while-open-ebusy | gh lane | [Bug][CI]: Windows fixture teardown exhausts the remove retry budget (EBUSY/EPERM) in two existing t |
| issue #7425 | CLOSED | REJECT:product-feature | - | gh lane | ocx sync overwrites user edits in ~/.codex/config.toml (default subagent, context windows, effort de |
| issue #7401 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: codex-shim-windows-revision round-4 identity bindings fail on Linux CI after #7397 |
| issue #7207 | OPEN | REJECT:repo-specific | - | gh lane | [Bug] Kaspersky Premium and VirusTotal detect "bun" is Trojan.Win32.PEF.pf.silent.77427742 [ v2.86 ] |
| issue #7092 | CLOSED | REJECT:product-feature | - | gh lane | Copilot long_context window reverts on restart: startup OAuth reconciliation deletes providers.githu |
| issue #7051 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: ocx system update check reports installer "source" / reason "source_checkout" on a Windows MS |
| issue #7000 | CLOSED | COVERED | unlink-while-open-ebusy | gh lane | [Bug][CI]: codex-quota-auto-refresh test cleanup hits EBUSY on a Windows shard |
| issue #6988 | CLOSED | REJECT:release-ci | - | gh lane | [Bug][CI]: web-search pacing deadline test fails on a loaded Windows shard (504 on reset replay) |
| issue #6923 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Credential-masking snapshot cache misses same-length store rewrites within mtime granularity  |
| issue #6854 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug] Windows Desktop terminal command reports machine-path-conflict when new terminals already sele |
| issue #6853 | CLOSED | REJECT:product-feature | - | gh lane | [Feature]: detect Desktop supervision on Windows so status, doctor and lifecycle commands defer to t |
| issue #6747 | CLOSED | REJECT:release-ci | - | gh lane | [Bug] Windows response spill ECAPACITY at 1 GiB yields continuation tombstones while memory remains  |
| issue #6740 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug] Intermittent pooled Codex upstream response.failed 502 surge after v2.80 install (Windows; tra |
| issue #6684 | CLOSED | SEE | 8d30945d50 | gh lane | [Bug][Windows] Pinned transport kills the upstream socket after the first response-body chunk — loca |
| issue #6671 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] live Bun 1.4.0 listener stalls health checks and escapes child-exit-only recovery on  |
| issue #6491 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: disabled scheduler task is reported as stale, then repair/restart refuses it as "not |
| issue #6473 | CLOSED | COVERED | unquoted-run-executable-path | gh lane | Windows Desktop Start at Login writes an unquoted executable path to HKCU Run |
| issue #6300 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: ocx update aborts "could not confirm proxy is stopped" when the tailnet health probe |
| issue #6290 | CLOSED | COVERED | cmd-date-parentheses-break-block | gh lane | [Bug][Windows] Service wrapper still aborts before launching bun when %DATE% contains parentheses (k |
| issue #6288 | CLOSED | SEE | 09cd45daa5 | gh lane | [Bug][Windows] Transactional ocx update staging fails ENOTDIR mkdir on unusable npm cache root (dang |
| issue #6237 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Windows standalone 2.71.0 service wrapper is rejected by the ownership probe |
| issue #6208 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: CPU-saturated host starves the NORMAL-priority proxy, so /healthz misses the 750 ms  |
| issue #6088 | CLOSED | COVERED | ps-quoted-path-is-expression | gh lane | [Bug]: SSH link mode fails as "ssh output was not valid UTF-8" when the remote's default shell is Po |
| issue #5913 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Service wrapper fails to restart when bun.exe is killed by external process (VPN/TUN  |
| issue #5864 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Windows junction-backed CODEX_HOME prevents Codex accounts from loading |
| issue #5833 | CLOSED | REJECT:repo-specific | - | gh lane | Start idle Codex 5-hour windows with a real new-session request instead of a synthetic warmup |
| issue #5755 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug] Claude Code accounts native Anthropic models (Sonnet, Opus) at 200k through `ocx claude`, desp |
| issue #5705 | CLOSED | REJECT:repo-specific | - | gh lane | Claude Code → Azure OpenAI: 400 Invalid 'user': string too long (metadata.user_id forwarded verbatim |
| issue #5635 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: WSL Desktop runtime discovery misses CODEX_HOME/bin/wsl/<hash>/codex when service PATH has no |
| issue #5624 | CLOSED | COVERED | unlink-while-open-ebusy | gh lane | [Bug][Windows] ocx update fails with ENOTDIR/errno mkdir during npm install -g; leftover .opencodex- |
| issue #5496 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] package_tree_changed guard fences /healthz, so ocx restart cannot discover the proxy  |
| issue #5093 | CLOSED | COVERED | cmd-date-parentheses-break-block | gh lane | [Bug][Windows] Service wrapper fails to parse on locales where %DATE% contains parentheses (e.g. ja- |
| issue #5004 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug] ocx start creates duplicate instances and hops ports on Windows instead of reusing or exiting |
| issue #4991 | CLOSED | REJECT:release-ci | - | gh lane | [Bug][CI]: Windows batch leg skips its nested live-lock regression under OCX_TEST_NO_QUEUE=1 |
| issue #4956 | CLOSED | REJECT:release-ci | - | gh lane | [Bug]: spawned Bun child processes stop producing output and never exit, on both macOS and Windows C |
| issue #4944 | CLOSED | REJECT:repo-specific | - | gh lane | opencode-go live rows silently materialize at the 128k context fallback: provider publishes no windo |
| issue #4914 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Windows `ocx service repair` prints success and failure (exit code 199) after a 2-minute elev |
| issue #4901 | CLOSED | REJECT:repo-specific | - | gh lane | Windows evidence runs dispatched from stale refs used a pre-#4876 ci.yml and reproduced its batch-se |
| issue #4789 | CLOSED | COVERED | unlink-while-open-ebusy | gh lane | [Bug]: the Windows removal retry budget is 2.5 seconds and is exceeded under shard load |
| issue #4779 | CLOSED | SEE | 22b22ae9cf | gh lane | [Bug][Windows]: elevated Task Scheduler staging is unreadable under alternate-credential UAC |
| issue #4762 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Test runner leaks thousands of TEMP directories and can trigger ProfSvc logon delays |
| issue #4718 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: ocx update aborts on pending shared teardown when paginated-history restore is refus |
| issue #4716 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: ocx update aborts on pending shared teardown when paginated-history restore is refus |
| issue #4692 | CLOSED | COVERED | createprocess-cmdline-32767 | gh lane | [Bug]: Elevated Task Scheduler re-registration exceeds command-line limit — ENAMETOOLONG (uv_spawn)  |
| issue #4691 | CLOSED | COVERED | schtasks-xml-output-encoding | gh lane | [Bug]: decodeSchtasksOutput UTF-8 fallback mangles GBK schtasks output on zh-CN Windows — service re |
| issue #4458 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Prompt probe misses Codex App runtime and base prompt source |
| issue #4442 | CLOSED | COVERED | canonicalize-verbatim-path | gh lane | [Bug]: Windows history manifest integrity check treats C:\\... and \\\\?\\C:\\... as different paths |
| issue #4425 | CLOSED | COVERED | schtasks-unscoped-logon-trigger | gh lane | Windows: non-elevated `ocx service install` fails because `LogonTrigger` omits `UserId` — "Access is |
| issue #4204 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Stale persisted CLI 0.135.0 strips max/ultra while Codex Desktop runs 0.153.4 |
| issue #4182 | CLOSED | COVERED | localized-cli-output-parsing | gh lane | Windows (non-English locales): fresh `ocx service install` never triggers the UAC elevated fallback  |
| issue #4032 | CLOSED | REJECT:repo-specific | - | gh lane | Chained clients (provider hub) drop per-model context windows the hub already serves — every routed  |
| issue #3661 | CLOSED | REJECT:repo-specific | - | gh lane | unreadable_encrypted_agent_task intermittently fails routed V2 subagent dispatch (strict recovery en |
| issue #3660 | CLOSED | REJECT:repo-specific | - | gh lane | unreadable_encrypted_agent_task in the field: MESSAGE-type follow-ups + recovery failures during cha |
| issue #3634 | CLOSED | REJECT:repo-specific | - | gh lane | Windows service BelowNormal priority causes Offline health timeouts under CPU contention |
| issue #3522 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Continuation spill failures accumulate behind healthy readiness after #3011 (observed |
| issue #3441 | CLOSED | REJECT:release-ci | - | gh lane | Windows CI: npm-global windows-latest intermittently cancels at the global install step |
| issue #3376 | CLOSED | REJECT:product-feature | - | gh lane | [Feature]: retain quota history and make reset windows a scheduling input (capacity estimation, rese |
| issue #3320 | CLOSED | COVERED | schtasks-xml-output-encoding | gh lane | Windows: v2.40.0 still misclassifies a valid scheduler task for non-ASCII account names |
| issue #3299 | CLOSED | REJECT:repo-specific | - | gh lane | test: provider-option E2E depends on public WebSocket and Windows ACL subprocesses |
| issue #3064 | CLOSED | COVERED | schtasks-xml-output-encoding | gh lane | Windows: `ocx service install` rolls back with a non-ASCII profile path |
| issue #3062 | CLOSED | COVERED | schtasks-xml-output-encoding | gh lane | Windows: fresh Task Scheduler service install rolls back when profile path contains non-ASCII charac |
| issue #3011 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] synchronous ACL hardening still stalls /healthz and poisons response spill writes aft |
| issue #3009 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: service repair can fail at 20s just before the proxy becomes healthy |
| issue #3008 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: dashboard update aborts after proxy stops when history restore exits non-zero |
| issue #2969 | CLOSED | REJECT:product-feature | - | gh lane | [Feature]: Activate Codex quota windows automatically per account |
| issue #2923 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Windows startup can run the 20 s schtasks fallback twice before listen |
| issue #2914 | CLOSED | COVERED | localized-cli-output-parsing | gh lane | Windows (zh-CN): ocx sync always refuses — localized schtasks output breaks the task-absence probe,  |
| issue #2896 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows][Codex App] Generated catalog keeps the pre-0.151 schema: shell_type pinned to shell_c |
| issue #2893 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug] Windows MDM policy keys (HKLM\\SOFTWARE\\Policies\\Claude) silently disable the Desktop 3P pro |
| issue #2885 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows][Zhipu] Bun 1.4.0 causes GLM-5.3 streams to fail with 502; the same OpenCodex 2.33 set |
| issue #2814 | CLOSED | COVERED | fsync-readonly-handle-eperm | gh lane | [Bug][Windows]: ocx sync coordinator adoption fsyncs a read-only handle (EPERM) |
| issue #2804 | CLOSED | SEE | 42b88dc939 | gh lane | bug(windows): tray icon exits after 3s and fails to launch detached host (ocx tray install) |
| issue #2800 | CLOSED | REJECT:repo-specific | - | gh lane | Windows: a second OpenCodex home can never pass admitCodexWrite once Task Scheduler holds opencodex- |
| issue #2605 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: cold Storage inspection blocks the proxy thread on large Codex SQLite logs |
| issue #2557 | CLOSED | REJECT:repo-specific | - | gh lane | Windows: --restart-desktop-app generates invalid PowerShell and misreports probe failure |
| issue #2499 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: v2 guidance catalog-state probe still costs ~7.5s per turn (the #1876 async fix remo |
| issue #2459 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Bare npm reinstall can leave a live proxy on a mixed old/new module graph |
| issue #2331 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Native-main owner permanently unavailable via a separate, hardcoded 8s PowerShell Win |
| issue #2292 | CLOSED | REJECT:repo-specific | - | gh lane | Windows: model picker stays stale after ocx sync --restart-codex until full desktop app restart |
| issue #2291 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows][Codex App Beta]: zero-byte coordinator blocks sync and obscures Desktop picker diagno |
| issue #2287 | CLOSED | REJECT:repo-specific | - | gh lane | Windows: bare ocx service on an already-installed service fails with WINDOWS_SCHTASKS_CREATE_ACCESS_ |
| issue #2152 | CLOSED | REJECT:release-ci | - | gh lane | [Bug][Windows]: six pre-existing CI shard failures (WP13 startup cost, symlink fixtures, Bun panic) |
| issue #2108 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: reboot leaves native-main gate stuck; GPT-only 503 until ocx restart |
| issue #2107 | CLOSED | REJECT:repo-specific | - | gh lane | [BUG] Codex requests continuously return 502 Bad Gateway after ocx service install in Windows 10 + W |
| issue #2039 | CLOSED | REJECT:repo-specific | - | gh lane | Windows service drops supervision when an existing proxy owns the port |
| issue #1942 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] ocx update is not transactional: a failed update deletes the working install with no  |
| issue #1933 | CLOSED | REJECT:repo-specific | - | gh lane | Windows tray: startup registration is foreign, stale, or points to missing package files |
| issue #1852 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: synchronous PowerShell app-server enumeration blocks /healthz and proxy traffic on v |
| issue #1849 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Failed ocx update leaves a file-less package skeleton; service wrapper restart-loops  |
| issue #1786 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: generated POSIX service files normalize CODEX_SQLITE_HOME but not CODEX_HOME on a Windows hos |
| issue #1589 | CLOSED | COVERED | bun-ps-windowstyle-argv | gh lane | [Bug] Windows PowerShell `-WindowStyle Hidden` causes EACLIDENTITY under Bun |
| issue #1588 | CLOSED | COVERED | bun-ps-windowstyle-argv | gh lane | [Bug] PowerShell `-WindowStyle Hidden` causes EACLIDENTITY when spawned by Bun on Windows |
| issue #1525 | CLOSED | REJECT:product-feature | - | gh lane | Feature: auto-detect Windows system proxy with smart fallback ("proxy": "auto") |
| issue #1454 | CLOSED | REJECT:repo-specific | - | gh lane | Windows: failed ocx service install leaves proxy stopped and Codex routing un-injected because teard |
| issue #1449 | CLOSED | REJECT:repo-specific | - | gh lane | ACL hardening Error - QEMU ARM64 Windows VM |
| issue #1409 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: manual opencode-go modelContextWindows entries are reset after update |
| issue #1401 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: History sync ignores CODEX_SQLITE_HOME in Windows Desktop + WSL split-home layout |
| issue #1400 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: WSL service state records ~/.codex instead of the runtime-detected Windows Codex home |
| issue #1399 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Slow live model discovery blocks proxy readiness and makes service start time out |
| issue #1354 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: transient code-mode-host process makes catalog staleness check return "unknown", emitting a f |
| issue #1296 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: a local Windows ACL hardening failure is returned to the client as `401 authentication_error` |
| issue #1278 | CLOSED | COVERED | windowstyle-hidden-vs-windowshide | gh lane | [Bug][Windows] Transient PowerShell console popup from proxy-internal identity lookup |
| issue #1236 | CLOSED | COVERED | detached-child-console-windows | gh lane | [Bug][Windows] Visible console window pops up when the proxy starts/restarts from a headless parent  |
| issue #1222 | CLOSED | COVERED | process-exit-fastfail-0xc0000409 | gh lane | [Bug] Windows proxy fast-fails with 0xC0000409 — needs v2.11+ crash diagnostics |
| issue #1191 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug] OpenCodex 2.10.2 falsely reports Codex resume history DB locked on Windows / Codex 0.146.0 |
| issue #1186 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug] OpenCodex 2.10.2 falsely reports Codex resume history DB locked on Windows / Codex 0.146.0 |
| issue #1156 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Native-main owner fails permanently closed when icacls is slow: 5s ACL-harden budget  |
| issue #1149 | CLOSED | COVERED | env-domain-principal | gh lane | [Bug][Windows] ACL hardening trusts USERDOMAIN and rejects workgroup local accounts |
| issue #1059 | CLOSED | REJECT:release-ci | - | gh lane | Windows test suite remains dispatch-only until full suite is green |
| issue #823 | CLOSED | REJECT:repo-specific | - | gh lane | [Research] Provider-specific post-reset activation to anchor quota windows |
| issue #764 | CLOSED | REJECT:repo-specific | - | gh lane | Windows scheduler backend: ocx service stop reports success without stopping the proxy, and the --na |
| issue #733 | CLOSED | SEE | c1ecbe1b54 | gh lane | [Bug][Windows]: tray host can retain inherited proxy socket handles and keep the old port bound afte |
| issue #727 | CLOSED | REJECT:release-ci | - | gh lane | windows-latest: storage-policy selection tests exceed Bun's 5s default timeout (6-8s on CI, 144ms lo |
| issue #722 | CLOSED | COVERED | schtasks-xml-output-encoding | gh lane | [Bug][Windows]: ocx 서비스 상태가 로컬화된 schtasks 출력을 UTF-8로 디코딩함 |
| issue #720 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows]: GUI npm update reports restart failure just before fallback becomes healthy |
| issue #718 | CLOSED | REJECT:repo-specific | - | gh lane | dev is red on ubuntu-latest and windows-latest: kiro-cli diagnostics tests hardcode the macOS locati |
| issue #717 | CLOSED | REJECT:release-ci | - | gh lane | CI: windows-latest test job cancelled at the 12-minute ceiling, reported as a failing check |
| issue #710 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Kiro login import misses Windows Kiro CLI token DB path |
| issue #708 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Windows Task Scheduler export causes false stale-service health result |
| issue #703 | CLOSED | REJECT:repo-specific | - | gh lane | port(go): Windows localized scheduler elevation recovery from #698 |
| issue #696 | CLOSED | COVERED | run-registry-command-260-limit | gh lane | Windows tray autostart Run entry exceeds 260-character limit and does not launch after sign-in |
| issue #685 | CLOSED | REJECT:repo-specific | - | gh lane | port(go): async Windows ACL harden for response-state (#645) |
| issue #612 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: synchronous Windows ACL hardening stalls the proxy on response-state writes |
| issue #608 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug] Windows: healthy scheduler task permanently reported stale — <Arguments> compared escaped vs.  |
| issue #604 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug] Cursor Auto repeats tool continuations on Windows PowerShell 5.1, causing excessive token usag |
| issue #596 | CLOSED | COVERED | icacls-inheritance-r-empty-dacl | gh lane | [Bug]: Windows ACL hardening can strand zero-ACE atomic temp files |
| issue #509 | CLOSED | REJECT:repo-specific | - | gh lane | Windows: memory growth is JS-heap-side — heapUsed peaked 5729MB vs RSS 3001MB, so the RSS-only watch |
| issue #499 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug][Windows] Stale responses-state atomic-write temp files accumulate indefinitely |
| issue #497 | CLOSED | REJECT:repo-specific | - | gh lane | ocx injects into `$CODEX_HOME` (Orca's runtime home on Windows), silently missing the ChatGPT app's  |
| issue #432 | CLOSED | REJECT:repo-specific | - | gh lane | fix(windows): startup safety falsely marks healthy scheduler service stale |
| issue #281 | CLOSED | COVERED | unlink-while-open-ebusy | gh lane | [Bug][Windows] Auto-update leaves proxy dead after npm EPERM on bun binary replacement |
| issue #216 | CLOSED | COVERED | sc-exe-error-on-stdout | gh lane | Windows (non-English / Bun): ocx service & ocx update abort — probeScmRegistration fails to detect E |
| issue #209 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Anthropic OAuth account is marked needsReauth after Windows reboot and models disappear |
| issue #199 | CLOSED | COVERED | localized-cli-output-parsing | gh lane | [Bug]: localized Windows `sc.exe` 1060 is misclassified as WinSW service conflict |
| issue #166 | CLOSED | REJECT:product-feature | - | gh lane | [Feature]: Windows에서 창 없는 백그라운드 서비스 실행 모드 |
| issue #165 | CLOSED | COVERED | detached-child-console-windows | gh lane | [Bug]: Windows 서비스 설치 시 콘솔 창이 표시되고, 창을 닫으면 프록시가 죽어 모든 모델 연결이 끊김 |
| issue #160 | CLOSED | REJECT:repo-specific | - | gh lane | [Bug]: Windows NTFS에서 ACL hardening이 5초 후 ETIMEDOUT으로 실패하며 파일시스템 미지원으로 오인 표시됨 |
| issue #63 | CLOSED | REJECT:product-feature | - | gh lane | Support Codex Desktop on Windows with WSL app-server mode |
| issue #41 | CLOSED | REJECT:repo-specific | - | gh lane | glm-5.2[1m] fails with upstream 400 "Unknown Model" (Z.AI code 1211) — bracketed 1M suffix forwarded |
| issue #31 | CLOSED | REJECT:repo-specific | - | gh lane | Windows segfault (Bun #32111): passthrough SSE relay crashes the proxy on client abort |
