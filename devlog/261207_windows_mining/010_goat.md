# goat coverage (261207 Windows mining)

One row per candidate commit. disposition: NEW <case> (case added this round), REF <case>
(commit appended to that case's refs), COVERED <case> (mechanism already owned and cited), REJECT:<reason>,
DUP <sha> (same patch-id as the named commit). decided-by: the lane chunk, patch-id, auto or coordinator.

Totals: 5229 rows; REJECT 4830, NEW 51, COVERED-NOT-CITED 9, REF 46, COVERED 95, DUP 198.

| sha | date | class | disposition | case / note | decided-by | subject |
|---|---|---|---|---|---|---|
| 000e5a28e4 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_01 | host projects: review round 4 fixes (owner lock is a POSIX fcntl record lock plus an in-process registry so a  |
| 000f2bc586 | 2026-10-19 | CODE | REJECT:release-ci | - | goat_01 | fix(ssh): a host with nothing installed gets the newest compatible published runtime (#456) |
| 00119f0400 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2: land P3-U computer use Always-allow & revoke hardening + C5-47 host wiring (squash of goat2_computer_us |
| 002815082a | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_lidge_setup_trace: hide setup output that passes a credential by flag or variable |
| 003f003f23 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2(acp,host): Antigravity fast DONE settlement/restart and Part 5 modular MCP ops |
| 0047e463a9 | 2026-11-29 | CODE | REJECT:ui-only | - | goat_01 | feat(web): needs-you inbox from v1 (gap G6, structure/71) — lifted v1 decision inbox (createDecisionInboxAtoms |
| 006c508664 | 2026-10-13 | CODE | REJECT:release-ci | - | goat_01 | chore(typecheck): bump tsc-rs to 0.6.0 (#19187) |
| 007848bd5a | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_01 | records(next2-N14): N14b, the 20:02 ruling verbatim; the relaxed restore, rule 3 before and after, two limits |
| 007bae6549 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_01 | ci: a quick run that selects relay tests runs them on a hosted runner with Docker (#2909) |
| 0080e80c00 | 2026-10-03 | CODE | REJECT:repo-specific | - | goat_01 | fix(server): editors appear once a slow discovery scan finishes (#13917) |
| 008ac5c3e5 | 2026-04-13 | CODE | REJECT:no-windows-mechanism | - | goat_01 | Cache provider status and gate desktop startup (#1962) |
| 00a7a2bebd | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2: fix live-QA P0s (goat_run auto-allow & identity, FullAccess CUA admission, approval dock buttons, setti |
| 00bb0cf8aa | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_01 | records(M3): device session 2, O24 sweep, D8 and run 1836 quoted |
| 00bb52495e | 2026-12-05 | CODE | REJECT:test-only | - | goat_01 | goat2_win_forge_acp_tests: the agy resolution test names its Windows file agy.CMD, the PATHEXT spelling the lo |
| 00cdf41899 | 2026-02-26 | CODE | REJECT:no-windows-mechanism | - | goat_01 | Harden server async error handling with typed Effect errors |
| 00d6109cbb | 2026-09-06 | CODE | REJECT:ui-only | - | goat_01 | chore(web): remove usage limits demo fixtures (#10330) |
| 00d8e79078 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(server): Linux servers check the computer use helper bundle before running it (#2188) |
| 00eb8f6183 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(settings): symlinked settings files stay linked when saved (#15009) |
| 00eeb71ef7 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(server,antigravity,mcp): Antigravity ToS compliance, MCP exclusivity, and connection/response hardening (# |
| 00f24bf0cd | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_01 | cxc/grok-dual-auth-r2: Feature: Grok dual auth (API key + xAI OAuth) cleanly rebased onto e21729e70ea preservi |
| 00fe3d2af8 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(desktop,web): address Opus 5.5 R1 SnapShot review findings (P1-1, P2-1/3/4/5, P3s) |
| 00ff069907 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_01 | feat(web,mobile): one switch sets up computer use; details fold under Advanced (#1427) |
| 0115e072db | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_01 | perf(screen): screen cells skip the child start, keep declarations, and turns with screen code drop the driver |
| 0133d9582c | 2026-02-11 | CODE | REJECT:product-feature | - | goat_01 | Improve terminal resizing and perf |
| 013933123c | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(host/worktree): review round 4 - key header cut inside its line fails closed, git error details redacted,  |
| 013a95cd0f | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_cl_1500_clone_cleanup_scope: clones stage in a private dir and publish atomically (CORE-P5-CLONE-CLEANUP |
| 01407a6d8a | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_01 | docs(chase): finish U59 gate record |
| 01648d6ad1 | 2026-12-05 | CODE | REJECT:test-only | - | goat_01 | goat2_win_mcp_keys: owner_acl real-folder test starts from Pinned::create (Windows CI probe) |
| 0173ebee9c | 2026-10-29 | CODE | REJECT:ui-only | - | goat_01 | feat(preview): popups belong to the agent that opened them, point drag and wheel, and a one-frame element clic |
| 0175cb1574 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_01 | no-pre-exec: off Linux the sandbox policy is a mode-0 unlinked POSIX shm object (review: a mode-0 file can be  |
| 0196e8c1b5 | 2026-11-17 | CODE | REJECT:refactor | - | goat_01 | refactor(server): move nextRunOrdinal and nextQueuedRun into QueuedRunOrder |
| 019b943718 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_01 | feat(contracts): short thread and task descriptions, long guidance in guide (#1013) |
| 019f9f2009 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_01 | docs(chase): record U27 review r2 fixes |
| 01a71d0f6c | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_01 | docs(chase): record K8 integration re-merge |
| 01b52efb59 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2(host,contracts,pen): rebase sidecar + JWT revocation/owner-lineage onto goat2 with separated X-GOAT-Revo |
| 01ba62d570 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_p6_fleet_usage S2 r1 fixes: Usage page clock ticks every 30 s so readings grey after five minutes withou |
| 01cf058eca | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_01 | feat(provider-core): teach computer use agents to batch known steps (#2006) |
| 01df19e57b | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_01 | perf(mobile,server,client-runtime): bottom-3-turn mobile tail, zero-jump anchoring, and sync catch-up coalesci |
| 01e4fc30de | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_01 | cxc/d-host-x-handoff-remote-cua: Wave D Host & Contracts Wiring (X-P0-1/C-P0-1, sole CONTRACTS slice): real ha |
| 01f3e50eca | 2026-09-04 | CODE | REJECT:repo-specific | - | goat_01 | fix(server): unblock OpenCode approvals and stop (#9653) |
| 020e2e2067 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_01 | no-pre-exec R3-d: review R3 P2s: LaunchStatus retries an interrupted poll and reports other poll errors; no un |
| 020f96895d | 2026-10-28 | CODE | REJECT:repo-specific | - | goat_01 | fix(ssh): keep Windows host probes within the SSH timeout and clean up timed-out remote scripts (#1857) |
| 021d4cc526 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_fleet_memory_pressure_os: review: read the cgroup mount root too (containers with their own cgroup names |
| 022aa27d17 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_01 | contracts(P9): provider program, running programs, version/compatibility advisory, update state, update/cancel |
| 0237ea6fcb | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2(mobile,client-runtime): Wave B-1b 30-host <=2-socket transport, <100ms progressive boot, and dev-design  |
| 023f469cf6 | 2026-10-23 | CODE | REJECT:refactor | - | goat_01 | refactor(server): memory store types, codecs and service shape move into store/ (#821) |
| 02511156b0 | 2026-11-16 | CODE | REJECT:repo-specific | - | goat_01 | chore(chase): upstream catch-up cycle 261114, combined (T3 Code through 93cbca3fcbd) (#3397) |
| 025348f5a6 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_pen2: R-A: Pen protocol specs rewritten clean-room from our code, tests and vectors (Jun 2026-12-01, git |
| 0267cc6080 | 2026-12-06 | CODE | NEW | windows-openssh-profile-home #74 | coordinator | goat2_win_ssh_profile_home: every ssh path on Windows uses the profile folder Windows OpenSSH reads (ProfileLi |
| 026f8a2d53 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(terminal): keep herdr-core's macOS privacy grant across updates (#4135) |
| 0276e2e511 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_host_card_order: live cards reach every cards subscriber in cardSeq order: one forwarder per host relays |
| 02808b6c0c | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_contracts_c540: C5-40 subagent detail (G25 2C): TurnItemBody::Subagent childSessionId?/model?/durationMs |
| 0287bf6f1c | 2026-11-13 | CODE | REJECT:test-only | - | goat_01 | test(pen): copy a running node's identity and mesh under its state lock (#3129) |
| 028ed7b816 | 2026-11-19 | CODE | REJECT:repo-specific | - | goat_01 | fix(server): use junction-safe removal for owned worktree rollback |
| 028f0c0a56 | 2026-11-15 | CODE | REJECT:test-only | - | goat_01 | test(server): move the Codex installation test harness into a testkit |
| 02a0063721 | 2026-11-22 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(goat-bot): re-check trigger authority at worker release and keep upgraded windows (#3799) |
| 02a7db89b2 | 2026-10-29 | CODE | REJECT:product-feature | - | goat_01 | fix(screen): screen.app launches a closed or windowless app and binds its first window (#2153) |
| 02a969137a | 2026-11-03 | CODE | REJECT:release-ci | - | goat_01 | Deploy apps/marketing from 2e1b3963ed49225d27d1b27646351526f23724cd |
| 02aa563ce9 | 2026-11-29 | CODE | REJECT:ui-only | - | goat_01 | feat(web): thread composer from v1 (gap G5) — v1 ChatComposer frame and footer (ComposerSurface, ComposerAttac |
| 02ad601ba1 | 2026-11-29 | CODE | REJECT:ui-only | - | goat_01 | fix(web): sidebar review on 76b6f27 — unread rows show no blue dot, a bold title instead (O-4); a launcher who |
| 02d710bb74 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_01 | docs(chase): record U52 progress |
| 02d774039e | 2026-10-15 | CODE | REJECT:test-only | - | goat_01 | test(memory): update lifecycle registry and live bootstrap fixtures |
| 02d8b27d28 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_desktop_basics: G6 S1 wake: desktop powerMonitor suspend/resume/unlock -> goat2:system-wake (v1 DesktopS |
| 02e830e211 | 2026-12-03 | CODE | REJECT:product-feature | - | goat_01 | Claude: add independent skill discovery |
| 02ee3e7fe7 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(memory): publish Cursor sandbox refusals to routing |
| 03051850f4 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_w2_ipad_3d_parity: TS: restore iPad Pro + Magic Keyboard + iPhone Duo + Android Fold 3D models & viewpor |
| 03053d9ee0 | 2026-03-04 | CODE | REJECT:no-windows-mechanism | - | goat_01 | Add runtime mode tracking across provider orchestration pipeline |
| 03089d2aa3 | 2026-11-14 | CODE | REJECT:test-only | - | goat_01 | test(shared): cover direct grant choices in composer |
| 030974b89f | 2026-12-06 | CODE | REJECT:ui-only | - | goat_01 | feat(web): M5 Remote MCP Connect Band 3 + M6 Hosted Browser Workspace UI, SRI & deploy workflow |
| 0311b00d41 | 2026-11-18 | CODE | REJECT:release-ci | - | goat_01 | fix(ci): run the Windows archive installer suite |
| 03436c869a | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_01 | feat(host): worktree card wiring - start_thread workspace strategy, preparation before the first run (prefligh |
| 035770858d | 2026-11-18 | CODE | REJECT:refactor | - | goat_01 | refactor(contracts): move the pull request watch sync command out of orchestrationV2.ts |
| 038ada9cdf | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix: dev typecheck passes again across the repository (#1994) |
| 03910fc1d9 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(server): encode POSIX setup scripts (row #154, 83a276dfdd6) |
| 03950089ff | 2026-09-17 | CODE | REJECT:ui-only | - | goat_01 | feat(web): pull request files can be marked as viewed (#7721) |
| 0395bf93e2 | 2026-10-18 | CODE | REJECT:repo-specific | - | goat_01 | fix(relay): resolve cloudflared using the hydrated PATH (#19444) |
| 03ac1f0cd9 | 2026-07-07 | CODE | REJECT:release-ci | - | goat_01 | fix(release): stage pnpm 11 allowBuilds for desktop installs (#3781) |
| 03ad00b694 | 2026-12-03 | DOCS | REJECT:docs-only | - | goat_01 | goat2_backlog_docs: docs: backlog P0-P5 (open bugs, fix-forward items, proposals) by category (squash of goat2 |
| 03b140c40a | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_01 | feat(providers): cloud providers link to the local sign-in automatically (#246) |
| 03b2105281 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(server): prevent busy terminals from starving history persistence (#17181) |
| 03b41c13c0 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_01 | Gather isolated git generation context |
| 03bd839554 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | goat_01 | perf(desktop): reuse the prepared shell environment in the local backend (#17384) |
| 03c6685097 | 2026-03-01 | CODE | REJECT:no-windows-mechanism | - | goat_01 | kewl |
| 03ea133461 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_01 | feat(server): Codex app-server can run outside the GOAT server process (#2430) |
| 03ecb78fef | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_01 | perf(ssh): a deferred refresh or a contended lock no longer costs a reconnect an extra remote command (#454) |
| 03f2d06073 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(server): refuse Antigravity runtimes below 1.5 (#38970) |
| 03fe16a983 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix: ~/ file links open in the file panel for projects outside the home folder (#20950) |
| 04298962be | 2026-03-29 | CODE | REJECT:no-windows-mechanism | - | goat_01 | Fix server fallback to direct fd read on /proc/self/fd failure (#1488) |
| 0433b13dc4 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_01 | goat2_win_ssh_real_openssh: lane doc records the parked P1 (HOME vs Windows profile) and the proposed FOLDERID |
| 0442f5bfcc | 2026-10-10 | CODE | REJECT:ui-only | - | goat_01 | fix(web): use server metadata for file chip icons (#17923) |
| 046ad58ac7 | 2026-12-05 | CODE | REJECT:release-ci | - | goat_01 | goat2_release_linux_cua_fallback: Linux release legs ship no cua-driver until a glibc 2.28 build exists |
| 0477e43092 | 2026-11-18 | CODE | REJECT:test-only | - | goat_01 | test(client-runtime): move the executeAtomQuery cases to their own file |
| 04865a1875 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_mcp_coding: data folder is private through any workspace that holds it; content search refused there; na |
| 049aa40cfe | 2026-11-30 | DOCS | REJECT:docs-only | - | goat_01 | 20_data: merge-back receipts in the mcp-keys store (P5-K d915ba6) |
| 04a0732ae0 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(devlog): scan.sh reads goat_* tool names from the agent surface registry |
| 04acada133 | 2026-11-16 | CODE | REJECT:refactor | - | goat_01 | refactor(server): move the scheduled task webhook URL text into scheduledTaskWebhookUrl |
| 04ad17425a | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(server): opening a long thread no longer blocks the server for a second (#17029) |
| 04bc6100dc | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(files): hide frontmatter and find hyphenated PDF words (chase 261028 B36) (#1939) |
| 04d048cd73 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_fleet_health_routes_desk2: provider route health: ProviderRouteHealth contract + optional host_status.pr |
| 04d196b8bd | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_01 | feat(live-view): S2 host browser live frames, CUA no-wildcard tightening, and GOAT2_MOBILE_LIVE_VIEW switch |
| 04d22e608d | 2026-11-19 | CODE | REJECT:test-only | - | goat_01 | test(web): the GOAT Bot sync fixture registry has the Pen live set method |
| 04df98db4c | 2026-08-24 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(server): honor auto-accept edits for the OpenCode provider (#7100) |
| 04efa7907e | 2026-09-01 | CODE | REJECT:product-feature | - | goat_01 | feat(cli): open projects in the running desktop app (#8824) |
| 0512e3fdb0 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_01 | records(N14): round 3 pushed at db856aaa01 |
| 05257cd79d | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_mcp_coding: cover handoff and decision registry contracts |
| 053f9f4e49 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(pen): bound invite follow-ups from the #3120, #3121 and #3122 reviews (#3125) |
| 0544455e35 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(provider-core): Vite+ system_first shims update the install they run |
| 054e9fb72b | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_mobile_data: M-B S1+S2a+S2b: phone speaks GOAT 2 frames on Pen routes (phone_hello first + env-id check, |
| 05696c636e | 2026-10-20 | CODE | REJECT:test-only | - | goat_01 | test: delete 11k low-signal tests so CI runs faster and flakes less (#22557) |
| 0572cf3456 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_neon_w4_skills_mcp_core: Wave 4-3 Slice 1: GlobalSkills inventory/frontmatter/symlink-safe remove, exter |
| 058a6eca48 | 2026-11-16 | CODE | REJECT:ui-only | - | goat_01 | fix(web): PowerPoint previews draw slide text with the right fonts (upstream 6464729c56) |
| 0599b4ae06 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_01 | docs(chase): next3 K2 quotes run 1817, mirrored rule 3 hunk, move-out claims |
| 05ad901e49 | 2026-10-19 | CODE | REJECT:refactor | - | goat_01 | refactor(provider): trace adapter operations without per-chunk spans (#21992) |
| 05bf0b0a14 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_01 | mcp: the router asks the host for its keyed store on every keyed call, so a store the host reopens is used |
| 05c0d099fb | 2026-10-26 | MERGE | REJECT:no-windows-mechanism | - | goat_01 | Merge pull request #1718 from goat-si/fix/cua-driver-0.37.0-goat.3 |
| 05f2845e5d | 2026-10-24 | CODE | REJECT:docs-only | - | goat_01 | docs(computer-use): ADR-0023 and design for the signed GOAT Computer Use helper (#1184) |
| 05fb66bd0d | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_01 | mobile(live-view): S2+S4-Browser phone live view & interactive takeover over Pen |
| 060647f995 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(screen): refuse screen.menuBarExtras() before dispatch until driver pin and test drag conflicts (#2161) |
| 060c576f89 | 2026-09-08 | CODE | REJECT:refactor | - | goat_01 | refactor(server): classify provider exports (#10278) |
| 0619e68c2e | 2026-11-30 | CODE | REJECT:product-feature | - | goat_01 | goat2_neon_generate_text: feat(engines): implement generate_text for remaining 9 local providers (Claude, Curs |
| 061f268fe2 | 2026-12-05 | CODE | REJECT:product-feature | - | goat_01 | feat(ssh): prepare native Windows OpenSSH hosts through PowerShell |
| 06273b3440 | 2026-10-12 | CODE | REJECT:repo-specific | - | goat_01 | fix(ssh): refuse broad folders as remote thread workspaces |
| 062b64b377 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(server): serialize owned snapshot mutations and classify ancestor drift |
| 0630c5b15c | 2026-11-19 | CODE | REJECT:release-ci | - | goat_01 | Deploy apps/marketing from 6bc69b3e4b6057f560205d0a85cbda244b4c8216 |
| 06336460c9 | 2026-09-03 | CODE | REJECT:product-feature | - | goat_01 | feat(providers): add Google Antigravity via the official ACP agent (#9348) |
| 0647fc9100 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_01 | goat2_spawn_cloexec_docs1: docs-only: lane doc after spawn_cloexec slices 1-11 landed (landed shas, 86 sites i |
| 06642c31fd | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_01 | chore(chase): squash U26 Pi extensions, sessions and generation (1/2) |
| 066f84e4bc | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_pen_connection_path_join slice 3: Part 10 #2b join with a six-digit code on both screens, no account and |
| 0678e4e23d | 2026-10-07 | CODE | REJECT:product-feature | - | goat_01 | feat(desktop): install the t3 command from Settings (#16683) |
| 067ff907f9 | 2026-10-19 | CODE | REJECT:ui-only | - | goat_01 | fix(web): expand file-change rows to inline diffs; fix empty SSH diff panel (#478) |
| 06bb8fd375 | 2026-10-19 | CODE | REJECT:test-only | - | goat_01 | test(ssh): prove a stalled git fetch over SSH fails on keepalive, not the transfer cap (#408) |
| 06c210c919 | 2026-12-01 | CODE | REJECT:product-feature | - | goat_01 | goat2_lifecycle2: R-L2 S8: Windows Task Scheduler backend for goat2-host service install/status/restart/uninst |
| 06c8fef302 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_01 | Handle registry post-settle wakes |
| 06d372df30 | 2026-10-14 | DOCS | REJECT:docs-only | - | goat_01 | docs(user): list Windows among SSH host requirements |
| 06dd9993b6 | 2026-08-15 | CODE | REJECT:ui-only | - | goat_01 | fix(web): reserve sibling column width when resizing the right panel (#6279) |
| 06de59b3d6 | 2026-09-13 | CODE | REJECT:release-ci | - | goat_01 | build(server): make the CLI bundle loadable as a Node single-executable (#11316) |
| 06e44e1fb3 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(server): Codex turns use the configured reasoning summary instead of forcing detailed |
| 06e627448b | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | goat_01 | feat(server): T3 MCP tools take explicit thread and project targets (#15219) |
| 06ec99bb32 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_01 | chore(chase): record lane N1 review round 1 fixes ready at 232e473f33 |
| 06fa188c69 | 2026-11-15 | CODE | COVERED-NOT-CITED | file-url-pathname-drive-slash (REF dropped on verification: Changes web route pathname matching, not file URL  | coordinator | chore(chase): port 42 upstream web shell fixes through 93cbca3fcbd (#3306) |
| 0701f7b0f3 | 2026-11-30 | CODE | REF | reserved-dos-device-names #76 | coordinator | goat2_worktree: P5-W gate slice: host worktree module (git worktree add/list/remove under a creation lock, man |
| 070941cae0 | 2026-10-11 | CODE | REJECT:test-only | - | goat_01 | test(ssh): give node-mode launch tests their own pick port |
| 070c984970 | 2026-12-01 | CODE | REJECT:ui-only | - | goat_01 | goat2(web): compact RailAccountMenu popover and Cmd+, settings shortcut |
| 071a5691e4 | 2026-11-29 | CODE | REJECT:ui-only | - | goat_01 | feat(web): thread timeline from v1 (owner 2026-11-29) — v1 MessagesTimeline mounted with ChatMarkdown (tables, |
| 07263c8de0 | 2026-11-04 | CODE | REJECT:release-ci | - | goat_01 | fix(desktop): macOS x64 and Windows nightly packaging works with prepared server bytecode (#2544) |
| 073654cb38 | 2026-10-25 | CODE | REJECT:docs-only | - | goat_01 | docs(chase): track the Cua Driver fork as a second upstream axis (#1609) |
| 0739a3b7b1 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_01 | Screen cell: own intrinsics, conservative outcomes, ready handshake |
| 073b42e5c0 | 2026-12-04 | CODE | REF | reserved-dos-device-names #76 | coordinator | goat2_salvage_w2h_desktop: salvage W2-H desktop sessions/downloads (multi-profile/incognito, loopback-only cer |
| 073eb389d3 | 2026-05-08 | CODE | REJECT:release-ci | - | goat_01 | [codex] Fix Windows release signing setup (#2606) |
| 074d3e0ebb | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_01 | cua(helper-swift,privacy,manifest): fix fd-3 confirmHidden, unify PRIVATE_MODE default, sync 43 excluded apps  |
| 07549200dc | 2026-09-13 | CODE | REJECT:product-feature | - | goat_01 | feat(desktop): run the WSL backend from the Linux CLI archive (#11511) |
| 0755f98401 | 2026-10-21 | CODE | REJECT:refactor | - | goat_01 | refactor(web): the prompt stash lives in useComposerStash (#23046) |
| 075a86e3b0 | 2026-09-06 | CODE | REJECT:ui-only | - | goat_01 | feat(marketing): add a nightly channel to the download page (#10408) |
| 075aceccc0 | 2026-11-20 | CODE | REJECT:repo-specific | - | goat_01 | fix(wsl): distinguish default environment labels |
| 0763a35fbc | 2026-03-07 | CODE | REJECT:no-windows-mechanism | - | goat_01 | Fix `bun run dev:desktop` from not terminating properly on SIGINT/SIGTERM/SIGHUP (#305) |
| 076a6c5c49 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(server): Linux window screenshots hold only that window, or are refused (#1335) |
| 076b4ccc26 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_win_mcp_keys: unreadable-store test detects the deny with the store's own open |
| 076d1d25af | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(screen): add missing brain_deadline: None in Windows sandbox CellRequest initializers |
| 077afe78a0 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(cua): dev checkouts expect the one dev Computer Use helper id (#1815) |
| 077e48d6d1 | 2026-11-18 | CODE | REJECT:refactor | - | goat_01 | refactor(web): move the plan follow-up restore out of ChatView.logic |
| 0788c31314 | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_01 | Record registry wake provenance and remaining gap |
| 078a675924 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_01 | docs(chase): record the two F3579 follow-ups |
| 0793dd3a0c | 2026-11-16 | CODE | REJECT:release-ci | - | goat_01 | chore(deps): upgrade Effect to 4.1.2 and alchemy to beta.85 (port of upstream 57cd05904d) |
| 0798b86fa7 | 2026-11-13 | CODE | REJECT:ui-only | - | goat_01 | fix(mobile): avoid blockquote overlay (U36 #40 e4f066da213) |
| 07aaf37fd4 | 2026-03-03 | CODE | REJECT:no-windows-mechanism | - | goat_01 | Prevent desktop dev Electron process leaks during restarts |
| 07ab1c7257 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_hot_0b_peer: move ws::peer protocol types and OverflowTrigger into goat2-host-peer |
| 07b7c31076 | 2026-11-01 | CODE | REJECT:test-only | - | goat_01 | test(cua): assert display probe shape |
| 07bbb9e7c3 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_agents_view: P3-A agents list: v1 1-3 rows, summary/expanded list and composer chip, Agents tab (virtual |
| 07e142f6ea | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | goat_01 | feat(server): Codex threads can each run in their own app-server (#2513) |
| 07eb54c5af | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(connection): reconnect promptly after the laptop wakes |
| 07f89a8663 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_01 | perf(host,client-runtime,mobile): compact 3-turn mobile tail, batched single-pass replay, and zero-jump anchor |
| 080f579766 | 2026-10-27 | CODE | REJECT:product-feature | - | goat_01 | feat(desktop): menu-bar and tray menu, and close to tray on Windows and Linux (#1800) |
| 08185494b6 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_engine_acp-install-etxtbsy: P2-B registry installs: files written in-process (raw download, zip) are clo |
| 082358f9ef | 2026-09-01 | CODE | REJECT:release-ci | - | goat_01 | fix(desktop): check artifact build prerequisites (#8975) |
| 0828148b09 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_hot_w2_mesh: PART_HOT Wave 2 W2-mesh, Pen mesh glue into goat2-host-mesh (layer 3) |
| 082e6ea521 | 2026-08-25 | CODE | REJECT:ui-only | - | goat_01 | feat(web): reveal chat file chips in the system file manager (#7140) |
| 082fe43c23 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_01 | docs(chase): record U34 dictation lane |
| 0831a6fc33 | 2026-11-20 | CODE | REJECT:refactor | - | goat_01 | refactor(shared): narrow the final npm shim line |
| 083cc11bc0 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_01 | records(K10): rule IV guard run, 01:14:39 and 01:17:54 rulings |
| 0844ac9e26 | 2026-12-06 | CODE | REF | unlink-while-open-ebusy #76 | coordinator | fix(host): bound search queries, heal host_log rotation, harden HcClient handshake/buffers |
| 0854719f1b | 2026-10-19 | CODE | REJECT:ui-only | - | goat_01 | fix(web): hide the empty reset badge on unstarted limit windows (#18579) |
| 086348793e | 2026-12-01 | CODE | REF | file-symlink-needs-privilege #68 | coordinator | P2-B antigravity skills: link ~/.gemini rules and skills into the isolated profile (v1 linkAntigravityUserSkil |
| 0869869696 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(desktop): preview tabs can be read again and agent cursor tools answer (#1807) |
| 08731d2186 | 2026-11-11 | CODE | REJECT:release-ci | - | goat_01 | Deploy apps/marketing from 28e5f7243d5c6c74c4e4748a9ae4cdc235c72de3 |
| 0878d3f4d4 | 2026-10-19 | CODE | REJECT:refactor | - | goat_01 | refactor(provider): trace provider runtime operations (#21991) |
| 087cfb8ae2 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(cursor): discover symlinked skills as package boundaries (#9420) |
| 08859ca628 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(opencode): revoke stale scoped grants after partial permission refresh |
| 0891a77c1d | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2(web,thread-store,memory,host): fix V8 snapshot leak, zstd recovery scan, SQLite WAL hygiene, and Wave B- |
| 08993a5ec8 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | goat_01 | Regenerate Codex reset credit protocol bindings (#4173) |
| 08aad594f0 | 2026-09-01 | CODE | REJECT:refactor | - | goat_01 | chore: delete dead code, unused deps, and duplicate helpers (#9129) |
| 08b43f01af | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_01 | goat2_p10_owner_host_deskA: goat2_p10_owner_host: Part 10 owner name + machine name: Pen status carries owner  |
| 08c08dddea | 2026-12-05 | CODE | REJECT:test-only | - | goat_01 | t31 goat2_win_service_tests@d96acc4079d |
| 08ccc61a4e | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_01 | docs(chase): record K12 review fixes and gate results |
| 08d7337b76 | 2026-11-27 | CODE | REJECT:ui-only | - | goat_01 | fix(web): localize settings and Fleet controls (#3966) |
| 08dbf834d9 | 2026-10-20 | CODE | REJECT:test-only | - | goat_01 | test: warn on polling loops in tests and make adapter test harnesses event-driven (#22565) |
| 08e6d4cfbf | 2026-04-29 | CODE | REJECT:no-windows-mechanism | - | goat_01 | feat: Multi-Provider support (#2277) |
| 08fb33f2a8 | 2026-11-14 | CODE | REJECT:repo-specific | - | goat_01 | chore(chase): port 43 upstream VCS and workspace fixes through 93cbca3fcbd (#3218) |
| 0905922875 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_01 | fix(desktop): Settings opens while the separate preview window has focus (#36747) |
| 091f5ce84b | 2026-10-22 | CODE | REJECT:product-feature | - | goat_01 | feat(hub): join Windows devices as OpenCodex Hub clients (#742) |
| 092d31afe5 | 2026-11-18 | CODE | REJECT:refactor | - | goat_01 | refactor(server): move the boot service errors to bootServiceErrors.ts |
| 09380437a2 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_02 | PC: feed Codex and Claude slash commands to composers |
| 0951153761 | 2026-10-11 | CODE | REJECT:test-only | - | goat_02 | test(ssh): split tunnel tests into parallel files |
| 095d66b3cb | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2(desktop,host,contracts): address pre-merge review findings for tray computer-use scope, scheduled task r |
| 096c5f6af6 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(antigravity): managed installs update to Google's verified native CLI |
| 096d380b68 | 2026-12-05 | CODE | REJECT:test-only | - | goat_02 | goat2-engine-claude test: canonicalize the workspace-probe scratch root (getcwd resolves a symlinked ~/.cache/ |
| 0978ac63c7 | 2026-10-29 | CODE | REJECT:ui-only | - | goat_02 | fix(server): agent cursor moves to the element a screen_run desktop action targets (#2112) |
| 0988d3ee41 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2(host,desktop): Wave C-1 Team-ID U9ATA49N28 pin, auto-updater core wiring, and remote update-storm guards |
| 098dd18df9 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_server_release_key: the server archive ships the release public key beside goat2-host |
| 099ab452c9 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_mcp_coding: add signed operation handles |
| 09a4ee81e2 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_computer_use: P3-U slice 5b: computer use engine adds launch_app with bind (only the approved bundle_id  |
| 09aac71563 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(web): first-run welcome wizard with agent setup and project import (#5362) |
| 09d595aa99 | 2026-11-29 | CODE | COVERED | path-case-sensitive-map | goat_02 | host projects: review round 2 fixes (a change applied without a durable folder sync returns NotDurable while m |
| 09d6a64627 | 2026-10-27 | DOCS | REJECT:docs-only | - | goat_02 | docs(cua): describe computer use approval as a 5 to 120 minute lease (#1814) |
| 09f82adc3f | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_02 | chore(chase): next2 CF1 record quotes the 10:24 rule 3 authorisation |
| 0a09485842 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_p7_host_events S2: stall watchdog surfaced to the person (20 min, one notice per quiet stretch, Wait) |
| 0a12333448 | 2026-03-04 | CODE | REJECT:repo-specific | - | goat_02 | Fix Codex process spawning and health checks on Windows |
| 0a17fc56cb | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): next3 K2 plan (PR links and the Code tab) |
| 0a203c585e | 2026-10-11 | CODE | REJECT:test-only | - | goat_02 | test(ssh): drop avoidable waits from two tunnel tests |
| 0a39e9fb5a | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_02 | records(N15b): 13:15:52 answer, token run on d8dd40a166 |
| 0a590fa01a | 2026-09-04 | CODE | REJECT:test-only | - | goat_02 | test(scripts): keep Windows packaging checks host-portable (#9589) |
| 0a5a20914d | 2026-11-02 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(ssh): remote runtimes start from an accessible directory and report spawn cwd failures (#2408) |
| 0a5aaf3e0e | 2026-02-15 | CODE | REJECT:no-windows-mechanism | - | goat_02 | tidy up |
| 0a712f0cdc | 2026-10-18 | CODE | REJECT:repo-specific | - | goat_02 | fix(shared): match Windows home paths case-insensitively in file links (#19627) |
| 0a853119e5 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): record U46 integration merge |
| 0a89364f15 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(usage): read and redeem hub reset credits through CLIProxyAPI (#10395) |
| 0a91b9a116 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(mobile): show startup crashes in Settings → Diagnostics (#11540) |
| 0a9b8b66b0 | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_02 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat2/goat2_forge-f3f2625a16d35457 (branch  |
| 0aa378e8aa | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): record U55 implementation progress |
| 0ab01bdd61 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2(usage): add shared @goat2/usage-model and redesign Web Usage dashboard |
| 0abee98791 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(screen): tab options, hover selectors, observe timing and refused opens match the cell API (#2220) |
| 0ac59d569d | 2026-04-01 | CODE | REJECT:no-windows-mechanism | - | goat_02 | Feat: Added Trae IDE support for opening current working directory (#1656) |
| 0acb9b1180 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_02 | records(N15b): 15:04:18 part 3 |
| 0acdbe3600 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): record U77 review fixes |
| 0ad48890d2 | 2026-10-12 | DOCS | REJECT:docs-only | - | goat_02 | docs(devlog): plan the SSH worktree picker unit |
| 0ae0b6f77a | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_02 | records(N15b): lane record at 661675656f (A1 fixed, Android and iOS captures, checks) |
| 0ae75be5b5 | 2026-10-23 | CODE | REJECT:docs-only | - | goat_02 | docs: test policy and code budgets, enforced by goat/code-budget (#812) |
| 0afb548ee2 | 2026-11-22 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(acp): agent terminals keep 1.25 MiB of output, not 16 MiB (#41243) |
| 0b1eecf91d | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_02 | cxc/memory-sync-and-bot-safety: enforce remote memory sync caps/secret scan, proposal crash recovery, and Slac |
| 0b21c0252b | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(cua): reject unsupported JSON-RPC ingress before dispatch (#1810) |
| 0b271f3064 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): finish U24 lane record |
| 0b2ef36d77 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(server): Antigravity limits read the quota host the account is metered on |
| 0b5d8f5361 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): record U57 mobile outbox delivery |
| 0b6c07ee61 | 2026-11-18 | CODE | REJECT:refactor | - | goat_02 | refactor(web): move the Markdown link key normalizer to chatMarkdownLinkHref.ts |
| 0b7c902df7 | 2026-10-21 | CODE | REJECT:refactor | - | goat_02 | refactor(web): the command palette's project items and pure helpers live in their own files (#22699) |
| 0b81116bee | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_02 | records(SF1): lane record and card 10.027 row at READY (bc3adecde6) |
| 0b84aa3fa7 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(claude): honor effective bypass restrictions (#21806) |
| 0b8d8114c6 | 2026-12-05 | CODE | REJECT:test-only | - | goat_02 | goat2-host-service ssh: red test: GOAT ssh runner must resolve the pin with real OpenSSH (Windows: whatever ss |
| 0b9c5e332b | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(mobile): "/side" typed in the Decisions inbox opens the thread's side chat |
| 0ba09a45ed | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(mobile): GOAT Bot composer rests above the floating tab bar (#2243) |
| 0baf1986e8 | 2026-06-10 | CODE | REJECT:no-windows-mechanism | - | goat_02 | [codex] Reduce Git status polling churn (#3037) |
| 0bb5aa9e64 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(pen): explain missing host keys and unmanaged starts, and put pen on PATH (#2980) |
| 0bbde5e2c4 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_02 | perf(ssh): an unchanged reconnect runs one remote command instead of probe plus launch (#428) |
| 0bcb945f48 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_timeline_render_html: P3-R slice 9: html-render rows: v1 HtmlRenderFrame / HtmlRenderDialog / BrowserDoc |
| 0bcc5bdc38 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_02 | forge: read the user's gh / GH_TOKEN login when no forge credential is stored (#4148) |
| 0bcef46510 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_02 | cua(w2-d): fix fd-3 ack/humanInput, session lock guard, Esc fallback, guide polling, and Retina drag |
| 0bd18be8d7 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_02 | agent-cursor: cursor spec json (goat.default) + goat-cu motion TS port passing golden.json; v1 cursor ordering |
| 0be20c86c2 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(usage): keep one email in two workspaces as two accounts (#17711) |
| 0bf4cf896c | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(server): multi-line guest messages are no longer refused or stored with CRLF (#26542) |
| 0bf4e27eae | 2026-11-23 | CODE | COVERED | env-path-vs-PATH-casing | goat_02 | fix(server): ACP Registry Antigravity no longer leaves unpacked temp folders (#39028) |
| 0c200c5f83 | 2026-09-05 | CODE | REJECT:test-only | - | goat_02 | test(desktop): cover WSL paths through public behavior (#10289) |
| 0c2e2907d0 | 2026-11-18 | CODE | REJECT:refactor | - | goat_02 | refactor(scripts): move the Mac passkey signing errors to scripts/lib/mac-passkey-signing-errors.ts |
| 0c444cdc44 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2: add native-app-icon resolver, desktop_apps iconUrl, and @ mention/timeline app logos (Lane CM-5) |
| 0c522bd72c | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(server): providers, orchestration and host status bundle O4 (#643) |
| 0c6352b5e8 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(acp-registry): full access runs the agent's widest reported mode |
| 0c650cb43a | 2026-11-27 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(web): translate settings and composer labels (#3967) |
| 0c66565854 | 2026-07-08 | CODE | REJECT:release-ci | - | goat_02 | fix(release): bump electron-builder so pnpm 11 deduped deps land in the asar (#3790) |
| 0c6900b6c5 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_neon_cua_selfheal_windowid: fix(cua,desktop): DF-704 session_ended self-heal + generation labels, DF-201 |
| 0c7b3cda43 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_02 | next3 K5: code log M1, 86e2cb21c9, fdd54b942d; R2 mirror quoted; IV widenings |
| 0c81b25f32 | 2026-10-23 | CODE | REJECT:refactor | - | goat_02 | refactor(ssh): move GOAT remote shell fragments out of tunnel.ts (#817) |
| 0c85b0d997 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(scheduled-tasks): event filters for webhook deliveries (#22194) |
| 0c954ba896 | 2026-10-28 | CODE | REJECT:ui-only | - | goat_02 | fix(server): Linux window screenshots and live previews work on GNOME X11 (#1913) |
| 0ca3240691 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(server): use CLI for OpenCode health check instead of spawning server (#4153) |
| 0ca32e4e72 | 2026-12-05 | CODE | REJECT:product-feature | - | goat_02 | goat2_w2_android_host_r2: W2-L1 cross-platform Android device host (macOS/Linux/Windows SDK/JBR/GPU/ADB, Andro |
| 0caa95d6eb | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(storage): make worktree cleanup work and show why it skipped (#17563) |
| 0caaf7d194 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_02 | Preserve Codex usage limit terminal failure |
| 0cab0432a8 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(claude): reject uncertified managed hooks before memory runs |
| 0cab7d5ab9 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(server): Grok accounts with no usage yet no longer vanish from Limits (#12799) |
| 0caf9aa61a | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(usage): every surface decides on the OpenCodex pool and keeps each account visible (#2025) |
| 0cb02abf5b | 2026-09-03 | CODE | REJECT:repo-specific | - | goat_02 | fix: better shell syntax handling for labels (#9371) |
| 0cbbe1f273 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_02 | records(T1): #3678 review report and the reviewer probe files (copied from /tmp/lease-review-545a8864/.review- |
| 0cc0df604e | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(contracts): a forward-only GOAT Bot home claim in server settings |
| 0cc614550e | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_02 | chore(chase): port 19 upstream web settings fixes through 93cbca3fcbd (#3193) |
| 0ccd434f79 | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | goat_02 | chore(chase): port cycle 261110 mobile native fixes (pdf-jsi 6.1, Android patches) (#3074) |
| 0cef32a144 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(host/worktree): review round 2 - creation lock releasable until create returns, workspace lease across reu |
| 0cf482b08b | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(web): make composer suggestions usable with screen readers (#10154) |
| 0cfd83a074 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_host: a registry probe waiting for URL consent shows it on the first list |
| 0d00aa1a33 | 2026-11-18 | CODE | REJECT:refactor | - | goat_02 | refactor(server): move the launcher's database backup and restore to serviceLauncherDatabase.ts |
| 0d10c36ded | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(server): older probes no longer overwrite live usage limits (#18723) |
| 0d12dc1a93 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_acp_registry_wake_desk: acp: post-settle wake continuations for the Antigravity CLI and Hermes registry  |
| 0d19c8f100 | 2026-12-01 | CODE | REJECT:repo-specific | - | goat_02 | goat2_lifecycle2: R-L2 S9c: goat2-host update on Windows re-enabled with uncertain-stop recovery; all three ba |
| 0d279444ff | 2026-11-09 | CODE | REJECT:test-only | - | goat_02 | test(ssh): no deadline test can hang on a tick or a late sibling |
| 0d34663c15 | 2026-11-29 | CODE | COVERED | path-case-sensitive-map | goat_02 | host projects: review round 1 fixes (memory follows disk after a post-rename folder sync failure, one owner pe |
| 0d37ef7ec8 | 2026-11-29 | CODE | COVERED | path-case-sensitive-map | goat_02 | host projects: projects.json store (atomic writes, 30-day sweep), v1 ProjectService/ProjectCommands rules, goa |
| 0d50000326 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): record U46 carryover size gate |
| 0d57eff53d | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(server): settle exhausted turn starts safely |
| 0d5f0ef143 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(ssh,server): an approved forced update replaces a runtime GOAT cannot verify or drain (#2992) |
| 0d623589fd | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_hot_w2_ports: PART_HOT Wave 2 W2-ports part 2, WsHost/McpHost and the WsHost-naming helpers into goat2-h |
| 0d6bddf90f | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(shared): approved Linux apps without a desktop entry are granted by executable (#1523) |
| 0d89d9554e | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_02 | chore(chase): record lane N13b review follow-up ready at 5fac7e3776 |
| 0da012dd49 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2-host-core: three lib tests run on Windows |
| 0da3fba6ca | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_02 | perf(vcs): avoid duplicate status reads when refs stay still |
| 0da7f0db13 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): next3 K4 rulings (iv)-(vi), code log part 2 |
| 0dcef33f5f | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_02 | records(10.028): N10 claims |
| 0dd7416a38 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2(mcp,screen,contracts,web): implement Universal Code Mode (goat_run) |
| 0de9540739 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat: sidebar v2 is now the default sidebar (#5672) |
| 0df20e7ce6 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_02 | perf(screen): an input returns {ok, verdict} with warnings that matter, details only on request (#2283) |
| 0e0040832c | 2026-07-07 | CODE | REJECT:no-windows-mechanism | - | goat_02 | Expose Clerk Google sign-in env vars to Expo (#3772) |
| 0e02579782 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_thread_store_handoff: G16 provider handoff, contract + store fold: provider.switched (v 2 line; checkpoi |
| 0e097a3037 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_02 | perf(desktop): package the macOS Cua Driver for the target architecture (#3844) |
| 0e09e58f11 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(channels): opt in to quota-aware placement on connected hosts (#699) |
| 0e1c243b74 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(desktop): respect Linux primary paste settings |
| 0e2514f9f5 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_02 | records(N4): coordinator 16:08:00 verbatim (CI rule; N4c waits for its review) |
| 0e2905eb78 | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(desktop): oauth popups open from the browser preview (#8435) |
| 0e35aff0b8 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_contracts_c536: C5-36 attachment upload (P5-U2, lane E host): create_attachment_upload_url (threadId opt |
| 0e38870647 | 2026-05-05 | CODE | REJECT:ui-only | - | goat_02 | Add keybindings settings editor (#2533) |
| 0e44137bf5 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_02 | records(next3-K1): READY at dddbf74933; quote run 1836, 23:58, 00:35:17 |
| 0e4c517655 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_02 | records(10.028): reviews of K5 and K10; plans of K7b, N10, SF3 D5 |
| 0e4f1485c8 | 2026-02-22 | CODE | REJECT:no-windows-mechanism | - | goat_02 | effect v4 |
| 0e6acba7e0 | 2026-12-04 | CODE | REJECT:release-ci | - | goat_02 | goat2_linux_glibc_floor_v2: release: Linux glibc <= 2.28 floor (zigbuild + dynamic NuGet ORT + clone.rs dlsym/ |
| 0e73dc1527 | 2026-02-18 | CODE | REJECT:no-windows-mechanism | - | goat_02 | Fix terminal stability bugs: remove autoFocus from effect deps, stabilize memo, remove dead export |
| 0e84352a9e | 2026-11-17 | CODE | REJECT:refactor | - | goat_02 | refactor(mobile): move the composer layout transition out of ThreadComposer.tsx |
| 0e8577b243 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_mcp_coding: add workspace search |
| 0e85cd57c5 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_git_live_refresh_s1: diff context expansion via vcs_diff_file_contents across contracts, host checkpoint |
| 0eaadef64a | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_02 | records(M3): fix round READY at ab39f45f41 |
| 0ecce930f3 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2(host,web): resolve inherited fork history |
| 0ed1149e8e | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): finish U50 saved-view recovery |
| 0ee1f2b66c | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_02 | records(M3): next3 lane M3 plan (mobile follow-up, N15a, K11 device rows) |
| 0eed4cd29f | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(web): lift v1 project scripts control, editor and helpers (P3-T scripts) |
| 0ef9f69303 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_02 | chore(computer-use): pin Cua Driver 0.62.0-goat.2 (#4012) |
| 0f09627a11 | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(server,web,mobile): thread links reference the thread id, not a baked title (#17017) |
| 0f09b1517f | 2026-11-17 | CODE | REJECT:refactor | - | goat_02 | refactor(mobile): move UserMessageCopyButton out of ThreadFeed |
| 0f0aa81284 | 2026-11-30 | CODE | COVERED | fsync-readonly-handle-eperm | goat_02 | goat2_relay: R-B slice 5: meter state fixes (lowered burst caps the restored allowance, counts roll only forwa |
| 0f15d08ade | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(acp-registry): retain advertised reasoning levels per model |
| 0f184c28b0 | 2026-04-17 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(web): use capture-phase keydown listener so CTRL+J toggles terminal from terminal focus on Windows (#2113) |
| 0f21fcbb6d | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(mobile): add a T3 Connect page to the Clerk profile (#11765) |
| 0f231a6e77 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): record U32 Grok approval and final gate |
| 0f2c2e8179 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): record K12 review fixes and gate results |
| 0f408e7db1 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(browser,host): add multi-profile/incognito sessions, downloads, passkeys, local cert override, and SQLite |
| 0f40cb322f | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(web): project scripts run in a new drawer terminal (P3-T scripts) |
| 0f4bdb5c2c | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_02 | perf(host): coalesce text deltas per item (25 ms / 4 KB, flushed before any other frame), keep each item UTF-1 |
| 0f4fccbadf | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(computer-use): observations carry element state, so a toggle shows in the diff (#1259) |
| 0f5e7c4d2a | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): record U38 lane progress |
| 0f6861df9a | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_desktop_fixes3: G6 S8: host capabilities are tri-state (unknown until host_status, again after disconnec |
| 0f69bbfc7b | 2026-11-16 | CODE | REJECT:refactor | - | goat_02 | refactor(provider-cursor): move Cursor Cloud progress text helpers to their own module |
| 0f74259c97 | 2026-12-07 | CODE | REJECT:ui-only | - | goat_02 | fix(web): this Mac / this PC / this computer follows the host's platform in every language (#4162) |
| 0f7707a014 | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_02 | Handle CRLF and preserve ordinary message paragraphs |
| 0f79f1c55d | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_uploads_pending: P5-M: attachments over MCP: attachment.prepare_upload (domain idempotency via the calle |
| 0f84885c97 | 2026-12-02 | CODE | REJECT:repo-specific | - | goat_02 | goat2(memory-v2): contract fixtures for the memory v2 frames and settings; fix CRLF normalization in l1_option |
| 0f8a3d2ffc | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_ts_p6_usage_reconcile: TS-only: Usage Remaining shows one section per account with the fresher reading a |
| 0f8cd14448 | 2026-11-14 | DUP | DUP | 0e1c243b74 | patch-id | fix(desktop): respect Linux primary paste settings |
| 0f9b7bd8cd | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(server): a stopped thread keeps its card until a newer control it gave way to is shown (#1563) |
| 0fb3e010e6 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(acp): exclude Devin bypass options from plan approval |
| 0fbb942485 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(environments): draw each environment as the machine it runs on (#9299) |
| 0fcf93d99f | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(server): the first file search after a big folder lands no longer freezes the server |
| 0fe4c99ee6 | 2026-09-08 | DOCS | REJECT:docs-only | - | goat_02 | fix(desktop): neutral artwork for stable macOS installer (#10820) |
| 0fe4d6ecfc | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(pen): a Pen machine is dialed only while Pen reports it online and within this desktop's limit, and the d |
| 0fee7273fa | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2(acp,antigravity,web): probe per-model thinking levels across Antigravity & ACP catalogs |
| 0ff9fb132a | 2026-12-05 | CODE | REJECT:ui-only | - | goat_02 | goat2_ts_overlay_scrollbars_scope: TS-only (owner scope 2026-12-05): only the visibility of the scrollbars the |
| 1021d86d3e | 2026-12-04 | CODE | REJECT:product-feature | - | goat_02 | goat2_win_pen_control: Windows host connects to Pen 2's AF_UNIX control.sock (socket2), owner-only socket-file |
| 1024941575 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(server,web): choose where new worktrees are created (#16231) |
| 10319f4887 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_02 | chore(chase): port 7 upstream cloud launcher and relay fixes through 93cbca3fcbd (#3212) |
| 105e7ba7f7 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_02 | records(next2-X1): 12:13:04 answer, goat#3677 |
| 108e01746c | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | goat_02 | Upgrade Effect and Alchemy betas (#4643) |
| 1099672c9d | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(p10): add identity multi-provider login, account room, relay metering entitlements, push & goat2 connect  |
| 109c407067 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_win_store_write_gate: outside writers (assets, uploads, checkpoints, TUI marker) under Store::with_threa |
| 10b47ab8c8 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(devin): add Devin Cloud provider (#177) |
| 10b6779a2d | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(web): repo-root-relative file chips open in subfolder projects (#14510) |
| 10c0f74ea6 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_02 | t31 goat2_win_screen_helper@139a5d3ebc7 |
| 10d2eeeee0 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2(fleet,host): fleet cordon/drain admission, peer_may roles, relay telemetry, and worktree safety |
| 10d9098075 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(server): bound both Claude skill settings reads |
| 10d9bc8188 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(server): workspace search no longer indexes the home directory (#26126) |
| 10f035d20b | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | goat_02 | perf(ssh): a launch drops the two protocol checks that repeat one with nothing between (#2783) |
| 1108be0fc8 | 2026-09-04 | CODE | REJECT:test-only | - | goat_02 | test: skip POSIX mode-bit assertions on a Windows host (#9571) |
| 110cd39632 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(server): SSH runtimes launched by a client update themselves when idle (#626) |
| 11243d92d4 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_02 | docs(chase): record U35 Codex live tier coverage |
| 112a7088da | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(web): use project monograms for automatic icon fallbacks (#11572) |
| 113c436de0 | 2026-12-01 | CODE | REJECT:product-feature | - | goat_02 | goat2_desktop_keepawake: G6 S5b keep-awake follows HostSettings.keep_awake_while_agents_work live (v1 KeepAwak |
| 114ec68190 | 2026-12-02 | CODE | REJECT:product-feature | - | goat_02 | goat2(sandbox,host): add 3OS goat2-sandbox, McpCircuitBreaker, /auth/ws-ticket, and verified binary updater |
| 1150908038 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_mesh: R-D goat2-mesh review follow-ups for slices 2 and 3: snapshot cap counts the LF, UTF-16 lengths an |
| 115dfe6a30 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_engine_acp-terminal-cap: P2-B: ACP client terminals for Devin (v1 clientTerminals.ts:21-512, registry ad |
| 1161c7cef1 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(web): project scripts run in a new drawer terminal (P3-T scripts) |
| 1174980f52 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_02 | perf(server): Linux live previews check password focus in milliseconds, over one AT-SPI connection (#1919) |
| 11841d8dba | 2026-12-04 | CODE | REJECT:docs-only | - | goat_02 | goat2_hot_w2_design: docs-only: PART_HOT Wave 2 design (core/ws/mcp split, ports) + 41_host_crates status (Fab |
| 11890cd14c | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(build): support Linux ARM64 kernels with larger pages (#1918) |
| 11963acb10 | 2026-12-01 | CODE | REJECT:product-feature | - | goat_02 | R-L2 S9b: goat2-host update re-registers the service with the new version (asks before restarting) |
| 11a178f236 | 2026-10-25 | CODE | REJECT:ui-only | - | goat_02 | fix(server): cursor overlays no longer hide a person's pointer input (#1498) |
| 11a41c0dd7 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_02 | fix(ssh): a failed remote GOAT download says what failed and how to install it (upstream 7aaf5ce21d) |
| 11c6f0481e | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_02 | Keep site notes within source ratchets |
| 11ffa5f4df | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_02 | goat2_mobile_perf_long_threads: perf(mobile): share markdown AST, incremental settled-prefix streaming cache,  |
| 12069eefd7 | 2026-10-09 | CODE | REJECT:repo-specific | - | goat_02 | feat(web): find messages and plans in the current thread (#10439) |
| 1213ea8016 | 2026-11-18 | CODE | REJECT:refactor | - | goat_02 | refactor(contracts): move clampedPositiveInt to mcpClampedInt.ts |
| 121b60e231 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(memory): select and revalidate bounded execution snapshots |
| 123c8f3816 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_02 | cxc/codex-claude-parity: Codex/Claude engine parity hardening (launch symlink/budget, secret redaction, HTTP 4 |
| 125b155cab | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_02 | desk fix: box CommandValue.computer_use_permissions (wire-neutral) so CommandValue stays <= 8192 B for the deb |
| 125b5a494c | 2026-10-17 | CODE | REJECT:release-ci | - | goat_02 | fix(ci): unblock goat-nightly checkout and replace count-based test waits (#316) |
| 126ea5c3bc | 2026-09-04 | CODE | REJECT:release-ci | - | goat_02 | chore: configure Knip workspace audits (#9958) |
| 12913612d8 | 2026-10-29 | CODE | REJECT:ui-only | - | goat_02 | fix(mobile): CJK emphasis closes after punctuation like on web (#2205) |
| 1294517789 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_02 | Add bounded push doorbell worker |
| 12a0802dfe | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(web): tool-call visibility switch, Explored proof, tool output batched 100ms (P3-R slice 1) |
| 12ab77ebb4 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_02 | feat(cua): press Esc to stop computer use, and a locked screen pauses it (#2374) |
| 12b6d026bd | 2026-09-04 | CODE | COVERED | path-case-sensitive-map | coordinator | test(server): pin git config for fixtures and compare native realpaths (#9570) |
| 12d329ea9b | 2026-11-08 | CODE | NEW | windows-excluded-tcp-port-ranges #73 | coordinator | fix(desktop): Tailscale HTTPS avoids ports Windows reserves and says why it is unreachable (#2697) |
| 12dc0b528a | 2026-12-05 | CODE | REJECT:release-ci | - | goat_03 | Deploy apps/marketing from b463055f0b55c7de48babb2789a9fef2eb64bacf |
| 12eddd5051 | 2026-11-07 | DOCS | REJECT:docs-only | - | goat_03 | docs(chase): record W1 bundle results |
| 12fe2d6d03 | 2026-08-31 | CODE | REF | path-unmatched-quote-swallows #76 | coordinator | fix(windows): strip quotes from repaired PATH (#8746) |
| 1318fbd54f | 2026-11-20 | CODE | REJECT:repo-specific | - | goat_03 | fix(server): settle worker exits when taskkill hangs |
| 13309271ae | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): GitHub media sends the token only for the pull request's repository |
| 13313a9f35 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(provider): return current capabilities after status writes |
| 133f57a832 | 2026-10-17 | CODE | REJECT:test-only | - | goat_03 | test(web): provider, usage and relationship tests run in a real browser (#20914) |
| 133fa64bd9 | 2026-12-06 | CODE | REJECT:product-feature | - | goat_03 | cxc/d-br-desk-prompt-popups-helper: Wave D Desktop/Browser-Helper Wiring (B-P0-2/B-P1-2/B-P1-3/B-P1-4/B-P1-8/C |
| 134d51096e | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(desktop): browser profiles for the preview browser (#7254) |
| 135b16f46f | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(opencode): read usage from each instance data directory (#17759) |
| 136bd4e0a3 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_03 | records(N4): N4d merged; N4e planned (coordinator 19:57 verbatim) |
| 1379126964 | 2026-11-09 | CODE | REJECT:test-only | - | goat_03 | test(ssh): deadline tests fail fast instead of hanging, with no bash 3.2 skip |
| 138372a5e5 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | Close new frames and align search query schema |
| 138604763a | 2026-11-18 | CODE | REJECT:product-feature | - | goat_03 | perf(desktop): reveal Windows files directly with stock Explorer |
| 1389cb8134 | 2026-10-19 | CODE | REJECT:repo-specific | - | goat_03 | fix(ssh): verify the launched server owns its ready port (#448) |
| 1391a8da8d | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_03 | docs(chase): record U33 r4 streaming recovery |
| 139a5d3ebc | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_03 | build: optimize the QuickJS C code (rquickjs-sys) in dev and test builds |
| 13a4789a5d | 2026-06-20 | CODE | REJECT:repo-specific | - | goat_03 | [codex] Structure terminal adapter startup defects (#3425) |
| 13baeb9cc6 | 2026-12-05 | CODE | REJECT:test-only | - | goat_03 | goat2_win_forge_acp_tests: Windows-correct forge and acp tests (test-only) |
| 13c134c10b | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(ssh): run preview builds on remotes from the release archive (#11319) |
| 13c4951317 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): normalize string app query, serialize point batches, and harden desktop screenshot/settle/bounds  |
| 13d8871a81 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(server): wire browser primitives into ServerBrowser, snapshots and preview MCP tools (#1761) |
| 1404325c59 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): a run's conversation needs a plain input id, so its JSON stays within the stored bytes |
| 1422fc2ba5 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(server): desktop observations keep focus and selection, selectText and menuBarExtras reach the driver, se |
| 142fd0bb93 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_df3: keep slow checks and actor waits off command lock |
| 142feeb968 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(desktop): the macOS helper lists apps for the manifest after verifying its driver (#1253) |
| 143341b0bc | 2026-08-24 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(web): settle and restore threads with a keyboard shortcut (#8089) |
| 14410e7dc7 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2(web): add Settings > Memory editor, search, forget, storage meter & Pen 2 sync panel |
| 1444a0daa1 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(phone,mobile): unblock phone router routes/commands, fix client adapters, and polish mobile memo/UX |
| 144aae4d4e | 2026-10-16 | CODE | REJECT:test-only | - | goat_03 | test(web): React tests run compiled in a real browser (#20797) |
| 14548bf74a | 2026-12-04 | CODE | REJECT:product-feature | - | goat_03 | goat2_git_live_refresh: Slice 4 live VCS status/branch broadcaster, OS watchers, auto-fetch scheduler, and web |
| 145a6548fe | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_03 | chore(chase): record lane N13a (Office previews) ready at 6216af3736 |
| 145a956196 | 2026-10-21 | DOCS | REJECT:docs-only | - | goat_03 | pr-assets: #694 defender-notice.png |
| 145d3e43d9 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): worktrees of a submodule checkout land in their own directory (#1101) |
| 145dab9c05 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_03 | records(next2-pr-plan): coordinator answers 11:34:08, 12:13:04, 12:33:55, 12:41:08 verbatim |
| 145ddfc408 | 2026-03-29 | DOCS | REJECT:docs-only | - | goat_03 | Document T3 Code install methods (#1564) |
| 145e0e1542 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(mobile): open downloaded gallery SVGs in Quick Look |
| 148e6deea0 | 2026-10-01 | CODE | COVERED | reserved-dos-device-names | goat_03 | feat: start a new project from just a name (#14527) |
| 14a06fd5ec | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_03 | docs(chase): record U22 upstream catch-up |
| 14a64ae3db | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_03 | records(N14, next2-pr-plan): review part B of 2a94ed4deb for N14; next3 notes (xi)-(xxi) |
| 14b3b63b52 | 2026-11-19 | CODE | COVERED | env-path-vs-PATH-casing | goat_03 | fix(server): include managed Claude skills in the skill menu |
| 14b47ee1b8 | 2026-10-20 | CODE | REJECT:release-ci | - | goat_03 | ci(release): Make Windows arm64 CI job 50% faster (#22428) |
| 14c43eb24f | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(desktop): recover Linux microphone capture (#665) |
| 14edd1cc21 | 2026-11-17 | CODE | REJECT:refactor | - | goat_03 | refactor(pi): move fork boundary helpers out of adapter.ts, verbatim |
| 14f50a6478 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(acp-registry): an unknown runtime mode never restores a mode that acts without asking after full access; p |
| 1500326723 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(web): add sidebar activity and search controls |
| 1506b17f22 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_mcp_coding: add signed operation handles |
| 1508552a16 | 2026-10-04 | CODE | REJECT:test-only | - | goat_03 | test(server): the ACP registry's fake npm is a fixture file, not a generated string (#15483) |
| 15171dec31 | 2026-12-07 | CODE | COVERED | env-domain-principal, icacls-inheritance-r-empty-dacl | goat_03 | fix(windows): staging folders go owner-only by SID in one call, no icacls (WA-4) (#4167) |
| 152b65451d | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_bot_runtime_lost_through_p3: P2-E lost_through P3 fix-forward: retention never raises it past a kept seq |
| 15380f2b5f | 2026-02-12 | CODE | REJECT:repo-specific | - | goat_03 | Add dev runner for deterministic multi-instance port offsets |
| 15523029d1 | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | goat_03 | chore(chase): follow t3code main through 83a3674ffd (#2634) |
| 155b03d55e | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_deskA_t31a_p0_remote_dispatch_visible: goat2_p0_remote_dispatch_visible + _2 + goat2_fleet_scale_100_lin |
| 155c6436bf | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(screen-cell): raise per-cell cap to 64, add semantic locators, drag/scroll/observe primitives & non-circu |
| 1562d4ab84 | 2026-12-05 | CODE | REJECT:release-ci | - | goat_03 | Ship speech helper in release artifacts |
| 157201115a | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_perf_workers: PERF-P1-04: measured main-thread long tasks while streaming (136/20 s, ~70% LegendList for |
| 1572836199 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2(host,contracts): add ssh.host_prepare auto-bootstrap and fleet auto-updater backend (Lane UPD-1) |
| 15a09e1d96 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_mcp_coding: no search in a workspace that holds the data folder or sits in its private part |
| 15c927899d | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(claude): context meter shows the configured auto-compact threshold (#18332) |
| 15ca727b17 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(desktop): reload the main renderer after it is killed (#20300) |
| 15df7191ca | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_03 | P0-01.8 lane doc: a memory-off change behind a stuck gated write is refused after the bound (SendFenceBusy) |
| 15fea6c5f4 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(providers): discover workspace skills everywhere (#9180) |
| 15ffe87a52 | 2026-11-16 | CODE | REJECT:refactor | - | goat_03 | refactor(web): move two module helpers out of useComposerSend.ts |
| 161bb2aeb5 | 2026-11-18 | CODE | REJECT:refactor | - | goat_03 | refactor(mobile): move AssistantMarkdownContent out of ThreadFeed |
| 1628347120 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_files: P3-F git colours, contract and host: workspace_git_status {cwd} answers the changed paths under t |
| 162e774294 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(mobile): remove unnecessary photo library permission (#4929) |
| 1641b4aba5 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(usage): redeem Codex reset credits from the Limits tab (#9534) |
| 1652b968be | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): errors on the bootstrap fd, pty sockets and helper pipes no longer crash GOAT (#2421) |
| 1665d81bb5 | 2026-09-04 | CODE | REJECT:release-ci | - | goat_03 | fix(release): install the correct Windows Spectre component (#9859) |
| 166bce0389 | 2026-05-06 | CODE | REJECT:product-feature | - | goat_03 | Feature/intellij editors (#2475) |
| 16756743ed | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): ACP Registry loads on networks with slow IPv4 connects (#15054) |
| 1697b2e499 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(desktop,web): live picture of the agent window in a desktop computer use tile (#1404) |
| 16a52b178f | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_contracts_c513: C5-13 NativeAgentSummary.itemOrdinal (TurnItem.ordinal of the latest item; fold sets it  |
| 16a783e2f9 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): other GOAT homes, local server bindings and Messages are read off the main thread  (#1977) |
| 16c78c08fc | 2026-10-30 | CODE | REJECT:refactor | - | goat_03 | fix(server): every provider decides how it holds native subagents to maxLanes (#2235) |
| 16ced24678 | 2026-10-23 | CODE | REJECT:refactor | - | goat_03 | refactor(contracts): one agent surface entries file per resource (#961) |
| 16d164cb2c | 2026-11-18 | CODE | REF | wsl-custom-automount-root #71 | coordinator | fix(desktop): stage the WSL runtime in distros without drive automount |
| 16d4aa8e5a | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_03 | records(K10): nits round done, ff1d16b4a1 |
| 16e59640fa | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_thread_actions_pin_dnd: P5-T web: pinned threads reorder by drag (owner audit at 7c22c93): v1 SidebarPoi |
| 16fd3f2a4a | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | Yield while encoding large Ghostty pastes |
| 170ab25a26 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(mcp): expire idle credentials after a backward clock step |
| 170dbb65c6 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(server): Linux computer use helper behind the helper protocol (#1220) |
| 17462388c4 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_03 | docs(chase): record U26 lane |
| 17502cfe8f | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_timeline_render_htmlhost: P3-R: host html.render (goat_call path): v1 HtmlRender publish ported (bootstr |
| 1759df7796 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): runtime updates stop waiting on records a finished turn left open (#775) |
| 1787c86058 | 2026-12-06 | CODE | REJECT:product-feature | - | goat_03 | goat2_deskB_cua_wiring_fmt: goat2_cua_wiring_engine_recovery@f97d1d742ff + desk cargo fmt of engine.rs: comput |
| 179937c3e1 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | P3-B slice 1: built-in browser tabs in the right panel (v1 Manager.ts split, <webview> tab body, address row,  |
| 179df8adf5 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_mcp_reply_delivery_s2: goat2_mcp_reply_delivery S2a: thread replies are an MCP resource on /mcp (goat:// |
| 17c7ae84c2 | 2026-11-14 | CODE | REJECT:repo-specific | - | goat_03 | fix(desktop): accept WSL names with edge punctuation |
| 17cf96fa8d | 2026-12-05 | CODE | REJECT:product-feature | - | goat_03 | goat2_updater_parity@b1fb22059476 onto train-31 stack (desk conflict resolution: crates/goat2-host-service/src |
| 17d01fc01b | 2026-11-19 | CODE | REJECT:repo-specific | - | goat_03 | fix(server): host sleep no longer times out an Antigravity turn (#39395) |
| 17e7928994 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2(web): unified $/@ composer, multi-root skill badges & superior fuzzy/choseong ranking |
| 17f884e11c | 2026-12-03 | CODE | COVERED | homedir-escapes-test-sandbox | goat_03 | WIP: preserve Claude skill dispatch audit repairs |
| 17f8e2a8ac | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(mobile): add pooled subscription usage widgets (#11506) |
| 17fb0e4a9a | 2026-05-03 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(preview): element-pick attachments + sandboxed picker preload |
| 17fcd22a23 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_03 | records(N4): N4b follow-ups at c3fd17ba86 (P2-A, P3-A, P3-C) |
| 18000b70be | 2026-11-15 | CODE | REJECT:test-only | - | goat_03 | test(server): move the provider descriptor and Codex probe fixtures out of ProviderRegistry.test.ts |
| 1804459cda | 2026-11-16 | CODE | REJECT:refactor | - | goat_03 | refactor(server): move the host thread list merge into hostThreadLists |
| 18198f229b | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_03 | records(next2-X1): fix round, lane=all run, READY f8c3a1897b |
| 182264b111 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_03 | docs(chase): next3 K10 plan (ancestry check, rows, C4 compatibility, decisions) |
| 18245df680 | 2026-12-05 | CODE | REJECT:test-only | - | goat_03 | t31 goat2_cua_helper_parity@451656cadc4 (desk resolved: docs/backlog/P2.md ) |
| 183c343309 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat: show provider usage limits with /usage-limits (#9875) |
| 183c36ff6d | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | design: Part 9 mobile boards export (29 boards; new C0 Inbox, P1 pairing, O1 offline, S1 settings, N1 push) |
| 1840ea89c9 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(provider-core): computer use guidance teaches diff reads, outcome waits and GOAT refusals (#1445) |
| 184b1df563 | 2026-12-04 | CODE | REJECT:release-ci | - | goat_03 | goat2_server_release_key_desk: server archive ships release-public-key.pem at its root next to goat2-host (sam |
| 185b003165 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(contracts): computer use helpers raise private-mode and human-input signals (#1245) |
| 185c1a7f51 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_03 | docs(chase): record U50 review follow-up |
| 18638c5fef | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_03 | docs(chase): append U15 review rounds 3 and 4 |
| 18a41388eb | 2026-07-08 | CODE | REJECT:release-ci | - | goat_03 | Fix desktop native optional dependency packaging (#3816) |
| 18b09e0f1c | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(cua): refuse unattended computer use while private mode is off (#1817) |
| 18b41f4037 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(composer): long app ids no longer collide in @app chips (#1845) |
| 18c4e0feda | 2026-12-06 | CODE | REJECT:product-feature | - | goat_03 | goat2_chat_media_parity: S4: Mobile asset path relativization, tool/generated inline images, HTML video, Bot m |
| 18df1eef04 | 2026-11-12 | CODE | REJECT:ui-only | - | goat_03 | chore(chase): port cycle 261110 remainder (idle paragraphs, xa11y, Cursor Origin) (#3064) |
| 18edcfbed3 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_03 | chore(chase): next2 CF1 merged at bd3901fca9 (record and card row) |
| 18ee6fb290 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(host): attach again to a live terminal whose stream the core closed |
| 18ef474a19 | 2026-11-13 | CODE | REJECT:test-only | - | goat_03 | test(pen): probe whether a pending AF_UNIX read on Windows misses a half-close or close (diagnostic, not for m |
| 191599bae3 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(desktop): match retained updates against the local offer |
| 1916ac6d55 | 2026-06-10 | CODE | REJECT:no-windows-mechanism | - | goat_03 | Rework message metadata, timestamps, and tool work log rows (#3022) |
| 1916cf03ef | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(opencode): rebuild child permissions from the current base and native denies |
| 191ed888dd | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_03 | goat2-fleet: this_machine_reads covers Windows (red: sampler stubs disk/memory/cpu) |
| 1929140282 | 2026-11-18 | CODE | REJECT:refactor | - | goat_03 | refactor(web): move the per-context terminal normalizer to composerDraftTerminalContexts.ts |
| 1929fc4428 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): branch refresh no longer waits for detailed Git status (#36072) |
| 192e082f44 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2(web): wire Cmd+P file picker, Shift+Cmd+F search, bell->Inbox & archived delete |
| 193673aaeb | 2026-12-01 | CODE | COVERED | homedir-escapes-test-sandbox | goat_03 | feat(engine-acp): land p2b ACP finish (antigravity attachments/auth, grok probe) |
| 194c73f3f9 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | goat_03 | chore(deps): upgrade Effect to stable 4.0.1 (#16138) |
| 195128a155 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(server): a Linux server shows a live picture of its computer use window (#1444) |
| 1959f6e0b4 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(browser): B1-B4 benchmark fixes and Hydrogen P0 security/dialog gaps (BD-201/203/209/210/216) |
| 195c8fcdbf | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(raft,fleet,web): address Opus review r1 findings F1-F9 |
| 1968a8baf6 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(memory): route generation with current provider readiness |
| 196c397b1b | 2026-10-19 | CODE | REJECT:ui-only | - | goat_03 | fix(web): keep thread notification tags within the Windows toast limit (#12289) |
| 196da82ead | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_03 | Keep settled registry updates on the active turn |
| 1975212a65 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_03 | device: durable, serialized Android keep-awake restore; viewer-only stream errors; revalidate iOS keep-awake |
| 197e155cfe | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | P5-N: e2e for S19's web half, settings page path, demo host stamps latestRunCompletedAt, provenance; skip the  |
| 197f92c954 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): take the turn-start reservation where the turn's folder is already known |
| 198a739f70 | 2026-10-15 | DOCS | REJECT:docs-only | - | goat_03 | docs(internals): agent surface design spec |
| 198cc58377 | 2026-02-11 | CODE | REJECT:no-windows-mechanism | - | goat_03 | Fix envMode reset bug and use shell-free git spawn |
| 19907eb173 | 2026-11-26 | CODE | REJECT:release-ci | - | goat_03 | chore(computer-use): pin Cua Driver 0.62.0-goat.1 (#3934) |
| 1994d6396f | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | goat_03 | perf(web): typing in the ACP registry search no longer re-renders every result row (#20817) |
| 19ae7be1ba | 2026-12-07 | CODE | COVERED | basename-split-slash-only | goat_03 | fix(web): thread and archive labels take the folder name from Windows paths (WA-5) (#4169) |
| 19d47408a5 | 2026-04-16 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(web): prevent composer controls overlap on narrow windows (make plan sidebar responsive) (#1198) |
| 19d7226699 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_mcp_coding: bring upstream html.render and bot notes entries under the registry contracts |
| 19d8ab2ae9 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(usage): show Codex and Claude subscription limits on a Limits tab (#9507) |
| 19e06dc875 | 2026-10-20 | CODE | REJECT:repo-specific | - | goat_03 | fix(provider-cursor): start default Cursor threads on Windows (#20046) |
| 19e33a811c | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_03 | records(SF1): fresh C4 review of bc3adecde6 (BLOCK) and the reviewer probe (copied from /tmp/sf1-review-bc3ade |
| 19fdc65600 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_03 | goat2_win_code_mode_probe: docs-only: P2 backlog rows for the round-2 fix-forwards and the Windows clippy erro |
| 1a003e383a | 2026-08-09 | CODE | REJECT:no-windows-mechanism | - | goat_03 | Add cross-platform mobile usage dashboard (#5743) |
| 1a2a58678c | 2026-12-06 | DOCS | REJECT:docs-only | - | goat_03 | goat2_win_ssh_profile_home: lane doc |
| 1a3cfbd073 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(antigravity): keep turns open when a background wake is still pending (#39989) |
| 1a552d16a2 | 2026-10-19 | CODE | REJECT:refactor | - | goat_03 | fix(desktop): preserve WSL runtime installation errors (#21658) |
| 1a553d0f5d | 2026-09-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(shared): merge OpenCode Go limits by credential (#14209) |
| 1a55b93290 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_files: P3-F: Files viewer keeps the edit and focus while typing (S14 f1): V1FilesSurface uses appAtomReg |
| 1a58d3c3b2 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(launch): validate the exact macOS app bundle before opening it |
| 1a6c77476e | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(opencode): Console budgets scoped to models no longer read as provider-wide |
| 1a6fc5375b | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_03 | docs(chase): next3 SF3 code phase record |
| 1a7361ac68 | 2026-11-18 | CODE | REJECT:release-ci | - | goat_03 | ci: goat-ci gate jobs run on GitHub-hosted runners again (#3707) |
| 1aa7179670 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): agent-browser and Chrome no longer outlive the agent that started them (#21299) |
| 1aa9138c95 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_secrets_reader: P3-V secrets::one_password (1Password reference reader, v1 onePassword.ts) + public read |
| 1ab2a85391 | 2026-10-14 | CODE | REJECT:test-only | - | goat_03 | test(memory): use durable resolution as takeover completion oracle |
| 1abe208300 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_mcp_reply_delivery S3: per-caller reply inbox for outside MCP clients (thread.replies_inbox) |
| 1ac55f0440 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_03 | records(next2-N14): N14b local work done; the 19:50 ruling verbatim; commits, fail-first, checks, NOT RUN |
| 1ac6110da3 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(server): a corrected GOAT Bot note replaces the older one (#2598) |
| 1aefa8c633 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_03 | records(N4): lane done; N4e on dev as #3698 (coordinator 20:4x verbatim) |
| 1af209bb74 | 2026-10-29 | CODE | REJECT:release-ci | - | goat_03 | chore(computer-use): pin Cua Driver 0.38.0-goat.8 (#2108) |
| 1b01a6ddba | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_browser: P3-B automation port core contract: closed CDP lease (input, reload, dialogs, geometry) with re |
| 1b096d9d0f | 2026-11-30 | CODE | REJECT:product-feature | - | goat_03 | goat2_projects_r7: P5-P host projects module (projects.json store with fork-safe owner lock, v1 ProjectService |
| 1b14223a76 | 2026-12-01 | CODE | REJECT:repo-specific | - | goat_03 | goat2_worktree_removal: P5-W A2a: worktree removal core (not yet called): v1 removal gate (linked-worktree top |
| 1b2de72e7e | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_03 | docs(chase): record U50 recovery ruling |
| 1b5e096f60 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(usage): the OpenCodex pool judges its windows by GOAT's quota verdict |
| 1b77d99ff4 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_03 | docs(chase): close card 10.026 (#3519 merged as 3ecea04f19); coordinator's merge note in next2 plan |
| 1b83cc8382 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_03 | records(next2-N12): web Stop pass with captures, P1 rows for C23, C25 and desktop Stop |
| 1b8a11704b | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_03 | docs(chase): record U32 round 3 fixes and verification |
| 1bbca0e782 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(settings): choose how responses stream, with a warning on legacy token mode (#11678) |
| 1bc4675bf1 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_03 | perf(server): seek active runs only while keep-awake is enabled |
| 1bcb26a284 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(mobile): sidebar empty states and repeated usage notices |
| 1bd2d6f144 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(web): host client on contracts-rs (store folds, outbox, fake host, demo world) + bot-face import fix |
| 1be98df57d | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): bound browser manifest confirmation work |
| 1bf29de004 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(web): P3-T terminal tab close closes its host terminals; tabs drop unlisted terminals |
| 1c04b4f40d | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_03 | goat2_win_store_write_gate: inventory rev 3 (narrowed rename guarantee, recover_segments baseline, no check-on |
| 1c06da9783 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(pen): serialize service start and stop |
| 1c0863bafa | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): projects read their own Git repository when the server inherited GIT_DIR (#35119) |
| 1c1d38fcd4 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(codex): keep Spark limits from replacing the main allowance (#10458) |
| 1c25228033 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_03 | docs(chase): next3 K2 8cbc95923a authorisation, hunks, allotment |
| 1c47adaf1e | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_pr_checkout_symlink_path: goat2_pr_checkout_symlink_path: PR checkout behind a symlinked data dir: every |
| 1c4d738800 | 2026-10-14 | CODE | REJECT:product-feature | - | goat_03 | feat(claude): add Claude Cloud provider (#173) |
| 1c773d822a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_03 | t31 goat2_mcp_tier1_safe@293de77d564 |
| 1c889c75d0 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_mcp_coding: group MCP registry and enforce metadata contracts |
| 1c8b24be96 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): agents cannot sign out a provider, and standing-consent actions stay human-only (#2195) |
| 1c8f140364 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_pk3_1050_passkey_ceremony_wire: real passkey helper probe, gated executor/bridge, vendored public suffix |
| 1c9e13d31a | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(host): side chat review minors; drawer refusal-repeat test |
| 1cb83bac06 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(server): decode escaped XLSX attachment text (#36849) |
| 1cc858ad35 | 2026-10-19 | CODE | REJECT:release-ci | - | goat_03 | ci(nightly): optionally release runtime archives on goat-si/goat so moving the runtime supply there is one lin |
| 1cccd56f11 | 2026-12-04 | CODE | REJECT:refactor | - | goat_03 | goat2_hot_w2_boot: W2-boot: BuildInfo and bind_exclusive into kit, PeerAccess/DrainSource, hello helpers and P |
| 1cd26d0dd3 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | goat2_contracts_c519: C5-19 doc catch-up: project frames served by the real host (P5-P 0b589a78fec) except tit |
| 1ceb85d88d | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_03 | feat(desktop): agents can wait for a macOS window to settle (#1535) |
| 1ceff031ce | 2026-11-28 | CODE | REF | redirected-ps-output-mojibake #76 | coordinator | fix(server): bring over upstream T3 server and shared fixes through 58e309e75b8 (#3899) |
| 1cf4063129 | 2026-10-24 | CODE | REJECT:ui-only | - | goat_03 | feat(desktop): opt-in Windows Mica and desktop glass accessibility fallbacks (#1267) |
| 1cfa9019e9 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(lifecycle): final review 317a85e9ec findings (no signal on a stale snapshot: stdin EOF lets the host decid |
| 1cfad2c346 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_03 | fix(screen): a Linux script's window binds by window_id or the name discover lists (#2254) |
| 1cfc19032f | 2026-12-03 | CODE | REJECT:refactor | - | goat_03 | goat2_hot_w0a: PART_HOT Wave 0a: workspace table, layers, goat2-host-kit/testkit, check-layers (terra APPROVE) |
| 1d013c7ca1 | 2026-10-04 | CODE | REJECT:repo-specific | - | goat_04 | fix(markdown): preserve descriptive file-link labels (#15509) |
| 1d2e72ff28 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_opus_builtin_skills_10_fixes: Fix bundled browser and CUA skill guidance (terra round 2 APPROVE) (squash |
| 1d5b0c696f | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(host/secrets): stage 1 secure-input store and one-use refs, lifted from v1 SecretRequests |
| 1d5eb272e0 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_worktree_remove: P5-W: remove_worktree (C5-39): v1 removeChecked refusals on fresh facts, snapshot + ren |
| 1d6d66e707 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_04 | devlog(chase): N8 lane record and card row |
| 1d92ffc401 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(acp-registry): accept contained executable names beginning with two dots |
| 1db2bfc686 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_l2_s9_usage_days: L2 S9: GOAT 2 usage keeps per-model period totals and per-day totals separate (host se |
| 1dbdd044c3 | 2026-11-16 | CODE | REJECT:refactor | - | goat_04 | refactor(server): move two test helpers out of files the next merge leaves at budget |
| 1dbf88cd70 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_04 | docs(chase): N9b part 1 review items, merge line and part 2 coordinator texts |
| 1dc5ac2ea0 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(shell): preserve literal POSIX PATH entries |
| 1dc8cbe6d1 | 2026-09-25 | CODE | REJECT:product-feature | - | goat_04 | feat(observability): write a server heap snapshot on SIGUSR2 (#13694) |
| 1dcd09c573 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_04 | cxc/w10-sdk-helper-redaction-pi-and-env: Security Wave 10 L45 R2: SDK helper redaction, Pi runtime hardening,  |
| 1dcd721d9a | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(pen-protocol): TypeScript Pen client for the phone, inert until later lanes (#3024) |
| 1dd6e9df8b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_settings_fleet_scope_web: web: machine-scoped settings selector (All environments / single machine) acro |
| 1ded1209c0 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_04 | records(10.028): K5 READY; K2 composerDraftStore.ts claim |
| 1e08807869 | 2026-11-30 | CODE | REJECT:test-only | - | goat_04 | goat2_files: P3-F: the real-FSEvents append test is ignored by default on macOS (owner ruling; lane G's Dev ga |
| 1e17939578 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_04 | docs(chase): record U46 foreground cleanup scope |
| 1e2f88fde7 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(files): load PDFs in browser previews (#21095) |
| 1e4cdf2dcd | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_screen_guide: C5-44 permission guide on the desktop relay (for P3-U G36 H3): show/close/guide_reply, cap |
| 1e504d5e79 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): Linux private mode turns on at the focus change, not the next probe (#1644) |
| 1e50dcc19e | 2026-11-19 | CODE | REJECT:test-only | - | goat_04 | test(client): the Pen key-rotation fixture registry has the live set method |
| 1e57e5a383 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_04 | records(chase): N9b part 3, O23 code complete, live read owed (672400a7da) |
| 1e5a27ede4 | 2026-11-30 | DOCS | REJECT:docs-only | - | goat_04 | goat2_parity: goat2_parity: docs/parity/mesh-30.md phase 2: remote-leave phase via POST /debug/mesh/remove (on |
| 1e5e0144a9 | 2026-10-27 | CODE | REJECT:repo-specific | - | goat_04 | fix(desktop): the app shows the headless server on Windows (#1766) |
| 1e5f5c07fa | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_04 | host projects: review round 3 (feed policy documented and tested: whole lists, a late subscriber gets the newe |
| 1e659c9744 | 2026-10-20 | CODE | REJECT:repo-specific | - | goat_04 | fix(desktop): register Windows OAuth callbacks with the app entry point (#15995) |
| 1e7c8e0f24 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): Claude MCP tools show their names and icons (#14860) |
| 1e844a3d06 | 2026-09-25 | CODE | REJECT:repo-specific | - | goat_04 | fix(editors): stop treating the agy CLI as the Antigravity IDE (#7079) |
| 1e97d4c494 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | P0 remote dispatch visible: remote children keep their machine on the item and a mesh link |
| 1e9945bc8e | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_04 | engine-support: new crate with time (rfc3339 ms format, provider/strict parse) |
| 1e9c36023c | 2026-10-01 | CODE | REJECT:refactor | - | goat_04 | refactor(mobile): adopt Expo Modules 2.0 for function-only native members (#12051) |
| 1e9c76fce0 | 2026-12-05 | CODE | REJECT:test-only | - | goat_04 | goat2_win_store_write_gate: files/tests names() helper is unix-only on Windows (clippy) |
| 1ea302b727 | 2026-12-01 | CODE | REJECT:test-only | - | goat_04 | P2-B antigravity skills: red tests for user rules/skills links and thread attachments reads (stubs) |
| 1ea5a73f48 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(web): P3-T header terminal drawer toggle and drawer <-> right-panel terminal move |
| 1eb6fcea84 | 2026-04-30 | CODE | COVERED | spawn-npm-enoent-einval | goat_04 | fix: opencode is not on PATH on Windows (#2183) |
| 1eb9ba9c43 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_04 | docs(chase): record U59 resend rulings |
| 1eeeece64f | 2026-12-01 | CODE | REJECT:test-only | - | goat_04 | goat2_worktree_list: P5-W: list_worktrees answers the worktree inventory with threads, projectId and the snaps |
| 1eef03c14b | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(desktop): Linux deb package goat replaces t3code; executable goat-desktop (#1776) |
| 1efbe4f828 | 2026-12-05 | CODE | REJECT:product-feature | - | goat_04 | t31 goat2_win_fleet_probe@a2bfd47d00c |
| 1f0e9852ae | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): stopping agent-device also ends its retained XCTest runners (#2588) |
| 1f14d6d10a | 2026-09-08 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(usage): keep account columns aligned across limit rows (#10690) |
| 1f33069149 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_04 | P3-B automation port delivery session (P3-S sign-off delta on 7ade476): per-thread RedactionDeliverySession in |
| 1f4947bc3a | 2026-12-07 | CODE | REJECT:product-feature | - | goat_04 | Pen LAN off (slice 2a): Windows relay only, migration advice, host switch behind HOST_DRIVES_SWITCH, host mDNS |
| 1f4bba491c | 2026-12-04 | MERGE | REJECT:already-covered-elsewhere | 332a23aada | goat_04 | goat2_hot_w2_ports: merge origin/goat2 332a23aada8 (goat2_mcp_parity_t3 and W2-mesh landed) |
| 1f6412620a | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_p1_phone_reads_c: mobile/client-runtime: distinguish phone PR lookup failures from non-repository/no-PR  |
| 1f6b37f11d | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_ts_p6_usage_reconcile: TS-only fix-forward: Usage Remaining judges reading age when shown and after ever |
| 1f865bf06c | 2026-10-19 | DOCS | REJECT:docs-only | - | goat_04 | docs(ssh): compare SSH reconnect with cmux, herdr and Codex, and plan the next hardening round (#389) |
| 1f86fc3088 | 2026-10-24 | CODE | REJECT:release-ci | - | goat_04 | ci: fail on new T3 names after upstream chases (#950) |
| 1f8b22f5b5 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): send no usage data before consent and stop reading provider logins (#3915) |
| 1f8e25bc9c | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(web): reply to an assistant response from its hover actions |
| 1f8ed54add | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(mobile): reduce dev-client reload and Metro startup cost (#8694) |
| 1f9eedb7da | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): a Hub joins Hub clients when its link status answers 403 (#2688) |
| 1fa315ea93 | 2026-08-11 | CODE | REJECT:repo-specific | - | goat_04 | fix(server): skip Linux libc detection on Windows/macOS (#5354) |
| 1faba2bd58 | 2026-11-28 | DOCS | REJECT:docs-only | - | goat_04 | docs(parity): GOAT v1 behaviour spec with file:line refs and Claude stream-json notes |
| 1fb06ce3dd | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_04 | W2-Pool-1: start-time Pool checks live in bot/pool.rs (registry.rs stays at 1000 lines) |
| 1fbba29db7 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_p6_fleet_usage S2: Usage page and Settings > Providers show every machine's limits, one row per account |
| 1fcededf9d | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(cua): remove legacy helper fallback and add verified cross-OS provisioning |
| 1ffa2cbb44 | 2026-10-18 | CODE | REJECT:repo-specific | - | goat_04 | fix(server): keep WinGet Claude installs manual-only instead of running claude update (#19517) |
| 200fa826b0 | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(web): prompt stash — cmd+S saves the composer to a per-provider queue (#4453) |
| 20199d2e7d | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(desktop): backend stops record why and how they ended (#2418) |
| 202989edff | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_04 | P0-01.8 (actor half): memory turned off before the send is not sent |
| 2041212dd3 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_engine_codex_outputmeta_driver: lane B slice 13b: Codex tool rows keep outputMeta (v1 compactDynamicTool |
| 20668e49a9 | 2026-02-23 | CODE | REJECT:no-windows-mechanism | - | goat_04 | wip |
| 2081eed57c | 2026-11-14 | CODE | REJECT:repo-specific | - | goat_04 | fix(server): workspace search ignore filter follows the host path separator (#35697) |
| 20849056f5 | 2026-11-29 | DUP | DUP | 18ee6fb290 | patch-id | fix(host): attach again to a live terminal whose stream the core closed |
| 20885cecf7 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(observability): name the command on subprocess spans (#13701) |
| 20a2da17b5 | 2026-10-30 | CODE | REJECT:release-ci | - | goat_04 | chore(computer-use): pin Cua Driver 0.38.0-goat.15 (#2250) |
| 20acd4371e | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): use worker when env chdir is unavailable |
| 20b02a7d44 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_04 | docs(chase): lane N7 merged with N6 (e1c031a498), review fixes, head 370a3b3c0d |
| 20bc335428 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(acp): ACP instructions fit the 6144 B context budget again |
| 20c9dc00b4 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_04 | web(composer): Skills Web-S1/S2/S3 reactive feed, provider parity, and GOAT 1 trigger search |
| 20e0cb705e | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_desktop_fixes2: G6 S7a fix-forwards: keep-awake switch always shown, disabled with a reason when the hos |
| 20e59503b0 | 2026-11-18 | CODE | NEW | windows-deleted-watch-repeats #69 | coordinator | fix(server): removing a worktree on Windows no longer spins the server until it hangs (#34774) |
| 20ef25037f | 2026-09-10 | CODE | REJECT:repo-specific | - | goat_04 | fix(editors): accept root paths and Windows servers in Zed remote links (#11044) |
| 20f346d8ef | 2026-04-19 | CODE | REJECT:repo-specific | - | goat_04 | Expand leading ~ in Codex home paths before exporting CODEX_HOME (#2210) |
| 2109540510 | 2026-12-03 | CODE | REJECT:product-feature | - | goat_04 | goat2_l4_html_preview: MCP html.preview (v1 html_preview: headless Chrome over private CDP pipe, pinned chrome |
| 2115852616 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_linux_sandbox_launcher: Launch Linux desktop tarball without sudo on restricted kernels; APPROVE f8e1aad |
| 21199f3c07 | 2026-10-26 | CODE | REJECT:product-feature | - | goat_04 | feat(server): browser primitives for blocking overlays, in-page fetch and scroll collection (#1751) |
| 211b5262bf | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(desktop): a password field on Windows pauses the agent controlling the desktop (#1466) |
| 21231ae53e | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_04 | records(261114): P1 web third sitting on df1a69dfd2 (N14 rows) and the checkpoint ref audit |
| 212811488b | 2026-10-19 | CODE | REJECT:test-only | - | goat_04 | test: exercise guards hidden by ineffective assertions (#21848) |
| 2139877909 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2-host-device: keep aborted children in SpawnGate until exit and bump epoch under gate |
| 21399b50d7 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(agent-surface): make preview, device and HTML retries explicit (#1183) |
| 216e3de8c9 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_04 | Document UTF-16 context boundary |
| 218f607daf | 2026-12-04 | CODE | REJECT:product-feature | - | goat_04 | auto-update S2/S3: each GOAT 2 host updates its own provider CLIs, OpenCodex and (as the background service) i |
| 2196a64d58 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(opencode): preserve explicit native child denies during refresh |
| 21a02a0ef8 | 2026-12-07 | DOCS | REJECT:docs-only | - | goat_04 | docs(design): pen-lan-off plan r3 (Pen decides migration with a bounded relay window; slice 1 mDNS unchanged) |
| 21c54d680f | 2026-11-15 | CODE | REJECT:refactor | - | goat_04 | refactor(mobile): move the Files headers out of ThreadFilesRouteScreen |
| 21c65d8620 | 2026-11-02 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(memory): memory read tools work with only a query or id (#2416) |
| 21cf0983c3 | 2026-12-07 | DUP | DUP | 839ec7c024 | patch-id | cxc/repl-cursor-supervisor-hygiene-and-key-redaction: Security Wave 8 P0-2/P1-4/P2-1: JSON object-key redactio |
| 21d53ca2ee | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(files): browse ignored files and load folders on demand (#11527) |
| 221831ff8f | 2026-10-19 | CODE | REJECT:repo-specific | - | goat_04 | fix(server): self-hosted GitLab projects resolve bare pull request numbers (#15395) |
| 221b424bd4 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | runtime updates: an unverified OpenCodex update (exit 12) holds the install, persisted in the data dir, until  |
| 221d8494c7 | 2026-10-19 | CODE | REJECT:refactor | - | goat_04 | refactor(server): trace reusable domain operations (#21996) |
| 2224267015 | 2026-11-15 | CODE | REJECT:test-only | - | goat_04 | test(mobile): move the progress-message fold test beside run folds |
| 2226021a5b | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_sidebar_r7: P3-W blue unread dot on a hidden Side tab when its side chat answer changes (PRD part3/side- |
| 22496d4f53 | 2026-11-30 | CODE | REJECT:product-feature | - | goat_04 | goat2_host_fixes_keydomains2: one keyed-record store per host, open to other domains (owner: P5-K merge-back r |
| 224c22103b | 2026-11-19 | CODE | REJECT:refactor | - | goat_04 | fix(vcs): coalesce HEAD watch signals at the native boundary |
| 2252f0d47d | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_computer_use: P3-U slice 5a: the real computer use engine behind screen.app (CuaAppEngine over the pinne |
| 2254383019 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_04 | chore(chase): record lane N11 (terminal and SSH) ready at 8e5d3cd774 |
| 22627f5b4d | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_web_browser_tests_red: web: 16 red browser tests green (stale tests after 30de067e/37d850fe/178f88ce/9ba |
| 2271a27dad | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): keep Homebrew mise shims manual-only (#10085) |
| 22750cfac0 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_04 | Implement GOAT bot faces and gallery |
| 22840ab943 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(deps): pin all patched package versions (#23798) |
| 229b05df04 | 2026-08-24 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): return fresh live pull request reads (#6472) |
| 22e4231b01 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_04 | chore(chase): port 21 upstream client runtime, SSH and Tailscale fixes through 93cbca3fcbd (#3233) |
| 22f6a32c53 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(web): P3-T terminal tab close closes its host terminals; tabs drop unlisted terminals |
| 22f89adf36 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(memory): keep refused saves for person review and fence them on forget |
| 22fd201527 | 2026-10-21 | CODE | REF | kill-hits-one-pid-or-the-whole-tree #76 | coordinator | fix(server): Windows thread worktrees check out in seconds and survive slow hooks (#694) |
| 22ff9e3713 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | t31 goat2_checkpoint_deleted_thread_r0@865b1078732 |
| 2303fd0d47 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(server): GOAT Bot routines keep and list their last seven runs (#3398) |
| 23079d3e55 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_04 | records(next3-K1): 36254 pushed, m3, m4, 1df9c91230; eb7e63a822 pre-commit (mirrored hunks) |
| 231a213f69 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_04 | P0-01.8 codex: red tests, a gated turn/start and adopting turn/steer are written only under a SendGate permit  |
| 2328646d1e | 2026-12-07 | DOCS | REJECT:docs-only | - | goat_04 | docs(devlog): lane WC implementation plan for async worktree cleanup |
| 2333823a28 | 2026-11-20 | CODE | REJECT:repo-specific | - | goat_04 | fix(cli): match launcher form to target runtime |
| 2337940874 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_04 | records(T1): #3682 review report and the reviewer probe files (copied from /tmp/t1-review-ee1e6123/.review-mut |
| 233ba0fdd3 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): hub join and leave report OpenCodex's own refusal |
| 233e70b3b2 | 2026-10-14 | CODE | REJECT:repo-specific | - | goat_04 | fix(server): Claude no longer shows unavailable when its health check can't run in $HOME (#19320) |
| 2346f62a5c | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_04 | docs(chase): record U46 expanded gate results |
| 235ba68390 | 2026-10-31 | CODE | REJECT:release-ci | - | goat_04 | chore(computer-use): pin Cua Driver 0.38.0-goat.17 (#2307) |
| 23789a0612 | 2026-11-17 | CODE | REJECT:refactor | - | goat_04 | refactor(web): move the Activity settings rows out of SettingsPanels, verbatim |
| 23957c704b | 2026-10-09 | CODE | REJECT:refactor | - | goat_04 | refactor(usage): OpenCode usage comes from provider-opencode (#17577) |
| 239649e793 | 2026-11-18 | CODE | REJECT:refactor | - | goat_04 | refactor(contracts): move the pull request error classes to pullRequestErrors.ts |
| 2396a5a4b3 | 2026-11-17 | CODE | REJECT:refactor | - | goat_04 | refactor(client-runtime): move the unsent question answer rules out of web, verbatim |
| 23ac7b6d09 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(acp): Antigravity extraRoots/autoReview, pre-init exit diagnostics, settled-turn cleanup, and session/list |
| 23ae88e1c8 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(web): title bar review — frozen thread parts live in scripts/paper-parts.d/frozen-thread.tsx with their PA |
| 23afddfbf9 | 2026-03-01 | CODE | REJECT:release-ci | - | goat_04 | Add tagged desktop release pipeline and unified artifact builder |
| 23bbb5e614 | 2026-10-26 | CODE | REJECT:release-ci | - | goat_04 | fix(cua): install Cua Driver from the GOAT fork and keep screencapture off (#1660) |
| 23c3c87b56 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_04 | records(10.028): K2 at-entry claims accepted |
| 23d7586418 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(provider-core): the computer use skill never calls an unconfirmed action done (#1602) |
| 23dc0b305a | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_bot_runtime: P2-E slice 1: bot registry module (moved from core/commands.rs), update_bot (v1 field rules |
| 23f1446065 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_04 | R-L2 S9c: verify lifecycle state after uncertain service stop |
| 23f865ae8f | 2026-12-05 | CODE | NEW | appcontainer-derived-sid-unregistered #72 | coordinator | goat2-host-screen: Windows screen cells start in a per-spawn AppContainer profile; browser helper runs node.ex |
| 2416145900 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_p0p1_forge_git_s1: goat2_p0p1_forge_git_s1: concurrent raw git status per worktree is coalesced: eight s |
| 2419618634 | 2026-12-05 | CODE | REJECT:product-feature | - | goat_04 | goat2_fleet_memory_pressure_os: Windows and Linux cgroup memory: Task Manager available, commit charge, the lo |
| 241fa635ca | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_04 | S4-Browser: host live-view browser takeover, input & remote relay |
| 24238fee32 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(source-control): omit agent credits from PR merge messages (#16192) |
| 2427e1f20b | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_04 | records(N4): coordinator 14:03:04 part 1 verbatim (N4b narrow review running) |
| 243c9994d0 | 2026-10-11 | CODE | COVERED | kill-hits-one-pid-or-the-whole-tree | goat_04 | fix(server): skip Windows cleanup for exited child processes (#16007) |
| 246e7158e1 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(pi): teardown returns once the Pi process group exits (#38845) |
| 247025855b | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(shared): computer use actions on one exact window with typed D5 results (#1212) |
| 2474ed2b72 | 2026-12-05 | CODE | REJECT:test-only | - | goat_04 | goat2_win_host_mcp: test-only: worktree tests and the canonical worktree examples use an absolute path of the  |
| 2489e2bb7a | 2026-12-05 | DUP | DUP | 10c0f74ea6 | patch-id | t31 goat2_win_screen_helper@139a5d3ebc7 |
| 24aef0e6c1 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(mobile): split the usage page into Usage and Limits tabs (#9775) |
| 24b04355dd | 2026-12-02 | CODE | REJECT:product-feature | - | goat_04 | goat2(fleet,host): fleet cordon/drain admission, peer_may roles, relay telemetry, and worktree safety |
| 24b5f6ec06 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | Lift GOAT 1 pull request timeline presentation |
| 24bb121dfd | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_terminal_s13fix2: P3-T S13 follow-ups: closing a terminal clears its history (hc terminal.rm after kill, |
| 24c4a77dfd | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(server): Linux helper reports private mode and human input while watched (#1260) |
| 24c4ba68f5 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(desktop): close the window before quit cleanup (#6562) |
| 24d4ee846c | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_04 | docs(devlog): record 2026-10-11 GOAT planning units |
| 24e0d39ad7 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): a terminal sequence past the history cap is swallowed to its end instead of replayed as text (goa |
| 24f0821d01 | 2026-12-05 | CODE | REJECT:refactor | - | goat_04 | goat2_w2_physical_ios_wiring: W2-L5 physical iOS/iPadOS live router and host wiring in goat2-host-device: phys |
| 24fb304078 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_04 | no-pre-exec FF R1-c: git on PATH that is present but not runnable reports EACCES, and a candidate gone meanwhi |
| 25097ebb68 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_mem_2255_core_status_isolation_watcher_fixes_rb: landed by warm desk (MT18 queue; approved a978b18793) ( |
| 250f882790 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_04 | Slice 2: MCP remote host routing for environment.settings_* and provider.* tools |
| 2518ae10b6 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(contracts): handoff review r3 - take-over repeat never evicts the dedupe cache; docs for unknown targets,  |
| 2536e67276 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_04 | docs(chase): N9b part 2 record, integration head ab59bbdacc (palette test fix), no action |
| 253f139b15 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): preserve Codex hub plan metadata (#21413) |
| 25431ab640 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_mcp_reply_delivery S1: thread.send returns baselineSeq; thread.wait reply mode (afterSeq, inputId, retur |
| 254f3aff64 | 2026-12-05 | MERGE | REJECT:already-covered-elsewhere | f9f036dcd2 | goat_04 | Merge origin/goat2 into goat2_fleet_memory_pressure_os: one Windows probe (goat2_win_fleet_probe's disk/CPU ke |
| 255a488c60 | 2026-11-16 | CODE | REJECT:refactor | - | goat_04 | refactor(server): move terminal history reads and test fixtures out of files at their budget |
| 25725310ce | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_04 | coding UI: add project palette and directory browsing |
| 258006082a | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(cua): one outcome contract tells agents when input may already have landed (#1865) |
| 258caaeab0 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(web): keep citation preview cuts out of surrogate pairs |
| 25914d221f | 2026-11-17 | CODE | REJECT:refactor | - | goat_04 | refactor(server): move the terminal open, attach and restart handlers out of ws.ts |
| 2594bf872f | 2026-12-05 | CODE | REJECT:test-only | - | goat_04 | runtime updates: red-first tests for gating OpenCodex updates on its own plan (in flight, bound token, refused |
| 2598ce7a5a | 2026-09-25 | CODE | NEW | wslenv-cross-boundary-env #71 | coordinator | feat(desktop): honor the standard OTLP variables in the main process and WSL backends (#13641) |
| 25a132ca26 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(web): P3-T header terminal drawer toggle and drawer <-> right-panel terminal move |
| 25b02f4ba2 | 2026-05-08 | CODE | REJECT:no-windows-mechanism | - | goat_04 | Enable stricter Effect LSP rules (#2596) |
| 25b0ef01e8 | 2026-11-30 | CODE | REJECT:test-only | - | goat_04 | goat2_files: P3-F: search leaves out the host data folder for MCP workspace.search (P5-M): FilesService::searc |
| 25bdcf369a | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_04 | chore: drop leftover T3 tooling names and unused root folders (#661) |
| 25d1cf0efe | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(cua): a launched app with no window yet tells the agent to list its windows (#1716) |
| 25d20ab792 | 2026-02-24 | CODE | REJECT:no-windows-mechanism | - | goat_04 | rewrite |
| 25dcee00a6 | 2026-08-23 | CODE | REJECT:release-ci | - | goat_04 | perf(ci): speed up release builds and Windows packaging (#7975) |
| 25e04bc0bf | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(shared): annotate native shell discovery boundaries |
| 25e2849da8 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(memory): opt-in read-only Aside import profile (aside-semantic-v1) (#606) |
| 26221ac634 | 2026-11-17 | CODE | REJECT:test-only | - | goat_04 | test(server): Claude still asks before every other GOAT tool, and no outside client reaches the background wai |
| 2644cf0f0c | 2026-10-12 | CODE | REJECT:product-feature | - | goat_04 | feat(desktop): show SSH-launched threads by attaching the host's headless server (#95) |
| 264a08fa86 | 2026-10-15 | CODE | REJECT:test-only | - | goat_04 | test(server): integrate durable source policy with relay lifecycle |
| 2680afe935 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | Coalesce overlapping raw Git status reads per worktree |
| 269ac133b3 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_04 | records(next3-K1): 072254ddd3 rule 3 requests R1-R5, D5; quote IV (iv) |
| 26a5426c55 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_04 | docs(chase): N13b 5fac7e3776 merged into the integration branch at 126a321f9f; captures uploaded to #3519 |
| 26ce45d13e | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_04 | docs(chase): next3 K4 plan for the coordinator ruling |
| 26ce64c54a | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_04 | docs(chase): record completed U23 lane |
| 26cfd1c4f6 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_neon_w7_3c_4_providers_tokens: style(web): W7-3c slice 4 tokenize providers raw hexes via same-hex :root |
| 26d3d62103 | 2026-11-29 | CODE | REJECT:repo-specific | - | goat_04 | feat(host): terminal module over herdr-core (hc) local socket |
| 26dcddcca8 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): device tool cleanup and the CLI approval server hold up on busy hosts (#2043) |
| 26de1e4e29 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): bound Claude skill discovery and subagent transcript probes |
| 26e7da724d | 2026-11-17 | CODE | REJECT:refactor | - | goat_04 | refactor: move the server browser's tab state types and status profile fields out of files at their budget |
| 26f0f66855 | 2026-11-18 | CODE | REJECT:refactor | - | goat_04 | refactor(contracts): move provider capability parts out of orchestrationV2.ts |
| 26fc7a13e7 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_04 | records(N14): READY at 2a94ed4deb |
| 27064086a0 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(server): refresh sync status after agent merges (#35919) |
| 271364186c | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_neon_pr11_goat2_phone_tier1: feat(phone): add goat2-phone crate (pinned to lidge-jun/agent-iphone@39a9e0 |
| 272d6d747e | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(markdown): show the GitHub mark for github.com links (#10324) |
| 274aa9d0c7 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_mesh_s9: R-D S9: goat2-mesh link, one remote machine's card link, transport-free: jittered dials (v1 ret |
| 2758a8a6f7 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_04 | goat2_worktree_lsof: P5-W: lsof -w with completeness from its exit status (lidge fuse.portal warnings read as  |
| 2794ea1ad7 | 2026-11-21 | DOCS | REJECT:docs-only | - | goat_04 | docs(chase): record U55 second review fixes |
| 27bdf1aa14 | 2026-09-29 | CODE | REJECT:no-windows-mechanism | - | goat_04 | feat(codex): connect ChatGPT accounts with managed authentication (#14290) |
| 27bf560fb2 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_04 | fix(web): image viewer close button stays clear of the window controls (#13919) |
| 27bf56a860 | 2026-11-16 | CODE | REJECT:test-only | - | goat_04 | test(ssh): move the managed-server reuse test out of tunnel.core.test.ts |
| 27ccbe9dd5 | 2026-10-18 | CODE | REJECT:repo-specific | - | goat_04 | fix(devices): skip Apple device discovery on non-Mac hosts (#18159) |
| 27e8fd65f3 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_04 | records(k9): append the U05 resolution and final gate |
| 27f81e9563 | 2026-11-14 | MERGE | REJECT:already-covered-elsewhere | 3feea9f0f5 | goat_04 | Merge origin/dev into chase/t3-261114-web-settings-merge |
| 2821004fd6 | 2026-10-19 | CODE | REJECT:test-only | - | goat_05 | test(clients): prune redundant checks and retain compatibility guards (#21850) |
| 2826021985 | 2026-11-11 | CODE | REJECT:repo-specific | - | goat_05 | fix(pen): pen down during pen up leaves the node down under systemd and launchd (#2919) |
| 282934730a | 2026-11-15 | CODE | REJECT:test-only | - | goat_05 | test(server): move the provider maintenance runner fixtures to a testkit |
| 2829edcba0 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_mesh_penrun: R-D mesh: a Pen run is not lost for 30 s at 200 members (lane D G1b/G1c): the goat2-mesh sn |
| 283c7ac4ba | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix: normalize app icon glyph sizing (#5202) |
| 2844850115 | 2026-11-16 | CODE | REJECT:refactor | - | goat_05 | refactor(shared): move classifyError out of nodeSqliteClient.ts |
| 28457b4f45 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(web): a failed send leaves the timeline and waits in the stash when a new draft was typed (upstream efd683 |
| 284a3ea492 | 2026-11-30 | CODE | REJECT:product-feature | - | goat_05 | goat2_neon_w3_timeline_desktop_wiring: Wave 3-3: wire Wave 1 desktop preload bridges (deep-link, open-file wit |
| 2865fec868 | 2026-12-04 | CODE | REJECT:repo-specific | - | goat_05 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat/goat2-pi-verify-03-2e660d1c7d8d0806 (b |
| 2867f593f1 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(browser): isolate popups, inspect safe OOPIFs, harden Korean masking & browser _verification (BD-201, BD-2 |
| 28683cf6ea | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_remote_actions_parity S2: /side and Fork on a thread of another machine run on that machine |
| 2882efcb05 | 2026-10-15 | DOCS | REJECT:docs-only | - | goat_05 | docs(memory): record the Node-only import reader decision |
| 288fd6585a | 2026-12-04 | CODE | REJECT:test-only | - | goat_05 | goat2_pr_card_state@c7693dd8fd7 squashed after settings fleet scope (desk): default_selection_update_frame set |
| 28be7e93e0 | 2026-11-07 | CODE | REJECT:test-only | - | goat_05 | feat(server): GOAT Bot uses older notes that match the message (#2610) |
| 28c32d20c3 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(server): send telemetry through ingest.t3.codes (#15028) |
| 28c6dc57b6 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_l1_s1_remote_start: person-origin remote thread start from Fleet (ui_start_thread/1, keyed receipts), fa |
| 28d3205112 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(ssh): remote Node engine check survives bundling and SSR transforms (#377) |
| 28d7fa1d00 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): N7 part 2 third fix round (older-server gates, N7bF2-P2-1, P3-1..3), head 645abbd7b7 |
| 28e5f7243d | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(pen): encrypted mesh with Google sign-in and a local dashboard so machines attach in seconds (#2784) |
| 28ee66d548 | 2026-11-21 | CODE | COVERED-NOT-CITED | npm-script-runs-under-cmd (REF dropped on verification: Runs agent shell source under Git Bash; does not conce | coordinator | fix(acp): Devin's terminal commands run under Git Bash on Windows, not cmd.exe (#40418) |
| 2912a963b9 | 2026-11-11 | CODE | REJECT:repo-specific | - | goat_05 | fix(server): goat update -y restarts a Windows server started by hand (#2917) |
| 293de77d56 | 2026-12-05 | DUP | DUP | 1c773d822a | patch-id | feat(mcp): Tier 1 SAFE-NOW MCP prompt, catalog, ergonomics & concurrency diet (0% compat impact) |
| 2946aea47f | 2026-12-05 | CODE | COVERED | detached-child-console-windows | goat_05 | goat2_spawn_cloexec slice 2: goat2-host-memory metered-network probes spawn under the spawn lock |
| 294c095ae1 | 2026-11-29 | CODE | REJECT:release-ci | - | goat_05 | fix(lifecycle): final review a65106bb77 findings (lost stop reply, restart owns its child, stdin EOF through t |
| 2981187f00 | 2026-11-12 | CODE | REJECT:release-ci | - | goat_05 | fix(scripts): worktree setup works on a machine whose Node is not the pinned release (#3018) |
| 2988f61904 | 2026-11-01 | CODE | REJECT:test-only | - | goat_05 | test(cua): cover replaced admission refusal |
| 299404a754 | 2026-09-08 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(desktop): add cross-platform window capture (#8103) |
| 299a2b9b03 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_05 | t31 goat2_deflake_widget_coalescing@2c8a83add1e |
| 299b22f5e3 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_engine_acp-index-p2: P2-B registry index reload: a bounded log of recent refresh tokens means each refre |
| 299e22a074 | 2026-12-03 | CODE | COVERED | env-path-vs-PATH-casing | goat_05 | Resolve Claude managed paths on Windows |
| 29a6b87329 | 2026-12-06 | DUP | DUP | 23ac7b6d09 | patch-id | cxc/acp-fixes: ACP Antigravity extraRoots/autoReview, pre-init exit diagnostics, settled-turn cleanup, and ses |
| 29bc422519 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_05 | records(N3): second dev merge on chase/t3-261114-next-dev2 at d1177ac841 (dev 522970fddb); fork delta equal to |
| 29d1e4a1a3 | 2026-11-21 | CODE | REJECT:test-only | - | goat_05 | test(goat-bot): reproduce trigger release and upgrade regressions |
| 29edde2acb | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_05 | Record prepared release slices, upgrade proof and Nightly hold |
| 29ef56aaf1 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_p6_i18n_web: TS-only cycle 2: GOAT 2 text outside the web catalog moved in (bot home/sidebar, Routines,  |
| 2a01f2594d | 2026-10-13 | CODE | REF | max-path-260 #76 | coordinator | fix: tests no longer leak goat-* temp directories, and CI fails when they do (#180) |
| 2a03267ae1 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_05 | records(next3-K1): rows 0af2, m1, m2, 1de3; quote claims 3 |
| 2a27e15355 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(server): server tests resolve the macOS temp dir symlink (#21442) |
| 2a390505cb | 2026-11-23 | CODE | REJECT:test-only | - | goat_05 | test(server): adapt registry isolation to npm outdated |
| 2a414429e5 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(server): one-shot helper output is bounded instead of buffered without limit  (#1991) |
| 2a4ee33982 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(mobile): choose the microphone order for voice input (#17896) |
| 2a4f438d5a | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(ssh): hubs use the GOAT app server on hosts that run the app, instead of a second server (#1709) |
| 2a528880c0 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_05 | Preserve bot note provenance during migration |
| 2a5c53fee2 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): S4 merged; follow-ups S4F-P3-1..3 recorded |
| 2a696fd5d7 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): record U18 worktree provisioning results |
| 2a7027f1fa | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): record next3 TF1 dev tooling |
| 2a778f7a6e | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(web): shell commands in the timeline are syntax highlighted (#15037) |
| 2a7bd1673c | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(provider-grok): Grok health checks no longer start Grok's updater (#18075) |
| 2a93885bac | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(connect): relay client updates itself and skips incompatible cloudflared (#17275) |
| 2aa5f095fc | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(server): run the background service on macOS via launchd (#6286) |
| 2aa73985ea | 2026-04-09 | CODE | REJECT:no-windows-mechanism | - | goat_05 | Refresh local git status on turn completion (#1821) |
| 2ab4f4b68e | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(server): give each agent thread its own TMPDIR (#1278) |
| 2ab72ad83b | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): record K3 fix round 1 |
| 2abb767090 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(server): overload backoff, early worktree branch refusal, safer Antigravity writes (#74) |
| 2ae63f4aa2 | 2026-03-04 | CODE | COVERED | kill-hits-one-pid-or-the-whole-tree | goat_05 | Fix shell: true side effects on Windows (orphaned processes, swallowed ENOENT) |
| 2b024053a3 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_updater_parity: review R2 fix: admission never reopens while the updater may stop the server |
| 2b03057f4e | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(web): Escape on a menu inside a sheet closes only the menu (#3245) |
| 2b05bf46a6 | 2026-11-16 | CODE | REJECT:refactor | - | goat_05 | refactor(contracts): move the orchestrator MCP capability schemas into orchestratorMcpCapabilities |
| 2b0e75ae7f | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_bot_watchdog_blockers: goat2_bot_watchdog_blockers: W3b-Watchdog-Blockers (GOAT2_BOT_WATCHDOG stays defa |
| 2b1f47244f | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(computer-use): setup says when GOAT Computer Use did not answer instead of asking for permission again (#3 |
| 2b28b46daa | 2026-10-20 | CODE | REJECT:repo-specific | - | goat_05 | fix(server): updates no longer keep every old runtime on disk (#22253) |
| 2b40bee6a3 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_p0_run_lifecycle_memory: P0-03.2 (GOAT 1 #3444): a Codex turn that starts after GOAT settled its start i |
| 2b46941940 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_ui_mesh30: mesh-30 spec (PRD perf.md #14, lane D contract docs/parity/mesh-30.md): apps/web/e2e/mesh-30. |
| 2b52ae76c1 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(ssh): the download failure advice pins GOAT_HOME so the install lands where the runner looks |
| 2b5cd426e6 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_hot_w2_mesh: PART_HOT Wave 2 W2-mesh, Pen mesh glue into goat2-host-mesh (layer 3) |
| 2b60d6b30b | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_05 | next3 K5: answers to review questions (a)-(g); prepared fixes (local) |
| 2b6c291be9 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(server): a Claude account with no rate-limit data no longer stays unsupported (#18624) |
| 2b741e943f | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_05 | runtime updates R1: OpenCodex gate before unpinned ocx update and no unpinned Child update; CODEX_HOME from th |
| 2b745efe57 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(usage): price new models without waiting a day for the rate table (#9202) |
| 2b82f8a5b8 | 2026-11-20 | CODE | REJECT:refactor | - | goat_05 | refactor(client-runtime): extract mobile attachment upload registry |
| 2b91a417cc | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_host_fixes_usagestale: E2 provider usage status host part (C5-17): stale when the reporting session (thr |
| 2b97bf4821 | 2026-11-29 | DUP | DUP | 1c889c75d0 | patch-id | goat2_mcp_coding: group MCP registry and enforce metadata contracts |
| 2b9930dc8c | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_p6_voice_host: P6 offline voice host: model catalog, download with progress, selection persisted across  |
| 2b99475459 | 2026-11-18 | CODE | REJECT:refactor | - | goat_05 | refactor(source-control-github): move toFileViewedState to gitHubFileViewedState.ts |
| 2baeaf8410 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_05 | Add git text generation port and prompt helpers |
| 2bb462c33f | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(cua): a desktop diff names the full observation whose numbers stay valid (#2277) |
| 2bc2e7761b | 2026-11-18 | CODE | REJECT:refactor | - | goat_05 | refactor(web): move the composer's SSH continuation out of useComposerSend |
| 2bc5e14ee2 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_05 | chore(chase): next2 CF1 record for the second fix round (head bd3901fca9) |
| 2bda69a8d6 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_05 | W2-service: goat2-host-service lib.rs and deps, fmt, lower goat2-host-src-lines to 288504 |
| 2c1160783e | 2026-10-08 | CODE | REJECT:refactor | - | goat_05 | refactor(settings): drop the legacy per-driver providers map (#17300) |
| 2c199aacac | 2026-07-20 | CODE | REJECT:ui-only | - | goat_05 | fix(desktop): preserve main window bounds (#3851) |
| 2c1b35b62a | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_mcp_meta: P5-M slice 1: meta MCP surface: describe detail levels, untruncated full entries, guide search |
| 2c21693755 | 2026-12-05 | CODE | REJECT:test-only | - | goat_05 | goat2_win_codex_npm R2: the verbatim-only test folder is npm. (Win32 drops a segment's single trailing period; |
| 2c286c6d65 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(pen): status lists bound-invite features; close bound invite gaps from final review (#3120) |
| 2c301fd0c4 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(shared): validate cloudflared with the version subcommand (#9880) |
| 2c37a43bae | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_mesh_wire: R-D contracts: remote card cursors (owner option B; lane C required review PASS on 95a177f6cb |
| 2c4cc7dde6 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_05 | Implement bot wait registration and queries |
| 2c4e279cab | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(cua): computer use never controls system and credential apps, and organizations can block more (#2284) |
| 2c5361d30f | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix: proxied usage limits follow the hub's model routing and show on the thread card (#30778) |
| 2c54f2ff17 | 2026-09-13 | CODE | REJECT:release-ci | - | goat_05 | ci(release): build CLI archives for five targets, each on its own architecture (#11605) |
| 2c5a96945c | 2026-11-16 | CODE | REJECT:refactor | - | goat_05 | refactor(server): move layerProviderEventLoggers out of server.ts |
| 2c734225ec | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_host: one registry probe per instance at a time |
| 2c80e0e9b8 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(server): read Azure DevOps pull request templates (#22881) |
| 2c861d5f7e | 2026-11-30 | DOCS | REJECT:docs-only | - | goat_05 | structure: keyed MCP state namespaces (20_data), runless approval seam for coding MCP (30_wire) |
| 2c8a83add1 | 2026-12-05 | DUP | DUP | 299a2b9b03 | patch-id | fix(ws): arm widget coalescing tick on fresh burst instead of flushing on expired tick |
| 2c929f6f21 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): record U46 focused importer sweep |
| 2c9cfbbbe5 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_passkey_packaged_reachability: landed by warm desk (MT18 queue; approved e31b46f092) (squash of goat2_pa |
| 2ca5382c8d | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_engine_acp-resolve-program: P2-B: ACP resolve_program always returns an absolute path anchored at the ch |
| 2cb61169e0 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_pen2: R-A slice 1: goat2-pen pipe and forward stop on SIGHUP like SIGTERM (nohup keeps ignoring it) so a |
| 2cbd273b12 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_05 | chore(chase): squash U45 Git refresh, refs and source-control actions (2/3) |
| 2ce5d31b09 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_05 | records(261114): P1 integrated pass, web and desktop, first sitting on e04442e66c |
| 2cf36d6d98 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_secret_redaction_crate: P3-V crates/goat2-secret-redaction (Rust redaction engine as its own crate, goat |
| 2d04c9426b | 2026-12-04 | CODE | REJECT:test-only | - | goat_05 | goat2_ci_device_etxtbsy: device: ensure_agent_device_shim publishes shim + launcher via temp file, fsync, clos |
| 2d070c3e70 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): N9b part 2 record (L408, goat#3491, a3cde98425 remainder, gate) |
| 2d28eeca6f | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_mcp_coding: group MCP registry and enforce metadata contracts |
| 2d28ef593b | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_05 | style(devlog): format planning records so goat-check passes |
| 2d3edfc12f | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): record U24 partial lane |
| 2d414e3307 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_hot_w2_engines_desk: W2-engines: providers/mod.rs and engine/acp.rs moved into goat2-host-engines behind |
| 2d5464afbc | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(server): preserve native provider executable paths during updates (#9850) |
| 2d556806df | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_neon_botchat_timeline_media: feat(web): upgrade BotChat to V1ThreadTimeline, wire media assets/lightbox, |
| 2d56f0adc9 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): record U40 progress and rulings |
| 2d679f89be | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(screen): desktop reads are always full, so a second observe and later clicks work on goat.7 (#2098) |
| 2d8e5b472b | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_05 | chore(chase): squash U53 provider host, capabilities and smaller adapters (1/2) |
| 2dac5fbf53 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | v1 context menus draw with v1 styles: showV1ContextMenu moves each menu level from <body> into the [data-v1] p |
| 2db144b54c | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_hot_1c_cua: PART_HOT Wave 1c, cua moved into goat2-host-cua |
| 2db675aeff | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(usage): respect provider account homes (#11485) |
| 2dc2aca1db | 2026-10-31 | CODE | REJECT:product-feature | - | goat_05 | feat(screen): Windows point clicks are checked against the driver window basis (#2299) |
| 2dd87a4047 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_05 | perf(web): run the React Compiler natively instead of through Babel (#20114) |
| 2e1b3963ed | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(server): Codex turns keep running through GOAT server restarts (#2459) |
| 2e2c3785b1 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): S4 record carries the READY acknowledgement |
| 2e3eabe8ad | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix: seven small test, CI and tooling fixes from the issue backlog (#3115) |
| 2e40396149 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): record K3 wire compatibility plan |
| 2e42f3fdf6 | 2026-04-13 | CODE | COVERED | node-path-host-delimiter | goat_05 | Improve shell PATH hydration and fallback detection (#1799) |
| 2e5d0aadf4 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): restore the lane table's spacing; only the N13b row changes |
| 2e66b1fdfc | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(web): live background-work banner no longer hides behind the update notice (#5595) |
| 2e688a53cf | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_05 | docs: keep internal guides focused on architecture (#9755) |
| 2e74ae4880 | 2026-11-18 | CODE | COVERED | env-path-vs-PATH-casing | goat_05 | fix(acp): Devin terminals no longer inherit the launching thread's T3 MCP credentials (#26652) |
| 2e86958b1c | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_05 | records(N4): coordinator 17:02:01 verbatim (N4c quick run green; waits for r2) |
| 2e8997e5ef | 2026-11-30 | CODE | REJECT:test-only | - | goat_05 | goat2_thread_store_native: C5-8 native agent history fold: one entry per (driver, subagentId) incl. late items |
| 2e8d70b232 | 2026-10-18 | CODE | NEW | explorer-forward-slash-switch #74 | coordinator | fix(server): opening a folder in File Explorer no longer lands on the wrong folder (#18549) |
| 2e99a607fc | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(desktop): bundle the computer use helper on macOS (#1351) |
| 2eae30a047 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_05 | Count real relay events and bound member dial windows |
| 2eb099fdc8 | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(web): cmd+click sidebar PR numbers open in the browser (#6378) |
| 2ebe280e56 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(scheduled-tasks): replay dedupe and coalescing for webhook deliveries (#22234) |
| 2ec2f9c873 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(mcp): add durable capability-bound external MCP bidirectional mailbox |
| 2ed4be69a0 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(ssh): runtime replacement never strands a host, and an old build reports a newer database once (#645) |
| 2edddbc847 | 2026-10-20 | CODE | REJECT:test-only | - | goat_05 | test(desktop): prune low-value tests in desktop (second pass) (#22589) |
| 2edeeda616 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(server): delete thread-bound automations with their thread (#22070) |
| 2ef15a816a | 2026-11-18 | CODE | REJECT:refactor | - | goat_05 | refactor(mobile): move the redirect decline step out of ThreadDetailScreen |
| 2efb8178d8 | 2026-09-21 | CODE | REJECT:repo-specific | - | goat_05 | fix(clients): keep backslashes in copied Codex citations (#12243) |
| 2f021ee7d3 | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(opencode): out-of-funds failures show OpenCode's message instead of a usage limit (#22596) |
| 2f31662e30 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_05 | goat2_win_forge_acp_tests: lane doc (parked): 46 goat2-host-forge Windows failures and goat2-engine-acp probe_ |
| 2f4282faec | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_live_visuals_host: visuals.allowCdn contract, progressive CSS @layer bootstrap, streaming tabs, and prom |
| 2f55b3d50d | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_05 | perf(server): idle agent sessions free their memory after 2 minutes (#41174) |
| 2f575cbba8 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(cursor): models added to the account run in workspaces that already ran Cursor (#39246) |
| 2f653dffee | 2026-12-03 | CODE | REF | createprocess-cmdline-32767 #76 | coordinator | goat2_cl_1400_git_status_p2: Version Control local-first P2 follow-ups |
| 2f6bbffc06 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(provider-core): built-in computer use skill replaces the one-paragraph prompt (#1250) |
| 2f7616ef17 | 2026-09-13 | CODE | REJECT:release-ci | - | goat_05 | ci(release): build the JS bundle once and run every platform and architecture in parallel (#11606) |
| 2f79d3e278 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_05 | records(10.028): K2 plan GO; cap five; the shared useComposerSend.ts move-out |
| 2f7d30d362 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_05 | chore(computer-use): pin Cua Driver 0.38.0-goat.9 (#2150) |
| 2f98df1eb7 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): record U46 importer regressions |
| 2fa37ec183 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_05 | [codex] Enforce canonical Node namespace imports (#3238) |
| 2fb99a7a66 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(server): only run provider updates through the installer that owns the binary (#9325) |
| 2fc6762395 | 2026-08-15 | DUP | DUP | 5e13f53571 | patch-id | fix: restore CLAUDE.md symlink target (#3929) |
| 2fce84a1d4 | 2026-04-12 | CODE | COVERED | cmd-shim-reparses-argv | goat_05 | fix: quote editor launch args on Windows to support paths with spaces (#1805) |
| 2fcefc9abf | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(shared): hydrate Nushell environments in CLI and desktop (#7894) |
| 2fd1e63575 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_w6_pool_c4_brain_fence: carry the Pool brain fence through every bot MCP write and remote_dispatch, re-c |
| 2fe86d83ee | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(server): the computer-use lease proxy can follow a thread's controls in one MCP session (#1629) (#1670) |
| 2ff7201806 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(provider): spawn failures with no working directory keep their real cause (#2476) |
| 30034ecedc | 2026-06-18 | CODE | REJECT:no-windows-mechanism | - | goat_05 | Add archived threads and mobile file viewer (#3155) |
| 300d37e709 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_right_panel_git_pr: right panel S4: commit dialog file rows open the file in the editor at git's working |
| 300d4d566a | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_05 | [codex] Structure missing provider command failures (#3384) |
| 300e356993 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_coding_ui_settings_projects: P5-U Settings > Projects: v1 ProjectSettingsPanel over the host projects fe |
| 300f7f9d45 | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(web): block-level Markdown in the rich text composer (#14677) |
| 300f7fd11d | 2026-06-04 | CODE | REJECT:refactor | - | goat_05 | [codex] Avoid shell for system executables (#2950) |
| 30175a8af0 | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(web): restore unified activity logs and composer banners (#8734) |
| 301873fc3c | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_05 | goat2_win_ssh_real_openssh: the pin lock only creates missing folders, so Forget works where a write or use is |
| 301ff1933f | 2026-11-18 | CODE | REJECT:refactor | - | goat_05 | refactor(server): move Claude's live selection helpers into their own module |
| 302323a64b | 2026-03-02 | CODE | COVERED | pathext-bare-name-enoent | goat_05 | Fix Windows command detection and branch checkout error flow |
| 3024921ab0 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_screen_run_portref: P3-S app port change (owner ruling, both lanes OK): AppCallCtx.target_ref = the acce |
| 30267716fa | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_05 | feat(cua): computer use reaches agents, asks before it runs unattended, and checks each host's screen (#697) |
| 302aef3c19 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_05 | chore(chase): record lane N5 review fix round ready at 51b9ca4e92 (N5-P2-1, P2-2, P3-1..P3-4) |
| 303ff5a299 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_05 | next3 K5: READY rule quoted; gate on pushed head 50e90aaac3 |
| 306c854b8b | 2026-11-30 | DUP | DUP | 1e9945bc8e | patch-id | engine-support: new crate with time (rfc3339 ms format, provider/strict parse) |
| 306ec4bb84 | 2026-04-19 | CODE | REJECT:refactor | - | goat_05 | Refactor OpenCode lifecycle and structured output handling (#2218) |
| 308103ef7a | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_diff_comments: line comment to the composer (P3-D slice 4): Changes tab line comments wait as removable  |
| 30962c9000 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_05 | host projects: projects.json store (atomic writes, 30-day sweep), v1 ProjectService/ProjectCommands rules, goa |
| 30a4053fc5 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_05 | Deploy apps/marketing from ad80c3da917a294d48107f0bd03ec5e0c93df5a8 |
| 30a40980fd | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_05 | cxc/webhook-redaction-and-backoff: Security Wave 4 P0-2/P1-4: scrub webhook credential headers/query before ou |
| 30acb80261 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_p6_health_ui: TS-only: Part 6 disk warning title/body/Free up space in 9 languages (web catalog diskWarn |
| 30b080876e | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_05 | records(K7-review): the conn and wire reviews of 9fb762a2b5, verbatim |
| 30b71c05d8 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_neon_w7_shell_rail_polish: feat(web): #4 Shell Polish (G23 resizable sidebar, narrow fluid gutters & 700 |
| 30c03e34c1 | 2026-10-27 | CODE | REJECT:ui-only | - | goat_05 | feat(web): Liquid Glass appearance style (#1805) |
| 30c110263f | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | goat_05 | chore(chase): follow t3code main through 743bb8cf3d (#2780) |
| 30d120e8a1 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): next3 K4 fix round, rulings 01:14-01:23 quoted, READY 2 at ac36255ec2 |
| 30de067e9d | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_05 | goat2_sb_0450_child_rows_v1_structure: restore GOAT 1 sidebar launch fold, Lineage/Previous agents details, an |
| 30e1853e7a | 2026-12-04 | CODE | REJECT:test-only | - | goat_05 | goat2_right_panel_git_pr: right panel S1: details card Version Control = GOAT 1 (split quick action + chevron  |
| 30e7866181 | 2026-11-29 | CODE | REJECT:repo-specific | - | goat_05 | fix(lifecycle): final review 570fbc8bc4 findings (ownership at stop/detach, per-replacement identity, quit ask |
| 30f128faba | 2026-09-04 | CODE | REJECT:test-only | - | goat_05 | test: skip symlink fixtures where the host cannot create symlinks (#9566) |
| 3117be980b | 2026-10-19 | CODE | REJECT:test-only | - | goat_05 | test(runtime): prune duplicate cases and unused test-only exports (#21851) |
| 311d4b6b29 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): next3 K10 record: rulings quoted, R4 R7 R8 and the R9 move-outs |
| 31322fcfb0 | 2026-11-30 | CODE | REJECT:test-only | - | goat_05 | goat2_host_fixes_keytx: keyed store API for domains that settle their own MCP key (P5-M operation producers):  |
| 3158ab19bc | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_05 | records(next2-X1): wording of the both-sides note |
| 316b3ea812 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): append U01 review fixes and integration evidence |
| 318201caa5 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(server): probe only owned preview listeners (#16687) |
| 31829c2b8b | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_05 | cxc/e-web-inbox-unify: Wave E Web Inbox Unification (B-F09): unify Web Inbox onto canonical host SubscribeInbo |
| 3182a54238 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_05 | chore(chase): close cycle 261114 (upstream through 93cbca3fcbd, #3397 in dev 02511156b0) (#3173) |
| 318cfa5fec | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): S4 auth lane record (goat#3657, goat#3522) |
| 3190c5799b | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_05 | docs(chase): record U48 lane |
| 3194ff2351 | 2026-12-05 | CODE | REJECT:product-feature | - | goat_05 | Add cross-platform host power source probe |
| 319580ce94 | 2026-11-29 | CODE | REJECT:refactor | - | goat_05 | Lift pinned Ghostty terminal renderer and assets into GOAT 2 |
| 31a37ccccb | 2026-10-24 | CODE | REJECT:product-feature | - | goat_05 | feat(desktop): GOAT Computer Use helper for Windows (#1229) |
| 31aea68ba5 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_05 | P3-B automation port contract, review FAIL on 34e16bd fixed: secret-memory-full is a mandatory guard input (an |
| 31be3e9b49 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_05 | fix(server): apps opened from T3 Code no longer inherit ELECTRON_RUN_AS_NODE (#20206) |
| 31c5a2170b | 2026-11-15 | CODE | REJECT:repo-specific | - | goat_05 | fix(mobile): reference links resolve across folds and artifact cards in chat replies |
| 31dfe3596e | 2026-06-25 | CODE | REJECT:release-ci | - | goat_05 | Fix Electron dev and packaged renderer startup (#3557) |
| 31ea0dd667 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_06 | docs(chase): record U56 settings queue |
| 3204e65c65 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_rb1_memory_onnx: restore semantic search with CPU inference and long input windows (Opus APPROVE d500721 |
| 32083a0273 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_06 | C5-23 browse_directory (P5-U Add project; v1 filesystem.browse): closed frame {reqId, clientRequestId, partial |
| 320f249a31 | 2026-02-25 | CODE | REJECT:no-windows-mechanism | - | goat_06 | harden transport |
| 3213a0c77b | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): closing a Claude session no longer leaves plugin MCP servers running (#19322) |
| 3223cdd3f4 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(preview): a filled password stays masked when a page echoes it encoded or the field is edited (#1897) |
| 322f76e96f | 2026-11-07 | CODE | REJECT:test-only | - | goat_06 | test(server): handle Windows paths in intake fixtures |
| 324ddda314 | 2026-08-18 | CODE | COVERED-NOT-CITED | cmd-c-newline-not-separator (REF dropped on verification: Triage feature does not document or fix newline term | coordinator | feat(cli): npx t3 triage hands broken installs to your own coding agent (#6563) |
| 324faa07b1 | 2026-11-16 | CODE | REJECT:refactor | - | goat_06 | refactor(ssh): move the runner's archive download and unpack steps out of tunnel.ts |
| 3266f33016 | 2026-12-03 | DUP | DUP | 2f653dffee | patch-id | fix(forge,web): address Opus R1 P2 findings (mutation flight key, PR recheck, Windows pathspec cap) |
| 3272319437 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_06 | cua(w2-d): address Opus 5.5 review findings F1-F10 (session expiry, helper Esc tap, host-verified guide probe, |
| 32798267ad | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): a mid-turn usage update no longer hides a failed probe (#15116) |
| 327a29ef56 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): one-shot initializers no longer race (#16260) |
| 328b6cd278 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(server): GOAT Bot's session answers first with its own first line (#2162) |
| 3294a6f35f | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_06 | docs(chase): record U59 recovery rulings |
| 329a84e433 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_engine_acp-kill-oracle: P2-B ACP: a test-only hook forces exit -> observe -> kill -> reap, so the leader |
| 32b8837210 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_06 | docs(chase): next3 K7 row 4 move proof and mirrored hunk in the new file |
| 32c1f98a02 | 2026-03-28 | CODE | REJECT:no-windows-mechanism | - | goat_06 | Fix Linux desktop Codex CLI detection at startup (#1100) |
| 32cb545600 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2(screen,cua,host): extract goat2-screen and goat2-cua workspace crates (Wave 3A) |
| 32d17d3db5 | 2026-07-02 | CODE | REJECT:no-windows-mechanism | - | goat_06 | Add adaptive split-view layout for iPad/mobile workspace (#3514) |
| 32d89806d7 | 2026-03-03 | CODE | REJECT:no-windows-mechanism | - | goat_06 | Extract desktop update state helpers and improve update UX |
| 32d8f8f0d0 | 2026-10-20 | CODE | REJECT:test-only | - | goat_06 | test(server): prune low-value tests in orchestration-v2 (second pass) (#22599) |
| 32e7844837 | 2026-07-05 | CODE | REJECT:no-windows-mechanism | - | goat_06 | Fix mobile legend anchor under automatic iOS insets (#3684) |
| 32f3c37aea | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(browser,desktop,voice): harden headless redaction/eval timeout, wire BD-210 popup isolation, and abort web |
| 33118d9ab2 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | goat_06 | Add T3CODE_OTLP_PROTOCOL to allow protobuf protocol (#11224) |
| 332d12a8c6 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_06 | Deploy apps/marketing from 85920591b01404335fa1997216a09480bb949783 |
| 3332dd545e | 2026-12-01 | DOCS | REJECT:docs-only | - | goat_06 | goat2_memory_files: lane MEM M1: lane brief and v1 memory research notes (docs only, no review per PART1 rule  |
| 333e80a6a3 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_mem_2315_bekko_onnx_runtime_and_wiring: landed by warm desk (MT18 queue; approved 6d686ef014) (squash of |
| 334013be81 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(mobile): open images in a progressive native iOS gallery |
| 335852642e | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_06 | docs(chase): record U59 settlement ruling |
| 337056afde | 2026-11-21 | CODE | REJECT:test-only | - | goat_06 | test(ssh): keep bounded probe logs under the file-size limit on Linux |
| 339179f50a | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(pr): delete branches after merge or close (#19257) |
| 3394f420d7 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_git_sync_wire_desk: git sync items 1-4 + post-W2 wiring: Pull (git_pull frame/result + HostStatus.gitPul |
| 33ba4dd582 | 2026-11-14 | DUP | DUP | 17c7ae84c2 | patch-id | fix(desktop): accept WSL names with edge punctuation |
| 33ba8e2ed3 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(web): Windows Defender notice starts folded to one line (#1070) |
| 33c1fbc148 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | goat_06 | perf(ssh): a Windows launch starts its server and waits for its listener in one PowerShell |
| 33cf546de6 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(host): MCP thread.start projectId (P5-M S21) |
| 340dbbb36e | 2026-04-06 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(web): unwrap windows shell command wrappers (#1719) |
| 340ee237bf | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(usage): show Antigravity Gemini limits when one quota endpoint omits them (#20081) |
| 3410e430d3 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(devices): bump agent-device to 0.21.24 for native Windows hosts (#17706) |
| 3412097bff | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(server): show and redeem Claude banked resets (#13118) |
| 3413869e5c | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(provider-core): bound status probe output while draining pipes (#37936) |
| 34148e0d05 | 2026-11-16 | CODE | REJECT:test-only | - | goat_06 | test(server): move the settled command-read tests out of ProjectionStore.test.ts verbatim |
| 3417bc3856 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): service updates no longer fail on full disks or large databases (#19311) |
| 341f088678 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_fleet_ui: R-E slice B: this device's fleet feed: persisted device id (v1 environment-id) + v1 environmen |
| 34252d8ac4 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_p4_fleet_host_fields_relay: fleet Q17.3: rolling 24-hour Pen relay DATA bytes for this host's bound peer |
| 3428b8c51f | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_06 | providers: the agent check applies to acpRegistry instances only, so a stray acpAgentId stored on a built-in d |
| 342ab734c7 | 2026-11-16 | CODE | REJECT:refactor | - | goat_06 | refactor(server): move the delegated task wake policy out of Orchestrator.ts verbatim |
| 342f2ef2b3 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): AppImage launches delete the legacy versioned compile-cache folders |
| 343061a053 | 2026-06-10 | CODE | REJECT:no-windows-mechanism | - | goat_06 | Misc chrome polish: header badges, plan sidebar, diff panel, empty state (#3027) |
| 34361b7cfd | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(web): reload WSL distributions when reopening Access settings |
| 343db2c328 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(web): reorganize settings pages (#9354) |
| 344213eec7 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(web): preserve picker paths and check file readability |
| 34430e3514 | 2026-03-04 | CODE | REJECT:refactor | - | goat_06 | windows dev |
| 344baa7551 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_06 | docs(chase): lane N6 merged at e1c031a498; review follow-up head e74a5be389 (N6-P3-1..7, P2-1, goat#3557, goat |
| 345af7f4ca | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_06 | goat2_win_codex_npm R1: a Windows path rooted on the drive (\tools\codex.exe, /nonexistent/codex) joins the ch |
| 345f583ba6 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_06 | docs(pen): service registration wording says what the evidence shows, and the close test checks the reader pat |
| 346173b81c | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_cl_0525_clone_repository_flow: clone repository flow slice 1 (host only: WS project clone contracts + cl |
| 34715fa9d3 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_06 | providers: the list carries each instance's latest rate limits (ServerProviderEntry.usage), dropped when the a |
| 348162ce94 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(pen): the real-ssh jump case puts ProxyJump first, a route that skips the host key check is refused, and a |
| 34855c91f9 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): full access refuses every common terminal and launch_app URL handoffs (#2490) |
| 348888a767 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): skip local Codex binaries missing codex-code-mode-host (#19154) |
| 34984881d4 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_06 | chore(computer-use): pin Cua Driver 0.38.0-goat.10 (#2168) |
| 34a03f56d3 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_mcp_coding: P5-M follow-up: workspace.search data-folder exclusion, thread.merge_back v1 input, keyed th |
| 34a0fcf396 | 2026-12-06 | DOCS | REJECT:docs-only | - | goat_06 | goat2_chat_media_parity: docs-only: record landed S4b-host/S3 squash SHAs and green Linux post-merge check (S6 |
| 34aa63515e | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_mobile_data: M-B S1e: phone_hello from the generated contract (b50a725e173) with the host serde rules (l |
| 34aec9c649 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): goat_thread_read returns the newest items and fits in agent context (#33428) |
| 34b09ed311 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_06 | coding UI (P5-U slice 1): v1 thread row menu, snooze menu and custom snooze dialog on the thread sidebar |
| 34b31a1766 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(web): v1 right panel tab frame in thread mode (P3-W) |
| 34bb18c8cf | 2026-05-13 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(marketing): Made marketing site less cringe (#2681) |
| 34bd81fedb | 2026-11-30 | DUP | DUP | 19d7226699 | patch-id | goat2_mcp_coding: bring upstream html.render and bot notes entries under the registry contracts |
| 34c5a6d446 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(web): detect software keyboard before handling composer Enter (#21763) |
| 34e16bd55b | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_06 | P3-B automation port contract, review FAIL on 9696e78 fixed: secret memory never evicts (full -> refuse), ever |
| 34e299e1de | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(shared): prefer newer direct reset reports |
| 34e631f05d | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(web): move the update button to the app rail and name what it updates (#337) |
| 34ec8a86fb | 2026-05-08 | CODE | REJECT:no-windows-mechanism | - | goat_06 | [codex] add configurable automatic git fetch interval (#2605) |
| 34ec8f54d8 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(engine-helper): lift OpenCode configuration primitives |
| 34f7270264 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(hub): attach to Nightly app server and keep host_status encodable (#1827, #1828) (#1834) |
| 34f7839989 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(forge): harden live VCS status watcher retries, batch macOS FSEvents, and deflake broadcaster + forge_wiri |
| 3503dbc7d5 | 2026-03-09 | CODE | REJECT:no-windows-mechanism | - | goat_06 | pin  vite |
| 350d99869a | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | goat_06 | chore(chase): follow t3code main through cefb544af3 (#2533) |
| 35199838df | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_06 | Deploy apps/marketing from de584c4d6d1748fcea0237fba80430a7ba130e81 |
| 352710d497 | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(mobile): add offline iPhone voice input (#8614) |
| 352abb67bd | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_pen2_server: ship the Pen 2 node goat2-pen beside goat2-host in every server archive |
| 3537d47702 | 2026-02-15 | CODE | REJECT:product-feature | - | goat_06 | Add project script actions with run shortcuts and persistence |
| 353d8c55d8 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): refuse to share a T3 home with an older background service (#19715) |
| 3543f928fc | 2026-11-28 | DOCS | REJECT:docs-only | - | goat_06 | structure/: code-structure SSOT (map, processes, data, wire, deps, lanes, gaps) |
| 354a9d8979 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(scripts): worktree setup reruns on the pinned Node when pnpm is system_first (#3712) |
| 3563d6af97 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_06 | desktop(cua): classify real host target_<hex>/window:<id> vs browser UUID targets |
| 3566577acb | 2026-11-16 | CODE | REJECT:refactor | - | goat_06 | refactor(shared): move readSafeSqliteInteger beside the checkpoint worker helpers |
| 356f01d5f9 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_06 | ci(release): cross-build win-arm64 host binaries on lidge (#4170) |
| 35822884d1 | 2026-04-26 | CODE | COVERED | kill-hits-one-pid-or-the-whole-tree | goat_06 | Stop OpenCode refresh from leaking serve processes |
| 3588af742f | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(mobile): devices behind a hub keep working when an older pairing wins the route (#2429) |
| 359b30ebb7 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(mobile): compare iOS chip sources by UTF-16 |
| 35a737b2dc | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_06 | records(K5-review): the fresh review of 18c6644ea8, verbatim |
| 35b8e28954 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(server): screen cell rows say what the cell did, with an outcome subtitle (#2141) |
| 35bd52dd90 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_06 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat2/goat2_parity_rg1b2-abb15bece6e0bcfd ( |
| 35be904f2f | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | goat_06 | chore: bump vite-plus to 1.0 (#14462) |
| 35e2b0f756 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_neon_w8_skills_carry: W8-2: composer @/$/slash trigger search & globalSkillsFeed parity; in-thread revie |
| 35fa18089c | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): preserve late desktop wait answers (#3058) |
| 360bd7fc29 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_p4_fleet_host_fields_switch: fleet: persist a per-machine outbound connection switch, expose enabled on  |
| 3614891f20 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_06 | goat2_fleet_health_doc: lane doc: #3584 landed aa838a1822c |
| 3616ccda82 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): redact the GOAT MCP token from tool output (#1258) |
| 361f91af41 | 2026-12-03 | DOCS | REJECT:docs-only | - | goat_06 | goat2_backlog_audit_1203: docs-only: backlog audit P0-P5 + tonight's unlanded lanes (coordinator, sol) (squash |
| 3621f4fe4b | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_06 | no-pre-exec carrier R1 P2s: launcher refuses a mapped policy object over MAX rounded to a page; limits fd test |
| 363cecfb1e | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_06 | chore(chase): next2 CF1 record quotes the 10:39 answer (follow-up merged at b531d2511c) |
| 363fc594f1 | 2026-11-16 | CODE | REJECT:refactor | - | goat_06 | refactor(ssh): move three blocks out of files at their code budget |
| 364f5084d7 | 2026-10-15 | CODE | COVERED | atomic-rename-loses-to-scanner | goat_06 | fix(server): Windows Codex install uses system tar and retries rename (#18523) |
| 3653cb22ff | 2026-09-03 | CODE | COVERED-NOT-CITED | atomic-rename-loses-to-scanner (REF dropped on verification: Detects browser lock files; no atomic rename or s | coordinator | fix(desktop): address the browser import review left over from the stack (#9516) |
| 3662bd095a | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(shared): computer use excludes NordPass, Proton Pass and 1Password for Safari (#1633) |
| 36668dbe4f | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(desktop): share macOS permission onboarding (#11289) |
| 3674396ad1 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_06 | chore(chase): squash U44 desktop shell, native IPC and file actions (2/2) |
| 3682d47c27 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_neon_w7_v1_shortcuts: feat(web): W6-W4 verbatim GOAT 1 v1-lift Settings › Shortcuts with live local keyb |
| 36854f1447 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): an update backs up a symlinked database's -wal and -shm from beside its real file |
| 368b2c84a2 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_06 | docs(agents): name GOAT tools by their listed canonical names (#941) |
| 368cf328d3 | 2026-11-16 | CODE | REJECT:refactor | - | goat_06 | refactor(provider-core): move two maintenanceResolver test helpers into a testkit |
| 369826946a | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(desktop): retry a timed-out Windows update signature check once (#21273) |
| 36ab02f53e | 2026-12-04 | CODE | NEW | msys-path-to-native-process #71 | coordinator | goat2_win_join: GOAT 2 builds for Windows (host compile errors, v1 alias resolution, forge-helper build, NSIS  |
| 36b38fef14 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(web): turning computer use on proves capture and the tree on a Windows host (#1522) |
| 36caf34c68 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(desktop,web): contain renderer memory growth and recover from renderer OOM crashes (#5148) |
| 36e537ef8d | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): one compatibility lookup and one refusal for broken provider versions (#39427) |
| 36f91c4568 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(ssh): reconnecting keeps the remote server and its agents running (#19432) |
| 3700f124d4 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_06 | docs(chase): record U14 port and verification |
| 37073207dd | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_06 | docs(devlog): record goat CI speedup unit |
| 3708471a45 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_git_live_refresh: Slice 4 R2 fixes (Git-aware noisy-dir policy, Linux watch pruning + overflow/failure f |
| 370a3b3c0d | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): a tail read that cuts a child result no longer acknowledges it |
| 370e0bda92 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_desktop_permguide: G6 S10 (G36 desktop half): GOAT 1 macOS permission guide window lifted (MacPermission |
| 3724547108 | 2026-11-18 | CODE | REJECT:refactor | - | goat_06 | refactor(mobile): move Mermaid diagram loading into mermaidDiagrams.ts |
| 37352bef64 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_06 | worktree removal: bound the managed record retirement; devlog |
| 37464b2507 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_06 | chore(computer-use): pin Cua Driver 0.38.0-goat.6 (#2045) |
| 37485df984 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_06 | docs(chase): update U38 lane record |
| 374b6eba19 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): allow absent Claude memory registry policies |
| 374cbf05c8 | 2026-12-05 | CODE | NEW | msys-openssh-windows-paths #71 | coordinator | goat2-host-service ssh: on Windows start Windows OpenSSH for pins, whatever ssh is first on PATH |
| 375afb7c33 | 2026-02-26 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix some? |
| 376c149eac | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | goat_06 | Stabilize PR status lookups and provider session lifecycle (#4281) |
| 3772fa127c | 2026-05-03 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat: Hosted Frontend, Tailscale Integration & SSH Lancher (#2361) |
| 3795dbb017 | 2026-07-20 | CODE | COVERED | npm-global-install-is-only-shims | goat_06 | fix(server): resolve Claude SDK executable path on Windows npm installs (#3740) |
| 37991771a2 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(browser): agents can wait for elements and page load states |
| 37a943c574 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(pr): load withheld file diffs on demand |
| 37b771cdfc | 2026-10-14 | DOCS | REJECT:docs-only | - | goat_06 | docs(memory): re-anchor WP4 plan on final WP3 services |
| 37d4907e63 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_06 | wip(ssh): Windows SSH clients prefer and move to the desktop app server |
| 37d850fe0c | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2 ux: restore started thread details parity |
| 37f08d1690 | 2026-11-18 | CODE | REJECT:refactor | - | goat_06 | refactor(client-runtime): move the thread resume cache helpers to threadResumeCache.ts |
| 37f129f36e | 2026-12-03 | CODE | COVERED | canonicalize-verbatim-path | goat_06 | goat2_n10_1530_nightly_import: offer one-time and Settings import from GOAT 2 (Dev) for settings, provider ins |
| 37f4f06fc7 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_p2_installer_keepalive: headless installer keepalive: keepalive.install.lock serializes installs into on |
| 3801bc705b | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(mcp): allow granted workspace and terminal access (#2083) |
| 38130cfb1a | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_06 | merge goat2_providers_ui: registry agents get v1 instance ids (never acp-<agentId>), one catalog action at a t |
| 38149b6803 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_win_store_identity: refuse every unreadable identity, trust ids only on local NTFS/ReFS, surface the dat |
| 3819eb367a | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(desktop): saved connections survive the Beta rename on macOS and Linux (#20907) |
| 3826754522 | 2026-12-04 | CODE | COVERED | spawn-npm-enoent-einval | goat_06 | auto-update: fix review P1s - admission hold (Scheduler::hold_new_runs) closed before any replacement and idle |
| 384e9eeb28 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_06 | docs(chase): N9b part 2 fix round (N9b2-P2-1, P3-1 C4 holdsQueue, P3-2..5), head 8964efb090 |
| 384fbfd46e | 2026-11-18 | CODE | REJECT:refactor | - | goat_06 | refactor(server): move the Claude query runner errors into their own module |
| 3856ba62ba | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_06 | chore(chase): record lane N5 fix round merged at 0f43887b43 and follow-up ready at f7e90419eb (N5F-P3-1, P3-2, |
| 3864ecf6c5 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_06 | perf(azure-devops): PR Code tab loads a page's files in one az run instead of two per file (#35295) |
| 387084d632 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(web): a registry add reserves its instance id before installing, in module state that outlives the catalog |
| 38871b6a1e | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_06 | docs(chase): record U59 resend gate ruling |
| 38879c43af | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_06 | docs(chase): record U62 partial progress |
| 38969148a2 | 2026-09-30 | CODE | REJECT:test-only | - | goat_06 | test(desktop): Keep WSL busy-runtime fixtures visible when sh is bash (#14351) |
| 38a32cb4dd | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_06 | cxc/memory-sync-and-bot-safety-r2: Security Wave 4 P1-1/P1-3/P1-6: remote memory sync secret/byte/conflict cap |
| 38a54d1aec | 2026-11-17 | CODE | REJECT:refactor | - | goat_06 | refactor(web): move the ChatComposerHandle interface out of ChatComposer, verbatim |
| 38afa3a9dc | 2026-11-30 | DUP | DUP | 19d7226699 | patch-id | goat2_mcp_coding: bring upstream html.render and bot notes entries under the registry contracts |
| 38bb9d847a | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(live-view): S2 host browser live frames, CUA no-wildcard tightening, and GOAT2_MOBILE_LIVE_VIEW switch |
| 38c93a2abd | 2026-02-15 | CODE | REJECT:no-windows-mechanism | - | goat_06 | Resolve keybinding precedence across commands |
| 38cd6a7ce6 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(pen): Pen runs on Windows (#2818) |
| 38d7cf9248 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_06 | chore(chase): next3 K5 plan (Claude adapter, C4) |
| 38dc84eb52 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(ssh): attach to a compatible runtime when the build's archive is unavailable (#356) |
| 38e9012b75 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_06 | docs(chase): record U49 r3 progress and ownership |
| 38ea6d483e | 2026-06-09 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(grok): add Grok CLI provider via ACP (#2809) |
| 39085494c6 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_06 | t31 goat2_timeline_media_fix@81171a42aa1 |
| 390b9fd428 | 2026-10-12 | CODE | REJECT:test-only | - | goat_06 | test(web): keep cold module imports out of the 15 s test timeout |
| 3912b233d6 | 2026-11-19 | DUP | DUP | 17d01fc01b | patch-id | fix(server): host sleep no longer times out an Antigravity turn (#39395) |
| 391c9dfb2d | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(desktop): track title bar overlay support |
| 393a9f8950 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(grok): a Homebrew-installed Grok updates through brew and is compared against the cask (#18772) |
| 393f730d96 | 2026-12-07 | DOCS | REJECT:docs-only | - | goat_06 | docs(design): Pen LAN connections off by default (plan, lane R) |
| 393ff9476d | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(desktop): upgrades from pre-#127 builds keep their saved connections; freeze the remaining T3 identities ( |
| 39449e53e3 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(desktop): import browser cookies into a profile (#7255) |
| 3947534e1f | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): a worktree handoff on Claude or Pi completes its run and starts the continuation |
| 394e8470c8 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(usage): support custom model prices (#9774) |
| 395201feea | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_06 | P5-P projects host finish: title-only create, force-delete cascade, runOnSettle & runAsCheck, graceful project |
| 395746897b | 2026-10-19 | CODE | REJECT:test-only | - | goat_06 | test(server): MCP tool-name lists include the provider, cloud and fleet tools (#596) |
| 3962ae8586 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_06 | perf(desktop): picture-in-picture stops re-encoding an unchanged page (#20070) |
| 396670562e | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(usage): distinct email-less hub accounts no longer collapse |
| 3971402e59 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_06 | GOAT 2: clean start |
| 397a6dfe43 | 2026-11-05 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): fleet status stops scraping machines on every read (#2559) |
| 39802c0611 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(ssh): report remote package installation failures accurately (#10088) |
| 39989ed2b7 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_engine_acp-refresh-models: P2-B ACP refresh_models: Settings/banner Refresh rechecks Antigravity's model |
| 39ad93ee0f | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | goat_06 | perf(ssh): a Windows launch checks listener ownership with netstat before PowerShell (#2792) |
| 39c240ff58 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(web): keep long ACP registry searches within the query limit |
| 39c27d9d32 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix: typecheck fallout after merging dev into the provider picks |
| 39c71a0394 | 2026-03-06 | CODE | REJECT:no-windows-mechanism | - | goat_06 | Redesign marketing site with Astro (#187) |
| 39d5e87a43 | 2026-11-02 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(server): add OOPIF frame session registry (#2401) |
| 39e1a3e478 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_06 | records(next2-N9a): coordinator 12:52:33 verbatim; follow-ups merged at 308b3d11b8; lane N9a done |
| 39e45624d3 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(hub): show what each OpenCodex Child link carries, its route and transport, and warn on heavy relay traff |
| 39ec6d85e9 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_06 | records(N15b): 14:58:58 message |
| 39fa76dd06 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_06 | cxc/diagnostics-strays-failclosed-and-storage-bounds: fail-closed truncated ps scan (P1-6), bounded consent ti |
| 3a01772e6f | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2(usage): surface secret-free quiet-provider diagnostic reasons across contracts, engines, host, usage-mod |
| 3a13908a09 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_06 | feat(files): view PDFs with page navigation, zoom and search |
| 3a1ccae701 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(server): computer use refuses a driver that answers about another display (#1372) |
| 3a1daa87ac | 2026-04-21 | CODE | REJECT:no-windows-mechanism | - | goat_06 | Add close buttons to toasts (#2023) |
| 3a21b333fc | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_06 | docs(chase): record devmerge2 CI follow-up |
| 3a2ee98883 | 2026-11-16 | CODE | REJECT:test-only | - | goat_06 | test(server): port upstream Antigravity installer tests and reach the extraction cap and host allow-list |
| 3a3bb35f86 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_06 | records(N14): coordinator 16:08:00 and 16:16:28 quoted; the O28 site check for the integration merge |
| 3a6925c1d0 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_contracts_c516: C5-16 doc fixes from recent reviews (activeRunId populated since 9c135e0, usage cleared  |
| 3a6a701585 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_06 | goat2_engine_acp-output-meta: P2-B ACP outputMeta for MCP tool calls: MCP calls (Grok use_tool, Antigravity ca |
| 3a80980db0 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_06 | fix(desktop): an idle computer use helper that passed its check reads as ready (#1363) |
| 3a80e4a027 | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_07 | docs(readme): upgrade GOAT 2 README with hero/architecture SVGs, migration notice, and Nightly quick start |
| 3a858a3331 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_mcp_coding: add workspace search |
| 3aa8b1f787 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(git): selected-file commits work through symlinked subdirectories (#35278) |
| 3ab25ee521 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_07 | records(N15b): 13:06:41 answers, goat#3680, offered-hosts fix d8dd40a166 |
| 3acd73fc62 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_df3_workspace_write_minimum: P0, workspace_write_file is bound to the thread and machine |
| 3ace1ee44e | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): GOAT trusts a Pen alias only through Pen's own files and ssh's exact key lookup (#2823) |
| 3adc04dd66 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_pen2: R-A slice 4: Pen 2 addrs record (owner decision ffe80fe4: stable addresses only, Tailscale + GOAT2 |
| 3ae7c26648 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_07 | goat2_part_hot_done_docs: docs-only: PART_HOT done: PART_HOT/PART_HOT_W2 landing SHAs per wave and W2 lane, 41 |
| 3afb4afcc0 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(goat-bot): preserve and fence signed work triggers (#3797) |
| 3b0093d716 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): match manual update commands to installed cli (#15539) |
| 3b07702246 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_phone_perm_bounds: P1 phone permission bounds: bounded PhoneHello.scopes and Phones.phones JSON Schema m |
| 3b15c4723d | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(server): serve llms.txt from the agent surface registry (#795) |
| 3b1fc63d9a | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): record U46 inherited work ruling |
| 3b2203186d | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(scripts): computer use eval scores GOAT, Codex and Aside from observed results (#2078) |
| 3b230eec63 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(goat-bot): start named bot work from signed webhooks (#3795) |
| 3b2de9da1c | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | goat_07 | chore: dedupe lightningcss and tailwind node bindings (#9331) |
| 3b335500ae | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_07 | perf(ssh,pen): reuse user SSH ControlMaster for tunnels and cap Pen/SSH retry loops (#4003) |
| 3b36f6b529 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_host_queued_start: queued_run.start: Host::start_queued_input + McpHost::queued_run_start start one sele |
| 3b47e9f8bc | 2026-12-06 | CODE | REJECT:release-ci | - | goat_07 | chore(cua): pin cua-driver-rs 0.73.1-goat.3 -> 0.73.1-goat.4 (e1d41030b95b, run 47637430345) |
| 3b4a41f368 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_07 | Keep terminal UI arguments out of herdr-core and give Codex the thread's runtime mode |
| 3b58c0548f | 2026-11-15 | CODE | REJECT:refactor | - | goat_07 | refactor(server): move the Codex release, startup check and error definitions out of CodexInstallation.ts |
| 3b5901123a | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_07 | wip: subtask state at handoff to macbookpro2 (unreviewed, incomplete) |
| 3b7274ccd9 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(schedule): show actual run outcomes after dispatch (#1773) |
| 3b75e607eb | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(server): add reusable auth token for dev worktrees (#8606) |
| 3b7d39ef75 | 2026-10-20 | CODE | REJECT:ui-only | - | goat_07 | fix(mobile): new threads reuse the worktree that already holds a branch instead of failing checkout (#20825) |
| 3b889c023a | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_07 | P3-B browser full view: the tab row starts after the traffic lights and the title bar controls when the sideba |
| 3b98fe3548 | 2026-04-19 | CODE | REJECT:no-windows-mechanism | - | goat_07 | `effect-codex-app-server` (#1942) |
| 3ba24fee3c | 2026-10-23 | CODE | REJECT:test-only | - | goat_07 | test(desktop): drop packaging constant mirrors from the artifact build tests (#846) |
| 3ba8448f14 | 2026-10-19 | MERGE | REJECT:already-covered-elsewhere | - | goat_07 | Merge origin/dev into the upstream sync |
| 3bac67030b | 2026-02-09 | DOCS | REJECT:docs-only | - | goat_07 | Add agent guide and Claude symlink |
| 3bae1f3dc0 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): record U46 row 809 rulings |
| 3bb06ad910 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(server): export log records over OTLP (#12493) |
| 3bb55c5b53 | 2026-10-24 | CODE | COVERED | cwd-locked-cannot-unlink | goat_07 | fix(server): shutdown waits for a provider session release still closing (#1285) |
| 3bb89ea5f1 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): every full access run uses apps without approval, whatever started it (#1649) |
| 3be966463c | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(orchestration): record review provenance, findings and channel briefs (#322) |
| 3bfbc37dbf | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(desktop): the t3 command warns instead of installing behind another t3 (#17351) |
| 3c0c8c7abe | 2026-11-19 | CODE | REJECT:refactor | - | goat_07 | refactor(server): move Claude result handling and MCP credential fixtures out of the adapter |
| 3c27a1759a | 2026-11-17 | CODE | REJECT:refactor | - | goat_07 | refactor(server): move the Codex background command detail out of CodexAdapterV2, verbatim |
| 3c2b54de72 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_neon_w5_tiptap_composer_s2: Wave 5 Slice 2: TipTap composer triggers (@ files/folders bounded BFS, model |
| 3c2ca80990 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(provider-cursor): support Max Mode and package zod (chase 261028 B06) (#1879) |
| 3c3563f2e3 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_07 | wip(server): recover Claude fresh-session retry |
| 3c4c037f63 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): record U27 review r3 fix |
| 3c54b2953a | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | goat_07 | Deploy apps/marketing from cef833099265857002c0b95748ec476906d84bf3 |
| 3c59d16012 | 2026-12-02 | CODE | REJECT:ui-only | - | goat_07 | fix(web): address Round 1 review findings F1-F7 and F9-F11 (webview LRU + lazy Shiki/snooze) |
| 3c60d20898 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_07 | P10: harden gateway and entitlement seams |
| 3c79b2e6b6 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(cua): enforce server-side screenshot pixel redaction and fail-closed privacy guards |
| 3cae5412bc | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2(host): add P6-U incremental CLI usage ledger scanner & model pricing table |
| 3cc5d0e91d | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): PR lookups keep git reads when other branches rewrite shared config (#2457) |
| 3cc9977e43 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): a Codex catalog change reaches new turns without stopping running ones (#3118) |
| 3cd5725751 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): next3 K10 record: the shared useComposerSend.ts move-out |
| 3cd7b54b4c | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): record U39 implementation lane |
| 3cd99221b0 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_pc_0525_provider_commands_skills: Codex /compact and Claude slash commands in thread and bot composers |
| 3ce68e2363 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_engine_claude_subagent_cap: Claude holds native subagents to SessionSpec.native_subagent_limit like GOAT |
| 3d00cfd5a7 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(claude): name the expired login or usage limit instead of a generic API error (#10321) |
| 3d068628e3 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(cli): installers retry transient GitHub errors |
| 3d2a98f99b | 2026-10-05 | CODE | REJECT:release-ci | - | goat_07 | chore(deps): bump cursor sdk and astro to clear vulnerable transitives (#16214) |
| 3d32797f6f | 2026-08-29 | CODE | REJECT:ui-only | - | goat_07 | fix(web): unify activity logs and composer banners (#8693) |
| 3d3ae29133 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(host): the staging-folder ACL step is a named function instead of an immediately called closure (clippy::r |
| 3d502895a6 | 2026-11-30 | CODE | REJECT:refactor | - | goat_07 | goat2_thread_actions_title_job: P5-T title regeneration on the host: regenerate_thread_title records the reque |
| 3d79c20159 | 2026-10-22 | CODE | REJECT:test-only | - | goat_07 | test(ssh): fixture shells die with their test worker (#712) |
| 3d9b08b979 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(scripts): one-step install for a server-only GOAT with pairing links (#365) |
| 3d9e8dea7d | 2026-06-12 | CODE | REJECT:refactor | - | goat_07 | Refactor desktop preview IPC onto shared manager |
| 3da19bf197 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(contracts): Part 3 first slice: right-panel kinds, agent cursor snapshot (fx/fy point), screen_run result |
| 3da315e7b5 | 2026-08-06 | CODE | REJECT:no-windows-mechanism | - | goat_07 | perf(server): stop shipping full MCP tool results in thread payloads (#5482) |
| 3da8837bae | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): append U15 round 1 fixes and verification |
| 3dc043f140 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_07 | records(P1): mobile second sitting on 0be6f7c7f4 (C25 iOS+Android, stop guard, iOS Publish) |
| 3e01c4bc57 | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | goat_07 | Migrate desktop auth to Clerk bridge (#3092) |
| 3e0499ce6c | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(web,desktop): bring over upstream T3 web and desktop fixes through 16858030aab (#4008) |
| 3e07f5a6a4 | 2026-04-16 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat: add Claude Opus 4.7 to built-in models (#2072) |
| 3e11366acc | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2: lift safe screen cell row formatting |
| 3e11b2f335 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): record next3 lane U20 |
| 3e1f7abd28 | 2026-11-29 | MERGE | REJECT:already-covered-elsewhere | - | goat_07 | merge goat2_terminal: side chat review minors + v1 terminal frame bounds (P3-T): side-chat note once per turn/ |
| 3e4906c1ce | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): observe keeps a long field's newest text and numbers multi-line elements (#2216) |
| 3e4ca8947a | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_07 | R-L2 S9b: update stopped services only after host absence check |
| 3e56b0fb16 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_07 | security(checkpoint,slack): disable git hooks/fsmonitor, bound stderr drain, and redact Slack delivery error c |
| 3e716f5ced | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): inline notifyTarget URLs can no longer reach internal addresses (#186) |
| 3e90f35f90 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_07 | wip(web): BranchToolbar lift closure complete (v1-lift 1120 lifted / 0 problems) and 13 seams (git actions, au |
| 3e963b6981 | 2026-12-05 | CODE | REJECT:release-ci | - | goat_07 | chore(cua): pin goat-cu cua-driver-rs-v0.73.1-goat.1 (#4102) |
| 3e9734aa33 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): next2 lane N4 record (worktree restore and storage cleanup), READY at 957cea501d |
| 3eb581cf90 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_07 | chore(budgets): lower the code budgets of files lane N7 shrank to their length |
| 3ecbd98ce3 | 2026-11-30 | CODE | REJECT:release-ci | - | goat_07 | goat2_computer_use: P3-U slice 3a: computer use approvals (Allow once / Always allow / Deny per thread+app, ow |
| 3ecea04f19 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_07 | chore(chase): upstream catch-up cycle 261114, second PR (remaining #3176 ports) (#3519) |
| 3edd552079 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_07 | records(next2-X1): goat#3646 cause, coordinator answer, probe, goat#3493 |
| 3ee2e1011d | 2026-02-25 | CODE | REJECT:no-windows-mechanism | - | goat_07 | effect native open service |
| 3eec778fd1 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): next3 K4 ruling quotes, D4 audit, code log, move-out claims |
| 3ef76c8c49 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): record partial U23 lane |
| 3f0289398c | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | goat_07 | perf(ssh): a fresh own-version launch asks its pinned candidate runner version, own and live in one start (#27 |
| 3f0cb73e11 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2: harden clone destination policy and cleanup |
| 3f0cecad99 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): next3 K2 e89c8ce014 evidence |
| 3f0eab2619 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_07 | records(chase): N9b part 3, O23 review P3 items, tightened live check (49c834520a) |
| 3f19300b96 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_07 | Lift pinned Ghostty terminal renderer and assets into GOAT 2 |
| 3f27edce7d | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(theme): support scoped environment styling |
| 3f2d8ac048 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(server): call remotes by the tool names they answer to (#942) |
| 3f3cf2e682 | 2026-12-07 | DOCS | REJECT:docs-only | - | goat_07 | docs(windows): landmine audit of all 112 fuck-powershell cases (#4159) |
| 3f4a5f0ed4 | 2026-12-07 | CODE | COVERED | npm-global-install-is-only-shims | goat_07 | fix(windows): detect and update provider CLIs on Windows (#4150) |
| 3f5a65c7f1 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_control: R-I slice 3: control record on disk under <dataDir>/control (DiskLogStore: byte-framed log.json |
| 3f5e23e29d | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_deskA_mobile_live_view: goat2_mobile_live_view S2@c363354ba81 + S4-browser@4b201286ed0 + S3/S4-CUA@02a8f |
| 3f5e895e90 | 2026-12-04 | DUP | DUP | 002815082a | patch-id | goat2_lidge_setup_trace: hide setup output that passes a credential by flag or variable |
| 3f71cd7437 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_07 | Withdraw prior-boot approval grants |
| 3f7c3aa57c | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): pnpm provider updates only offer versions pnpm will install (#19580) |
| 3f8cb760c6 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): Antigravity threads keep going after a background command finishes (#38864) |
| 3f928f043b | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): record U47 review fixes |
| 3f99fde5c5 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_07 | records(10.028, next3-plan): next3 card, plan and the 21:08:21 ruling |
| 3f9bf17eff | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_07 | chore(chase): squash U46 ACP registry, sessions and provider failures |
| 3faadd5074 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_hot_w2_mesh_desk: W2-mesh: Pen mesh glue (pen_links, remote_links, remote_update(+dispatch), phones, con |
| 3fb03d940b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_07 | probe only (never merge): goat2_p10_update_hybrid release builds, ABI floors and update tests on every release |
| 3fb8942a42 | 2026-09-05 | CODE | REJECT:ui-only | - | goat_07 | fix(mobile): restore live tool shimmer and add a Thinking row (#10173) |
| 3fbc497b76 | 2026-09-05 | CODE | REJECT:refactor | - | goat_07 | refactor(ssh): keep package internals private (#10144) |
| 3fc3cf0eff | 2026-11-30 | CODE | REJECT:ui-only | - | goat_07 | goat2_contracts_c515: C5-15 project commands for the UI: create_project / update_project / delete_project (clo |
| 3fc4c50205 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_07 | docs(skills,catalog,instructions): sync browser, phone-use, CUA, and code-mode skills with live runtimes |
| 3fcb0a0882 | 2026-12-03 | DOCS | REJECT:docs-only | - | goat_07 | goat2_hot_w2_mem_a: 41_host_crates memory row (W2-memA glue moved, leader oracle left for W2-mesh) |
| 3fcb239ef5 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): append U64 review round 2 |
| 3fd9851e61 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): Antigravity writes stay in the workspace and launcher rollback respects the owner lock (#108) |
| 3fdcef0994 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): recover pulls from unrelated ref locks (#22107) |
| 3ff2e3a20f | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_07 | paper part9: Library Files (C4), thread opened from Inbox with approval dock (B6), iPad/unfolded with left tab |
| 3ff452bd65 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): a dropped HTTP/2 connection no longer crashes the server (#18378) |
| 3ffedba177 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_contracts_c56: C5-6 ChildCounts needsYou/failed/done (wire-only, stripped; running/total keep parent-log |
| 4010e0de23 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(usage): count shared Windows and WSL transcripts once |
| 40202b0cb9 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): keep workspace turns queued while the workspace is busy (#2445) |
| 4023d93bce | 2026-09-06 | CODE | REJECT:ui-only | - | goat_07 | feat(web): drag threads across sections with consistent motion (#9731) |
| 4024e799b4 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(opencode): show background replies after a turn settles |
| 402ad6bcea | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2(mobile,client-runtime): fix TestFlight Metro/Swift blockers, Inbox/lint/tabs UX, and HotShell/cursor/gov |
| 4031dc1780 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): record U46 migration 175 decision |
| 4032f37f3c | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_07 | chore(chase): follow t3code main through 79f1fadfc6 (#2344) |
| 404031ba9a | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_07 | records(K7b): C4 plan (ancestry, each way, authorization negatives, launch config bytes) |
| 4040867bb4 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_07 | chore(typecheck): typescript is the tsc-rs drop-in, no effect-tsgo patch (#23023) |
| 404e78a506 | 2026-03-03 | CODE | REJECT:no-windows-mechanism | - | goat_07 | logging |
| 405fbd4426 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_files: P3-F Files viewer (S14): the Files tab opens files in v1's FilePreviewPanel (Markdown, source, la |
| 4088b7ac3c | 2026-03-09 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(desktop): use filesystem-friendly userData directory name (#607) |
| 408ff8ae9b | 2026-09-19 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix: detect installed editors outside PATH (#12439) |
| 409002a4f0 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(acp): port U46 #859 837a684fd20 registry cache recovery |
| 40986a1d99 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_07 | desktop(cua): fix quit lifecycle, real screen-resume wire shape, and pause-hold resilience |
| 409ab97278 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(server): provider CLIs open URLs in their thread's browser preview (#1869) |
| 409ff90a14 | 2026-04-14 | CODE | REJECT:no-windows-mechanism | - | goat_07 | Nightly release channel (#2012) |
| 40a1384379 | 2026-11-08 | CODE | REF | atomic-rename-loses-to-scanner #68 | coordinator | fix(ssh): retry the Windows runtime publish while antivirus holds the new goat.exe |
| 40a3dadbaa | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_07 | goat2_renningg_credit_survey: docs-only: renningg forward attribution trailer (65864e8f33e left it unparseable |
| 40a7908df5 | 2026-10-14 | CODE | NEW | detached-powershell-exits-success-without-command #72 | coordinator | fix(server): Reveal in File Explorer and browser launches work on Windows again (#19656) |
| 40d43a1967 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(client-runtime): a new WSL backend no longer shows Limited permissions until reload (#19361) |
| 40ea194d62 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): skills from Claude --plugin-dir launch args show in the composer (#39896) |
| 40eeafff94 | 2026-11-07 | CODE | REJECT:ui-only | - | goat_07 | fix(mobile): step work shimmer at bounded intervals |
| 40fbcef60b | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_07 | ci(marketing): publish a noindex preview of the site to a gh-pages branch from dev (#1627) |
| 410444aead | 2026-03-02 | CODE | REJECT:no-windows-mechanism | - | goat_07 | Remove useStore selector compatibility shim |
| 410daab8e6 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_07 | revert(server): withdraw the startup bind of goat#3581 |
| 4116db9807 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): bound OpenCode version probes (#8750) |
| 412d45f680 | 2026-11-29 | DUP | DUP | 099ab452c9 | patch-id | goat2_mcp_coding: add signed operation handles |
| 414c8a4a37 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_b2_stream_perf_ckpt_safety_palette_rebased: B2 stream perf, checkpoint safety, palette (rebased); confli |
| 4150381f75 | 2026-12-03 | CODE | NEW | rust-append-handle-cannot-truncate #69 | coordinator | goat2_n3_1520_cua_audit_rotate: computer-use audit fails closed on rotation, prune and sync errors (CORE-CUA-A |
| 41719437fa | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_07 | wip(web): wp7 thread timeline from v1 — MessagesTimeline, message rows and ChatMarkdown lifted with their clos |
| 417b0e1a03 | 2026-11-16 | CODE | REJECT:test-only | - | goat_07 | test(web): move spreadsheet preview tests to their own file, unchanged |
| 417bf95ef6 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): an unterminated control sequence no longer grows the terminal history buffer without limit (goat# |
| 41862c3967 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_hot_w2_ports: W2-ports: shared MCP model and router/core helpers (part 1), WsHost/McpHost and the WsHost |
| 4186bcddce | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): compare Windows submodule checkout paths consistently |
| 41879b8715 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2(host,pen): fix gateway webhook security order, connect CLI flags, and Pen entitlement wiring |
| 419425286b | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(connection): retry fast after wake, re-check blocked local proxies, and cancel attempts on suspend (#401) |
| 41967084e3 | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(desktop): use Clerk's upstream fix for abandoned browser sign-ins (#23038) |
| 4197c4d310 | 2026-11-30 | CODE | REJECT:ui-only | - | goat_07 | goat2_fleet_ui: R-E slice H: Pair a device in Settings > Machines over R-D phones contract (e375bec2aa8): QR ( |
| 41a8239849 | 2026-10-01 | CODE | REF | unlink-while-open-ebusy #76 | coordinator | fix(release): Windows CLI smoke test no longer fails on temp dir cleanup (#14553) |
| 41b513d99a | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_07 | revert: "fix(desktop): saved connections survive the Beta rename on macOS and Linux" (#20907) (#22219) |
| 41c4604809 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(server,web): import Codex threads from thread history (#2803) |
| 41ccd9657c | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(web,mobile): render CJK emphasis and GOAT Bot markdown (#2179) |
| 41cce503b7 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_files: P3-F host files module + Files tab: v1 WorkspaceEntries.list port with in-process git ignore answ |
| 41ce72713d | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(desktop): stop Computer Use from the tray menu (#1882) |
| 41dcb2f78e | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_07 | goat2_win_store_write_gate: the explicit draft sentinel takes the read-only refusal like create(None) (review  |
| 41edad837f | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | goat_07 | perf(web): the file context menu hooks compile without manual memoization (#20683) |
| 41fce9ea17 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): `t3 update` and `t3 service restart` run from inside T3 no longer leave the service stopped (#143 |
| 420fd76f60 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(connections): balance new threads across connected machines (#9895) |
| 4217d17fcc | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(dev): worktree dev state is private, and dev and tests refuse an unsupported Node (#1664) |
| 4248d62082 | 2026-11-18 | CODE | REJECT:refactor | - | goat_07 | refactor(server): move VERDICT_LABELS to pullRequestReviewVerdictLabels.ts |
| 4266fcf6cf | 2026-12-06 | CODE | REJECT:release-ci | - | goat_07 | chore(cua): pin cua-driver-rs 0.73.1-goat.2 -> 0.73.1-goat.3 (6030bf0bd39c, run 47618958649) |
| 426d482cba | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_07 | Bind PR actions to reported account and enable reported controls |
| 42742cc66b | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(cua): close R2 P1 #2 (cancel-safe shutdown fence, transport-loss guard, Reaping/GroupLingering liveness, F |
| 427b8b49b0 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_07 | docs(chase): N7 part 2 second fix round (N7bF-P2-1, P3-1..3), head fa71640504 |
| 427d8edae2 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): Antigravity limits read the 1.5.x CLI's stored sign-in (#38957) |
| 427e7830c2 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): computer use survives a dropped lease stream and reconnects (#1862) |
| 42a8fd5103 | 2026-08-31 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(pull-requests): link GitHub references in markdown (#8812) |
| 42aaf8d408 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(screen): agents drive browser tabs and desktop apps from one bounded script cell (#1788) |
| 42b22fc9f3 | 2026-11-18 | CODE | REJECT:refactor | - | goat_07 | refactor(server): move the pull request watch sync dispatch out of the Orchestrator |
| 42bf8633ce | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_07 | chore(chase): upstream catch-up cycle 261114, third PR (#3660) |
| 42bfc7e5c3 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(ssh): prevent stale reclaimers from deleting live runner locks |
| 42d47691fd | 2026-12-01 | CODE | REJECT:ui-only | - | goat_07 | goat2_coding_ui2_disk_usage: P5-U2 Settings > Storage Disk usage (v1 DiskUsageSettings, one recorded condition |
| 42d59d4397 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(vcs): inspect filtered content for merge conflicts |
| 42e11c4b23 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(mcp): agents see every argument description, worked examples for common paths, and goat_eval reaches keys |
| 42ea7cfae1 | 2026-03-28 | CODE | NEW | cmd-command-not-found-exit-9009 #72 | coordinator | Detect command not found when checking codex/claude CLI on Windows (#1492) |
| 42f1f9a5ce | 2026-11-04 | CODE | REJECT:ui-only | - | goat_07 | feat(web): the browser panel shows claimed tabs and lets a person offer one (#2528) |
| 43052f7819 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): file search no longer freezes the server while fff's watcher reads a large file |
| 4309a05652 | 2026-10-19 | CODE | REJECT:ui-only | - | goat_07 | fix(web): honor the send shortcut for follow-up actions (#20929) |
| 4331d3ed73 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): the service starts again after another server gives up the GOAT home |
| 433697eb37 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(worktrees): protect remaining thread holders |
| 433be41bc3 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(desktop,server): readiness shows private mode detection right after a check, and admission rechecks the st |
| 4348c49a7d | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(server): a handoff that resolves wakes the thread that asked (#895) |
| 43617bf1ba | 2026-11-25 | CODE | REJECT:ui-only | - | goat_07 | fix(web): localize Fleet telemetry and graph (#3906) |
| 4366c34706 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(screen): keys, scrolls, drags, menus and selections join app input groups (#2281) |
| 43700b83e7 | 2026-09-05 | CODE | REJECT:refactor | - | goat_07 | refactor(web): observe preview tests through the live registry (#10064) |
| 4372d9de48 | 2026-10-22 | CODE | REJECT:release-ci | - | goat_07 | fix(ci): goat-ci gate jobs no longer queue behind the matrix on EPYC (#703) |
| 438f2a1015 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(server): preserve native history in busy Codex forks (#29239) |
| 43b10aa5a7 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(p10): resolve all R1 review P1/P2/P3 findings across pen, contracts, and goat2 connect CLI |
| 43b4a5d499 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_07 | records(next3-K1): plan for the PR watch chain |
| 43c108e22c | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(desktop): development-only macOS Liquid Glass candidate (#1270) |
| 43e8bbd7ae | 2026-05-03 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix |
| 43ea12e077 | 2026-12-05 | CODE | REF | windows-rooted-path-current-drive #68 | coordinator | goat2_win_rooted_paths: goat2-host-forge: validate_file_path refuses RootDir, Prefix and ParentDir components, |
| 43f2e4be85 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_07 | fix(browser): redaction cascade/poisoning (BD-216-R1/R2), dialog click deadlock (BD-209-R1), HTML5 DnD/verify/ |
| 43f881545a | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | goat_07 | feat(channels): continue remote channel work on another machine when its host stops answering (#334) |
| 43f8a8de17 | 2026-10-08 | CODE | REJECT:refactor | - | goat_08 | refactor(provider-acp-registry): move the ACP Registry into its own package (#17405) |
| 4430ca2aaa | 2026-11-17 | CODE | REJECT:refactor | - | goat_08 | refactor(orchestration): move threadHasUnfinishedWork out of Orchestrator.ts, verbatim |
| 4462acf96d | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_08 | Add worktree and thread MCP contracts |
| 4477dd2079 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(web): Notes moves to the rail with a faster list, editor, and thread links (#860) |
| 448f5cc0bc | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_08 | records(N4c): narrow review of 4fa20e693f (BLOCK) for N4 |
| 449441182f | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2(web): MCP-5 & Wave B-3 web wiring — secret/handoff dock, McpAppFrame bridge, remote lineage, multi-PR ch |
| 4499ef2514 | 2026-12-05 | CODE | REF | windows-rooted-path-current-drive #68 | coordinator | goat2_win_host_mcp_path: goat2-host-ports: on Windows valid_agent_relative_path refuses a leading slash, so wo |
| 44a2035396 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_08 | records(N4): N4d bounded-entry note; coordinator 17:51:24 verbatim |
| 44afe784a3 | 2026-04-15 | CODE | REJECT:no-windows-mechanism | - | goat_08 | Add filesystem browse API and command palette project picker (#2024) |
| 44b0137a6f | 2026-11-29 | MERGE | REJECT:already-covered-elsewhere | 6116b78dd4 | goat_08 | merge goat2_host_perf: perf audit (owner): text deltas coalesced per item (25 ms / 4 KB, flushed before any ot |
| 44d44abce1 | 2026-12-02 | CODE | COVERED | max-path-260 | goat_08 | goat2(contracts,codex,host,web): Wave B-2 checkpoint rollback with undo safety, turn fork (onForkFromRun), and |
| 44d7d60d20 | 2026-11-16 | MERGE | REJECT:already-covered-elsewhere | 370a3b3c0d | goat_08 | Merge lane N7 part 1 (MCP command reads) into the next catch-up PR |
| 44dea84fb6 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(connect): trusted account devices reach hub nodes; relay enforces invite access, quotas, suspension and a |
| 44e4a7071d | 2026-08-22 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(desktop): choose external project icons (#7823) |
| 44f315a5bb | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_hot_w2_catalog: docs and comments follow the moved MCP catalog paths |
| 44f41ffa16 | 2026-10-30 | CODE | COVERED | git-merge-driver-sh-escapes | goat_08 | fix(dev): dev servers seeded from real data never SSH into the developer's machines (#2271) |
| 44fe01f5f6 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_08 | records(next2-N14): N14b starts; the 19:40 ruling verbatim; (ii) replaces the carried item; the stash shape be |
| 451edf19c6 | 2026-12-03 | DOCS | REJECT:docs-only | - | goat_08 | goat2_part_hot_doc: docs-only: PART_HOT crate split plan (coordinator, Fable 5.2 review + research) (squash of |
| 4525a81e7b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | Guard browser web surfaces in desktop input |
| 45332e1c8e | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_p6_keyboard: P6-K slice 3: Settings > Shortcuts saves to this machine's <dataDir>/keybindings.json throu |
| 45332f0ed1 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_08 | docs(chase): record U54 lane and compatibility ruling |
| 454726b7f5 | 2026-10-25 | CODE | COVERED | atomic-rename-loses-to-scanner | goat_08 | test(desktop,shared): computer use tests run on Windows (#1566) |
| 454b8639b3 | 2026-10-15 | MERGE | REJECT:already-covered-elsewhere | 92a3362503 | goat_08 | Merge pull request #211 from goat-si/feat/agent-surface-registry |
| 454b94a13a | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(desktop): passkeys in the in-app browser on macOS (#16952) |
| 4567f3c106 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(web): P3-T terminal tab close closes its host terminals; tabs drop unlisted terminals |
| 456a7dfd91 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_08 | docs(chase): record K6 integration merge |
| 4578782572 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_08 | docs(chase): record U59 parent stop review fix |
| 4578caa06f | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): GOAT Bot answers simple questions in one reply without a meta acknowledgment (#3895) |
| 458f502988 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | goat_08 | chore(refs): sync Effect reference to rc.112 (#10653) |
| 459fd346d1 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_rp_stack_desk2: right panel: Initialize Git in a non-repo thread folder (git_init, symlink-swap and canc |
| 45aa2def3b | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_08 | docs(chase): record blocked U33 review fixes |
| 45ad47df22 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(terminal): fish no longer stalls 10s on startup (#19685) |
| 45c2046e3b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_p0_cwd_resolve_hang: P0: no thread-folder probe runs on a tokio worker any more: thread cwd resolution,  |
| 45c35aa65f | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_hot_1b_gateway: PART_HOT Wave 1b, gateway primitives moved into goat2-host-gateway |
| 45c81ebeac | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(opencode): a forked OpenCode thread keeps GOAT's permission rules (#2479) |
| 45ca826914 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2(desktop,host,contracts): desktop updater/tray/throttling hygiene, scheduled tasks security/RPC fixes, an |
| 45e77f19ae | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(acp): unknown runtime modes run the most restrictive registry mode; fx without a full-access mode runs ask |
| 45f5ca03f6 | 2026-10-21 | CODE | REF | unlink-while-open-ebusy #76 | coordinator | fix(server): deleting the pre-0.1.0 database works on Windows (#682) |
| 460d9c3eb9 | 2026-05-02 | CODE | REJECT:refactor | - | goat_08 | Refactor provider settings to declarative metadata (#2452) |
| 460fb8352f | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | Resolve work ledger merge fallout |
| 46111454e8 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(desktop): check home ownership before starting backend |
| 46116c9167 | 2026-11-30 | CODE | REJECT:refactor | - | goat_08 | goat2_timeline_render_inspector: P3-R slice 5: v1 expanded tool-call inspector back (V2ItemInspector + Command |
| 46254e3e49 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2: land P5-M provider.list + worktree.list/inventory (squash of goat2_mcp_provider_wtlist @ dda69c7a413) |
| 463373a529 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_08 | docs(chase): record U43 mobile outbox lane |
| 4646cd9d93 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_fix_windows_desktop_updater: Windows desktop auto-update: one click, then the new version runs. Detached |
| 46522874b6 | 2026-11-16 | CODE | REJECT:refactor | - | goat_08 | test(server): move the MCP read budget tests out of OrchestratorMcpService.activity.test.ts verbatim |
| 46565c8245 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): provider drivers read the host PATH current at each check and launch (1/3: drivers, ACP session e |
| 4665967483 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(desktop): say why GOAT cannot update itself, and that its servers still can (#388) |
| 466bf5be98 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(web): bot chat answers render v1 markdown (gap G8); a started thread keeps its provider (gap G9, UI half) |
| 46729f9b2c | 2026-11-29 | CODE | COVERED | kill-hits-one-pid-or-the-whole-tree | goat_08 | fix(lifecycle): review r2 findings (legacy never signalled, backoff instead of holder ban, pending group, veri |
| 467309f686 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | cua/screen: wire default embedded daemon transport, cursor frames, recovery clamp, and waitFor hardening |
| 468ade3049 | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(mobile): adopt v5 navigation and native iPad columns (#16733) |
| 4699dbe2f3 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_update_latest_checks: Update dialog learns OpenCodex (GitHub release latest.json) and Antigravity (Googl |
| 46a6648ea9 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): GOAT Bot's Memory tab can change and forget notes, and corrections are kept (#2620) |
| 46bea3dcc4 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_08 | Define PR read wire contracts |
| 46d00fc846 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_08 | chore(chase): quote the coordinator rule 3 authorisation for N13a 6216af3736 |
| 46f44eb09f | 2026-11-15 | CODE | COVERED | unlink-while-open-ebusy | goat_08 | fix(server): stream the usage-scan cache to disk instead of one string |
| 4701041eef | 2026-09-04 | CODE | REJECT:test-only | - | goat_08 | test(server): skip posix executable fixtures on a Windows host (#9565) |
| 470f282819 | 2026-02-24 | CODE | REJECT:no-windows-mechanism | - | goat_08 | terminal |
| 471d83782e | 2026-11-17 | CODE | REJECT:refactor | - | goat_08 | refactor(server): move three helpers out of ProviderSessionManager and its test |
| 4721bba927 | 2026-11-23 | DUP | DUP | 427d8edae2 | patch-id | fix(server): Antigravity limits read the 1.5.x CLI's stored sign-in (#38957) |
| 4739e3257b | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_win_store_write_gate: thread store write gate, read-only open on unsupported volumes, and host shutdown  |
| 4759380300 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_mcp_coding: P5-M coding MCP: grouped registry + v1 metadata contracts, operation handles, project.list/r |
| 476293133b | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_08 | cxc/mobile-webview-url-sec: TS-only mobile security: fail-closed openExternalUrl scheme allowlist and 4-WebVie |
| 477795697d | 2026-06-14 | CODE | REJECT:refactor | - | goat_08 | refactor: resolve host process state through Effect (#2959) |
| 47856475eb | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_neon_w6_seam_polish_perf: Wave 6-W1: wire live timestampFormat in V1ThreadTimeline, terminal onAddTermin |
| 478dc25f3a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(visualize): Part 12 Visualize — Clean-Slate streaming HTML widgets across Rust host, Web, and Mobile (V1+ |
| 478fdfc0ea | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): keep managed Codex token renewal in the server (#21786) |
| 47a33e97f6 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | Revert "fix(server): defer service restart when disk space is low" |
| 47c1f667eb | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | goat_08 | chore(chase): upstream catch-up cycle 261114, fourth PR (#3700) |
| 47d98aca3a | 2026-10-16 | CODE | REJECT:repo-specific | - | goat_08 | fix(server): Windows terminal kill no longer waits on timeouts (#18519) |
| 47dd3b970d | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): scope stale hub readings to the affected driver |
| 47eed9face | 2026-09-08 | CODE | COVERED | kill-hits-one-pid-or-the-whole-tree | goat_08 | fix(server): stop Windows terminal processes when closing (#10771) |
| 47f06555d1 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(host/bot): P2-E slice 3 - receipt guards for a person message to a bot (v1 ChannelSessionFirst 20 s progr |
| 47ff71d171 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(release): install GOAT through private release tarballs (#1111) |
| 480224bafe | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(ssh): stop restarting goat on the host for answers a reconnect already has (#410) |
| 480ea8a06d | 2026-11-29 | MERGE | REJECT:already-covered-elsewhere | 955fb4b0db | goat_08 | merge goat2_notifications: thread notifications (P5-N, S19 web half) - v1's modes, sounds, tag hash, gate and  |
| 480ed90dac | 2026-10-11 | CODE | REJECT:refactor | - | goat_08 | feat(ssh): ship GOAT's remote runtimes inside the desktop app |
| 48196e67a7 | 2026-03-28 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(web): linkify Windows C:/ paths in terminal output (#1483) |
| 48309b1e91 | 2026-11-12 | CODE | NEW | openssh-proxycommand-no-shell #74 | coordinator | fix(pen): reject truncated streams, excess sessions, and unsafe SSH aliases (#2985) |
| 4846ba8af7 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(desktop): skip WSL distro probing while the WSL backend is off (#21225) |
| 4852c7a58f | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_08 | docs(chase): record U46 fixture ruling |
| 485b4fc4b1 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2(host): wire McpAppRequest, handoff_take_over, RT guard hardening, and memory wiring |
| 487914a66d | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_08 | docs(chase): record U65 resumed work |
| 48804a9ed4 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): clear stale hub usage before redeeming a reset credit |
| 4887acaa28 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): open colon-number project folders correctly in VS Code (#36613) |
| 48922c40e0 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_08 | chore(chase): port 40 upstream preview, storage cleanup, process and terminal fixes through 93cbca3fcbd (#3260 |
| 489507bb70 | 2026-11-10 | CODE | REJECT:test-only | - | goat_08 | test(shared): the Windows launch test ends its program by record, never by PID alone |
| 489660d034 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_08 | docs(chase): next3 K7 row 4 ruling quoted, rows 5-6 log, row 6 rule 3 hunks |
| 48a437e224 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(client-runtime): recover slow connections (chase 261028 B11) (#1922) |
| 48b486bd73 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(web): render completed Mermaid blocks while streaming (#18308) |
| 48bee713ef | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_08 | Deploy apps/marketing from 5c58a5e0c08b96cbb8248737deba8de37dd427ff |
| 48bf123d0c | 2026-02-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | prod builds |
| 48c281a285 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_host_fixes_cmdtail: E2 Item B: bounded command_output tail (v1 CommandOutputHub): text_append replace?:  |
| 48cc2b1eff | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_p0_send_gate_acp: P0-01.8 send gate stack, one squash (carries goat2_p0_send_gate_withdraw_desk@c37168cb |
| 48cff2a572 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(desktop): retry Electron downloads that reset mid-transfer, and let failed nightly jobs re-run (#1077) |
| 48d4823c2d | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_08 | chore(computer-use): pin Cua Driver 0.38.0-goat.2 (#1791) |
| 48ddb3d469 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(web): older chat timestamps show the date, not just the time (#6654) |
| 49016e3cbc | 2026-10-23 | DOCS | REJECT:docs-only | - | goat_08 | chore: keep the context diet roadmap as on dev |
| 491986f4ec | 2026-11-07 | CODE | REJECT:test-only | - | goat_08 | test(ssh): a refused app server keeps a native Windows launch on the managed server |
| 491a352c38 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_08 | docs(lanes): goat2_fleet_update_ops - fleet onto Nightly 20261205.1, version table and auto-update failure evi |
| 4923ff417f | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): bump node-pty to 1.2.0-beta.15 for linux-arm64 prebuild (#13748) |
| 4926d5cecd | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_08 | base |
| 497451ebff | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): removed thread worktrees keep their project's skills in the picker (#32471) |
| 498684eb7f | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_08 | Bound computer use audit log retention |
| 498ab9c399 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(desktop): resolve Chromium cookie keys on Linux (#7261) |
| 49aec3026a | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_engine_codex_usage: Codex account rate limits reach the composer ring: account/rateLimits/updated merged |
| 49b655e1a6 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_browser_2335_w2i1_headless_server_browser_helper: headless server browser helper (W2-I1) |
| 49bcd979ee | 2026-11-17 | CODE | REJECT:refactor | - | goat_08 | refactor(cursor): move provider thread helpers out of adapter.ts, verbatim |
| 49c0d96edf | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | goat_08 | Reduce idle work and disk churn with native resource diagnostics (#2679) |
| 49f2e1594b | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(web): show everything running across machines in a Fleet rail view (#338) |
| 49face6259 | 2026-11-29 | DUP | DUP | 0d37ef7ec8 | patch-id | host projects: projects.json store (atomic writes, 30-day sweep), v1 ProjectService/ProjectCommands rules, goa |
| 4a2d344ffb | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): screen-run binds Linux app windows when list_apps exceeds the channel cap (#1861) |
| 4a41c606eb | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): desktop element frames are window points from the window's top-left (#2215) |
| 4a4c6dd2ad | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(settings): add open source license notices (#8962) |
| 4a4e988fdb | 2026-11-17 | CODE | REJECT:refactor | - | goat_08 | refactor(provider-acp): move the two subagent status predicates out of the ACP adapter |
| 4a7d1e6db1 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(release): the desktop launch check waits for the app window, not a migration page (#2020) |
| 4a96486d43 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(desktop): the macOS helper reports a focused secret field while agents control the host (#1338) |
| 4a9688229a | 2026-12-05 | CODE | REJECT:test-only | - | goat_08 | goat2_runtime_update_install_kinds: goat2_runtime_update_install_kinds: runtime updates go through each instal |
| 4a9edff4c1 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(web): collapse tool activity into one line (#7152) |
| 4ab069301d | 2026-11-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | ci: move EPYC jobs to GitHub-hosted runners (#2558) |
| 4ac1f97ad2 | 2026-11-18 | CODE | REJECT:refactor | - | goat_08 | refactor(web): move pullRequestSurface and pullRequestSurfaceId to rightPanelPullRequestSurface.ts |
| 4aed2883de | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(server): check a provider's CLI before sending work to another machine, and install it there (#3076) |
| 4aef08083a | 2026-10-23 | DOCS | REJECT:docs-only | - | goat_08 | docs(internals): revise the agent surface design after an adversarial review (#789) |
| 4b0212886b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | t31 goat2_pc_0930_provider_skills_rebased@7f2367ccc69 |
| 4b07ddaa1b | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_coding_ui_palette_add_project_3: P5-U Add project palette (G4, decision d5aea56c: v1 command palette, ad |
| 4b1990192e | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(pi): emit incremental shell output |
| 4b1ddf9e13 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2(web): wire Settings > Memory 1:1 to MS-H @goat2/contracts-rs types |
| 4b2320af4a | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_08 | docs(chase): finish U45 lane record |
| 4b2410dc31 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_08 | Add bounded workspace preparation failure item |
| 4b2cd3b220 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_08 | records(SF1): merged at b574681d26; coordinator messages to 16:23:51; record corrections |
| 4b52cc4db7 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_08 | goat2_win_store_write_gate: inventory rev 2 (review DISAGREE fixes: append dirty mark, index meta/maintenance, |
| 4b550421b3 | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(ssh): add trusted SSH host setup for agents and desktop (#343) |
| 4b58a7c680 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_08 | records(M3): next3 ruling quoted, progress (goat#3693, #3692, #3687) |
| 4b66ebee56 | 2026-11-18 | CODE | REF | atomic-rename-loses-to-scanner #76 | coordinator | fix(server): Antigravity install on Windows survives a briefly locked runtime folder (#29279) |
| 4b6a0c433c | 2026-03-09 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(web): fix native scrollbar being intercepted by sidebar rail on windows and linux (#618) |
| 4b71d0d0e1 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_08 | Add guarded workspace change and worktree handoff contracts |
| 4b7b756fc1 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_08 | P3-T follow-up: one overflow notice per core stall |
| 4b8957dd43 | 2026-11-15 | CODE | REJECT:refactor | - | goat_08 | refactor(mobile): move mergeComposerDraftText into its own module |
| 4b8f94458f | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(ssh): SSH setup on a host without gzip says gzip is missing (#35389) |
| 4b91287959 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_08 | chore(chase): next2 CF1 clients lane record (head fdfda95783) |
| 4ba39a6f40 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(desktop): detect installed Spectre libs for Windows builds |
| 4bc97b6039 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(ssh): compatible runtimes this app cannot update stay connected (#2425) |
| 4befc863f5 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_08 | perf(server): traces keep ~40% more history and no longer block the event loop (#19430) |
| 4bf43f8ae1 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): Stop clears a finished delegated child's row held by a stale native subagent (upstream 78b654f998 |
| 4c02d500a4 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(web,mobile,desktop): bring over upstream T3 client fixes through 58e309e75b8 (#3839) |
| 4c18f97c42 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(web,permissions): never show Electron's notification permission as the OS answer (#4160) |
| 4c18faf62c | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): show Codex Enterprise monthly credit limits (#14657) |
| 4c1d420bec | 2026-10-15 | MERGE | REJECT:already-covered-elsewhere | 43de223794 | goat_08 | Merge WP4 L3b: Cursor, shared ACP (Grok, Antigravity, ACP registry) and OpenCode memory delivery (reviewed) |
| 4c2488d038 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(cua): refuse approval requests for apps the host does not list (#1562) |
| 4c2b2c91d3 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_08 | docs(chase): record partial U36 implementation |
| 4c3a8feb06 | 2026-12-06 | DUP | DUP | 32f3c37aea | patch-id | cxc/browser-redaction-and-popup-wire: Security/UX Wave 6: browser-helper secret redaction + CDP eval terminati |
| 4c47fc5742 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(web): P3-W panel width per PRD part3/side-chat.md: one remembered width for every thread, 320px minimum ( |
| 4c48118da2 | 2026-10-20 | CODE | REJECT:release-ci | - | goat_08 | ci(release): Windows arm64 verify no longer runs the crashing ARM PowerShell (#22494) |
| 4c5452e446 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_contracts_p4: R-C2 Part 4 machine routing: optional wire-only machine on cards, inbox rows and thread fr |
| 4c6fda6a56 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | app icon: the GOAT bot head on a dark tile for macOS/Windows/Linux (assets/goat2; Dev bundle uses goat2.icns,  |
| 4c8939a09d | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(opencode): resuming an OpenCode 1 session refreshes GOAT's permission rules (#2743) |
| 4c927be739 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | t31 goat2_p0_remote_dispatch_visible@088bfba0da2 (desk: html_csp_and_fragment.rs keeps the stack's version; th |
| 4c98ef5ad2 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(keybindings): silently retire the previous worktree command |
| 4cac7b8cee | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_neon_w7_g25_conversation_links: feat(web): resolve conversation://<uuid> subagent markdown links (G25-5; |
| 4cb676cc16 | 2026-08-16 | DOCS | REJECT:docs-only | - | goat_08 | docs: point CLAUDE.md at AGENTS.md with an @import instead of a symlink (#7171) |
| 4cc688d041 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(desktop): GOAT Computer Use helper owns computer use permissions on macOS (#1211) |
| 4cdd737738 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2(mobile): tail-first thread pagination, cursor reconnect & empty-snapshot backfill |
| 4ce6a51a4c | 2026-10-07 | CODE | REF | max-path-260 #76 | coordinator | fix(server): Windows worktrees with long paths no longer fail or strand (#14917) |
| 4cf713576e | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_hotfix_assemble_import: Defer desktop fuse imports to Linux and Windows artifact verification (squash of |
| 4d02918c1c | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(screen): app clicks take modifier keys and any advertised action (#2269) |
| 4d0bd349b5 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_08 | docs(screen): name a chat app's message field by its id (#2317) |
| 4d13a26390 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_08 | docs(chase): record U41 SSH catch-up |
| 4d1f24ba41 | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(usage): repeat usage scans no longer decode unchanged Antigravity databases (#17139) |
| 4d1f2e34fe | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(ci): trusted goat-ci runs go to EPYC, fork pull requests stay hosted (#688) |
| 4d44f3cefb | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_mobile_transport: Pen contract v1.6: a handshake with no free phone slot is refused 4429 (busy), not 440 |
| 4d57a025f0 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_chat_media_parity: S4b: IMG_3236 folder links open folder browser (phone + web) & clear file read error  |
| 4d6a0c8635 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): an open approval holds its thread and lasts until its change succeeds (#2990) |
| 4d7e9b7f45 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_files: P3-F (fix forward of review on 05762a37d): link kinds in listings looked up through the held root |
| 4d886b99f5 | 2026-02-17 | CODE | REJECT:repo-specific | - | goat_08 | Fix Windows percent escaping in script env injection |
| 4d8c772e32 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): preserve delegated runs and recover worktrees (chase 261028 B01) (#1891) |
| 4d976d1fc2 | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat: MCP apps render and run inline in threads (#16236) |
| 4d98b90007 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_mcp_reply_delivery_s2: goat2_mcp_reply_delivery S2a: thread replies are an MCP resource on /mcp (goat:// |
| 4dbc0129c2 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(server): bump Antigravity ACP agent to 1.3.0 (#15746) |
| 4dbccf8441 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_08 | PERF-P0-02: release idle usage ledger events with no subscriber; heap trim helper |
| 4dddf8dfc6 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_ssh_fleet_connect: Fleet table shows each machine's GOAT version, newer-version notice and provider vers |
| 4de7dd1b3b | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_projects_clone: P5-P project.clone host API for P5-M (admit_clone/execute_admitted_clone, clone-only; re |
| 4de822c85e | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(desktop): let lifecycle shutdown finish before exiting (#20303) |
| 4e0132af28 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_08 | records(next2-N14): N14b after the review: (a) to (d), the merge, checks, the real-client row |
| 4e02305a9f | 2026-12-05 | CODE | COVERED | openssh-proxycommand-no-shell | goat_08 | fix(ssh): review R1 — pin checked and passed on every use, strict flattened jump routes, no shared connections |
| 4e088563c3 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_08 | wip(ssh): verified Windows desktop app server lookup and failing handoff tests |
| 4e1da57513 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_host_identity_linux: server tests keep their engine name under uutils (Ubuntu 26.04): Linux fake engine  |
| 4e2b1cba1b | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_08 | R-L2 S8b: no /End after the graceful stop, refuse a new instance before /Run or /Delete |
| 4e5411eb57 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_engine_acp: sign in to registry agents from provider settings |
| 4e547318b6 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): find newly opened pull requests after agent turns (#9125) |
| 4e65ce9708 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(acp-registry): turned-off instances offer no sign-in; sign-out ends a probe waiting for consent (review 3  |
| 4e6fd7a560 | 2026-12-04 | CODE | REJECT:release-ci | - | goat_08 | release: enforce Linux glibc 2.28 floor, bundle hc everywhere, and fix cross-platform P0s |
| 4e8ee13d8f | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | [codex] Align terminal Effect service modules (#3193) |
| 4e8f897927 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_08 | security(desktop,cua-win): fail-closed driver signing, harden updater redirects/anti-rollback/channel checks,  |
| 4e955e4693 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(cua): desktop refusals for a person using the app or a locked screen stay typed (#2259) |
| 4ea119f158 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_08 | engine-acp: leave out an html.render title over 200 UTF-16 units |
| 4eb98293a6 | 2026-12-02 | CODE | REJECT:product-feature | - | goat_08 | goat2(sandbox,mcp,updater,speech,snapshot,voice): wire P0 sandbox realpath, 10m breaker, Windows updater swap, |
| 4ebedfff8a | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_08 | docs(prd): ingest GOAT 1/t3code catchup & 99 issues into P0-P3 PRD with commit markers |
| 4ec13ab28a | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(server): run agent tool commands below the server and providers in CPU priority (#2444) |
| 4ee2aa79c6 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | fix(ssh): attach to a compatible runtime that cannot drain instead of refusing (re-lands #420) (#460) |
| 4ef3f742a1 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_08 | feat(contracts): accept optional speech streaming capability |
| 4f11740510 | 2026-07-19 | CODE | REJECT:no-windows-mechanism | - | goat_08 | Add isolated app testing workflow (#4121) |
| 4f20096ab1 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_08 | goat2_df2_lazy_memory_receipt: bound receipt reads and prioritize sends; Opus APPROVE 7410ca5f06 |
| 4f25474c01 | 2026-11-12 | CODE | REJECT:release-ci | - | goat_09 | Deploy apps/marketing from 4aed2883de13dafd7a50d605f1dbed19ae397d83 |
| 4f3b76cddd | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(pen): a resumed pen leave refuses when it cannot check daemon.lock (#2962) |
| 4f4991b56f | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_09 | docs(chase): record U18 fix round 6 verification |
| 4f5eb3be4d | 2026-02-12 | CODE | COVERED | basename-split-slash-only | goat_09 | Show worktree name in thread delete confirmation |
| 4f6b60fc18 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(p0-9): enforce Plan mode across common MCP dispatch & child spawning, surface failed tray stop |
| 4f92872c6a | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_09 | docs(chase): record U56 settings and model saves |
| 4f99a88676 | 2026-12-02 | CODE | REJECT:ui-only | - | goat_09 | goat2(web,desktop): parity sweep Batch 1 — query runner, palette, git/changes, browser, sidebar, settings & PR |
| 4fad1332ed | 2026-12-04 | CODE | REJECT:test-only | - | goat_09 | goat2_remote_usage_chip: web: a thread on another machine shows no usage-limit banner or quota chip from this  |
| 4fc5cb66bc | 2026-11-16 | CODE | REJECT:refactor | - | goat_09 | fix(server): Codex's managed-only start reads active.json, OpenCodex child setup never installs a newer releas |
| 4fcf7e5109 | 2026-11-30 | CODE | REJECT:ui-only | - | goat_09 | P3-B automation port observe()/logs() contract (for P3-S sign-off; stacked on core bf6678a): versioned capped  |
| 4fd516a47c | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_09 | docs(chase): record U59 fixture ruling |
| 4fd628fa84 | 2026-11-28 | CODE | REJECT:product-feature | - | goat_09 | feat(thread-store): per-thread folder store (log, fold, card.json, card index, reads, blobs, startup settlemen |
| 4fd829c5dd | 2026-11-29 | CODE | REJECT:ui-only | - | goat_09 | fix(web): catalog runs one add at a time so two registry agents never pick the same id (review 21 P2); the sig |
| 4fde7dc38a | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(desktop): ship macOS Liquid Glass behind the System glass setting (#1768) |
| 4fe5f08d06 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_p0_cwd_resolve_hang: fix: bounded, off-worker folder probes (fs_gate) for every request path that resolv |
| 4fe9f937a7 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_09 | goat2_fleet_health_doc: lane doc: P1-03.4 #3584 fixed (TS), #3516 for the mobile lane, #3609/#3618 decided (P2 |
| 4fed6cfb35 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat: add inline file previews and attachment chips across surfaces (#11265) |
| 4fed752da7 | 2026-12-02 | CODE | REJECT:refactor | - | goat_09 | goat2(host): split providers/mod.rs into focused submodules (zero behavior change) |
| 4ff8b077d5 | 2026-10-12 | CODE | REJECT:test-only | - | goat_09 | test(server): Claude reset tests are skipped on Windows hosts, where their mock CLI cannot run (#18184) |
| 5019a12e75 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2-engine-codex: skills follow the contract's bounds (UTF-16 units, ECMAScript trim) and stay carriable aft |
| 501ccfe6b7 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(parity): scenario format, comparator, GOAT 2 log mapping, ref checker, CLI and 16 recorded Codex scenario |
| 503f5bc037 | 2026-12-04 | CODE | REJECT:test-only | - | goat_09 | goat2_speed_ci_nextest: ci: own v1-packages workflow runs all 24 packages/v1 suites (not a release gate; branc |
| 5043d857ce | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(desktop): universal macOS builds pass lipo preflight and keep per-arch native payloads (#1419) |
| 5051f76b67 | 2026-11-17 | CODE | REJECT:refactor | - | goat_09 | refactor(server): move the workspace preparation item helpers out of Orchestrator.ts |
| 505c5fd97a | 2026-11-01 | CODE | REJECT:test-only | - | goat_09 | test(cua): cover unconfirmed display proof |
| 505db9f696 | 2026-04-16 | CODE | REJECT:no-windows-mechanism | - | goat_09 | try out blacksmith for releases (#2101) |
| 509e0e0549 | 2026-10-19 | CODE | REJECT:refactor | - | goat_09 | refactor(server): trace provider operations and keep streamed events untraced (#21993) |
| 50a3032f70 | 2026-12-05 | CODE | COVERED | homedir-escapes-test-sandbox | goat_09 | goat2_win_tests_projects_codex: goat2_win_tests_projects_codex: goat2-host-projects and goat2-engine-codex tes |
| 50c231bb97 | 2026-11-30 | CODE | REJECT:refactor | - | goat_09 | goat2_mesh: R-D Pen 2 import: v1 apps/pen + pen-protocol contract/vectors @ 916b5ccc1b2 into pen/ (verbatim co |
| 50ddb8d6ed | 2026-11-30 | CODE | REJECT:ui-only | - | goat_09 | goat2_contracts_c517: C5-17 ProviderUsageStatus (unavailable / stale, open, absent-only) on ProviderUsageSnaps |
| 50e1b89577 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_09 | docs(chase): S4 done for #3660 (follow-ups merged at e9e20d52be) |
| 50e4ab6ba6 | 2026-12-05 | MERGE | REJECT:already-covered-elsewhere | dd65a13a1b | goat_09 | Merge origin/goat2 (Windows CUA compile fix dd65a13a1bb) into goat2_cua_wiring_engine_recovery |
| 50ee89ebfb | 2026-12-07 | DUP | DUP | a5cc924325 | patch-id | cxc/sandbox-macos-home-and-linux-landlock-seccomp: Security Wave 8 P1-1/P1-2/P1-3: macOS HOME forbidden-write- |
| 50f5f6769e | 2026-11-15 | CODE | REJECT:repo-specific | - | goat_09 | chore(chase): port 46 upstream ACP, Cursor, Pi, Grok and other provider fixes through 93cbca3fcbd (#3332) |
| 50f8a8709e | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(cua): merge cell result before releasing latch |
| 50ff4c371e | 2026-09-15 | CODE | REJECT:product-feature | - | goat_09 | fix(mobile): ensure a compatible native client before verification (#11862) |
| 513b52078b | 2026-12-04 | CODE | REJECT:refactor | - | goat_09 | goat2_hot_1a_checkpoint: PART_HOT Wave 1a, checkpoint moved into goat2-host-checkpoint |
| 513cd2ff2d | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat: answer waiting agent decisions from one inbox (#165) |
| 5165b8c333 | 2026-05-11 | CODE | REJECT:refactor | - | goat_09 | Optimize VCS diff loading to be up to 98% faster (#2586) |
| 5179727853 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_09 | goat2_win_store_write_gate: step 1 inventory of every thread log / folder / sidecar write path and its gate at |
| 5188454cd9 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(acp-registry): list every compatible agent in Add provider (#19145) |
| 518ad30d30 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_09 | P3-B observe/delivery, review FAIL on 13dc2f5 fixed: masking lookahead covers the longest known value form (no |
| 519928fe56 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_09 | goat2_fleet_memory_pressure_os: Cargo.lock: goat2-fleet uses windows-sys on Windows |
| 51a92691a1 | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(pen): v1.3 daemon admits listed phone keys and service invites, unused until GOAT sends ops (#3038) |
| 51d3266718 | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_09 | goat2_p0_client_integrity: docs-only: docs/lanes/goat2_p0_client_integrity.md R5 pre-check (menu Check for Upd |
| 51de57f204 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_09 | no-pre-exec FF R2-b: spawn+register under the registry lock, explicit stopped flag, cancelled start cleans up  |
| 51ea084c87 | 2026-06-30 | CODE | REJECT:repo-specific | - | goat_09 | fix: warm WSL before preflight in WSL-only backend mode (#3588) |
| 51edeb57fd | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(server): a pen-<name> alias can join the hub as a Remote Link Child |
| 520855be01 | 2026-10-19 | CODE | NEW | msys-path-to-native-process #71 | coordinator | fix(ssh): Windows Git Bash hosts get native paths for projects, worktrees and cwd (#471) |
| 5225939acc | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_09 | wip(P5-N): thread notifications over host cards, v1 lift, settings page, desktop bridge |
| 5231c20174 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_09 | docs(chase): record U25 lane |
| 523430bf79 | 2026-11-30 | CODE | REJECT:product-feature | - | goat_09 | goat2_neon_desktop_open: Neon Wave 1: port externalLauncher (openInEditor/revealInFinder), desktop preload fil |
| 5237362ac6 | 2026-11-16 | CODE | REJECT:ui-only | - | goat_09 | fix(web): unexport the mini player obstacle default no caller reads now (follows upstream f8dc37d0b7) |
| 525db07b4c | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_09 | docs: refresh the README and record the new history start (#2372) |
| 525f8e9f5b | 2026-11-30 | DOCS | REJECT:docs-only | - | goat_09 | PART3: P3-U goat-cu pin 36758aac (main after #322-#331, 3OS green) |
| 52681634cd | 2026-02-25 | CODE | REJECT:refactor | - | goat_09 | refactor git manager |
| 5293b660dd | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_09 | docs(chase): record next3 K8 SSH and desktop ports |
| 529d9dad21 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(ssh): wait for boot service ownership |
| 52b4264bf1 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_mcp_coding: strengthen registry contract coverage |
| 52be2c0951 | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(codex): route Codex instances through an OpenCodex Home (#344) |
| 52c77c1ec4 | 2026-05-03 | CODE | REJECT:ui-only | - | goat_09 | feat(preview): in-app browser preview panel |
| 52d08a14b9 | 2026-09-20 | CODE | REJECT:ui-only | - | goat_09 | fix(desktop): include SnapShot app text for Flatpak and GTK4 (#12635) |
| 52e4b44293 | 2026-09-18 | CODE | REJECT:release-ci | - | goat_09 | chore(deps): bump parents that carry vulnerable transitive dependencies (#12417) |
| 52eb55e947 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_desktop: inspector options in NODE_OPTIONS never reach the host or its helpers when the inspector is ref |
| 52eba84734 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(provider-cursor): a symlinked skills root is no longer scanned twice (#18664) |
| 52f8eb50b4 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_09 | chore: scaffold GOAT 2 (bot-first, lightweight) |
| 52fa6a7333 | 2026-03-28 | CODE | REJECT:repo-specific | - | goat_09 | fix(desktop): ensure all windows are destroyed before launching the NSIS installer during update process (#146 |
| 52fe185dda | 2026-11-11 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | fix(claude): launch Windows trust probes through cmd |
| 531462056f | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(cua): S1-09 private mode/mask, S1-12 settle/hover/extras/foreground, S1-15/16 spctl/floor/tcc, S1-17 refu |
| 53162fd791 | 2026-11-18 | CODE | REJECT:refactor | - | goat_09 | refactor(server): move OrchestratorThreadAboveModeLimitError to its own module |
| 531b967902 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(pen): bound invites for disposable machines (subject, identity, cancel, kept outcomes) (#3117) |
| 532740f17e | 2026-11-09 | CODE | REJECT:test-only | - | goat_09 | test(ssh): the watchdog-stop test blocks on a test-held FIFO, with no wall-clock fallback (#2779) |
| 5328fa8faf | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_09 | P3-T parity: side chat shows the parent's answer in progress; terminal input, open folder and overflow follow  |
| 533de1869e | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(server): clients can list and open GOAT Bot's saved files |
| 53460451e9 | 2026-11-30 | DOCS | REJECT:docs-only | - | goat_09 | PART3 P3-U: goat-cu pin bump required before Windows (post-merge review P0-1) |
| 535440aa1e | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_09 | chore(chase): port 30 upstream web composer fixes through 93cbca3fcbd (#3177) |
| 53612cc040 | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(server): detect unsupported legacy Android command-line tools (#12017) |
| 5365fdfb73 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_09 | Record packaging baseline and close verified Windows ARM64 Cursor row |
| 536de01e66 | 2026-11-30 | CODE | REJECT:ui-only | - | goat_09 | goat2_contracts_c515: C5-15 project commands for the UI: closed flat create_project / update_project / delete_ |
| 538b8df027 | 2026-11-18 | CODE | REJECT:refactor | - | goat_09 | refactor(server): move layerScheduledTaskWebhookOrigin to scheduledTaskWebhookOriginLayer.ts |
| 53a552e80d | 2026-04-06 | CODE | REJECT:no-windows-mechanism | - | goat_09 | Stream git status updates over WebSocket (#1763) |
| 53ab6cc5fa | 2026-11-14 | CODE | REJECT:test-only | - | goat_09 | test(pen): four flaky Pen tests wait on the events they depend on (#3182) |
| 53accadd75 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_perf_host_memory: PERF-P0-01/02/03 host memory: Bekko unloads 180 s after its last embedding even with s |
| 53d03d74b2 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_09 | records(next3-N10): standing rule, work log, D1 transcript, O25 updater evidence, goat#3579 measurement |
| 53f1144581 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_09 | docs(chase): record U44 lane |
| 5405649dbc | 2026-11-11 | CODE | REJECT:release-ci | - | goat_09 | Deploy apps/marketing from 38cd6a7ce699f7819c1dd3ee5293ca4664a5a0bb |
| 5452289490 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2: address Round 1 review findings across service CLI, sound presets, MCP host transports, residency wirin |
| 545e342c03 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_09 | next3 K5: import line confirmed (01:20:03); load-time check |
| 5464d66781 | 2026-12-07 | CODE | COVERED | canonicalize-verbatim-path | goat_09 | fix(windows): worktree removal's post-move check gives git plain paths |
| 5469a9cfa1 | 2026-11-18 | CODE | REJECT:refactor | - | goat_09 | fix(server): make service database rollback fail closed |
| 5475881647 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_engine_sdk-skills: P2-S skills and slash commands in the provider probe, engine side (v1 parity audit):  |
| 549273b7e8 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(desktop): host and package Cua Driver 0.37.0 with notices (#667) |
| 5493cb61fc | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(server): a remote update moves the goat command to the new runtime |
| 54a90dae2d | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_ts_web_perf_2: Subscribe the timeline status clock only for time-dependent cards (Terra 027c7cb983; 65-s |
| 54bc785f36 | 2026-02-08 | CODE | REJECT:no-windows-mechanism | - | goat_09 | Probably fine |
| 54c9b954ce | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_09 | records(10.028): K7 READY; claims 9 and runtime.test.ts cut, 10-11 to K7b |
| 54ce0ba452 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_09 | chore: drop upstream workflows, AUR packaging and T3 Chat naming GOAT does not use (#1771) |
| 54e50e5ad4 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_engine_acp-antigravity-probe: P2-B Antigravity probe: status and models before any thread (background ca |
| 54fd44868a | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(goat-bot): no reply file card for a path inside a top-level fenced code block; Library reread and a bounde |
| 5513845fd5 | 2026-03-28 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(threads): auto-generate first-turn thread titles (#1375) |
| 55179533b0 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(host): terminal ownership holds after attach; review round 1 |
| 551effee81 | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat: ask before sharing usage data and add a Settings switch (#3916) |
| 5521efc2b0 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(scripts): D8 listing campaign on Codex, full vs core, and a runner that measures follow-up runs (#1064) |
| 5522517fd7 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_09 | docs(chase): next2 plan: goat#3663 in SF2 |
| 55382dfd33 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2-engine-codex: skill descriptions are cut at a character boundary (C5-42 producer policy) |
| 55564f045a | 2026-10-24 | CODE | COVERED | npm-global-install-is-only-shims | goat_09 | fix(server): Windows npm-global installs report their ownership (#1248) |
| 5566ecff78 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(settings): apply one eligibility rule to text generation routes |
| 55792e7fad | 2026-11-29 | CODE | REJECT:ui-only | - | goat_09 | feat(web): side chats as Side 1, Side 2 tabs of the right panel (P3-T, PRD part3/side-chat.md) |
| 5584d21688 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(server): update fff to stop runaway watcher rescans (#14543) |
| 558737599b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_pr_host_methods_checkout@04425e8fd7b onto train-31 stack (desk conflict resolution: packages/contracts-r |
| 559fb16a90 | 2026-10-17 | CODE | REJECT:release-ci | - | goat_09 | ci: run related server tests on pull requests and full suites on demand (#328) |
| 55ad0b51a5 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2(host,contracts): full multi-root composer skills catalog ($cxc-loop) & zero-prompt CUA targets |
| 55ba1baa55 | 2026-10-20 | CODE | REJECT:product-feature | - | goat_09 | perf(server): batch checkpoint object flushes on macOS and Windows (#21291) |
| 55c67b69cf | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(cua): recover driver readiness and Linux helper startup (#3059) |
| 55c8f24132 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_09 | records(K7): READY rows 1-9, run 1836 rule, exports against section 3 |
| 55dd01612e | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | goat_09 | Link inline code file paths in chat markdown (#4726) |
| 55dee48eaa | 2026-12-05 | CODE | COVERED | fsync-readonly-handle-eperm | goat_09 | Recover interrupted person handoffs and enforce owner workspace boundaries |
| 55e247665b | 2026-11-30 | DOCS | REJECT:docs-only | - | goat_09 | structure/90_gaps: E2-MCPKEYS P2 closed by be97bb6 |
| 55fe96de6c | 2026-11-30 | CODE | REJECT:refactor | - | goat_09 | goat2_engine_support: ES slice 1: codex/claude/sdk ChildProcess::spawn without pre_exec (macOS fork SIGKILL),  |
| 5613900ff1 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(acp-registry): each Mistral Vibe model shows its own thinking levels (#38556) |
| 562d6fb8fc | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2(cua): helper adoption, atomic installer, Developer ID signing, and status/toggle contracts |
| 5654d251a9 | 2026-10-28 | CODE | REJECT:release-ci | - | goat_09 | Deploy apps/marketing from 5db286d2bda2ae1416cbbd5474a8d3f7eb056dc7 |
| 56560fb042 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_09 | docs(chase): record U27 Codex catch-up lane |
| 5661c6116c | 2026-08-07 | CODE | REJECT:ui-only | - | goat_09 | feat(web): drag pinned threads into your own order (#5581) |
| 56729040db | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(ssh): remember what an older runtime grants across desktop launches, in the encrypted catalog (#444) |
| 567783ecdc | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(codex): the protocol generator runs again on Effect rc.115 (#13480) |
| 568037482c | 2026-12-05 | CODE | REJECT:test-only | - | goat_09 | goat2-host-screen: Windows test names the sandboxed child exit code when no hello frame arrives |
| 5681437b49 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_09 | docs(chase): complete U38 lane record |
| 5681f1f197 | 2026-10-28 | CODE | REJECT:ui-only | - | goat_09 | feat(preview): browser files outlive their tab, and failed actions say what to try next (#2024) |
| 568c9bc4d0 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | goat_09 | chore: clear Effect language service suggestions (#13536) |
| 568f50ea60 | 2026-11-18 | CODE | REJECT:test-only | - | goat_09 | test(server): register the Windows launcher cases under the platform gate |
| 569bd029ea | 2026-10-20 | CODE | REJECT:release-ci | - | goat_09 | ci(release): build Windows x64 on Linux like arm64 (#22584) |
| 56a3214f87 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_mobile_transport: P1.md:278 278a+278b: in-process network shaper (pen/internal/netsim) with the five mob |
| 56a9832d17 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(desktop): Windows nightly fits the speech dictation natives (#2568) |
| 56abac90c8 | 2026-10-14 | DOCS | REJECT:docs-only | - | goat_09 | docs(memory): fold WP3 reflection r2 and audit r2 into the hub sync plan |
| 56b60b7eab | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(test): make flaky ssh, cloud, and dev-tool tests deterministic (#641) |
| 56c511e074 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_09 | chore(computer-use): pin Cua Driver 0.38.0-goat.14 (#2221) |
| 56d1287def | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2(desktop,host,contracts,web): bundle forge-helper & goat2 CLI and wire usage_ledger end-to-end |
| 56ddc7f9d9 | 2026-11-03 | CODE | REJECT:test-only | - | goat_09 | test(server): end the soak window on the wall clock the report measures |
| 56e4fa107c | 2026-12-06 | CODE | REF | atomic-rename-loses-to-scanner #76 | coordinator | goat2-host-secrets: retry a Windows-refused secret rename like v1; vault index writes work on Windows |
| 56f553c221 | 2026-12-05 | CODE | NEW | msys-openssh-windows-paths #71 | coordinator | goat2_win_ssh_pin: goat2-host-service ssh on Windows: pins, ssh and scp use Windows OpenSSH only from the OS s |
| 56f6687e36 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_df3: integrate thread scoped write with current contracts |
| 56ffc6bc62 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_09 | C5-24 provider handoff (G16; E2 host, lane A fold): provider.switched log event (added type older readers skip |
| 570542662a | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(server): enforce one database owner and guard update rollback (#16102) |
| 57148208c3 | 2026-11-19 | CODE | REJECT:test-only | - | goat_09 | test(opencode): cover child permission inheritance across policy history |
| 5715a1efb0 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(cua): computer use rows show the app they act on (#2010) |
| 5718184547 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_09 | docs(chase): record U33 Pi adaptation |
| 572135dd4a | 2026-12-06 | DUP | DUP | 56e4fa107c | patch-id | goat2_win_forge_credential_flake: secrets on Windows: FileSecretStore::set retries the temp-file rename every  |
| 572586b29f | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_neon_w8_storage_carry: W8-1/S7c: Settings > Storage (WorktreeSettingsSection, DiskUsageSection, Worktree |
| 5733581753 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_bot_untrusted_nonce_framing: SOTA-6A deterministic SHA-256 nonce framing, trust-tier JSON neutralization |
| 573a7039d1 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_09 | perf(server): reduce startup sweep contention (#4019) |
| 573aa12167 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(server): a computer use pause no longer refuses the MCP handshake (#1615) |
| 574619599d | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_09 | Fix model management review findings |
| 5746c280a8 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(checkpoint): fetched upstream commits no longer show as agent changes |
| 574f17b15f | 2026-11-18 | CODE | REJECT:refactor | - | goat_09 | refactor(web): move the PR Code tab's annotation types and constants to pullRequestCodeTab.model.ts |
| 5750f7224b | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(goat-bot): see GOAT Bot's notes in a Memory tab on web and mobile (#2601) |
| 5754121c23 | 2026-10-08 | CODE | REJECT:ui-only | - | goat_09 | fix(server): environment-hosted browser tabs behave like a normal browser (#16963) |
| 57705a1dc3 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(server): a standalone Linux server runs its computer use helper for readiness and safety signals (#1494) |
| 5770a36464 | 2026-11-30 | DUP | DUP | 04865a1875 | patch-id | goat2_mcp_coding: data folder is private through any workspace that holds it; content search refused there; na |
| 577fa88807 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2(host,mcp): implement 1:1 GOAT 1 Core MCP schedule.* and scheduler.status parity |
| 5781874212 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(screen): window evidence only from a diff against the pre-input observation (#2291) |
| 5781b5240b | 2026-09-20 | CODE | REJECT:ui-only | - | goat_09 | feat(web): undo settle, snooze and archive, with a mod+z shortcut (#12848) |
| 5782b656ff | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_09 | next3 K5: merged; Limits wording for Linux without systemd; nits ruling quoted |
| 5790375058 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(scripts): CU eval drops the KakaoTalk tab task and ignores failed final reads (#2144) |
| 57a299a785 | 2026-08-14 | CODE | REJECT:ui-only | - | goat_09 | feat(web): open remote environments in your local editor over SSH (#6572) |
| 57a86d78c8 | 2026-10-30 | CODE | REJECT:repo-specific | - | goat_09 | fix(desktop): Stop ends a computer use start instead of waiting it out (#2242) |
| 57b23a09f9 | 2026-09-12 | CODE | REJECT:ui-only | - | goat_09 | fix(desktop): preserve long offscreen text in SnapShots (#11250) |
| 57b412c093 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2(mcp,screen,contracts,web): implement Universal Code Mode (goat_run, D-2026-12-01-R) |
| 57c7d0e2b0 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2(host): cover the appearance and machine color MCP paths in goat2's exhaustive registry tests |
| 57d7debc73 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_09 | perf(cua): a macOS app input is one driver call, and the proxy times each hop (#2257) |
| 57e666e2c1 | 2026-11-08 | CODE | REJECT:no-windows-mechanism | - | goat_09 | chore(computer-use): pin Cua Driver 0.40.1-goat.1 (#2680) |
| 57f5d84073 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(server): agent-device no longer launches the desktop app from Codex shells (#18301) |
| 5813cb40c7 | 2026-11-17 | CODE | REJECT:refactor | - | goat_09 | refactor(web): move waitForRevertedMessage out of ChatView.logic, verbatim |
| 581bddeea9 | 2026-11-16 | CODE | REJECT:refactor | - | goat_09 | perf(server): GitManager tests copy a template repository and bare remote (upstream a3cde98425 remainder) |
| 58261b9ba0 | 2026-02-07 | CODE | REJECT:product-feature | - | goat_09 | terminal |
| 5847e6f5a7 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_09 | perf(server): Storage Cleanup probes each entry with one lstat (port of upstream e9eb473d52) |
| 5851b8aca4 | 2026-03-28 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix: trust node-pty install scripts on linux (#1451) |
| 5856d1fd15 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(computer-use): a stuck driver call no longer stalls the whole cell (#2148) |
| 585702b4a4 | 2026-12-05 | CODE | REJECT:test-only | - | goat_09 | goat2-host-service ssh: nested jump route test links the hop program on POSIX instead of copying it |
| 58683d1bdf | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(visualize): P1 SOTA native chart-json fast-path and lazy offline GoatViz/Chart runtime |
| 586f000aa6 | 2026-12-04 | CODE | REJECT:refactor | - | goat_09 | goat2_hot_w2_catalog_desk: W2-catalog: MCP catalog moved into goat2-host-mcp-catalog (approved goat2_hot_w2_ca |
| 588a741b22 | 2026-12-06 | CODE | REJECT:ui-only | - | goat_09 | fix(browser): prevent agent self-lockout, isolate JS dialogs, fix unfocused Enter/scroll/drag & clean UA (BD-2 |
| 58916b6554 | 2026-10-09 | CODE | REJECT:refactor | - | goat_09 | refactor: home directory comes from a HostProcessHomeDirectory reference (#17628) |
| 58a29e259f | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(server): GOAT Bot runs with full access and stays read-only by instruction (#660) |
| 58afe51aef | 2026-11-14 | CODE | REJECT:product-feature | - | goat_09 | fix(server): commit-message preparation no longer writes objects into the repository (#34595) |
| 58ba559443 | 2026-08-24 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(server): bound OpenCode skill discovery output (#7675) |
| 58c7e9f99d | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(acp-registry): keep sign-ins across launches, sign-out removes the kept key (review of c36434a8a6) |
| 58ce77820f | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_09 | cua(live-view): S3+S4-CUA paired-person desktop app live-view takeover & input |
| 58d7b34a00 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(engine-codex): usage status unavailable on a failed read (lane C C5-17), and pen-cc-03's round-2 P2s on f |
| 58dc63f28d | 2026-11-29 | CODE | REJECT:ui-only | - | goat_09 | feat(web): lift v1 composerSideChatPresentation (P3-T wp5b follow-up): /side keeps Send while a turn runs |
| 58f891b1a5 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_09 | docs(chase): lane N7 part 2 merge review verdict at dd6096a168 (APPROVE WITH NITS), N7M-P3-1 and N7M-P3-2 |
| 590accc479 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2(sandbox): refuse write_paths resolving under /System/Volumes/Data to a forbidden root (macOS autofs /hom |
| 59128481af | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_09 | fix(host/worktree): review round 3 - setup lines redacted before the display cut, a cut that hid a PEM opening |
| 59189324e4 | 2026-12-06 | DUP | DUP | 3e56b0fb16 | patch-id | cxc/checkpoint-git-rce-and-slack-redact: Security Wave 8 P0-1/P2-5/P2-6: block unsandboxed checkpoint git RCE  |
| 5918f92cd4 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_09 | docs(mcp): give outside clients the core tool listing (#1799) |
| 591bd2b211 | 2026-11-30 | CODE | REJECT:test-only | - | goat_09 | goat2_parity: mesh-30 phase 1 (PRD perf.md #14): fake 30-machine host, runner scripts/mesh-30.sh, gate that re |
| 59226fd33f | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_09 | goat2_screen_run_1c: P3-S slice 1c: per-thread screen-cell supervisor + screen_run MCP wiring (real cells for  |
| 5928f89da5 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_09 | perf(desktop): throttling on from the first reveal by any path; shell logs rotate within 100 MB (lift v1 rotat |
| 592cd6b70e | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_09 | next3 K5: value-import rule quoted; two import lines listed |
| 5932c193a0 | 2026-10-20 | CODE | REJECT:repo-specific | - | goat_09 | fix(server): a slow Claude CLI is no longer reported as failing to run (#21263) |
| 59342c93ab | 2026-12-05 | DUP | DUP | 491a352c38 | patch-id | goat2_fleet_update_ops: goat2_fleet_update_ops: docs-only: fleet update ops lane doc (version table, auto-upda |
| 594abb3ad7 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_09 | feat(host/bot): P2-E slice 5 - attention and read marks: attention events for new asks and worker results (v1  |
| 595d003a09 | 2026-11-29 | MERGE | REJECT:ui-only | - | goat_09 | merge goat2_ui: the new thread is v1's draft hero (owner new-thread brief part 1) - v1 DraftHeroHeadline / Dra |
| 598171a316 | 2026-11-15 | CODE | REJECT:test-only | - | goat_09 | test(antigravity): pin the native CLI manifest parser and its host allow-list |
| 5985966658 | 2026-12-05 | CODE | COVERED | npm-global-install-is-only-shims | goat_09 | goat2_win_codex_npm: drop the npm-shim -> native codex.exe mapping; codex.cmd is refused with the native binar |
| 598d2fcf82 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_sidebar_r2: P3-W side chat tabs in the tab row (PRD part3/side-chat.md): Side N title, tooltip Side N ·  |
| 59a383e1ea | 2026-03-27 | CODE | REJECT:refactor | - | goat_10 | Add Effect.fn refactor checklist (#1476) |
| 59a75856ed | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_neon_w7_3a_ratchets_guards: chore(web): W7-3a wire pnpm check:ratchets (10 baseline-ceiling ratchets), p |
| 59abcd67ac | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(mobile): make Android subscription usage widgets scrollable (#13474) |
| 59ae0c3cc3 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(server): Cursor history on large accounts loads in pieces and keeps what was read (#38567) |
| 59b2a345e2 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | goat_10 | perf(ssh): a Windows live fact reads the ps -W row without starting awk (#2789) |
| 59b4bef5dd | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_10 | docs(screen): references name the gone wait, every read label, stale target hints and blocked_url |
| 59c52990f9 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2(memory-v2): wire M2 actor/recall/L1 seams onto M1 store and M3 service |
| 59fa0dbfc8 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(site-notes): wire screen.run tab site notes and close Terra P1/P2 findings |
| 59fe8ceea7 | 2026-11-07 | CODE | REJECT:repo-specific | - | goat_10 | fix(server): a Windows SSH server says how to reach computer use |
| 5a0fe39c1a | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_10 | chore(chase): next2 CF1 record quotes the 10:07 coordinator answers |
| 5a25c81fe1 | 2026-11-08 | CODE | REJECT:release-ci | - | goat_10 | Deploy apps/marketing from d79a046a13061cb04b873ec3c68fb6e119c12614 |
| 5a2f3ebf6e | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(web): use segmented controls for mode switches (#9781) |
| 5a40017a70 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(worktrees): bound holder scans by distinct paths |
| 5a433244d0 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat: add custom model names and option descriptors (#9807) |
| 5a4a24de47 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): record SF3 round 9 memory refusal audit |
| 5a61f50cce | 2026-09-21 | CODE | REJECT:no-windows-mechanism | - | goat_10 | chore(lint): report className restyling of components/ui exports (#12982) |
| 5a81094d7f | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_ts_bot_home_p1: TS-only P1-04.1 (GOAT 1 #3367/#3474): the bot right panel stays mounted across the docke |
| 5a81919cbb | 2026-11-17 | CODE | REJECT:refactor | - | goat_10 | refactor(web): move the user message collapse rule out of MessagesTimeline.logic, verbatim |
| 5a8faf1787 | 2026-10-24 | CODE | REJECT:repo-specific | - | goat_10 | fix(server): moving or deleting a note keeps an edit made at the same moment (#1082) |
| 5a9569eebf | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_10 | chase(t3): land the rest of cycle 261028 as one combined PR (#1982) |
| 5a96895a85 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix: expanded tool calls show their output, empty ones don't expand (#15505) |
| 5a982c2cda | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2(host): fix Round 1 review P1/P2 findings in fleet_updater and host_prepare |
| 5a9c664b3e | 2026-10-09 | CODE | REJECT:refactor | - | goat_10 | refactor(usage): Cursor account usage comes from provider-cursor (#17578) |
| 5aab80aa67 | 2026-11-09 | CODE | COVERED-NOT-CITED | env-path-vs-PATH-casing (REF dropped on verification: SystemRoot casing in Git Bash is a lookup issue, not dup | coordinator | fix(ssh): detect System32 tar on Git Bash hosts via cygpath -S |
| 5abc8be29f | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(cua): follow window glow and retire idle border (#2171) |
| 5acc12a545 | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(ssh): show runtime status and support manual updates (#342) |
| 5ad789131a | 2026-11-07 | CODE | REJECT:product-feature | - | goat_10 | feat(server): clients can list and open GOAT Bot's saved files (#2603) |
| 5ade86d405 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): next3 K4 section I quoted, standing rule, answers (a)-(e) |
| 5ae7307abb | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_secret_redaction: P3-V packages/secret-redaction + goat2-host secrets::redact: the single redaction rule |
| 5ae77c0d63 | 2026-06-04 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(relay): Add managed relay tunnels and APN service (#2837) |
| 5afe18eaf9 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(desktop): the renderer's bootstrap token rotates every 12 hours (#16275) |
| 5b1b35c773 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_10 | [codex] Preserve desktop shell environment probe failures (#3383) |
| 5b1c9221f9 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_desktop_permguide_ff: G6 S13: show_permission_guide target with any key besides bundlePath/name refused  |
| 5b224fa82c | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(desktop,server): macOS agent connections detect a person's input and pause computer use (#1426) |
| 5b39291ac3 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_10 | Add provider workspace inventory contracts |
| 5b565c976d | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): next2 plan: coordinator answer of 08:48 UTC (CF1 approved) and the four running lanes |
| 5b5de071ac | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(mcp): agents read memory bindings and hub diagnostics, and rearm hub holds and failed reports (#2201) |
| 5b651812bf | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_10 | records(K7): II and V quoted, import lines under II listed |
| 5b68b2c8e1 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(mobile): open the thread screen as soon as a new task is submitted (#10435) |
| 5b72385065 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(usage): show empty sessions when weekly quota is exhausted (#20349) |
| 5b88667edb | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(contracts): handoff request kind for P3-V stage 0 (RequestKind::Handoff, RequestOpened.handoff, handoff_t |
| 5b8a69c7b9 | 2026-09-07 | CODE | REJECT:refactor | - | goat_10 | refactor(desktop): classify backend exports (#10265) |
| 5b94ef4286 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(git): publish branch changes before checkout returns |
| 5b9fa6e145 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(web): thread sidebar top from v1 — search row (search, project filter, new thread), Priority above Pinned |
| 5bb74b1fff | 2026-12-05 | CODE | REJECT:product-feature | - | goat_10 | cua/screen: add embedded daemon transport, Win/Linux lifecycle, monotonic cursor sync, and Windows clippy fixe |
| 5bc3e8d9a1 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_coding_ui2_attach_upload: P5-U2 S24 send half: composer attachment uploads on C5-36 (HostClient.createAt |
| 5bd96a4a22 | 2026-11-20 | CODE | REF | wsl-custom-automount-root #71 | coordinator | fix(server): resolve WSL file manager paths by mount |
| 5bf1ac29dc | 2026-11-15 | CODE | REJECT:repo-specific | - | goat_10 | fix(server): shorten Windows terminal shutdown (row #507, 6a8f022b451) |
| 5bfd8939ce | 2026-11-16 | CODE | REJECT:refactor | - | goat_10 | refactor(usage): move the GOAT pool-first reset order into opencodexQuotaPool verbatim |
| 5c03fb62c4 | 2026-03-13 | CODE | REJECT:product-feature | - | goat_10 | Add Antigravity to supported editors in Open menu (macOS, Windows, and Linux) (#841) |
| 5c1ac92257 | 2026-06-19 | CODE | REJECT:refactor | - | goat_10 | [codex] normalize server process and preview Effect services (#3191) |
| 5c1e337eef | 2026-12-04 | CODE | REJECT:refactor | - | goat_10 | goat2_hot_1b_worktree: PART_HOT Wave 1b, worktree moved into goat2-host-worktree |
| 5c3aa07dff | 2026-12-05 | CODE | REJECT:product-feature | - | goat_10 | runtime updates: probe and update each runtime through its own install channel with the host-recorded login PA |
| 5c434c40f2 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_host: bound the registry factory cache and release replaced launches |
| 5c4c65f41f | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_10 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat/goat2-pi-verify-05-82d4c9430936cd85 (b |
| 5c58a5e0c0 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(computer-use): GOAT's own input guards are an opt-in strict mode, off by default (#2379) |
| 5c5a92658e | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_10 | perf(screen): an unchanged app observe costs a few hundred bytes instead of over a kilobyte (#2351) |
| 5c63815a91 | 2026-12-01 | CODE | COVERED | unlink-while-open-ebusy | goat_10 | goat2_lifecycle2: R-L2 S5: scripts/install-goat2-server.sh + .ps1 (from R-L 2883ac54c5; v1 install-goat-server |
| 5c6c1d67d8 | 2026-09-04 | CODE | COVERED | cmd-lf-drops-first-byte | goat_10 | test(server): run fake provider CLIs through a Node stub on every host (#9567) |
| 5c7fa900da | 2026-12-05 | CODE | REJECT:test-only | - | goat_10 | runtime updates: red-first test for holding an unverified (exit 12) OpenCodex update across checks and restart |
| 5c8c4d9d7b | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(desktop): a closed gateway in main forwards a Pen member's GOAT to the renderer over one capability URL |
| 5c9358acaa | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(web): regenerate thread titles from sidebar (#4810) |
| 5c98d2a0f5 | 2026-12-04 | CODE | REJECT:repo-specific | - | goat_10 | goat2_git_live_refresh: Slice 2 live commit/push hook & phase progress + inline success (closes P1 diff contex |
| 5cc5bf61fe | 2026-12-01 | CODE | REJECT:refactor | - | goat_10 | R-L2 S9b: update uses system tar/curl (no new crates) and rolls back a failed switch |
| 5ce8dff795 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): record U31 lane results |
| 5ce92c2f19 | 2026-08-31 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(mobile): shimmer active tool rows (#8932) |
| 5d09b5017b | 2026-11-29 | DUP | DUP | 1506b17f22 | patch-id | goat2_mcp_coding: add signed operation handles |
| 5d13aa2305 | 2026-12-03 | CODE | REJECT:refactor | - | goat_10 | goat2_hot_w2_engines: PART_HOT_W2 W2-engines, providers/mod.rs and engine/acp.rs moved into goat2-host-engines |
| 5d4c202e3f | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(web,mobile): Limits bars show the even-pace mark as a tick in a gap (#22408) |
| 5d59e7107f | 2026-10-12 | CODE | REJECT:release-ci | - | goat_10 | fix(release): avoid PowerShell crashes on Windows ARM (#18573) |
| 5d62cd39a1 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_10 | Verify expected account before PR operations |
| 5d6e4192bf | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix: show computer-use action titles and align app icons (#18865) |
| 5d707bb71d | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(web): Mod+B bolds on non-Latin layouts (#13409) |
| 5d7652e648 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_10 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat2/goat-ca42cfac-0b6b8619fff55823 (branc |
| 5d7ef0963e | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(server): find files in newline-named nested worktrees (#36588) |
| 5d87b939f6 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(server): bound workspace finders and symlink scans |
| 5da1be5220 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): record U14 port and verification |
| 5da8d8838a | 2026-11-20 | CODE | REJECT:repo-specific | - | goat_10 | fix(server): prefer stable Zed on Windows |
| 5db3ab3730 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(cua): a macOS input error after dispatch tells the agent it may have acted |
| 5dbdce50ad | 2026-11-16 | CODE | REJECT:refactor | - | goat_10 | refactor(server): move the task-wait status helpers out of OrchestratorMcpService.ts verbatim |
| 5dd75a1659 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_p6_fleet_usage@a4c4feaac02f onto train-31 stack (desk conflict resolution: crates/goat2-host-engines/src |
| 5de4da71bc | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_files: P3-F Files tab web: git colours (modified/added/deleted/renamed/untracked with Pierre's PRD colou |
| 5de8e9d1ae | 2026-03-08 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix: properly emit update metadata for intel macs (#446) |
| 5df3a749dc | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(chat): requeued steers no longer look delivered |
| 5e11361a16 | 2026-10-18 | CODE | REJECT:repo-specific | - | goat_10 | fix(ssh): port forwards die with their owner and teardown is bounded (#378) |
| 5e122993dc | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_remote_actions_parity_w2_s3: remote actions parity Wave 2 S1-S3 (stacked squash): S1 workspace status/re |
| 5e13f53571 | 2026-04-16 | DOCS | REJECT:docs-only | - | goat_10 | fix: remove trailing newline from CLAUDE.md symlink (#2052) |
| 5e16fe96a1 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(server): pin node-pty so the CLI archive install applies its patch (#1071) |
| 5e3c55ee4d | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_10 | Implement conditional MCP workspace writes |
| 5e61c065ec | 2026-12-05 | CODE | REJECT:test-only | - | goat_10 | goat2-host-service ssh: red tests (review R1): Windows ssh/scp only from the OS system folder, typed ClientMis |
| 5e73afc2bc | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(web): title bar review on a526835 — the sidebar's maximum follows the live viewport (v1 AppSidebarLayout v |
| 5e81f97c3f | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_perf_mobile_shell: PERF-P0-08: phone shell reconnect resumes from held cards past the 512 KiB baseline ( |
| 5e860bbed4 | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_10 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat2/goat2_notifications-c8b090f39d131e82  |
| 5e8667842d | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(contracts): computer use helper protocol and stable macOS element refs (#1207) |
| 5e9f4d31ae | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): record next3 N10 verification and handoff |
| 5eaa862aa8 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_pen_connection_path_join slice 3: Part 10 #2b join with a six-digit code on both screens, no account and |
| 5eace9d72a | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(web): Paper bot home 1:1 (2R-1, FF-1, U8-1, 12P-1, rail search) on generated parts; Planned shells; remov |
| 5eb14e4c01 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2(browser,host,desktop,web): cap observe payload safely, fix CJK IME composition, and mount agent cursor o |
| 5ebd406b16 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_10 | test(cua): type terminal matrix site registry |
| 5ecf0f8861 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_engine_acp: host wiring for ACP registry agents |
| 5ed2857f2f | 2026-12-05 | CODE | NEW | openssh-config-acl-rejected #74 | coordinator | goat2_win_ssh_real_openssh: Windows OpenSSH accepts GOAT's pins and runs its jump routes |
| 5ed8945a00 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(cua): harden browser guards, host safety signals, and native desktop helpers (#4005) |
| 5eda06f89c | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_10 | Keep provider skill modules within ratchets |
| 5ee450fd32 | 2026-11-07 | CODE | REJECT:product-feature | - | goat_10 | feat(server): clients can read GOAT Bot's notes (#2595) |
| 5ee8b3e7f3 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(opencode): full-access subagents start without directory approval prompts |
| 5f0a0d1c2f | 2026-10-21 | CODE | REJECT:refactor | - | goat_10 | refactor(web): chat markdown code blocks live in their own module (#22690) |
| 5f10144ab5 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(acp-registry): a uv-installed agent launches its managed command, not a same-named one on PATH (#33836) |
| 5f162926ca | 2026-12-07 | DOCS | REJECT:docs-only | - | goat_10 | docs(devlog): lane P Windows ledger, Devin sweep and post-merge runs (#4153) |
| 5f41ca26ea | 2026-11-05 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(client-runtime): pull request bodies with CRLF line endings keep their code blocks whole (#30352) |
| 5f4c7161fa | 2026-09-04 | CODE | COVERED | path-case-sensitive-map | goat_10 | fix(server): canonicalise media paths the same way their callers do (#9575) |
| 5f58a6ce16 | 2026-10-24 | CODE | REJECT:refactor | - | goat_10 | chore: rename internal T3 comments, identifiers and dev names to GOAT (#945) |
| 5f5b9f402d | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat: turn T3 Connect off and show GOAT Connect as coming soon (#421) |
| 5f6f63078a | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): S4 fix round after the C4 block (goat#3522) |
| 5f7becf386 | 2026-04-13 | CODE | REJECT:product-feature | - | goat_10 | feat: Add Kiro editor support to open picker (#1974) |
| 5f860439e9 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_10 | [codex] Structure APNs delivery job errors (#3322) |
| 5f993bbd57 | 2026-10-27 | CODE | REJECT:refactor | - | goat_10 | chore: the disabled Connect stack and its relay use GOAT names (#1759) |
| 5fa104c9ad | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(computer-use): pin Cua Driver 0.37.0-goat.3 so long windows keep their controls |
| 5fcdefd057 | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | goat_10 | perf(server): trim stale context-window rows and drop dead replay RPC (#4791) |
| 5fd4e5fa92 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_engine_claude_output_meta: Claude driver: outputMeta for finished dynamic tools (v1 compactDynamicToolOu |
| 5fef678bed | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_10 | P6-K host: keybindings_get / keybindings_save / keybindings_updated over AppearanceStore at <dataDir>/keybindi |
| 5ffbf3ce4a | 2026-08-15 | CODE | COVERED | caller-picks-interpreter-not-shebang | goat_10 | Make ClaudeTextGeneration tests hermetic on Windows (#4508) |
| 6026303edd | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_10 | Add push signing credentials and presence logic |
| 60516009d4 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_resend_missing_worktree_mcp S2: thread.resend {threadId, host?, choice, clientRequestId} answers the eng |
| 609eedab7d | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(web): a refused write leaves a live terminal live |
| 60a56f11e7 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | goat_10 | test(server): the registry's fake Claude CLI is a fixture file, not a generated string (#15463) |
| 60a8ca994d | 2026-11-22 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(goat-bot): share a bot’s setup (#3818) |
| 60a931ea28 | 2026-12-05 | CODE | NEW | create-no-window-conhost-job-limit #72 | coordinator | goat2-host-screen: start the sandboxed Windows screen cell detached from any console |
| 60b16d1f28 | 2026-06-19 | CODE | REJECT:refactor | - | goat_10 | [codex] Refactor desktop app Effect services (#3185) |
| 60bff40d6d | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(server): a changed Codex subagent limit waits for a quiet thread, and GOAT records only config Codex loade |
| 60dc0a044c | 2026-10-21 | CODE | REJECT:test-only | - | goat_10 | fix(server): HTML preview reports a browser start error instead of an internal error (#22895) |
| 60dc4af916 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_10 | [codex] Structure desktop build script failures (#3452) |
| 60dd8f0269 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): record U49 deferral ruling and gate |
| 60e6fa30c3 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(ssh): report remote stop failures without losing ownership (#10105) |
| 60f6dd3a4d | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_10 | Carry browser sessions downloads passkeys and site notes forward |
| 610b3ab7d6 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_engine_acp-agy-usage: P2-B compliance: Antigravity usage only through the unmodified agy CLI (agy --vers |
| 6110bbaf78 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(cua): readiness checks the route agents use to start computer use |
| 611132c171 | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(server,web,mobile): agents see snooze state and link to threads (#16782) |
| 612b4118f0 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(server,web): Fleet draws one node per physical machine (#1252) |
| 6140247c71 | 2026-11-19 | CODE | REJECT:refactor | - | goat_10 | refactor(acp-registry): move managed command PATH construction |
| 614194dc1e | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2: land C5-47 computer use app list/revoke contracts (squash of goat2_contracts_c547 @ 75df1990207) |
| 61496cd20a | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_10 | C5-23 review fixes: read_directory_failed is failed_precondition (as the files module refuses an unreadable fo |
| 614aacf844 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_contracts_c539: C5-39 worktree inventory UI contract: list_worktrees (reserved read, rescans, 4 MiB inve |
| 61514c1294 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(cli): `npx t3 pair` - generate QR code from a running server (#4955) |
| 615b5cfe66 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2(mcp): add extended control-plane surface with strict security boundaries |
| 617edab653 | 2026-09-03 | CODE | NEW | explorer-forward-slash-switch #74 | coordinator | fix(server): reveal normalized paths in File Explorer (#9551) |
| 61834ac4d5 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(web): project script runs queue, run in the project root without a folder, wording (P3-T scripts) |
| 618761a2d6 | 2026-10-21 | CODE | REJECT:release-ci | - | goat_10 | build(setup): leaner installs on Mac and Linux, cross-device store warning, setup-done marker (#22718) |
| 61903e977a | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_files: P3-F: descriptor listing and anchored write version check for MCP workspace.list/write (P5-M): li |
| 61b8d3e0a0 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(computer-use): restore launch grants and screen input errors (#2769) |
| 61b955b3a9 | 2026-11-15 | MERGE | REJECT:refactor | - | goat_10 | Merge origin/chase/t3-261114-all into chase/t3-261114-mobile-2 |
| 61cb14618c | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_10 | records(next2-N9a): lane coordinator 12:35 verbatim (integration head f8c3a1897b) |
| 61eb4af69c | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(client-runtime): queued runs that start after a steer show up in the thread (#17764) |
| 61fb27d01a | 2026-12-05 | MERGE | REJECT:already-covered-elsewhere | ce151e690a | goat_10 | Merge pull request #4095 from goat-si/renningg/dev-pr-4091 |
| 62034d6994 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): record upstream lane U01 |
| 6204cf9ddd | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_10 | OS side effects: rule set, os-side-effect-apis ratchet, silent bot banners, no browser on redirects (#4134) |
| 624ff30f12 | 2026-10-14 | DOCS | REJECT:docs-only | - | goat_10 | docs(memory): finalize the WP2 store and service plan |
| 6255619cc5 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_pr_card_state@cda4916a82f onto train-31 stack (desk conflict resolution: goat2-contracts codegen.rs/sett |
| 62654d279f | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(web): usage hourly breakdown lists every hour chronologically (#7595) |
| 6270a6f88b | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(web): retain wrapped row heights during edits (#10018) |
| 627dd017ac | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_10 | records(next2-N14): N14b, the 20:19 hold verbatim |
| 62817d13a2 | 2026-11-27 | CODE | REJECT:release-ci | - | goat_10 | ci: hosted goat-test-server shards get room to finish (#3963) |
| 62a41fa4f9 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(server): computer use calls cut off after reaching the driver may have acted (#1437) |
| 62bb97428a | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(web): contain long approval commands (#6503) |
| 62da1cd48b | 2026-10-11 | CODE | REJECT:repo-specific | - | goat_10 | fix(pi): preserve shell command exit codes (#17834) |
| 62df3dc071 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | goat_10 | perf(ssh): a fact is stored without starting mkdir once its directory exists (#2790) |
| 630681fed2 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_host_nofile: goat2-host raises its RLIMIT_NOFILE soft limit toward the hard limit at start (once per pro |
| 630cca9f5b | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): next3 K2 ruling and condition (b) |
| 630f47a215 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(dev): long-running dev servers no longer leak memory when other worktrees install |
| 6314788600 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(desktop): settle works for windows with no focused element (#1612) |
| 6317715c9d | 2026-12-05 | CODE | REJECT:release-ci | - | goat_10 | Select speech helper by release target |
| 6327a639a6 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(relay): relay alerts, warnings and health dashboard via Alchemy (#22067) |
| 633a64ba5f | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_10 | records(next2-N12): N12b follow-ups P3-1 to P3-5, issue #3683, checks; coordinator 14:09:24 quoted |
| 634061804d | 2026-10-24 | CODE | REJECT:product-feature | - | goat_10 | feat(shared): Windows computer use observations and readiness in protocol terms (#1257) |
| 63495601d4 | 2026-12-07 | CODE | REJECT:product-feature | - | goat_10 | feat(terminal): wire Windows Named Pipe transport, hc.exe start, and TUI relay |
| 635e808219 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_win_mcp_keys: unreadable-store test accepts an account that bypasses the deny |
| 636cb79129 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(host/bot): bot runtime (full, rebased on goat2 d0178bf; settings through host.inner.settings; handoff/sec |
| 638212341d | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(web): recover when upload registry is full |
| 639e161524 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_mobile_m01_direct_addrs: mobile m01: the phone dials the direct addresses its Pen node told it (merged w |
| 63a078ca21 | 2026-11-03 | CODE | REJECT:repo-specific | - | goat_10 | fix(ssh): reconnect when a compatible unmanaged runtime moved ports |
| 63a1200e9a | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_10 | records(N3): narrow review of the second dev merge, goat#3657, fork delta equal to fdc7452717 |
| 63b38c6fd2 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_10 | goat2_runtime_autoupdate_v2_docs: docs-only: lane doc goat2_runtime_autoupdate_v2 (root causes of the cc VM Co |
| 63cd19e637 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_list_refs: list_refs git ref listing for the new-thread picker: closed list_refs frame + CommandValue.li |
| 63d42a5e58 | 2026-06-11 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(preview): initialize and open browser reliably |
| 63e705c130 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_10 | fix(cua,macos): no Input Monitoring prompt from the human-input watcher; first-run findings (#4154) |
| 63eb0429f4 | 2026-08-24 | CODE | REJECT:release-ci | - | goat_10 | perf(desktop): cut macOS signing calls by 81% (#8093) |
| 6401f7b82d | 2026-12-05 | CODE | NEW | msys-openssh-windows-paths #71 | coordinator | t31 goat2_win_ssh_pin@8a38f40d0c1 |
| 64035c38da | 2026-10-30 | CODE | REJECT:release-ci | - | goat_10 | Deploy apps/marketing from cc8a5243e238b9cc54070acf3df49ab70a5eef50 |
| 6440982165 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2(host,cli): add human-privileged settings updates and full domain CLI subcommands |
| 645b037c9e | 2026-02-15 | CODE | REJECT:no-windows-mechanism | - | goat_10 | Add configurable terminal keybindings loaded from ~/.t3 |
| 6461b91f79 | 2026-12-05 | DUP | DUP | 17cf96fa8d | patch-id | goat2_updater_parity@b1fb22059476 onto train-31 stack (desk conflict resolution: crates/goat2-host-service/src |
| 6489755cca | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): update U55 progress |
| 648e092226 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_10 | Slack host runtime: agent status, native streaming, Stop, prompts, request cards, list_channels, phone ops |
| 648f0676bd | 2026-03-27 | CODE | REJECT:product-feature | - | goat_10 | Add VS Code Insiders and VSCodium to Open In editor picker (#1392) |
| 649f4328ea | 2026-06-11 | CODE | REJECT:no-windows-mechanism | - | goat_10 | [codex] Refine inline tool call timeline UI (#3052) |
| 64b0bdf2dc | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): lane N9b record and row (4 rows READY at 7fe3d68aa5) |
| 64bde42aef | 2026-12-07 | CODE | REJECT:release-ci | - | goat_10 | ci: check Windows product targets on Windows-sensitive PRs (#4143) |
| 64beb20549 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_10 | feat(web,mobile): computer-use calls show a run card with the screenshots the agent saw (#1187) |
| 64e61638a9 | 2026-12-05 | DUP | DUP | 39085494c6 | patch-id | t31 goat2_timeline_media_fix@81171a42aa1 |
| 64f2c3a465 | 2026-03-04 | CODE | REJECT:refactor | - | goat_10 | effectify |
| 64f9025ecf | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_10 | goat2_p7_host_events_stall: goat2_p7_host_events_stall: P7 S2 stall watchdog told to the person: a bot worker  |
| 64fc04ba70 | 2026-10-23 | CODE | REJECT:refactor | - | goat_10 | refactor(ssh): move runtime foundation types and helpers out of tunnel.ts (#826) |
| 65087114db | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_10 | docs(chase): record U54 implementation and verification |
| 65133c4edb | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat(server): GOAT Bot asks before saving a skill a worker proposed (#2611) |
| 6518b3b20e | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2(mcp): MCP-2 describe/call/screen_run, outbound cap, envelope & instructions parity |
| 652153b497 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_11 | R-L2 S9b: verify and stage host archives |
| 65250c7e15 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_11 | design: Part 1 Paper exports; lanes E host, F ui, G desktop + GOAT 2 (Dev) build |
| 6532ce6d50 | 2026-11-19 | CODE | REJECT:release-ci | - | goat_11 | fix(client): the registry refuses a Pen route while the gate is closed; a discovery link opens with its releas |
| 653864850b | 2026-11-17 | CODE | REJECT:refactor | - | goat_11 | refactor(server): move makeBrowserAccessProject into a testkit |
| 655a489e95 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_11 | S4-Browser R1 fixes: close all 4 P0s and 5 P1s + P2/P3 hardening |
| 655dfbe8ba | 2026-10-07 | CODE | REJECT:ui-only | - | goat_11 | feat(web): old Claude threads compact on send instead of stacking notices (#16631) |
| 65664e2cfe | 2026-11-17 | CODE | REJECT:refactor | - | goat_11 | refactor(web): move the plan mode setting selector out of useComposerSend |
| 6573339aa4 | 2026-10-19 | DOCS | REJECT:docs-only | - | goat_11 | docs: agentic Kubernetes design — goals, controller, self-healing, resources and fallback chains (#501) |
| 657d5c565b | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): open the notes file without blocking on a FIFO |
| 6582960ef3 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_l4_pr_watch_fix3: MCP pull_request.watch/unwatch for real: host-owned watcher, persisted watches, crash- |
| 658393165e | 2026-10-12 | DOCS | REJECT:docs-only | - | goat_11 | docs(devlog): roadmap for one GOAT environment per host (#1) |
| 65862d2d6d | 2026-11-07 | CODE | COVERED | utf8-bom-still-breaks-grep | goat_11 | fix(memory): imports work on Windows and explain what blocked them (#2619) |
| 65864e8f33 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_11 | goat2_credits_renningg: docs-only: forward attribution for GOAT 1 contributions carried into GOAT 2: CREDITS.m |
| 658d222c87 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_11 | chore(chase): record the coordinator's test-edit authorisation for lane N1 |
| 6595887d29 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2(browser,screen): unify local environmentId, auto-reveal agent tabs, and wire full browser ops |
| 659b87fef3 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_n5_1520_agent_cursor: N5 agent cursor: native macOS agent cursor overlay merged onto the W2 crates and N |
| 659f18283f | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(ssh): discard incomplete optional font uploads |
| 65a9a3dc77 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): record U37 review r1 btrfs deferral and final gate |
| 65ab19914b | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): record U47 lane |
| 65d390fc52 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat: suggest t3 doctor when the database has space to reclaim (#19437) |
| 65ff4a6ff1 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat(cua): hosts list their running apps with names and icons for people |
| 660d774d07 | 2026-12-05 | CODE | REJECT:test-only | - | goat_11 | goat2_win_forge_acp_tests: acp lib tests on Windows (test-only): agy.cmd where Windows needs a PATHEXT program |
| 66129c6fd5 | 2026-09-24 | CODE | REJECT:ui-only | - | goat_11 | feat(web): run shell commands from chat in the thread terminal (#13060) |
| 661ed4ba20 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_lifecycle2: R-L2 S4c: goat2-host service install/restart/uninstall enabled (systemd --user): loaded-job  |
| 662148dd29 | 2026-10-11 | CODE | REJECT:ui-only | - | goat_11 | fix(desktop): tooltips no longer open under the macOS traffic lights (#17726) |
| 6625909233 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_11 | chore(chase): squash U48 web conversation, accessibility and markdown (2/2) |
| 664bd5e524 | 2026-10-08 | CODE | REJECT:refactor | - | goat_11 | refactor(provider-acp): move the shared ACP adapter into its own package (#17354) |
| 666829c942 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_11 | perf(server): skip branch totals for light status subscribers |
| 6672a1d210 | 2026-06-22 | CODE | REJECT:no-windows-mechanism | - | goat_11 | Bump Clerk packages and refresh lockfile (#3511) |
| 6676f9c83b | 2026-08-11 | CODE | REJECT:ui-only | - | goat_11 | fix(mobile): stabilize thread composer and interactions (#5986) |
| 669445a770 | 2026-10-19 | CODE | REJECT:refactor | - | goat_11 | refactor(client): use Effect functions across web desktop and mobile (#21998) |
| 66e02bbe48 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(ssh): wait for a desktop update sharing the SSH home |
| 670a554a45 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_bot_runtime: P2-E slice 2b: frozen first-message brief for a new bot session (v1 channelBotSessionBrief: |
| 6713504444 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_search: search: newest first is deterministic when times tie (owner top priority; fixes the pen-linux fl |
| 67233bb05a | 2026-10-27 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): record the Cua Driver 0.38.0 cycle and goat.3 pin (#1840) |
| 672400a7da | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(provider-cursor): read Cursor account usage from api2 with team history (upstream 497aac20f7) |
| 672ca4d711 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): bundle css-tree's data so the packaged CLI starts (#3789) |
| 673c5e3b3c | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): new worktrees fetch their base branch's own remote (#21032) |
| 675869d2b0 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(usage): preserve saved totals after transcript cleanup (#12304) |
| 6768f3ec7a | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): a remote update points the service unit at the runtime it committed |
| 677d1527c3 | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat: agents can show HTML pages inline in threads (#15968) |
| 679ffd3388 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_11 | pen: mDNS runs only with the direct listener from startup on (slice 2b review r1) |
| 67a9b55dae | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2(web,mobile,pen): composer 60fps fix, appearance host sync, error boundary, remote decisions, pen bridge  |
| 67b0ed046c | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_11 | merge goat2_engine_acp full access: RuntimeMode::FullAccess runs each ACP agent's widest mode (Grok, fx, Antig |
| 67b74fcd40 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_mcp_coding: group MCP registry and enforce metadata contracts |
| 67b839723c | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): never offer the refused Antigravity 1.4.5 pin |
| 67bbaf052d | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_11 | records(next2-N9a): lane record, READY at bd106c6a52; card row; coordinator answers 11:35:21, 11:47:25 (A), 11 |
| 67bbb41416 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2(mobile): live Usage tab (Remaining, Tokens & cost) & Pen 2 session auth |
| 67ca528fea | 2026-04-01 | CODE | REJECT:no-windows-mechanism | - | goat_11 | [codex] migrate Effect.fn in apps/server/src/provider/Layers/ClaudeProvider.ts (#1634) |
| 67e1e3c3b5 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2(web): C5-47 per-thread computer-use approved apps & revoke UI |
| 67ef189d8b | 2026-08-10 | CODE | REJECT:ui-only | - | goat_11 | fix(mobile): detect PowerShell cmdlet errors in work log rows (#5726) |
| 67f9f5e5ac | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_engine_acp-agy-subagents: P2-B G25 2C: Antigravity native subagents carry childSessionId/model/durationM |
| 67ffda600f | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): record U56 diagnostics and markdown ports |
| 6801273f8a | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_hot_1c_forge: PART_HOT Wave 1c, forge moved into goat2-host-forge |
| 68061af042 | 2026-04-15 | CODE | REJECT:no-windows-mechanism | - | goat_11 | Improve markdown file link UX (#1956) |
| 6809624f87 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): record U31 r2 review fixes |
| 680d9688fd | 2026-12-05 | CODE | REJECT:refactor | - | goat_11 | Record independent release review and remove obsolete backlog reference |
| 682014fef5 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_win_store_identity: thread creation runs the volume + identity check before writing the log (final delta |
| 683aa87096 | 2026-09-13 | CODE | REJECT:release-ci | - | goat_11 | build(desktop): bundle the main process and stage only its native externals (#11410) |
| 6844d43ecd | 2026-12-05 | CODE | REJECT:release-ci | - | goat_11 | Require installed Windows app for desktop release verification |
| 6846cb8cc0 | 2026-10-20 | CODE | REJECT:ui-only | - | goat_11 | fix(desktop): stop window setup once the app starts quitting (#18380) |
| 6849d7a2dd | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): record U54 review round one fixes |
| 684d703b0a | 2026-08-15 | CODE | REJECT:repo-specific | - | goat_11 | fix(shared): degrade an unknown system time zone to UTC in usage windows (#6670) |
| 6887b3a5d6 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_11 | Track native pressure event coverage for adaptive sampling |
| 688c83424d | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_11 | records(next3-N10): N10 plan, ancestry check, decisions D1-D6 |
| 6891c77d3e | 2026-04-16 | CODE | REJECT:repo-specific | - | goat_11 | Build for Windows ARM (#2080) |
| 689a882045 | 2026-06-16 | CODE | REJECT:no-windows-mechanism | - | goat_11 | [codex] Add native mobile composer and markdown (#3101) |
| 689e60903b | 2026-10-24 | CODE | NEW | windows-temp-ignores-tmpdir #69 | coordinator | fix(server): thread temp dirs on Windows, and goat app keeps finding the desktop (#1319) |
| 68a41058fe | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_terminal_tuigrid: P3-T terminal UI hand-off opens at the drawer's measured grid (was v1's default 120x30 |
| 68a96dcf04 | 2026-12-05 | DUP | DUP | 299a2b9b03 | patch-id | t31 goat2_deflake_widget_coalescing@2c8a83add1e |
| 68b108f284 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_hot_w2_mem_a: PART_HOT Wave 2 W2-memA, memory glue (service, dream, mcp, commands, context, recall, link |
| 68b20335e0 | 2026-11-30 | DUP | DUP | 05257cd79d | patch-id | goat2_mcp_coding: cover handoff and decision registry contracts |
| 68c2277f50 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat(composer): fold large pastes into text attachments (#11442) |
| 68d778ba50 | 2026-02-07 | CODE | REJECT:no-windows-mechanism | - | goat_11 | ugh |
| 68dc16ebfb | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_11 | P0-01.8 memory withdrawal review R2: durable random revocation stamps (turn-off, per-thread ceiling) in <data_ |
| 68f4f0bc8f | 2026-11-16 | CODE | REJECT:refactor | - | goat_11 | refactor(web): move right panel availability copy and focusPreviewWebview out verbatim (room for upstream 7c76 |
| 68f9a7e099 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): N7 part 2 accepted; follow-ups N7bF3-P3-1 and P3-2, head 673fd197ad |
| 6910655fb7 | 2026-12-07 | CODE | COVERED | fsync-readonly-handle-eperm | goat_11 | fix(windows): phone store and UI receipts sync their folder on Unix only (WA-1) (#4163) |
| 6947f0d9d8 | 2026-10-13 | CODE | REJECT:ui-only | - | goat_11 | fix(web): keep clone folder names readable in the setup project picker (#12474) |
| 694d3ab842 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_11 | cxc/w10-acp-bounded-io-and-zip-symlink: Security Wave 10 L46: ACP bounded IO, stderr cap, ZIP symlink/path-tra |
| 6961ab9d37 | 2026-11-11 | CODE | REJECT:release-ci | - | goat_11 | ci: goat-test-relay runs on the hosted runner, which has Docker (#2890) |
| 69725d6016 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_p0_cua_privacy_s2b_desk: goat2_p0_cua_privacy_s2b@070cfd8a63d replayed onto goat2 (parent landed in trai |
| 697d71d57d | 2026-03-05 | DOCS | REJECT:docs-only | - | goat_11 | sync lock |
| 69822712dd | 2026-11-15 | CODE | REJECT:refactor | - | goat_11 | refactor(server): move the provider snapshot merge out of ProviderRegistry.ts |
| 699a22afb5 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_git_live_refresh: regenerate contracts-rs after origin/goat2 merge |
| 69a36b1e5e | 2026-11-22 | DUP | DUP | 0afb548ee2 | patch-id | fix(acp): agent terminals keep 1.25 MiB of output, not 16 MiB (#41243) |
| 69ab1c6bc0 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_11 | Add isolated per-thread screen cell child |
| 69b389f286 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): blank .gitignore lines no longer make checkpoints drop new files (#32374) |
| 69c7685a60 | 2026-11-30 | DUP | DUP | 5e3c55ee4d | patch-id | Implement conditional MCP workspace writes |
| 69ceea9dc6 | 2026-10-20 | CODE | REJECT:repo-specific | - | goat_11 | fix(server): T3 Connect links from the desktop app when the backend runs in WSL (#19271) |
| 69da821a82 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): reuse an unchanged local Codex's version check across restarts (#40176) |
| 69f10ad5b2 | 2026-11-21 | CODE | REJECT:release-ci | - | goat_11 | fix(goat-bot): authorize worker release and preserve legacy deliveries |
| 69f80df35a | 2026-11-15 | CODE | REJECT:refactor | - | goat_11 | test(server): move the workspace snapshot store test beside ProviderWorkspaceSnapshots.ts |
| 69fc08bad8 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat: agent screen cards show the app's icon and float the screen in a padded well (#2050) |
| 6a00bf0e33 | 2026-11-19 | CODE | REJECT:test-only | - | goat_11 | test(server): the hub discovery registry mock reports its registration applied |
| 6a10e97a97 | 2026-02-28 | CODE | REJECT:no-windows-mechanism | - | goat_11 | Align Claude permissions and provider-specific reasoning effort |
| 6a1c4da528 | 2026-06-03 | CODE | REJECT:release-ci | - | goat_11 | fix(release): use workspace electron-builder for desktop packaging (#2938) |
| 6a1c6d7812 | 2026-11-17 | CODE | REJECT:refactor | - | goat_11 | refactor(web): move the send's live attachment capabilities out of useComposerSend |
| 6a242d1bcb | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_11 | wip(server): start bounded Claude live forks |
| 6a326afb81 | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | goat_11 | perf(web): connections settings compile with the React Compiler (#20515) |
| 6a4548da31 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): subagent threads get short ids agents can quote back |
| 6a4b745eeb | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_fix_remote_subagent_inline_svg: TS-only: a thread on another machine shows its inline subagent rows with |
| 6a4d24db34 | 2026-10-24 | CODE | NEW | windows-excluded-tcp-port-ranges #73 | coordinator | fix(web): browser tests skip ports Windows reserves (#1191) |
| 6a690b1755 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_11 | records(10.028): K4 at-entry claims accepted; K10 ChatView.logic.ts range corrected |
| 6a7bc2d505 | 2026-11-18 | CODE | REJECT:test-only | - | goat_11 | test(server): include the quota window usage percentage |
| 6a81d7a17d | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(desktop): keep Finder drag compatible with the React Compiler |
| 6a8faf0739 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat(providers): opt in to MiniMax Code account quota (#3783) |
| 6a99eb3f08 | 2026-10-12 | CODE | REJECT:test-only | - | goat_11 | test(server): Claude sign-in message test passes on Windows hosts (#18183) |
| 6a9a14c598 | 2026-11-09 | DUP | DUP | 0d279444ff | patch-id | test(ssh): no deadline test can hang on a tick or a late sibling (#2774) |
| 6a9f588309 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_11 | perf(mobile): clean Android builds keep their Gradle and native caches (#20069) |
| 6aa83dbbe4 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): iOS device viewer no longer times out on a still simulator screen (#20999) |
| 6ab2f16809 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(connect): suggest a serve command that matches how you ran connect (#4897) |
| 6abdf37a50 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(shared): redeem reset credits through the hub when it holds the account (#10462) |
| 6adf5cb8c9 | 2026-10-19 | CODE | REJECT:test-only | - | goat_11 | test(server): provider registry spawn mocks run commands only when their effect runs (#590) |
| 6ae65e129c | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): a macOS setTypeOfService EINVAL no longer kills the backend (#20414) |
| 6ae91ad381 | 2026-11-15 | CODE | REJECT:refactor | - | goat_11 | test(server): move the paged scrollback test out of ProjectionStore.test.ts |
| 6b048d5598 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_11 | acc: add D32b Pi availability and Default-switched-to-Plan MCP code-cell/CUA checks |
| 6b0cf0a3cd | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(desktop): agent overlay border stays steady while following a window (#2213) |
| 6b0f89701d | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_11 | no-pre-exec FF 4/4: git clone goes on to later PATH entries when one cannot be run, as execvp does |
| 6b1ada5aa7 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat(pen): service streams tell a registered program which member is calling (#2995) |
| 6b1eb18037 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_search: search_threads bounds (lane C P2s 2-5, pool P3 4; slice 5a): query is MCP SearchQuery (trimmed 2 |
| 6b22699c1f | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(desktop): keep blank and chained sign-in popups working |
| 6b2bd9da5a | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_11 | Merge remote-tracking branch 'origin/goat2' into goat2_engine_acp-registry-fix2 |
| 6b3050ee74 | 2026-05-28 | CODE | REJECT:no-windows-mechanism | - | goat_11 | Migrate TypeScript checks to Effect TSGo (#2851) |
| 6b43524f0d | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(desktop): include Chrome app text in macOS SnapShots (#11325) |
| 6b450c75b5 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_11 | bye npm (#20148) |
| 6b4cd80b95 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_11 | Localize native desktop UI from the web catalog |
| 6b5bc216a3 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_11 | chore(chase): squash U52 Claude adapter and startup (3/3) |
| 6b5cf57f14 | 2026-11-30 | DOCS | REJECT:docs-only | - | goat_11 | PART3 P3-U: goat-cu pin -> release cua-driver-rs-v0.69.0-goat.1 (47b4f00f) |
| 6b64371a62 | 2026-11-23 | CODE | REJECT:repo-specific | - | goat_11 | fix(acp): terminal tool fallback works from Windows PowerShell (#39949) |
| 6b73b3defe | 2026-08-06 | CODE | REJECT:repo-specific | - | goat_11 | feat: paginate thread loading with user-anchored turn windows (#5493) |
| 6b7442b92a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_runtime_autoupdate_v2_pen: red-first tests: Pen-offline members are not tried over SSH; ssh reachability |
| 6b79064994 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_11 | chore: Rust workspace skeleton (crates/goat2-*) and Part 1 lane brief |
| 6b91826240 | 2026-11-16 | CODE | REJECT:refactor | - | goat_11 | refactor(relay): move linkedEnvironmentRecord into Api.testkit.ts |
| 6b9a5987f6 | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix: Claude Code skills discoverable for the composer $ picker (#4414) |
| 6b9c6283f6 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2(security): enforce single-call bot.write gate, extra-dispatch auth, CUA triple guard, and engine allowli |
| 6baf78ea0e | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_11 | records(K7): 01:20 rule 3 ruling quoted, no it.live in the title service test |
| 6bbaaf7515 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_11 | pen-lan-off 2b: switch live, Pen default off, Settings › Machines switch, Add a machine lease, code-join disco |
| 6bbb72c61d | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_11 | perf(web): Thinking shimmer steps instead of drawing every frame (#18191) |
| 6bc69b3e4b | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_11 | docs(providers): MiniMax Code setup on Windows and for global accounts (#3771) |
| 6bcd907499 | 2026-12-04 | CODE | REJECT:release-ci | - | goat_11 | goat2_ci_self_hosted: ci: Linux jobs of ci.yml (Rust gate stays hosted) and v1-packages run on the lidge-ci JI |
| 6bcd977c79 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2(web): Settings > Computer use helper status, onboarding & revoke UX |
| 6be4bffc8e | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(ssh): share one SSH master per host so a reconnect authenticates once (#406) |
| 6be6cc3fd2 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_11 | P0-01.8 review R1: memory off and ceiling changes are refused (nothing changed) when an admitted memory write  |
| 6be7c36801 | 2026-10-21 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): cycle 261021 card, baseline, MOC and fork delta |
| 6befe42eb0 | 2026-08-11 | CODE | COVERED | zip-entry-drive-letter-escapes | goat_11 | fix(shared): normalize a bare Windows drive root the same as C:\ / C:/ (#6189) |
| 6c0a7cf5cf | 2026-11-18 | CODE | REJECT:refactor | - | goat_11 | refactor(server): move pull request head identity out of GitManager.ts |
| 6c0e9dd672 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_computer_use_perms: P3-U: computer_use_permissions answered on macOS (C5-38 host side): reserved read, a |
| 6c123dbea9 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_11 | records(T1): #3682 round-2 review report (APPROVE WITH NITS, 73b414ed76) for T1 |
| 6c1e34b574 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2: address Opus 5.5 review findings F1/F2/F3/F6 (Swift escapeAvailable stopHint, per-PID overlay test log, |
| 6c29100d43 | 2026-12-01 | CODE | REJECT:refactor | - | goat_11 | goat2_worktree_cleanup_run: P5-W A2b: run_storage_cleanup + respond_worktree_cleanup_preview on the host: v1 r |
| 6c2a0ce3d5 | 2026-11-18 | CODE | REJECT:ui-only | - | goat_11 | fix(mobile): tall iOS code blocks with long lines show their code |
| 6c350489b1 | 2026-03-01 | CODE | REJECT:no-windows-mechanism | - | goat_11 | Add desktop auto-update flow and publish updater assets |
| 6c5bf19779 | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_11 | merge goat2_engine_acp registry host wiring: search_acp_registry / prepare_acp_registry_agent / accept_acp_reg |
| 6c606d0e58 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_coding_ui2_storage_worktrees: P5-U2 Settings > Storage worktree rules: v1 WorktreeRetentionRows + Retent |
| 6c662de0a6 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(memory): keep the memory store under budget and stop retrying a full store (#2612) |
| 6c6740e381 | 2026-06-12 | CODE | REJECT:no-windows-mechanism | - | goat_11 | Refine collaborative browser preview |
| 6c6b2e2107 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat(server): parse supported Codex memory profiles |
| 6c768c2cd2 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_11 | records(M3): rulings quoted; O2/O4 progress; rule 3 request R2 |
| 6c79039ce7 | 2026-05-06 | CODE | REJECT:release-ci | - | goat_11 | Cache desktop build assets in CI and release workflows (#2543) |
| 6c8169e130 | 2026-11-01 | CODE | REJECT:refactor | - | goat_11 | refactor(cua): require terminal state for replacement errors |
| 6c85f16cc2 | 2026-12-06 | CODE | REJECT:repo-specific | - | goat_11 | goat2_fleet_pressure_disk: fleet pressure, one squash for the stack on top of 6ddd159fdae: macOS and Windows n |
| 6c8a71fcf2 | 2026-12-03 | CODE | REJECT:release-ci | - | goat_11 | goat2_n4_1520_browser_helper: browser helper packaging and security hardening |
| 6c8fed35dd | 2026-10-02 | CODE | REJECT:repo-specific | - | goat_11 | fix(markdown): keep Windows paths intact in link and image destinations (#12615) |
| 6c993ea6f8 | 2026-12-06 | CODE | REJECT:repo-specific | - | goat_11 | goat2_win_cua_compile: goat2-host-cua compiles, lints and tests on native Windows |
| 6ca9da2092 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(ssh): order Include matches by UTF-8 bytes |
| 6cac51c112 | 2026-11-30 | DUP | DUP | 19d7226699 | patch-id | goat2_mcp_coding: bring upstream html.render and bot notes entries under the registry contracts |
| 6cafc5f93b | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_11 | docs(contracts): document project search length boundaries |
| 6cd0deadd1 | 2026-11-29 | DOCS | REJECT:docs-only | - | goat_11 | docs(parity): settled rows and questions point to the owner decisions; no machine-local export path (final che |
| 6cdf1fe5f1 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_11 | records(K10): import lines under the 01:20:03 rule |
| 6ce5f3145e | 2026-11-14 | CODE | NEW | wsl-inherits-windows-working-directory #71 | coordinator | fix(desktop): start WSL backends in Linux home (#35719) |
| 6ce6f678b5 | 2026-06-04 | CODE | REJECT:repo-specific | - | goat_11 | [codex] Avoid shell for Windows environment probe (#2951) |
| 6cf0526425 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): detect fork PRs for branches without upstreams (#13894) |
| 6cf0c6ea55 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat: display native app and browser icons in work logs (#9093) |
| 6d08771c44 | 2026-10-14 | DOCS | REJECT:docs-only | - | goat_11 | docs(memory): rewrite the WP5 provider import plan against WP2-WP4 and dev |
| 6d0d5f7f74 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | goat_11 | chore(chase): squash U55 environment themes, theme CSS and published backgrounds |
| 6d15c5bbc3 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): preserve usage cache outside walked roots (#8540) |
| 6d206f8931 | 2026-10-13 | CODE | REJECT:ui-only | - | goat_11 | feat(mobile): ship the mobile app as GOAT and upload it to TestFlight |
| 6d28d05a2d | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat(preview): agents read and drive web pages in GOAT's built-in browser (#1907) |
| 6d36a2b3e0 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat(server): add desktop observation evidence, sheet parent follow, and named actions (#2170) |
| 6d40f0b698 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(cua): require initialize success before reporting drivers ready (#1809) |
| 6d566b494b | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(chase): U45 review follow-ups for worktree removal and fetch URL reads |
| 6d59041b82 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_11 | bot watchdog: settle each run by its own child.reported line; catch-up judges every unreported run of a gap |
| 6d750f0a13 | 2026-12-01 | CODE | REJECT:ui-only | - | goat_11 | goat2_neon_w7_unified_compact_composer: feat(web): unify compact 1-line auto-growing composer across Threads a |
| 6d75b92d1d | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_11 | Merge remote-tracking branch 'origin/goat2' into goat2_engine_acp-registry-auth |
| 6d7652a3e5 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat(server): add transactional memory service operations |
| 6d7eb1f980 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_11 | Reject mixed browser targets and verify surface evidence |
| 6d7fe2eeb7 | 2026-05-02 | CODE | REJECT:no-windows-mechanism | - | goat_11 | Introduce pluggable VCS driver foundation (#2435) |
| 6d9b21c5d0 | 2026-04-01 | CODE | REJECT:no-windows-mechanism | - | goat_11 | [codex] migrate Effect.fn in apps/server/src/provider/Layers/CodexProvider.ts (#1635) |
| 6d9f6bfe94 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): update U56 progress |
| 6dbdb1fd6a | 2026-12-05 | CODE | REJECT:test-only | - | goat_11 | goat2_win_identity_tests: host-core identity tests compile on Windows (fake Pen UnixListener tests gated to un |
| 6dbf6939ba | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): record upstream lane U28 |
| 6dc3a9eaca | 2026-11-21 | DUP | DUP | 40ea194d62 | patch-id | fix(server): skills from Claude --plugin-dir launch args show in the composer (#39896) |
| 6dc6cc39af | 2026-11-03 | DOCS | REJECT:docs-only | - | goat_11 | wip: handoff fix/remote-compatible-runtime-not-blocked from jun's MacBook Pro (uncommitted work + plan docs; d |
| 6dda410d77 | 2026-11-10 | CODE | REJECT:repo-specific | - | goat_11 | perf(ssh): a Windows launch's readiness wait records the first pairing's live and compat facts (#2795) |
| 6ddd159fda | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_11 | goat2_fleet_pressure_linux_events: fleet pressure sampling + Linux events in one squash (linux_events 95eadff9 |
| 6de4a6e512 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_11 | goat2_fleet_health_doc: lane doc: #3584 is a transient two-cause failure (Pen 4401 is ambiguous) |
| 6df50a6d0f | 2026-11-29 | CODE | REF | tcp-tcb-survives-listener #76 | coordinator | fix(lifecycle): review r1 findings; goat2-host service install/status/uninstall/restart and serve --wait |
| 6e1bf41a4a | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_11 | fix(server): resolve git common dirs through symlinked subdirectories (#18152) |
| 6e1d5ccdf0 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): record U33 real Pi session findings |
| 6e20cce223 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): next2 plan: coordinator answer of 09:00 UTC (lidge read-only thread, N4 rule 3) |
| 6e23ad6791 | 2026-10-25 | CODE | REJECT:ui-only | - | goat_11 | fix(cua): reserve window input across threads before dispatch (#1462) |
| 6e2f5d0864 | 2026-11-07 | DOCS | REJECT:docs-only | - | goat_11 | docs(chase): classify t3code main through 83a3674ffd |
| 6e39a051a6 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_11 | feat(desktop): guide macOS grants to the computer use helper with a drag panel (#1276) |
| 6e3aa96ec0 | 2026-11-30 | CODE | REJECT:release-ci | - | goat_11 | goat2_mesh: R-D goat2-mesh slice 1: new crate goat2-mesh with the Pen 2 node locator (release/Dev folders, rel |
| 6e45544850 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(server): stop caching failed or signed-out Claude usage probes (#15836) |
| 6e5e986f15 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat: badge background thread notifications on desktop and web (#11569) |
| 6e6fcb2ad1 | 2026-11-17 | CODE | COVERED | path-case-sensitive-map | goat_12 | fix(server): Storage Cleanup compares worktree roots by real path, so 8.3 names cannot move them (#3672) |
| 6e7fd90698 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_thread_actions_menu: P5-T sidebar thread menu: v1 buildThreadActionMenuItems (lifted verbatim) over the  |
| 6e8ddb9652 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_browser_observe_passed: P3-B automation port observe()/logs() contract and per-thread redaction delivery |
| 6e9987cf17 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | goat_12 | Refresh app icons across release variants (#4080) |
| 6ead1f59dd | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(host): v1 bounds on terminal frames (P3-C review follow-ups) |
| 6eaf9d5d33 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_12 | terminal: a person's close removes the terminal's record and history (S13 follow-up 1) |
| 6eba0cdb08 | 2026-11-19 | CODE | REJECT:refactor | - | goat_12 | refactor(device): isolate native adb discovery |
| 6ec0e6add6 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_12 | Add bundled speech model catalog |
| 6ec97b5af1 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_12 | docs(chase): update U46 progress and rulings |
| 6ed20dffd0 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(desktop): skip driver-tagged pointer events and refuse protected Windows surfaces (#1748) |
| 6ee76ddf48 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(web): preserve copied literal markdown |
| 6eff625182 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(web): thread sidebar width from v1 (threadSidebarWidth.ts lifted unchanged): 256px by default, never narr |
| 6f0128017f | 2026-12-05 | CODE | REJECT:test-only | - | goat_12 | goat2_win_forge_fetch: red test: a PR checkout worktree keeps its scratch folder under the host home (HOME, el |
| 6f0a6ce5a5 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_mesh: R-D goat2-mesh slice 6: dial gate and retry delay ported from v1 client-runtime establishmentGate. |
| 6f1144c13d | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(desktop): keep the embedded computer use helper signed as built, and let unsigned builds carry it (#1343) |
| 6f28112829 | 2026-12-05 | CODE | COVERED | canonicalize-verbatim-path | goat_12 | goat2_win_codex_npm R2: the npm shim's native codex.exe must stay inside the final path of the npm folder (nod |
| 6f2949876e | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(ssh): a Windows spawn whose cmd.exe ended unbound is reported as not confirmed stopped |
| 6f2efa620b | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2: land worktree cleanup (squash of goat2_worktree_cleanup2 @ e150533a9f0) |
| 6f3701e100 | 2026-11-03 | CODE | REJECT:refactor | - | goat_12 | refactor(server): emitters are created inside error guards, enforced by lint (#2439) |
| 6f6e72a9ca | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_12 | cxc/w10-engine-helper-opencode-policy-and-shutdown: Reliability Wave 10 P1-7/P1-8/P1-9/P2-8 (engine-helper Fas |
| 6f78f687d3 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(usage): a Claude hub account with an unmeasured window keeps its other limits (#31748) |
| 6f85a9c1f5 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_12 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat2/goat-ba3aec9f-d44668f040bdfa23 (branc |
| 6f872e6b2d | 2026-11-17 | CODE | COVERED | path-case-sensitive-map | coordinator | fix(desktop): the packaged server self-check accepts a Windows short temp path (#3668) |
| 6f8b234cd0 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2: record screen call receipts for timeline |
| 6f8ca4c08f | 2026-11-29 | CODE | COVERED | fsync-readonly-handle-eperm | goat_12 | goat2_host_settings: host settings: <dataDir>/settings.json (HostSettingsFile v1; a file that is not a readabl |
| 6f9cea00ae | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | goat_12 | chore(refs): sync Effect and Alchemy references to 4.0.1 and beta.80 (#16170) |
| 6f9fe5b2b5 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_12 | goat2_win_store_write_gate: record Windows proof and CI probe run 47489578721 |
| 6fb4d8542b | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_12 | docs(chase): lane N7 part 2 (L13 4aab23cd72, 18866e52e4, 591188471a) READY at 4b455545a0 |
| 6fbc0b42f0 | 2026-11-11 | CODE | REJECT:release-ci | - | goat_12 | Deploy apps/marketing from 0bb5aa9e64976f16ee7b88130f8323477023eb0b |
| 6fbe79b424 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_git_sync item 2: Git Pull (--ff-only) up to the W2 boundary, behind a host capability |
| 6fc632f9a1 | 2026-02-12 | CODE | REJECT:no-windows-mechanism | - | goat_12 | Harden git and terminal flows and surface open PR status |
| 6fd68f5c3e | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(source-control): support Forgejo and Gitea with fj and tea (#11436) |
| 6ffeda5998 | 2026-12-05 | DUP | DUP | 08c08dddea | patch-id | goat2_win_service_tests: goat2_win_service_tests: test-only Windows fixes in goat2-host-service (absolute fixt |
| 700c201a4b | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix: Nightly threads run the Nightly goat CLI, and tests ignore ambient GOAT_* variables (#1099) |
| 7016bb2e65 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(acp-registry): reinstall the current version when a cached build was removed upstream (#40261) |
| 70231cb9bd | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(memory-v2): implement Lane M3 extraction, Home-leader dreaming, Bekko model manager, FS watcher & host co |
| 7055191b69 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(server): include symlinks in workspace search |
| 70582117c2 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_12 | chore(chase): record lane N16 (source control and git test speed) ready at 8f7ba4655f |
| 7070c6cacb | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_coding_ui_project_scripts: P5-U project scripts editing: the new-thread and started-thread scripts contr |
| 708b8df760 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(desktop): shell supervises goat2-host; GOAT 2 (Dev) build script |
| 708bd70d7c | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_12 | Provider skills: review r1 fixes (Claude rows list own skills first, /goal stays one block, bounded native dis |
| 7090ca2d95 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_cua_glibc228_repin: DO NOT LAND - placeholder repin to cua-driver-rs-v0.73.1-goat.3 (TODO-AFTER-RELEASE) |
| 709147c3bf | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(contracts): RequestSecretInput length bounds count characters as the schema does, so every schema-valid in |
| 7092daac23 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_12 | S4-Browser: host live-view browser takeover, input & remote relay |
| 709cd02cf4 | 2026-02-25 | DOCS | REJECT:docs-only | - | goat_12 | rm stale |
| 70a35bb3ed | 2026-11-29 | DUP | DUP | 4567f3c106 | patch-id | fix(web): P3-T terminal tab close closes its host terminals; tabs drop unlisted terminals |
| 70a9a043ee | 2026-02-09 | CODE | REJECT:no-windows-mechanism | - | goat_12 | oxc stack (#1) |
| 70ca859fdd | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_12 | perf(server): desktop input started together reaches the driver as one run_steps (#2110) |
| 70d5e7f3c4 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(mcp): agents check on child threads without reading their timelines (#2022) |
| 70e21ef4f1 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_12 | records(K7): III and IV quoted, tmp-guard run on the pushed head |
| 70fa9a9738 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(provider): leave MacPorts-owned agent updates to MacPorts (#25208) |
| 710ea16a18 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_12 | records(N14): fix-round review of 7e4fa90446 (BLOCK) for N14 |
| 710fd0eeb3 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(desktop): add favicons to the Browser panel (#5644) |
| 711f14333f | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2(web): Part 4 Fleet/Machines UX, wide-screen responsive layout, Source Control & Channels settings, and a |
| 7152965d7f | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(web): sidebar top review on 5b9fa6e — projects decode one by one (a project v1 cannot read is skipped and  |
| 715d467ad0 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(usage): keep redeemable credits with their source |
| 71628fe591 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(web): Fleet machines glow and burn with their load (#484) |
| 716357cbba | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(provider-antigravity): support subscription quota and usage limits (#17530) |
| 71679a82c9 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(evals): replay GOAT tool-use mistakes (chase 261028 B19) (#1961) |
| 716ae73c40 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_12 | [codex] Structure relay publish signature errors (#3335) |
| 716f27dac9 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(mcp): reach threads on SSH hosts from the thread tools |
| 7180351236 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_parity_rg1b2: R-G G1b: start cost through the real goat2-pen node and R-A's relaytest fleet (sid/kind ev |
| 718ea64db8 | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(media): make Files and chat media reliable, especially over SSH (#317) |
| 71964e670f | 2026-10-06 | CODE | REJECT:no-windows-mechanism | - | goat_12 | perf(shared): scan PATH once per command before spawning, not on every spawn (#12600) |
| 719704d217 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_12 | runtime updates: OpenCodex updates gated on its own install-local plan (no update in flight, canApply) and bou |
| 719a76ca1d | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(web): choose queue or steer for follow-up messages (#11964) |
| 71a183fcf4 | 2026-12-04 | DUP | DUP | 0d623589fd | patch-id | goat2_hot_w2_ports: PART_HOT Wave 2 W2-ports part 2, WsHost/McpHost and the WsHost-naming helpers into goat2-h |
| 71afe0f935 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(server): Claude Plan mode runs goat_background_wait without asking (upstream b9381c257d) |
| 71c4c30e52 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(server): settle Git refresh waiters when the worker exits |
| 71dbaf1f94 | 2026-10-03 | CODE | REJECT:no-windows-mechanism | - | goat_12 | perf(usage): cut warm usage scans from seconds to milliseconds on large histories (#15149) |
| 71e108a7d4 | 2026-11-25 | CODE | REJECT:release-ci | - | goat_12 | Deploy apps/marketing from 1f8b22f5b578e56ed2078592404bdd45dab78093 |
| 71f086e1ed | 2026-11-17 | CODE | REJECT:refactor | - | goat_12 | refactor(server): move the thread title effect builder out of Orchestrator.ts |
| 71f0a1750d | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(screen): app notes in screen cells name screen calls, not hidden driver tools (#2353) |
| 7202ba6660 | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(web): open right panel tab menu with Mod+T (#15686) |
| 72053ea6a7 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_12 | docs(chase): next2 plan: coordinator answer of 08:55 UTC on S4's goat#3522 questions |
| 7209d82a0a | 2026-10-19 | DOCS | REJECT:docs-only | - | goat_12 | docs: give GOAT its own README (#443) |
| 720c475ffe | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_gate_flakes: gate flakes: provider.set_default no longer loses its own refresh to the re-enable's backgr |
| 722256419e | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_12 | perf(screen): faster desktop input with per-call timing, tab hover, waits and double click, and discover shows |
| 72447f23d9 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(grok): offer one-click updates through `grok update` (#13523) |
| 7253a433ee | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(desktop,server): the computer use helper reports its readiness to the server (#1306) |
| 727ac344af | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_12 | docs(chase): record U58 review fixes |
| 727f898ed3 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_12 | docs(chase): next3 K7 rows 1-2 log, IV(iii) quoted, row 2 mirrored testkit hunks |
| 7282fd1d0b | 2026-10-19 | DOCS | REJECT:docs-only | - | goat_12 | docs(ssh): record round 4 reconnect measurements and what remains (#429) |
| 72a7cc15ea | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_win_store_write_gate: step 2 lane doc (per-path gate, test, red/green table; cc-12 rebase note); clippy  |
| 72b960fa39 | 2026-07-29 | CODE | REJECT:no-windows-mechanism | - | goat_12 | build(desktop): reduce installed app size by ~300MB (#4824) |
| 72c1225b5e | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_desktop_keepawake: G6 S5a keep-awake: goat2-host keep_awake.rs port of v1 apps/server/src/background/Kee |
| 72cb638a8a | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(web): show Tux icon for WSL environments (#8511) |
| 72d03cd886 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(lifecycle): Restart GOAT Host replaces an attached host only when proven ours and idle (R-L slice 1b) |
| 72d0cac1c6 | 2026-12-06 | MERGE | REJECT:refactor | - | goat_12 | desk merge: origin/goat2 1c12b0ca956 into goat2_cua_zero_fallback_provision@1fcededf9d7 (helper.rs: the branch |
| 72f5b274b2 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(web): side chats as Side 1, Side 2 tabs of the right panel (P3-T, PRD part3/side-chat.md) |
| 72f7ebf395 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(test): put the macOS test temp sandbox under /tmp so Unix sockets fit |
| 730944c1d4 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_terminal_env: P3-T D1 terminal environment: drawer terminals and project script runs get v1's GOAT_PROJE |
| 7310c643f6 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_settings_fleet_scope_mcp: host/contracts/mcp: machine-scoped remote settings & providers transport (S1:  |
| 731a30d860 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_12 | cxc/speech-ws-and-live-control-hygiene: Security/Hygiene Wave 6 P1-2/P2-1/P2-2: bounded /ws/speech concurrency |
| 731c954d97 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_12 | Fix automatic update settings registry count |
| 7322fbd280 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_12 | docs(chase): record U46 session home ruling |
| 73326692ed | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(web): G6 review P2s on 66e9ff3 — the inbox count stays per request while threads load (an unloaded waiting |
| 73467df4f6 | 2026-11-17 | CODE | REJECT:refactor | - | goat_12 | refactor(web): move the publish repository dialog out of GitActionsControl.tsx |
| 734ab399eb | 2026-02-25 | CODE | REJECT:no-windows-mechanism | - | goat_12 | keybindings |
| 7352f02238 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2(host,engine-helper,web): address R1 review findings for Slack boot/recovery, ambiguous send, in-thread r |
| 7354ef88d6 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(schedule): choose which completed runs notify you (#1785) |
| 7355fe5649 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(server): text generation falls back only to a provider that can run, and Settings names the same one |
| 736342008b | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_composer_status_banners: web: composer status banners lifted from GOAT 1 (tasks badge/drawer, background |
| 73661cb4b6 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_12 | records(next2-N14, 10.027): N14 lane done; #3699 merged |
| 7372184d06 | 2026-04-09 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix: map runtime modes to correct permission levels (#1587) |
| 7376536b23 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(devcontainer): make repository setup work (#7875) |
| 738c6fa5d2 | 2026-12-05 | CODE | NEW | powershell-nullstring-file-replace #70 | coordinator | goat2_win_installer_shim: Windows installer upgrade: File.Replace backup arg [NullString]::Value (PS 5.1 turne |
| 73a7735dd4 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_12 | forge: re-run failed checks from the PR panel (GitHub) |
| 73ab8995ba | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(host): dynamic run admission from host pressure (owner decision 2026-11-29, PRD decisions.md): no fixed r |
| 73aea59a9d | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_12 | cua(desktop,host-screen): harden TabLife destroy teardown, openAgentTab commit wait, 4-tuple browser target cl |
| 73b206f4bf | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(web): show each worktree setup step and let users cancel it (#11372) |
| 73c1c1b70d | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_df3: preserve refusal and restore behavior |
| 73d0cd3bfc | 2026-11-29 | DUP | DUP | 4b7b756fc1 | patch-id | P3-T follow-up: one overflow notice per core stall |
| 73d70a444b | 2026-10-16 | CODE | REJECT:refactor | - | goat_12 | refactor(server): route git config through one env helper and end option parsing before names (#20440) |
| 73de29628d | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | M-B S3b+S4a: v1 subscribeThread/getThreadProjection over subscribe_thread (cursorless replay, snapshot at caug |
| 73e7d5a4eb | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_12 | docs(chase): record U14 port and verification |
| 73e87f683a | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(desktop): setup prompts name a t3 that runs on desktop installs (#16676) |
| 73ee2a8b60 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(scripts): Linux computer use smoke runs again, proves the agent cursor stays out of captures, and runs in  |
| 73f1bd1f55 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_12 | perf(web): split renderer entry bundle, lazy-load Shiki/routes, and add webview LRU pool |
| 73f4429a22 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(acp-registry): detect droid, glm, and vibe flavors for local commands (#39618) |
| 73f54bd7c4 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(cua): close terra R1 P1s (fail-closed visibility, positive shutdown proof/fence, suppress on capture error |
| 73fcec4842 | 2026-11-17 | CODE | REJECT:refactor | - | goat_12 | refactor(web): move deriveTerminalAssistantMessageIds out of MessagesTimeline.logic, verbatim |
| 7405f52808 | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix: bring over upstream telemetry hardening (#3919) |
| 74072eae78 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2: land Bridge #1 Pen 2 machines (squash of goat2_neon_pen2_machines @ 1f86674e43a) |
| 740a183e3c | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_12 | wip(ssh): Git Bash fixtures answer the native app lookup; probe without identity flatMap |
| 740ccb4bfb | 2026-11-19 | CODE | REJECT:test-only | - | goat_12 | test(azure-devops): move batch blob cases into their own suite |
| 7425a3c4b3 | 2026-03-03 | CODE | REJECT:no-windows-mechanism | - | goat_12 | Support provider custom models and fix runtime event mapping |
| 7436e7e2a2 | 2026-12-06 | DUP | DUP | 0844ac9e26 | patch-id | cxc/terminal-search-hostlog-hygiene: Security/Hygiene Wave 7 P1-5/P1-6/P2-1: bounded UTF-8/token search querie |
| 743a047d1b | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2(web,mobile,desktop): Wave C-4 streaming O(1) store perf, Korean i18n parity & ASAR packaging hygiene |
| 744bd3c00c | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_hot_1a_speech: PART_HOT Wave 1a, speech moved into goat2-host-speech |
| 744e015750 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_agents_view: P3-A follow-ups: reopened Codex native subagents shown running, agent detail full task + so |
| 7476236e53 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(ssh): verify a new remote runtime before switching to it |
| 7479625686 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | goat_12 | chore(relay): deploy with the Alchemy CLI and publish client config through an Action (#12401) |
| 74c1c3e519 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(client-runtime): Linux computer use setup steps from helper readiness (#1269) |
| 74cde7fd0e | 2026-11-29 | DUP | DUP | 099ab452c9 | patch-id | goat2_mcp_coding: add signed operation handles |
| 74d9441a2c | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_12 | docs(chase): N2 lane record and card row (Effect admission and SQLite) |
| 74dcabf9c9 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(shared): pin managed cloudflared to 2026.10.4 (chase 261028 B04) (#1880) |
| 74dcdcb146 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_12 | docs(chase): N7 part 2 fix round: review BLOCK rulings verbatim, P1 and P3-3 commits, client audit |
| 74dd6dc793 | 2026-11-28 | DOCS | REJECT:docs-only | - | goat_12 | docs(PAPER): platform boards (collapsed, macOS, Windows, Linux, iOS, Android) share one content layer |
| 74fa48f0fc | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2: wire cursor producers, webview Cmd+F find, preview/CUA polish, and Bot Home + ModelChip UX |
| 74fd9d15f5 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_12 | t31 goat2_win_code_mode_probe@19fdc656003 (desk resolved: Cargo.toml ) |
| 7514fe58d1 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_12 | chore(computer-use): pin Cua Driver 0.69.0-goat.1 (#4033) |
| 752798cf23 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(cua): desktop diffs stop claiming a full read's numbers after rows move (#2280) |
| 75365e253b | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_12 | docs(fleet): host drain names local-only goal workers as what blocks moving them (#1461) |
| 753cb3212f | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(server): proxied usage limits take their reset time from the CLIProxyAPI hub (a09e54a363) |
| 754cded24a | 2026-03-23 | CODE | REJECT:no-windows-mechanism | - | goat_12 | Load PTY adapter at runtime (#1311) |
| 757f01fe56 | 2026-11-17 | CODE | REJECT:release-ci | - | goat_12 | Revert "ci(probe): branch-only netns-probe lane for goat#3646, not for merge" |
| 7581d1c76d | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_12 | chore(chase): record N11b swallowing follow-up 24e0d39ad7 and the coordinator ruling |
| 75916732af | 2026-12-03 | CODE | COVERED | env-path-vs-PATH-casing | goat_12 | Honor Windows launch environment key casing |
| 75937b84c5 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(memory): derive sandbox compatibility from the migration registry |
| 759db2fdd6 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_mobile_media_remount_r2: mobile: Pen asset media through local cache across remounts (no http://pen.inva |
| 75a0ee15fd | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix: GOAT stops pointing users at t3.codes (#1763) |
| 75aaee31ee | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_12 | forge: keep the gh discovery tests off a real gh on Linux (#4168) |
| 75af9a1a4a | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(server): respect the default Windows file manager |
| 75d0d4d61c | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(cua): wire evidence pipeline, observe depth/multiline, strict guards, app_scope leases, and privacy-safe  |
| 75dfedc1bf | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(release): unblock nightly desktop payload checks (private URL, Electron runtime) (#357) |
| 75e68cdef3 | 2026-11-13 | CODE | REJECT:test-only | - | goat_12 | test(pen): probe Windows share-mode reads and the open-session summary (diagnostic, not for merge) |
| 75fb6af408 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_12 | records(P1): K11 81e9368c4a verdict withdrawn (goat#3693); coordinator ruling quoted in the mobile results |
| 7611cff5ec | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_df3: bind workspace writes to thread workspace |
| 7622c5d6fa | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_12 | chore(chase): record lane N16 merged into chase/t3-261114-next at ffeb104573, follow-up ready at db2b1a4803, f |
| 762813c171 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(providers): respect mise ownership in native install locations (#19157) |
| 762fe0f648 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_12 | perf(server): sending to a thread with thousands of finished subagents skips their nodes and provider threads  |
| 763b470a4f | 2026-10-14 | DOCS | REJECT:docs-only | - | goat_12 | docs(memory): plan cross-device, cross-provider memory |
| 764abb7a3d | 2026-10-14 | DOCS | REJECT:docs-only | - | goat_12 | docs(memory): fold WP4 reflection r1 and audit r1 into the MCP and injection plan |
| 765f4cd00b | 2026-02-13 | CODE | REJECT:no-windows-mechanism | - | goat_12 | Add terminal word and line navigation arrow shortcuts |
| 76938ad78d | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_perf_mobile_fleet: PERF fleet slice 3: Home list derived per changed row, one navigation notification pe |
| 76ada98318 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_w2_physical_ios_bridge: host-device: physical iPhone/iPad (iOS 27+) CoreDevice host bridge, isolated in  |
| 76adb119ae | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(cursor): agent shell commands stream their output while they run (upstream 4e0b52806b) |
| 76b8c79105 | 2026-11-14 | CODE | REJECT:test-only | - | goat_12 | test(provider): split Claude grant coverage |
| 76c278df47 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(server): Windows .cmd launchers work as the Antigravity binary path (#24683) |
| 76c9be738c | 2026-11-13 | CODE | REJECT:test-only | - | goat_12 | test(pen): after a missed AF_UNIX close, probe whether a fresh read sees it (diagnostic, not for merge) |
| 76cb251da1 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(providers): fall back to windows-x86_64 ACP binaries on Windows on ARM (#18521) |
| 76d07611e8 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(fleet): hosts say what is wrong and offer the fix: stalls, storage, stray servers (#714) |
| 76d3c96fd5 | 2026-10-06 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(desktop): retry transient bearer bootstrap and degrade on session fetch failure (#12919) |
| 76d6117d85 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_12 | docs(chase): lane N7 record (6 rows, head 6162bd8be3) and its card row |
| 76d731da6a | 2026-11-19 | CODE | REJECT:refactor | - | goat_12 | refactor(server): move ACP adapter host fixtures and focused cases |
| 76f2649868 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_parity: goat2_parity: mesh-30 phase 2 slice A1 (PRD perf.md #14): 30 fake remote machines (remotes.rs),  |
| 76f448422c | 2026-11-15 | CODE | REJECT:test-only | - | goat_12 | test(server): move the Antigravity driver test harness into a testkit |
| 76ff0eb2a1 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(server): recover after Claude capability probe failures (#21042) |
| 770afc24a0 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_engine_sdk-output-head: engine-helper fix forward (lane E store rule): a dynamic tool output keeps its S |
| 77133598fe | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_update_release_source: goat2 update: release key defaults to release-public-key.pem beside the canonical |
| 771fd93fc5 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(server): changed files keep their real paths for renames and non-ASCII names (#20175) |
| 7725cbb306 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_12 | records(N14): coordinator 18:46:11 quoted; N14F-P3-2 carried; known limits |
| 7726a59afb | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_desktop_basics: G6 S2 tray: v1 tray port (Needs you N -> inbox, recent threads + More, Open, New Thread, |
| 7734c6d71b | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(devices): target concurrent agent sessions across hosts (#10855) |
| 775019821d | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_12 | chore(rename): GOAT sample repos in tests; drop upstream contribution triage (#1784) |
| 7754c9b22f | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_12 | test: cover localized updater diagnostics |
| 775b1b362b | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(usage): refetch cached rates early for a model they do not list |
| 77716b4ccb | 2026-03-19 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat: add Claude Code adapter (#179) |
| 777dc5bb8e | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2_deskA_t31a_mcp_tier1_safe: goat2_mcp_tier1_safe: Part 13 Tier 1: orchestration instructions -40.6% (bot  |
| 7785d9e70f | 2026-11-13 | CODE | NEW | windows-af-unix-missed-close #73 | coordinator | fix(pen): pen service register stops waiting for the node 30 s after stdin ends (#3137) |
| 779f653042 | 2026-11-16 | MERGE | REJECT:refactor | - | goat_12 | Merge origin/chase/t3-261114-all at ec6e96aa34 (L06, dev 8b1a00bbb6) into chase/t3-261114-adapters-retry |
| 77a91d365e | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_12 | docs(chase): record U32 ACP catch-up and verification |
| 77c51c74db | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_12 | records(next3-K1): 072254ddd3 terms applied; quote 22:16:44 |
| 77c9d1eb5b | 2026-08-22 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix: render workspace images in chat markdown (#6433) |
| 77dec68901 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(desktop,web): GOAT 2 CUA helper compatibility and web i18n catalog test parser (#4038) |
| 77f0c504bd | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(web): copy file paths reliably across file surfaces |
| 78008cd6aa | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | goat2: land P5-W A4 workspace restore (squash of goat2_neon_p5w_a4_restore @ 101e74a4998) |
| 780468c0eb | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(orchestration): import threadHasUnfinishedWork where Orchestrator.ts still uses it |
| 7804fb41cc | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(screen): app read receipts say when a read was incomplete, degraded, filtered or lost its image (#2366) |
| 78052dca06 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_12 | wip(ssh): byte-framed HTTP, required Windows identity, stopped app state, no unverified identity fallback |
| 780608fa0c | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_12 | feat(memory): implement Memory v2 3-tab Settings UI (web + mobile parity) |
| 780b62dd26 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_12 | fix(usage): deduplicate native subscription accounts (#10700) |
| 78127b202b | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_12 | docs(chase): S4 record carries the second READY acknowledgement |
| 7816410784 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2(host): gateway SQLite store resolves its parent directory before SQLITE_OPEN_NOFOLLOW (macOS /var -> /pr |
| 7819851223 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(device): explain SSH connection failures safely |
| 781f41ef1f | 2026-09-04 | CODE | NEW | node-windows-no-nofollow-flag #69 | coordinator | fix(server): refuse symlinked theme files on Windows too (#9580) |
| 782988f9c2 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): record U77 lane |
| 782c2a57da | 2026-12-01 | CODE | REJECT:product-feature | - | goat_13 | goat2(cua,desktop,web): complete computer use cursor, safety, helper, and dock UI |
| 78365ad858 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2(host,contracts): add IdP/payment blocklist, passkeys backend, and share/webhooks gateway |
| 783920f0bf | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2: land S12 Forge UI (squash of goat2_neon_s12_forge_ui @ a39138a114d) |
| 7848ab2260 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): workspace saves replace files atomically inside their real root |
| 78552a8c61 | 2026-10-06 | CODE | REJECT:no-windows-mechanism | - | goat_13 | chore(deps): upgrade @effect/tsgo to 0.46.1 (#16360) |
| 78557db4a8 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_13 | chore(chase): next2 CF1 record answers which review-screen actions keep the card reachable |
| 78599831b4 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2(slack): Part 8 Slack integration (contracts, openraft lease host core, Socket Mode sidecar, settings UI) |
| 786025864e | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | Deploy apps/marketing from e8d97cb2946ced4e163daa9b97d54835be943699 |
| 786ca9db7d | 2026-12-03 | DUP | DUP | 17f884e11c | patch-id | WIP: preserve Claude skill dispatch audit repairs |
| 7875a97250 | 2026-10-24 | CODE | REJECT:product-feature | - | goat_13 | feat(contracts): computer use readiness steps and reply-frame screenshots (#1226) |
| 7880fa60c9 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): preview pages loaded through a service worker identify as Chrome, not HeadlessChrome (#38445) |
| 7888915cde | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(mobile): the Fleet tab draws the Fleet graph, sized for a phone (#2273) |
| 7889538e3a | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_cua_driver_pin_0_73_1_goat_2: computer use: pin cua-driver-rs 0.73.1-goat.1 -> 0.73.1-goat.2 (live relea |
| 78929fd284 | 2026-11-18 | CODE | REJECT:refactor | - | goat_13 | refactor(server): move listAuthoredPaths out of GitVcsDriver.ts |
| 7895912ea9 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_mcp_reply_delivery S3: per-caller reply inbox for outside MCP clients (thread.replies_inbox) |
| 7898e25ad0 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_13 | chore(chase): squash U23 git refresh, refs and source-control actions (1/3) |
| 78af372cf4 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(web): add an interactive 3D device workspace (#12787) |
| 78c9fcaafc | 2026-10-06 | CODE | REJECT:repo-specific | - | goat_13 | fix(desktop): honor the telemetry opt-out from the shell profile (#16563) |
| 78e40bb883 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): browser claims are judged at final admission, narrow fail-closed, and end only their own thread's |
| 78ef3f63ca | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): memory tools refuse missing arguments instead of reporting invalid_output (#1583) |
| 78ff4493df | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): every full-access run takes the foreground; origin tracking and steering gates wait for a later t |
| 79025ba308 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(screen): a complete app read is confirmed, and a cut one says so (#2357) |
| 790be6d755 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(devices): safely reclaim obsolete managed tool versions (#12819) |
| 7913f3c55c | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_13 | chore(chase): port 24 upstream Codex, ACP, Antigravity and Cursor adapter fixes through 93cbca3fcbd (#3271) |
| 791f2d0086 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(cua): agents read a computer use SKILL.md and get per-app notes, like Aside |
| 7925fb6e72 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_p6_i18n: P6-I: GOAT 1 i18n lifted verbatim at 916b5ccc1b2 (runtime, I18nProvider, 9 catalogs en/de/es/fr |
| 79342d2033 | 2026-11-27 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(web): translate memory settings (#3981) |
| 7934639aa1 | 2026-02-23 | CODE | REJECT:no-windows-mechanism | - | goat_13 | es terminology |
| 793b21ff68 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_neon_w5_s3_plan_composer: Wave 5-S3: Composer Plan mode toggle and thread context chip drag parity (cba8 |
| 796fc1c66b | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_13 | cxc/desktop-win-updater-sec: Desktop TS+C# security: unconditional Release Authenticode for cua-driver.exe, IP |
| 7973922c60 | 2026-11-18 | CODE | REJECT:refactor | - | goat_13 | refactor(server): move ThreadLaunchWorkspaceMissingError out of ThreadLaunchService verbatim |
| 797651fc20 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(cua): tie Space approval to the waiting focus request |
| 7977a86f8d | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): next3 K7 plan (client connection and protocol) |
| 79abf374f9 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): record U46 progress and coordinator rulings |
| 79ac59f04e | 2026-02-10 | CODE | REJECT:no-windows-mechanism | - | goat_13 | eh |
| 79bdda1ba7 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(mcp): target-side provider patch preserves identity fields and completes outbound secret redaction |
| 79bfb5d1cc | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_13 | Add Part 5 project and goat.json contracts |
| 79c1f0862e | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_screen_run: P3-S slice 1a: ScreenRunRequest contract, goat_screen_run listed for screen-capable engines  |
| 79c32e1f0c | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2: fix live CUA app.screenshot cursor_hide_unconfirmed, tab.screenshot unavailable, and screen.app unsuppo |
| 79dfac8423 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(shared): restore hub reset credit preference |
| 79e6e4d97c | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(usage): page saved history and bound Cursor backfills |
| 79e6fcf7a3 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2(desktop,web): isolated local preview protocol, browser permission dock & provider lifecycle |
| 79f2bae6af | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): show zero-use Grok billing periods (#17061) |
| 79fa2654fb | 2026-11-09 | CODE | REF | atomic-rename-loses-to-scanner #76 | coordinator | fix(ssh): retry Windows runtime publication while a scanner holds goat.exe (#2728) |
| 7a1c64ac2b | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(fleet,host): address independent review r1 P1/P2/P3 findings |
| 7a1c8f47e4 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(web): recognize Windows terminal file links (#21199) |
| 7a539f5453 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(cua): prevent retries after a person stops |
| 7a5ea7a5d8 | 2026-02-22 | CODE | REJECT:no-windows-mechanism | - | goat_13 | more effect: ProjectRegistry and shared runtime |
| 7a5fca0e33 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_13 | Add live host status contracts |
| 7a6463cb14 | 2026-11-23 | CODE | REJECT:test-only | - | goat_13 | test(server): npm-owned Codex in the mise shim test asks npm for the latest version |
| 7a7400f1c9 | 2026-12-07 | CODE | REJECT:ui-only | - | goat_13 | fix(web): Windows and Linux say This PC / This computer and Ctrl, not This Mac and ⌘ (#4152) |
| 7a785fcaf0 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_bot_runtime: P2-E slice 3: receipt guards for a person message to a bot (v1 ChannelSessionFirst 20 s pro |
| 7a820abfdd | 2026-07-19 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat: add headless `t3 connect` setup for SSH hosts (#3749) |
| 7a89733cab | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | goat_13 | perf(web): the command palette compiles with the React Compiler (#20477) |
| 7a8bab5d9d | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_13 | [codex] Keep PTY spawn errors structural (#3325) |
| 7a8df3338f | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(desktop): skip cached monitor compiler check (#9184) |
| 7aa9a3a52f | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_remote_composer_fix_h5_desk: H5: a person's answer to a secret request of a thread on another machine re |
| 7ad6346437 | 2026-11-09 | DUP | DUP | 1379126964 | patch-id | test(ssh): deadline tests fail fast instead of hanging, with no bash 3.2 skip (#2775) |
| 7afe658b7e | 2026-11-20 | CODE | REJECT:refactor | - | goat_13 | refactor(vcs): move windows git config tests |
| 7b069edb66 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): stall records show main-thread CPU, window and load (#2436) |
| 7b2237ab66 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): one compatibility lookup and one refusal for broken provider versions (#39427) |
| 7b34940c82 | 2026-11-15 | CODE | REJECT:test-only | - | goat_13 | test(mobile): move new-task draft tests into their own file |
| 7b3639d41a | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2(host,contracts): add fact-checked memory dreaming, turn receipts, and unified CJK bot-notes search |
| 7b4a916bc0 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(auth): wire EA-M3 client/CLI/web early-access redeem and relay bearer auth |
| 7b523f2650 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat: GOAT Bot looks like Messages and talks over iMessage (#416) |
| 7b6a0359e9 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_p0_worktree_safety: P0-02.3 N/A + guard; P0-02.6 (#3703) checkpoint restores hold a Restore workspace le |
| 7b6c51a601 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_13 | Deploy apps/marketing from 7bb27f4129515e22050c44dadb661b87118991b8 |
| 7b791895ad | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_13 | [codex] Structure relay auth persistence errors (#3250) |
| 7b7b60116c | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | Gate Git text generation on provider readiness; follow internal instruction symlinks |
| 7b8d12618b | 2026-07-18 | CODE | REJECT:ui-only | - | goat_13 | fix(web): inset Windows desktop scrollbars from resize edge (#4097) |
| 7b90622b09 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_df3: keep memory and fleet checks off command lock |
| 7b94526c88 | 2026-12-05 | DUP | DUP | 1c773d822a | patch-id | t31 goat2_mcp_tier1_safe@293de77d564 |
| 7bb1967d80 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(i18n): consolidate web, desktop, and mobile localization updates (37 PRs) |
| 7bb27f4129 | 2026-11-24 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(providers): bring over upstream T3 provider fixes through 58e309e75b8 (#3863) |
| 7bb5c53a4b | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(channels): brief channel workers the same everywhere and place them by quota (#330) |
| 7bc0216c10 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): record U49 mobile upload lane |
| 7bd7f99e6c | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | goat_13 | perf(mobile): reuse completed code lines while streaming (#11211) |
| 7be1026196 | 2026-11-11 | CODE | REJECT:test-only | - | goat_13 | test(pen): the systemd and launchd turn test runs on Windows too |
| 7be1e6394e | 2026-10-23 | CODE | REJECT:test-only | - | goat_13 | test(web): the SSH composer fixture restores its registry spy (#872) |
| 7bf43ceb4e | 2026-12-07 | DOCS | REJECT:docs-only | - | goat_13 | docs(design): UX ledger: Devin sweep findings D1-D5 |
| 7c138da3f2 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(acp-registry): reinstall the current version when a cached build was removed upstream (#40261) |
| 7c16a4008a | 2026-10-20 | CODE | REJECT:test-only | - | goat_13 | test(mobile): prune low-value tests in mobile (second pass) (#22588) |
| 7c2d19d950 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): keep turn starts waiting on a workspace lease out of effect workers (#355) |
| 7c36a98321 | 2026-11-18 | CODE | REJECT:refactor | - | goat_13 | refactor(server): move providerThreadFromCodexThread out of CodexAdapterV2.ts |
| 7c4782a83d | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_13 | Port side-chat context and thread relationships to GOAT 2 |
| 7c6c92bc1f | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): the terminal history sequence cap follows the client replay window (goat#3539) |
| 7c6f7a339e | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(web): side chat tab from v1 (P3-T wp5b): /side, Send to main thread, no sidebar rows |
| 7c7c0e17f3 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(memory): Memory v2 status/proposals, MCP bot isolation/semantic recall, and watcher/sync P0 fixes |
| 7cdeb696e6 | 2026-09-08 | CODE | REJECT:refactor | - | goat_13 | refactor(server): classify source control registry API (#10280) |
| 7ce6d4712b | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_files: P3-F: workspace_search_entries / workspace_search_contents client frames over the host's Files se |
| 7cf93b61bc | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): CLI commands no longer migrate the database of a running server |
| 7cfb0059ad | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_13 | contracts: define child counts and provider usage wire shape |
| 7cfebae8ce | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_13 | records(K7): coordinator II quoted, (i) answer |
| 7d03d73ea9 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(host): Add a machine over SSH on the host: alias list (Include-aware), address parser, host-key review wi |
| 7d10005bdd | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_n8_1520_live_frames: live computer-use screen frames for the desktop preview |
| 7d1a951e5d | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): a Codex skills scan reads its probe timeout from the environment it launches with |
| 7d2826422d | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): record U57 review round one |
| 7d3c866962 | 2026-11-16 | CODE | REJECT:refactor | - | goat_13 | refactor(shared): move readSafeSqliteInteger out of nodeSqliteClient.ts |
| 7d3fad60f4 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(lifecycle): final review f8e1ffddc3 findings (no group signal without the host's consent or exit; macOS AC |
| 7d44d79711 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(ci): satisfy code-budget, lint, and knip checks for consolidated PR and upstream batch |
| 7d45068e3d | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_l3b_resume_v2: L3b on N5: overlay privacy fail-closed rules (StopUnconfirmed/CaptureCancelled/SecureInpu |
| 7d53ba57dc | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_parity: Parts 3-5 parity: terminal_frame_bounds on goat2 and v1 (18 frame refusals before the terminal c |
| 7d5a42912a | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_13 | chore(typecheck): bump tsc-rs to 0.7.0 (#19408) |
| 7d8e33e5a4 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2(web): move Fleet test jsdom shims to fleetTestShims.ts so FleetScreen.test.tsx stays under the 1000-line |
| 7d8f8849a2 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_13 | chore(chase): squash U77 checkpoint integrity and worktree retention (2/2) |
| 7da51c2584 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(mcp): remote threads report back, delegate_task runs on SSH hosts, SSH launches carry attachments |
| 7dcc6095ea | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_df3_0655_fork_history: resolve referenced fork history; Opus APPROVE 10f915c5221f |
| 7dde954264 | 2026-11-29 | CODE | REJECT:test-only | - | goat_13 | goat2_notifications: P5-N reconnect perf gate (PRD perf.md #14) and outage summary: one O(T) re-check pass aft |
| 7dfb86a32b | 2026-10-05 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(server): scheduled tasks can run on a webhook (#15085) |
| 7dfc76700d | 2026-11-30 | CODE | COVERED | unlink-while-open-ebusy | goat_13 | goat2_thread_store_fd_lru: store append handles capped (StoreOptions::max_open_logs 128, least recently used c |
| 7e01d33f0e | 2026-08-13 | CODE | REJECT:release-ci | - | goat_13 | perf(build): stop unpacking node_modules wholesale from the Windows asar (#5877) |
| 7e09bbb164 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_13 | chore(chase): record lane N13b (web panels) ready at cf4d7c1581 |
| 7e0d857a29 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_13 | records(P1): mobile third sitting on df1a69dfd2 (N14 L18 chip PASS on iOS and Android, L353 NOT RUN) |
| 7e2ef47224 | 2026-11-28 | DOCS | REJECT:docs-only | - | goat_13 | docs: lift from GOAT v1 first, always from the real code (owner rule) |
| 7e3d6da38e | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(preview): clicks report what changed, screen runs keep refs and catch failures, snapshots carry only fail |
| 7e7e6d8240 | 2026-10-19 | CODE | REJECT:repo-specific | - | goat_13 | fix(desktop): a cold WSL distro gets 30 seconds to boot instead of 10 (#21070) |
| 7e8435e087 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_screen_run_relay: P3-S slice 2a stage 2: host side of the desktop tab relay behind GOAT2_SCREEN_RELAY (o |
| 7eaad5cdef | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2(pen,host,client-runtime,mobile): harmonize pen defaults, usage ledger, phone capabilities, and mobile li |
| 7ebeef85b8 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(desktop): the agents-on-screen stack pops out over other apps (#1320) |
| 7ed0a26473 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(client-runtime): a queued command no longer runs on a session that replaced the one it was pressed on |
| 7ed50286c8 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): project provider catalogs consistently across config and refresh |
| 7eda25c550 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): record U18 integration conflict resolution |
| 7edc615bcd | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_13 | records(K4): record fix round 4 and checkout verification |
| 7edc8d7048 | 2026-10-23 | CODE | REJECT:refactor | - | goat_13 | refactor(ssh): move managed host trust out of the SSH manager (#853) |
| 7ee7c3d05b | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat/goat2-pi-verify-06-a8f584b1520737cd (b |
| 7ee9b171e7 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_pr_host_methods_wire_writes@5839031e2e9 onto train-31 stack (desk conflict resolution: crates/goat2-host |
| 7f02b84958 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_13 | perf(usage): the first usage scan skips decoding transcript lines that carry no usage (#17255) |
| 7f23de1183 | 2026-11-18 | CODE | REJECT:refactor | - | goat_13 | refactor(desktop): move WSL runtime cache scripts into their own module |
| 7f2584a812 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_13 | records(K7b): II and V quoted, answers to B1 (1)-(4), B2, order |
| 7f3628e415 | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(web): simplify workspace card rows (#16823) |
| 7f38b5787d | 2026-10-14 | DOCS | REJECT:docs-only | - | goat_13 | docs(memory): rewrite the WP4 MCP and injection plan against WP2, WP3 and dev |
| 7f3a56c242 | 2026-12-05 | CODE | REJECT:release-ci | - | goat_13 | goat2_ts_release_packaging: TS/scripts/docs: P1 release packaging: Linux+Windows desktop exe get the macOS Ele |
| 7f4bc74207 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): record incomplete U31 lane |
| 7f52fabb36 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2(engine,host,contracts): Codex diff/launch fixes, Pi/OpenCode guards, slot run, federated search, docs/en |
| 7f548ba0eb | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(contracts): SecretReference Debug redacts the reference and its read errors are fixed messages; SecretRequ |
| 7f5a858244 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_win_mcp_keys: pin the Windows keys folder and file as handles, exact descriptor, set aside untrusted fol |
| 7f60b6c686 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(ssh): keep remote launch output valid JSON under dash |
| 7f6a68e714 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(lifecycle): final review findings for slice 1; quit asks when this Mac runs work; service and install scri |
| 7f741a56d1 | 2026-06-09 | CODE | REJECT:no-windows-mechanism | - | goat_13 | Misc markdown styling improvements (#3017) |
| 7f7c7953be | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): keep DeepSeek ACP probes out of session history (#39733) |
| 7f8bc1178e | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_13 | records(P1): L353 on the phone, one Codex gpt-6-luna turn in a scratch project, thumbnails on iOS and Android |
| 7f980b49be | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_viz_p1_sota onto goat2 (desk keep-both: v1-lift inventory row, npm-aliases.json entries) |
| 7fae993a62 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): lane N3 record after the memoryAccessInputs fix and the follow-up merge |
| 7fb38ae60c | 2026-10-29 | CODE | REJECT:release-ci | - | goat_13 | ci: run Windows-sensitive tests on hosted Windows, and the helper installer swaps links there (#2124) |
| 7fba349238 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(contracts): add provider-neutral quota pool contract (#690) |
| 7fbfdabd24 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): record SF3 independent review fix round 6 |
| 7fc217fa7b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2-host-mesh: find the goat2-pen shipped beside goat2-host first |
| 7fe6f3cfcc | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(ssh): load the account login profile before launching GOAT |
| 7ff3dfce60 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_13 | goat2_win_forge_acp_tests: lane doc: per-failure classification, the two product fixes on goat2_win_forge_fetc |
| 8002558e0a | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_release_dryrun_fixes: release: package-mac-release.ts passes --norsrc --noextattr --noacl to every ditto |
| 80062494d1 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server,providers,shared,web,release): bring over upstream T3 fixes through e1a0323a45 |
| 802794c42f | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): name the Computer use switch instead of a settings path |
| 8028547891 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_contracts_c538: C5-38 computer-use permissions (P3-U host, G6 Settings > Permissions): computer_use_perm |
| 802de2e454 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(desktop): review round 1, stub host loop, 40px top bar, build from goat2 |
| 803813dd40 | 2026-11-21 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): record U55 review follow-up |
| 804cba4305 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | goat_13 | revert: refresh workspace layouts and tool activity (#6657) |
| 8051682f41 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2-host-worktree lease_registry red: a forked sibling holding a copy of a dead server's flock fd keeps it ' |
| 8058352165 | 2026-11-29 | DUP | DUP | 0d34663c15 | patch-id | host projects: review round 1 fixes (memory follows disk after a post-rename folder sync failure, one owner pe |
| 80779b9a5e | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_13 | records(10.028): K7 at-entry claims accepted (orchestrationV2.ts range corrected) |
| 8079ce23a3 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_host_attachment_upload: goat2-host: execute's command match split into 11 boxed parts with an exhaustive |
| 807abce464 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): a driver that crashes after its handshake counts toward the computer use host failure (#1916) |
| 807c3b78fc | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(preview): goat_preview_stop is named by its path, and the agent tool counts follow it |
| 807d33ae7b | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(host): worktree module lifted from v1 (git worktree add/remove/list, managed folder checks, start from or |
| 808bee7daa | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_13 | chore(typecheck): typecheck with tsc-rs (#16704) |
| 80991402dc | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): terminal subprocess polling no longer floods the PID space (#6377) |
| 80a176fe1f | 2026-03-28 | CODE | REJECT:repo-specific | - | goat_13 | Add eol=lf to .gitattributes for Windows users (#1491) |
| 80b282ece7 | 2026-04-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | [codex] migrate Effect.fn in apps/server/src/provider/Layers/ProviderRegistry.ts (#1638) |
| 80b4cdd4b6 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_13 | records(chase): N12 READY at 807c3b78fc (goat-ci 44088724466 success) |
| 80c1c1a161 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): Codex process cleanup fails closed whenever ownership is uncertain |
| 80ccedb872 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_13 | records(next2-X1): 12:33:55 answer, follow-ups 031f92753b and their run |
| 80d3edbdfa | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): record U58 progress |
| 80fe0e3685 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): record U62 registry progress |
| 8101cd0449 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(usage): usage page reading provider transcripts across environments (#5684) |
| 8112539b27 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | P2-B review P1 fix: guard copy_user_rule_files against symlinks and non-UTF-8/unreadable files |
| 81171a42aa | 2026-12-05 | DUP | DUP | 39085494c6 | patch-id | fix(assets,web): serve thread-owned offloaded media paths in chat timeline |
| 811c8a5b85 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(desktop): the Windows helper sends live frames of the controlled window (#1417) |
| 81207df58b | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(server): an approved Linux app keeps its desktop id when list_apps nests its windows (#1430) |
| 81212a88ba | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_bot_runtime: P2-E slice 5: attention events for new asks and worker results (v1 channelBotAttention: eve |
| 812d37f6ce | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_13 | records(K10): P3-A correction and Limit, 01:41 ruling |
| 81393c9ea6 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_neon_w4_usage_rust: Wave 4-1 Slice A: add additive default EngineFactory::probe_instance_full seam, host |
| 81525c897c | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(web,usage-model): eliminate 60fps cursor snapshot churn, wire CUA/clone/secrets/routines, and polish UX |
| 8170cac3a9 | 2026-12-03 | CODE | REF | reserved-dos-device-names #76 | coordinator | fix(browser,host): address Opus 5.5 review findings (dialog-default downloads + caps/throttle, two-phase siteN |
| 817ade3a2c | 2026-11-16 | CODE | REJECT:refactor | - | goat_13 | refactor(web): move the cross-tab settings merge out of useSettings.ts (N1-P3-5) |
| 818a075ab3 | 2026-11-16 | CODE | REJECT:refactor | - | goat_13 | refactor(web): move the composer draft persist storage out of composerDraftStore.ts |
| 81b935f824 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_13 | records(K7): row 8 build notes, rule 3 hunks quoted before the commit, 22:45 rule |
| 81b9aaf342 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(desktop): startup recovery waits for a real stall, and slow crash loops say so once (#2449) |
| 81c577336f | 2026-12-05 | DUP | DUP | 22ff9e3713 | patch-id | t31 goat2_checkpoint_deleted_thread_r0@865b1078732 |
| 81c7169a35 | 2026-12-05 | DUP | DUP | 2b0e75ae7f | patch-id | goat2_bot_watchdog_blockers: goat2_bot_watchdog_blockers: W3b-Watchdog-Blockers (GOAT2_BOT_WATCHDOG stays defa |
| 81d1ade3cb | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_lifecycle2: R-L2 S3: headless shell PATH hydration (port of v1 os-jank.ts/shell.ts/shellEnvironmentCaptu |
| 81dea7821d | 2026-10-20 | CODE | REJECT:test-only | - | goat_13 | test(web): disposable render helper and lint rule for browser tests (#22187) |
| 81deadb4e1 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | Exercise registry wake settlement with real flavor hooks |
| 81e0650c32 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_n18_1745_device_renderer: device renderer (device panel, device hub routes, device.open authorization) |
| 81f170d5b2 | 2026-11-23 | DUP | DUP | 59ae0c3cc3 | patch-id | fix(server): Cursor history on large accounts loads in pieces and keeps what was read (#38567) |
| 8208ac4412 | 2026-12-07 | DOCS | REJECT:docs-only | - | goat_13 | docs(design): UX bug audit lane plan and devlog |
| 82105ef47e | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_13 | goat2_screen_run_relay: G30 (was G29): screen cells run as v1 async function bodies (return, top-level await,  |
| 821d197b8d | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(host/bot): P2-E slice 1 - bot registry module (moved from core/commands.rs), update_bot with v1 16384-byt |
| 823119350e | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | goat_13 | feat(mobile): view and control agent devices (#12531) |
| 8235d0494e | 2026-11-13 | CODE | REJECT:repo-specific | - | goat_13 | fix(editors): find JetBrains IDEs whose Toolbox script is named idea1 (#23743) |
| 824e664615 | 2026-11-07 | DOCS | REJECT:docs-only | - | goat_13 | docs(chase): record W1 results so far (b15, #66 skip) |
| 825263b6f9 | 2026-05-08 | CODE | REJECT:no-windows-mechanism | - | goat_13 | Scaffold oxlint plugin with initial rule (#2603) |
| 82792d39b8 | 2026-11-01 | CODE | REJECT:test-only | - | goat_13 | test(cua): verify terminal isolation and input safety |
| 827f6d4f4a | 2026-10-21 | CODE | REJECT:refactor | - | goat_13 | refactor(web): chat markdown links and file chips live in their own modules (#22693) |
| 8281ada325 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_13 | fix(desktop): GOAT and GOAT (Nightly) keep separate state, and a nightly copies it once with automation paused |
| 8283b481a3 | 2026-10-03 | CODE | COVERED | npm-global-install-is-only-shims | goat_13 | fix(server): Claude V2 turns start on Windows with the default binary path (#15021) |
| 8291bbc51c | 2026-11-30 | CODE | REJECT:test-only | - | goat_14 | goat2_host_inbox_feed: subscribe_inbox feed (structure/71 I-1, v1 DecisionFeed): one host task recomputes deci |
| 82a7942abf | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_14 | docs(chase): defer U01 low-disk handoff row |
| 82d8653118 | 2026-10-12 | CODE | REJECT:release-ci | - | goat_14 | feat(release): publish GOAT nightlies to goat-releases and update apps and SSH runtimes when idle (#52) |
| 82ec6da615 | 2026-12-04 | CODE | REJECT:refactor | - | goat_14 | goat2_hot_1b_engines: PART_HOT Wave 1b, engine and providers moved into goat2-host-engines |
| 82edba620b | 2026-12-01 | CODE | REJECT:release-ci | - | goat_14 | goat2_computer_use: P3-U slices 5c-5e: computer use engine adds verify_state (same read as get_window_state, v |
| 8323623980 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | Update hard pressure reason expectations |
| 8323f359e2 | 2026-11-15 | CODE | REJECT:refactor | - | goat_14 | refactor(server): move the filesystem browse failure mapping out of ws.ts |
| 832c0c4063 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_14 | docs(chase): record U46 ACP fixture ruling |
| 832f893696 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): full access threads use apps without asking, and an approval continues the same turn (#1617) |
| 834aff3dd2 | 2026-12-05 | CODE | REJECT:test-only | - | goat_14 | goat2_desk_sharded_gate: scripts+docs (landing-speed row 10): opt-in sharded long stage for desk trains, lane- |
| 834f0e3a1b | 2026-10-18 | CODE | REJECT:repo-specific | - | goat_14 | fix(markdown): Windows paths in messages keep their backslashes (#21069) |
| 83609fc780 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_14 | records(next3-K1): ruling quoted, ff to c995c5427a, at-entry claims |
| 83689f6caf | 2026-11-17 | CODE | REJECT:release-ci | - | goat_14 | ci(probe): branch-only netns-probe lane for goat#3646, not for merge |
| 83762de703 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_14 | docs(contracts): the task.cancel guide explains force (goat#2338) |
| 83814d1e7e | 2026-12-05 | CODE | REJECT:test-only | - | goat_14 | goat2_ts_p10_onboarding_flows: TS-only Part 10 #2/#3 without an account: Add a machine says Tailscale is off ( |
| 839ec7c024 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_14 | security(repl,secrets,screen): redact JSON object keys, guard REPL cursor runs, prune ephemeral supervisor ses |
| 83b2421cd0 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_contracts_c546: C5-46 contract fix-forward bundle (review P2/P3s: C5-36 attachment_not_uploaded wording, |
| 83b6e7440c | 2026-11-19 | CODE | REJECT:refactor | - | goat_14 | refactor(server): move Claude generation fixtures into a test helper |
| 83dad22dcf | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_desktop: no Node inspector in any child the host starts (owner 2026-11-30): goat2-engine-api node_inspec |
| 83f0cc9e31 | 2026-05-28 | CODE | REJECT:no-windows-mechanism | - | goat_14 | Add Claude Opus 4.8 support (#2849) |
| 83f7f769c0 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(goat-bot): open GOAT Bot's saved files in a Library tab and see its machines in Computer (#2607) |
| 841cdb1a9e | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(web,server): agents on screen get one Aside-style card, and Stop all really stops them (#1468) |
| 84390f54b4 | 2026-12-05 | CODE | REJECT:test-only | - | goat_14 | goat2_p0_cua_privacy_guidepaths: guideController tests build expected paths on the real scratch path (product  |
| 8440182e05 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(ssh): repair a hand-written launch identity for GOAT's own runtime (#970) |
| 8440423899 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(screen): add mixed addressing, window points and downscaled screenshot mapping (#2159) |
| 84414ba8c5 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_codex_orphan_turn_acp_wake: acp: a Grok wake turn after a settled prompt is held and offered as a contin |
| 844f142d1c | 2026-11-15 | DUP | DUP | 7d1a951e5d | patch-id | fix(server): a Codex skills scan reads its probe timeout from the environment it launches with |
| 8461fffcba | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_14 | docs(chase): next3 K2 479ee74135 evidence, merge, 22:45 rule |
| 8474927381 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(ssh): hubs read a thread from the server that owns it when a host runs both (#1738) |
| 847a6b9450 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat: scheduled tasks can run in one thread with a fresh session each run (upstream 4aab23cd72) |
| 848017c601 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(screen): type terminal cleanup and fixtures |
| 8484bfdca7 | 2026-11-29 | DUP | DUP | 0d34663c15 | patch-id | host projects: review round 1 fixes (memory follows disk after a post-rename folder sync failure, one owner pe |
| 8489c12ec2 | 2026-11-03 | CODE | REJECT:test-only | - | goat_14 | test(server): add a CPU pressure soak harness (#2466) |
| 84a0326c83 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(web): clear deleted checkout labels from the sidebar |
| 84aed53a62 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_spawn_cloexec s14: goat2-engine-acp spawns (agent stdio, sign-in PTY, registry install, group-RSS ps, mo |
| 84b0dd31d1 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_14 | docs(chase): record U89 review round two |
| 84b52e284f | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat: write GOAT wire names and run the desktop as GOAT on goat://app (#127) |
| 84c27d1693 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(memory): guard forgotten dependencies and recover settings UX |
| 84de4c5cf3 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_engine_sdk-output-whole: engine-helper fix forward (lane E rule 2026-12-01): tool output goes whole up t |
| 84f5839009 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_14 | perf(server): keep the service launcher lightweight |
| 84f6c164ef | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_bot_runtime: P2-E slice 2a: bot notes - v1 notes file (line format, corrections with the v1 noteNamedBy  |
| 84ff96efb8 | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): worktree launches reuse a branch a failed attempt left behind (#675) |
| 85389b9883 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | goat_14 | Nest mobile task settings in bottom sheets (#6224) |
| 853d5ab97f | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(computer-use): record thread input history (#2377) |
| 8541f86374 | 2026-10-21 | DOCS | REJECT:docs-only | - | goat_14 | docs(composer): queued messages follow the Follow-up behavior setting (#22857) |
| 854503a8f8 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(acp-registry): omit unusable model reasoning levels |
| 8550f8ea2f | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(cursor): mcp.json servers using ${workspaceFolder} now start (upstream cc97303381) |
| 8568d0312f | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2(host,contracts,web): P0 worktree digest/promote/wiring, ws-ticket CORS/transport, and appearance run-fen |
| 856a024d63 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_timeline_render_outputmeta: P3-R: html-render rows from engine logs: a dynamic tool item with outputMeta |
| 856aea1a85 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_neon_w8_v1_shortcuts_dispatch: feat(web): W8-4 wire GOAT 1 daily keyboard shortcuts (Cmd+Shift+M/[/]/P/S |
| 8573a2ba93 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_14 | perf(client): terminal attaches ask for only the history they keep |
| 858bd039b1 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_forge: P3-G WP2: real pinned v1 forge drivers in apps/forge-helper (GitHub, GitLab, Forgejo, Bitbucket,  |
| 85920591b0 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_14 | chore(chase): port 15 upstream server fixes (usage, speech, schedules, environment) through 93cbca3fcbd (#3273 |
| 8597558557 | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | goat_14 | perf(usage): the Usage page shows numbers in under a second and dims only what is still loading (#17147) |
| 85a43493ae | 2026-12-04 | CODE | REJECT:refactor | - | goat_14 | goat2_hot_1c_screen: PART_HOT Wave 1c, screen and cursor moved into goat2-host-screen |
| 85b1734d4d | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(web): add modular theme library (#5226) |
| 85bf223499 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_14 | docs(chase): lane N3 record (Effect 4.1 and the non-blocking spawner) and card 10.026 rows |
| 85c0db7176 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(cua): a slow driver under load is no longer replaced early, and a late reservation is not unauthorized (#2 |
| 85c6e5cd51 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_14 | chore(chase): port 44 upstream shared and contracts fixes through 93cbca3fcbd (#3192) |
| 85c96b25a5 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_14 | docs(chase): record U29 SSH and process lane |
| 85cd94dbb4 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_14 | wip(web): BranchToolbar seams compile (v1-all typecheck clean for the lift): refs commands and paginated branc |
| 85cf75c6ef | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_14 | goat2_updater_parity: idle hosts take a new GOAT 2 server release (owner 2026-12-05) |
| 85d5df6256 | 2026-06-12 | CODE | REJECT:no-windows-mechanism | - | goat_14 | Unify browser asset preview routing |
| 85dd165d31 | 2026-12-03 | DUP | DUP | 02e830e211 | patch-id | Claude: add independent skill discovery |
| 85e2049c72 | 2026-11-23 | CODE | COVERED | env-path-vs-PATH-casing | goat_14 | fix(server): ACP Registry Antigravity no longer leaves unpacked temp folders (#39028) |
| 85fe62d402 | 2026-06-16 | CODE | REJECT:no-windows-mechanism | - | goat_14 | Stage fff native binaries in desktop builds (#3109) |
| 86054b6df2 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(desktop): `t3 app` keeps working after a second desktop app quits (#13585) |
| 860d0def36 | 2026-12-05 | CODE | NEW | icacls-grant-retains-other-explicit-aces #69 | coordinator | ﻿goat2_win_mcp_keys: durable keyed MCP outcomes on Windows behind a verified owner-only ACL |
| 8610c2bb1e | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(screen): agents map a large app window with observe({depth}) and read one region with observe({within}) ( |
| 861c2e9315 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(ssh): Windows review R1 — redact encoded-command payloads whenever a join code is in play, identity reads  |
| 8622b952ca | 2026-03-30 | CODE | REJECT:refactor | - | goat_14 | Refactor terminal manager onto Effect runtime (#1525) |
| 8630e1ac7a | 2026-09-30 | CODE | REJECT:release-ci | - | goat_14 | perf(release): trim Windows packaging setup (#14037) |
| 8634f9dda7 | 2026-11-30 | DUP | DUP | 05257cd79d | patch-id | goat2_mcp_coding: cover handoff and decision registry contracts |
| 86413539ec | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): Antigravity Google sign-in shows its link with the native CLI (#38953) |
| 864dabcfb7 | 2026-11-17 | CODE | REJECT:refactor | - | goat_14 | refactor(mobile): move itemPreview out of threadActivity, verbatim |
| 86534db4d3 | 2026-10-16 | CODE | REJECT:refactor | - | goat_14 | refactor: prune narration and history comments (#19559) |
| 865b107873 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_14 | goat2_checkpoint_deleted_thread_r0: docs: P1 backlog row for checkpoint/thread lifecycle races (R1+R2 findings |
| 865d05481a | 2026-11-15 | CODE | REJECT:refactor | - | goat_14 | refactor(mobile): move Add Project's creation hooks into their own module |
| 866f7218e4 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | Reserve and reconcile storage approval requests |
| 8693e21b35 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_composer_2315_w2g_structured_context_and_screen_capable: W2-G structured composer context and screen-cap |
| 869778bdcc | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2: device web/mobile UX hardening (GHEV decoder, live preview keepLive, device settings, mobile companion) |
| 869789b4ed | 2026-04-09 | CODE | REJECT:no-windows-mechanism | - | goat_14 | Extract ChatComposer to fix composer keystroke re-renders (#1857) |
| 86983cb126 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_14 | mobile: phone races LAN-discovered direct candidates (iOS NWBrowser, Android NsdManager, _pen._tcp) and native |
| 86b86d6ae5 | 2026-12-06 | CODE | REJECT:test-only | - | goat_14 | goat2_deskA_p7_host_events_s1b: goat2_p7_host_events_s1b@d6b1882bc34: P7 S1+S1b behind GOAT2_BOT_TOOLS (defaul |
| 86c0859f19 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(server): the hub serves one node list to every client (#449) |
| 86c5dad7da | 2026-11-03 | CODE | REJECT:release-ci | - | goat_14 | ci(nightly): mirror the full release to goat-si/goat releases (#2420) |
| 86caffd355 | 2026-12-04 | CODE | REJECT:refactor | - | goat_14 | goat2_hot_w2_ws: PART_HOT Wave 2 W2-ws, ws router into goat2-host-ws |
| 86d130af6c | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(server): export server and process-group resource metrics (#22122) |
| 86e42450bd | 2026-12-05 | MERGE | REJECT:product-feature | - | goat_14 | merge goat2_ssh_connect_windows: Windows OpenSSH targets for Add a machine; POSIX Pen join uses <data dir>/pen |
| 870613a2c6 | 2026-11-08 | CODE | REJECT:repo-specific | - | goat_14 | fix(ssh): only blame antivirus when the Windows runtime rename itself failed |
| 871c411c35 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(engine-codex): pool review P2/P3 on ac9b33415a0: program_status compares the resolved and canonical paths  |
| 873a3424f8 | 2026-12-05 | DUP | DUP | 76ada98318 | patch-id | feat(host-device): add physical iPhone/iPad (iOS 27+) CoreDevice host bridge |
| 87402bb556 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_screen_run: P3-S follow-up: preserve nested Codex goat_call targets (surface.call -> inner route resolve |
| 875ec5982b | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): hub leave works without force, and join reports what OpenCodex said (#2989) |
| 87691ab0ae | 2026-12-05 | DUP | DUP | 4a9688229a | patch-id | goat2_runtime_update_install_kinds: goat2_runtime_update_install_kinds: runtime updates go through each instal |
| 8774d6ecdb | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_w3_browser_perf_reclaim: W3-L2 browser resource reclamation: goat2-host-assets process-group kill and ra |
| 877ab76934 | 2026-02-24 | DOCS | REJECT:docs-only | - | goat_14 | terminal plan v1 |
| 8783d04e84 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(acp-registry): keep explicit model opt-outs when live effort is absent |
| 87962769aa | 2026-12-05 | CODE | REJECT:test-only | - | goat_14 | test(ssh): Windows OpenSSH targets for host prepare and the Pen identity read (red) |
| 87b47bcde0 | 2026-11-07 | DOCS | REJECT:docs-only | - | goat_14 | docs(chase): record W2 bundle results |
| 87b8af6d71 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(desktop,server): an app approved after computer use started is added to the driver's manifest (#1455) |
| 87d1cb5ebe | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat: warn before a disk fills up, and clean up GOAT storage with a person's approval (#1632) |
| 87dbaa401a | 2026-11-15 | MERGE | REJECT:already-covered-elsewhere | - | goat_14 | Merge remote-tracking branch 'origin/chase/t3-261114-all' into chase/t3-261114-adapters-retry |
| 87ec62d23b | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_win_join: collapse the stop-path state check (clippy::collapsible_if, light check thr_e42f1cd3fae) |
| 8803bd698f | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(host): terminal module over herdr-core (hc) local socket |
| 880c213a54 | 2026-10-29 | CODE | REJECT:release-ci | - | goat_14 | chore(computer-use): pin Cua Driver 0.38.0-goat.11 (#2204) |
| 881757889a | 2026-10-21 | CODE | REJECT:test-only | - | goat_14 | test(ssh): synchronize protocol stop fixtures with process exit (#666) |
| 882697196d | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_14 | perf(mobile): GOAT Bot Home mounts only the entries near the screen (#2941) |
| 882b02dd23 | 2026-12-04 | CODE | REJECT:test-only | - | goat_14 | goat2_agy_signin_import: Antigravity: one-time adoption of the GOAT 1 sign-in into an empty GOAT 2 profile (pr |
| 8835fb0803 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(contracts): agent surface registry |
| 883d5f0791 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_14 | chore(chase): squash U58 Git refresh, refs and source-control actions (3/3) |
| 88411f8cbe | 2026-11-30 | DOCS | REJECT:docs-only | - | goat_14 | goat2_parity: goat2_parity: docs/parity/mesh-30.md phase 2: the app's web client subscribes with includeRemote |
| 88425814d8 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2(mobile): concrete GOAT 2 companion shell, iOS simulator polish & dark mode parity |
| 884269c445 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): Antigravity Google sign-in shows its link with the native CLI (#38953) |
| 8858190d9e | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(server): fleet goal workers run on and move to other hosts (#1557) |
| 886c834507 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(web): folder links from chat open the file tree instead of a broken preview (#10909) |
| 886d23befd | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_win_code_mode_probe: R1 fixes: probe outcome in memory only, whole probe under the deadline, deferred pr |
| 887ece3071 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_14 | perf(web): keep Markdown mounted during streaming (#9677) |
| 88846d1774 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(cua): agents try the element token and keyboard before taking the person's cursor |
| 889bb95f7e | 2026-10-19 | CODE | REJECT:refactor | - | goat_14 | refactor(server): use Effect functions at transport and startup boundaries (#21999) |
| 88a779defe | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): Antigravity can reach Google on NixOS (#20551) |
| 88a96aacfc | 2026-10-30 | CODE | REJECT:release-ci | - | goat_14 | chore(computer-use): pin Cua Driver 0.38.0-goat.13 (#2211) |
| 88ab4925e7 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_phone_stop_scope@511c93181dc squashed onto train 18 (desk): actor Msg name match keeps ReconcileBotProvi |
| 88b430c07c | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): silent PTY, registry and tar helpers time out instead of holding their locks (#1935) |
| 88be5631ff | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(analytics): report connected client platforms (#8481) |
| 88c936e2c1 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(server): host status judges hosts by the protocols they serve, not their version (ADR-0016) (#497) |
| 88d0194ef7 | 2026-12-05 | DUP | DUP | 4b0212886b | patch-id | t31 goat2_pc_0930_provider_skills_rebased@7f2367ccc69 |
| 88d1e17b1c | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2-host-core: identity tests are unix-only (they use tokio::net::UnixListener), so the crate unit tests bui |
| 88d31ac4a7 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(preview): find text in desktop browser pages |
| 88e3c9920a | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): an Antigravity install recorded by the 1.1.1 pin is offered updates again |
| 88e556e070 | 2026-12-04 | DUP | DUP | 0175cb1574 | patch-id | no-pre-exec: off Linux the sandbox policy is a mode-0 unlinked POSIX shm object (review: a mode-0 file can be  |
| 88ec99c05e | 2026-11-16 | CODE | REJECT:test-only | - | goat_14 | test(client-runtime): queued commands at the real registry and request boundary |
| 88f1625225 | 2026-11-13 | CODE | NEW | python-isolated-mode-ignores-utf8-env #70 | coordinator | fix(server): run the Azure CLI in UTF-8 on Windows (#25801) |
| 88f31d2f65 | 2026-02-17 | CODE | REJECT:no-windows-mechanism | - | goat_14 | Pass runtime env through terminal open and disable zsh prompt spacer |
| 89199a7b0e | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2(pen,host,client-runtime,mobile): rebase account room, push/sleep-ingress bridge, and phone operational r |
| 8919f9de6a | 2026-12-04 | CODE | REJECT:test-only | - | goat_14 | goat2_pr_card_state_desk: P1 remote settings S1+S2 and PR card state S1+S2 (one squash, the second sits on the |
| 892cdaf4df | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): limit restart loops within a five-minute window (#20306) |
| 89363f49d3 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(mobile,server): eliminate HubProxy latency bottlenecks and add direct Pen 1 mobile transport (#4046) |
| 8949a96c8f | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_l1_files_thread_guard: workspace file read, write, list, search and asset frames carry the thread (and i |
| 894d6d68f5 | 2026-07-31 | CODE | REJECT:test-only | - | goat_14 | fix(oxlint-plugin): Resolve the oxlint bin without assuming a pnpm layout (#5066) |
| 895354e9fb | 2026-10-15 | CODE | REF | async-child-holds-dir-after-stop #76 | coordinator | fix(server): Antigravity installs on Windows ARM (#18472) |
| 8985853616 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_14 | cxc/secret-redaction-rules-v2: Security: synchronized JS/Rust secret redaction v2 (15+ token families, PEM, JW |
| 899293f44f | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): Linux readiness does not call app controls ready where the driver will not list windows (#1620) |
| 899d8a08d2 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(web): draft hero review on bb7de86 — an open thread never shows the new-thread hero while its view is made |
| 89b657a534 | 2026-10-12 | CODE | REJECT:test-only | - | goat_14 | fix: goat-ci package tests, macOS server tests, and migrate-dev-db source (#80) |
| 89c9d3c057 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_remote_actions_parity_s4: remote thread actions run on the owning machine, S2+S4 in one squash: S2 /side |
| 89ce46e395 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_pen_connection_path_join slice 2: Part 10 #2a tailnet_peers_list: the online tailnet devices not in this |
| 89d3b4ae85 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(cua): bind readiness checks to the running desktop session |
| 89d9574250 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_14 | records(next2-pr-plan): coordinator 12:59:47 verbatim (SF1 #3558 mobile, N14 O1 rule 3) |
| 89ee62a323 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): screen_run reports browser tabs usable before the first tab opens (#2113) |
| 89ee69e443 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): advertise truecolor in the integrated terminal (#7680) |
| 89ff253d0b | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_14 | records(next2-X1): 10:57:56 and 11:00:49 answers, self-found defect, local fix round checks |
| 89ffcf42eb | 2026-03-12 | CODE | REJECT:no-windows-mechanism | - | goat_14 | Upgrade oxfmt and oxlint tooling versions (#1010) |
| 8a02c71861 | 2026-07-17 | CODE | REJECT:no-windows-mechanism | - | goat_14 | [codex] Expand real-route app store screenshot harness (#4014) |
| 8a0b04418d | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_mobile_fs_scope: Pen session GOAT 1 parity (filesystem:read + preparing-worktree guard, composer catalog |
| 8a0e115509 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_14 | records(next2-M1): lane M1 goat#3655 record, #3679 accepted (12:50:34 verbatim), cleanup confirmed |
| 8a105da82e | 2026-12-04 | CODE | REJECT:refactor | - | goat_14 | goat2_hot_1c_assets: PART_HOT Wave 1c, assets, files and html_render moved into goat2-host-assets |
| 8a165ceda6 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_ts_overlay_scrollbars: TS-only: scrollbars across the app stay hidden at rest, show while the pointer is |
| 8a1c2870e1 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(antigravity): run /goal natively when Antigravity offers it |
| 8a1c65cdd5 | 2026-11-29 | DUP | DUP | 55179533b0 | patch-id | fix(host): terminal ownership holds after attach; review round 1 |
| 8a282225fe | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(desktop): prevent duplicate backends on macOS (#19554) |
| 8a38f40d0c | 2026-12-05 | CODE | REJECT:test-only | - | goat_14 | goat2-host-service ssh: nested jump route test proves the inner hop dials a local listener (OpenSSH banner), n |
| 8a3fe1d76a | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_14 | docs(chase): next2 plan: coordinator answer of 08:53 UTC on CF1's goat#3658 plan |
| 8a4c6672f3 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | Regenerate host frame with bot proposals |
| 8a5139c3d6 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_neon_ui_toast_g12_perf: feat(web): mount root toasts/confirm, fix G12 store/fold parity, sidebar settle/ |
| 8a575acfe2 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): standalone and Linux servers check requested apps against a fresh listing (#1574) |
| 8a5afa0239 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(mcp): search threads by title and content across SSH hosts (#169) |
| 8a6bda2e2d | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_14 | records(261114): P1 web results quote the coordinator 15:26:04 and the second sitting rows |
| 8a6ee549c2 | 2026-11-15 | CODE | REJECT:refactor | - | goat_14 | refactor(opencode): move the permission and question helpers out of OpenCodeRuntime.ts |
| 8a7cafb336 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_14 | records(M3): 22:16:44 ruling quoted; D5, O24 native half, R2, R3 done |
| 8a7df09dda | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(screen): desktop observations carry element refs, diff with since, keep refs across screenshots, and keep  |
| 8a8b82336c | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(dev): set up new worktrees from a post-checkout hook |
| 8a8bac7b34 | 2026-11-14 | CODE | REJECT:test-only | - | goat_14 | test: tests ignore the host's global and system git config (#3247) |
| 8aa1f96ab3 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(ssh,server): a forced runtime stop needs GOAT's own launch record, hands the start to the detached supervi |
| 8aa49eb415 | 2026-11-13 | CODE | NEW | read-sharing-violation-during-replace #68 | coordinator | fix(pen): state reads retry a moment when a concurrent replace refuses the open on Windows |
| 8aa6dc1979 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(desktop): run the computer use helper from a verified installed generation (#1344) |
| 8ab72e0964 | 2026-02-26 | CODE | REJECT:no-windows-mechanism | - | goat_14 | terminal nits |
| 8acb02ebaa | 2026-10-24 | CODE | REJECT:test-only | - | goat_14 | test(server): replay fixtures hold on Windows (#1192) |
| 8ae38cb0a7 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(lifecycle): final review a20d497715 findings (host arbitrates detach vs the app's stop, background subagen |
| 8b0bc367d7 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(web): the Fleet rail item shows only its icon, without machine dots (#345) |
| 8b0f807b24 | 2026-11-03 | CODE | REJECT:test-only | - | goat_14 | test(server): drive soak workload over RPC |
| 8b185d74a2 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_p10_owner_ui: Part 10 first run J0 (owner + machine name, Tailscale only) and rail account menu A2 |
| 8b1ea4dd24 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(desktop): restore Node discovery for WSL providers (#11741) |
| 8b1f0f084a | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_14 | cxc/e-br-sec-unify: Wave E Browser Security Unification (FA-P0-1/FA-P1-4/B-F13): browser-helper fill_secret/fi |
| 8b27ad856a | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(mcp): agents read PR activity, review threads, files, search, diffs, usage and history within a byte budg |
| 8b2b7bb51c | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_14 | records(N15b): 15:26:04 part 3 |
| 8b353da0dd | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(acp-registry): retain the tail of failed install diagnostics |
| 8b424dd5a4 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_git_sync wiring: command output is redacted in full before the tail cut (review R2 P1) |
| 8b5a960855 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(ssh): a cold Windows runtime probe starts the GOAT helper once instead of twice  (#1990) |
| 8b60717d30 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(desktop): a maximized window reopens on the display it was last used on |
| 8b70bc49a2 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_14 | docs(chase): next3 SF3 plan (providers and text generation) |
| 8b822f70c4 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(ssh,web): eliminate post-restart SSH reconnect storm with pre-staging, split lanes, and lock-free probes ( |
| 8b873eab0d | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | goat_14 | perf(server): opening Diagnostics no longer loads the whole trace ring into memory (#13763) |
| 8b8cc25bf3 | 2026-10-22 | DOCS | REJECT:docs-only | - | goat_14 | docs(ssh): record round 5 reconnect and wake measurements and what remains (#465) |
| 8ba90c03a8 | 2026-12-06 | CODE | REJECT:release-ci | - | goat_14 | ci(speed): optimize Windows NSIS/Defender release builds and remove redundant Full CI work |
| 8bb3f70c17 | 2026-10-11 | CODE | REJECT:release-ci | - | goat_14 | fix(ssh): fetch GOAT runtimes with local gh instead of upstream releases |
| 8bb47b5b32 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): channel reception no longer loads the global Codex AGENTS.md (#105) |
| 8bb6839c0d | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2(host,desktop,web,engines,thread-store): address R1 review findings for passkey token scrubbing, policy/c |
| 8bc08efd4f | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_neon_cursor_auth: feat(sdk,helper): port Cursor in-app browser/API-key/Keychain auth and catalog probe ( |
| 8bc2df0822 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_14 | fix(server): a provider CLI that dies at startup names its exit and EPERM (#39299) |
| 8beeae2757 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_14 | records(N4): N4d supersede at cee19f4d19 (coordinator 17:15:15 verbatim) |
| 8bf8f5eab4 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_14 | Lift pull request title edit presentation |
| 8c0fb266d4 | 2026-11-11 | CODE | REJECT:test-only | - | goat_14 | fix(server): turning on or setting up a Pen member's Child says why its settings could not be read (#2849) |
| 8c18b5bb21 | 2026-09-15 | CODE | REJECT:repo-specific | - | goat_14 | fix(antigravity): stop health checks from filling the disk with _MEI folders (#12008) |
| 8c20956e49 | 2026-11-23 | CODE | REJECT:repo-specific | - | goat_14 | fix(server): Windows .cmd launchers work as the Antigravity binary path (#24683) |
| 8c2813a7c4 | 2026-11-18 | MERGE | REJECT:already-covered-elsewhere | - | goat_14 | Merge dev (the terminal lock-order hotfix #3682, the lease reentry #3678, #3679 and the Windows packaging fixe |
| 8c287dc577 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_14 | feat(computer-use): agents can force-quit apps they launched (#1856) |
| 8c41972786 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_14 | goat2_computer_use: P3-U G36 fix-forwards + slice 5f: Accept on the computer-use permission request decides no |
| 8c47cdcd9f | 2026-11-20 | CODE | REJECT:repo-specific | - | goat_14 | chore(chase): squash U41 SSH runtime install, onboarding trust and release mirror |
| 8c54592dcb | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_fleet_ui: R-E slice D2: Fleet Analysis tab (Paper M7a-W): telemetry header, Threads and Hosts with CPU s |
| 8c59f73519 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(server): terminal lock-order follow-ups for setup opens and waiting restarts (#3696) |
| 8c5b8d3b72 | 2026-03-05 | DOCS | REJECT:docs-only | - | goat_15 | readme and shit |
| 8c6b15c014 | 2026-10-23 | DUP | DUP | 49016e3cbc | patch-id | docs(devlog): context diet roadmap: #962, resident html_render, merge coupling, placement (#963) |
| 8c70b5df8e | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(server): threads approved for different apps use computer use at once (#1484) |
| 8c8ddec9b6 | 2026-11-20 | CODE | REJECT:repo-specific | - | goat_15 | fix(desktop): resolve SSH release mirrors after shell discovery |
| 8c9a4cd0f6 | 2026-11-29 | CODE | REJECT:ui-only | - | goat_15 | fix(web): sidebar review P2s on 9efb28c — launch groups through the lifted v1 useLaunchGroups (collapse on the |
| 8caa025335 | 2026-11-30 | CODE | REJECT:ui-only | - | goat_15 | goat2_thread_actions_regen_ui: P5-T web: the row menu Regenerate title is live (host regenerate_thread_title): |
| 8cae7f8a04 | 2026-11-09 | CODE | REJECT:repo-specific | - | goat_15 | fix(ssh): only the PowerShell child watches the server during the Windows listener wait (#2766) |
| 8cb2b3fcfe | 2026-02-19 | CODE | REJECT:repo-specific | - | goat_15 | fix force closing |
| 8cb360c68f | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_15 | docs(chase): next2 plan: coordinator answer of 09:12 UTC |
| 8cb485e35f | 2026-12-05 | CODE | NEW | appcontainer-missing-localappdata #72 | coordinator | goat2-host-screen: a Windows screen cell gets LOCALAPPDATA/TEMP/TMP inside its own AppContainer folder |
| 8cba4228f6 | 2026-10-19 | CODE | REJECT:ui-only | - | goat_15 | feat(web): Fleet telemetry console with live host analytics, loaded after the graph paints (#470) |
| 8cc9a6fa6b | 2026-06-22 | CODE | REJECT:no-windows-mechanism | - | goat_15 | [codex] Restore T3 Connect account controls (#3492) |
| 8ce9ca6435 | 2026-11-18 | CODE | REJECT:ui-only | - | goat_15 | fix(web): composer suggestions stay reachable in short windows |
| 8cea8b0c2d | 2026-11-29 | CODE | REJECT:ui-only | - | goat_15 | fix(web): G6 review on c1fb7cd — the inbox lists and never answers (structure/71, 70): v1 page frame and card  |
| 8d1d3017ea | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_15 | merge goat2_host_instance_lock: set_provider_instance refuses to change an existing instance s driver or (for  |
| 8d1d699f88 | 2026-04-23 | CODE | REJECT:refactor | - | goat_15 | Refactor provider model selections to option arrays (#2246) |
| 8d3f498140 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_mcp_coding: strengthen registry contract coverage |
| 8d426c6317 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_15 | device: physical iOS keep-awake, stream format, instant policy sync; Android keep-awake and resume; safer agen |
| 8d56149001 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_15 | docs(chase): finalize U36 lane record |
| 8d5b712de3 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(desktop): exclude opposite macOS pty prebuilds (#9240) |
| 8d6b2212de | 2026-11-19 | CODE | REJECT:repo-specific | - | goat_15 | fix(server): preserve checkout contents on automatic rollback |
| 8d703eb080 | 2026-11-20 | CODE | REJECT:test-only | - | goat_15 | test(providers): isolate synthetic process environments |
| 8d705b68e7 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_fix_macos_desktop_atomic_updater: desktop auto-updater: replace the running app in place and relaunch (m |
| 8d70acf6c8 | 2026-11-20 | CODE | REJECT:ui-only | - | goat_15 | fix(web): let font list shrink in short windows |
| 8d70b71b9e | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_p10_2245_gw_pen_seams: gateway Pen entitlement and seam ratchets (Opus APPROVE 925c354b58) |
| 8d7c644df3 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_15 | Deploy apps/marketing from b2901ae03a997f3b643ed3dafbff86fe20abe593 |
| 8d80b26f69 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_skills_2315_w2b_builtin_refs_cursor_and_skill_dirs: W2-B rich built-in skills/refs, Cursor resume prompt |
| 8d80c04df7 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_15 | P3-T fix: side chat tabs that arrive late go in number order |
| 8d8189e67d | 2026-09-09 | CODE | REJECT:ui-only | - | goat_15 | feat(web): zoom and pan expanded images (#10869) |
| 8dba2d6484 | 2026-04-16 | CODE | REJECT:no-windows-mechanism | - | goat_15 | Adopt Node-native TypeScript for desktop and server (#2098) |
| 8dbb71880b | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat: hand a launched thread's questions to the thread that launched it |
| 8dc07f199c | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | chore(mobile): upgrade to Expo SDK 58 and React Native 0.88 RC (#12045) |
| 8dc33db7df | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(desktop): the desktop on Windows reads Pen members from a pen child |
| 8dc46dbdb6 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_15 | docs(chase): record U46 expanded gate |
| 8dc9386f72 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_mcp_wtremove2: P5-M: worktree.remove fix-forward: refuse path aliases as v1 (WorktreeInventoryService.ts |
| 8dcb96314c | 2026-08-29 | CODE | REJECT:ui-only | - | goat_15 | revert(web): restore previous composer banners (#8733) |
| 8dcff9fd71 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_fleet_memory_pressure_os: lane doc (Linux cgroups, Windows research, model, fixtures, Windows and Linux  |
| 8dd107429e | 2026-02-15 | CODE | REJECT:ui-only | - | goat_15 | Prevent config refetches and tighten Windows platform detection |
| 8dd1787a4f | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(mobile): a thread read before its creation is delivered goes live once it is (#2009) |
| 8de0aa24d9 | 2026-08-10 | CODE | REJECT:refactor | - | goat_15 | perf(desktop): probe the Windows shell environment concurrently (#5878) |
| 8dfee38572 | 2026-10-11 | CODE | REJECT:repo-specific | - | goat_15 | fix(server): a directory no longer resolves as the resource monitor binary (#16838) |
| 8e00cbbf0d | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_no_pre_exec_ff_macproof: sandbox launcher and project script start follow-ups to f4d80bc6b49: the launch |
| 8e0d5e5e4d | 2026-10-16 | CODE | REJECT:refactor | - | goat_15 | refactor(server): resolve project and worktree folders in one place (#20449) |
| 8e0ee988be | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(server): desktop cursor scope respects window selectors (#1502) |
| 8e2212b4b9 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_screen_run_dispatch: P3-S slice 1d: screen cell app calls routed to the AppEngine port (host-minted targ |
| 8e2f736ae5 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(cua): add shared helper service, peer locks, provision parity, and cancellation-safe session lifecycle (W |
| 8e38845c0f | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(browser): refresh imported desktop browser profiles for chosen sites (#2263) |
| 8e44b840e7 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_15 | records(next2-pr-plan): coordinator 12:53:46 verbatim (two items join N14; next3 mobile row owed) |
| 8e4da37bcb | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_secrets: P3-V stage 1 fix-forward: sweep keeps unreadable entries and clears abandoned reservations (reg |
| 8e754be1a5 | 2026-10-25 | CODE | REJECT:ui-only | - | goat_15 | fix(server): a Linux window screenshot waits until the app has redrawn the whole window (#1390) |
| 8e7c6c0061 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_computer_use: P3-U G36 guide wiring: server.rs gives the computer use engine a PermissionGuide over the  |
| 8e887a57ac | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_15 | records(N3): the second dev merge d1177ac841 merged into the integration branch (#3519); cut outside authority |
| 8e94de6bca | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(desktop): the macOS helper never pictures GOAT itself, and states its parent trust boundary (#1509) |
| 8ea52c8f2f | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(antigravity): update managed runtime to 1.1.1 (#9509) |
| 8ebd2479cf | 2026-02-09 | CODE | REJECT:no-windows-mechanism | - | goat_15 | bring back electron (+ websocket/package changes) (#10) |
| 8ee94f94f6 | 2026-10-14 | CODE | NEW | openssh-session-job-kills-background #74 | coordinator | feat(ssh): run the remote server on Windows Git Bash hosts (#159) |
| 8ef478eb0a | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(server): avoid extra round trips for terminal output (#11407) |
| 8efa444670 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(cua): fix verdict classification and add Tier 2 refusal pass-through (W1-A) |
| 8efaaa17dc | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(cli): allow Antigravity in terminal triage (#31761) |
| 8efe5e1383 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_secrets: P3-V host secrets module, stage 1: secure-input store and origin-bound one-use refs (24 h), log |
| 8eff77f24e | 2026-12-05 | DUP | DUP | 18245df680 | patch-id | t31 goat2_cua_helper_parity@451656cadc4 (desk resolved: docs/backlog/P2.md ) |
| 8effa0edf4 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(security): scrub web URL token via replaceState and move desktop WS auth to Bearer header |
| 8f10c7af90 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(client-runtime): prefer newer completed compaction over stale liveUsage (#39024) |
| 8f14118a1f | 2026-12-04 | CODE | REJECT:test-only | - | goat_15 | P0-01.8 acp: red test, the ACP drivers (antigravity, grok, fx, acpRegistry) declare send_gate_support; acpRegi |
| 8f1ef8b9eb | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | perf(server): scan only appended transcript bytes for usage summaries (#9024) |
| 8f291ded4f | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_hot_w2_ports: PART_HOT Wave 2 W2-ports part 1 (mesh-independent), shared MCP model and router/core helpe |
| 8f2dc4c205 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_15 | records(next2-X1): 10:07:04 answer, host comment, server proof run, check:changed on the integration head |
| 8f3515572d | 2026-03-24 | CODE | REJECT:no-windows-mechanism | - | goat_15 | Surface context window usage in the UI (#1351) |
| 8f43ceda40 | 2026-10-11 | CODE | REJECT:ui-only | - | goat_15 | fix(web): thread details toggle no longer covers the thread title on Windows desktop (#16869) |
| 8f4488db55 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_15 | records(K10-review): the fresh review of 4fa174d23c, verbatim |
| 8f48cd6697 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(server): list canonical tool names; legacy names stay callable and report deprecation (#940) |
| 8f4fd8d832 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2(engines,host): unify secret redaction, deduplicate Rust utils & emit ACP mid-turn inline diffs |
| 8f54628626 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | chore(computer-use): pin Cua Driver 0.38.0-goat.18 (#2376) |
| 8f568c3cfd | 2026-11-15 | CODE | REJECT:test-only | - | goat_15 | test(opencode): move the Go usage limit tests beside usageLimits.ts |
| 8f72bea3e9 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(server): routed Codex and Claude show the OpenCodex pool, not their own login (#2015) |
| 8f75697b9e | 2026-10-05 | CODE | REJECT:ui-only | - | goat_15 | fix(web): bring back the live shimmer on work log rows (#16372) |
| 8f7765cc70 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_thread_actions: P5-T person delete: Host::delete_thread (v1 thread.delete, ThreadDeletion.ts: stops runn |
| 8f8dd9c729 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2(mcp-4): 1:1 provider MCP injection parity across all engines |
| 8f90b380f6 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(server): install preview runtimes from release archives (#11318) |
| 8fa2d4d94d | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_15 | records(N3): fork delta corrections fdc7452717 held for the next pull request; #3519 merges at d1177ac841 |
| 8faf031c2d | 2026-09-04 | CODE | REJECT:repo-specific | - | goat_15 | fix(web): respect case in POSIX file links (#9309) |
| 8fb068c498 | 2026-10-04 | CODE | REJECT:test-only | - | goat_15 | fix(server): registry test stubs no longer outlive the test run (#15457) |
| 8fc72daee4 | 2026-10-20 | CODE | REJECT:refactor | - | goat_15 | revert: fourteen unverified desktop fixes from the takeover campaign (#22222) |
| 8fe0d2e01c | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_15 | records(next3-K1): quote IV (iii) |
| 8feddd6687 | 2026-10-20 | CODE | REJECT:test-only | - | goat_15 | test(packages): prune low-value tests in packages (second pass) (#22593) |
| 8fee459714 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_15 | chore(chase): next2 CF1 record answers the existing test file question |
| 8ff1650ab2 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(pen): a waiter hears what a join that used its invite did, never expired (#3126) |
| 8ffd2020aa | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_push_host_doorbell: L5 Push Host Doorbell: additive phone_hello.push, pen-push/1 Ed25519 zero-knowledge  |
| 9002cd7a2a | 2026-11-23 | DUP | DUP | 2c5361d30f | patch-id | fix: proxied usage limits follow the hub's model routing and show on the thread card (#30778) |
| 9009368ad4 | 2026-11-29 | DUP | DUP | 609eedab7d | patch-id | fix(web): a refused write leaves a live terminal live |
| 9016b6e038 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_win_mcp_keys: every refusal of an existing keys store is recorded (final reopen) |
| 901b745f29 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(provider-acp-registry): a failed terminal sign-in shows what the login command printed (#39238) |
| 9027d62679 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | goat_15 | chore(desktop): use stable Clerk Electron release (#7602) |
| 9029c18b3f | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_15 | docs(chase): record U27 review r1 fixes |
| 903f05f2e7 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(server): workspace search keeps backslashes in POSIX file names (#35672) |
| 9051ed9c39 | 2026-09-18 | CODE | REJECT:ui-only | - | goat_15 | feat(web): open diff files from a right-click context menu (#11842) |
| 9055cb4d03 | 2026-11-23 | DUP | DUP | 438f2a1015 | patch-id | fix(server): preserve native history in busy Codex forks (#29239) |
| 905c3e48af | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_15 | docs(release): note GOAT 2 migration and document GOAT 1 manual release methodology |
| 9080abd136 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_p6_appearance: TS-only P6-A slice 1: Settings > Appearance imports VS Code color themes with GOAT 1's co |
| 9082a6446a | 2026-11-29 | DUP | DUP | 099ab452c9 | patch-id | goat2_mcp_coding: add signed operation handles |
| 908812124b | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_computer_use: P3-U slice 4a: v1 desktop engine pure parts ported line by line @916b5ccc1b2 (tree text, b |
| 909ba6ed2d | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_p0_send_gate_desk: PRD P0-01.8 (GOAT 1 #3973) engine half: goat2-engine-api SendGate/SendPermit/SendRefu |
| 90b011ebb3 | 2026-12-05 | CODE | REJECT:test-only | - | goat_15 | test(web): reproduce expanded disclosure across windows |
| 90dd8edc11 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(opencode): revoke inherited directory access on child downgrade |
| 90ea96c35f | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(ssh): a warm route to a remote environment opens no SSH connection per call (#2472) |
| 90ecbfa215 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | Create permission guide before opening settings |
| 90fe4a41e4 | 2026-12-07 | CODE | COVERED | spawn-npm-enoent-einval; pathext-bare-name-enoent | goat_15 | fix(windows): device toolchain finds npm.cmd and never a relative node.exe (WA-2) (#4165) |
| 910a7a6b51 | 2026-11-15 | CODE | REJECT:refactor | - | goat_15 | refactor(server): move the saved Antigravity account carry-over out of ProviderRegistry.ts |
| 9118b6d3e8 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(mobile): synchronize native permission registry access (#12482) |
| 911c6028b9 | 2026-11-18 | CODE | REJECT:product-feature | - | goat_15 | fix(desktop): convert dropped folders for the selected WSL backend |
| 912276bcd9 | 2026-09-04 | CODE | REJECT:test-only | - | goat_15 | test(server): run the Antigravity install harness for the host platform (#9574) |
| 9130d932f4 | 2026-09-14 | CODE | REJECT:ui-only | - | goat_15 | feat(web): add composer and PR number shortcuts (#11615) |
| 9131c1e7cb | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_15 | perf(server): skip compression for the desktop's local connection (#30832) |
| 913f708da2 | 2026-12-05 | DUP | DUP | 5dd75a1659 | patch-id | goat2_p6_fleet_usage@a4c4feaac02f onto train-31 stack (desk conflict resolution: crates/goat2-host-engines/src |
| 913fb0b42d | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_15 | Align the terminal drawer with host attach and input recovery |
| 914960c17a | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(desktop): AppImage updates keep their filename |
| 915cfebe61 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(server): one thread uses an app at a time; others get app_busy until its lease ends (D17) (#1679) |
| 9161986fc3 | 2026-11-29 | DUP | DUP | 8d3f498140 | patch-id | goat2_mcp_coding: strengthen registry contract coverage |
| 9167622a4e | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | goat_15 | chore: move implementation plans out of repository (#7665) |
| 916b5ccc1b | 2026-11-28 | CODE | NEW | native-realpath-removable-drive-enoent #68 | coordinator | fix(server): bring over upstream T3 server and shared fixes through 16858030aab (#4009) |
| 918c29835f | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(opencode): read usage limits from the connected server |
| 91a03e0747 | 2026-05-04 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(source-control): add Bitbucket & Azure Devops providers (#2473) |
| 91a6646efd | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | goat_15 | chore(deps): upgrade Effect to 4.0.2 (#17571) |
| 91c5c631f7 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_15 | docs(chase): record U32 review round 2 fixes |
| 91cd91c087 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(release): publish npx t3 as a launcher over per-platform executable packages (#11607) |
| 91d310d663 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(desktop): computer use rechecks itself after a restart, wake or update (#2046) |
| 91e1eb9828 | 2026-11-30 | DUP | DUP | 15a09e1d96 | patch-id | goat2_mcp_coding: no search in a workspace that holds the data folder or sits in its private part |
| 91e53e501c | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(server): report the Grok account email so usage limits merge across environments (#12588) |
| 91e93a25ae | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(usage): show one Antigravity account once, not once per machine (#19207) |
| 91ee983713 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_15 | docs(release): D-10 comments state the policy, not a private repository (#2012) |
| 91f67a0f56 | 2026-11-16 | CODE | REJECT:refactor | - | goat_15 | refactor(server): move the server activity reads out of ProjectionStore.ts verbatim |
| 9214a8dd54 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_15 | docs(chase): update U36 resume evidence |
| 921cb3c8bc | 2026-09-30 | CODE | REJECT:ui-only | - | goat_15 | feat(web): restart the agent session from cmd+k to load new skills and plugins (#14542) |
| 922bd69225 | 2026-09-02 | CODE | REJECT:refactor | - | goat_15 | refactor(media): unify file and media previews across clients (#9253) |
| 9234a210a1 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2(engine,host,contracts): address R1 review P1/P2/P3 findings (federated search host identity & switch, cr |
| 9237a41c57 | 2026-11-14 | CODE | REJECT:test-only | - | goat_15 | test(shared): remove redundant and impossible credit cases |
| 9252d009d7 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(provider): a deleted server working directory is reported as a working directory failure again (#2531) |
| 925381ea3e | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_15 | Add screen run request contract and MCP readiness tool |
| 9260c1e465 | 2026-12-04 | CODE | NEW | msys-path-to-native-process #71 | coordinator | goat2_win_join_desk: Windows build/package fixes: win_sandbox JOB_OBJECT_UILIMIT_ALL as OR of 8 flags, clone_f |
| 92819c6d22 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_15 | records(next2-X1): lane=all run 44073635721 concluded success |
| 92912678c2 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_15 | Show routine modes and missed firings |
| 9297cf0647 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(screen): fence failed relay sinks and retire closed owners |
| 929b578ada | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_15 | review(R1): allow minos 13.5 for upstream macOS server node, fix ELF SHT_NOBITS, harden clone.rs pipe2/EINTR |
| 929f7e6479 | 2026-09-01 | CODE | REJECT:repo-specific | - | goat_15 | fix(shared): preserve Windows shell PATH priority (#8748) |
| 92a3362503 | 2026-10-16 | MERGE | REJECT:no-windows-mechanism | - | goat_15 | merge: refresh agent surface registry with dev handoffs |
| 92a6b4307f | 2026-10-20 | CODE | REJECT:ui-only | - | goat_15 | fix(web): usage limits show one account popover at a time (#18076) |
| 92af568de1 | 2026-12-07 | CODE | REJECT:refactor | - | goat_15 | refactor(phone): convert goat2-phone to zero-private-dep UDS sidecar client and SHA-256 provisioner |
| 92c1131a1c | 2026-11-20 | CODE | REJECT:refactor | - | goat_15 | refactor(claude): move usage limit description |
| 92f0230d4e | 2026-12-05 | CODE | REJECT:test-only | - | goat_15 | goat2_win_codex_npm: Windows on-disk tests compare paths case-insensitively (the hit is spelled as PATHEXT lis |
| 92f09a568b | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_15 | chore(chase): open card 10.026 for the next PR of cycle 261114 |
| 9316545d59 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_mcp_coding: add signed operation handles |
| 9333509c91 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(client-runtime): reconnects back off with jitter and keep healthy sockets (#14897) |
| 9334bba1c1 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(acp): use authenticated HTTP MCP for capable Command Code agents |
| 9343851e3e | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(web,desktop,mobile,client-runtime): bring over upstream T3 client fixes through ed721f7fb86 (#4035) |
| 93464e4ee7 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_15 | next3 K5: nits read by the coordinator; CI dispatched; wording note |
| 9347f86582 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_mcp_metafix: P5-M: goat_call lists v1's 26 common signatures (registered ones, in v1 order); catalog loa |
| 93575905ea | 2026-11-18 | CODE | REJECT:ui-only | - | goat_15 | perf(sidebar): avoid full git status for branch labels (#32947) |
| 935c5b6074 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(hub): join, leave and repair devices through ocx (#723) |
| 935ca543cd | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(screen): window open and close inputs confirm from the authoritative window list, and a running app is nev |
| 9375c77970 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(release): preserve updates from npm-based services (#11732) |
| 93809db573 | 2026-12-02 | CODE | REJECT:ui-only | - | goat_15 | goat2(web): composer host search, /status sheet & context recovery banner |
| 93a07067dd | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_live_visuals_host: visuals.allowCdn contract, progressive CSS @layer bootstrap, streaming tabs, and prom |
| 93a0d86ae0 | 2026-11-18 | CODE | REJECT:refactor | - | goat_15 | refactor(contracts): move the snapshot shortcut schemas out of settings.ts |
| 93a6d2e3b8 | 2026-12-05 | CODE | REJECT:test-only | - | goat_15 | goat2-engine-codex: Windows tests and clippy green (test home via HOME then USERPROFILE; unreadable-config pro |
| 93b0f4c2e8 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2(web): remove confirmed dead lifted v1 files, Machines cloud stub & lower ratchets |
| 93beeb8498 | 2026-11-20 | CODE | REJECT:repo-specific | - | goat_15 | fix(antigravity): accept UTF-16 text attachments with a BOM (#39456) |
| 93cd909d8c | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_15 | docs(chase): complete U50 lane record |
| 93d5cd32d1 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(build): bundle self-check judges only the packaged tree, not the temp directory (#992) |
| 93ea95cf41 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(server): Muse turns stopped by the subscription quota are Limited, not failed (#18266) |
| 93fd972108 | 2026-06-19 | CODE | REJECT:refactor | - | goat_15 | [codex] Refactor desktop window and update Effect services (#3202) |
| 9403429a7a | 2026-03-25 | CODE | REJECT:no-windows-mechanism | - | goat_15 | Make server settings authoritative for runtime behavior (#1421) |
| 9404757f31 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_15 | records(next2-X1): goat-ci-scope.cjs is a both-sides file at the final dev merge |
| 940e8233c2 | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(claude): surface usage-limit pauses in the thread (#7165) |
| 94113ec91e | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat: structured thread run results and standing instructions for launched threads (#93) |
| 9411cf34f2 | 2026-11-30 | CODE | REJECT:ui-only | - | goat_15 | goat2_neon_w3_projects_sidebar_bots_ui: Wave 3-2: GeneralSettingsScreen host-backed fields (newWorktreesStartF |
| 941fdda267 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_hot_w2_service_desk: W2-service: service/ (+fixtures), config.rs, update.rs, ssh/ moved into goat2-host- |
| 9426cd8b33 | 2026-11-01 | CODE | REJECT:refactor | - | goat_15 | refactor(cua): keep screen fence within file budget |
| 9446663564 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_desktop_permguide2: G6 S11: permission guide controller validates before replacing (a refused request ke |
| 9453d5a50a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_p7_host_events S1: bot tools; narrowing them stops the bot's work (tools_changed) and retires its sessio |
| 947a5eb495 | 2026-10-14 | CODE | REJECT:test-only | - | goat_15 | test(server): fence symlink edits on watcher readiness |
| 947c3b2f30 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_15 | P3-B automation port contract, review FAIL on 937f254 fixed: protected numbers masked in typed values and digi |
| 948b5831de | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_15 | docs(chase): next2 plan: coordinator answers 10:39 to 11:27 UTC; the 85 carried rows' verdicts (next3 groups K |
| 9494dbaff6 | 2026-10-18 | CODE | REF | atomic-rename-loses-to-scanner #76 | coordinator | fix(shared): Windows saves no longer fail while a scanner holds the file (#21062) |
| 9497cecf16 | 2026-12-05 | CODE | REJECT:product-feature | - | goat_15 | t31 goat2_win_code_mode_probe@19fdc656003 (desk resolved: Cargo.toml ) |
| 9499cc850b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_win_mcp_keys: refused Windows keys store says only how to reset it (decision (b) after R2) |
| 94b91eda88 | 2026-10-16 | CODE | REJECT:test-only | - | goat_15 | test(web): verify memory scope avoids thread subscriptions |
| 94ba58b183 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(claude): show full mid-turn messages to the user |
| 94bce7f124 | 2026-10-21 | CODE | REJECT:refactor | - | goat_15 | refactor(web): composer mode controls and footer actions live in ComposerFooterControls (#22720) |
| 94cc703ccd | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(server): Xcode git and GNOME version probes no longer block the server (#1937) |
| 94d21bc7ab | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_15 | Reoffer registry wakes at new cycle boundaries |
| 9514279a23 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_host_fixes_usage: engine-api EngineEvent::ProviderUsage (session-level rate limits; lanes B, C, E agreed |
| 952921f39a | 2026-10-18 | CODE | REJECT:repo-specific | - | goat_15 | fix(tailscale): a slow tailscale status no longer hides Tailscale in Settings (#21057) |
| 953b46d1c9 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(screen): screen turns point every provider at the screen-code guide, which now carries the people and OS r |
| 953edeec9d | 2026-10-10 | CODE | COVERED | canonicalize-verbatim-path | goat_15 | fix(server): Muse turns no longer fail on Windows (#17163) |
| 9547cf2463 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(server): one disconnecting client no longer blocks every reconnect (#5572) |
| 954d304b9f | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(cua): say how to recover an Accessibility switch that shows on but is refused |
| 95518e4be9 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(fleet,host): address independent review r1 P1/P2/P3 findings |
| 95528400a5 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(pen): a resumed pen leave keeps the service of a node joined before it decided (#2944) |
| 955374ec4a | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_15 | records(next2-X1): coordinator answers 09:12 and 09:22, probe 2, wrapper proposal |
| 95575e178e | 2026-10-15 | MERGE | REJECT:no-windows-mechanism | - | goat_15 | Merge pull request #251 from goat-si/codex/synara-popups |
| 95657722e3 | 2026-12-05 | DUP | DUP | 22ff9e3713 | patch-id | goat2_checkpoint_deleted_thread_r0: goat2_checkpoint_deleted_thread_r0: checkpoint index/revert writes go thro |
| 956af3edec | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_15 | fix(screen): a stored app target survives rebinding its window, and stale targets say how to bind again (#2358 |
| 957254a175 | 2026-10-26 | CODE | REJECT:ui-only | - | goat_15 | fix(cua): desktop previews show the agent's window instead of No preview |
| 958679ba5b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_15 | goat2_p1_providers_s1: P1-02.1..02.7: ACP edit alias precedence (v1 #4041), Antigravity oversized full-file di |
| 9590bef189 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_15 | feat(preview): agents stop a loading page with goat_preview_stop |
| 959bb778fe | 2026-12-06 | CODE | COVERED | canonicalize-verbatim-path | goat_15 | goat2_win_forge_fetch: Windows forge, one squash with its test base goat2_win_forge_acp_tests@00bb52495e: the  |
| 95a6d00439 | 2026-12-03 | CODE | REJECT:refactor | - | goat_15 | style(memory): iterate ONNX windows without index loops |
| 95b09ccf01 | 2026-12-07 | CODE | COVERED | kill-hits-one-pid-or-the-whole-tree | goat_15 | fix(windows): stopping a provider or package install ends its whole process tree |
| 95b618a102 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_16 | chore(chase): record N11b 24e0d39ad7 merged into chase/t3-261114-next at e0392ed8a9, follow-up ready at fb8564 |
| 95bc6ed3f2 | 2026-12-05 | CODE | REJECT:release-ci | - | goat_16 | chore(governance,ci): port opencodex CI compression and contributor attribution rules |
| 95c0c81755 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_16 | forge: bind re-run to the pull request's own failed checks (review fixes) |
| 95c85acbb9 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_neon_pen2_remote_dispatch: land Bridge #2 remote thread dispatch over Pen 2 (/mesh/rpc, thread.launch, t |
| 95d19f5300 | 2026-11-13 | CODE | REJECT:product-feature | - | goat_16 | feat(ssh): an existing-only connection attaches to or starts the GOAT a host already has and never installs, u |
| 96327bdfc7 | 2026-12-06 | CODE | REJECT:product-feature | - | goat_16 | goat2_push_pen_relay: Go-only pen relay background push Phase 1: APNs HTTP/2 + FCM v1 doorbell (signed registe |
| 963cea968f | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_16 | records(N4): fix round after the C4 review of 957cea501d, lane head 349e167a32 |
| 963f34eb2c | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_cq_1000_remote_thread_context: an @-mentioned thread on another Mac is resolved on that Mac |
| 96434d9524 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_terminal_clear_restart: P3-T D2a terminal_clear (v1 Manager.ts clear): owned terminal's bounded history  |
| 964defbc29 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(cua): add action outcome safety classifier and desktop session lock guard (#1756) |
| 965f33272d | 2026-11-02 | CODE | REJECT:product-feature | - | goat_16 | feat(server): discover live browsers through DevToolsActivePort (#2403) |
| 9669b6adaa | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_16 | records(K7): section I quoted, fix round notes, gate, rules of 00:35 and 00:45 |
| 9686cd9afe | 2026-09-16 | CODE | REJECT:ui-only | - | goat_16 | feat(web): choose themes from chat with color previews (#12143) |
| 96879581b7 | 2026-11-20 | CODE | REJECT:repo-specific | - | goat_16 | fix(shared): preserve Windows paths with ampersands |
| 9688e74112 | 2026-10-14 | CODE | REJECT:test-only | - | goat_16 | fix(ssh): SSH launch no longer picks a port another server answers on (#19372) |
| 968ac2e82b | 2026-10-10 | DOCS | REJECT:docs-only | - | goat_16 | docs: add Scoop as Windows installation method (#10509) |
| 9695d8ac77 | 2026-11-18 | CODE | REJECT:refactor | - | goat_16 | refactor(web): move threadPullRequestPanelTarget to its own module |
| 96b6626172 | 2026-11-17 | CODE | REJECT:refactor | - | goat_16 | refactor(server): move storageCleanupActivityAt into storageCleanupRetention.ts |
| 96c057a36d | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(mobile): nested code blocks no longer overlap the next message on Android |
| 96c2f85521 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(screen): add screen skill references |
| 96c4bfa0a2 | 2026-09-22 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(providers): check remote compatibility ranges (#13130) |
| 96e1e3db5e | 2026-03-09 | CODE | REJECT:ui-only | - | goat_16 | feat(marketing): add platform detection for download button (#558) |
| 96fc241e23 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_16 | test(server): Claude npm installs read latest from npm outdated |
| 9713d14772 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_16 | perf(mobile,server,client-runtime): zero-freeze tab navigation, per-peer isolation, and fast Usage/HostStatus  |
| 972772432e | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_16 | web: fix bell/rail/projects regressions, timeline follow, and add secrets & routines settings |
| 972a418983 | 2026-12-07 | CODE | COVERED | detached-child-console-windows; scheduled-console-host-allocates-console | goat_16 | fix(windows): prevent background terminal windows (#4136) |
| 973c389cda | 2026-11-07 | CODE | REJECT:repo-specific | - | goat_16 | feat(server): clients can read GOAT Bot's notes |
| 976317a180 | 2026-11-14 | CODE | REJECT:repo-specific | - | goat_16 | fix(scripts): worktree setup no longer downloads Node or vite-plus through npx (#3186) |
| 97726c6040 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_16 | docs(chase): append U01 rulings and final verification |
| 978a1f96ef | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_neon_w7_v1_typography: feat(web): Settings › Appearance verbatim GOAT 1 v1-lift TypographySettings and F |
| 9799b42dcd | 2026-02-17 | CODE | REJECT:no-windows-mechanism | - | goat_16 | Address PR review feedback for scripts/keybindings handling |
| 979e4eda79 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_16 | test(acp): preserve carried permission and MCP bridge cases |
| 97ce8aa955 | 2026-11-03 | CODE | REJECT:refactor | - | goat_16 | wip: handoff refactor/guard-error-emitters-server from jun's MacBook Pro (uncommitted work + plan docs; do not |
| 97d477ebef | 2026-12-05 | CODE | REJECT:product-feature | - | goat_16 | goat2_ssh_connect_host_desk2: Add a machine over SSH end to end: contracts ssh_hosts_list / ssh_connect / ssh_ |
| 97d5e18e08 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(voice): add desktop streaming dictation bar and mobile remote transcription fallback (#1811) |
| 97d9d39d56 | 2026-12-05 | CODE | REJECT:product-feature | - | goat_16 | Split Debian verification and drain archive streams |
| 97f3444175 | 2026-11-15 | CODE | REJECT:refactor | - | goat_16 | refactor(server): move workspace RPC failure contexts out of ws.ts |
| 97f58b803a | 2026-12-06 | CODE | REJECT:product-feature | - | goat_16 | Avoid idle Windows memory polling |
| 980aedf5e8 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(acp): a process exiting during teardown no longer poisons the session |
| 980f163058 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_mesh_alerts: R-D contract: FleetSnapshot.alerts (host-raised fleet alerts, identity), FleetAlert.holder, |
| 981896505f | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_16 | W2-device: move device/ to goat2-host-device (pure rename) and leave the facade shim |
| 9827765212 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(mobile): show complete unwrapped diff lines containing tabs (#14605) |
| 982b2f9cb3 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_timeline_render: P3-R slice 3: rowsFilter on v1 MessagesTimeline (owner exception 2026-11-30, decision 2 |
| 9835304ca7 | 2026-11-17 | CODE | REJECT:release-ci | - | goat_16 | fix(desktop): Windows packaging accepts the server's 67 prepared bytecode files (#3662) |
| 9862cbc94e | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_16 | records(next2-N9a): the lane coordinator's 12:14 CI rule, verbatim |
| 9863c91c14 | 2026-10-28 | CODE | REJECT:release-ci | - | goat_16 | Deploy apps/marketing from 687fd20582fc9b872141cc198b7515011b7a44d7 |
| 986ad1b27e | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(server): bound concurrent Git status refresh workers |
| 987b7ab6d3 | 2026-11-14 | CODE | COVERED | npm-global-install-is-only-shims | goat_16 | chore(chase): port 23 upstream CLI, service and device fixes through 93cbca3fcbd (#3234) |
| 987d06484d | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_l1_files_thread_guard: workspace file read, write, list, search and asset frames carry the thread (and i |
| 98955a360a | 2026-11-12 | CODE | REJECT:product-feature | - | goat_16 | feat(server): one approval moves a hub Child to another alias of the same machine (#3015) |
| 98b322efe3 | 2026-10-24 | CODE | REJECT:product-feature | - | goat_16 | feat(client): model computer use onboarding and platform parity |
| 98b357b7a2 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_deflake_host_batch_1207: deflake host restarts and managed worktree identity: start_inner waits for a he |
| 98b3c41bc4 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(server): a hung network mount no longer freezes the server when it spawns a process (port of upstream 65e4 |
| 98bd42748b | 2026-10-28 | CODE | REJECT:release-ci | - | goat_16 | chore(computer-use): pin Cua Driver 0.38.0-goat.5 (#2002) |
| 98d3868d54 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(server): preserve line breaks in repository identity paths (#38114) |
| 98e03ea74e | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(web): address round-1 review findings for IPC error propagation, bot ownership invalidation, activity leas |
| 98e1ab928d | 2026-12-03 | DUP | DUP | 75916732af | patch-id | Honor Windows launch environment key casing |
| 98e7aea851 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_16 | records(SF1): narrow review of the fix round 410daab8e6 (APPROVE WITH NITS) and the reviewer probe (copied fro |
| 98eaec2742 | 2026-11-17 | CODE | REJECT:refactor | - | goat_16 | refactor(web): move StatsGrid out of DiagnosticsSettings, verbatim |
| 98efe24ef4 | 2026-12-05 | CODE | COVERED-NOT-CITED | unlink-while-open-ebusy (REF dropped on verification: Store locking and partial recovery do not establish open | coordinator | goat2_win_store_write_gate: thread store write gate (tail repair, segment recovery, compaction, restore, appen |
| 98fd9764ad | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(server): configurable usage history retention |
| 98ff572b9c | 2026-12-05 | CODE | REJECT:release-ci | - | goat_16 | chore(computer-use): pin Cua Driver 0.73.1-goat.2 (#4103) |
| 990e30d4ac | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(opencode): deduplicate usage across native forks |
| 991526383f | 2026-09-08 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(desktop): refresh macOS installer with aurora artwork (#10632) |
| 99159c596d | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(web): v1 right panel tab frame in thread mode (P3-W) |
| 99209c7ffa | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(server): Expo credentials, EAS Simulator API, and EAS project lookup (#21843) |
| 9933d1d9d7 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(web,mobile): Usage Limits separates hub pools from direct logins and names every account (#2145) |
| 995440208b | 2026-11-01 | CODE | REJECT:release-ci | - | goat_16 | chore(computer-use): the driver fork is now goat-si/goat-cu (#2370) |
| 9983c86390 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(opencode): refresh resumed child permissions before prompting |
| 9988551ea1 | 2026-11-26 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(web,mobile): relay tracing needs an explicit opt-in; list network use that is not telemetry (#3930) |
| 99961402bf | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_16 | docs(chase): record upstream lane U89 |
| 99978c313d | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_16 | test(server): move the MCP toolkit test's deterministic adapter into a testkit verbatim |
| 99a031e065 | 2026-11-08 | CODE | REJECT:release-ci | - | goat_16 | Deploy apps/marketing from 12d329ea9b82beae30e188cc7f4f207415ad3eb1 |
| 99adc89570 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(web): thread title bar from v1 (owner) — sidebar toggle, back, forward, GOAT logo (v1 SidebarTrigger / Hi |
| 99b9d7eb14 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_mobile_p0_native_path_desk: Mobile PRD Phase 0a: pathrace relay head start 100 ms (0 after a relay won), |
| 99e11d7480 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(client-runtime): server updates stop waiting 32 minutes when the host returns without this update's outcom |
| 99e1ed3ffe | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_p0_cua_privacy: P0-01.7 (GOAT 1 #3935): screen.app() refuses input aimed at a browser's web content or a |
| 99e7bf20e7 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_p6_i18n_web: TS-only: GOAT 2 web catalogs in GOAT 1's 9 languages (de, es, fr, ja, pt-BR, ru, zh added,  |
| 99efaeab58 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | goat_16 | perf(observability): stop writing empty spans on spawns, projected events, and idle polls (#13756) |
| 9a0766b023 | 2026-10-09 | CODE | REJECT:refactor | - | goat_16 | refactor(usage): Antigravity usage is a reader on its driver (#17579) |
| 9a0844c541 | 2026-11-17 | CODE | REJECT:refactor | - | goat_16 | refactor(server): move RemoteDispatchCoordinator's service shape into its own file |
| 9a11c8483b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2-host-worktree lease_registry R1: wait_until_dead returns instead of panicking, so the release thread is  |
| 9a2e6f62a0 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_16 | records(N4): coordinator 16:16:28 part 3 verbatim (N4c lane-all run cancelled) |
| 9a305e95e5 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(ci): resolve AcpRegistrySupport lock cleanup and mobile RN mock |
| 9a3070bcf0 | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(web): improve terminal scrollback navigation and snapshots (#17091) |
| 9a31852ee0 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_onboarding_popup: TS-only Part 10 first-run popup O1-O7 + O5 provider step: default provider empty on a  |
| 9a3330d9b0 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(web): needs-you dock review — runless requests use their own item; a request whose item is not loaded fail |
| 9a5576ceec | 2026-11-03 | CODE | REJECT:test-only | - | goat_16 | test(server): make the long-path cursor test portable (#2493) |
| 9a5ed4ce9d | 2026-12-05 | DUP | DUP | 39085494c6 | patch-id | goat2_timeline_media_fix: goat2_timeline_media_fix: the chat timeline serves thread-owned offloaded media path |
| 9a9fd2e3ed | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(pi): queue turn-start prompts when native work is running (#18639) |
| 9aa3932b84 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(antigravity): keep truncated command text valid Unicode (#39697) |
| 9aab815f64 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(pen): raise session/delivery/relay caps, wire relay flags, and allowlist Oracle relay |
| 9ab56bf7b0 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2(desktop,web): target active Computer Use helper in macOS permission guide & auto-close on grant |
| 9ac51c1931 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(mobile): prepare Photos copies off the main thread |
| 9ac9072e5f | 2026-12-05 | DUP | DUP | 0ca32e4e72 | patch-id | feat(device): Android cross-platform host, USB/Wi-Fi ADB, safety guards, and 3-tier Hands-Free QuickStart |
| 9ae2a4670d | 2026-10-14 | CODE | REJECT:repo-specific | - | goat_16 | feat(server): fall back to the default worktree folder when the configured one is unavailable (#189) |
| 9af5139f59 | 2026-09-04 | CODE | REF | async-child-holds-dir-after-stop #76 | coordinator | test(server): keep provider fixture directories host-portable (#9572) |
| 9af9fd4f26 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_ui_prepfail2: cc-02 P3s on the failed-preparation fix: a bot whose workspace preparation failed reads id |
| 9afde1c6db | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(pi): include native sessions in usage reports (#17848) |
| 9b046feb1e | 2026-02-21 | CODE | REJECT:no-windows-mechanism | - | goat_16 | more effect: sqlschema |
| 9b150f791b | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_16 | Add new GitHub user 'bompus' to VOUCHED.td |
| 9b1a5293c9 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_cua_helper_parity: goat2_cua_helper_parity: computer use takes GOAT 2's own helper first and refuses old |
| 9b3dbada17 | 2026-02-27 | CODE | REJECT:no-windows-mechanism | - | goat_16 | Integrate Claude agent SDK into server provider adapter |
| 9b43123ba2 | 2026-06-11 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(preview): port browser preview to current main |
| 9b447df2d8 | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_16 | merge goat2_terminal: terminal drawer header toggle + drawer <-> right-panel tab move (P3-T): v1 Toggle termin |
| 9b4dd13621 | 2026-10-12 | DOCS | REJECT:docs-only | - | goat_16 | docs(devlog): record #12 delegated tasks cycles and fork delta area |
| 9b604bcae1 | 2026-05-05 | CODE | REJECT:repo-specific | - | goat_16 | provider update advisories (#2312) |
| 9b9bdba171 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_16 | records(M3): iOS session, rulings 23:45 and 23:58, merge and checks, READY |
| 9ba45c6a16 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(cm-6): add @Browser/@Computer capability chips, code-mode SKILL.md, and dynamic mid-thread skill injectio |
| 9babe2fe28 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_16 | docs(chase): next2 plan: coordinator answers 09:28 to 10:29 UTC (runner host, CF1 merged at bd3901fca9, S4 #35 |
| 9babe5ae6c | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2(web): UX-PART3-5-POLISH Batch 1 (Changes/Files/PR, Agents/Storage, Side-Chat/Sidebar) |
| 9bc2ea422a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_spawn_cloexec_s10_kit: macOS CLOEXEC spawn leak slice 10: goat2-host-kit staging ACL tools and keep-awak |
| 9bca3adc80 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_neon_w4_usage_helper_ui: Wave 4-1 Slice B: wire HelperFactory::probe_instance_full & provider_usage brid |
| 9be9e25e8c | 2026-11-18 | CODE | REJECT:repo-specific | - | goat_16 | feat(web): show app bundle icons and open local apps from Markdown |
| 9c1dfb1643 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(web): registry agents get v1 instance ids (acpRegistry_<name slug>, _2 while taken, caseless), never acp-< |
| 9c382f510d | 2026-11-17 | CODE | REJECT:refactor | - | goat_16 | refactor(web): move CodexArtifactTemplateCard out of ChatMarkdown, verbatim |
| 9c4c99ff30 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_p6_appearance: TS-only P6-A slice 2: Settings > Appearance Community themes row searches Open VSX and in |
| 9c532b9d14 | 2026-11-07 | CODE | REJECT:ui-only | - | goat_16 | fix(desktop): allow smaller tiled windows |
| 9c54a0d38a | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_bot_runtime_inbox_p3: P2-E decision.list guide names the unreadable field (cc-03 P3 on inbox_errors); li |
| 9c64f12ea0 | 2026-04-17 | CODE | REJECT:product-feature | - | goat_16 | Add ACP support with Cursor provider (#1355) |
| 9c88cb671b | 2026-10-14 | CODE | REJECT:repo-specific | - | goat_16 | fix(claude): allow memory generation after local policy inspection |
| 9c96af9cb5 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(cua): retain terminal cause in remaining reply paths |
| 9ca2f15c3b | 2026-11-29 | DUP | DUP | 55179533b0 | patch-id | fix(host): terminal ownership holds after attach; review round 1 |
| 9ca6d211fa | 2026-11-19 | CODE | REJECT:repo-specific | - | goat_16 | fix(usage): assign WSL copies to the canonical source |
| 9caddbdec0 | 2026-11-11 | CODE | REJECT:repo-specific | - | goat_16 | chore(chase): port 19 upstream web and desktop fixes through fa2f4ff2a2 (#2839) |
| 9cb37b23f7 | 2026-11-14 | DUP | DUP | 46111454e8 | patch-id | fix(desktop): check home ownership before starting backend |
| 9cb40178a5 | 2026-09-04 | CODE | REJECT:repo-specific | - | goat_16 | fix(cli): resolve projects with missing workspace directories (#9885) |
| 9cbdd2fcf2 | 2026-10-15 | CODE | REJECT:repo-specific | - | goat_16 | fix(server): prepare private state directories for memory import |
| 9cc57680cb | 2026-10-10 | CODE | REJECT:product-feature | - | goat_16 | perf(server): run Git for Windows' real git.exe, not its launcher (#17707) |
| 9cc7603508 | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(shared): shortened agent paths like /tmp/... no longer become broken file chips (#30762) |
| 9ccb7d5d0e | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_16 | records(next2-pr-plan): coordinator 13:41:48 verbatim; next3 notes owed |
| 9cce509013 | 2026-02-17 | CODE | REJECT:no-windows-mechanism | - | goat_16 | Add VS Code file icons and tighten workspace entry filtering |
| 9cce85520b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_browser_preview_mask_failclosed: TS-only: browser cards fail closed with no stored state: a window shows |
| 9ccf28ca05 | 2026-10-28 | CODE | COVERED | kill-hits-one-pid-or-the-whole-tree | goat_16 | fix(server): stuck helper processes are force-killed instead of blocking recovery  (#1974) |
| 9ccfd9dfef | 2026-07-28 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(desktop): allow updater-controlled relaunch (#4721) |
| 9cd69936a7 | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(ssh): SSH runtimes stay reachable, adopt lost ownership, and prune on macOS (#683) |
| 9cddb97a31 | 2026-11-07 | CODE | REJECT:release-ci | - | goat_16 | Deploy apps/marketing from 15523029d1d4a2fa9b8a7c108df17a92488947c9 |
| 9cea8eab97 | 2026-12-05 | CODE | REJECT:product-feature | - | goat_16 | goat2-host-service ssh: Windows takes ssh/scp only from the OS system folder (GetSystemDirectoryW, never Syste |
| 9ceaf5c361 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(contracts): first cut of goat2-contracts types |
| 9cfd084377 | 2026-12-06 | DUP | DUP | e4453facd5 | patch-id | goat2_release_gh_fallback: release: fetch-cua-driver.sh works on runners without gh (Nightly .4 run 4756987720 |
| 9d029a1df2 | 2026-10-05 | CODE | COVERED | spawn-npm-enoent-einval | goat_16 | feat(acp): support local provider commands (#16021) |
| 9d0f2fc212 | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(ssh): surface a failed remote t3 install instead of a silent 0-byte server.log (#5132) |
| 9d24627dbc | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_16 | Add pull request write wire contracts |
| 9d2c2cae37 | 2026-03-09 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(web): polyfill crypto.randomUUID for non-secure HTTP contexts |
| 9d345fa957 | 2026-09-07 | CODE | REJECT:release-ci | - | goat_16 | chore(refs): sync Alchemy reference to beta.76 (#10654) |
| 9d37699aad | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_deskA_train31b: train 31b (desk-assembled on goat2 after 31a; conflicts resolved by desk subagents G1/G2 |
| 9d3b9ee76e | 2026-11-16 | CODE | REJECT:refactor | - | goat_16 | refactor(server): move commit message helpers out of GitManager verbatim |
| 9d3bfb5d0f | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_16 | goat2_trailer_preservation: preserve squash co-author trailers; review PASS 5ffa473a0d8 (squash of goat2_trail |
| 9d4bb550a6 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(mobile): scale inline pills with Dynamic Type (#11792) |
| 9d864fb671 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(web): isolated browser tab cards stream from the server instead of showing an empty webview box (#2152) |
| 9d87b1b5fa | 2026-11-06 | CODE | REJECT:repo-specific | - | goat_16 | feat(notes): hide the notes list and embed images, video, files and links (#2563) |
| 9d94941ba8 | 2026-12-06 | DOCS | REJECT:docs-only | - | goat_16 | goat2_chat_media_parity: docs-only: Chat media parity inventory, gap table, lane boundaries, and slice roadmap |
| 9d9c781cb4 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(cua): preserve window evidence on late cutoff |
| 9da430c828 | 2026-06-04 | CODE | REJECT:no-windows-mechanism | - | goat_16 | Refactor recoverable Effect fallbacks to orElseSucceed (#2968) |
| 9da8b9dc98 | 2026-12-04 | CODE | REJECT:release-ci | - | goat_16 | no-pre-exec R3-a: gate the Computer Use helper command at compile time (coordinator P1-a: Windows build) |
| 9daf38741b | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_ui_cmd_tail: command output tail, web store side (E2 goat2_host_fixes_cmdtail): text_append replace sets |
| 9dcea2f01f | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_16 | Identify volumes for disk pressure readings |
| 9dd08c128d | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_16 | docs(agent-surface): goat_eval measurement task set and runner skeleton (#800) |
| 9dd425b223 | 2026-07-30 | CODE | REJECT:docs-only | - | goat_16 | docs: split user and maintainer docs, fix 100+ stale claims (#4807) |
| 9decaf8bcf | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_perf_renderer: PERF-P0-04/05 renderer: threads screen at 140 cards/11 running: no root cards subscriptio |
| 9df6fa1181 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_mesh_hello: R-D contract: HostFrame::MeshHello (first frame of every peer stream: R-C1 MeshHello + the s |
| 9dfc055e31 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(web): W8 Settings > Storage mounting P5-U2 WorktreeSettingsSection, DiskUsageSection, WorktreeCleanupPrev |
| 9e02a2f582 | 2026-11-04 | DOCS | REJECT:docs-only | - | goat_16 | pr-assets: #2528 attached.png, no-permission.png, picker-windows.png, picker-protected.png |
| 9e16c4ef05 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(cursor): use the same Task alignment in every saved window |
| 9e1fb459a9 | 2026-09-04 | DOCS | REJECT:docs-only | - | goat_16 | docs: focus user guides on features and workflows (#9756) |
| 9e29c9d728 | 2026-03-21 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat: added configurable base directory. (#826) |
| 9e362238e4 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_16 | C5-27 review P2/P3: the demo host refuses a runId read with not_available like the real host; doc records the  |
| 9e40370dd1 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_16 | Refuse other projects.json versions; align project schemas with serde |
| 9e5fad88b1 | 2026-10-14 | MERGE | REJECT:no-windows-mechanism | - | goat_16 | Merge WP3 L4 sync coordinator and resolution registry (reviewed) into hub sync |
| 9e632f5cec | 2026-05-14 | CODE | REJECT:no-windows-mechanism | - | goat_16 | [codex] add diagnostics resource history (#2685) |
| 9e6509358c | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_16 | records(next2-pr-plan): next3 notes, goat#3686 #3687 #3688 |
| 9e7e90e81b | 2026-12-06 | CODE | NEW | windows-openssh-profile-home #74 | coordinator | goat2_win_ssh_profile_home: Windows SSH, one squash for goat2_win_ssh_real_openssh@0433b13dc4c + goat2_win_ssh |
| 9ea9c3d5d2 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(web): keep a file-to-symlink type change from crashing the diff view (#11075) |
| 9eb5fbe894 | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_16 | Split resource and disk measurement with per-volume pressure evidence |
| 9eb6f0f816 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_16 | wip(cursor): preserve follow-up adapter fixes |
| 9eb7f75f66 | 2026-10-30 | CODE | REJECT:test-only | - | goat_16 | test: fix Windows, macOS and SSH test failures and the WindowServer init check (#2185) |
| 9ec472c7d9 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_16 | perf(usage): OpenCode legacy walk stats entries before checking for symlinks (#17638) |
| 9ee319ef74 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(contracts): request_secret MCP ask types for P3-V (RequestSecretInput with v1 checks, kind login/card/cod |
| 9eea28bacd | 2026-10-08 | CODE | REJECT:refactor | - | goat_16 | refactor(provider-core): add provider-core and provider-testing packages (#17299) |
| 9f006ff755 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_16 | test(server): dev's computer use tests pass and fit the code budget again (#1972) |
| 9f01c5846c | 2026-10-20 | CODE | REJECT:repo-specific | - | goat_16 | fix(server): preserve antigravity ipv6 startup diagnostics (#15629) |
| 9f0a96fda9 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(mobile): offline, member bots stay listed and New bot no longer says Coming soon (#3331) |
| 9f12eab383 | 2026-08-21 | CODE | REJECT:no-windows-mechanism | - | goat_16 | chore: stop committing pull request assets (#7762) |
| 9f26656cb9 | 2026-08-15 | CODE | REJECT:repo-specific | - | goat_16 | fix(web): open diff files from nested projects (#6174) |
| 9f2a62d102 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_16 | Regenerate proposal contracts and fix test fixture |
| 9f333005c4 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_pr_host_methods_desk: PR reads below the wire: forge-helper pr.timeline / pr.diff (paged under the 1 MiB |
| 9f3c76a188 | 2026-10-19 | CODE | REJECT:product-feature | - | goat_16 | feat(server): service updates pass a smoke check and roll back if they die within ten minutes (#498) |
| 9f3f472064 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_16 | docs(chase): clarify the K6 server test count |
| 9f5fce3b9b | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2_neon_w7_v1_usage_dashboard: feat(web): #6E P6-U Live Usage Dashboard (/usage, RailUsage + Cmd+U, v1-lift |
| 9f6891d69c | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2: land P5-M terminal.* MCP entries (squash of goat2_mcp_terminal @ 37b80d461a5) |
| 9f73ca3677 | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(devices): recover simulator streams after failures (#12639) |
| 9f79d84bf4 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_16 | goat2(mobile): separate GOAT 2 app identity (si.goat.goat2.mobile), opaque icon & TestFlight script |
| 9f91e0feff | 2026-11-03 | CODE | REJECT:release-ci | - | goat_16 | Deploy apps/marketing from a035b82c9ed36cab7f8e7065e9f030ab6580d799 |
| 9f9392c3ad | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat: attach and reissue disposable machines through Pen bound invites (#3127) |
| 9fa182eb46 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(server): Linux computer use names what to install or run, and asks to reopen apps it cannot read (#2592) |
| 9fa54eeb4c | 2026-09-04 | CODE | COVERED | path-case-sensitive-map | coordinator | test: resolve the Windows temp directory to its long name (#9573) |
| 9fb019aa70 | 2026-12-01 | CODE | REJECT:product-feature | - | goat_16 | goat2_browser_clienthints: P3-B browser client hints: v1 low-entropy client hints (Sec-CH-UA-Mobile ?0) on bro |
| 9fbe006afe | 2026-11-30 | CODE | COVERED | fsync-readonly-handle-eperm | goat_16 | goat2_worktree_wire3: P5-W launch wiring: start_thread worktree preparation before the first run (preflight, f |
| 9fd788b5a9 | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(preview): only show browser-ready local servers (#6021) |
| 9feb3654b7 | 2026-11-29 | CODE | REJECT:repo-specific | - | goat_16 | feat(web): read omitted tool output on expand via get_turn_item, v1 minimap + Part 3 item kinds verified (P3-R |
| 9fed274454 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_16 | docs(chase): lane N7 part 2 after lane N3: merges of 24aa0d5f70, f848a4dcd2 and ab59bbdacc, budgets, Effect 4. |
| a00e97f867 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_16 | docs: track deferred MCP, PR receipt and Windows Codex work |
| a01b227d6f | 2026-09-07 | CODE | REJECT:repo-specific | - | goat_16 | fix(desktop): resolve local media linked from remote threads (#10619) |
| a01d712751 | 2026-03-12 | CODE | REJECT:no-windows-mechanism | - | goat_16 | fix(web): resolve preferred editor from available editors & introduce `useLocalStorage` helper (#662) |
| a034638f18 | 2026-11-17 | CODE | REJECT:refactor | - | goat_16 | refactor(mobile): move useCompactComposerEditor out of ThreadComposer verbatim |
| a035b82c9e | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | goat_16 | feat(desktop): open the browser tab picker from the menu, and document claimed tabs (#2529) |
| a0437b75cb | 2026-12-06 | CODE | REJECT:repo-specific | - | goat_17 | fix(cua): address Round 1 C-Gate P1s (capture screen-origin shift, checked JPEG DC/AC math, nil bundleId allow |
| a04941caa3 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_ts_p6_voice_offline: web: offline voice dictation streams live: AudioWorklet capture sends 16 kHz PCM16  |
| a07c04ab29 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(cursor): Cursor no longer adds attribution when cli-config turns it off |
| a07e647b01 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_17 | docs(chase): record U18 fix round 7 verification |
| a08564e635 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_ui_prep_refs: new-thread BranchToolbar refs from the host list_refs (R-REF 63cd19e: Select ref lists the |
| a08e75cebb | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_17 | chore(chase): port 51 upstream web timeline fixes through 93cbca3fcbd (#3293) |
| a09394ec39 | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | goat_17 | perf(web): ChatView joins the strict React Compiler list (#20418) |
| a09d54e0cb | 2026-11-29 | DUP | DUP | 0eed4cd29f | patch-id | feat(web): lift v1 project scripts control, editor and helpers (P3-T scripts) |
| a09f921711 | 2026-08-24 | CODE | REJECT:repo-specific | - | goat_17 | fix(web): make Windows file links clickable in chat (#8081) |
| a0a601c262 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(server): agents run in their own systemd scopes so an OOM kill spares the server (#17662) |
| a0b6e5ea3f | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_17 | feat(screen): apps and tabs share one Target shape, and the browser becomes a built-in skill (#2066) |
| a0c23e8534 | 2026-11-14 | DOCS | REJECT:docs-only | - | goat_17 | docs(pen): a Windows desktop does not follow Pen yet, and why |
| a0ee3493eb | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_17 | thread-store: drop the self dev-dependency; run the create crash tests as unit tests |
| a0f11b0cce | 2026-11-20 | CODE | REJECT:test-only | - | goat_17 | test(server): narrow captured PowerShell argument |
| a0f3c8c01a | 2026-12-05 | CODE | REJECT:product-feature | - | goat_17 | goat2_win_ssh_real_openssh: R1 P1-1/P1-2: secure GOAT pin files before every use, refuse a ~/.ssh other accoun |
| a0fd206386 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(web): threads open at the newest message, not thousands of pixels above it (#19663) |
| a113cb9f9f | 2026-11-23 | CODE | REJECT:repo-specific | - | goat_17 | fix(pi): dev servers a Pi agent starts show under its thread (#39007) |
| a126713f08 | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(pen): a forward ends with its own machine, systemd from a cloud console, and the guide for Pen Children (# |
| a12d6ed942 | 2026-10-21 | CODE | REJECT:already-covered-elsewhere a773e2a7f1 | - | goat_17 | Merge commit from fork |
| a148f86a3f | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_17 | docs(screen): the screen-code skill ships error and workflow references (#2373) |
| a1491a7e85 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_17 | docs(chase): N9b part 2 final review verdict, second merge 0c3d629e2c, known limits, goat#3648 |
| a175e06cdc | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_17 | perf(server): check Android SDK locations before PATH (#19960) |
| a1881959aa | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_17 | goat2_win_store_write_gate: record round 1 proof and CI probe run 47496414620 |
| a18cb0f91e | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_w6_pool_c4_brain_fence: carry the Pool brain fence through every bot MCP write and remote_dispatch, re-c |
| a1990577e4 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_17 | records(N4): N4c fix round at 928b1c5485 (coordinator 16:30:54 part B verbatim) |
| a1a1338c58 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_17 | docs(chase): record Claude mid-turn message lane K12 |
| a1dba6c407 | 2026-10-19 | CODE | REJECT:repo-specific | - | goat_17 | fix: restart-stuck runs, origin-report wait defects, and dev tooling (B5) (#569) |
| a1dc856ee6 | 2026-10-21 | CODE | REJECT:release-ci | - | goat_17 | build: upgrade Vite+ to 1.3 and cache typecheck (#22716) |
| a1fd12549e | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_neon_s12_forge_host: S12/P3-G Host: ForgeHost + GitActions + WS frames + host_status.forge; r1 FAIL (3 P |
| a2311bddbe | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_17 | records(next2-N12): N12c desktop Stop row; coordinator 14:27:07, 15:26:04, 16:08:00 quoted |
| a23b83314e | 2026-06-14 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(desktop): mac start:desktop crash from rewritten framework symlinks (#3058) |
| a248a0ae70 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(provider-acp-registry): a long Kimi log no longer fails the turn |
| a256e2bfb6 | 2026-10-24 | CODE | REJECT:repo-specific | - | goat_17 | fix(server): Claude command rows stream live output on Windows (#1288) |
| a26428f833 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(desktop): a failed macOS test capture no longer blames the GNOME extension (#18857) |
| a2748f9a95 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_17 | docs(chase): record U37 runtime lane |
| a27cf8af51 | 2026-10-12 | CODE | REJECT:test-only | - | goat_17 | test(provider-acp): terminal kill test passes on Windows hosts (#18450) |
| a28e129287 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_17 | docs(chase): next2 plan: coordinator answer of 09:22 UTC |
| a2bfd47d00 | 2026-12-05 | CODE | REJECT:product-feature | - | goat_17 | goat2-fleet: Windows machine probe reads disk, memory and CPU ticks |
| a2c9d2521d | 2026-12-04 | CODE | COVERED | homedir-escapes-test-sandbox | goat_17 | goat2_engine_spawn_path: engines: a '~' cwd is expanded once on the target host at thread creation (goat2-host |
| a2ca89aa10 | 2026-08-06 | CODE | REJECT:repo-specific | - | goat_17 | feat: native subagent & workflow observability (#5219) |
| a2d4511b68 | 2026-11-20 | CODE | REJECT:repo-specific | - | goat_17 | fix(claude): resolve Windows WinGet launcher |
| a2f4df0412 | 2026-10-20 | CODE | REJECT:test-only | - | goat_17 | test(server): prune low-value tests in apps/server (second pass) (#22592) |
| a2ff50dbba | 2026-05-05 | CODE | REJECT:repo-specific | - | goat_17 | Add process and trace diagnostics views (#2532) |
| a30eea9690 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_fleet_ui: R-E slice C: Fleet Table tab (Paper M7): rail Machines opens Fleet; v1 FleetGraph + helpers li |
| a31ae02537 | 2026-10-20 | DOCS | REJECT:docs-only | - | goat_17 | docs(devlog): record chase cycle 261020 and close cycles 261012-261019 |
| a32701ef8d | 2026-02-19 | CODE | REJECT:repo-specific | - | goat_17 | use icon |
| a3273082fd | 2026-12-06 | DUP | DUP | 731a30d860 | patch-id | fix(speech,screen): bound speech WS sessions/events, reap errored helper, harden HTTPS downloads, prune tab_op |
| a32e804f5e | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_bot_sota5a_wait_until: SOTA-5A: wait-until waits (bot waits + SSRF guard, MCP wait args, registry entrie |
| a33f2cfb3c | 2026-12-05 | DUP | DUP | 1efbe4f828 | patch-id | goat2_win_fleet_probe: goat2_win_fleet_probe: Windows machine probe reads disk, memory and CPU ticks (GetDiskF |
| a34e788e8f | 2026-11-19 | CODE | REJECT:test-only | - | goat_17 | test(vcs): run linked worktree watcher proofs on Windows |
| a354dd9ddc | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(desktop): refresh queued updates before install (#6269) |
| a35aa3c874 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2(host,contracts): Wave B-3 core parity — Multi-PR forge, Git branch ops, HTTP media Range/MIME, terminal  |
| a370543f00 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_17 | docs(chase): append U18 review fixes and verification |
| a37c664068 | 2026-09-07 | CODE | REJECT:release-ci | - | goat_17 | chore: upgrade to TypeScript 7.0.2 (#10663) |
| a38cac81d8 | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(web): keep a long path from running under the folder picker button (#4823) |
| a39a0918a9 | 2026-11-07 | DOCS | REJECT:docs-only | - | goat_17 | docs(chase): close cycle 261107 records (MOC, baseline, card PR section) |
| a3aa4bd189 | 2026-03-02 | CODE | REJECT:no-windows-mechanism | - | goat_17 | Fix destructive menu icon showing app logo on non-macOS |
| a3abf939a5 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_deskA_p7_host_events_work_rows: goat2_p7_host_events_work_rows@18354e3007: P7 S5 bot work ledger rows on |
| a3bbdc2824 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_mobile_terminal_side: Mobile: close terminals from the thread Terminal menu (Close terminal submenu, Clo |
| a3d1505141 | 2026-10-10 | CODE | REJECT:test-only | - | goat_17 | test(server): resolve the temp dir before matching the symlinked entrypoint (#9400) |
| a3dd2c6e8e | 2026-11-19 | DUP | DUP | 8bc2df0822 | patch-id | fix(server): a provider CLI that dies at startup names its exit and EPERM (#39299) |
| a3de2ae057 | 2026-10-19 | CODE | REJECT:repo-specific | - | goat_17 | fix(server): select linked files when revealing on Linux (#14044) |
| a3e8cf69de | 2026-10-16 | CODE | REJECT:release-ci | - | goat_17 | chore(deps): update Clerk SDKs and reconcile native patch (#20359) |
| a4114dafb0 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_17 | Codex home: red test for GOAT 1 #3261 (.. after a symlink in CODEX_HOME resolved lexically) |
| a423d359ae | 2026-11-09 | CODE | NEW | win-openssh-channel-descendant-delay #74 | coordinator | perf(ssh): a bash deadline watchdog ticks without a child process (#2765) |
| a42736c2bc | 2026-12-02 | CODE | REJECT:refactor | - | goat_17 | goat2(host): split core/commands.rs into <1k LOC submodules (zero behavior change) |
| a427e9db57 | 2026-11-16 | CODE | REJECT:test-only | - | goat_17 | test(server): move the Stop and cloud background repair tests out of Orchestrator.control-reads.test.ts verbat |
| a431f966dc | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_fleet_scale_100_phone: TS-only: phone holds every machine with running or waiting work visible so its ho |
| a4392efb38 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_17 | feat(pen): every Pen member's GOAT shows the other members, with no hub and no automatic install (#3150) |
| a43b7c2a12 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_17 | records(next2-N9a): coordinator 12:14:49 and lane coordinator 12:19 verbatim; check:changed exit 0 on 27f57b9b |
| a45d8f9bf5 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_17 | feat(cua): ask before switching macOS Spaces |
| a4692b96b7 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(server): match replaced folders against canonical terminal cwd |
| a47036edf9 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(vcs): bound checkout status refreshes |
| a473db6de8 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(server): screen-lock and stop replies never report possibly sent input as unsent (#2489) |
| a4757c2656 | 2026-06-10 | CODE | REJECT:no-windows-mechanism | - | goat_17 | Composer polish: focus ring, send/stop buttons, command menu, context meter, answer panel (#3018) |
| a47decf230 | 2026-10-13 | CODE | REJECT:repo-specific | - | goat_17 | fix(web): remember editor selections before opening folders (#19078) |
| a482aeb95a | 2026-11-15 | CODE | REJECT:repo-specific | - | goat_17 | fix(desktop): Tailscale HTTPS counts as on only when Serve reaches this backend |
| a498c5880c | 2026-10-25 | CODE | REJECT:repo-specific | - | goat_17 | fix: GOAT Connect copy replaces T3 Connect wherever GOAT writes it (#1619) |
| a49d76548f | 2026-11-15 | MERGE | REJECT:refactor | - | goat_17 | Merge origin/chase/t3-261114-all into chase/t3-261114-scm-retry |
| a4a06af2ac | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_17 | chore(chase): follow t3code main through 9826dbb990 (#2163) |
| a4a0ee61ec | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_server_full_archive: same-version reinstall compares the whole server archive tree (terra P2) |
| a4ad4e860a | 2026-10-16 | MERGE | REJECT:refactor | - | goat_17 | fix(contracts): refresh agent surface registry against dev |
| a4c4feaac0 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_p6_fleet_usage S1 r2 fixes: a probe naming another email (CLI sign-in outside GOAT) starts a new usage e |
| a4cba315de | 2026-11-17 | CODE | REJECT:refactor | - | goat_17 | refactor(server): move the prepare's thread read and working run statuses out of ProviderSessionManager |
| a4d8a08e9c | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_17 | docs(chase): finalize U56 implementation record |
| a4e923418a | 2026-11-29 | DOCS | REJECT:docs-only | - | goat_17 | lanes PART3: P3-B/P3-S/P3-U/P3-V gates from the computer-use corpus review (proposed 2026-11-29; clean-room wo |
| a4e9da8283 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_17 | feat(server): fleet limits, placement, and model fallback chains (#545) |
| a4ef2e3fd1 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(host): a reset waits for the queue to drain before its replay (a lag during a replay could queue burst aft |
| a4ff40e6a7 | 2026-11-30 | DOCS | REJECT:docs-only | - | goat_17 | PART3 P3-U: goat-cu pin 36758aac -> 4691caa3 (post-merge hotfixes #332-#334), Windows hold lifted |
| a50171c193 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(mobile): preserve cached threads and connected project choices (chase 261028 B27) (#1952) |
| a509954b33 | 2026-12-04 | DUP | DUP | 6be6cc3fd2 | patch-id | P0-01.8 review R1: memory off and ceiling changes are refused (nothing changed) when an admitted memory write  |
| a5135baf64 | 2026-11-03 | DUP | DUP | 56ddc7f9d9 | patch-id | test(server): end the soak window on the wall clock the report measures (#2471) |
| a5203caeb3 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_pr_presentation_parity_s5: TS-only: a pull request link in a message gets GOAT 1 hover card (repo, #N, s |
| a523b0036e | 2026-10-19 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | fix(provider-core): pnpm-global updates approve the provider's build (#20796) |
| a5331e4c2c | 2026-10-11 | CODE | REJECT:repo-specific | - | goat_17 | fix(server): checkpoint restore keeps a nested workspace on Windows (#14874) |
| a56496c7f2 | 2026-06-05 | CODE | REJECT:no-windows-mechanism | - | goat_17 | Annotate relay error spans with schema fields (#2976) |
| a564eade5b | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_17 | P0-01.8 acp: RegistryAgentEngine starts through start_gated and declares send_gate_support; its OnLaunch sessi |
| a58290ed79 | 2026-04-01 | CODE | REJECT:repo-specific | - | goat_17 | [codex] migrate Effect.fn in apps/server/src/git/Layers/CodexTextGeneration.ts (#1624) |
| a58b45f9bf | 2026-11-21 | DUP | DUP | 3afb4afcc0 | patch-id | fix(goat-bot): preserve and fence signed work triggers |
| a58de7ee5e | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_17 | docs(chase): record F3579 verification and readiness |
| a5b3de04c7 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(acp): Antigravity html_render pages show in the thread (#19796) |
| a5c60b96e6 | 2026-12-06 | CODE | REJECT:repo-specific | - | goat_17 | goat2_mobile_perf_long_threads: perf(mobile): narrow feed viewability, gate idle/bg timers & shimmers, enroll  |
| a5cc924325 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_17 | sandbox: harden macOS HOME check, Linux Landlock write roots, and seccomp signal filtering |
| a5d97921f6 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix: command output streams live while it runs (#15094) |
| a5da0197ff | 2026-12-07 | DUP | DUP | 694d3ab842 | patch-id | cxc/w10-acp-bounded-io-and-zip-symlink: Wave 10 P2-2 ACP bounded line I/O + process_group(0) + timeouts & P2-3 |
| a5da327501 | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(client-runtime): preserve cached turns and older-page loading (#8309) |
| a5da54abb4 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_neon_w5_tiptap_composer_s1: Wave 5 Slice 1: TipTap rich composer core (@tiptap/* ^3.31.3), markdown roun |
| a5dcdc9cc7 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(mobile): preserve usage after prior reset |
| a5df1cc92b | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_17 | feat(host/worktree): inventory, checked removal and cleanup sweep lifted from v1 (WorktreeInventoryService, Wo |
| a5efb7cb6b | 2026-06-16 | CODE | REJECT:no-windows-mechanism | - | goat_17 | Parallelize VCS status refresh and status reads (#3112) |
| a608046c51 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(web): Reply works in forks of older threads; queued edits and plan follow-ups check replies (#3699) |
| a6112c5ff3 | 2026-11-14 | CODE | REJECT:test-only | - | goat_17 | test(desktop): avoid late writes from AppImage shim |
| a62828ba29 | 2026-11-18 | CODE | REJECT:refactor | - | goat_17 | refactor(mobile): unsent answers and the shared answer store live in user-input-drafts.ts |
| a635c9a47a | 2026-11-16 | CODE | REJECT:refactor | - | goat_17 | refactor(server): move task completion disposal and pull request wake drops out of the orchestrator |
| a636cca6af | 2026-11-14 | CODE | REJECT:repo-specific | - | goat_17 | feat(ssh): the exact Pen route check accepts the form pen writes on Windows, measured against the real ssh on  |
| a63ad1a915 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_ts_command_gaps: Restore panel maximize and F6 workspace focus shortcuts (APPROVE 1134033d5) (squash of  |
| a63f9d0f44 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_17 | Compact projection: review r1 fixes (backfill never fails a read, compact classified per driver in the compose |
| a651a52ecf | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(web): show reset credit progress after the usage popover closes (#19808) |
| a66f5486d3 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_17 | records(next2-X1): Wi-Fi off on the runner host, goat#3646 comment |
| a6794378a0 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(server): outside MCP clients can own fleet goals, acting only with live authority (#1499) |
| a69273be71 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(desktop): clear stale GPU caches on Electron upgrades |
| a6a21b4c50 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_17 | chore(chase): port 22 upstream OpenCode provider fixes through 93cbca3fcbd (#3270) |
| a6a3340df4 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_17 | feat(pen): pen ls --watch --snapshot prints the member list with keys, for a program that cannot open the cont |
| a6c842b66e | 2026-11-20 | CODE | REJECT:repo-specific | - | goat_17 | fix(editors): find Zed past the OpenZFS daemon |
| a6eca13aa4 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_ts_web_perf_2: Localize minimap navigation availability and resolve current targets on interaction (Terr |
| a6f3daefd0 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_cua_0000_w2i2_private_mask_settle_refusals_spctl: W2-I2 private CUA masking, settle and refusal hardenin |
| a6f7b17255 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_17 | docs(chase): record K3 port and verification |
| a70501190b | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(server): reset interrupted checkpoint restore staging |
| a71375ad7b | 2026-12-05 | CODE | COVERED | canonicalize-verbatim-path | goat_17 | t31 goat2_win_core_paths@b7f54a95244 |
| a71d1e3262 | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(desktop): GOAT finds installed CLIs when the login shell is slow or leaves their folder off PATH (#3071) |
| a72efdde9f | 2026-12-07 | CODE | COVERED | kill-hits-one-pid-or-the-whole-tree | goat_17 | test(windows): kill_group ends a provider child's grandchild too (failing first on Windows) |
| a72ffddec1 | 2026-12-03 | DOCS | REJECT:docs-only | - | goat_17 | goat2_hot_w2_mem_a: 41_host_crates memory row (W2-memA glue moved, leader oracle left for W2-mesh) |
| a730b77dce | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_17 | chore(chase): squash U62 shared attachment upload registry (#907) |
| a74dfd4f3c | 2026-06-04 | CODE | REJECT:no-windows-mechanism | - | goat_17 | [codex] Avoid shell for Node executable spawns (#2952) |
| a74ed8ed32 | 2026-05-06 | CODE | REJECT:no-windows-mechanism | - | goat_17 | Revert "Cache desktop build assets in CI and release workflows" (#2568) |
| a752363b18 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(provider-muse): workflow child approvals no longer flash in full access (#19306) |
| a7532e898c | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_17 | docs(screen): errors reference says when a refusal may follow sent input; context_reset is a truncated label |
| a7604a47b9 | 2026-10-26 | CODE | REJECT:repo-specific | - | goat_17 | fix(server): preview reports small, child-filled and iframe modals and consent bars, and masks cookie values i |
| a76b7bbfb5 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_17 | Preserve PortScanner probe defects (#3282) |
| a773e2a7f1 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_17 | Codex home: a .. after a symlink in CODEX_HOME follows the link like the Codex CLI (GOAT 1 #3261) |
| a777557e34 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(web): picking the previous branch after an outside checkout switches to it (#36347) |
| a7a44d0662 | 2026-04-17 | CODE | REJECT:repo-specific | - | goat_17 | Fix Windows PATH hydration and repair (#1729) |
| a7b0366cbe | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(web): account for Windows window controls in PR page header (#6049) |
| a7b3ce8c08 | 2026-10-02 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(settings): Pi and ACP Registry no longer show an Early Access badge (#14915) |
| a7ccac3960 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_l3b_0450_computer_use_finish: L3b S5 ScreenCellRow end to end; independent Opus APPROVE 9635642ec26a53ac |
| a7d8ad488b | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_17 | docs(chase): fork delta lines for Reply and the legacy sidebar shortcuts (N14A-P3-1, N14B-P2-1) |
| a7e0d51d84 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(contracts): drop the userIntervened readiness blocker nothing reports (#1565) |
| a7e43b2281 | 2026-07-03 | CODE | REJECT:release-ci | - | goat_17 | Upgrade Vite Plus and enable bundled dev opt-in (#3679) |
| a7e4b3a1a6 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_17 | records(M3): rule 3 request R1 (unsent-answer test move) |
| a7e5add21e | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_17 | perf(shared): scan usage-limit support once per catalog |
| a7ec0179fb | 2026-03-08 | CODE | REJECT:repo-specific | - | goat_17 | Fix codex binary path setting having no effect (#493) |
| a7fe4c208f | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(ssh): isolate failed launch diagnostics |
| a808fab1c9 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(server): Linux window screenshots read only the pixmap the app redrew into, watching windows before listin |
| a814780835 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_17 | records(next3-N10): rulings VI and II quoted, claims (4) and (5) exact |
| a8173da20f | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_17 | docs(chase): next3 K7 row 3 log, claims rule and IV(iv) quoted |
| a8375a91cf | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2(cua,desktop,web): wire fd3 Esc emergency stop, typed cursor contracts, and live status strip |
| a850895f68 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | goat_17 | feat(web): refresh pull request details (#7148) |
| a862d2873a | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(review-guide): preserve excerpt line terminators (#30717) |
| a8792133b4 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(web): G10 review on 116f356 — nowrap only on the chip trigger (its popovers wrap their sign-in and repair  |
| a87abe54cc | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_contracts_c544: C5-44 permission guide over the desktop screen relay (G36): ShowPermissionGuide/ClosePer |
| a87d9d0c11 | 2026-11-17 | CODE | REJECT:refactor | - | goat_17 | refactor(contracts): move isOlderSettledThreadShell out of orchestrationV2.ts |
| a8931446b5 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_diff_web: Changes tab (P3-D slice 2): lifted v1 DiffPanel and diffs/* over vcs_diff / vcs_patch with GOA |
| a8b206385b | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(opencode): Zen-only Console workspaces no longer show "No limits reported" (#36897) |
| a8b477d2f4 | 2026-11-17 | CODE | REJECT:test-only | - | goat_17 | test(web): move the shouldCollapseUserMessage test beside its rule, verbatim |
| a8be8d4d20 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(engines): codex pre-expiry OAuth refresh and claude parity fixes (#49277, #49420, #49438, #49350, 2.1.337) |
| a8c2e98224 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_mcp_reply_delivery: goat2_mcp_reply_delivery S1: MCP callers get the reply to their own thread.send with |
| a8c3d099d8 | 2026-11-21 | DUP | DUP | 28ee66d548 | patch-id | fix(acp): Devin's terminal commands run under Git Bash on Windows, not cmd.exe (#40418) |
| a8c5b640c5 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_17 | feat(contracts): add project search types |
| a8caef8ae5 | 2026-12-03 | CODE | REJECT:repo-specific | - | goat_17 | goat2_mem_2245_ux_ci_sparkles_mobile_web_wire: Memory v2 mobile/web UX, sparkles CI, phone wire, Dreaming appr |
| a8f52a8505 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_17 | devlog(chase): N8 review follow-up round |
| a8f93e207e | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_17 | feat(server): self-healing host conditions, cordon/drain, and a rescheduler for goal attempts (#532) |
| a91294d8c3 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2(host,contracts,web): rebase CORE-P9-HOST phone WS security, 2m invite TTL, compact fleet summary/delta,  |
| a912bf1f4e | 2026-11-20 | CODE | REJECT:test-only | - | goat_17 | test(contracts): trim unused snapshot helpers |
| a917a4c88b | 2026-12-05 | CODE | REF | unlink-while-open-ebusy #76 | coordinator | goat2_release_verify_eperm: P0 Nightly: release verifier retries Windows EPERM/EBUSY temp cleanup (windows-arm |
| a9259407f2 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2-host: one keyed-record store per host, open to other domains (owner: merge-back receipts and P5-M approv |
| a928cf3107 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_engine_claude_tool_search: Claude ENABLE_TOOL_SEARCH override (v1 resolveToolSearchOverride/claudeToolSe |
| a92b13ffd5 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(server): preserve source BOM in bounded UTF-8 snapshots |
| a933fee92d | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_n7_1520_remote_base_picker: remote worktree base picker over Pen 2 ui_list_refs/1 |
| a9442ba966 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_17 | chore(chase): record lane N11b (goat#3539 terminal cap) ready at 417bf95ef6 |
| a955106e19 | 2026-11-05 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix: line up control rows, rebuild the Fleet console, and stream text as deltas (#2549) |
| a9675e1532 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_17 | chore(chase): next2 CF1 record proves file 4 harness change per case |
| a9691577ca | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_17 | perf(device): zero-copy device proxy, TCP_NODELAY, and idle resource reclamation |
| a971d43086 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_17 | docs(server): record the update window's check permit invariant |
| a9905d0b8e | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(memory): use CPU ONNX and preserve long inputs with FTS fallback |
| a999cb99ae | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_files: P3-F: the asset route serves byte ranges for the Files large-file viewer (one range per request:  |
| a99c3c47bd | 2026-12-05 | DUP | DUP | 4b0212886b | patch-id | t31 goat2_pc_0930_provider_skills_rebased@7f2367ccc69 |
| a9b1190a11 | 2026-06-27 | CODE | REJECT:product-feature | - | goat_17 | Desktop: parallel WSL + Windows backends with mode picker (#2751) |
| a9cbe63f9e | 2026-12-03 | CODE | REJECT:test-only | - | goat_17 | Test Claude skill discovery through USERPROFILE |
| a9cdba5d8d | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2(memory,mesh,host): complete Markdown+FTS5 memory layer, forget & Pen 2 multi-device sync |
| a9dabb1e45 | 2026-12-07 | DUP | DUP | 1dcd09c573 | patch-id | cxc/w10-sdk-helper-redaction-pi-and-env: Wave 10 P1-3/P1-4/P2-1 Rust-side helper redaction, process-group reus |
| a9dabbf100 | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | goat_17 | perf(web): reuse completed Markdown prefixes while streaming (#11193) |
| a9e5a84c03 | 2026-04-01 | CODE | REJECT:no-windows-mechanism | - | goat_17 | [codex] migrate Effect.fn in apps/server/src/provider/Layers/ProviderAdapterRegistry.ts (#1637) |
| a9ecc45bbb | 2026-10-30 | CODE | REJECT:repo-specific | - | goat_17 | perf(cua): a desktop observe returns the driver's diff and no element list (#2267) |
| a9f1f679bf | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(providers): report runtime verification timeouts |
| a9f48566aa | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_deskA_p7_s4_r3b: goat2_p7_host_events_s4_proposals_r3@8a4c6672f3a + goat2_onboarding_client_settings@975 |
| a9f766c502 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_17 | cua(web,contracts,live-frames): deduplicate preview cards, 4-tuple runtimeTabId, live frame-cursor pairing, Wi |
| a9f8e5d86f | 2026-11-18 | CODE | REJECT:repo-specific | - | goat_17 | fix(web): hand-started GOAT servers get an update command that updates them |
| a9ffb82796 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | goat_17 | perf(server): bound snapshot activity payload memory (#9000) |
| aa1119915a | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(mobile): keep redacted widget labels stable across resets |
| aa17a5a9c0 | 2026-11-15 | CODE | REJECT:test-only | - | goat_17 | test(server): move the shell snapshot and SQL window reads out of ProjectionStore.test.ts |
| aa17ec6e7d | 2026-08-20 | CODE | REJECT:no-windows-mechanism | - | goat_17 | revert(web): restore sparse hourly usage breakdown (#7718) |
| aa219be713 | 2026-05-07 | CODE | REJECT:repo-specific | - | goat_17 | port desktop app to Effect (#2546) |
| aa2a0b5e3f | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_17 | goat2_lifecycle2: R-L2 S3b+S3c: headless shell PATH probe ON by default (skip for desktop GOAT2_SHELL_ENV=desk |
| aa2eaf2ff7 | 2026-10-10 | CODE | REJECT:repo-specific | - | goat_17 | feat(ssh): install the remote runtime from a local archive upload |
| aa35fb3ec6 | 2026-10-15 | CODE | REJECT:repo-specific | - | goat_17 | fix(web): folder breadcrumbs navigate to parent folders (#15045) |
| aa40973415 | 2026-12-04 | CODE | REJECT:refactor | - | goat_17 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat/goat2-pi-verify-02-133e45666d2b7db1 (b |
| aa4333d002 | 2026-12-07 | DOCS | REJECT:docs-only | - | goat_17 | docs(design): UX ledger: #4162 landed, F12 cleanup run (#4166), H1 for a host lane |
| aa73d827b0 | 2026-11-07 | CODE | REJECT:release-ci | - | goat_17 | Deploy apps/marketing from 65862d2d6d8fb6291a4d0e64949674a773462b26 |
| aa75e20740 | 2026-11-20 | CODE | REJECT:refactor | - | goat_17 | refactor(vcs): move git driver helper tests |
| aa89a6839f | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_17 | feat(mobile): give the thread screen its own status voice, readable cards and one moving shimmer (#2573) |
| aa960d43ec | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_17 | fix(server): a verified OpenCodex route reads usage only for a non-API-key login |
| aaaaeef741 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(cursor): a completed empty catalog read drops Cursor models too |
| aadef3c51e | 2026-10-24 | CODE | REJECT:product-feature | - | goat_18 | feat(client-runtime): Windows computer use setup explains UAC, administrator apps and a blocked helper (#1353) |
| aae361c4ef | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(review): show complete counts and load large diffs progressively (#10822) |
| aaf88777f8 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_mcp_coding: group MCP registry and enforce metadata contracts |
| ab14ef3c77 | 2026-11-23 | DUP | DUP | 6b64371a62 | patch-id | fix(acp): terminal tool fallback works from Windows PowerShell (#39949) |
| ab25c8a4a0 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_computer_use: P3-U slice 4b: v1 desktop input building blocks ported line by line @916b5ccc1b2 (DesktopI |
| ab3824c0b6 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_p0_remote_stop_delete: P0 remote delete/archive: delete_thread/archive_thread take machine and forward v |
| ab4a88386d | 2026-07-22 | CODE | REJECT:product-feature | - | goat_18 | Add remote server updates and standalone service management (#4286) |
| ab67795dde | 2026-09-05 | CODE | COVERED | homedir-escapes-test-sandbox | goat_18 | fix(antigravity): load user skills from ~/.gemini for every project (#10257) |
| ab68b06f5b | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_18 | host search (P5-S slice 1): search.sqlite FTS5 trigram index written on every append, v1 matching rules, backg |
| ab6f193a61 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_18 | perf(server): oversized transcript exports fail fast and thread opens skip unused handoff bodies (#34547) |
| ab8182cb4e | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(ci): rotate iPad showcase captures without Simulator UI scripting (#5094) |
| ab835c8b2e | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(ssh): verify runtime hashes with literal paths |
| ab83a17d2b | 2026-02-25 | CODE | REJECT:docs-only | - | goat_18 | create triage plan |
| ab89a5956b | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(provider-grok): report model windows for handoff budgets (#20180) |
| abbf5d5bcd | 2026-10-07 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(web): C#, Java, PHP and 11 other languages get file icons (#16974) |
| abc0e4d9bc | 2026-11-30 | DUP | DUP | 0e8577b243 | patch-id | goat2_mcp_coding: add workspace search |
| abc409c2d4 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | goat_18 | Add project file picker (⌘P) and project content search (⇧⌘F) (#4855) |
| abe37ae094 | 2026-11-15 | CODE | REJECT:refactor | - | goat_18 | refactor(opencode): move driver update tests to their own file |
| abf684070e | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_18 | records(K4): record fix round 3 and guarded verification |
| abfd594238 | 2026-11-07 | CODE | COVERED | detached-child-console-windows | goat_18 | perf(server): avoid consoles for safe Windows Git reads |
| abffa8cd70 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_18 | perf(server): desktop observe and screenshot report their host time and skip redundant tree work (#2208) |
| ac05ddc0f9 | 2026-02-18 | CODE | REJECT:refactor | - | goat_18 | Remove dead code: unused shell env injection functions |
| ac11bd29b0 | 2026-09-06 | CODE | REJECT:refactor | - | goat_18 | refactor(client): share tool outcome rules (#10122) |
| ac2782e784 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(desktop): Windows frames carry their capture time, so desktop cards draw the cursor and spot a stalled pic |
| ac5d421b92 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_thread_actions_auto_title: P5-T T3b automatic first-message title: after start_thread with a first messa |
| ac77133014 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(computer-use): an unchecked Mac reads Waiting and Settings can run the check (#1728) |
| ac84c9101c | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_18 | records(N14): fix round pushed at 7e4fa90446 |
| ac871e6f1b | 2026-10-19 | CODE | REF | max-path-260 #76 | coordinator | fix(server): checkpoints work in Windows workspaces with paths over 260 characters (#13538) |
| ac8b33101b | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2(host): MCP-3b core MCP contracts and host-backed extra handlers |
| ac8ccf4c97 | 2026-11-18 | CODE | REJECT:refactor | - | goat_18 | refactor(web): move the timeline's response boundary helpers out of MessagesTimeline.logic |
| ac8e9453ca | 2026-10-06 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(preview): run the browser on the environment server (#15328) |
| aca95bbe40 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(web): update dialog splits into App & servers and Runtimes tabs (#762) |
| acb90279e2 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(provider-cursor): Cursor text generation no longer leaks SQLite file handles on every call (#19310) |
| acc83e8aa1 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_n2_1520_restore_shelf: 7-day soft-delete restore shelf, 5s Delete Undo toast, owner-paired phone scopes  |
| acce1ec0de | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(scripts): build and live-check the Linux computer use helper (#1232) |
| acd2bd4662 | 2026-11-29 | DOCS | REJECT:docs-only | - | goat_18 | docs: sidebar.txt in the lift list sentence |
| acf71dc230 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_18 | W2-service: host-process helpers -> goat2-host-service, facade shims, normalize_alias -> kit |
| acf761b2f5 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(web): render terminals with libghostty-vt (#4860) |
| acff10300c | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_desktop_fixes4: G6 S9: Settings > Permissions reads lane C's generated ComputerUsePermissions type (C5-3 |
| ad0f703a14 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2(host,web): load live subagents in get_turn_item, wire timeline clicks, right-dock Details & full Lineage |
| ad117235b5 | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(desktop): add signal macOS DMG installer background (#6201) |
| ad14fb1ec0 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix: exit codes decide the wire failure flag, platform registration clears the reconcile cache (#2478) |
| ad384d1fbb | 2026-12-01 | DUP | DUP | 4e2b1cba1b | patch-id | goat2_lifecycle2: R-L2 S8b: Windows service restart/uninstall send no /End after the graceful stop and refuse  |
| ad44fb390e | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_files: P3-F S14 viewers: PDFs open in v1's PDF viewer (pdf/* lifted, pdfjs-dist 6.4.299, v1's wasm asset |
| ad58be1931 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_18 | chore(mobile): sync Enriched Markdown with upstream 1d00a92a |
| ad5bcb62a9 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(opencode): updating restarts the background service on the new version |
| ad6761e3c5 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_18 | chore(desktop): trace shutdown phases |
| ad7f4befe5 | 2026-11-15 | CODE | REJECT:refactor | - | goat_18 | refactor(mobile): move work-log row labels out of threadActivity |
| ad83f41f81 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_18 | docs(chase): next2-N4 record: coordinator 10:57:56 answer, host note tracked as goat#3483 |
| ad8f251603 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_contracts_c510: C5-10 NativeAgentSummary itemId / firstItemId (optional, absent-only, 1..=256 UTF-16 uni |
| ad97d2be6a | 2026-11-16 | CODE | REJECT:refactor | - | goat_18 | refactor(server): move the launch watch StepResult type into launchWatchFollower |
| ada588ec5c | 2026-11-29 | DOCS | REJECT:docs-only | - | goat_18 | structure/90_gaps: E2-MCPKEYS (durable keyed MCP outcomes; Windows + nothingRan open) |
| adac622848 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_task_target_alias: task.create target aliases for model selection |
| adbff1eff7 | 2026-10-23 | CODE | REJECT:refactor | - | goat_18 | refactor(ssh): move runtime provisioning out of tunnel.ts (#845) |
| adeee7ce14 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_18 | chore(chase): record lane N1 (web saves and composer) ready at f4044724aa |
| adfc9240ea | 2026-09-29 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(server): preserve usage in oversized transcript records (#13650) |
| ae0856759f | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(server): Antigravity threads follow the user's global AGENTS.md and GEMINI.md (#39531) |
| ae0d8849b3 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_pr_presentation_parity_s3: TS-only: bot home task rows show their pull requests as GOAT 1 work rows do ( |
| ae18972b82 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_hot_1c_projects: PART_HOT Wave 1c, projects moved into goat2-host-projects |
| ae3502a242 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(mobile): preserve the original bytes of pasted iOS GIFs |
| ae3bab7acb | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(browser): resolve Round 1 P0/P1 security findings for OOPIF, inline PDF, and popups |
| ae3d78166a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_18 | Preserve allocated PR worktree paths through symlinks |
| ae3deefa6c | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_18 | next3 K5: review fix round pushed at 50e90aaac3; section I quoted; limits, issue draft, lock hold, gates |
| ae4ae9973c | 2026-03-13 | CODE | REJECT:no-windows-mechanism | - | goat_18 | chore: update @vitejs/plugin-react to 6.0.0 (#1002) |
| ae55f0a1da | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(cua): the agent overlay hides behind windows that cover its target |
| ae6760e3fb | 2026-11-17 | CODE | REJECT:refactor | - | goat_18 | refactor(web): move the multiple-model Git thread notice out of useComposerSend |
| ae67c5b815 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(release): stop npm from pruning the platform packages' shipped node_modules (#11750) |
| ae7b27de82 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix: prevent reconnect loops during server stalls (#5561) |
| ae7bed6e40 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_18 | perf(server): cached branch PR lookups no longer start git processes (#17063) |
| ae7e88b0e0 | 2026-06-10 | CODE | REJECT:no-windows-mechanism | - | goat_18 | [codex] Sync app-server protocol, service tiers, and provider startup (#3036) |
| ae8494a549 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_18 | docs(chase): next3 K4 section I after READY 2, prepared facts for (1)-(4) |
| aea1e52d19 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_fleet_pressure_critical: fleet pressure critical: opt-in (GOAT2_ADAPTIVE_PRESSURE_SAMPLING=1, default OF |
| aebb7035fc | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_win_code_mode_probe: Windows code mode is offered after a start-time AppContainer probe passes |
| aedf79745c | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_18 | docs(chase): next3 K4 READY record (code log part 3, rulings (vi)-(viii), NOT RUN) |
| aef7abb79a | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(server): file search keeps Git-ignored files a .ignore re-includes (#38337) |
| aefacff789 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_18 | docs(chase): record U39 review r2 fix |
| af073accc7 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(contracts): input.delivered (14 events), resend requests, checkpoint {card, fold} |
| af134abf79 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(desktop): unregistering a WSL backend now stops its supervisor (#18575) |
| af179a6516 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2(contracts,host,desktop): wire remote updates with auth/rollback, harden updaters, and add bot archive/re |
| af17eb9331 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(mobile): resize Android image previews with the window (#13859) |
| af1b9ff2f0 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_18 | docs(chase): record U32 review round 1 fixes |
| af21c2ff76 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_18 | Regenerate work ledger contracts |
| af281c9fc4 | 2026-08-07 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(mobile): repair Clerk auth navigation headers (#5140) |
| af3d842a00 | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | goat_18 | chore(shared): bump managed cloudflared to 2026.10.0 (#11184) |
| af542d8e27 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_18 | records(M3): coordinator section I (00:20:32) quoted before the secret-module fix |
| af6c138a0d | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(server): manage runtimes as release archives only, never from npm (#11510) |
| af7840731b | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_18 | docs(chase): record U49 bounded retry ruling |
| af87ec0e46 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2(core): rebase secrets WS, phone pairing/CUA stop, diagnostics/usage v2, and CUA cursor onto goat2 |
| af8df080a3 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_18 | docs(chase): N13a 6216af3736 merged into the integration branch at f03a6481b7 |
| af99cee65a | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_18 | perf(opencode): cache usage rows and scan on reader workers |
| afb84898be | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(pull-requests): link multiple pull requests to threads (#10839) |
| afd008951f | 2026-11-03 | CODE | REJECT:test-only | - | goat_18 | test(server): a killed soak driver leaves no server running (#2486) |
| aff016ec44 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_18 | perf(mobile,client-runtime): batch Pen socket events, quiet Home navigation shells, and switch iPhone tabs in  |
| affa937f0c | 2026-11-16 | CODE | REJECT:refactor | - | goat_18 | refactor(server): move the pull request event feed limits out of PullRequestWatchReactor verbatim (N16F-P3-4) |
| b014b5f4e5 | 2026-10-24 | CODE | REJECT:repo-specific | - | goat_18 | fix(desktop): the Windows computer use helper runs every driver process from verified files (#1249) |
| b0288e47e1 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_18 | docs(chase): next2 plan: goat#3661 rows (X1 cause, TF1 budget check), coordinator note of 09:17 UTC, N12 and N |
| b03bb8845d | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_18 | host: settle_thread / unsettle_thread / snooze_thread / unsnooze_thread / set_auto_settle frames run the threa |
| b04e0e5d84 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_p0_client_integrity: P1-04.3 desktop updater UX (GOAT 1 #3989/#3991/#3992/#3993, never merged there): ap |
| b058babb16 | 2026-10-18 | CODE | REJECT:repo-specific | - | goat_18 | fix(opencode): retry shared database locks during startup (#17922) |
| b05988af16 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(server): orchestrators hear when a host is overloaded and can rank hosts for new lanes (#676) |
| b05c0e25fa | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_hot_w2_device_desk: W2-device: device/ moved to goat2-host-device behind a facade shim (approved goat2_h |
| b05ff173ad | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(desktop): stop dev cleanup from terminating other worktrees (#18397) |
| b0884a6831 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_18 | records(next2-pr-plan): next3 note from N14 L365 probe |
| b08f984b68 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(cursor): detach clipped output tails from oversized chunks |
| b0a3a50448 | 2026-06-20 | CODE | REJECT:refactor | - | goat_18 | [codex] Refactor project and workspace Effect services (#3190) |
| b0ab225c81 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_w5_offline_model_safety_c2: TS-only S5c-C2: web + mobile UI for the S5c-C1b bot model policy (behind hos |
| b0ad26adab | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_18 | Keep framed MCP results out of structured content |
| b0b7b38da1 | 2026-04-23 | CODE | REF | localized-cli-output-parsing #76 | coordinator | fix(server): detect localized Windows command errors (#2152) |
| b0baf59c96 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_18 | docs(chase): lane N3 record: follow-up merged at f848a4dcd2, rerun result |
| b0c36c9794 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_18 | git_init P2 fix-forward (H27 review): resolve the folder once, check and initialize that folder, refuse when i |
| b0c4df61c2 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(ssh): compatible runtimes this app cannot update stay connected |
| b0d24bc0fb | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_18 | docs(chase): record U65 ready for review |
| b0d3019a03 | 2026-11-29 | DUP | DUP | 52b4264bf1 | patch-id | goat2_mcp_coding: strengthen registry contract coverage |
| b0e0f824d2 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(lifecycle): one goat2-host per machine: the app attaches to a live host.json server, the host holds its p |
| b0edf59c67 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(host,screen): port SQLite SiteNotes store and tab.note delivery (salvage W2-H) |
| b0fa654133 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(server): add the read-only goat_host_status MCP tool (#90) |
| b112150392 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_salvage_w2h_sitenotes_v2: salvage W2-H: SQLite SiteNotes store, tab.note delivery and screen.run tab.rea |
| b1167b6ca2 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(acp-registry): enable Claude native background lifecycle (#21618) |
| b11c057955 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(grok): keep script updates off npm |
| b11e692a69 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_engine_acp-screen-identity: P2-B: ACP approvals carry their tool identity (server, tool, call id) or are |
| b123cbb317 | 2026-09-04 | CODE | REJECT:test-only | - | goat_18 | test(server): make Windows path and async fixtures deterministic (#9576) |
| b126312917 | 2026-10-19 | CODE | REJECT:refactor | - | goat_18 | refactor(effect): trace relay and development tooling operations (#21997) |
| b12b3c56f7 | 2026-11-13 | CODE | REJECT:repo-specific | - | goat_18 | fix: Priority, OpenCodex host status, provider PATH, and client fixes (#3146) |
| b12bcd00ce | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_18 | records(next2-X1): option A, its conditions, READY head 530fabce64 |
| b12ed5e945 | 2026-11-18 | CODE | REJECT:refactor | - | goat_18 | refactor(server): move enqueueProcessEvent out of terminal/Manager.ts |
| b132f1ee77 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(server): project search starts working once a slow content index finishes building (#37138) |
| b1337af14f | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_parity_rg1d: R-G G1b/G1c: start cost at 20/200 members rerun on 2829edcba0d (Pen watch fix): all synced  |
| b13e74176e | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(server): the disposable machine key passes OpenCodex path rule, and enrollment reads its refusal (#3175) |
| b14827b24f | 2026-11-09 | CODE | REJECT:repo-specific | - | goat_18 | perf(ssh): the Windows bounded runner waits without starting a process per pass (#2782) |
| b14b35e3e4 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_mobile_perf_long_threads: TS-only S1: eliminate long-thread snapshot storms (own/child card_changed filt |
| b1508672a6 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(web): assign a thread details panel shortcut (#16694) |
| b155c2199b | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(mobile): pool usage limits across selected environments (#10334) |
| b167790ba4 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_18 | records(K7): coordinator 23:40 section I quoted, answers to I.4 (a)-(k) |
| b17437d6ab | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(d6): inspect input listeners in every browser world |
| b177f3799a | 2026-10-24 | CODE | REJECT:test-only | - | goat_18 | test(server): SSH setup and installer fixtures hold on Windows (#1193) |
| b17b6d50c5 | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | goat_18 | [codex] Complete relay agent activity Effect cleanup (#3210) |
| b18c7b9ccf | 2026-11-29 | CODE | REJECT:refactor | - | goat_18 | goat2_parity: work carried over from before the GOAT 2 clean start |
| b190f98acb | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(server): clean up only the worktree registration owned by a cancelled launch |
| b19fc1b87b | 2026-06-20 | CODE | REJECT:refactor | - | goat_18 | [codex] refactor desktop Electron Effect services (#3178) |
| b1a70e24fc | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_18 | next3 K5: rule IV run (GOAT_TEST_TMP_GUARD=fail) on 50e90aaac3; time note; no stash |
| b1bbfe1476 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | dropped on verification: evidence does not establish pipe failure mechanism | coordinator | fix(acp): preserve Windows shim stdio pipes |
| b1dc5be3df | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(desktop): recover a connection catalog another GOAT channel encrypted (#131) |
| b1e06e4a68 | 2026-11-21 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(antigravity): keep turns open when a background wake is still pending (#39989) |
| b1e7a4333c | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_n1_1520_details_states: Verdict 98 CUA apps quiet states, checkpoint gate fix, and turn memory retry; gp |
| b1ec4b3687 | 2026-10-09 | CODE | REJECT:refactor | - | goat_18 | refactor(usage): usage readers use Effect FileSystem and SqlClient (#17615) |
| b1f2f6b120 | 2026-12-05 | CODE | REJECT:docs-only | - | goat_18 | goat2_win_mcp_keys: narrow the refusal-marker guarantee to ACL and identity refusals (docs only) |
| b20d29dc43 | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(desktop): prevent startup from running twice (#11857) |
| b214d781ed | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_18 | P10: harden gateway and entitlement seams |
| b21f3b7191 | 2026-09-29 | CODE | NEW | node-watch-conpty-helper-ipc #73 | coordinator | fix(server): prevent Windows PTY helper crashes in watch mode (#14179) |
| b23268cf9f | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(cua): private mode fails closed, capture refusals name the cause, overlay skips off-screen targets |
| b236dccca3 | 2026-02-18 | CODE | REJECT:refactor | - | goat_18 | refactor: extract shared normalizeProjectScripts into @t3tools/contracts |
| b2426d4f8d | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_18 | P0-01.8 engine half: lane doc (design, helper/CLI child limit, slices) |
| b2447f7638 | 2026-12-05 | DUP | DUP | 6dbdb1fd6a | patch-id | goat2_win_identity_tests: goat2-host-core: test-only: identity_tests.rs fake-Pen pieces cfg(unix) so the host- |
| b247bba7dc | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_18 | C5-28 limits::HOST_FRAME_MAX_BYTES (8 MiB, mirror of the client cap; M-A/R-D phone and relay, lane E rules): a |
| b2538472dc | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_w3_cua_perf_reclaim: W3-L3 computer use resource reclamation: goat2-host-cua bounded leases/input log/ob |
| b269e1bfe7 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(browser): agents set checkbox state, hold keys, scroll into view, and wait for URL globs and downloads (# |
| b26e42f65c | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | goat_18 | perf(ssh): a remembered runner key checks both files with one stat start (#2791) |
| b273d1cfe9 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(usage): pool subscription limits per provider across accounts and environments (#10300) |
| b278abe545 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(desktop): drag local file chips into Finder on macOS |
| b280e7d385 | 2026-10-20 | CODE | REJECT:test-only | - | goat_18 | test(lint): ban per-test timeouts and unreasoned skips (#22560) |
| b28bf4ac91 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(device): recover complete screenshots and SDK selection |
| b28f9bf0a1 | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(web): pull request surfaces — filters & qualifiers, all-server listing, update branch, reactions, in-plac |
| b29ec8cfbf | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_18 | perf(server): constrain image searches before paging |
| b2b24d6527 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(ci): PR screenshots must load, and a helper uploads them by commit SHA (#468) |
| b2d243ae7c | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_host_fixes_instructions: E2 audit item 1: every session gets the GOAT rules (v1 goatInstructionsText @ 9 |
| b2de50b9a7 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(opencode): Go-key-only instances keep OpenCode Go usage on OpenCode 2 |
| b2deac0824 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(server): load undici through require so the CLI executable builds |
| b2e15185ae | 2026-09-05 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(marketing): add a Windows 95 landing page (#10286) |
| b2eba34454 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_18 | wip(web): BranchToolbar slice e2e (toolbar + card, New worktree -> worktree strategy refused by the host, No r |
| b2f25d390a | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(desktop): update the desktop app on remote Macs from the Update button (#6554) |
| b2f37ca576 | 2026-10-25 | CODE | REJECT:repo-specific | - | goat_18 | fix(server,desktop): Windows refuses computer use with a typed desktop reason (#1549) |
| b2fb30748a | 2026-11-16 | MERGE | REJECT:no-windows-mechanism | - | goat_18 | Merge lane N5 follow-up (the pool judges its windows by the quota verdict, per model) into the next catch-up P |
| b31442b4d6 | 2026-11-18 | CODE | REJECT:refactor | - | goat_18 | refactor(opencode): move adapter state and session inventory into modules |
| b320d64585 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(server): map Codex imports to Codex projects (#2768) |
| b325b38538 | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(mobile): Create worktree during a running turn no longer leaves a folder and branch behind (goat#3557) |
| b3290238a4 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(antigravity): isolate file token storage, scope /usage, harden logout & sign-in UX |
| b32fe81d1c | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(ssh): reuse a protocol-compatible remote runtime across nightly versions |
| b3466dce43 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(desktop): lift GOAT v1 window, menu, protocol, recovery policy, single instance, mac signing |
| b34ff8f564 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(usage): deduplicate CLI proxy subscription accounts (#9584) |
| b36dd4e0c0 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(cua): require explicit approval for foreground input (#1473) |
| b37a88bf59 | 2026-11-17 | CODE | REJECT:refactor | - | goat_18 | refactor(web): move ContextCompactionTimelineRow out of MessagesTimeline, verbatim |
| b398ec082b | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(channels): channel work runs on the configured GOAT Bot model (#851) |
| b39bbb7a18 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_18 | docs(chase): next2 plan: coordinator answers of 07:55 UTC (plan accepted, first three lanes approved after the |
| b39f45696e | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(server): Homebrew installs no longer run brew info with update checks off (#19581) |
| b3b9467b31 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_p10_anon_gate: Pen anonymous relay gate: goat2-pen logout signs the daemon out (account + entitlement, o |
| b3b9fd17b3 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(contracts): command frames, bots, Fold for restart settlement, codegen into packages/contracts-rs |
| b3bca04caf | 2026-03-25 | CODE | REJECT:product-feature | - | goat_18 | fix(security): send sensitive config over a bootstrap fd (#1398) |
| b3c32b9f47 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(voice): live dictation over the WebSocket with a batch fallback (#898) |
| b3d1ff3c26 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_18 | Wire engine text generation into live Git actions |
| b3de243d5e | 2026-09-24 | CODE | REJECT:repo-specific | - | goat_18 | fix(dev): one t3.json setup action that works on every OS (#13589) |
| b3de2bd926 | 2026-03-02 | CODE | COVERED | pathext-bare-name-enoent | goat_18 | Expose available editors and gate Open In options |
| b3e8c0334b | 2026-05-29 | CODE | REJECT:no-windows-mechanism | - | goat_18 | T3 Code Mobile [WIP] (#2013) |
| b4040d9bf3 | 2026-09-05 | CODE | REJECT:test-only | - | goat_18 | test(desktop): exercise WSL cache safety through public scripts (#10301) |
| b41d8a52f4 | 2026-11-18 | CODE | COVERED | fsync-readonly-handle-eperm | goat_18 | refactor(server): move launcher backup and restore operations into a module |
| b41e89eba9 | 2026-07-23 | CODE | REJECT:no-windows-mechanism | - | goat_18 | fix(web): warn before silent Windows updates (#4350) |
| b430d8a4dc | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_ui_branch_toolbar: the new thread has v1's BranchToolbar under the composer and v1's thread details card |
| b434b9ae96 | 2026-10-12 | CODE | REJECT:refactor | - | goat_18 | chore: remove internal T3 names (packages, env, paths, identifiers) (#98) |
| b437ec1ab2 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_18 | perf(server): bounded snapshots of threads with large messages skip a full encode (#20064) |
| b43a5259fc | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_fleet_macos_memory_pressure: macOS memory pressure from the kernel level and swap traffic, Activity Moni |
| b440dd1812 | 2026-06-03 | CODE | REJECT:no-windows-mechanism | - | goat_18 | Migrate workspace to Vite+ and pnpm (#2899) |
| b444d4a5d3 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2-host-assets: start Chrome with posix_spawnp, not a pre_exec fork |
| b445d5ca36 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_18 | goat2_engine_acp-index-flake: P2-B: registry index reload shares one fetch per refresh by a per-refresh token  |
| b44e730c2e | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(host/bot): P2-E slice 2b - frozen first-message brief for a new bot session (v1 channelBotSessionBrief: i |
| b4567ab489 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_18 | feat(host): dynamic run admission from host pressure (owner decision 2026-11-29, PRD decisions.md): no fixed r |
| b4620d5955 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): reject file rewind in shared workspaces (#12306) |
| b462de4dce | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): a pen-<name> alias can join the hub and be set up as an OpenCodex Child (#2820) |
| b4640172b9 | 2026-12-07 | CODE | REJECT:release-ci | - | goat_19 | ci(release): cross-build win-x64 and linux-arm64 host binaries on lidge (#4161) |
| b46fdfa019 | 2026-10-26 | CODE | REJECT:refactor | - | goat_19 | perf(server): pull request lookups reuse recent git reads instead of spawning git each time (#1729) |
| b47889ade4 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_19 | records(next2-pr-plan): K4 note from the N4b review |
| b478df26fc | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Fix proposal and work row merge artifacts |
| b478e56b92 | 2026-12-05 | CODE | REJECT:test-only | - | goat_19 | Exercise real tar and Debian archives through the platform release verifier |
| b4920c0b95 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_19 | host cursor: ScreenCursorPhases becomes a handle that owns its lock (every operation queues its own event, no  |
| b49854ff43 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_l4_html_list: landed by warm desk (MT18 queue; approved 38e2c69889) (squash of goat2_l4_html_list@38e2c6 |
| b4a5342411 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_19 | docs(chase): record upstream lane U01 |
| b4ac5aa5e3 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_19 | host thread_actions (P5-T slice 1): settle / unsettle, auto-settle switch and card-only sweep, snooze / unsnoo |
| b4affab653 | 2026-12-04 | CODE | NEW | autocrlf-invalid-pnpm-patch #70 | coordinator | goat2_win_join: keep LF on Windows checkouts (v1 .gitattributes) so pnpm applies patches/*.patch on Windows ru |
| b4c2d061c1 | 2026-12-05 | DUP | DUP | a9691577ca | patch-id | t31 goat2_device_stream_speed@a9691577ca7 |
| b4cebe8b1d | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(desktop): skip auxiliary macOS snapshot windows (#12978) |
| b4d149fde7 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): Linux private mode reads every app in a gdbus reply (#1608) |
| b4d6477803 | 2026-12-05 | DUP | DUP | 0ca32e4e72 | patch-id | feat(device): Android cross-platform host, USB/Wi-Fi ADB, safety guards, and 3-tier Hands-Free QuickStart |
| b4e13c39ef | 2026-12-04 | CODE | REJECT:repo-specific | - | goat_19 | goat2_win_clone_etxtbsy: projects: clone.rs ETXTBSY spawn retry is cfg(unix) (libc is a unix-only dependency;  |
| b4f3d67f1c | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(contracts, store, host): thread pinning (v1 thread.pin / thread.unpin / thread.pin.reorder): ThreadCard.p |
| b503ed5dce | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_19 | merge goat2_terminal: drawer follow-ups (P3-T): adapted focus/reveal tests out of the verbatim v1 tree, demo h |
| b5075c7a70 | 2026-11-17 | CODE | COVERED | git-worktree-remove-leaves-junctions | goat_19 | fix(server): turns and terminals recreate a worktree folder that lost its checkout |
| b526f24587 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(lifecycle): final review 30e7866181 findings; the app never ends a host it did not start in this run |
| b528a70110 | 2026-09-29 | CODE | NEW | node-pty-windows-pid-deferred #73 | coordinator | fix(server): restore Windows terminal startup after node-pty upgrade (#13927) |
| b533e2884a | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(desktop): desktop IPC only answers the main window top frame (#1434) |
| b53480710a | 2026-11-20 | CODE | REJECT:refactor | - | goat_19 | refactor(server): move provider registry service contract |
| b53dea9e4b | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): ACP Registry, OpenCode and Pi follow the current PATH and profile (3/3) (#3209) |
| b55563154a | 2026-11-17 | CODE | REJECT:refactor | - | goat_19 | refactor(web,mobile): move code out of three files at their budget, verbatim |
| b55c6fdd5c | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(opencode): isolate memory generation servers from plugins |
| b57228be4f | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_parity: goat2_parity: mesh-30 phase 1 hidden CPU gate counts the browser's processes (renderer, main, he |
| b58befba2a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Forward thread workspace controls and share worktree handoff on the owner |
| b59034d2b3 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Initial commit |
| b595e417ee | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(web): P3-T header terminal drawer toggle and drawer <-> right-panel terminal move |
| b5962e8345 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(contracts,server): live frames of a desktop computer use session, gated on its control (#1389) |
| b598eed0f3 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(screen): a desktop window binds among several processes of its app, and a capped list binds only the named |
| b5b3f36d64 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_screen_2230_w2c_api_parity_and_receipts: squash (desk prep) |
| b5cd7c1ef4 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_19 | chore(chase): squash U25 web shell, thread navigation and search (1/2) |
| b5d2e24bf1 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_opus_device_backend_keepawake: Keep device backends awake during sessions. Reviewed at 79c300ada16, with |
| b5d7bca7af | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(cua): input keeps the agent's tokens, read-only scripts are not may-have-acted, and input reports stop flo |
| b5e6399836 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_19 | chore(chase): next2 CF1 record for the fix round (head 43f14b9a9c) |
| b5e692c78b | 2026-12-06 | CODE | REJECT:product-feature | - | goat_19 | Watch Windows memory and power hints |
| b5f9d53cbc | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(server): GOAT Bot answers host questions directly and stops dead-ending on project choice (#168) |
| b6143561b6 | 2026-10-13 | EMPTY | REJECT:no-windows-mechanism | empty diff | auto | feat(ssh): run the remote server on Windows Git Bash hosts (#159) |
| b614a865e0 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_contracts_c514: C5-14 HostSettings.textGenerationModelSelection (v1 default codex gpt-6-luna, reasoningE |
| b62b02772f | 2026-10-25 | CODE | REJECT:product-feature | - | goat_19 | fix(desktop): Windows computer use admits approved programs that have no Start menu entry (#1379) |
| b62e028cb5 | 2026-11-18 | CODE | REJECT:refactor | - | goat_19 | refactor(web): move the question attachment draft helpers into a light module, verbatim |
| b636072fd8 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(ssh): the first reconnect after a runtime install stops re-asking goat for every answer (#415) |
| b636d917c6 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(ssh): remote runtimes upgrade themselves, uploads survive broken pipes, toggles stay ordered (#126) |
| b65615995e | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Deploy apps/marketing from 9933d1d9d72a722d38ad7ee96be09bb2b4092c77 |
| b65c6ccd3d | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): isolate checkpoint object writes |
| b6629dcd68 | 2026-10-18 | CODE | REF | kill-hits-one-pid-or-the-whole-tree #76 | coordinator | fix(opencode): OpenCode servers stop with a killed server on Windows (#21103) |
| b6734f538e | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_contracts_p4: R-C1 Part 4 machine and fleet contracts: MachineRef, MachineStatus, FleetSnapshot/Summary, |
| b6a6285319 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_19 | docs(chase): record U53 progress and rulings |
| b6c0e72112 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_w5_web_sidebar_inspector_s5a: TS-only W5 S5a bot sidebar (2-row pinned cap + Show more, explicit Pin/Unp |
| b6c590af38 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_19 | [codex] Fix desktop preview event delivery errors (#3435) |
| b6c9ffb353 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Fence provider writes against redirect replay |
| b6e6277893 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(pen-relay): harden Go relayserver for multi-tenant auth, quotas, and isolated admin (EA-M1) |
| b6f426ef35 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_19 | docs(repo): production README, scrub private PRD links & consolidate docs/structure |
| b6f72681da | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix: stop favicon requests for private link hosts on web and mobile (#5838) |
| b6fc38987f | 2026-11-15 | CODE | REJECT:refactor | - | goat_19 | test: remove tests that repeat another case or restate the source |
| b70015b6db | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(cli): add t3 uninstall for self-contained installs (#11659) |
| b71b135b60 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_p6_appearance slice 1: GOAT 1 VS Code theme import, Light/Dark pairing, faces follow Reduce motion |
| b741920522 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_rp_pr_checkout@57f5c086788 onto train-31 stack (desk conflict resolution: apps/web/src/v1/seam/goat2/for |
| b74df73c39 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): inspect Claude Windows registry hooks before memory generation |
| b750b941b9 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): bound sparse checkpoint restore before writing user files |
| b751a4a87d | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_19 | chore(computer-use): pin Cua Driver 0.38.0-goat.7 (#2090) |
| b7559c4678 | 2026-04-09 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Implement server auth bootstrap and pairing flow (#1768) |
| b7632ed763 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_19 | records(chase): N12 goat_preview_stop, merge of b531d2511c, head 9590bef189 |
| b76a0a6c91 | 2026-03-03 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Migrate dev runner to TypeScript and share NetService |
| b76f161d55 | 2026-06-06 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(desktop): stop looping macOS TCC permission prompts (#2745) |
| b77f03d774 | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Deploy apps/marketing from 490bba767955f4de35f249a09a909a1dcf09cd84 |
| b79ff462c1 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(desktop): package GOAT as its own app with its own data and update feed |
| b7af720e0f | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_computer_use: P3-U G36 slice H1: GOAT 2 Computer Use helper app (v1 GOAT Computer Use.app @916b5ccc1b2,  |
| b7b53d404e | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): preview downloads no longer echo data: URL contents (#22156) |
| b7d41d2e10 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat: launch cloud agents from any credential holder and track runs other bots started (#526) |
| b7d871cd14 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_19 | SOTA-7A: 6-bit bot session capabilities and approveEscalation guard (#4151) |
| b7da85226d | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(device,web): harden REA HEVC 24kHz/GHEV/9022 pipeline and low-latency WebCodecs/WebGL2 renderer |
| b7dbbbaf6c | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(desktop): Chrome-style hold-to-quit (#5508) |
| b7df3dfca0 | 2026-04-16 | CODE | REJECT:release-ci | - | goat_19 | [codex] Fix Windows release manifest publishing (#2095) |
| b7f54a9524 | 2026-12-05 | DUP | DUP | a71375ad7b | patch-id | goat2_win_core_paths: Windows host-core reds in the part5 clone test and the docs traversal test. part5 clone  |
| b7f954a904 | 2026-03-09 | CODE | REF | spawn-npm-enoent-einval #76 | coordinator | Fix ChildProcess.spawn failing on Windows for .cmd shims (#495) |
| b804a3059b | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(mcp,cua): trim screen.run catalog prose under 5500B and make 8 CUA unit tests cross-OS safe on Linux CI |
| b8262b4122 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(desktop): hold-to-quit no longer gets stuck (#9141) |
| b82882220d | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_hot_w2_mem_a: W2-memA: memory glue (service, dream minus HostDreamLeaderOracle, mcp, commands, context,  |
| b8305afa29 | 2026-04-22 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix: increase Claude auth probe timeout to 10s (#2272) |
| b83d731cab | 2026-10-06 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(web): reopen closed tabs across the app (#15207) |
| b83e9c95e4 | 2026-05-12 | CODE | REJECT:refactor | - | goat_19 | Refactor composer refs and context providers (#2664) |
| b84f15c03a | 2026-10-19 | CODE | NEW | git-worktree-remove-junction #69 | coordinator | fix(server): removing a worktree on Windows no longer leaves junctions behind (#15833) |
| b87b13d414 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): report incomplete transcript usage scans (#15661) |
| b87e4634fc | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_19 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat2/goat2_parity_rg1-26edb99b3d9ff4d9 (br |
| b87fb48292 | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_19 | P0-01.8 acp (docs): lane doc, where ACP memory goes, the gated stdin writer, start and turn refusals, the regi |
| b8828d65cc | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_19 | keys: a store that could not be opened is tried again on the next use; the hourly prune starts at the first us |
| b8965f0bea | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_19 | chore(chase): record lane N16 review fix round ready at 40dadeb1aa (L105, L118 C4) |
| b8b223054e | 2026-12-04 | DUP | DUP | b112150392 | patch-id | goat2_salvage_w2h_sitenotes_v2: salvage W2-H: SQLite SiteNotes store, tab.note delivery and screen.run tab.rea |
| b8c0d97bbe | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(ui): G2 UI polish bundle (#639) |
| b8c2929bc0 | 2026-12-07 | DOCS | REJECT:docs-only | - | goat_19 | docs(design): PRD for async, single-flight, batched worktree cleanup (lane WC) |
| b8c6811760 | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(cua): readiness forgets its proof after sleep or a helper update, and captures like live pictures |
| b8d07eb852 | 2026-03-11 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Add downloads page and shared marketing layout (#802) |
| b8f6a5ec44 | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): Antigravity usage reads the default instance's T3 profile (#41155) |
| b8f766a971 | 2026-11-30 | DOCS | REJECT:docs-only | - | goat_19 | goat2_mobile_screens_prep: lane M-C prep: docs/lanes/mobile/M-C-prep.md, per phone screen v1 files, GOAT 2 fra |
| b8fc5b3f87 | 2026-12-01 | DOCS | REJECT:docs-only | - | goat_19 | docs(audit): full GOAT 1 (@916b5ccc1b2) vs GOAT 2 agent-behavior parity audit |
| b9116ef94a | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): agents read RTF paragraphs that end with a backslash (#30848) |
| b91c2ecc8a | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Pen: direct listener switch (direct.set), no behavior change (pen-lan-off slice 1) (#4142) |
| b921c573b3 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_opus_device_web_mobile_ux: Device web/mobile UX preview: GHEV live preview, device settings, preview sto |
| b92ebce0ad | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(terminal): keep project script commands out of shell history (#13903) |
| b9385e2200 | 2026-12-05 | CODE | COVERED | npm-global-install-is-only-shims | goat_19 | goat2_win_codex_npm R1: Windows program lookup fails closed: only absolute PATH entries, only native .exe/.com |
| b954d11f2f | 2026-12-06 | DUP | DUP | 30a40980fd | patch-id | fix(webhooks,scheduled-tasks): redact dot-path/outbox credentials and prevent ticker hot-spin |
| b96308fc5a | 2026-04-08 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Prepare datamodel for multi-environment (#1765) |
| b978affdb0 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_rp_publish_repo: right panel row 19: Publish repository (ClientFrame publish_repository): after an unkno |
| b97c8cd324 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): preserve registry service tracing key |
| b988daff58 | 2026-11-05 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat: worktrees are cleaned up by default, with a snapshot you can restore (#2555) |
| b991b9b9e6 | 2026-04-16 | CODE | REJECT:release-ci | - | goat_19 | Revert to Github Runner for Windows (#2103) |
| b99b3a1138 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_engine_codex_usage: lane B Codex usage freshness (lane E2): one account/rateLimits/read at open, empty s |
| b99e2e0810 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(provider): restore ported Claude reset behavior |
| b9aaff46e0 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(web): provider updates no longer pop toasts on launch (#23233) |
| b9afba59f4 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(web): show Claude workflow phases and members in Lineage (#12598) |
| b9b3702e04 | 2026-12-05 | DUP | DUP | 4c927be739 | patch-id | t31 goat2_p0_remote_dispatch_visible@088bfba0da2 (desk: html_csp_and_fragment.rs keeps the stack's version; th |
| b9d6c38676 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_chat_media_parity: S5: Mobile hairline collages, image error/retry, adaptive video aspect ratio & retry, |
| ba0da16c18 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_lifecycle2: R-L2 S7: macOS launchd user agent backend for goat2-host service install/status/restart/unin |
| ba35888c9c | 2026-11-21 | DUP | DUP | 337056afde | patch-id | test: fix SSH ownership and POSIX PATH fixtures |
| ba3af4d5e9 | 2026-11-18 | CODE | REJECT:refactor | - | goat_19 | refactor(server): move the git prompt context limits out of GitManager verbatim |
| ba3d630d5d | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(release): share desktop CJK fonts with bundled SSH runtimes |
| ba49e2bf34 | 2026-11-30 | DOCS | REJECT:docs-only | - | goat_19 | structure: apps/mobile + packages/v1 + v1 support files (M-0) |
| ba5ba0fb0f | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_neon_g20_v1_command_palette: feat(web): G20 replace custom palette with verbatim GOAT 1 v1-lift CommandP |
| ba65eae6bc | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_19 | docs(devlog): add a chase folder for following upstream T3 |
| ba670bbec2 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_19 | docs(chase): record U56 progress |
| ba69388ad6 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server-archive): Option A Wave 0 P0 fixes, browser cache sharing, and hc version check |
| ba79610d16 | 2026-09-28 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(web,mobile): say that removing a T3 Connect environment keeps its account registration (#14127) |
| ba8cc749e2 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(host/secrets): stage 0 hand-off state machine, lifted from v1 PreviewHandoffs |
| bab4b6f02b | 2026-08-16 | CODE | REJECT:ui-only | - | goat_19 | fix(web): align Windows update confirmation copy (#7208) |
| bac6fe7708 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(screen): the first observe after an input becomes its window evidence (#2289) |
| bac75bdcfc | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_19 | no-pre-exec FF R2-c: a start authorized before a stop, delete or settle of its thread is refused; a cancelled  |
| bac971826b | 2026-11-20 | CODE | COVERED-NOT-CITED | env-path-vs-PATH-casing (REF dropped on verification: Finds mixed-case PATHEXT during lookup; no duplicate cop | coordinator | fix(shared): honor Windows PATHEXT aliases |
| bad634bbe1 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(server): disposable machines groundwork: exact Pen route, attach switch, records and class (inert) (#3116 |
| bad8e65654 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_19 | R-L2 S9c: Windows uncertain-stop recovery in update; Windows service update re-enabled |
| baf9e23893 | 2026-11-13 | CODE | NEW | read-sharing-violation-during-replace #68 | coordinator | fix(pen): state reads retry a moment when a concurrent replace refuses the open on Windows (#3132) |
| bb12780e3a | 2026-11-29 | DUP | DUP | 25a132ca26 | patch-id | feat(web): P3-T header terminal drawer toggle and drawer <-> right-panel terminal move |
| bb3703b35b | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(scripts): find vp when the desktop artifact script runs under node |
| bb3dd97a16 | 2026-12-06 | DUP | DUP | 8effa0edf4 | patch-id | cxc/web-desktop-token-url-scrub: Security Wave 5 P1-3 (Web+Desktop): scrub #token/?token from window.location  |
| bb49ebf6e5 | 2026-03-06 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Add drag-and-drop project reordering in the sidebar |
| bb5a7a46fa | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_engine_sdk: P2-S follow-ups: Pi /compact steers answer once written and settle before TurnFinished/Exite |
| bb60ce4907 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(engine-sdk): helper driver (one Node helper per thread), JSONL transport, v1 capability literals, fake-en |
| bb631f165e | 2026-12-05 | DUP | DUP | 6401f7b82d | patch-id | t31 goat2_win_ssh_pin@8a38f40d0c1 |
| bb635b3cc6 | 2026-11-20 | CODE | REJECT:refactor | - | goat_19 | refactor(web): share attachment upload registry |
| bb7de864ef | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(web): the new thread is v1's draft hero (owner new-thread brief part 1, slice 1) |
| bbbb2882f0 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(cua): report host readiness and server tool availability |
| bbbf40ac3d | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_hot_1c_terminal: PART_HOT Wave 1c, terminal moved into goat2-host-terminal |
| bbcf01df9b | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_19 | docs(chase): record U62 final gate |
| bbe0c5038d | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_19 | docs(chase): record U14 port and verification |
| bbe500865f | 2026-10-20 | CODE | REJECT:repo-specific | - | goat_19 | fix(desktop): a slow PowerShell profile delays Windows startup by 5 s, not 10 (#19467) |
| bbe826993f | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(web): pending questions no longer squash the composer on narrow windows (#20391) |
| bbeb656442 | 2026-11-16 | CODE | REJECT:test-only | - | goat_19 | test(ssh): a same-version runner with new bytes is published without restarting the managed server |
| bbf0dc3588 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(cua): make screen lock refusals terminal |
| bbf7851c2d | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2-host-assets: start Chrome with posix_spawnp, not a pre_exec fork |
| bc0b8c4d68 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2(mobile): implement GOAT 2 wire methods (subscribeThread, commands, decisions) |
| bc119009ef | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2: address Opus 5.5 R1 findings (regenerate contracts, bound CDP fallback timeout, harden PID filter and p |
| bc14c15253 | 2026-11-18 | CODE | REJECT:refactor | - | goat_19 | refactor(source-control-gitlab): move the project label decoder to gitLabProjectLabels.ts |
| bc1835a62c | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_19 | Merge remote-tracking branch 'origin/goat2' into goat2_engine_acp-registry-host-2 |
| bc1f55190e | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Gate PR writes with fresh permissions and invalidate reads |
| bc24d98d16 | 2026-09-05 | CODE | REJECT:refactor | - | goat_19 | test(server): remove title prompt editorial snapshots (#10063) |
| bc4c14b942 | 2026-11-19 | CODE | REJECT:refactor | - | goat_19 | refactor(acp): split transport and registry test suites by behavior |
| bc606d30aa | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(brand): replace the remaining T3 icons with the GOAT mark |
| bc744f9390 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_19 | chore(device): install agent-device 0.21.36 |
| bc93ad0875 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_19 | docs(chase): record approved U37 btrfs row and final gate |
| bcb855a633 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(web): attach PDFs, ZIPs, and other files to a turn (#8236) |
| bcd4bb9652 | 2026-11-29 | DOCS | REJECT:docs-only | - | goat_19 | docs(parity): Parts 3-5 v1 behaviour specs - terminal, side chat, needs-you inbox, agent cursor, thread action |
| bcdf872ad0 | 2026-11-16 | CODE | REJECT:refactor | - | goat_19 | refactor(web): move workbook bounding out of officeArchive.ts, unchanged |
| bcef18ee74 | 2026-11-03 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): stop stalled login shell PATH probes (#2492) |
| bd098bdc58 | 2026-11-16 | CODE | REJECT:refactor | - | goat_19 | refactor(web): move the pull request diff slice model out of PullRequestCodeTab verbatim (room for upstream b8 |
| bd106c6a52 | 2026-11-17 | CODE | REJECT:test-only | - | goat_19 | test(server): type the Plan-mode registry case and the other thread's native ref |
| bd18617315 | 2026-11-23 | DUP | DUP | 901b745f29 | patch-id | fix(provider-acp-registry): a failed terminal sign-in shows what the login command printed (#39238) |
| bd2346eda2 | 2026-10-10 | CODE | REF | cmd-shim-reparses-argv #76 | coordinator | fix(server): refuse editor paths with line breaks or quotes when the editor is a Windows command shim (#17749) |
| bd37cbe2b1 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_19 | build(desktop): refuse to build unless typecheck and cargo test pass; plutil for strings; provenance |
| bd393b0e10 | 2026-11-29 | DOCS | REJECT:docs-only | - | goat_19 | decisions: thread view renders from lifted v1 code, Paper thread parts retired (owner 2026-11-29) |
| bd395e9e65 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): html previews say how their browser exited (#16872) |
| bd565bd179 | 2026-10-08 | CODE | REF | atomic-rename-loses-to-scanner #76 | coordinator | fix(shared): relay client install waits out a brief Windows file lock (#16998) |
| bd56e920b7 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | goat_19 | chore(deps): upgrade Effect to rc.112 and Alchemy to beta.76 (#10652) |
| bd62760ed0 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_19 | records(N4c): round-2 review of 928b1c5485 (APPROVE WITH NITS) and the reviewer's probe B (copied from /tmp/n4 |
| bd82eb0c40 | 2026-12-05 | CODE | REJECT:refactor | - | goat_19 | fix(ci,visualize): rustfmt 4 Visualize files, move LiveVisualFrame to v1/seam + record v1-lift adaptations, an |
| bd851c0203 | 2026-06-02 | CODE | REJECT:no-windows-mechanism | - | goat_19 | chore: add Alchemy reference repo subtree (#2918) |
| bd87653a8f | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_phone_stop_scope: P1 task visibility and stop scope: stop_agents cascades through nested wait-mode and p |
| bdae1a9826 | 2026-11-19 | CODE | REJECT:refactor | - | goat_19 | test(usage): move pooled quota column coverage into its own suite |
| bdb49d8c34 | 2026-11-19 | CODE | REJECT:repo-specific | - | goat_19 | fix(ssh): on Windows a Pen route is used only when the ssh that connects is Win32-OpenSSH |
| bdf27377e7 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_19 | chore(chase): port 37 upstream web panel fixes through 93cbca3fcbd (#3291) |
| bdfb83a6ab | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(usage): Claude accounts with a $0 monthly cap no longer leave a blank cell (#35341) |
| be118cfa95 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_19 | docs(chase): record U46 migration gate ruling |
| be26d7c4b7 | 2026-12-03 | DUP | DUP | 299e22a074 | patch-id | Resolve Claude managed paths on Windows |
| be2f2a142f | 2026-11-19 | DUP | DUP | 1e50dcc19e | patch-id | test(client): the Pen open-gate fixture registry has the live set method |
| be308beacc | 2026-03-05 | CODE | REJECT:no-windows-mechanism | - | goat_19 | Remove Cursor adapter from stack base |
| be42efbdd9 | 2026-11-30 | DUP | DUP | 0e8577b243 | patch-id | goat2_mcp_coding: add workspace search |
| be46bc662d | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(cua): agents on packaged macOS connect to computer use again |
| be4733ac09 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_19 | engine(P9): HostEnv live login-shell overlay handle (goat2-engine-api); Codex applies it at spawn and resolves |
| be53bbd850 | 2026-09-06 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(usage): show remaining quota instead of used (#9889) |
| be56fa43b0 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_19 | [codex] Preserve workspace root stat failures (#3278) |
| be597e8fb1 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_hot_w2_mcp_desk: W2-mcp: mcp/mod.rs, describe, code_run, circuit_breaker, operations, tests and router h |
| be67033b9e | 2026-10-21 | CODE | REJECT:test-only | - | goat_19 | test(server): make Windows test fixtures portable (#674) |
| be8b60ccfe | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(mobile): fit Android usage widgets to the available space |
| be957f42e1 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(browser): child-frame/OOPIF routing (BD-201), popup polish (BD-210), inline PDF read (BT-K09), and sync cl |
| be97bb6017 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_host_fixes: keyed MCP settlement follows v1 nothingRan instead of the retryable stand-in (owner, gaps ro |
| be9ef9cf10 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_screen_fixforward: P3-S fix-forward from the Dev smoke: ScreenCell action label names what the calls did |
| bea2e4febb | 2026-12-05 | CODE | COVERED | canonicalize-verbatim-path | goat_19 | goat2_win_forge_fetch: Windows background fetch and PR-checkout home (product) |
| beae2147a9 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(media): preview host files and stream videos across clients (#9023) |
| beb08dab89 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_19 | goat2_mobile_conn: M-A S4c: phone pairing request matches the goat2 host handler rules (R-D goat2_mesh_pairing |
| bec26c37d6 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(providers): provider.diagnose |
| becd01c252 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_19 | docs(chase): record next3 K8 SSH and desktop ports |
| bed270699c | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(cua): stop current control and admissions for escape |
| bed627647e | 2026-12-04 | DUP | DUP | a773e2a7f1 | patch-id | Codex home: a .. after a symlink in CODEX_HOME follows the link like the Codex CLI (GOAT 1 #3261) |
| bed7995e6e | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_19 | docs: point computer-use comments at ADR-0022 and drop the deleted adapter registry path (#1236) |
| bed923986f | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_19 | feat(mobile): guided reviews for pull requests (#18267) |
| bef801bd9a | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_19 | records(N15b): 14:34:20 follow-ups P3-1..P3-5 |
| bf0b85e4d2 | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_19 | goat2_win_code_mode_probe: next host start deletes cell AppContainer profiles left by a crashed host; failed d |
| bf0bd5cc07 | 2026-11-15 | CODE | REJECT:refactor | - | goat_19 | test(mobile): move the Decisions inbox host adapters into their own module |
| bf10319695 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_19 | P3-T parity: side chat shows the parent's answer in progress; terminal input, open folder and overflow follow  |
| bf166efc3e | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(desktop): keep AppImage mounted during server shutdown |
| bf21697ed7 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(usage): the OpenCodex pool answers a reset with paused, reauth or exhausted accounts in it |
| bf4efa6c75 | 2026-11-17 | CODE | REJECT:refactor | - | goat_19 | refactor: move self-contained pieces out of four files at their budget |
| bf4f3d7da6 | 2026-12-06 | CODE | REJECT:repo-specific | - | goat_19 | goat2_win_cua_compile: goat2-host-cua compiles, lints and tests on native Windows |
| bf55408a5c | 2026-09-15 | CODE | REJECT:no-windows-mechanism | - | goat_19 | fix(server): resolve Node for standalone helper scripts (#12033) |
| bf6678a70a | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | P3-B automation port core contract (owner decision 2026-11-30, P3-S agreed): closed CDP lease (input, reload,  |
| bf76535fe4 | 2026-07-18 | CODE | REJECT:repo-specific | - | goat_20 | fix(desktop): Validate WSL node version against engine range after probe success (#3621) |
| bf93d7aaf6 | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_20 | goat2_git_live_refresh_s3_deskA: goat2_git_live_refresh_s3: combined s2+s3: live commit/push hook progress (GI |
| bf9c828aef | 2026-03-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | Make provider model lists dynamic based on auth context (#1556) |
| bfadf521e6 | 2026-12-05 | CODE | REJECT:test-only | - | goat_20 | goat2_win_service_test_compile: goat2-host-service: test-only: Unix-only fixture helpers cfg(unix) so the lib  |
| bfe95c5f2e | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(goat-bot): reply file cards match full paths only inside this server's artifacts folder (#3032) |
| bfed447196 | 2026-12-07 | DOCS | REJECT:docs-only | - | goat_20 | docs(design): pen-lan-off plan r2 (code-join discovery, usable-relay migration, Windows in slice 2, lifecycle) |
| bff0db3824 | 2026-10-17 | CODE | REJECT:release-ci | - | goat_20 | ci: run only the goat-ci tasks a pull request reaches and trigger dev CI by hand (#323) |
| bff2b1dbc4 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_update_full_archive: goat2 update --archive stages the whole archive folder like install-goat2-server.sh |
| bff9497bbe | 2026-12-04 | CODE | REJECT:refactor | - | goat_20 | W2-service: git mv service/, ssh/, update.rs, config.rs into goat2-host-service (pure renames) |
| c0087705e2 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(web): fake host answers a cursorless subscribe_cards like the real host (no cards_reset; reset only for a  |
| c00898f03f | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(engines): address strict C-gate Round 1 P1 findings (symlink/empty-id guard, control redaction, HTTP 400/4 |
| c0279b45d8 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(cua): Linux elements show checked, mixed and expanded state instead of selected (#2181) |
| c028861492 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(server): one preview session model for browser tabs and computer use (#1217) |
| c032800fe3 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | Implement durable bot proposals and review commands |
| c03333c492 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(thread-store): native agent itemId / firstItemId (lane C C5-10): the latest updating item moves with last |
| c04d15d3be | 2026-06-04 | CODE | REJECT:no-windows-mechanism | - | goat_20 | document vp instead of mise |
| c0545a2d00 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_20 | records(N4): coordinator 16:53:08 part 1 verbatim; answers on the restart size and P3-2 with P3-1 |
| c05dece141 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_20 | docs(chase): record U42 terminal lane |
| c0702bc9a1 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_20 | records(N14): review part A of 2a94ed4deb (BLOCK) and the reviewer's two probe tests (copied from /tmp/n14a-re |
| c0731d38d3 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(acp): leaving full access takes back the mode GOAT wrote; unknown never keeps acting |
| c07516a339 | 2026-12-05 | DUP | DUP | 34f7839989 | patch-id | goat2_deflake_vcs_broadcaster_and_wiring: forge: harden live VCS status watcher retries, batch macOS FSEvents, |
| c07575f573 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(server): show finished paragraphs and code blocks while the response streams (#11062) |
| c0773d13ad | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_20 | chore: GOAT owns its package metadata, security reporting and contribution guide (#1667) |
| c07ac592d8 | 2026-04-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix: bump `electron` version to v40.9.3 and add it to our trusted dependencies (#2427) |
| c08093c2b1 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(shared): Windows .cmd shims no longer print DEP0190 on every spawn (#19385) |
| c086460ee4 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2(host,engines): fix CUA desk admission, MCP dispatch, SDK external MCP, handoff races, and bot routing |
| c08a03f7c4 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_20 | perf(server): opening a long thread reads from its latest segments, not its whole history (#33305) |
| c0a3761cce | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_p7_host_events S5: bot work rows on the wire (Working / Waiting for you / Waiting reset / No progress /  |
| c0a7917070 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_20 | Add pull request write contracts |
| c0d8d18490 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(step 3i): unpin clears a key set while unpinned (v1 clears both); fake host implements pin/unpin/reorder w |
| c0daebc65f | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(web): a held registry id that the list now shows for another instance is dropped for a fresh one (review 2 |
| c0db68afb4 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_20 | Port ACP wake evidence and preferential buffer eviction |
| c0dbd8281e | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): keep the agent cursor visible at its last spot across cells, rebinds, and waits while a turn runs |
| c0de6bd1b1 | 2026-10-15 | CODE | NEW | electron-gui-cli-missing-console-stdin #72 | coordinator | fix(cli): t3 triage and prompts work from the desktop app's t3 on Windows (#20162) |
| c0e09f323a | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(web): render nested markdown images correctly (#8501) |
| c103ed1613 | 2026-11-19 | CODE | REJECT:test-only | - | goat_20 | test(client): the Pen link release fixture registry has the live set method |
| c11e94424f | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_20 | wip: subtask state at handoff to macbookpro2 (unreviewed, incomplete) |
| c1245518d0 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): overlapping VCS status refreshes share one follow-up refresh |
| c132dfc8dc | 2026-11-06 | CODE | REJECT:release-ci | - | goat_20 | Deploy apps/marketing from 9d87b1b5fa5c04951243b23b955973ac406d7b2a |
| c13959f1ba | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_20 | merge goat2_ui: thread sidebar top from v1 (owner new-thread brief part 2) — v1 SidebarThreadHeader (search, p |
| c13afd9388 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_screen_run_port: P3-S: typed AppEngine port + FakeApp for the app half of screen_run (crates/goat2-host/ |
| c13e9f89a9 | 2026-02-09 | CODE | REJECT:no-windows-mechanism | - | goat_20 | Restore git toolbar via websocket backend |
| c13f7d93ff | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(release): ship a Linux .deb that updates itself (#13575) |
| c14bcca103 | 2026-08-11 | CODE | NEW | node-pty-conpty-term-not-set #73 | coordinator | fix(server): advertise 256-color TERM on Windows terminals (#5693) |
| c14d9778de | 2026-11-17 | CODE | REJECT:refactor | - | goat_20 | refactor(web): move updateFileLinkReveal out of FilePreviewPanel, verbatim |
| c15ca3e4c8 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_20 | records(N4): N4d window fixed, head eb46f07428 (coordinator 17:34:10 verbatim) |
| c163d502dd | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_20 | perf(server): avoid full patches for checkpoint summaries (#9694) |
| c1674b85fd | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_win_mcp_keys: refusal marker keeps a refused Windows keys store refused (decision (b) + refusal marker) |
| c179f56cc4 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_win_store_write_gate: review R2 delta (read-only data folder: no upload sweep, no draft writes; uploads  |
| c1a7c54e8e | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_20 | wip(web): adapt v1 thread components |
| c1c2d5401d | 2026-08-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat: let an environment publish themes as a file (#8569) |
| c1e70b5f8c | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(web,mobile): render Codex citations and artifact templates (#8584) |
| c1ec1915fc | 2026-07-12 | CODE | REJECT:no-windows-mechanism | - | goat_20 | [codex] Add Android mobile support (#3579) |
| c1ff6ab3d6 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(web): move viewer controls outside media and restore arrow navigation (#11470) |
| c20877ab85 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_20 | docs(chase): record U59 final review correction |
| c20d5429af | 2026-11-15 | CODE | REJECT:refactor | - | goat_20 | refactor(server): move the Claude Agent SDK query runner out of ClaudeAdapterV2.ts |
| c231323bbc | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(screen): preserve person stop through desktop replies |
| c23d3a5276 | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(web): Boat cloud machines show the Boat logo and state in Fleet (#659) |
| c251e41b5e | 2026-09-04 | CODE | REJECT:test-only | - | goat_20 | test(desktop): make path fixtures and timeouts host-portable (#9568) |
| c253687203 | 2026-11-18 | CODE | REJECT:test-only | - | goat_20 | test(server): say the pending-subscription case covers GOAT's side only |
| c25b606a96 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix: computer use app chips show the app's own icon (#2574) |
| c26f00f059 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2-host-device: fix C-Gate R1 findings for physical iOS wiring |
| c298de03d8 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_slack_sota_helper_ai_ux: TS-only engine-helper Slack helper: agent sessions/status, assistant prompts an |
| c29976458a | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): open Cursor links in classic IDE mode (#11498) |
| c29be07f7f | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_timeline_render: P3-R slice 1: tool-call visibility switch on Settings > General (v1 ToolCallVisibilityR |
| c29c7e585c | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | P3-B automation port core, review FAIL on bf6678a fixed: content-free AutomationNavState in state events (no u |
| c2a51f32a9 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_coding_ui2_cleanup_preview: P5-U2 worktree cleanup preview on C5-37: v1 WorktreeCleanupNotice + Worktree |
| c2c4185e17 | 2026-09-06 | CODE | REJECT:repo-specific | - | goat_20 | fix(web): onboarding installs agents without needing Node or npm (#10402) |
| c2ce096224 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_ts_p6_voice_images: web: composer screenshots attach like GOAT 1: every GIF/JPEG/PNG/WebP/HEIC image is  |
| c2e3b0feab | 2026-12-06 | DUP | DUP | 8985853616 | patch-id | secret-redaction: add v2 token rules, PEM/JWE/case-insensitive auth, linear-time json-secret-pair, and split s |
| c2e5804f18 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): close a WebSocket that has been silent for two minutes (#403) |
| c305c00183 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2: address Round 2 review findings (host-binary service dispatch, residency bridge guard, reqwest update c |
| c316e6b206 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(contracts, engine-api): Part 2 step 1 - provider driver kinds, capabilities, probe, instructions/launch,  |
| c31f2d63f6 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(devices): report missing Android emulator tools on SSH hosts |
| c3214d5d5e | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_20 | records(next3-K1): fix round P2-1, P2-2, P3-1 pre-commit; quote 01:14:39, 01:17:54, 01:20:03 |
| c322b0b7e5 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_terminal_scripts3: P3-T project script terminals (run side, lifted v1 control exported as V1ThreadProjec |
| c336b090dd | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(usage): revalidate retention before pruning Cursor history |
| c34865fec7 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): the unrestorable-worktree precheck leaves cloud threads alone (N6-P3-2) |
| c34e65278e | 2026-12-05 | DUP | DUP | 40a3dadbaa | patch-id | Expand renningg attribution survey |
| c36434a8a6 | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_20 | Merge remote-tracking branch 'origin/goat2' into goat2_engine_acp-registry-host-2 |
| c369b9d777 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_files: P3-F slice 3: workspace_read_file / workspace_write_file / workspace_asset_url contracts (lane C  |
| c377d1ca17 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(shared): release relay install locks on cancellation (#10585) |
| c38e4a362f | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): provider add resumes only effects it can prove (#852) |
| c39274968c | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_pen_connection_path_join: review R1 fixes: path line and host parser carry a relay URL without userinfo/ |
| c393c6760c | 2026-12-05 | CODE | REJECT:test-only | - | goat_20 | goat2_phone_tailscale_no_relay_pen: goat2_phone_tailscale_no_relay: pen/mobile test-only: a phone pairs and di |
| c39bebb583 | 2026-11-18 | CODE | REJECT:refactor | - | goat_20 | refactor(web): move the timeline's failed-run helpers out of MessagesTimeline.logic |
| c3a0c44d21 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_cua_fake_driver_start_event_driven: Make all CUA fake-driver startup event-driven; Opus APPROVE db667908 |
| c3a16de595 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): preview navigation leaves a page whose script never yields (#36365) |
| c3a36af872 | 2026-10-15 | CODE | REJECT:refactor | - | goat_20 | refactor(github): all GitHub GraphQL on effect/graphql, one request policy for REST and GraphQL (#19224) |
| c3ca80b645 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_20 | chore: test samples and settings examples stop naming upstream maintainers (#1758) |
| c3caceade1 | 2026-09-05 | CODE | REJECT:repo-specific | - | goat_20 | perf(shared): skip duplicate PATH entries and per-probe tracing (#9618) |
| c3cc46edb3 | 2026-12-05 | DUP | DUP | 74fd9d15f5 | patch-id | t31 goat2_win_code_mode_probe@19fdc656003 (desk resolved: Cargo.toml ) |
| c3d2575307 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_20 | Match git text boundaries and remote base |
| c3d7da7962 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_win_store_write_gate: review R1 fixes (read-only open writes nothing; upload bodies stream outside threa |
| c4056260a6 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | P3-R McpApp web: lift v1 McpAppFrame + client-runtime mcpApps, GOAT 2 mcp_app_request seam adapter, demo-host  |
| c408737628 | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(desktop): V2 imports stashed prompts and drafts from the V1 profile (#15072) |
| c410107270 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_20 | records(SF1): SF1b row, coordinator messages to 16:53:08; record closed |
| c412c55e14 | 2026-11-16 | CODE | REJECT:refactor | - | goat_20 | refactor(server): move four blocks out of files at their code budget |
| c4273bc1b6 | 2026-11-30 | DUP | DUP | 5e3c55ee4d | patch-id | Implement conditional MCP workspace writes |
| c49f1dc088 | 2026-12-05 | CODE | REJECT:release-ci | - | goat_20 | probe: goat2-fleet on Windows (never merge) |
| c4bf4456f4 | 2026-11-18 | DUP | DUP | 2e74ae4880 | patch-id | fix(acp): Devin terminals no longer inherit the launching thread's T3 MCP credentials (#26652) |
| c4cdc33924 | 2026-12-06 | DUP | DUP | 0b1eecf91d | patch-id | cxc/memory-sync-and-bot-safety: enforce remote memory sync caps/secret scan, proposal crash recovery, and Slac |
| c4d0fb7033 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(contracts): handoff review r1 - branded unknown target, no URLs in hand-off text, ECMAScript whitespace pa |
| c4d9924682 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_20 | docs(chase): record U62 retarget rulings |
| c4df7ffd5e | 2026-11-17 | CODE | REJECT:refactor | - | goat_20 | refactor(server): move the webhook delivery row out of ScheduledTaskService |
| c4fd0d76c2 | 2026-11-19 | CODE | REJECT:refactor | - | goat_20 | refactor(client): consumers read the live registry as on dev; the registry alone keeps Pen routes out while th |
| c50013db17 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(claude-cloud): accept folder trust automatically; mark cloud providers (#772) |
| c509897b32 | 2026-10-19 | CODE | REJECT:test-only | - | goat_20 | test(server): MCP telemetry test supplies its own provider registry (#604) |
| c50b0b4ef8 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(web): make WSL settings searchable (#8881) |
| c50d19d6e6 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_neon_w6_command_palette: Wave 6-W2: Cmd+K/Ctrl+K Command Palette & Global Thread Search UI (instant loca |
| c512299647 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(screen): app waitFor can wait for an element to disappear, proven by verify_state (#2363) |
| c513f7e496 | 2026-11-20 | CODE | REJECT:refactor | - | goat_20 | refactor(shared): move Windows executable shim resolution |
| c5202f780e | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(server): keep the host awake while agents work |
| c52498fe32 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(acp,cua,mcp,contracts,ws,web): close 6 P0 security & bricking regressions (P0-7) |
| c542ce3369 | 2026-04-01 | CODE | REJECT:no-windows-mechanism | - | goat_20 | [codex] migrate Effect.fn in apps/server/src/git/Layers/ClaudeTextGeneration.ts (#1625) |
| c555dc73bf | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_computer_use: P3-U slice 1: host cua module with a typed goat-cu adapter (driver release cua-driver-rs-v |
| c570a7514b | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): reverting to a checkpoint restores skip-worktree files |
| c57a04b722 | 2026-09-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | perf(release): start Windows builds without waiting for the Linux job (#14027) |
| c57ac3a9cc | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2(desktop,web): fix tray CUA kill-switch, routines wire contract, updater policy/i18n, and web UX safety/a |
| c57aef8090 | 2026-12-04 | DUP | DUP | 88ab4925e7 | patch-id | c19 deskA/stopsc |
| c581deae9e | 2026-11-29 | CODE | REJECT:product-feature | - | goat_20 | feat(lifecycle): headless install scripts (sh, ps1); service reinstall restarts (launchd bootout race, systemd |
| c58bb9391f | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_20 | docs(chase): lane N3 record: palette test fix merged, integration head ab59bbdacc |
| c58e26f22f | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_timeline_render_2b_v2: P3-R slice 4: host get_turn_item (PRD item.readOutput, v1 getTurnItem + WireProje |
| c5a4d494f1 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_20 | records(K10): fix round on 4fa174d23c, pushed c31dfe1c41 |
| c5ab3b9771 | 2026-12-04 | DUP | DUP | b2426d4f8d | patch-id | P0-01.8 engine half: lane doc (design, helper/CLI child limit, slices) |
| c5ba5d10a3 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(mcp): agents list, add and remove saved desktop connections |
| c5bbf3d149 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | goat_20 | chore(deps): bump the npm_and_yarn group across 1 directory with 3 updates (#12411) |
| c5bcca0e1c | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): type the verbatim Explorer spawn failure |
| c5d7309152 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(mobile): replace custom Markdown rendering with Enriched (#16979) |
| c5e16aca5c | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(screen): preserve terminal selection and launch errors |
| c5f3131485 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_20 | docs(chase): record U14 port and verification |
| c6050454ad | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(desktop,updates): automatic restarts wait for the person to be away and never take focus (#4157) |
| c60b48d4f1 | 2026-12-05 | DUP | DUP | 299a2b9b03 | patch-id | goat2_deflake_widget_coalescing: goat2_deflake_widget_coalescing: host-ws widget coalescing timer starts one p |
| c619ce6855 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_20 | docs(chase): record U18 review round 3 fixes and verification |
| c6235df700 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | release: move the cua-driver artifact code out of the four over-budget release files |
| c62f0ef766 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_files: P3-F slice 4: workspace search in the host files module (v1 WorkspaceSearchIndex search/searchCon |
| c63c7631f7 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(engine-helper): add initial OpenCode SDK driver |
| c6518d7a9b | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(opencodex): report local inventory and pair compatibility (#689) |
| c65c9babb4 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_p6_storage_scan_host: Q11 S1: read-only measure_storage RPC + storageMeasure capability + TS client: bou |
| c6627f2ea2 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_bot_routines_silent_s3a: W3-Routines S3a: [SILENT]/nothing_to_do endings are a normal success with no no |
| c664a2e041 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | Lift the v1 thread terminal drawer and connect it to the host |
| c666e67a29 | 2026-11-18 | CODE | REJECT:refactor | - | goat_20 | refactor(web): move the PR Summary tab's Section to PullRequestSummarySection.tsx |
| c666fb91db | 2026-11-28 | DOCS | REJECT:docs-only | - | goat_20 | chore: commit Cargo.lock (binary workspace); structure: desktop real, apps/server gone |
| c6760e96d3 | 2026-12-07 | CODE | COVERED | canonicalize-verbatim-path | goat_20 | fix(windows): list_refs passes git a plain --git-dir, not a verbatim path |
| c676a5fc92 | 2026-11-14 | DOCS | REJECT:docs-only | - | goat_20 | docs(pen): a Windows desktop shows Pen machines, and its two limits |
| c696c1298e | 2026-12-05 | DUP | DUP | 43ea12e077 | patch-id | goat2_win_rooted_paths: refuse Windows rooted commit staging paths (/x, \x) before git; Windows test pins ACP  |
| c6a8f83776 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_files: P3-F serves C5-23 browse_directory (v1 filesystem.browse for P5-U's Add project): files/browse.rs |
| c6b4131c76 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_20 | chase(t3): merge upstream main f0dd86f164 (cycle 261026) (#1767) |
| c6b52d2b6a | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): Cursor, Grok and fx sessions keep one environment and credential for their lifetime (2/3) (#3208) |
| c6be793ddd | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2: close W1 wiring debt (CI workflow, desktop updater backend, MCP instructions parity, open_machine & che |
| c6c9655b3d | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): a Linux server admits apps approved after computer use started (#1871) |
| c6ed021ce2 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_20 | chore(chase): port 29 upstream project and source-control fixes through 93cbca3fcbd (#3211) |
| c7081e32b3 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_desktop: Dev app: no inspector in the installed build (EnableNodeCliInspectArguments fuse off unless GOA |
| c710ca5002 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_contracts_c531: C5-31 inbox.unreadable (lane E; review PASS ad09a9a1459 + P3 bd2145cf4e5) and C5-32 host |
| c717e91c34 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(cua): desktop observe diffs explain cut reads, drop numbers of cut rows, and never resend since after a dr |
| c71e71b5ac | 2026-02-21 | CODE | REJECT:no-windows-mechanism | - | goat_20 | more effect: scoped layers |
| c7222ca4df | 2026-08-25 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(claude): compact old threads before they burn through usage (#8144) |
| c727d1219f | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(web): Compact chip follows Claude's real prompt cache TTL (#17945) |
| c730e47b9a | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | Lift pinned Ghostty terminal renderer and assets into GOAT 2 |
| c73b45480f | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): threads without a project no longer need Git installed (#17959) |
| c743239b5e | 2026-02-14 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fmt |
| c74804f990 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(web): Fleet shows one OpenCodex pool quota per Home (#704) |
| c74f0a749d | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_20 | chore(chase): port 20 upstream Claude adapter fixes through 93cbca3fcbd (#3222) |
| c787b67e04 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_20 | records(K4): record second integration merge and READY checks |
| c78e323924 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(memory): implement Memory v2 core folder-first storage, bounded history/revert, and Bekko hybrid search ( |
| c799552952 | 2026-12-05 | CODE | REJECT:test-only | - | goat_20 | goat2_win_host_mcp: test-only: the project.clone canonical example gets a drive on Windows too, and the not-ab |
| c7a697967a | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(desktop): voice input records on macOS and transcribes on the device showing GOAT (#2017) |
| c7b00ec6c7 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(browser): agents can use a tab the person claims in their own browser (#2288) |
| c7b375e9b0 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_20 | [codex] Structure Electron window failures (#3276) |
| c7b41e7648 | 2026-11-17 | CODE | REJECT:refactor | - | goat_20 | refactor(server): move the schedule update mode rule out of OrchestratorMcpService |
| c7bf24b99e | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | P3-B automation port contract, P3-S review delta: dynamic masking of current field and cookie values (v1 pageS |
| c7dc3cbd06 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): keep mise-owned npm packages manual-only (#9927) |
| c7f23c4668 | 2026-09-13 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(cli): add t3 update for self-contained installs (#11451) |
| c7f8404d2e | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_20 | perf(server): fork threads load faster when local turns fill the first page (#20104) |
| c83c3659ce | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_20 | cua(desktop,release): cross-OS Esc/activateDesktopApp, Mini-HUD/sessionLockGuard, and GOAT2_BUNDLE_LINUX_CUA p |
| c842c6f5b9 | 2026-08-11 | CODE | REJECT:no-windows-mechanism | - | goat_20 | Add hourly past-24-hour usage view (#6170) |
| c84d5c72b4 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): scope thread CLI credentials across providers (#1004) |
| c856bbf285 | 2026-11-18 | CODE | COVERED | env-path-vs-PATH-casing | goat_20 | fix(acp-registry): inherited NPM_CONFIG_PREFIX no longer overrides the managed npm prefix on Windows (#38839) |
| c85dc64268 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | goat_20 | feat(mobile): support Duo in the shared iOS app (#12648) |
| c8648d6bef | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2(host): split ws/mod.rs into 8 production and 16 test submodules (zero behavior change) |
| c88ad125e5 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_engine_codex_outputmeta: lane B slice 13a: shared Rust port of v1 compactDynamicToolOutput (readers for  |
| c89798ecb1 | 2026-02-19 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix naming with annoying hacks |
| c8ad4b8135 | 2026-08-10 | CODE | COVERED | npm-global-install-is-only-shims | goat_20 | fix(shell): add ~/.local/bin to the Windows CLI resolver so native-installed providers are found (#5074) |
| c8afb600ee | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(host/bot): slice 2a round 2 (pool cc-03 FAIL, 2 P1): write_bot_notes without expectedRevision only writes  |
| c8d4599cbb | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(web): gap G10 and the draft hero review P3s on 938852c — the model chip stays on one line and truncates it |
| c8d936b9cc | 2026-10-26 | CODE | REJECT:release-ci | - | goat_20 | Deploy apps/marketing from c6b4131c7679c24086998b2153492b7b60d7fe37 |
| c8daa8dedd | 2026-11-15 | CODE | REJECT:test-only | - | goat_20 | test(desktop): the DOM test project gets its own setup, as upstream |
| c8e1ace355 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_mobile: M-0 mobile lift: GOAT 1 apps/mobile + v1 package closure (packages/v1/*, @goat/*) at 916b5ccc (8 |
| c9063f03ea | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | goat_20 | perf(desktop): speed up Windows update installation (#6169) |
| c90d146a29 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_20 | perf(desktop): bounded tail virtualizer, zero-jump load-earlier, WS coalescing, and O(tail) host replay |
| c916df53b0 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(server): stale provider update results clear once the provider is up to date |
| c91ce8bd5b | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_20 | docs(chase): record U53 merge review |
| c94dc7a23e | 2026-11-16 | CODE | REJECT:refactor | - | goat_20 | refactor(server): move the MCP service shape out of OrchestratorMcpService.ts verbatim |
| c954940413 | 2026-11-30 | CODE | REJECT:test-only | - | goat_20 | goat2_host_inbox_feed_tests: test-only: inbox feed tests wait on feed milestones (Host::inbox_feed_settled: th |
| c95bc5b14a | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_20 | docs(chase): record U62 review follow-up |
| c97c6b7836 | 2026-03-07 | CODE | REJECT:no-windows-mechanism | - | goat_20 | Enforce minimum Codex CLI version (≥0.37.0) before starting sessions (#404) |
| c982d58b36 | 2026-11-09 | CODE | REJECT:release-ci | - | goat_20 | ci: run goat-ci gate jobs on the lidge pool for trusted runs (#2758) |
| c995c5427a | 2026-11-18 | MERGE | REJECT:no-windows-mechanism | - | goat_20 | Merge chase/t3-261114-next3-pre-usecomposersend into chase/t3-261114-next3 |
| c9a6750bc9 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_20 | Wire pull request checkout through host and clients |
| c9b5b5638e | 2026-12-06 | DUP | DUP | 655a489e95 | patch-id | S4-Browser R1 fixes: close all 4 P0s and 5 P1s + P2/P3 hardening |
| c9b98a0852 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_20 | docs(chase): append U29 merge note |
| c9c73f1c1c | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_20 | docs(chase): finish U55 implementation record |
| c9c89316f9 | 2026-11-18 | CODE | REJECT:refactor | - | goat_20 | refactor(mobile): move ThreadDetailScreenProps out of ThreadDetailScreen.tsx |
| c9d56c7fb6 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_worktree_remove_nonblocking: worktree removal: blocking fs off the Tokio runtime, bounded answer after m |
| c9e77eec6a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | perf(cua): reclaim idle CUA resources across host, Windows helper, desktop, and web |
| ca1a15057f | 2026-12-06 | DUP | DUP | 046ad58ac7 | patch-id | goat2_release_linux_cua_fallback: release: Linux release legs ship no cua-driver until a glibc 2.28 build exis |
| ca2a775f7f | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(memory): guard suggestion routes and retain in-flight accepts |
| ca2a813900 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_20 | chore(desktop): remove a committed patch backup |
| ca2c4e310f | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | P0-01.8 opencode (contract): EngineSession::withdraw_memory, default Ok; the registry agent session forwards i |
| ca2d579d2c | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2-host-device: keep installer children in SpawnGate until try_wait confirms exit |
| ca37b19cf8 | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | goat_20 | fix(web): show selected model in context window tooltip (#4772) |
| ca5ffeb0fe | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_20 | goat2_files: P3-F viewer follow-ups: plan saves keep a client-side outside-path refusal on v1's typed writeFil |
| ca695adaa3 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(chat): sent messages keep the spaces typed at the start of a line |
| ca69f7e9db | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): share pre-add restore markers by canonical Git checkout |
| ca6b18148c | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_21 | records(next3-K1): quote coordinator B |
| ca750e523b | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_21 | wip(web): BranchToolbar + thread details card lift list (v1 BranchToolbar*, ThreadDetailsPanel/Card/Section/Co |
| ca7e1774ab | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_21 | docs(chase): N6 lane record and card row (orchestrator retry 2) |
| ca86a3c7de | 2026-10-30 | CODE | REJECT:ui-only | - | goat_21 | fix(server): desktop input reads goat.12 point, hit and authoritative window closure (#2210) |
| ca9b13138f | 2026-11-20 | DUP | DUP | 73f4429a22 | patch-id | fix(acp-registry): detect droid, glm, and vibe flavors for local commands (#39618) |
| ca9fce91bd | 2026-10-16 | CODE | REJECT:test-only | - | goat_21 | test(memory): include revert migration in registry suffix assertion |
| caa8a0db98 | 2026-09-04 | CODE | REJECT:ui-only | - | goat_21 | fix(desktop): quit immediately on a second shortcut press (#9657) |
| caab2fdbac | 2026-09-04 | CODE | REJECT:ui-only | - | goat_21 | fix(web): render draft PRs in gray (#9537) |
| cabac780f5 | 2026-09-05 | CODE | REJECT:test-only | - | goat_21 | test(desktop): cover WSL hashes through runtime resolution (#10285) |
| cabc93bad3 | 2026-07-03 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Make the thread composer read as elevated liquid glass (#3668) |
| cad2c93616 | 2026-08-10 | CODE | REJECT:no-windows-mechanism | - | goat_21 | feat: multi-provider pull requests page with in-app reviews (#4849) |
| cad3f93e76 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_21 | feat(host): worktree card wiring - start_thread workspace strategy, preparation before the first run (prefligh |
| cad4704398 | 2026-11-03 | CODE | REJECT:test-only | - | goat_21 | test(server): gate soak on launched workload |
| cadc5e12fa | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): Codex usage answering after three seconds is no longer dropped |
| cae38193bc | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(test): honor short TMPDIRs on macOS and enable the Windows temp leak guard (#354) |
| caed8dfb5c | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_21 | perf(server): bound shell-snapshot callers with indexed filters and share repo-wide git metadata across worktr |
| cafe620e01 | 2026-10-11 | CODE | REJECT:ui-only | - | goat_21 | fix(desktop): tooltips no longer open under the Windows and Linux window controls (#17672) |
| cb019bd5a9 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_mcp_coding: group MCP registry and enforce metadata contracts |
| cb0553ea39 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | feat(markdown): render LaTeX across web and native mobile (#18735) |
| cb05de7e8f | 2026-11-23 | DUP | DUP | 2f575cbba8 | patch-id | fix(cursor): models added to the account run in workspaces that already ran Cursor (#39246) |
| cb0ce90ce4 | 2026-12-05 | MERGE | REJECT:no-windows-mechanism | - | goat_21 | Merge remote-tracking branch 'origin/goat2' into goat2_p10_owner_host_deskA |
| cb0e2b71c8 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(agent-surface): retry keys and reconcile reads for uploads, thread organization, schedule updates and orig |
| cb116c9779 | 2026-10-25 | CODE | REJECT:ui-only | - | goat_21 | feat(web): keyboard shortcuts for the Files panel and file viewer (#1478) |
| cb2c07a419 | 2026-10-23 | CODE | REJECT:repo-specific | - | goat_21 | fix(server): confirm omitted remote models before refusing dispatch (#893) |
| cb3d95c174 | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): release oversized pull request diff cache entries (#12523) |
| cb452108a2 | 2026-12-05 | CODE | REJECT:test-only | - | goat_21 | goat2-host-projects tests: run on Windows (home via HOME then USERPROFILE like clone.rs; expected paths built  |
| cb47143417 | 2026-11-12 | CODE | REJECT:repo-specific | - | goat_21 | fix(scripts): worktree setup's npx fallback runs, and a wrong-Node vp no longer ends setup (#3022) |
| cb49e5d720 | 2026-08-28 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(opencode): handle child approvals, stops, and model catalogs (#8480) |
| cb4eaa08f7 | 2026-11-19 | CODE | REJECT:refactor | - | goat_21 | refactor(pi): move model context helpers out of adapter |
| cb65643b07 | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | goat_21 | chore(deps): Effect 4.0.4 and OpenCode 2.0.28, dropping the patches they made unnecessary (#19213) |
| cb780b3eed | 2026-12-07 | DOCS | REJECT:docs-only | - | goat_21 | docs(design): UX ledger: #4149 and #4152 landed, #4162 open, R4 at 768, R15 |
| cb87ceb8f1 | 2026-11-17 | CODE | REJECT:refactor | - | goat_21 | refactor(web): move the composer model state derivation out of composerDraftStore, verbatim |
| cb9d8a38b0 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_w3_browser_perf_reclaim: browser resource reclamation & performance across host-assets, browser-helper,  |
| cba7dd7781 | 2026-09-13 | CODE | REJECT:product-feature | - | goat_21 | feat(desktop): allow disabling the local environment (#9194) |
| cba9c615f2 | 2026-11-30 | DUP | DUP | 0e8577b243 | patch-id | goat2_mcp_coding: add workspace search |
| cbbb4f2d10 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(ssh): name Tailscale, ProxyCommand, host key and timeout failures (#379) |
| cbe8052020 | 2026-07-30 | CODE | REJECT:no-windows-mechanism | - | goat_21 | feat(web): pasting a huge screenshot now compresses it instead of erroring (#4967) |
| cc26c4847c | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_pen_code_join: goat2_pen_connection_path_join slices 2+3 in one squash (code_join carries the replanted  |
| cc3a2c5d62 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_21 | docs(chase): update U53 progress and security ruling |
| cc435d5267 | 2026-10-23 | CODE | REJECT:refactor | - | goat_21 | refactor(server): move GOAT SSH runtime helper commands out of sshHelper (#827) |
| cc50039792 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(ci): goat pre-push guard matches remotes case-insensitively |
| cc5427f39c | 2026-10-17 | CODE | REJECT:repo-specific | - | goat_21 | fix(server): worktree removal by path no longer follows a thread's symlink |
| cc5e88e41c | 2026-11-23 | DUP | DUP | 5613900ff1 | patch-id | fix(acp-registry): each Mistral Vibe model shows its own thinking levels (#38556) |
| cc60753aa2 | 2026-09-04 | CODE | REJECT:test-only | - | goat_21 | test: stop path and platform tests depending on the host OS (#9564) |
| cc79743970 | 2026-11-15 | CODE | REJECT:refactor | - | goat_21 | refactor(mobile): move branchBadgeLabel into new-task context presentation |
| cc7a203c20 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(desktop): limit the recovery probe to navigation commands |
| cc7cb84d1a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_bot_pool_brain_failover_s1c2: W2-Pool-1 S1c-1 + W2-Pool-2 S1c-2 (one squash, s1c2 sits on s1c1 6efc98836 |
| cc8a5243e2 | 2026-10-31 | CODE | REJECT:product-feature | - | goat_21 | feat(mobile): live preview note editor in a WebView (notes WYSIWYG option A) (#2265) |
| cc9e6db04b | 2026-11-19 | CODE | REJECT:release-ci | - | goat_21 | ci(records): carry dev's goat-ci.yml so record pushes pass the workflow guard |
| cc9fc5ee2b | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_21 | docs(chase): record K12 review fixes and gate results |
| cca083f3ca | 2026-11-19 | CODE | REJECT:repo-specific | - | goat_21 | fix(server): keep nested worktree search within the workspace |
| ccaa58e393 | 2026-02-12 | CODE | REJECT:no-windows-mechanism | - | goat_21 | terminal links |
| ccacff5d30 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_21 | next3 K5: rows e4025c8528..5984bbb36e, merge, gate, NOT RUN; READY |
| ccad9f69aa | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Use T3 Device panel for mobile testing (#12414) |
| ccb0e0cf56 | 2026-02-09 | CODE | REJECT:no-windows-mechanism | - | goat_21 | more cleanup |
| ccca13dcf4 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_21 | perf(server): expanding a wide ignored folder no longer classifies every child (#20062) |
| ccd4d4e3b5 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_21 | chore: remove remaining user-visible T3 branding (#99) |
| cce425b3a8 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_contracts_c541: C5-41 plan A MCP contracts (G29/G31): ThreadStartMcpInput target {providerInstanceId, mo |
| ccf220be20 | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | goat_21 | docs: make the standalone installer the primary way to get the CLI (#11696) |
| ccf8331600 | 2026-06-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | [codex] Align diagnostics and telemetry Effect services (#3189) |
| cd005b0fc3 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_thread_actions_delete_ui: P5-T web: the row menu Delete is live: v1 confirm question, then host delete_t |
| cd1d9c0326 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server,web,mobile): the computer use approval card says once what is asked, without the run id or ISO time |
| cd3ca3da2a | 2026-10-23 | CODE | REJECT:ui-only | - | goat_21 | fix(copy): say GOAT instead of T3 Code in connection banners, CLI hints and docs (#943) |
| cd4b977777 | 2026-10-24 | CODE | REJECT:product-feature | - | goat_21 | feat(shared): Windows observations report checked, mixed and expanded from UI Automation (#1341) |
| cd69df4750 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): find the resource monitor when the server runs from its build output (#23965) |
| cd6ecb755d | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_21 | docs(chase): record U10 desktop verification |
| cd744af6ad | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(usage): keep proxy account rows distinct across environments |
| cd83838dd4 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_21 | pr_card_state S1: contracts, store wire-only strip, host-forge tombstones/discovery/refresh-epoch |
| cd882c4d86 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Test registry post-settle continuations |
| cd8ab94a3c | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_coding_ui_find_bar_2: P5-U ThreadFindBar: v1 find bar lifted onto the GOAT 2 timeline (Cmd+F and the row |
| cd91ec75f3 | 2026-06-13 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Remove outdated plans for shared HTTP MCP server and visible preview browser automation via CDP. Consolidate a |
| cdb04885cc | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_21 | docs(chase): record U45 follow-up ruling |
| cdb1cabfd7 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_21 | docs(chase): next PR 2 after #3519: card 10.027 and next2-pr-plan.md |
| cdc529b3f9 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(dev): generated files no longer restart the dev server, and submodule worktrees resolve to themselves (#14 |
| cdd1750069 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_21 | docs(chase): record K2 Rule 3 ruling and final gate |
| cdd63fe815 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_21 | chore(chase): squash U59 provider runtime recovery and restart |
| cde54732a1 | 2026-11-18 | CODE | REJECT:refactor | - | goat_21 | refactor(contracts): move the MCP thread pull request entry out of orchestratorMcp.ts |
| cde9caecbd | 2026-10-15 | CODE | REJECT:repo-specific | - | goat_21 | perf(server): replace Windows PowerShell port polling with netstat (#18524) |
| cde9d75cba | 2026-12-07 | DUP | DUP | 6f6e72a9ca | patch-id | cxc/w10-engine-helper-opencode-policy-and-shutdown: honor nativeSubagentLimit=0 in OpenCode 1/2, cap opencode2 |
| cdedfac7e1 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_21 | wip(web): new thread shows v1 BranchToolbar under the composer (Local / Select ref; v1 context strip, ChatView |
| cdfecb36a6 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_21 | [codex] Structure workspace file system errors (#3274) |
| ce151e690a | 2026-12-04 | CODE | REJECT:repo-specific | - | goat_21 | fix(desktop): explain Windows computer use restart failures |
| ce1c4b062a | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_21 | docs(chase): record U59 retry ruling |
| ce2707b823 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | perf(desktop): show connecting splash while the local backend starts (#19706) |
| ce28ed51d7 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_21 | records(next2-N12): lane done, n12c merged at d12958d037; coordinator 16:30:54 quoted |
| ce31a064bb | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(pen-relay): close Round 1 adversarial findings (4404 zero-oracle, XFF/CF-IP, lock-free JWKS, iat revocatio |
| ce557a6e9e | 2026-10-23 | CODE | REJECT:product-feature | - | goat_21 | feat(cli): goat call, goat describe and registry-generated commands (#938) |
| ce5a5b0d95 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(desktop): the Windows computer use helper accepts its app across signing certificate renewals (#2925) |
| ce66008d8d | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_p0_cua_privacy_cancel: P0-01.2 (GOAT 1 #1303), contract + host + desktop (one squash, carries goat2_p0_c |
| ce7fd85230 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Add the project agent tool contracts (C5-2a) |
| ce85c8a61a | 2026-11-03 | CODE | REJECT:repo-specific | - | goat_21 | fix(scripts): worktree setup checks Node and steps past a broken corepack pnpm (#2495) |
| ce87dc79fb | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): opening a folder without Git installed no longer shows a spawn error (#14942) |
| ce94feeea1 | 2026-04-18 | CODE | REJECT:no-windows-mechanism | - | goat_21 | feat: add opencode provider support (#1758) |
| ce96ad0b61 | 2026-02-25 | CODE | REJECT:ui-only | - | goat_21 | UI fixes |
| ce9c21035f | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_p1_spawn_chrome_desk2: Chrome via posix_spawnp with CDP fds 3/4; fd test probes host fds >= 5 (approved  |
| ce9e4d451b | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(antigravity): MCP calls through call_mcp_tool show the tool, not "Ran command" (#39474) |
| ceac188f8c | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_21 | docs(backlog): P2 row for ACP registry agents without post-settle wake continuations |
| cecce88a86 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_21 | P0-03.3 split: the live orphan watchdog moves to its own slice |
| ced2a91b1b | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_21 | feat(mcp): agents pin the reviewed head when merging a pull request (#2200) |
| ced8ab032c | 2026-12-05 | DUP | DUP | 50a3032f70 | patch-id | t31 goat2_win_tests_projects_codex@93a6d2e3b8e |
| cee0abf85a | 2026-12-03 | DUP | DUP | a9cbe63f9e | patch-id | Test Claude skill discovery through USERPROFILE |
| cef8330992 | 2026-11-06 | CODE | REJECT:no-windows-mechanism | - | goat_21 | chore(chase): follow t3code main through 42a0e917cf (#2561) |
| cefef98d81 | 2026-12-05 | CODE | REJECT:release-ci | - | goat_21 | goat2_pen2_bundle: P0 Nightly: the Pen 2 node goat2-pen ships beside goat2-host in every release bundle (serve |
| cf07d06321 | 2026-05-28 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Extract independent web cleanup from mobile stack (#2855) |
| cf24816145 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(memory): long conversations can save memories again; forget, move and suggestions are one step (#3756) |
| cf2991030d | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Add thread find bar from GOAT v1 |
| cf2f18937c | 2026-10-20 | EMPTY | REJECT:no-windows-mechanism | empty diff | auto | fix(server): file saves no longer follow symlinks out of the workspace (#18819) |
| cf3beb89d6 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(redaction): prevent checkbox 'on' & non-HttpOnly UI cookies from tripping redaction_refused (BD-216) |
| cf3d0b0499 | 2026-12-07 | CODE | COVERED | detached-child-console-windows | goat_21 | fix(windows): start every background child with CREATE_NO_WINDOW (engines, cua, screen, speech, git, forge, de |
| cf5ec24473 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Enable Codex Plan mode and inherit it for child threads |
| cf69d0cfd0 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): writer off the event loop, reserved outbox lanes, bounded startup and settlement admission, and a |
| cf7025196a | 2026-11-23 | CODE | REJECT:no-windows-mechanism | - | goat_21 | perf(desktop): provision SSH runtimes on demand in release builds (#3855) |
| cf758e9a1b | 2026-11-03 | CODE | REF | msys-rewrites-slash-args #76 | coordinator | fix(ssh): find existing servers on Git Bash Windows hosts (#2455) |
| cf7e7f7160 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_21 | P3-G WP3 S6a: fake PR read routes behind test-only forge injection (production Inner.forge stays None: every P |
| cf82199186 | 2026-10-11 | CODE | REJECT:test-only | - | goat_21 | test(server): ACP teardown tests pass on Windows hosts (#17080) |
| cf83bc46fb | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(ssh): keep runner bytes source-free and refresh the runner baseline (#395) |
| cf87c3df1b | 2026-11-07 | CODE | REJECT:repo-specific | - | goat_21 | fix(server): the Library lists only paths it can open and reports read failures |
| cf8bae7688 | 2026-10-21 | CODE | REJECT:test-only | - | goat_21 | test(provider): record Codex weekly-only usage snapshot (#687) |
| cf94072fd8 | 2026-11-18 | CODE | REJECT:refactor | - | goat_21 | refactor(pi): move piSubagentOutput out of the adapter verbatim |
| cf9729d5ee | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_21 | perf(server): bound terminal history by bytes (#9748) |
| cf97ad28d2 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_hot_w2_cli_desk: W2-cli: cli/** and connect.rs moved into goat2-host-cli (L5), pure renames except cli/u |
| cf98d54c2c | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(host/worktree): review round 1 - v1 log redaction ported (PEM bodies across lines), git deadlines cover th |
| cf9f236c80 | 2026-04-10 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Add headless `t3 serve` pairing output (#1871) |
| cfa76eab67 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(web): preserve context usage when forking threads (#22075) |
| cfaf55306e | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): decisions from threads on other hosts can be read and answered from the origin (#1453) |
| cfaf72dbfb | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | goat_21 | perf(ssh): the fact age gate reads bash's clock instead of starting date (#2786) |
| cfafb4bb54 | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(codex): a slow but healthy Codex no longer shows as Unavailable (#15945) |
| cfbd1457ad | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): show diffs for projects outside the server cwd (#17724) |
| cfbfbca6e0 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(provider-opencode): render native reads without XML envelopes (#21507) |
| cfd4cba0d6 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_contracts_c5batch: lane C contracts C5-23/25/27/28 + C5-24 doc P3: browse_directory (P5-U/P3-F; review P |
| cfe41c57cb | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | goat_21 | feat: replace the GOAT mark with B2 horns and regenerate app icons |
| cfea07faa4 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_21 | records(10.028): K10 threadActivity.ts :274 claim; K7 cuts done |
| cff41b0be2 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_cm_2325_w2j: test Seatbelt outbound connect EPERM in macOS isolation probe |
| d007218bbc | 2026-11-29 | DUP | DUP | 8d3f498140 | patch-id | goat2_mcp_coding: strengthen registry contract coverage |
| d015a220d5 | 2026-10-31 | CODE | REJECT:product-feature | - | goat_21 | feat(cua): allow an app for a conversation or always, and skip the card when you named it (#2274) |
| d019934eae | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_21 | feat(mobile): the Usage tab shows Fleet when you reach more than one machine (#2264) |
| d01bcef37b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_mcp_reply_delivery S2a: goat://threads/<id>/replies MCP resource with resources/read and subscriptions/l |
| d031055e7e | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_pen_connection_path_join slice 2: Part 10 #2a tailnet_peers_list: the online tailnet devices not in this |
| d03df9f247 | 2026-10-15 | CODE | REJECT:product-feature | - | goat_21 | feat(memory): bound search windows and maintain scoped counters |
| d04fd19258 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2(host,pen): address R1 review findings (two-step login, entitlement persistence, webhook IP/lock/SQLite h |
| d0799fc60f | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_21 | docs(chase): record F3579 compatibility before implementation |
| d07a07f33c | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_21 | feat(mobile): keep pull requests available offline (#18351) |
| d09e503ef9 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_21 | feat: kept-machine route paths refuse a disposable machine, and Hub devices show its class (#3258) |
| d0a73b56c2 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): threads woken by notifications no longer load their whole history (#19423) |
| d0b8d6306b | 2026-08-12 | CODE | REJECT:no-windows-mechanism | - | goat_21 | feat(connect): deregister account environments from any client (#4844) |
| d0be639e07 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_host_fixes: keyed MCP call outcomes survive a host restart (v1 ToolAdmission.ts / settlementOf @916b5ccc |
| d0e0421742 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_hot_1a_skills: PART_HOT Wave 1a, skills moved into goat2-host-skills |
| d0e95ce89e | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(web): registry instance ids handed out this session are never released, so overlapping adds of one agent o |
| d1034d62b2 | 2026-10-02 | CODE | REJECT:ui-only | - | goat_21 | fix(web): diff panel opens on all branch changes, not just uncommitted (#15005) |
| d10bd1360a | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | goat_21 | perf(desktop): cache compiled JavaScript between launches (#13501) |
| d10f90fd4a | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_21 | merge goat2_ui: one GOAT 1 face engine for every bot (owner FACE FINAL, PRD goat2-design b794ff3) — v1 goatBot |
| d114e2772d | 2026-07-16 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Prevent duplicate project workspace roots (#3829) |
| d12da198ad | 2026-06-16 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Use `fff` for workspace search queries (#3099) |
| d14a86a70f | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_neon_browser_oopif_pdf: fix(desktop,browser-helper,screen): BD-201 child-frame/OOPIF ancestor fence & fa |
| d154f9218b | 2026-11-21 | CODE | REJECT:ui-only | - | goat_21 | fix(web): localize desktop update feedback (#3786) |
| d15909af15 | 2026-05-12 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Use Effect child process for editor launches (#2659) |
| d17d850818 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_21 | docs(chase): record U18 fix round 5 verification |
| d189bfef04 | 2026-10-24 | CODE | REJECT:test-only | - | goat_21 | test(ci): rename gate result check runs Git Bash on Windows (#1189) |
| d197b30ed1 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_21 | records(next3-K1): R6, the 5ec7251 correction, 36254ab82e pre-commit (IV (i) hunks, D2 rg list); quote 22:45:3 |
| d19b452c6a | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(bot-waits): review R1 P1/P2 |
| d1b22f1f4f | 2026-12-05 | CODE | REJECT:release-ci | - | goat_21 | chore(computer-use): pin Cua Driver 0.73.1-goat.1 (#4101) |
| d1b4ce93f2 | 2026-10-20 | CODE | REJECT:repo-specific | - | goat_21 | fix(server): Vite+ provider installs get update prompts on Windows (#19887) |
| d1cb55b96d | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_lifecycle2: R-L2 S5b: install-goat2-server.sh/.ps1 replace only our own launchers (link resolving inside |
| d1eeb16247 | 2026-09-09 | CODE | REJECT:ui-only | - | goat_21 | fix(web): middle-click pastes in the terminal on Linux (#11018) |
| d1f7dd36c4 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_21 | records(SF1): fix round READY at 410daab8e6 |
| d207275a43 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(cua): refuse capture file arguments on every desktop (#1819) |
| d20df15100 | 2026-11-23 | DUP | DUP | 7a6463cb14 | patch-id | test(server): npm-owned Codex in the mise shim test asks npm for the latest version |
| d243b09296 | 2026-10-19 | CODE | REJECT:repo-specific | - | goat_21 | fix(server): recover missing initial Codex usage tiers (#21899) |
| d249e628ee | 2026-03-06 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Stage production icons for desktop builds and publish (#168) |
| d265257a04 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): terminal requests no longer deadlock with a restore running its setup (#3682) |
| d26771c6a0 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): NixOS container and systemd-nspawn veths are no longer advertised as LAN routes (#32140) |
| d26917c34d | 2026-10-24 | CODE | REF | node-path-host-delimiter #76 | coordinator | fix(scripts): check:changed selects POSIX test paths on Windows (#1188) |
| d28077e585 | 2026-09-04 | CODE | REF | ps-quoted-path-is-expression #76 | coordinator | fix(server): quote copied native provider update commands (#9856) |
| d2925ae882 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_21 | docs(chase): next3 K7 ruling quoted, first commit, move-out claims |
| d29e2989d6 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(p0-9): rollback ordinal guard, tray CUA stop, compact instructions, CUA plan/session gates |
| d2b2085254 | 2026-11-23 | CODE | REJECT:repo-specific | - | goat_21 | fix(shared): Windows command discovery no longer blocks the event loop (#27391) |
| d2b8f95fbc | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_ts_p6_i18n_sweep_s4: goat2_ts_p6_i18n_sweep S4: TS-only: desktop app menus, tray, context menus, dialogs |
| d2bcb5ea8e | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Revert "fix(ssh): SSH setup on a host without gzip says gzip is missing (#35389)" |
| d2c4ad897d | 2026-11-29 | DUP | DUP | 8d3f498140 | patch-id | goat2_mcp_coding: strengthen registry contract coverage |
| d2d0aaf959 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_remote_lift_fix: CI fix: lifted apps/web/src/v1/components/BranchToolbar.tsx back to v1 bytes (Repo Hygi |
| d2dc28e4db | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_21 | cxc/cua-pixel-redaction-and-privacy: Security P0-1: pure-Rust PNG/JPEG 8x8 DCT pixel blackout redaction + Reti |
| d2e6c82709 | 2026-03-28 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Skip a unit test that is using a bash script on Windows (#1490) |
| d2eeacd8cc | 2026-09-10 | CODE | REJECT:product-feature | - | goat_21 | feat(devices): connect simulator hosts over SSH (#10856) |
| d2f49eb780 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(memory-v2): address M3 review P1-1 outbound peer trust, P1-2 real Bekko manifest, P1-3 L1 preservation |
| d3037064e6 | 2026-08-01 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): make remote updates rollback-safe (#5181) |
| d30d319c1e | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_p6_fleet_usage S1: provider account keys and every machine's limits feed |
| d313a6af5a | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(acp-registry): keep managed npm commands out of user PATH (#37542) |
| d31ef72868 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_mcp_coding: group MCP registry and enforce metadata contracts |
| d33086fbd6 | 2026-11-06 | CODE | REJECT:product-feature | - | goat_21 | feat(voice): dictate through a chosen environment with explicit model permission (#2562) |
| d33d27ac54 | 2026-10-19 | CODE | REJECT:product-feature | - | goat_21 | feat(ssh): remove old runtime versions nobody uses (#394) |
| d359789ed4 | 2026-07-15 | CODE | REJECT:no-windows-mechanism | - | goat_21 | docs: Add T3 Code Legal Docs (#3972) |
| d35a854e1a | 2026-11-20 | DUP | DUP | 93beeb8498 | patch-id | fix(antigravity): accept UTF-16 text attachments with a BOM (#39456) |
| d36b7da248 | 2026-10-20 | CODE | REJECT:release-ci | - | goat_21 | fix(desktop): macOS release signing works on macOS 26.6 runners (#22277) |
| d36bbc177d | 2026-03-01 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Unify provider runtime events and add Cursor adapter layer |
| d37085651c | 2026-10-24 | CODE | REJECT:product-feature | - | goat_21 | feat(contracts): short descriptions and guides for host, hub, connection and memory (#1038) |
| d39f42c30f | 2026-11-14 | CODE | REJECT:repo-specific | - | goat_21 | fix(server): suppress redundant keybindings change emission on unchanged revalidation (#23775) |
| d3a423828e | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_21 | records(N4): N4c setup shell after a restore, head 4fa20e693f |
| d3c2fc7316 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_21 | feat: GOAT-global MCP servers and skills, shown apart from provider ones (#2583) |
| d3c93752e5 | 2026-02-14 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Adopt Base UI components and improve editor open behavior |
| d3cbd57c67 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_21 | Advertise managed removal only where ownership identity can be verified |
| d3dca44c2b | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(device): launch older Android emulators and report boot failures (#22012) |
| d3e6cf1676 | 2026-11-28 | DOCS | REJECT:docs-only | - | goat_21 | chore: update Cargo.lock for the merged workspace |
| d4086d024f | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_fleet_place: goat2-fleet placement attempts on the control record (fixed key = record attempt identity,  |
| d40ef3fdff | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_21 | records: next3-T1c (T1c lease-order pins, 259883c788) |
| d420a20644 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_diff_comments: line comments follow-up (P3-D slice 4, review r1 P2s): sent comments show as chips in the |
| d42197a49f | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(web): verify snapshot clipboard images before rich import |
| d427d3c386 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_21 | fix(server): the notes reader refuses special files and flags a just-over tail |
| d445fdba5d | 2026-10-20 | CODE | REJECT:repo-specific | - | goat_21 | fix(desktop): restart prompt returns after relaunching with a downloaded update (#18095) |
| d464fc75f3 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_21 | goat2_slack_sota_host_runtime: goat2_slack_sota_host_runtime: Slack SOTA lane 3 host runtime (terra xhigh R2 A |
| d4698090c8 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_21 | providers: scan host skills before the probe, so a probe's row lands as it returns |
| d4751eb9fb | 2026-12-07 | CODE | REJECT:ui-only | - | goat_22 | goat2_desktop_redesign_subagents: feat(web,mobile,engines): desktop redesign + DESIGN.md SSOT, PR inbox, provi |
| d489dcb51b | 2026-11-29 | CODE | REJECT:ui-only | - | goat_22 | goat2_ui: work carried over from before the GOAT 2 clean start |
| d48e487827 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(screen): tab cells answer dialogs, upload, evaluate, read logs and fill secrets (#2270) |
| d494fd56f0 | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_22 | merge goat2_thread_actions: agent thread.organize in the host (McpHost::thread_organize on lane C ThreadOrgani |
| d49e10571d | 2026-12-05 | CODE | REJECT:test-only | - | goat_22 | Keep release verifier tests within line budget |
| d4ab95c19d | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2(web,thread-store,memory,host): fix V8 snapshot leak, zstd recovery scan, SQLite WAL hygiene, and Wave B- |
| d4ae957823 | 2026-12-06 | DOCS | REJECT:docs-only | - | goat_22 | goat2_chat_media_parity_docs: docs-only: update goat2_chat_media_parity lane ledger and wind-down open items ( |
| d4ba9e9618 | 2026-06-13 | CODE | REJECT:no-windows-mechanism | - | goat_22 | Document browser preview phase 0.5 findings and plans |
| d4be6e9535 | 2026-10-15 | CODE | REJECT:repo-specific | - | goat_22 | fix(files): saves refuse to overwrite changes made on disk |
| d4ee48413e | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_22 | docs(chase): record U29 handoff cleanup fix |
| d4fd1ea020 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_22 | P3-T parity: side chat shows the parent's answer in progress; terminal input, open folder and overflow follow  |
| d502821647 | 2026-11-29 | DUP | DUP | 22f6a32c53 | patch-id | fix(web): P3-T terminal tab close closes its host terminals; tabs drop unlisted terminals |
| d50b99216d | 2026-11-13 | CODE | REJECT:repo-specific | - | goat_22 | fix(server): provider CLI installs are pinned and verified, and always need a person's approval (#3103) |
| d52cc382d4 | 2026-11-23 | DUP | DUP | 8f10c7af90 | patch-id | fix(client-runtime): prefer newer completed compaction over stale liveUsage (#39024) |
| d532047235 | 2026-12-06 | CODE | REJECT:release-ci | - | goat_22 | goat2_cua_zero_fallback_ratchet: computer use zero fallback (goat2_cua_zero_fallback_provision@1fcededf9d7 + d |
| d547e3b12a | 2026-09-17 | CODE | REJECT:refactor | - | goat_22 | chore(deps): upgrade Effect to rc.115 and Alchemy to beta.78 (#12326) |
| d550b829bd | 2026-08-15 | CODE | REJECT:ui-only | - | goat_22 | fix(web): stop clipping the changed-files expand hover on Windows (#6545) |
| d559f24299 | 2026-12-05 | DUP | DUP | a71375ad7b | patch-id | goat2_win_core_paths: goat2_win_core_paths: test-only + doc comment: host-core Windows tests pass plain (non-v |
| d55dc84dc7 | 2026-12-05 | DUP | DUP | bfadf521e6 | patch-id | goat2_win_service_test_compile: gate the Unix-only fixture helpers of the runtime install tests so goat2-host- |
| d586a6982b | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_22 | docs(chase): record U14 port and verification |
| d5b9410086 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(mobile): paste the phone clipboard into the terminal (#9199) |
| d5bd4a5e07 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_bot_context_rotation_and_branching: bot context rotation (context_budget/idle_cold_context, restart-safe |
| d5d48742c9 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(codex): require Codex 0.156 and regenerate its protocol (#13481) |
| d5e6f69810 | 2026-10-19 | CODE | NEW | recursive-mkdir-drive-root-eperm #68 | coordinator | fix(server): cloning into a new folder directly under a drive root no longer fails (#18265) |
| d5e9768e72 | 2026-11-12 | CODE | REJECT:repo-specific | - | goat_22 | chore(chase): port remaining cycle 261110 commits (#2908) |
| d5e9d909f8 | 2026-10-22 | CODE | REJECT:release-ci | - | goat_22 | fix(release): extract Cua Driver with Windows tar on Windows desktop builds (#737) |
| d5f0dba12b | 2026-11-30 | CODE | REJECT:ui-only | - | goat_22 | goat2_browser: P3-B slices 2a+2b: Screencast and Recording modules (rest of the v1 Manager.ts split), screensh |
| d5f1a4f3e6 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_22 | docs(chase): next3 K10 record: R9-R11, the integration merge, the gate |
| d6025c1858 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_22 | no-pre-exec FF R1-a: a program that cannot be exec'd is a failed start again (review P1) |
| d608709188 | 2026-10-18 | CODE | REJECT:ui-only | - | goat_22 | fix(desktop): ignore snapshot shortcut repeats during flight (#11037) |
| d60f6e971f | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix: cut websocket throughput in half by pruning activity payloads (#4622) |
| d61552040e | 2026-11-03 | CODE | REJECT:release-ci | - | goat_22 | chore(computer-use): pin Cua Driver 0.38.0-goat.19 (#2500) |
| d62dc175e3 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(web): side chats as Side 1, Side 2 tabs of the right panel (P3-T, PRD part3/side-chat.md) |
| d63d6e8812 | 2026-10-22 | CODE | REJECT:product-feature | - | goat_22 | feat(server): verified Cua Driver 0.37.0 lifecycle with telemetry off (#665) |
| d64335bb59 | 2026-09-08 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(codex): name the usage limit and its reset instead of relaying "out of credits" (#10473) |
| d648f7ec82 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_22 | docs(chase): record U56 model selection progress |
| d64c998e3e | 2026-12-06 | CODE | REJECT:repo-specific | - | goat_22 | cua(helper,status,permissions,driver): stat-fingerprint cache, codesign dedupe, TCC/grantee fixes, and Win/Lin |
| d64f20d923 | 2026-12-02 | CODE | REJECT:refactor | - | goat_22 | goat2_cm_2325_w2j: address Opus 5.5 review R1 (no pre-redaction notify slicing, ordered MCP progress flush, bo |
| d64fc106da | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(web): P3-T header terminal drawer toggle and drawer <-> right-panel terminal move |
| d65025aaae | 2026-12-05 | CODE | COVERED | npm-global-install-is-only-shims | goat_22 | t31 goat2_win_codex_npm@92f0230d4ea |
| d65c160914 | 2026-11-23 | DUP | DUP | b8f6a5ec44 | patch-id | fix(server): Antigravity usage reads the default instance's T3 profile (#41155) |
| d662658cb9 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_22 | records(next2-N9a): review verdict and merge (12:41:08 verbatim), follow-ups READY at 538a7d6aea, card row |
| d66af91c8e | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(ssh): find lsof before an SSH runtime replacement stops the server (#657) |
| d66fea4531 | 2026-12-05 | CODE | REJECT:release-ci | - | goat_22 | goat2_pen2_desktop: ship the Pen 2 node goat2-pen beside goat2-host in every desktop bundle |
| d6776c8314 | 2026-12-05 | CODE | REJECT:product-feature | - | goat_22 | goat2_win_mcp_keys: goat2_win_mcp_keys: durable keyed MCP outcomes on Windows behind a verified owner-only des |
| d677adf5fb | 2026-11-12 | CODE | REJECT:product-feature | - | goat_22 | feat(server): Pen target side for mesh members, built and switched off (#3011) |
| d67dc43867 | 2026-12-02 | CODE | REJECT:ui-only | - | goat_22 | feat(desktop,web): restore Desktop SnapShot bridge, shortcut, composer & settings wiring (S4-08) |
| d6802b4acf | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(usage): omit Cursor warning when no login is saved (#13820) |
| d6841e9098 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(server): MCP thread list and read report every linked pull request (#17454) |
| d68ce8ad84 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_engine_claude_attachments_readonly: Claude attachments folder read-only via Edit/Write deny rules in --s |
| d692d5e20b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_pm_0845_plan_followups: Plan follow-ups: Codex Plan capability per provider (ServerProviderEntry.planMod |
| d6a11b82e6 | 2026-12-05 | DUP | DUP | 50a3032f70 | patch-id | t31 goat2_win_tests_projects_codex@93a6d2e3b8e |
| d6eb386e3d | 2026-05-03 | CODE | REJECT:no-windows-mechanism | - | goat_22 | planning |
| d6ed393255 | 2026-03-05 | CODE | REJECT:no-windows-mechanism | - | goat_22 | Render changed files as expandable tree with aggregated diff stats |
| d6f291303d | 2026-09-20 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(server): surface ACP stderr when cursor-agent exits at session start (#12625) |
| d6f3af7719 | 2026-10-10 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(web): omit underlines on markdown image links (#17728) |
| d6f47ff972 | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(providers): run Muse Code as a native provider (#17082) |
| d6fefe8dca | 2026-11-30 | DUP | DUP | 19d7226699 | patch-id | goat2_mcp_coding: bring upstream html.render and bot notes entries under the registry contracts |
| d7034db4c8 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_22 | docs(chase): append U01 review round 2 |
| d70b631b4f | 2026-12-04 | CODE | REJECT:refactor | - | goat_22 | goat2_hot_0b_api: PART_HOT Wave 0b, api moved into goat2-host-api |
| d711607bf0 | 2026-12-05 | DUP | DUP | bf93d7aaf6 | patch-id | goat2_git_live_refresh_s3_deskA: goat2_git_live_refresh_s3: combined s2+s3: live commit/push hook progress (GI |
| d714e51862 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_22 | next3 K5: lane moved to pen-mac-studio; 21:38:37 ruling quoted |
| d715c2e56b | 2026-08-15 | CODE | REJECT:repo-specific | - | goat_22 | fix(server): let slow provider CLIs raise their discovery probe budget (#6223) |
| d737385514 | 2026-11-15 | CODE | REJECT:ui-only | - | goat_22 | fix(desktop): browser panel can approve local HTTPS certificates |
| d73dbefaf9 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(desktop): refresh the GOAT launcher with the local environment off |
| d7475dfdb4 | 2026-12-03 | CODE | REJECT:test-only | - | goat_22 | goat2_n12b_1725_product_races: goat2_n12b_1725_product_races: P1 memory watcher post-IO ordering (InternalMuta |
| d74b086aaf | 2026-03-05 | DOCS | REJECT:docs-only | - | goat_22 | split: move Claude SDK and plan doc to sibling stack |
| d74f0a3d83 | 2026-10-27 | CODE | REJECT:ui-only | - | goat_22 | fix(server): Linux agent screenshots show only GOAT's own window capture, never the driver's last frame (#1683 |
| d769c178a0 | 2026-12-05 | DUP | DUP | a9691577ca | patch-id | t31 goat2_device_stream_speed@a9691577ca7 |
| d7748b7225 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_resend_missing_worktree_mcp: a start (and Resend) restores a removed managed worktree in place from its  |
| d7950ac153 | 2026-08-04 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(server): generate durable thread titles (#5357) |
| d7969264de | 2026-05-03 | CODE | REJECT:repo-specific | - | goat_22 | Add remote repository publish and discovery support (#2482) |
| d79a046a13 | 2026-11-09 | CODE | REJECT:ui-only | - | goat_22 | fix(cua): allow all apps unless strict guards are on (#2747) |
| d7abd7f3bb | 2026-08-14 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(web): refresh workspace layouts and tool activity |
| d7b21cc816 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_22 | docs(chase): record U59 crash budget ruling |
| d7bc3a2f49 | 2026-10-20 | CODE | NEW | windows-load-average-always-zero #72 | coordinator | feat(server,web,mobile): a host that drops because it froze now says why (#22213) |
| d7c88dfca2 | 2026-11-13 | CODE | REJECT:release-ci | - | goat_22 | chore(computer-use): pin Cua Driver 0.47.24-goat.1 (#3149) |
| d7cf8aaa8d | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_22 | perf(client): stop thread streams when unused (#9740) |
| d7d6d4395d | 2026-10-19 | CODE | REJECT:repo-specific | - | goat_22 | fix(ssh): wget-only hosts retry transient download errors, and misconfigured Windows hosts say how to fix them |
| d7d7f8f3eb | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | goat_22 | perf(web): resume syntax highlighting from completed lines (#11196) |
| d7dcc1e1ca | 2026-12-03 | CODE | NEW | windows-pipes-cannot-use-posix-poll #73 | coordinator | goat2_cm_2325_w2j: Code Mode KV notify and seatbelt hardening |
| d7eda36ba6 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_l3b_w2e_cua_audit: W2-E privacy-bounded computer-use audit and history association; independent Opus APP |
| d7f0f7ec11 | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_22 | chore(chase): port 27 upstream server and provider fixes through fa2f4ff2a2 (#2836) |
| d7f3b72548 | 2026-10-22 | CODE | REJECT:refactor | - | goat_22 | fix: no more em dashes in product copy (#23799) |
| d7f4418e2d | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(host/worktree): review round 7 - each output stream keeps its own redaction state, a header after a dangli |
| d8077e13aa | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_screen_run_relay: P3-S slice 2a stage 3: desktop adapter for the tab relay (apps/desktop/src/screen/Scre |
| d80e80ea22 | 2026-10-14 | DOCS | REJECT:docs-only | - | goat_22 | docs(memory): reflect WP4 relay trust and lane boundaries |
| d81b6aa0f4 | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_22 | goat2_win_join: backlog P1 GOAT 2 host cannot drive Pen 2 on Windows (control socket unsupported) |
| d82f3a638e | 2026-10-22 | CODE | REJECT:product-feature | - | goat_22 | feat(server): Windows SSH runtimes update themselves when idle (#644) |
| d83ce9f5de | 2026-10-23 | CODE | REJECT:test-only | - | goat_22 | test(desktop): unit tests stop installing Electron on first import (#1006) |
| d8422c58d2 | 2026-11-03 | CODE | REJECT:product-feature | - | goat_22 | feat(server): GOAT owns Codex app-servers it runs outside its process |
| d84da51d6a | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_22 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat/goat2-pi-verify-04-eb6eb032e8d788ee (b |
| d8555b0026 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2: register host.status in mcp::tests registry checks |
| d85eb09421 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_host_fixes_usage2: providers list carries each instance's latest rate limits (ServerProviderEntry.usage, |
| d876e5d711 | 2026-10-28 | CODE | REJECT:repo-specific | - | goat_22 | fix(desktop): repeated server crashes pause with a recovery dialog instead of restarting forever (#2016) |
| d8798dd7e9 | 2026-10-15 | CODE | REF | env-path-vs-PATH-casing #76 | coordinator | fix(shell): normalize Windows PATH keys in copied environments (#19965) |
| d8aa89ea2d | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_22 | docs(chase): record U34b streaming ruling |
| d8af6ae760 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_mcp_coding: bring upstream html.render and bot notes entries under the registry contracts |
| d8b79e3ffe | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_p7_bot_screens: TS-only: right panel Work rows from the host work ledger behind host_status.botWorkLedge |
| d8c4d852df | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_22 | records(P1): mobile results quote the coordinator's 16:30:54 message |
| d8dd6eb485 | 2026-11-30 | CODE | REJECT:ui-only | - | goat_22 | goat2_screen_run_image: P3-S screenshot port + live attachment (owner rulings goat2-G-appport-image-2/-3, both |
| d8e381d2f6 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_resend_missing_worktree_mcp: review r1 fixes (archive hold drop under the ceiling in the actor, side cha |
| d8ebb5168f | 2026-12-04 | DUP | DUP | b2426d4f8d | patch-id | P0-01.8 engine half: lane doc (design, helper/CLI child limit, slices) |
| d915692150 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_coding_ui2_workspace_restore: P5-U2 S7c: v1 ThreadWorkspaceBanner (Restore / Start in a new worktree) on |
| d915ba6eb9 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_fork: P5-K merge-back: MergeBack admits a bounded 8 KiB redacted delta summary from a direct fork's comp |
| d92d11fc69 | 2026-12-04 | CODE | REJECT:refactor | - | goat_22 | goat2_hot_1c_assets: PART_HOT Wave 1c, assets, files and html_render moved into goat2-host-assets |
| d92e36704b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_p10_anon_gate: Part 10 Pen anonymous relay gate (coordinator decision 2026-12-05 option 1): goat2-pen lo |
| d93868ba1f | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_22 | docs: Antigravity native goals, the one /goal form it accepts, Intel Macs on the pin, and supported-only offer |
| d93904b6f6 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_l3b_cua_audit_retention: 8 MiB active and four generations, nominal 40 MiB; legacy oversized file adds i |
| d950628816 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_22 | docs(chase): lane N3 record: palette browser test fixed in #3519 at ab59bbdacc |
| d9598e6766 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_22 | chore(chase): squash U34 dictation and native speech lane |
| d96acc4079 | 2026-12-05 | DUP | DUP | 08c08dddea | patch-id | goat2_win_service_tests: Windows-only goat2-host-service test fixes (test-only) |
| d97ae5abed | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(web): sidebar top follow-up on 7152965 — the host reason for refused projects shows on hover (a focusable  |
| d98703d331 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2(host,cli): add Chat-First Control-Plane MCP tools & goat2 CLI binary |
| d99da95612 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_22 | cua: hydrate Linux systemd-user display env and clarify helper shim doc |
| d9abdd63d6 | 2026-12-05 | CODE | REJECT:product-feature | - | goat_22 | goat2-screen-cell: accept the AppContainer launch variables LOCALAPPDATA, TEMP and TMP |
| d9ae9e905a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_bot_slack_wire_s4a: W3-Channels S4a: Slack E2E wiring: outbox ambiguous state (never resent), one row cl |
| d9b991f0af | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(ssh): agents and CLI add a machine over SSH (S4): MCP ssh.host_add (alias connection.add_ssh), ssh.host_f |
| d9bdcfc898 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(web): Hosts panel for host status and quota (#81) (#97) |
| d9c7ecbbc0 | 2026-11-18 | CODE | REJECT:refactor | - | goat_22 | refactor(client-runtime): move the fork and queued-run command inputs to commandInputs.ts |
| d9c828dfbf | 2026-10-31 | CODE | REJECT:ui-only | - | goat_22 | fix(screen): app inputs that worked are confirmed from the window, and late same-app windows are seen (#2325) |
| d9d6136a40 | 2026-11-19 | DUP | DUP | ce9e4d451b | patch-id | fix(antigravity): MCP calls through call_mcp_tool show the tool, not "Ran command" (#39474) |
| d9db072c6e | 2026-12-05 | CODE | NEW | windows-load-average-always-zero #72 | coordinator | goat2_fleet_memory_pressure_os: review P2: a host without a load average (Windows) is ranked for placement by  |
| d9e0ab3e0e | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(grok): dual isolated GROK_HOME auth slots, CLI dedup, and Private Inference MCP guard |
| d9f7c0caed | 2026-10-08 | CODE | REJECT:repo-specific | - | goat_22 | fix(desktop): browser tab fixes for fullscreen, shortcuts, links, reload and hidden tabs (#16961) |
| da1ad2401f | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(web): answers read first, work rows stay quiet, and command rows say what ran (#1741) |
| da41289786 | 2026-12-07 | CODE | REJECT:ui-only | - | goat_22 | cxc/f-web-prompt-env: Wave F Web Prompt/Env/Preview Parity (R3-A-P0-1/P1-3/4/P2-1/2/R3B-P2-2): BrowserPromptDo |
| da61d17625 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_22 | docs(chase): record U59 ruling and progress |
| da70cc04ec | 2026-11-02 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(agents): route web pages to GOAT's browser, never screen.app() (#2395) |
| da7c4f234d | 2026-10-17 | CODE | REJECT:test-only | - | goat_22 | test(web): chat markdown and timeline tests run in a real browser (#20905) |
| da7e46d08e | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_22 | perf(web): stop replaying terminal buffers on rollover (#9707) |
| daa00d8f55 | 2026-10-19 | CODE | REJECT:repo-specific | - | goat_22 | fix(server): install the advertised version for pnpm-global provider updates (#14295) |
| daab150abf | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(fleet): show quota availability for connected providers |
| daaf964156 | 2026-11-08 | CODE | REJECT:repo-specific | - | goat_22 | fix(server): clean up disconnected SSH device agents (#2649) |
| dac21cf981 | 2026-11-01 | CODE | REJECT:test-only | - | goat_22 | test(cua): type channel matrix registry |
| dadad4303e | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_send_idle: send when idle never queues (lane SQ): input.accepted startsRun / input.changed startsRun:fal |
| daf273b5c9 | 2026-12-05 | DUP | DUP | 0da012dd49 | patch-id | t31 goat2_win_core_tests@0da012dd494 |
| db28214c6f | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_22 | docs(chase): finalize U46 outcomes and rulings |
| db2dda0885 | 2026-11-18 | CODE | REJECT:refactor | - | goat_22 | refactor(desktop): move preview popup and editing policies out of manager |
| db42d7fb88 | 2026-11-15 | CODE | REJECT:test-only | - | goat_22 | test(server): drop duplicate Claude grant test, plain comment for Windows skip, GOAT temp prefix |
| db4bf9497b | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | goat_22 | chore: remove unused code and brittle tests (#9150) |
| db668e3a4b | 2026-12-06 | CODE | REJECT:product-feature | - | goat_22 | feat(skills): implement 4-layer L0-L3 ADE skill injection and cross-OS notes lookup (W3-C) |
| db8f56307a | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(host,acp): address CORE-P6-H1+U2 Round 1 review findings |
| db93f83885 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_22 | Guard storage scans against mount crossings |
| db94743220 | 2026-03-03 | CODE | REJECT:release-ci | - | goat_22 | Remove electronmon-specific cleanup from desktop dev script |
| db9bfe9903 | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_22 | goat2_win_store_identity: thread store verifies its own hot log on Windows |
| dba687b4b1 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(desktop): recover startup failures (chase 261028 B16) (#1920) |
| dbb63106b5 | 2026-10-25 | CODE | REJECT:test-only | - | goat_22 | test(server): Claude replay covers live output from a Windows TEMP or TMP directory (#1418) |
| dbb68a7893 | 2026-10-27 | CODE | REJECT:release-ci | - | goat_22 | chore(computer-use): pin Cua Driver 0.38.0-goat.1 (#1780) |
| dbc68bbc2f | 2026-10-29 | CODE | REJECT:ui-only | - | goat_22 | fix(server): #2112 follow-up — no element cursor point once a screenshot shows the window moved (#2130) |
| dbe064582a | 2026-11-29 | DUP | DUP | 8d3f498140 | patch-id | goat2_mcp_coding: strengthen registry contract coverage |
| dbf5c77bcd | 2026-10-14 | DOCS | REJECT:docs-only | - | goat_22 | docs(memory): fold WP3 reflection r1 and audit r1 into the hub sync plan |
| dc0be3b1f5 | 2026-12-05 | CODE | REJECT:ui-only | - | goat_22 | Localize composer and chat timeline surfaces |
| dc1c049511 | 2026-12-01 | CODE | REJECT:product-feature | - | goat_22 | goat2(cua,desktop,web): share cursor session, guard idle Esc stop, and inline chronological receipts |
| dc34fb929b | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(contracts): secret answer read errors are one fixed message (serde quoted numeric passwords, tags, fields) |
| dc3e238dd9 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_engine_acp-flake-fix: P2-B: a slow or failing agy --version is a failed usage probe (never an old CLI, n |
| dc3f1850f6 | 2026-12-05 | CODE | REJECT:test-only | - | goat_22 | goat2_win_forge_acp_tests: acp engine and no_inspector tests on Windows (test-only) |
| dc78ac684f | 2026-12-04 | DUP | DUP | 659b87fef3 | patch-id | c18 origin/goat2_n5_1520_agent_cursor |
| dc7c650c11 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(server): preserve strict file parsing for Claude compaction windows |
| dc8d6418d7 | 2026-12-06 | CODE | REJECT:repo-specific | - | goat_22 | S3+S4-CUA R1 review fixes: close both P0s, all 5 P1s, and P2-1/2/3/5 + clippy fix |
| dc94adc21b | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(web,server): add providers from the model picker, with in-app sign-in and MCP control (#540) |
| dca64f92ff | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_22 | records(N3): final dev merge, chase/t3-261114-next-dev at af18ef2f8c (dev 43a57a4a84) |
| dca7b59bea | 2026-09-10 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(devices): add simulator and emulator support (#10677) |
| dcbad17298 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_neon_dedup_helper_redact: TS/Node Security Dedup: unify apps/engine-helper secret redaction into src/red |
| dcc53361cd | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_22 | docs(chase): complete U52 lane record |
| dcc8549bf1 | 2026-12-05 | DUP | DUP | 10c0f74ea6 | patch-id | t31 goat2_win_screen_helper@139a5d3ebc7 |
| dcdb0348e4 | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(mobile): a table right under a line of text renders as a table (#20120) |
| dce0f0237d | 2026-12-07 | CODE | COVERED | detached-child-console-windows | goat_22 | feat(engine-api): NoConsoleWindow, CREATE_NO_WINDOW for std and tokio commands |
| dce334fb21 | 2026-12-05 | CODE | COVERED | npm-global-install-is-only-shims | goat_22 | goat2_win_codex_npm: on Windows a bare codex is found through PATH + PATHEXT, and an npm install's codex.cmd s |
| dce33c5871 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_22 | security(assets,gateway,host-kit): enforce 0700/0600 upload/blob perms, gateway share headers & auth-before-JS |
| dce75e6bde | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(screen): kept cell declarations no longer change what a cell does (#2097) |
| dcea545f95 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_22 | records(next2-N14): N14b, the 19:57 ruling verbatim; (a) the family read's consumers and the older server; (b) |
| dd32f52655 | 2026-05-07 | CODE | REJECT:refactor | - | goat_22 | Refresh Codex protocol bindings and adapter mappings (#2590) |
| dd38f7835e | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(server): validate native search paths under unscanned parents |
| dd4a0707aa | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_engine_acp-signin-claim: P2-B Antigravity: a cancelled, logged-out or timed-out sign-in releases its cat |
| dd65a13a1b | 2026-12-06 | DUP | DUP | bf4f3d7da6 | patch-id | goat2_win_cua_compile_goat2: goat2-host-cua: native Windows compile fix for the train 37 transport squash ddf1 |
| dd666fcb0b | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(ssh): SSH setup on a host without gzip says gzip is missing (upstream a5bd0ba526) |
| dd6a21d3d6 | 2026-12-02 | CODE | COVERED | basename-split-slash-only | goat_22 | goat2(web): bring Settings > Projects to GOAT 1 parity with calm GOAT 2 styling |
| dd739c880d | 2026-06-12 | CODE | REJECT:no-windows-mechanism | - | goat_22 | Port browser preview annotations to desktop |
| dd7b1b84e3 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_22 | records(N14): integration heads b574681d26 and d12958d037 quoted |
| dd7d4bc056 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(server): release keep-awake on disable or unknown activity |
| dd7dc6ff30 | 2026-11-19 | DUP | DUP | 03f2d06073 | patch-id | fix(server): refuse Antigravity runtimes below 1.5 (#38970) |
| dd8332da57 | 2026-09-26 | CODE | COVERED | pathext-bare-name-enoent | goat_22 | fix(server): installed editors no longer vanish when discovery is slow (#13669) |
| dd864d59d6 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_22 | chore(chase): record lane N11 merged into chase/t3-261114-next at 79b1f53bca, follow-up ready at f5e6eea548 |
| dda446f9a1 | 2026-11-30 | DUP | DUP | 7cfb0059ad | patch-id | contracts: define child counts and provider usage wire shape |
| ddaa6afef5 | 2026-08-08 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(server): vp run migrate-dev-db seeds worktree dev dbs with real data (#5773) |
| ddb7e1cedb | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_22 | docs(contracts): the thread read guide states the byte budget and when a page acknowledges |
| ddb93f2b5c | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(cli): ship the GOAT command as goat and keep SSH hosts under ~/.goat |
| ddc1096ad0 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_22 | Fix managed worktree ownership through symlinked ancestors |
| ddc4a93c36 | 2026-02-12 | CODE | REJECT:product-feature | - | goat_22 | Emit terminal activity events from subprocess polling |
| ddd077c55c | 2026-11-23 | DUP | DUP | a113cb9f9f | patch-id | fix(pi): dev servers a Pi agent starts show under its thread (#39007) |
| dddbf74933 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(server): describe pull_request.list's paging inputs and regenerate the agent surface audit |
| dde5013274 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(mobile,client-runtime): bring over upstream T3 mobile and client-runtime fixes through 16858030aab (#4006) |
| ddeb0ede2a | 2026-11-17 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(mobile): tool call commands are highlighted and monospaced like on web |
| ddf193a8e8 | 2026-12-06 | CODE | COVERED | kill-hits-one-pid-or-the-whole-tree | goat_22 | goat2_cua_transport_win_linux: computer use transport: DriverTransport::{McpStdio, EmbeddedDaemon} with fail-c |
| de066a5a1e | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_22 | wip: subtask state at handoff to macbookpro2 (unreviewed, incomplete) |
| de18e5aa5b | 2026-11-02 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(server): add Effect browser stability tracker and AXWebArea guard (#2396) |
| de2dde4d79 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_22 | records(261114): P1 web second sitting on 0be6f7c7f4 (N4c, N15bb, N12c rows) |
| de34391427 | 2026-10-02 | CODE | REJECT:repo-specific | - | goat_22 | feat(orchestrator): introduce new orchestrator (#2829) |
| de37964db2 | 2026-09-09 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(prs): navigate, merge and rebase GitHub stacks (#10875) |
| de3aaf44c7 | 2026-11-18 | CODE | REJECT:repo-specific | - | goat_22 | perf(desktop): resolve the WSL launch PATH without starting the staged CLI again |
| de452bfe8a | 2026-11-11 | CODE | NEW | node-pty-failed-conpty-double-close #73 | coordinator | fix(server): a Windows PTY that never connected no longer corrupts the heap (#2877) |
| de4631b4e8 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(mobile): preserve iOS cut undo and redo across composer echoes |
| de5324df32 | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(server): accept case-insensitive DPoP authorization |
| de53d4bd85 | 2026-11-11 | CODE | NEW | node-pty-failed-conpty-double-close #73 | coordinator | fix(server): release failed Windows pseudoconsoles (#2922) |
| de584c4d6d | 2026-10-28 | CODE | REJECT:product-feature | - | goat_22 | feat(opencodex): run Codex on a fresh Child through an OpenCodex Home without a sign-in (#2000) |
| de5ad65c4b | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_22 | goat2_ts_p3_many_agents_perf: TS-only Part 3 #4 S1: a thread with 30 running subagents no longer re-renders it |
| de60ae54ed | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(screen): a moved window gets a new target on rebind, and stale refusals name a different run (#2362) |
| de762197ef | 2026-12-05 | CODE | REJECT:docs-only | - | goat_22 | goat2_win_ssh_real_openssh: jump_options comment names the CVE-2026-35386 first-match-wins change (OpenSSH 10. |
| de7fa2a214 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_22 | docs(chase): record U31 review fixes |
| de8bdc10fa | 2026-06-15 | CODE | REJECT:no-windows-mechanism | - | goat_22 | Add workspace file browser and preview panel (#3087) |
| de91ed24a5 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_22 | fix(mobile): a chat code fence highlights once finished and below a size bound |
| deb5419313 | 2026-11-30 | DUP | DUP | 05257cd79d | patch-id | goat2_mcp_coding: cover handoff and decision registry contracts |
| deb6248dc9 | 2026-12-01 | CODE | REJECT:repo-specific | - | goat_22 | goat2_lifecycle2: R-L2 S9b: goat2-host update (--archive or --base-url/GOAT2_RELEASE_BASE_URL, checksum before |
| dec09bbdcf | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_22 | credit renningg: list all 159 pull requests and the issue opened on goat-si/goat |
| decd1af581 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_22 | forge helper: review P3 fix-forward (gate group kill on waitid, document PRIO_PGRP EACCES edge, backlog refs) |
| ded53e5fb8 | 2026-10-26 | CODE | REJECT:ui-only | - | goat_22 | feat(cua): desktop previews show where the agent's cursor is |
| defb7e6e6b | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(server): webhook filters fan out over arrays with a [] path wildcard (#23282) |
| df050ab2e5 | 2026-11-18 | CODE | REJECT:refactor | - | goat_22 | refactor(web): move the PR detail panel's reference helpers to pullRequestDetailReferences.ts |
| df0bfa6a07 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_22 | feat(marketing): rebuild the site for GOAT in English and Korean (#1626) |
| df1154a496 | 2026-12-05 | CODE | REJECT:refactor | - | goat_22 | goat2-host-device: unify running sidecar and installer tracking under SpawnGate |
| df171cb12b | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): discover file managers in desktop sessions |
| df172e9a03 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_23 | wip(web): structure/72 sidebar seams (17) for the lifted v1 row; @dnd-kit at v1 lock versions; v1 tree typeche |
| df43efa71b | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2(host,engine-helper,web): wire live Slack channel runtime, OpenRaft lease, outbox failover guard, and Set |
| df5aebf048 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_23 | docs(chase): record U65 review fix |
| df62924a10 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2(screen): API parity, host-only secret fills, rich receipts, and post-action verification (W2-C) |
| df6d2d7ae6 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(grok,mcp): harden dual-slot symlink fail-closed isolation, bridge args guard, and login child reaping (R2) |
| df891c37b4 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(desktop): the computer use helper builds with the agent session sources from #2245 (#2251) |
| df951b6d14 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(contracts): the screen target API text fits its 16 KiB result budget again (#3131) |
| df9d34004f | 2026-04-17 | CODE | REJECT:release-ci | - | goat_23 | Modernize release workflow runners (#2129) |
| dfc3307157 | 2026-12-05 | DUP | DUP | 125b155cab | patch-id | desk fix: box CommandValue.computer_use_permissions (wire-neutral) so CommandValue stays <= 8192 B for the deb |
| dfc7420a3d | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(screen): app reads name rows, keep window chrome over budget, page, query and read big windows smaller (#2 |
| dfc9425afa | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_hot_w2_catalog: PART_HOT Wave 2 W2-catalog, MCP catalog moved into goat2-host-mcp-catalog |
| dfd21b3f09 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_spawn_cloexec: macOS CLOEXEC spawn leak slice 1: goat2-engine-api spawn_guard (one process-wide lock for |
| dfd41da2fd | 2026-03-10 | CODE | REJECT:no-windows-mechanism | - | goat_23 | Fix Windows keybindings for font size: use Ctrl+ to increase (#786) |
| dfd768cb52 | 2026-10-11 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(ssh): let agents browse and start threads on SSH hosts |
| dfdcb88c61 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_23 | Record train 44 disk landing and critical handoff |
| dfe06261c4 | 2026-02-26 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fmt |
| dfe99ad44c | 2026-11-17 | CODE | REJECT:refactor | - | goat_23 | refactor(web): move categoryLabel out of ResourceTelemetryDiagnostics, verbatim |
| dfeb3dba08 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(web): unify approval dock queue, 32px CUA cap, inbox/tray sync & Esc/Cmd+. guards (U1) |
| dfedb6d383 | 2026-11-16 | CODE | REJECT:refactor | - | goat_23 | refactor(provider-acp-registry): move two blocks out of files at their code budget |
| dff6d80694 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_23 | records(N4): N4e draft #3698 at 55edbbbe81 (coordinator 20:3x verbatim) |
| dff8784aef | 2026-04-13 | CODE | REJECT:no-windows-mechanism | - | goat_23 | window controls overlay (windows&linux) (#1969) |
| e0078e92cd | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): guard worktree removal for branchless threads and unrecorded default branches (#185) |
| e01b1903de | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_23 | [codex] Structure process diagnostics failures (#3389) |
| e0269b56c2 | 2026-11-19 | CODE | REJECT:refactor | - | goat_23 | refactor(effect-acp): move wire normalization out of client and protocol |
| e0346eb8d0 | 2026-11-18 | CODE | REJECT:test-only | - | goat_23 | test(web): use the supported promise API for the WSL drop regression |
| e035bf765e | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): keep the last reading when the hub refuses an account probe |
| e044cf58ea | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(ssh): review R2 — a GOAT alias with GOAT files is always checked against its pin (an earlier stanza cannot |
| e0596e725a | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(brand): call the app GOAT in visible copy, agent guidance and docs |
| e05fea9e56 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_23 | goat2_backlog_truth: docs-only: Audit 20 P0 and 90 P1 rows, preserve active lane ownership and record open wor |
| e0619b09d8 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_git_sync_pull: git sync item 2: Git Pull --ff-only behind host capability gitPull (off until the wiring  |
| e067472855 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(server): hub device changes ask a thread through an approval handoff (#929) |
| e0891fc1b9 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_cua_glibc228_repin: bundle cua-driver on Linux again (CUA_DRIVER_BUNDLE_PLATFORMS / CUA_BUNDLED_OSES inc |
| e0a36af203 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_p0_cwd_resolve_hang: desk bounce (train 29): git branch recording and the restore idle check resolve fol |
| e0b4f46390 | 2026-08-22 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(web): cmd+enter to create thread in background (#7821) |
| e0be4eefcc | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_engine_acp: registry installs never pass GOAT host identity to npm or uv |
| e0dc21a4a0 | 2026-11-29 | CODE | REF | max-path-260 #76 | coordinator | goat2_diff: host checkpoints (P3-D slice 1): per-thread turn refs lifted from v1 checkpointing/* at 916b5ccc1b |
| e0e0bcb115 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(desktop): preserve browser editing shortcuts (#10621) |
| e0e43c15bf | 2026-11-18 | CODE | REJECT:refactor | - | goat_23 | refactor(server): move normalizeChildCommandName to childCommandName.ts |
| e0f269d0b5 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_lifecycle2: R-L2 S4+S4b: goat2-host service status/install/restart/uninstall for systemd --user (re-inte |
| e106fe95cc | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | goat_23 | design(mobile): unify Android Material layouts and native controls (#11841) |
| e10fda6b05 | 2026-12-07 | CODE | COVERED | kill-hits-one-pid-or-the-whole-tree; canonicalize-verbatim-path; versioned-task-action-standard-token | goat_23 | Fix Windows Pen process leaks and first-thread provider checks (#4158) |
| e11daf1a53 | 2026-12-04 | DUP | DUP | 68dc16ebfb | patch-id | P0-01.8 memory withdrawal review R2: durable random revocation stamps (turn-off, per-thread ceiling) in <data_ |
| e124017866 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(claude): Fable resets are offered and redeemed apart from weekly resets (#34106) |
| e12f2c48af | 2026-10-14 | CODE | REJECT:test-only | - | goat_23 | test(memory): exercise sync recovery and registry ownership |
| e14c52f2f0 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_23 | records(K7): second integration merge prepared on f82d2df4b0, gate exit 0, not pushed |
| e14d7734e5 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_p10_owner_ui_land: goat2_p10_owner_ui: Part 10 first run J0 (owner + machine name, Tailscale only), rail |
| e15008bc96 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_mcp_coding: P5-M: thread.fork takes v1 input shape (sourcePoint, workspace; checkpoint not_available; bl |
| e152788a07 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_hot_w2_core: W2-core: the rest of the goat2-host facade moved into goat2-host-core (140 renames, -M90%); |
| e15c2e5495 | 2026-12-05 | CODE | NEW | openssh-config-acl-rejected #74 | coordinator | goat2_win_ssh_real_openssh: R2: secure or refuse GOAT's SSH files before any ssh/scp GOAT starts; race-safe go |
| e16d59e7b6 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_cs_0525_changes_staged_scopes: landed by warm desk (MT18 queue; approved ec624c7fc9) (squash of goat2_cs |
| e175018072 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(ssh): replace shared runtimes by server drain, with rollback and attach-only old servers (#121) |
| e175f8c684 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_23 | perf(usage): the Usage page shows cost and tokens at once instead of after a full scan (7fab4ef978) |
| e19decc4b2 | 2026-12-04 | CODE | COVERED | path-colon-not-delimiter | goat_23 | goat2_git_live_refresh: Slice 3 isolated upstream fetch, branchChanges, sourceControlProvider, and automaticGi |
| e1a677b1ec | 2026-12-05 | DUP | DUP | 0da012dd49 | patch-id | t31 goat2_win_core_tests@0da012dd494 |
| e1c94f703f | 2026-09-11 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(web): refresh usage limit countdowns without switching tabs (#11187) |
| e1d116e2ce | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_host_ws_sub_generation: goat2_host_ws_sub_generation: lane E fix-forward, a per-subscription generation  |
| e1d2693fe7 | 2026-11-16 | CODE | REJECT:refactor | - | goat_23 | refactor(web): move the composer send input type out of useComposerSend.ts |
| e1e96b8442 | 2026-11-15 | CODE | REJECT:refactor | - | goat_23 | refactor(server): the steer follow-up queue position lives in steerFollowUpQueue.ts |
| e1f326cf97 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): Antigravity threads keep going after a background command finishes (#38864) |
| e1f80170f1 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(desktop,server): each macOS agent connection runs its own computer use helper, with no driver socket (#13 |
| e204284e8c | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_coding_ui_custom_snooze: P5-U: the row menu's Snooze > Custom... opens v1's CustomSnoozeDialog (lifted v |
| e21311ba80 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(screen): add pre-dispatch safety guards for table cells, chat sends and paste (#2151) |
| e216de75c8 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_win_mcp_keys: an existing keys store that is not owner-only fails closed, never reset (review R2) |
| e21729e70e | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_antigravity_auth_storage_fixes: Antigravity file-backed auth storage, profile-scoped usage, clean logout |
| e21cf0919c | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_23 | next3 K5: 23:40 ruling quoted; local fix commits; item 3 path:line statements; (g) sentences |
| e22604bc5b | 2026-12-07 | CODE | REJECT:release-ci | - | goat_23 | cxc/e-cua-crossos-unify: Wave E Cross-OS CUA Unification R2 (solo rollup=never, modifies .github/workflows/goa |
| e22c44962a | 2026-11-19 | CODE | COVERED | path-colon-not-delimiter | goat_23 | fix(server): discover Claude skills from inline plugin directories |
| e22cccba78 | 2026-12-05 | DUP | DUP | 7ee9b171e7 | patch-id | goat2_pr_host_methods_wire_writes@5839031e2e9 onto train-31 stack (desk conflict resolution: crates/goat2-host |
| e27744408b | 2026-11-19 | CODE | REJECT:refactor | - | goat_23 | refactor(pr): move diff readers and tests into focused modules |
| e29a36bf67 | 2026-12-04 | DUP | DUP | 659b87fef3 | patch-id | goat2_n5_1520_agent_cursor: N5 agent cursor: v1 native macOS agent cursor overlay (helper fd 3 / --overlay-fd, |
| e2a1add82a | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_host_dedupe_transient: goat2_host_dedupe_transient: the WS command dedupe replays a clientRequestId's re |
| e2a579b8b1 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(web): mask browser cards from host ownership |
| e2b304b78c | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_screen_run_nested: P3-S follow-up: screen tool redaction for nested goat_call routes across Codex, Claud |
| e2bf896ddb | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_contracts_c58: C5-8 native subagent history contract: NativeAgentSummary, Fold.nativeAgents (newest 256) |
| e2e12b5a23 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | chore(computer-use): pin Cua Driver 0.38.0-goat.16 (#2261) |
| e2e1e5b453 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(memory): add bounded sync coordinator and resolution registry |
| e2e95a39d3 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): return null for unresolved optional commands (#18871) |
| e2ea8f6693 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_23 | chore(chase): squash U39b Claude adapter and startup (2/3) |
| e2efa04d5a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_p10_update_hybrid: host updater verifies Ed25519 + ML-DSA-65 over SHA256SUMS (D-2026-12-03-K) |
| e2efe33aa4 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(web,contracts): opt-in blockSensitiveApps toggle (default OFF) & unified portrait Phone mini-popup (C-PHO |
| e3004ae806 | 2026-04-10 | CODE | REJECT:no-windows-mechanism | - | goat_23 | Harden secret store and resolve catalog overrides (#1891) |
| e3048a0ea7 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_fleet_memory_pressure_os: host memory pressure per OS: macOS kernel pressure level + swap traffic, Linux |
| e30852213e | 2026-10-09 | CODE | REJECT:refactor | - | goat_23 | refactor(shared): host process references live in a HostProcess module (#17641) |
| e30a604686 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_23 | terminal UI: S13 follow-ups 2-4 (rejoin split, panel tab output below its action row, typing guard) |
| e3148c392d | 2026-11-20 | CODE | REJECT:repo-specific | - | goat_23 | fix(shared): preserve balanced parentheses in file links |
| e324f82eb8 | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix: finish the internal export cleanup for knip (#709) |
| e325c0a0a4 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(cua): fence final screen replies |
| e334890481 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_23 | records(chase): N12 lane record, rows committed at fc1c92cfa0 (not READY) |
| e34250df46 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | goat_23 | Add portable mobile app testing guidance (#4165) |
| e344cbe610 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): record incomplete worktree restoration before Git creates it |
| e35240ecc7 | 2026-12-05 | DUP | DUP | a9691577ca | patch-id | goat2_device_stream_speed: goat2_device_stream_speed: device proxy zero-copy, end-to-end TCP_NODELAY (axum::se |
| e35f2c94d9 | 2026-12-05 | CODE | COVERED | kill-hits-one-pid-or-the-whole-tree | goat_23 | goat2_update_auto_desk: automatic runtime and server updates (S2/S3): each host updates its provider CLIs, Ope |
| e3663fc230 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_spawn_cloexec slice 1: process-wide spawn lock, ratchet, CUA overlay socket |
| e36fb93e69 | 2026-10-18 | CODE | REJECT:release-ci | - | goat_23 | ci(nightly): hand off build outputs through staging releases instead of Actions artifacts (#347) |
| e36ffa7da0 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_23 | vcs_diff_file_contents: expand unchanged diff context lines from issued snapshot commits |
| e375bec2aa | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_mesh_phone_contract: R-D phones slice 2 (contract): subscribe_phones feed (phones, phone_pairing replaye |
| e3923c1236 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_contracts_c521: C5-21 DecisionItem wire bounds (lane E): truncated (present only as true); DecisionItem: |
| e3a2fd91a7 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_desktop_permissions: G6 S3a Settings > Permissions (macOS desktop): rows for Accessibility/Screen Record |
| e3a3b350a2 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_23 | goat2_skill_folder: docs-only: goat2-skill/ folder replaces .agents/skills/goat2-fleet + AGENTS.md fleet secti |
| e3aac0b3b5 | 2026-12-04 | DUP | DUP | 3621f4fe4b | patch-id | no-pre-exec carrier R1 P2s: launcher refuses a mapped policy object over MAX rounded to a page; limits fd test |
| e3ace914d1 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_skills_acp_regression_desk: providers: scan host skills before the probe so an ACP waiting row lands as  |
| e3ad1dedc0 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(lifecycle): review 72d03cd886 follow-ups for Restart GOAT Host |
| e3aefedab2 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | goat_23 | ci: route trusted heavy goat-ci tasks to the lidge self-hosted pool (#2756) |
| e3b36fee5e | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_cm_2325_w2j: Code Mode KV store/load/delete, mid-cell notify, macOS Seatbelt default-deny, Windows Chann |
| e3c85ead63 | 2026-09-17 | CODE | REJECT:no-windows-mechanism | - | goat_23 | chore(refs): sync Effect and Alchemy references to rc.115 and beta.78 (#12327) |
| e3d46b687c | 2026-03-11 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat: split out components from ChatView.tsx (#860) |
| e3dd831140 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(tailscale): find the macOS CLI when tailscale is not on PATH (#2225) |
| e3e2bb73ec | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_neon_w7_v1_developer_diag: feat(web): Settings › Developer live client/host diagnostics and redacted sna |
| e3f1405884 | 2026-06-01 | CODE | REJECT:no-windows-mechanism | - | goat_23 | chore: add vendored reference repo subtree sync tooling (#2902) |
| e3f49b0c6a | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): provider launches and text generation wait for provider updates |
| e3fb17ec5b | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): computer use admits apps approved between turns, under a whole-screen grant, or by executable pat |
| e41755cf8a | 2026-10-01 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(mobile): render the Android subscription widget with expo-widgets (#12046) |
| e424e004b6 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_hot_w0a: PART_HOT Wave 0a: workspace table and layers, 20 empty host crates, goat2-host-kit and goat2-ho |
| e439993d32 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | Deploy apps/marketing from d8edec036bfc445194d1fdf140c0849488ef05f6 |
| e4422eec75 | 2026-09-22 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(desktop): find linuxbrew node for the WSL backend (#7827) |
| e4453facd5 | 2026-12-05 | CODE | REJECT:release-ci | - | goat_23 | goat2_release_gh_fallback: fetch-cua-driver.sh works without gh on PATH |
| e4492958a1 | 2026-12-03 | DUP | DUP | 68b108f284 | patch-id | goat2_hot_w2_mem_a: PART_HOT Wave 2 W2-memA, memory glue (service, dream, mcp, commands, context, recall, link |
| e45904601b | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_ts_details_telemetry_redesign: TS-only: redesign ThreadDetailsCard usage limits and machine load as 280p |
| e46c2f6185 | 2026-12-05 | DUP | DUP | a00e97f867 | patch-id | goat/2403739a: track deferred MCP, PR receipt and Windows Codex work; light check, docs-only (squash of goat/2 |
| e47bfe4617 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): Claude works next to an enterprise managed-mcp.json (#18706) |
| e47d3d74fd | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_23 | design: Paper board T4 queued messages (1MFK-1); structure: queued-inputs live |
| e484821097 | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_23 | goat2_ts_p6_voice_offline: docs-only: goat2_ts_p6_voice_offline lane end: per-item verdict table (landed slice |
| e4f7b14fab | 2026-08-31 | CODE | REJECT:no-windows-mechanism | - | goat_23 | chore: add Windows setup script to t3.json (#8814) |
| e4fb9f2ccf | 2026-10-17 | CODE | REJECT:test-only | - | goat_23 | test(web): hook-harness tests run in a real browser (#20866) |
| e5018c9191 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_23 | cxc/w10-claude-codex: bounded stdout framing, lossy UTF-8, probe caps, PGID reuse guard, and Drop detached swe |
| e517612a84 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_computer_use: P3-U G36 grantee + H3 part 2 (engine side): Settings > Permissions names the grantee (the  |
| e54c12fa12 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_23 | records(M3): D5 note quoted; device session 1 state |
| e54fa2c9ac | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(computer-use): agents can select text in macOS app fields; menu bar extras stay out with their reason (#22 |
| e55b695129 | 2026-10-20 | CODE | REJECT:product-feature | - | goat_23 | fix(connections): one Add device → SSH preflight for people and agents (#458) |
| e579ee4dac | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_23 | records(10.028): SF3 GitManager.ts claim (:426-437) |
| e5905b05cf | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_23 | host thread_actions review 15: a thread action is decided once on the card and fold read under the write lock, |
| e596fbbca6 | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(cua): preserve terminal window verification failures |
| e5a46d6c5d | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(usage): read cursor, opencode, and antigravity history (#10409) |
| e5dca2332f | 2026-10-09 | CODE | REJECT:refactor | - | goat_23 | refactor(usage): transcript readers come from their drivers (#17576) |
| e5dd657e11 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_neon_browser_redaction_dialog: fix(desktop,screen,redaction): BD-216-R1/R2 & Booking B0+B1 redaction cas |
| e5eb20cd66 | 2026-11-28 | DOCS | REJECT:docs-only | - | goat_23 | docs(provenance): P2-S engine-sdk core rows and the Pi-in-Rust decision |
| e5eb6265e1 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_23 | docs(chase): record U14 port and verification |
| e5f3b35277 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_deskB_pen_path_join_fix: goat2_pen_connection_path_join@9ac34b4821f + desk merge of goat2 and a 2-line t |
| e5fba263e6 | 2026-07-22 | CODE | REJECT:no-windows-mechanism | - | goat_23 | Restore Copy Link in chat link context menu (#4161) |
| e60a68c5b6 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat: GOAT names for installed OS identities, helper binaries, telemetry and mobile fonts (#130) |
| e614532d67 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_desktop: no inspector in engine helpers (owner 2026-11-30): unless the app published GOAT2_DEV_INSPECT=1 |
| e62161bc5b | 2026-10-08 | CODE | REJECT:refactor | - | goat_23 | refactor(provider-opencode): move OpenCode into its own provider package (#17345) |
| e6323d9f8c | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_23 | docs(chase): record U30 implementation lane |
| e6330ead82 | 2026-05-28 | CODE | REJECT:no-windows-mechanism | - | goat_23 | [codex] Bump Effect to beta.73 and migrate compatibility APIs (#2840) |
| e63403fe92 | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | goat_23 | [fix/feat:ui] Preserve open-in editor brand colors (#3225) |
| e63d5b240f | 2026-02-24 | CODE | REJECT:no-windows-mechanism | - | goat_23 | effect cli |
| e6439b3251 | 2026-11-30 | DUP | DUP | 05257cd79d | patch-id | goat2_mcp_coding: cover handoff and decision registry contracts |
| e64fb8ea7d | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(usage): bind reset credits to their reporting source |
| e660cab81d | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(desktop): ship the GOAT Computer Use helper in Windows builds (#2891) |
| e6638842b8 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2(host,usage,diagnostics): add Part 6 health diagnostics, usage ledger v2, Antigravity WAL scanner, and qu |
| e674d17498 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_ui_tail_contract: command output tail cleanup: replace from the generated TextAppend type and COMMAND_OU |
| e67abcf798 | 2026-09-23 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(observability): honor the OpenTelemetry kill switch (#13355) |
| e67b555f20 | 2026-10-19 | CODE | REJECT:repo-specific | - | goat_23 | fix(server): reveal opens the default Windows file manager (#19526) |
| e6839e96ce | 2026-11-20 | DUP | DUP | 9aa3932b84 | patch-id | fix(antigravity): keep truncated command text valid Unicode (#39697) |
| e687457ef1 | 2026-12-01 | CODE | REJECT:repo-specific | - | goat_23 | R-L2 S9b: recover uncertain stops and restore stopped services |
| e6951dd04c | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_23 | records(next2-X1): the coordinator's 11:26:34 message verbatim, the comment rule |
| e69e0467bf | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_perf_host_push: push/1 phone push budget, contract + host behind GOAT2_PUSH=1 (off): set_push coalescing |
| e6a3cfb9f9 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_23 | docs(chase): next3 K2 b3fdf2b10f rule 3 hunks, A, B, IV(iii), evidence |
| e6abc01788 | 2026-10-06 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(shared): find versioned JetBrains macOS app bundles (#16246) |
| e6bb44ace8 | 2026-11-09 | CODE | REJECT:repo-specific | - | goat_23 | fix(ssh): the Windows listener wait and a failed launch's checks end within their deadline (#2772) |
| e6ce82cce4 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): a card Stop ends the thread grant so other threads can use its apps (#1521) |
| e6dac455d2 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2: surgical P0-10 hotfixes for fleet HTTP CORS/auth-before-parse, 143/143 engine allowlists, and OverCap-o |
| e6e41b469a | 2026-11-15 | CODE | REJECT:refactor | - | goat_23 | refactor(server): move provider model retention out of ProviderRegistry.ts |
| e6e7b7011f | 2026-12-05 | DUP | DUP | 08b43f01af | patch-id | goat2_p10_owner_host_deskA: goat2_p10_owner_host: Part 10 owner name + machine name: Pen status carries owner  |
| e6e84830a9 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(server): consume OpenCodex quota pools for routed instances (#695) |
| e700e4e2e7 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_23 | docs(chase): N9b goat-prompt- prefix decision and its conditions (L406) |
| e71f55167e | 2026-11-23 | DUP | DUP | 3413869e5c | patch-id | fix(provider-core): bound status probe output while draining pipes (#37936) |
| e725221f0b | 2026-11-16 | CODE | REJECT:refactor | - | goat_23 | refactor(server): move the thread-created and secret-request record dispatches out of Orchestrator.ts verbatim |
| e7409a10f1 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | paper part9: GOAT faces on Inbox cards and push icon, Now strip on A1/F1, three-line thread rows (Jun) |
| e74f477eed | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(mobile): worktree setup clock pauses on hidden thread screens (#20066) |
| e75048fbed | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_23 | records(10.029): catch-up card, triage of 93cbca3fcbd..8a6342e7613, 94-lane split |
| e759d27193 | 2026-10-23 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): pressure notices follow sustained load, one status row per host (#777) |
| e76e2950c2 | 2026-11-30 | CODE | REJECT:release-ci | - | goat_23 | goat2_fork1: P5-K fork: native fork when the engine supports it (Unsupported falls back to portable, Refused a |
| e76fe28d24 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_df3: trace input acceptance latency |
| e7768551ca | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_fleet_health_contracts: contract first for provider route health (P1 backlog 2026-12-03: a worker's mode |
| e78a836ed2 | 2026-11-20 | CODE | NEW | createprocess-blocks-node-event-loop #72 | coordinator | perf(server): launch Windows processes off thread |
| e78af1faa1 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_23 | docs(chase): next3 K10 record: ruling quoted, first five rows |
| e7b14604c2 | 2026-11-16 | MERGE | REJECT:already-covered-elsewhere | - | goat_23 | Merge lane N11 follow-up (download advice names GOAT_HOME; a committed test for same version, new runner bytes |
| e7b65d6961 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_23 | Preserve handoffs and parse framed MCP results |
| e7deb2aaf4 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(web): cite assistant responses with inline citations (#9146) |
| e7e7dc6138 | 2026-11-15 | CODE | REJECT:refactor | - | goat_23 | refactor(provider-core): move the command lookup environment out of maintenanceResolver.ts |
| e7f6f1f900 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_neon_w4_claude_models_compact: Wave 4-2 Slice A: Claude live supportedModels + Bedrock/Vertex/Foundry ro |
| e7fcfc55a9 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(desktop): packaged macOS runs computer use only through its helper (#1618) |
| e800e4ef81 | 2026-12-05 | DUP | DUP | 1efbe4f828 | patch-id | t31 goat2_win_fleet_probe@a2bfd47d00c |
| e80bd284ec | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(desktop): no driver-captured pixel reaches a Windows agent (#1339) |
| e80e1b880c | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | t31 goat2_viz_p1_sota@58683d1bdf3 (desk resolved: docs/v1-lift-inventory.md ) |
| e816064945 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(desktop): keep preview keystrokes out of the composer (#11354) |
| e81b4e390a | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_neon_device_stream_renderer_rea: fix(device,web): REA-driven 24kHz HEVC RTP/14B trailer/hvcC/SSRC+35ms r |
| e82ef0f42b | 2026-11-30 | DOCS | REJECT:docs-only | - | goat_23 | goat2_ui_lift_exception: docs only: PROVENANCE records the owner's exception to the byte-identical lift rule ( |
| e8342c877d | 2026-12-05 | CODE | REJECT:docs-only | - | goat_23 | goat2_win_ssh_real_openssh: jump_options comment states which OpenSSH builds dropped the route |
| e835d376cf | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_23 | goat2_win_store_identity: fail closed on unreadable identity, NTFS-only index fallback, tagged FileId (review  |
| e8376b377f | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(web): side chats as Side 1, Side 2 tabs of the right panel (P3-T, PRD part3/side-chat.md) |
| e84f23a97d | 2026-09-18 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(web): speed up PR previews with fewer GitHub requests (#11825) |
| e85539ab59 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): keep helper processes from outliving the backend (#12513) |
| e859e318a0 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(codex): end the session when an incoming message is too long (#19733) |
| e87358838b | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): bound Claude forks of running threads |
| e8bdd87a82 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_23 | records(N15b): 14:15:13 message, goat-ci on daf4b9bb3b |
| e8bf5a088b | 2026-12-04 | CODE | REJECT:release-ci | - | goat_23 | goat2_release_rust_cache: release: hosted desktop jobs restore a Rust dependency cache saved by a goat2 warm-u |
| e8d97cb294 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_23 | chore: carry reviewed community fixes (#4032, #4027, #3990, #3988) (#4039) |
| e8e6b7c2a7 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_p6_appearance slice 2: Open VSX theme search in Settings > Appearance |
| e8f5850b82 | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | goat_23 | fix(server): Pi editor dialogs prefill the answer composer (#17206) |
| e8f79bc847 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_hot_w2_mcp: PART_HOT Wave 2 W2-mcp, the MCP router into goat2-host-mcp |
| e92a6d03ae | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(server): link admitted disposable machines to OpenCodex with a per-hub machine key (#3171) |
| e93126f1a2 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_23 | security(mobile): harden external URL scheme allowlist and mobile WebViews (Wave 5 P0-1, P1-6) |
| e93c5ec415 | 2026-10-12 | CODE | REJECT:test-only | - | goat_23 | test(scripts): expect undici among the CLI's external server dependencies |
| e941b1efaf | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(hub): managed OpenCodex installs update Home first, then each Child, with probation (#727) |
| e95b167434 | 2026-10-22 | CODE | REJECT:test-only | - | goat_23 | test(mobile): jsdom tests run in the react project, and the allowlist matches upstream again (#633) |
| e95b57dc26 | 2026-06-18 | CODE | REJECT:no-windows-mechanism | - | goat_23 | [codex] Rewrite client connection architecture (#2978) |
| e95d9a9695 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_files: P3-F: file_io::read_anchored for MCP workspace.read (P5-M): held root, file opened name by name w |
| e97404a5a8 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2(cm-1): separate goat_run from screen redaction, decompose inner calls, preserve screen_run metadata |
| e9aa7d2295 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_23 | goat2_mcp_coding: tests build ThreadCreated with the new upstream fields; PROVENANCE records the Windows named |
| e9b25ca6d7 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_23 | feat(cua): stop all active sessions on escape |
| e9ced44ac6 | 2026-02-27 | CODE | REJECT:no-windows-mechanism | - | goat_23 | Wire Claude adapter into registry and server provider layer |
| e9e46972fb | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(claude): make "Always allow for session" stick, and only for the session (#5041) |
| e9faef51e7 | 2026-11-16 | CODE | REJECT:refactor | - | goat_24 | fix(server): Codex extraction refuses option and pattern member names and has a deadline |
| e9fb517b0a | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): next3 K4 quotes the READY gate rule (00:45:31 UTC) |
| ea002efd6c | 2026-10-16 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(ssh): replace runtimes that cannot issue memory sessions and say why |
| ea090e43fb | 2026-11-29 | DUP | DUP | 09d595aa99 | patch-id | host projects: review round 2 fixes (a change applied without a durable folder sync returns NotDurable while m |
| ea0b38c008 | 2026-11-18 | CODE | REJECT:refactor | - | goat_24 | refactor(mobile): move the feed's activity grouping out of threadActivity.ts |
| ea187c1fb8 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_l3_s2_background_input: landed by warm desk (MT18 queue; approved ed0843cb95) (squash of goat2_l3_s2_bac |
| ea1b9e7c6f | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): record Kimi cursor ruling and source |
| ea4900c40c | 2026-12-05 | DUP | DUP | 4499ef2514 | patch-id | goat2_win_host_mcp_path: workspace paths starting with / are refused on Windows too (Rust Path::is_absolute is |
| ea5405b6a1 | 2026-12-06 | CODE | REJECT:repo-specific | - | goat_24 | goat2_win_ssh_profile_home: R1: the goat2-hosts scan checks every entry whatever its name or case (writers tem |
| ea582003ac | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): record U59 lane evidence |
| ea646c0834 | 2026-09-07 | CODE | REJECT:repo-specific | - | goat_24 | fix(server): stop Windows terminal polling from spiking CPU (#9476) |
| ea71a19d41 | 2026-09-01 | CODE | REJECT:product-feature | - | goat_24 | fix(claude): skills picked from the composer now run (#9128) |
| ea7a374eec | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_24 | ci(release): stable channel and an opt-in publish gate for goat-releases (#106) |
| ea7c42ea41 | 2026-11-25 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Deploy apps/marketing from 551effee81e992f3f849f13a249a30a55b33e4c6 |
| ea7d46ac10 | 2026-09-26 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(build): validate Linux node-pty prebuilds in Windows artifacts (#13867) |
| ea8abc4fd1 | 2026-12-03 | CODE | REJECT:product-feature | - | goat_24 | goat2_cl_0525_clone_slice2: clone UI and host path hardening; APPROVE 90fad83f5f3, preserve explicit allowed-r |
| ea97e8ba31 | 2026-10-17 | CODE | REJECT:no-windows-mechanism | - | goat_24 | test(mobile): measure renders on a device (#21001) |
| eaa45205fb | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): record U45 lane progress |
| eac437dbd0 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): next2 plan: coordinator answer of 09:26 UTC (S4 review BLOCK and fix round, CF1 and N4 rule 3) |
| eacceb9e7b | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_24 | [codex] Bound shared schema diagnostics (#3424) |
| eace0985e1 | 2026-11-23 | CODE | REJECT:repo-specific | - | goat_24 | fix(shared): Windows command discovery no longer blocks the event loop (#27391) |
| ead4ce52a1 | 2026-08-26 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(grok): improve skills, plans, usage, and turn reliability (#8358) |
| eae221da8a | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_24 | goat2_skill_public: docs-only: public goat2-skill (goat2-dev), private fleet details removed (squash of goat2_ |
| eb014a9e16 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_desktop_fixes: G6 S6 fix-forwards: GOAT 2 tray template from the goat2 bot head (assets/goat2 @4c6fda6a5 |
| eb0bfe46a9 | 2026-10-24 | CODE | REF | atomic-rename-loses-to-scanner #76 | coordinator | fix(server): secret writes survive a Windows rename lock (#1281) |
| eb1085957e | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_24 | test(web): prune low-value tests in apps/web (second pass) (#22591) |
| eb2a64be7f | 2026-11-03 | DOCS | REJECT:docs-only | - | goat_24 | wip: handoff perf/reader-admission-lanes from jun's MacBook Pro (uncommitted work + plan docs; do not merge) |
| eb2a806987 | 2026-12-05 | DUP | DUP | 558737599b | patch-id | goat2_pr_host_methods_checkout@04425e8fd7b onto train-31 stack (desk conflict resolution: packages/contracts-r |
| eb2e6401c8 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(screen): keep DesktopLaunch helpers module-private (#2154) |
| eb2e848eab | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(notes): hub notes — markdown notes shared by people and agents, with start-work and offline phone drafts  |
| eb4e79a288 | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(memory): fence registry lifecycle and recover approved submissions |
| eb5021dbcd | 2026-12-03 | DUP | DUP | 02e830e211 | patch-id | Claude: add independent skill discovery |
| eb5e354337 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_chat_media_parity: S1: Web lightbox zoom/pan, turn gallery, media actions, and unified screen-cell viewe |
| eb73bc216d | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Add approved storage cleanup wire contracts |
| eb87b72574 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_24 | test(server): path fixtures hold on Windows (#1190) |
| eb88541ac2 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(provider-core): refresh installer metadata before explicit probes (#21451) |
| eb8bd62f8b | 2026-12-05 | DUP | DUP | 6255619cc5 | patch-id | goat2_pr_card_state@cda4916a82f onto train-31 stack (desk conflict resolution: goat2-contracts codegen.rs/sett |
| eb8f6f42a5 | 2026-09-13 | CODE | REF | gnu-tar-windows-drive-colon #71 | coordinator | ci(release): build, sign, and publish self-contained CLI archives (#11317) |
| eb9f2e430f | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(providers): add MiniMax Code setup and account quota |
| ebb1ca0b79 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(server): every computer use turn runs behind the stoppable proxy (#1209) |
| ebb9b9a953 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Add the inbox contract: request fields, counts, feeds, settings |
| ebbba8c7f0 | 2026-11-18 | CODE | REJECT:refactor | - | goat_24 | refactor(client-runtime): move the server update helpers to serverUpdate.ts |
| ebcd16a5dc | 2026-12-07 | DUP | DUP | e5018c9191 | patch-id | cxc/w10-claude-codex-framing-and-process-hygiene: Security Wave 10 L44: Claude & Codex bounded JSONL framing + |
| ebd170259b | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_24 | records(N14): coordinator 17:34:10 quoted |
| ebd2e4bead | 2026-12-07 | DOCS | REJECT:docs-only | - | goat_24 | docs(devlog): release lidge cross-build leg times and base CI note (#4175) |
| ebe8afb1df | 2026-07-18 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Refresh splash screen and favicon branding (#4120) |
| ebf3a631ce | 2026-11-16 | CODE | REJECT:refactor | - | goat_24 | refactor(usage): move UsageService helpers into usageServiceSupport verbatim |
| ebf51d5f29 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_24 | perf(opencode): stopping an OpenCode server no longer always waits a second |
| ebfeea7011 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(web): thread sidebar from v1 (structure/72) — v1 SidebarThreadRow two-line card rows everywhere, SidebarL |
| ec141c1257 | 2026-08-15 | CODE | REJECT:product-feature | - | goat_24 | fix(clients): default clone destination to folder plus repo name (#5989) |
| ec4dfc72d6 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_server_full_archive_desk: server archive carries the full runtime: engine-api process::{current_exe_dir, |
| ec614e0419 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_24 | PERF-P0-01: unload Bekko 180 s after the last embedding; ONNX arena off |
| ec6d0f6b8f | 2026-11-30 | DUP | DUP | e9aa7d2295 | patch-id | goat2_mcp_coding: tests build ThreadCreated with the new upstream fields; PROVENANCE records the Windows named |
| ec80933ac8 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(connect): Cloudflare and other VPN addresses no longer show as Tailscale (#17158) |
| ec829ae747 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(server): Antigravity never offers the pin as an update to a newer native CLI, and offers only supported ch |
| ecb8ddd305 | 2026-10-18 | CODE | NEW | windows-orphan-parent-pid-stale #72 | coordinator | fix(server): desktop backend now exits when its launcher dies (#20277) |
| ecd95d5eb5 | 2026-10-17 | CODE | REJECT:test-only | - | goat_24 | test(web): misc-a tests run in a real browser (#20868) |
| ece77033f1 | 2026-12-05 | DUP | DUP | 4c927be739 | patch-id | t31 goat2_p0_remote_dispatch_visible@088bfba0da2 (desk: html_csp_and_fragment.rs keeps the stack's version; th |
| ece96cdee7 | 2026-10-23 | CODE | REJECT:refactor | - | goat_24 | refactor(server): memory store kernel moves into store/StoreKernel (#832) |
| ecec5f0e63 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Prevent suspended screen promises crossing cells |
| ecfdda5fa8 | 2026-10-05 | CODE | REJECT:refactor | - | goat_24 | refactor: layer variables are named layer or layerXyz (#16282) |
| ed052fa4f2 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_perf_timeline_layout: TS/CSS perf: P.Frame rail rule's :has() moved onto the rail (was tested on every d |
| ed07a8b948 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_deskA_t31a_viz_p1_sota: goat2_viz_p1_sota: Part 12 Visualize P1: native chart-json fast path (web SVG +  |
| ed0843cb95 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2(cua): ordinary pointer/keyboard use no longer pauses computer use (GOAT 1 parity); a pause refuses every |
| ed296789d8 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(web): every registry id handed out stays taken, superseded ones too; the running catalog action lives in m |
| ed2bdbb278 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(desktop): import cookies from Safari (#7262) |
| ed3f965e07 | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_24 | ci: setup survives npm registry outages (#23582) |
| ed4268897e | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): fork delta line references at the head and the /mcp auth middleware move (F3519M2-P3-2, F3519M2-P |
| ed4734916c | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(screen): name cells refuse unedited input, and observe() follows the Go to Folder window (#2209) |
| ed531dc218 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix: integration check fixes for the combined bot-cluster dev (#94) |
| ed628283e1 | 2026-12-04 | DUP | DUP | ae18972b82 | patch-id | goat2_hot_1c_projects: PART_HOT Wave 1c, projects moved into goat2-host-projects |
| ed689e7ee8 | 2026-11-07 | DOCS | REJECT:docs-only | - | goat_24 | docs: clarify diagnostic export controls |
| ed6c12c709 | 2026-03-05 | CODE | REJECT:no-windows-mechanism | - | goat_24 | rm tmp |
| ed6ce7e9e0 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(ssh): order dev and nightly runtimes by commit time so idle hosts refresh (#132) |
| ed7072736f | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2-host-worktree lease_registry green: after crash() the dead-server tests wait (bounded, 10 s) for the hol |
| ed7463f7db | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_spawn_cloexec_s9_memory_timeout: macOS CLOEXEC spawn leak slices 2 + 9 in one squash (carries goat2_spaw |
| ed9b7ca9c5 | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(build): pin Node 26.12.1 for development and standalone releases (#23165) |
| eda0cec923 | 2026-09-05 | CODE | REJECT:refactor | - | goat_24 | refactor(mobile): remove unused layout calculations (#9974) |
| eda163ca17 | 2026-06-04 | CODE | REJECT:no-windows-mechanism | - | goat_24 | bump alchemy to fix drizzle schema out attempt 2 |
| edb0251436 | 2026-12-05 | CODE | REJECT:test-only | - | goat_24 | goat2_spawn_cloexec_s30_lease_test: test-only fix for the goat2 CI flake at goat2-host-worktree lease_registry |
| edb8a34212 | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_24 | goat2_docs_gaps_backlog_1204: docs-only: CU-ENGINE gap row to current CUA wiring, Wave 1c host crate rows real |
| edbe64d744 | 2026-11-30 | DUP | DUP | e9aa7d2295 | patch-id | goat2_mcp_coding: tests build ThreadCreated with the new upstream fields; PROVENANCE records the Windows named |
| eddbb3a7bc | 2026-10-19 | CODE | REJECT:test-only | - | goat_24 | test(server): Grok timeout tests no longer hang under load (#561) |
| ede6039645 | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_24 | Merge remote-tracking branch 'origin/goat2' into goat2_engine_acp-registry-fix2 |
| ede73f2c40 | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(cua): fence immediately on screen lock reports |
| ede8231030 | 2026-12-07 | CODE | REJECT:no-windows-mechanism | - | goat_24 | docs(skills): correct browser/CUA built-in skill guidance from Nightly .3 sweep |
| eded60dec5 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_p6_voice_release: goat2_p6_voice_release: release builds ship the speech helper (apps/speech-helper, tra |
| edf1159ff4 | 2026-11-03 | DOCS | REJECT:docs-only | - | goat_24 | wip: handoff feat/codex-session-survives-restart from jun's MacBook Pro (uncommitted work + plan docs; do not  |
| ee18e56f90 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(observability): record event loop stalls in the server trace (#13697) |
| ee1d0216a5 | 2026-11-16 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Deploy apps/marketing from 02511156b0578331f88540ad6818d1b1ac332b61 |
| ee27aee251 | 2026-12-05 | DUP | DUP | e80e1b880c | patch-id | t31 goat2_viz_p1_sota@58683d1bdf3 (desk resolved: docs/v1-lift-inventory.md ) |
| ee29e35bcf | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_24 | Record overnight pressure lane verdicts, measurements and open work |
| ee2d3f1a5d | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2(raft,fleet,web): wire Raft Pen reconnect, multi-node timings, PeerAccess/drain callers, and Fleet/Safety |
| ee61ccc0a9 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_24 | chore(chase): squash U22 authentication, pairing and peer transport |
| ee6e83716d | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Add model management wire contracts |
| ee860aa9a1 | 2026-12-05 | DUP | DUP | d65025aaae | patch-id | t31 goat2_win_codex_npm@92f0230d4ea |
| ee8ad1ecb2 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): append F3579 review-round proofs |
| ee8b4c3b5e | 2026-12-04 | CODE | REJECT:test-only | - | goat_24 | goat2_deskA_seam_paths: web: seamContracts.test.ts reads core/commands.rs from goat2-host-core after W2-core ( |
| ee91f18998 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_desktop_permguide_c544: G6 S12 (G36 desktop wiring of C5-44): desktop relay answers show_permission_guid |
| ee92e6d60e | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_contracts_c535: C5-35 keep awake while agents work (G6 S5): HostSettings field default true, person-only |
| eeb2b48438 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(host): worktree card wiring - start_thread workspace strategy, preparation before the first run (prefligh |
| eeb8a744cb | 2026-11-29 | DOCS | REJECT:docs-only | - | goat_24 | docs(lanes): Part 3, 4, 5 lane briefs + planned lanes in structure/50 (waves, machines, gates; standalone-on-t |
| eec6debc04 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_24 | test(server): Linux capture hears of a child added while the window tree is listed (#1446) |
| eee6e019d0 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_test_git_isolation: tests run git with an isolated config: goat2-host-testkit pre-main constructor drops |
| eeefe5c9ad | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(screen): a chat app's search field is told from its composer by role, subrole and name (#2316) |
| eef0e4e1f9 | 2026-10-15 | CODE | REJECT:repo-specific | - | goat_24 | perf(server): skip Windows probes for desktop-prepared environments (#19966) |
| eef36a67c3 | 2026-10-05 | CODE | COVERED | atomic-rename-loses-to-scanner | goat_24 | fix(server): caches and ids are written atomically (#16242) |
| eefc2a1f27 | 2026-11-09 | CODE | REJECT:repo-specific | - | goat_24 | fix(ssh): Windows Git Bash hosts connect without timing out and stop leaving scripts behind (#2753) |
| ef1c6a8fc7 | 2026-11-19 | CODE | REJECT:refactor | - | goat_24 | refactor(vcs): move worktree list parsing |
| ef29e6fc8b | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_neon_w7_legal_option_a: docs(legal): drop T3 Code fork framing and isolate scoped T3 MIT notices (Option |
| ef2d491c4f | 2026-12-07 | DUP | DUP | 63495601d4 | patch-id | cxc/win-terminal-herdr-named-pipe: Windows Terminal Parity L51 R2: Named Pipes (\.\pipe\herdr-core-*) + generi |
| ef48c2c574 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(clippy): resolve 7 remaining goat2-host-cua clippy errors from 8e2f736ae57 |
| ef4cc28168 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(server): replace memory import Python broker with Node snapshots |
| ef508528ac | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_server_full_archive: the server core archive and installers carry everything a headless host needs |
| ef58c7e2d6 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_forge: goat2_forge: P3-G WP2 fix-forward: one waiting cancel ack per request (WP2-CR12, P2), Node toolin |
| ef656f3dda | 2026-11-15 | CODE | REJECT:test-only | - | goat_24 | test(desktop): move the backend configuration test fixtures into a testkit |
| ef769893c6 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix: remote hosts report browser and computer use readiness with the real reason (#2073) |
| ef7e521835 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_contracts_c512: C5-12 stop_agents contract |
| ef9cd1233f | 2026-11-15 | CODE | REJECT:test-only | - | goat_24 | test(server): move a provider snapshot merge test out of ProviderRegistry.test.ts |
| efa4d4af62 | 2026-12-06 | CODE | REJECT:product-feature | - | goat_24 | feat(updater): enforce hub-first server updates, fix feed-URL 404, and atomically sync goat2-pen |
| efb2f2d9ad | 2026-11-14 | DUP | DUP | a69273be71 | patch-id | fix(desktop): clear stale GPU caches on Electron upgrades |
| efbab1b104 | 2026-02-19 | CODE | REJECT:no-windows-mechanism | - | goat_24 | branding v1 |
| efbde356de | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_24 | merge goat2_terminal: open a session as its terminal UI (P3-T wp6a): terminal_open_tui stops the idle engine a |
| efc31ab6e0 | 2026-11-18 | CODE | REJECT:refactor | - | goat_24 | refactor(mobile): move PullRequestIdentity to its own module |
| efc4416b6d | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(desktop): the macOS readiness check reads the driver over stdio, with no socket (#1508) |
| efc7ade70a | 2026-10-13 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(cursor): add Cursor Cloud provider (#176) |
| efccda9ac9 | 2026-09-12 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat: rewind conversations while keeping file changes (#11358) |
| efd048fc51 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix: file links the agent cited from another project open that project's file (upstream 3d6ece2b29) |
| efdda5e521 | 2026-10-21 | CODE | REJECT:no-windows-mechanism | - | goat_24 | perf(server): skip the macOS xcrun git shim (#22759) |
| eff44be433 | 2026-09-16 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(usage): show OpenCode Go, Cursor, and Grok subscription limits (#12115) |
| effabf6b8f | 2026-12-05 | DUP | DUP | d65025aaae | patch-id | goat2_win_codex_npm: goat2_win_codex_npm: on Windows a bare codex resolves only through absolute PATH entries  |
| f002e8d68f | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_mcp_coding: P5-M: queued_run.start MCP catalog entry (keyed, own child, authorize before replay; 24 h re |
| f00c92cce6 | 2026-11-09 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(ssh): every Windows command after the launch listener wait runs bounded (#2773) |
| f01fe21f18 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Keep drawer shortcuts behind large pastes |
| f045007ede | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(ssh): one preparation per host, visible progress, and no false auth blocks on reconnect (#597) |
| f04546609a | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(server): restore OpenCode Go limits for Console API keys (#21007) |
| f04a651af5 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(cua): unify bundled helper path, 1x Screen Recording guide gate & preserve structured driver refusal/yield |
| f05352f166 | 2026-10-12 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(ssh): clients share one remote runtime and never stop a busy server (#118) |
| f057ee1027 | 2026-11-18 | CODE | REJECT:test-only | - | goat_24 | test(client-runtime): move the accepted server update recovery tests beside serverUpdate.ts |
| f059dfde7b | 2026-11-20 | CODE | REJECT:refactor | - | goat_24 | chore(chase): squash U29 SSH launcher, home ownership and install launcher |
| f06d125cbb | 2026-11-29 | DUP | DUP | 18ee6fb290 | patch-id | fix(host): attach again to a live terminal whose stream the core closed |
| f071914004 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_24 | records(next2-pr-plan): coordinator 12:57:11 verbatim (SF1 #3653/#3558, N14 L18) |
| f075a58119 | 2026-08-15 | CODE | REJECT:no-windows-mechanism | - | goat_24 | perf(server): persist the wire projection for streaming tool.updated data (#6675) |
| f080cf8c94 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(memory-v2): address M3 review P1-4 lossless topic page preservation and line-survival gate |
| f083f520fb | 2026-09-04 | CODE | COVERED | fsync-readonly-handle-eperm | goat_24 | fix(server): tolerate the missing directory fsync on Windows (#9569) |
| f084d30fb5 | 2026-10-25 | CODE | REJECT:refactor | - | goat_24 | refactor: GOAT Connect identifiers, provider labels and private build names follow GOAT (#1628) |
| f08781009f | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(server): failed provider updates say why (#22506) |
| f0d3cde8fe | 2026-10-28 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): classify upstream f0dd86f164..36d4d711b7 for manual cycle 261028 (#1874) |
| f0e157fa3f | 2026-12-05 | DUP | DUP | 0da012dd49 | patch-id | goat2_win_core_tests: goat2_win_core_tests: test-only goat2-host-core Windows fixes (File::set_modified aging, |
| f102873567 | 2026-11-23 | DUP | DUP | 69da821a82 | patch-id | fix(server): reuse an unchanged local Codex's version check across restarts (#40176) |
| f1134dd943 | 2026-12-04 | CODE | REJECT:product-feature | - | goat_24 | goat2_update_auto (train 22 candidate squash) |
| f1214be43f | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_p6_about: P6-A Settings > About live: v1 AboutVersionTitle + OpenSourceLicenses lifted, version from Dev |
| f1255114a7 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(review): show staged and unstaged changes separately |
| f13d9ec2f3 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(desktop): the Windows computer use helper raises private mode and human input signals (#1273) |
| f14851757f | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(release): treat bundled Cua Driver as third-party in the payload scan (#738) |
| f15680bd3c | 2026-08-30 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(mobile): update tool summaries and chat transitions (#8793) |
| f15cb310df | 2026-11-14 | CODE | REJECT:repo-specific | - | goat_24 | fix(server): provider drivers read the host PATH current at each check and launch |
| f173109f03 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_p10_owner_ui: first run, account menu and Settings Account strings in all 9 web languages |
| f194c9661c | 2026-02-07 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Monorepo electron init |
| f19adee26e | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(opencode): show usage-limit warnings while OpenCode 2 retries |
| f1a08116f9 | 2026-09-07 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(server): preserve Codex reset credits during usage updates (#10308) |
| f1a0dcb292 | 2026-11-20 | CODE | REJECT:repo-specific | - | goat_24 | fix(server): expand home paths before editor launches |
| f1a5025c5d | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(usage): show zero spend caps in account details |
| f1b497a555 | 2026-09-16 | CODE | REJECT:product-feature | - | goat_24 | feat(cli): show installer and update download progress (#12044) |
| f1b75fce9a | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): record U22 review and merge |
| f1cd76c17a | 2026-02-15 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Resolve terminal keybindings on server before sending config |
| f1d3630737 | 2026-11-18 | CODE | REJECT:refactor | - | goat_24 | refactor(cursor): move the model rejection classifier out of the adapter verbatim |
| f1ddd3b655 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_neon_w3_provider_auth_usage_ui: Wave 3-1: populate can_logout (Codex/Claude/Antigravity allowlists), Gro |
| f1e0a4d4d0 | 2026-10-15 | CODE | REJECT:test-only | - | goat_24 | test(server): promoting a queued message into a running Claude turn succeeds (#20065) |
| f1e257595d | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_computer_use_driver: P3-U: the Dev app ships the pinned cua-driver (cua-driver-rs-v0.69.0-goat.1, fetch- |
| f1e547bb90 | 2026-12-04 | DUP | DUP | 8f291ded4f | patch-id | goat2_hot_w2_ports: PART_HOT Wave 2 W2-ports part 1 (mesh-independent), shared MCP model and router/core helpe |
| f212607ef7 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_mobile_live_view: TS-only S0+S1: render screen_cell screenshots inline on phone (live snapshot ordering, |
| f22f856be1 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): record U46 atomicity ruling |
| f24fbaf912 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): record U46 prompt fixture ruling |
| f25e442896 | 2026-09-03 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(antigravity): allow slow runtime startup during setup (#9510) |
| f265c2352e | 2026-12-02 | CODE | REJECT:refactor | - | goat_24 | goat2(host): split core/mcp_ops.rs into <1k LOC core/mcp_ops/ submodules (zero behavior change) |
| f28368a5a7 | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | goat_24 | perf(ssh): a Windows host's first probe asks goat.exe once for its manifest, commit, live and compat facts (#2 |
| f2990b0e73 | 2026-11-30 | CODE | REJECT:test-only | - | goat_24 | goat2_thread_actions_menu_style: P5-T web e2e (test only): the sidebar row menu is asserted to draw with v1 st |
| f29cc7c508 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): next3 SF3 ruling quoted, plan refined |
| f29d3f3531 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Fix the second step 3h-2 review: host tests, calendar dates, doc |
| f2aaf09efe | 2026-11-18 | CODE | REJECT:repo-specific | - | goat_24 | perf(desktop): bound remote editor probes and share PATH lookups |
| f2bd71f636 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_24 | records(10.028): K10 rows (R7 after the fact, R9 claims); R8 option A |
| f2ccea9af3 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_screen_run: P3-S slice 1b: per-thread screen-cell child process (crates/goat2-screen-cell: rquickjs runn |
| f2d5fc91e3 | 2026-08-19 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(desktop): stop automatic passkey prompts (#7522) |
| f2ee805e5d | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): record U30 merge review fixes |
| f2fa6eeeee | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Register queued run start MCP operation |
| f2fe8b29f6 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): lane N7 part 2 merged into the integration branch at dd6096a168 (#3519); card row and #3176 rows |
| f32233ad17 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(server,shared): agents never screenshot the whole display (#1323) |
| f3259b3124 | 2026-11-29 | CODE | REJECT:product-feature | - | goat_24 | host projects: projects.json store (atomic writes, 30-day sweep), v1 ProjectService/ProjectCommands rules, goa |
| f328db30da | 2026-09-14 | CODE | REJECT:no-windows-mechanism | - | goat_24 | chore(server): keep the legacy service entry point to the npm package only (#11770) |
| f32a39486c | 2026-10-14 | CODE | REJECT:test-only | - | goat_24 | test(grok): close the request watcher before fixture cleanup |
| f33fdc9924 | 2026-09-04 | CODE | REJECT:no-windows-mechanism | - | goat_24 | fix(ssh): exec managed servers without npm wrappers (#9843) |
| f343561618 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_24 | perf(web): bound keep-alive streams, cache desktop IPC, throttle tray, and isolate activity reporting (#4002) |
| f34e844564 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_neon_w4_mcp_injection_core: Wave 4-3 Slice 2A: add ResolvedExternalMcpServer (redacted Debug) & SessionS |
| f353fa86b9 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(web): open typed paths and folders from the file picker |
| f369c8acc4 | 2026-10-28 | CODE | REJECT:no-windows-mechanism | - | goat_24 | test(ssh): reconnect probe tests run in parallel files (#2039) |
| f374e6c8a4 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_24 | chore(computer-use): pin Cua Driver 0.38.0-goat.3 (#1839) |
| f39a4d74c2 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_hot_w2_ws_desk: W2-ws: ws router, phone streams, peer router, remote_panel stream, remote_thread, phone_ |
| f3a69c70c6 | 2026-10-09 | CODE | REF | createprocess-cmdline-32767 #76 | coordinator | fix(checkpoint): pulls and rebases no longer flood a turn's changed files (#17161) |
| f3ae05357c | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_24 | records(N4): N4b approved and merged (ad363b04a7); coordinator 14:20:37 verbatim |
| f3b443509a | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): next3 K7 row 7 points 1-4 answered |
| f3cb2a1fee | 2026-09-24 | CODE | REF | max-path-260 #76 | coordinator | fix(antigravity): keep Windows runtime unpacking under MAX_PATH (#13389) |
| f3dba3a92e | 2026-10-22 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(hub): verify device parity against OpenCodex Home (#696) |
| f3e7b7f3f7 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_win_host_mcp: goat2-host-mcp: test-only: worktree and project.clone tests use OS absolute paths + worktr |
| f3f0aeb3fc | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_fleet_health_release_key: release: commit the Ed25519 release public key (apps/desktop/resources/release |
| f416175804 | 2026-10-23 | CODE | COVERED-NOT-CITED | unlink-while-open-ebusy (REF dropped on verification: Usage-limit UI changes do not address Windows open-file  | coordinator | fix(web): keep usage-limit wake action visible (#23803) |
| f41c1f81f0 | 2026-11-30 | CODE | COVERED-NOT-CITED | test-path-trailing-whitespace (REF dropped on verification: Rejects Win32 normalized parent traversal segments | coordinator | goat2_files: P3-F: plan saves also refuse Windows parent spellings (segments of only dots and spaces with two  |
| f41e0271ed | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_24 | goat2_fleet_health_doc: lane doc: #3584 diagnosis step adaptation recorded for the mobile lane |
| f41e9b5200 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(server): align server browser engine, GPU launch flags, and Sec-CH-UA metadata (#1752) |
| f421471ea4 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_24 | feat(codex): choose a cyber access program for Daybreak-eligible models |
| f423011d8b | 2026-10-29 | DOCS | REJECT:docs-only | - | goat_24 | docs(chase): close cycle 261029 records (#2169) |
| f425d22b09 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_24 | goat2_mobile_direct_tailscale: Pen contract v1.7: pairing QR v2 carries the machine's private/Tailscale addres |
| f42c64f509 | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_24 | merge goat2_terminal: v1 thread terminal drawer lifted verbatim and wired to the host terminal frames (P3-T wp |
| f43cca3541 | 2026-10-23 | CODE | REJECT:refactor | - | goat_24 | refactor(ssh): move SSH failure diagnostics out of tunnel.ts (#850) |
| f44cf0a6ec | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_24 | Adopt managed worktrees under symlinked ancestors |
| f459165344 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_24 | chore(deps): update Expo and Clerk SDKs (#20067) |
| f460ddb23a | 2026-10-22 | CODE | REJECT:repo-specific | - | goat_24 | fix(server): probe the Windows startup environment asynchronously (#21720) |
| f4661fe72e | 2026-11-30 | CODE | REJECT:test-only | - | goat_24 | C5-28 review P2/P3: request replies (page, vcs_diff, vcs_patch) get an error frame with their reqId and payloa |
| f46a709ee4 | 2026-09-01 | CODE | REJECT:no-windows-mechanism | - | goat_25 | feat(files): open markdown, HTML, and PDF files outside the workspace (#9140) |
| f473b3c914 | 2026-11-30 | CODE | REJECT:ui-only | - | goat_25 | goat2_contracts_c55: C5-5 bound reqId / clientRequestId / client subId on every client frame (non-empty, <= 25 |
| f47dc3c78c | 2026-02-09 | CODE | REJECT:refactor | - | goat_25 | Extract git functions and add integration tests |
| f48a38ef22 | 2026-11-15 | CODE | REJECT:repo-specific | - | goat_25 | fix(server): only offer claude update for native Claude installs |
| f498b3514b | 2026-10-12 | CODE | REJECT:ui-only | - | goat_25 | fix(mobile): menu dismiss taps no longer press the view underneath (#18565) |
| f49e178e78 | 2026-12-02 | CODE | REJECT:ui-only | - | goat_25 | goat2(web): wire Settings > Computer use live toggle & helper permission fields |
| f4a3843a1c | 2026-10-21 | CODE | REJECT:release-ci | - | goat_25 | build: upgrade pnpm to 12 for 4x faster installs (#22738) |
| f4b1b3adb3 | 2026-11-29 | CODE | REJECT:ui-only | - | goat_25 | feat(web): one GOAT 1 face engine for every bot (owner FACE FINAL, PRD goat2-design b794ff3) |
| f4b65935a9 | 2026-11-13 | CODE | NEW | windows-socket-reset-discards-replies #73 | coordinator | fix(pen): a registration's last answers survive its close, and a failed forward ends service register (#3111) |
| f4b6c14e5f | 2026-10-12 | CODE | REJECT:ui-only | - | goat_25 | feat(web): align the resting composer and shrink primary actions |
| f4b9e2c1d0 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_25 | records(k1): record the linked pull request watch cursor fix |
| f4c394323d | 2026-07-27 | CODE | REJECT:no-windows-mechanism | - | goat_25 | Add background preview capture and picture-in-picture support (#4397) |
| f4cf5dda47 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_25 | records(next3-N10): rulings since 00:40, stash note, rule 3 items, C20 notes, goat#3579 plan draft |
| f4d80bc6b4 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_no_pre_exec_shm_macproof: no production Command::pre_exec on the screen cell, sandbox launcher and git c |
| f4d94ea111 | 2026-10-19 | CODE | REF | bash-on-path-may-be-wsl #76 | coordinator | test: Windows dev hosts skip POSIX-only fixtures, and the dev guide covers Git Bash and Playwright (#571) |
| f4da4f3b40 | 2026-07-20 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(opencode): resume the OpenCode session on follow-ups instead of starting an empty one (#3617) |
| f4e2bce0ce | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(ssh): bound ownership probes and launch waits |
| f500abeec8 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_25 | docs(chase): record U58 verification |
| f50b9a3fc7 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_chat_media_parity_s4b_host: goat2_chat_media_parity S4b host: guarded outside-repo folder listing and di |
| f50e20ec8b | 2026-11-11 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): hub leave no longer needs force when only the restart is refused |
| f523012c5e | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_host_tool_output_blob: tool output kept in blobs (owner P1 2026-12-01): CommandExecution/DynamicTool out |
| f52bc73a30 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_ts_p6_voice_offline: speech helper: apps/speech-helper runs transcribe-cpp 0.4.1 (as GOAT 1) behind a st |
| f52c45210e | 2026-11-01 | CODE | REJECT:no-windows-mechanism | - | goat_25 | feat(screen): agents hold an element across reads with obs.ref(n), refused unsent once stale (#2331) |
| f52c84abe9 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): file index refreshes no longer block the server on fff's lock |
| f53d9c3a40 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_pr_0525_pr_panel_and_mentions: repository pull-request search and # mentions in the composers (PR slice  |
| f54ab901fa | 2026-09-03 | CODE | REJECT:repo-specific | - | goat_25 | Fix worktree removal timing out on large install trees (#3902) |
| f554ce0215 | 2026-11-03 | DOCS | REJECT:docs-only | - | goat_25 | wip: handoff feat/desktop-stop-intent from jun's MacBook Pro (uncommitted work + plan docs; do not merge) |
| f55ae1c75e | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_git_sync_textgen_desk: git sync item 3: commit message / feature branch / PR title+body generation porte |
| f57cfe1175 | 2026-10-20 | CODE | REJECT:repo-specific | - | goat_25 | fix(clients): copy filesystem paths with native separators (#19201) |
| f57d2bcd94 | 2026-10-17 | MERGE | REJECT:no-windows-mechanism | - | goat_25 | Merge pull request #313 from goat-si/codex/lane-correctness |
| f5805d6550 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_contracts_c537: C5-37 storage cleanup (P5-W, P5-U2 UI): storageCleanup/worktreeCleanup settings with own |
| f582f43196 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_25 | feat(contracts): short goal, schedule, scheduler and fallback chain descriptions (#1023) |
| f58aeb3bb3 | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_browser_sheet: P3-B G32: below 980 px the Browser page shows inside the right panel sheet as in v1 (shee |
| f58b129cb4 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_25 | feat(memory-v2): Lane M2 universal per-turn recall, frozen L1, and bot isolation |
| f58b6da230 | 2026-06-20 | CODE | REJECT:no-windows-mechanism | - | goat_25 | [codex] Preserve workspace RPC error messages (#3222) |
| f5908df258 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_25 | design: thread-mode boards redrawn from GOAT v1 code (T0 1N65-1, T1 1NEM-1, T4 1OXX-1, T2 1NPV-1, T3 1OE0-1) |
| f5a7651aea | 2026-10-19 | CODE | REJECT:test-only | - | goat_25 | test(ssh): prove stalled-link recovery and measure what a reconnect costs (#400) |
| f5b14afbcb | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_25 | Install signed Debian updates through privileged helper |
| f5c1fb4e15 | 2026-11-16 | CODE | REJECT:test-only | - | goat_25 | test(server): wire budget measures what clients fetch today |
| f5dc36fff4 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(updates): finish provider installs before restarting selected servers |
| f5e0e037ba | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_25 | providers: an existing instance keeps its driver and acpAgentId (set_provider_instance refuses a change with i |
| f5e8af5df7 | 2026-12-07 | CODE | REJECT:release-ci | - | goat_25 | ci: stop saving caches that tags and ci/full branches can never reuse (#4133) |
| f5fbb1bcb0 | 2026-09-02 | CODE | REJECT:no-windows-mechanism | - | goat_25 | chore: upgrade vite-plus to 0.3.0 (#9327) |
| f600ea2186 | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(grok): update the owning script installation |
| f60c6d2355 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_25 | Read counted relay usage from local Pen node |
| f60def2054 | 2026-06-04 | CODE | REJECT:no-windows-mechanism | - | goat_25 | Migrate tests to vite-plus test APIs (#2964) |
| f61f7f93a5 | 2026-12-01 | CODE | REJECT:refactor | - | goat_25 | fix(server,providers,shared,contracts): bring over upstream T3 server, provider, shared and contract fixes thr |
| f621a41bb8 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(provider-core): Vite+ provider updates respect npm's release-age policy |
| f62abdb9fd | 2026-12-05 | DUP | DUP | a71375ad7b | patch-id | t31 goat2_win_core_paths@b7f54a95244 |
| f62c7710d7 | 2026-11-27 | CODE | REJECT:ui-only | - | goat_25 | fix(web): translate pairing and connection settings (#3983) |
| f6313242d1 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): correct final review type errors |
| f64a05819a | 2026-11-18 | CODE | REJECT:refactor | - | goat_25 | refactor(contracts): move the /goal command parser to goalCommand.ts |
| f666b33b84 | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): new turns wait for overlapping checkpoint file restores |
| f67ade672d | 2026-12-01 | CODE | REJECT:ui-only | - | goat_25 | goat2(host,web,desktop): add appearance sanitizer/MCP, speech PCM relay, and macOS snapshot capture |
| f689e9235c | 2026-12-05 | CODE | REJECT:ui-only | - | goat_25 | goat2_ts_p6_i18n_sweep_s1b: goat2_ts_p6_i18n_sweep S1b: TS-only: composer, chat timeline items, code-cell appr |
| f6916aedc9 | 2026-11-09 | CODE | REJECT:repo-specific | - | goat_25 | perf(ssh): Git Bash SSH scripts start fewer processes and ask goat less often (#2764) |
| f6978db605 | 2026-04-20 | CODE | COVERED | pathext-bare-name-enoent | goat_25 | chore(turbo): pass through PATHEXT (#2184) |
| f6995553dd | 2026-11-03 | CODE | REJECT:test-only | - | goat_25 | test(server): open the soak window after the load starts (#2474) |
| f6c04c552c | 2026-09-03 | CODE | REJECT:ui-only | - | goat_25 | feat(web): add customizable project icons (#9137) |
| f6cc6bc7e9 | 2026-09-20 | CODE | REJECT:ui-only | - | goat_25 | fix(mobile): respect word wrap in diffs (#12590) |
| f6d6a65f6c | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_25 | chore(fmt): apply rustfmt/gofmt and keep pen_supervisor under line ratchet |
| f6f2be32d8 | 2026-08-27 | CODE | REJECT:test-only | - | goat_25 | test: prune trivial error and layout tests (#8400) |
| f6fc2f3953 | 2026-11-17 | CODE | REJECT:refactor | - | goat_25 | refactor(web): move the thread jump hint hook out of Sidebar.logic, verbatim |
| f71ade0c16 | 2026-12-07 | CODE | REJECT:ui-only | - | goat_25 | feat(web): redesign right bot inspector with centered hero, 3-way pill tabs, and grouped cards |
| f729e0ebfe | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): recover Linux runtime directory for device hub (#12402) |
| f7306bf3a1 | 2026-10-29 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): GOAT servers on one machine respect each other's workspace leases (#2114) |
| f733cb7e5f | 2026-02-07 | CODE | REJECT:no-windows-mechanism | - | goat_25 | codex working ish |
| f73917f1b3 | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_n17_1705_release_pipeline: public GOAT 2 cross-platform release pipeline and Stable desktop channel |
| f73f39022e | 2026-11-20 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): bound desktop session discovery output |
| f745ff6c47 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_25 | C5-10: NativeAgentSummary itemId / firstItemId (optional, absent-only, bounded) |
| f7467a2a9e | 2026-11-10 | CODE | REJECT:no-windows-mechanism | - | goat_25 | perf(ssh): a Windows first probe skips the capability start and the second goat.exe hash (#2796) |
| f74894c1a2 | 2026-11-15 | CODE | REJECT:ui-only | - | goat_25 | chore(chase): port 25 upstream web sidebar fixes through 93cbca3fcbd (#3305) |
| f74f24b6d0 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(sandbox,mcp,updater,speech,snapshot,voice): resolve all R1 review findings (F1-F12) |
| f759fdd79b | 2026-11-12 | CODE | REJECT:ui-only | - | goat_25 | Deploy apps/marketing from d50b99216d7a391be4ec7e3aaeb48302274d2c37 |
| f768384c91 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_25 | docs(chase): N9b part 2 fix round 2 (N9b2F-P2-1 OmO, P3-1..4, goat#3608), head 5f857339c8 |
| f787de8097 | 2026-10-19 | CODE | REJECT:product-feature | - | goat_25 | feat: sync provider CLIs across connected hosts (provider × host matrix, per-host install and sign-in, MCP) (# |
| f7ad7f2dca | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(desktop): preserve Linux device scale across updates (#14421) |
| f7ae0e5c99 | 2026-12-07 | DUP | DUP | 0c6900b6c5 | patch-id | fix(cua,desktop): DF-704 session_ended self-heal, DF-201-R1 window_id, non-bundled diagnostic & cliShim |
| f7b6650ce3 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_25 | docs(chase): record U46 prompt cleanup split |
| f7b7339916 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_25 | records(chase): N9b part 3, O23 held out of #3519 (goat#3632) |
| f7c049dc2c | 2026-12-01 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_engine_sdk-output-tail: engine-helper fix forward of cc-02 P2/P3 on 0a9eb89910: tool output tail never s |
| f7c422d581 | 2026-06-12 | CODE | REJECT:refactor | - | goat_25 | Refactor MCP services into top-level modules |
| f7df2db5a4 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(shared): honor terminal cell widths (row #395, 2bee33eb193) |
| f7e1095cf8 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_25 | docs(chase): next3 SF3 D5 ruling quoted, gate conditions planned |
| f7efb5354a | 2026-09-20 | CODE | REJECT:ui-only | - | goat_25 | feat(web): truncate branch names and paths in the middle (#12805) |
| f7fdb4d15a | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(ssh): preserve runtime ownership on contended attach (#445) |
| f80048da1f | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_25 | feat(desktop): the computer use helper service hosts agent sessions, each with its own driver (#2245) |
| f800504fcd | 2026-11-12 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(goat-bot): routine chips open their routine, sit on its name, and survive long titles (#3052) |
| f80bd18721 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_pm_0845_plan_followups (train 22 candidate squash) |
| f829eb7453 | 2026-11-16 | CODE | REJECT:test-only | - | goat_25 | test: Load earlier leaves a load that ran to the history state; name the two-computer registry test |
| f82c80353c | 2026-11-18 | CODE | REJECT:refactor | - | goat_25 | refactor(web): move useDeferredWorkLoading out of MessagesTimeline.tsx |
| f853d514ca | 2026-10-09 | CODE | REJECT:refactor | - | goat_25 | refactor(provider-acp): ACP, ACP Registry and Grok follow the Effect service conventions (#17544) |
| f86c5e8c87 | 2026-08-31 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): skip IDE detection in Claude probes (#8634) |
| f870c419fc | 2026-10-04 | CODE | REJECT:test-only | - | goat_25 | test(server): the ACP registry's fake uv is a fixture file, not a generated string (#15484) |
| f87343f9b6 | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_25 | docs(chase): N6 C7 record and integrated pass row W3: the web cannot reach the C7 refusal (pick staged as a pe |
| f87dd14daf | 2026-10-14 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(muse): Supervised threads ask before commands again (#19558) |
| f887b7b1dc | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_25 | C5-27 get_turn_item.runId (lane E, owner P1: ACP item ids repeat across runs in older logs): optional, absent- |
| f887c286c2 | 2026-11-14 | CODE | REJECT:repo-specific | - | goat_25 | fix(ssh): only the global known_hosts default Win32-OpenSSH prints is accepted on Windows |
| f8883d0495 | 2026-02-19 | CODE | REJECT:no-windows-mechanism | - | goat_25 | settings page |
| f88cb2f224 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_25 | docs(chase): next3 K2 54a5c51a58 evidence, IV (v) (vi) |
| f891699fc5 | 2026-12-05 | DUP | DUP | 08c08dddea | patch-id | t31 goat2_win_service_tests@d96acc4079d |
| f8951d2d24 | 2026-10-19 | CODE | REF | path-case-sensitive-map #76 | coordinator | fix: Windows hosts and servers compare and build paths by Windows rules, and a leftover plain runtime no longe |
| f8a0540f80 | 2026-11-29 | CODE | REJECT:no-windows-mechanism | - | goat_25 | parity: drive Parts 3-5 scenarios on goat2 - side chats, archive, requests |
| f8b546e974 | 2026-12-02 | CODE | REJECT:ui-only | - | goat_25 | goat2(web): sidebar scope header persistence, needs-you fold exemption & live host in account menu |
| f8d4cd305b | 2026-11-30 | DUP | DUP | be4733ac09 | patch-id | engine(P9): HostEnv live login-shell overlay handle (goat2-engine-api); Codex applies it at spawn and resolves |
| f8e4accf27 | 2026-08-31 | CODE | REJECT:ui-only | - | goat_25 | feat(mobile): add native image and PDF previews (#8959) |
| f8ed2a039b | 2026-10-06 | CODE | REJECT:release-ci | - | goat_25 | chore(deps): upgrade @pierre/diffs to 1.5.2 and @pierre/trees to beta.6 (#16644) |
| f8f0b07687 | 2026-10-27 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(cua): full access requests admit apps opened after the driver started (#1816) |
| f9091abe5c | 2026-11-30 | DUP | DUP | d8af6ae760 | patch-id | goat2_mcp_coding: bring upstream html.render and bot notes entries under the registry contracts |
| f915320914 | 2026-08-15 | CODE | REJECT:ui-only | - | goat_25 | fix(web): keep the final segment of directory paths with a trailing separator (#5460) |
| f9236b577b | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_25 | chore(chase): record the N13a review rulings and the built-app PowerPoint check |
| f9372a4c3d | 2026-04-11 | CODE | REJECT:no-windows-mechanism | - | goat_25 | chore(desktop): separate dev AppUserModelID on Windows (#1934) |
| f93e4bf68e | 2026-12-07 | CODE | COVERED | canonicalize-verbatim-path | goat_25 | fix(updater): each automatic-update item stands on its own (Child server, Windows probe, task path and lookup) |
| f943fa6f20 | 2026-11-16 | DOCS | REJECT:docs-only | - | goat_25 | chore(chase): quote the coordinator's rule 3 authorisation for N13b f8fad39f73 |
| f94a0d646e | 2026-08-28 | CODE | REJECT:product-feature | - | goat_25 | fix(desktop): Cache Runtime locally on WSL Filesystem, dramatically improving launch times  (#5769) |
| f9612ae1a1 | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_25 | goat2_merge_backlog: docs-only: fleet storage cleanup results, merge backlog, and owner cleanup list (2026-12- |
| f96a220b5b | 2026-09-03 | CODE | REJECT:release-ci | - | goat_25 | ci: add on-demand Windows test workflow (#9538) |
| f96ba0a55a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_p6_fleet_usage S2 r2 fix-forward: Settings > Providers re-renders every 30 s so reading ages and the fiv |
| f97d1d742f | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_25 | cua/driver: allow unused_mut on endpoint_ready off Unix (Windows clippy) |
| f97faf7537 | 2026-11-30 | DUP | DUP | 5e3c55ee4d | patch-id | Implement conditional MCP workspace writes |
| f981663175 | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_25 | feat(server): link headless GOAT servers over HTTPS so MCP host tools reach them (#364) |
| f985879e14 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(opencode): retain parent permission bases until descendants refresh |
| f992f31920 | 2026-12-02 | CODE | REJECT:product-feature | - | goat_25 | goat2: add Pen 2 mDNS discovery, host supervisor, CLI service/update, onboarding J1-J5, and notifications/skil |
| f994bf2ad8 | 2026-11-14 | DUP | DUP | a6112c5ff3 | patch-id | test(desktop): avoid late writes from AppImage shim |
| f99f1d5c74 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_25 | Add credential-bound pull request read methods |
| f9a4c2238c | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_25 | Define pull request read contracts |
| f9a4f59930 | 2026-07-18 | DOCS | REJECT:docs-only | - | goat_25 | Fix documented task-runner commands (bun run -> vp) (#3965) |
| f9d1c65d47 | 2026-09-02 | CODE | REJECT:release-ci | - | goat_25 | chore: bump vendored GhosttyKit and update terminal integration (#9155) |
| f9f1d8133b | 2026-11-19 | CODE | REJECT:refactor | - | goat_25 | refactor(server): move launch types and Git test groups before catch-up |
| fa1184d29e | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): report orphaned managed worktrees (#19749) |
| fa1b2e2ac7 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_25 | PC: feed Codex and Claude slash commands to composers |
| fa35ca7662 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_25 | docs(chase): record U65 partial work and waits |
| fa3a94a023 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_25 | docs(chase): record U39 review r1 fix |
| fa42465ff6 | 2026-10-21 | CODE | NEW | git-worktree-remove-junction #69 | coordinator | fix(server): removing a worktree on Windows no longer deletes what its junctions point to (#21099) |
| fa52edfc8c | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(mcp): expose memory object schemas and retain strict decoding |
| fa570fcc4d | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): an update rollback restores -wal and -shm beside the database's real file |
| fa9f936ef5 | 2026-10-09 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(desktop): sign Windows native addons (#8206) |
| fab6833cf8 | 2026-11-18 | DOCS | REJECT:docs-only | - | goat_25 | records(261114): P1 web results quote the coordinator 16:30:54 |
| faca2a3066 | 2026-11-29 | MERGE | REJECT:no-windows-mechanism | - | goat_25 | merge goat2_terminal: host terminal module over herdr-core hc 0.1.22 (framed socket client, bounded history po |
| fad1c3a5b7 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_25 | chore(chase): squash U42 terminal attach, input and platform paths (1/3) |
| faec120e7e | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(desktop): one computer use helper service per channel, started once and reused (#2240) |
| fb1589750a | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(device): honor login shell Android SDK changes |
| fb237f507f | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): five MCP tool responses report what actually happened (#1079) |
| fb33cefc42 | 2026-12-02 | CODE | REJECT:ui-only | - | goat_25 | goat2(mobile,host): Wave B-1 paired phone /ws + PhoneHello, thread launch, WS adapters, and Android nav/tablet |
| fb3d165d33 | 2026-09-11 | CODE | REJECT:ui-only | - | goat_25 | fix(web): show platform file manager icons in Open menu (#11228) |
| fb5a9e2c59 | 2026-11-14 | DUP | DUP | bf166efc3e | patch-id | fix(desktop): keep AppImage mounted during server shutdown |
| fb6ae2ee99 | 2026-11-29 | DUP | DUP | 26d3d62103 | patch-id | feat(host): terminal module over herdr-core (hc) local socket |
| fb705f1c40 | 2026-11-02 | CODE | REJECT:no-windows-mechanism | - | goat_25 | feat(server): refuse screen.app() input aimed at browser pages (#2406) |
| fb85641314 | 2026-11-16 | CODE | REJECT:test-only | - | goat_25 | test(server): two terminal history test comments say what the tests check |
| fb86f65d7d | 2026-12-03 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_orch_0035_o2_receipts_queue_priority_and_promote_guards: orch-v2(O2) durable UI/merge receipts, child-wa |
| fb8c5e804d | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_25 | desktop(cua): add floating Computer Use Mini-HUD and direct host state feed |
| fb95153388 | 2026-12-05 | CODE | REJECT:ui-only | - | goat_25 | goat2_rp_pr_checkout@57f5c086788 onto train-31 stack (desk conflict resolution: apps/web/src/v1/seam/goat2/for |
| fb9af9e57d | 2026-10-18 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): a full Claude context window no longer shows as a usage limit (#19848) |
| fba8062a63 | 2026-11-13 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): file links relative to a gitignored git worktree open the file (#34831) |
| fbaebcd8cb | 2026-11-19 | CODE | REJECT:ui-only | - | goat_25 | chore(chase): squash U36 mobile thread feed, worktree and status (1/2) |
| fbcc0ca235 | 2026-10-15 | CODE | REJECT:ui-only | - | goat_25 | feat(web): destination rail with a continuous titlebar line |
| fbe080e842 | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_25 | feat(server): cloud machines a hub creates join it as OpenCodex Children (#1048) |
| fbe95afaea | 2026-12-05 | CODE | REJECT:ui-only | - | goat_25 | goat2_p7_bot_screens: TS-only: item 5 stalled work: watchdog/routine user.notified notices are quiet system li |
| fbeb9f0ea0 | 2026-10-15 | CODE | REJECT:no-windows-mechanism | - | goat_25 | feat(server): deliver fresh untrusted memory to Codex and Claude |
| fbecb7365e | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(desktop): bump Clerk Electron SDK to 0.0.24 and register t3code:// scheme on Linux (#5015) |
| fbee1ec37a | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2-host-device: synchronize sidecar spawn gate, concurrent UDID fence, and atomic leases |
| fbfa732a37 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_contracts_c512: C5-12 stop_agents contract (closed frame, thread/native targets fenced by expectedRunId, |
| fc0d11b56b | 2026-12-04 | CODE | REJECT:ui-only | - | goat_25 | goat2_dv1_device_daily: web: agent-opened devices open their thread Device tab (v1 agentOpenedDevices.ts:37-10 |
| fc16e53817 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_p6_keybindings_host@f907aefc5f5 onto 31b (generated HostFrame.ts re-blessed) |
| fc3841cea0 | 2026-10-27 | CODE | REJECT:ui-only | - | goat_25 | fix(web): settings opens as a full page again instead of a modal (#1835) |
| fc3d0ea9d4 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_25 | H5: a person's answer to a secret request of a thread on another machine goes to that machine |
| fc57930f00 | 2026-11-17 | CODE | REJECT:refactor | - | goat_25 | refactor(mobile): move TurnDiffStat out of ThreadFeed, verbatim |
| fc6507066e | 2026-03-30 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(windows): hover-effect-fix-in-the-branch-ui (#1559) |
| fc6b3c83bc | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_25 | docs(chase): record K7b cut and C4 compatibility |
| fc8ad05766 | 2026-11-23 | DUP | DUP | ae0856759f | patch-id | fix(server): Antigravity threads follow the user's global AGENTS.md and GEMINI.md (#39531) |
| fc9744297e | 2026-12-05 | CODE | REJECT:repo-specific | - | goat_25 | goat2_p10_update_hybrid: one update per prefix (review R1 P1): .update.lock held from pin read through publish |
| fca1df223f | 2026-11-20 | CODE | REJECT:test-only | - | goat_25 | test(web): prebundle attachment registry dependencies |
| fcc6990fd3 | 2026-12-05 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_mcp_thread_organize_remote: thread.organize takes host (archive/pin/snooze/settle on another machine) |
| fccaf8bc95 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_25 | docs(chase): record U56 pairing and client ports |
| fccc6d6735 | 2026-12-04 | DUP | DUP | 6be6cc3fd2 | patch-id | P0-01.8 review R1: memory off and ceiling changes are refused (nothing changed) when an admitted memory write  |
| fccec9f097 | 2026-07-31 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(ci): capture iPad App Store screenshots in landscape (#5065) |
| fcda161afb | 2026-10-16 | CODE | REJECT:ui-only | - | goat_25 | perf(web): chat markdown compiles with the React Compiler (#20715) |
| fce84a35e1 | 2026-12-05 | MERGE | REJECT:no-windows-mechanism | - | goat_25 | Merge remote-tracking branch 'origin/goat2' into goat2_resend_missing_worktree_mcp |
| fced2bf6fc | 2026-11-07 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(desktop): exclude opposite architecture macOS prebuilds |
| fcf21d3154 | 2026-11-14 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): parallel worktree launches no longer leave all but one branch on its t3/ name (#31662) |
| fcfd6e093d | 2026-10-31 | CODE | REJECT:no-windows-mechanism | - | goat_25 | perf(screen): macOS screenshots use the driver's model-sized image, sent once per cell (#2294) |
| fd07691888 | 2026-10-30 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(screen): tabs take screenshots and click a canvas at their [x, y] pixels (#2223) |
| fd14c1fb31 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(desktop): dev:desktop no longer relaunches Electron when output bytes are unchanged (#1611) |
| fd2097fde3 | 2026-11-03 | DOCS | REJECT:docs-only | - | goat_25 | wip: handoff feat/agent-memory-guard-macos from jun's MacBook Pro (uncommitted work + plan docs; do not merge) |
| fd27a1d410 | 2026-11-19 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(ssh): bound bundled Office font reads to regular files |
| fd432bdfcd | 2026-11-29 | DOCS | REJECT:docs-only | - | goat_25 | docs(provenance): regenerate the v1 lift table with scripts.txt (P3-T scripts) |
| fd44cc3f99 | 2026-12-04 | DUP | DUP | a4114dafb0 | patch-id | Codex home: red test for GOAT 1 #3261 (.. after a symlink in CODEX_HOME resolved lexically) |
| fd4967728b | 2026-12-05 | CODE | REJECT:release-ci | - | goat_25 | ci(goat2): add Rust changed-crate PR scoping, draft skipping, hosted fork cache warm, and selective small slic |
| fd6d8a8e17 | 2026-12-05 | CODE | REJECT:ui-only | - | goat_25 | goat2_browser_preview_owner_lag: browser cards fail closed on host-side tab ownership + owner-stream lag recov |
| fd73f33046 | 2026-11-12 | CODE | REJECT:ui-only | - | goat_25 | fix(web): GOAT Bot home fills a phone-width window and goes back with Back to chat (#3068) |
| fd782da8fd | 2026-11-18 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): update branch labels after terminal checkouts (#23422) |
| fd7ee2c30a | 2026-10-02 | CODE | REJECT:refactor | - | goat_25 | chore(lint): forbid declaring tests inside for loops (#14921) |
| fd8dd51654 | 2026-10-20 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(claude): map monthly account spending limits (#19433) |
| fd996d15e2 | 2026-09-25 | CODE | REJECT:no-windows-mechanism | - | goat_25 | feat(observability): honor the standard OTLP endpoint, headers, and protocol variables (#13492) |
| fdabe71fd9 | 2026-11-25 | CODE | REJECT:ui-only | - | goat_25 | fix(web): clarify usage period loading (#3909) |
| fdafe41451 | 2026-11-15 | CODE | REJECT:ui-only | - | goat_25 | fix(mobile): refreshing a review diff keeps unfolded files open |
| fdb2c30754 | 2026-12-02 | CODE | REJECT:ui-only | - | goat_25 | goat2(host,desktop,web,thread-store): wire macOS passkey bridge and harden SQLite WAL & zstd recovery bounds |
| fdc7452717 | 2026-11-17 | DUP | DUP | ed4268897e | patch-id | docs(chase): fork delta line references at the head and the /mcp auth middleware move (F3519M2-P3-2, F3519M2-P |
| fddf4fc2f1 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): Linux private mode reads focus in GTK4 apps, which have no AT-SPI Collection (#1621) |
| fdfb67d1d3 | 2026-11-28 | CODE | REJECT:refactor | - | goat_25 | fix(providers): bring over upstream T3 provider fixes through 16858030aab (#4007) |
| fdff4ad5b0 | 2026-11-15 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): a git action that fails partway refreshes the Git panel |
| fe0f1ba610 | 2026-12-06 | CODE | REJECT:ui-only | - | goat_25 | cxc/d-web-cua-remote-cursor: Wave D Web CUA Wiring (C-P0-2/C-P0-1/C-P1-1/C-P1-5/X-P0-1): agent_cursor unified  |
| fe281c5408 | 2026-08-18 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(desktop): throttle hidden preview rendering (#7445) |
| fe32716bf9 | 2026-10-25 | CODE | REJECT:no-windows-mechanism | - | goat_25 | chore(build): pin Node 26.12.1 and require a NUL-safe node:sqlite for the server (#1587) |
| fe360ab793 | 2026-12-06 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(compat,ws,contracts,cua): preserve reqId/subId on parse errors, raise MeshHello capability cap to 256, and |
| fe417dff4c | 2026-10-04 | CODE | REJECT:repo-specific | - | goat_25 | fix(cli): reject accidental server launches (#15795) |
| fe4ebc7048 | 2026-10-19 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(opencode): verify updates using the installed CLI version (#18561) |
| fe4fc84f00 | 2026-12-03 | CODE | REJECT:ui-only | - | goat_25 | Stabilize web test fixtures for Plan mode |
| fe5864a62f | 2026-12-06 | MERGE | REJECT:no-windows-mechanism | - | goat_25 | Merge remote-tracking branch 'origin/goat2' into goat2_fleet_pressure_windows_events |
| fe5dd6e184 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_25 | goat2_neon_acp_auth: feat(acp,host): port Grok xAI auth, Antigravity logout/4-mode auth, Unix PTY terminal aut |
| fe69155d2e | 2026-12-05 | DOCS | REJECT:docs-only | - | goat_25 | goat2_checkpoint_deleted_thread: docs only: open after review round 2 (three P1, one P2), parked for coordinat |
| fe8b95194c | 2026-10-26 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(cua): a macOS Accessibility switch that is on but refused shows as stale, with a way to fix it |
| fe93a5dbdd | 2026-10-04 | CODE | REJECT:no-windows-mechanism | - | goat_25 | fix(server): offer one-click provider updates for every install (#15416) |
| fe9637f614 | 2026-11-04 | CODE | REJECT:no-windows-mechanism | - | goat_26 | fix(screen): screen API text fits its 16 KiB budget again (#2536) |
| feb6452623 | 2026-12-04 | CODE | REJECT:no-windows-mechanism | - | goat_26 | W2-Pool-1 S1c-1: Pool single main bot (Raft CAS) and crash-safe join auto-merge |
| feba980646 | 2026-11-11 | DUP | DUP | 95528400a5 | patch-id | fix(pen): a resumed pen leave keeps the service of a node joined before it decided |
| febd32b5ce | 2026-11-30 | DUP | DUP | 0e8577b243 | patch-id | goat2_mcp_coding: add workspace search |
| febea45c13 | 2026-11-29 | CODE | REJECT:refactor | - | goat_26 | revert slice 2 inspector from this merge (review P1 on 349925f: the real host still refuses get_turn_item); ke |
| fec88269ad | 2026-10-24 | CODE | REJECT:no-windows-mechanism | - | goat_26 | feat(server): goat_describe and goat_call accept the argument shapes agents send first (#1065) |
| fed08d64fe | 2026-11-07 | CODE | REJECT:docs-only | - | goat_26 | Deploy apps/marketing from 9fa182eb46d82ca677403a47f2b4eb82db4a0e89 |
| fed25ff745 | 2026-11-30 | CODE | COVERED | fsync-readonly-handle-eperm | goat_26 | feat(fs): goat2-fs-private write_private (unique O_EXCL/O_NOFOLLOW 0600 temp, fsync, rename, folder fsync) for |
| fee395c01f | 2026-12-01 | CODE | REJECT:product-feature | - | goat_26 | goat2: land Bridge #3 S1+S2 non-bot core instructions, sender framing, built-in & turn skills (squash of goat2 |
| fee504a107 | 2026-11-20 | DOCS | REJECT:docs-only | - | goat_26 | docs(chase): record U34b fidelity and annotation rulings |
| fefea0bdf6 | 2026-02-25 | CODE | REJECT:docs-only | - | goat_26 | start phase 1 |
| ff172c4b62 | 2026-10-19 | CODE | REJECT:release-ci | - | goat_26 | feat(ssh): hosts download their GOAT runtime themselves, and the app uploads only when they cannot (#434) |
| ff17db08f4 | 2026-11-30 | CODE | REJECT:no-windows-mechanism | - | goat_26 | goat2_mcp_coding: P5-M follow-up: workspace.search via P3-F search_*_excluding (data folder never walked), thr |
| ff1c02dca7 | 2026-11-17 | CODE | REJECT:refactor | - | goat_26 | refactor(contracts): move GOAT's held-turn stop contract out of orchestrationV2 verbatim |
| ff32ed77f7 | 2026-10-21 | DOCS | REJECT:docs-only | - | goat_26 | docs: goatclaw hub design on OpenCodex Remote Link (#684) |
| ff3a04a8eb | 2026-10-08 | CODE | REJECT:no-windows-mechanism | - | goat_26 | fix(settings): provider updates show live progress instead of a bare spinner (#16958) |
| ff3b9eb98d | 2026-11-22 | CODE | REJECT:no-windows-mechanism | - | goat_26 | feat(goat-bot): keep memory scoped to each bot (#3804) |
| ff48fb9a33 | 2026-11-19 | DOCS | REJECT:docs-only | - | goat_26 | docs(chase): record U51 usage and device verification |
| ff5843410d | 2026-09-03 | CODE | REJECT:product-feature | - | goat_26 | feat(desktop): import from Chrome, Edge, Brave, Vivaldi, Opera, Arc and Firefox (#7260) |
| ff696ca58c | 2026-11-17 | DOCS | REJECT:docs-only | - | goat_26 | docs(chase): N9b part 2 item 7, merge of the post-N3 integration head f848a4dcd2, head 19a0127f5b |
| ff72cb60f2 | 2026-12-04 | CODE | REJECT:ui-only | - | goat_26 | goat2_pr_detail: PR detail parity slice 1: GOAT 1 header meta (author, updated, base <- head, copyable head br |
| ff8d87ddee | 2026-03-25 | CODE | REJECT:product-feature | - | goat_26 | feat(git): Add Claude as a TextGenerationProvider (#1323) |
| ff93aba61d | 2026-09-01 | CODE | REJECT:ui-only | - | goat_26 | feat(web): search individual settings by detail (#8831) |
| ffa012e601 | 2026-11-19 | CODE | REF | atomic-rename-loses-to-scanner #76 | coordinator | fix(server): set Windows worktree leftovers aside without moving the busy folder |
| ffae5410e8 | 2026-06-25 | CODE | REJECT:ui-only | - | goat_26 | Route preview automation through live owner streams (#3548) |
| ffb5fcce73 | 2026-09-24 | CODE | REJECT:no-windows-mechanism | - | goat_26 | fix(server): keep Codex's reset answer when the re-probe fails (#13363) |
| ffd41e01e3 | 2026-12-04 | DOCS | REJECT:docs-only | - | goat_26 | goat2_p0_run_lifecycle: lane doc verdicts: P0-03.3 live watchdog DEFERRED (mcp_ops admission/replay), P0-01.8  |
| fff291aff9 | 2026-11-28 | CODE | REJECT:no-windows-mechanism | - | goat_26 | feat(web): thread mode from v1-derived boards (1N65-1 Updating + Activity sidebar, 1NEM-1 timeline + composer, |
| fff33f9e85 | 2026-09-03 | CODE | REJECT:release-ci | - | goat_26 | perf(ci): reuse dependency checks in release builds (#9399) |
| fff3980bd3 | 2026-12-02 | CODE | REJECT:no-windows-mechanism | - | goat_26 | goat2(engines): read Codex rate limits on probe & emit Claude mid-turn inline diffs |
| fff56ad166 | 2026-11-30 | CODE | REJECT:ui-only | - | goat_26 | goat2_sidebar_r3: P3-W side chat tab tooltip adds the parent status (v1 sideChatParentStatus over the parent s |

## goat pull requests and issues

Every PR and issue whose title matches the Windows token set or carries a windows label (gh-listing.sh).

| item | state | disposition | case / note | decided-by | title |
|---|---|---|---|---|---|
| pr #4174 | MERGED | COVERED | canonicalize-verbatim-path | gh lane | fix(windows): list_refs passes git a plain --git-dir, not a verbatim path (WA-6) |
| pr #4173 | OPEN | COVERED | kill-hits-one-pid-or-the-whole-tree | gh lane | fix(windows): stopping a provider or package install ends its whole process tree (WA-3) |
| pr #4169 | MERGED | SEE 19ae7be1ba | COVERED basename-split-slash-only | merge commit | fix(web): thread and archive labels take the folder name from Windows paths (WA-5) |
| pr #4167 | MERGED | SEE 15171dec31 | COVERED env-domain-principal, icacls-inheritance-r-empty-dacl | merge commit | fix(windows): staging folders go owner-only by SID in one call, no icacls (WA-4) |
| pr #4165 | MERGED | SEE 90fe4a41e4 | COVERED spawn-npm-enoent-einval; pathext-bare-name-enoent | merge commit | fix(windows): device toolchain finds npm.cmd and never a relative node.exe (WA-2) |
| pr #4163 | MERGED | SEE 6910655fb7 | COVERED fsync-readonly-handle-eperm | merge commit | fix(windows): phone store and UI receipts sync their folder on Unix only (WA-1) |
| pr #4159 | MERGED | SEE 3f3cf2e682 | REJECT:docs-only - | merge commit | docs(windows): landmine audit of all 112 fuck-powershell cases |
| pr #4158 | MERGED | SEE e10fda6b05 | COVERED kill-hits-one-pid-or-the-whole-tree; canonicalize-verbatim-path; versioned-task-action-stand | merge commit | Fix Windows Pen process leaks and first-thread provider checks |
| pr #4155 | MERGED | SEE 1f4947bc3a | REJECT:product-feature - | merge commit | Pen LAN off (slice 2a): Windows relay only, migration advice, host switch behind HOST_DRIVES_SWITCH, |
| pr #4153 | MERGED | SEE 5f162926ca | REJECT:docs-only - | merge commit | docs(devlog): lane P Windows ledger, Devin sweep and post-merge runs |
| pr #4152 | MERGED | SEE 7a7400f1c9 | REJECT:ui-only - | merge commit | fix(web): Windows and Linux say This PC / This computer and Ctrl, not This Mac and ⌘ |
| pr #4150 | MERGED | SEE 3f4a5f0ed4 | COVERED npm-global-install-is-only-shims | merge commit | fix(windows): detect, show ready and update provider CLIs on Windows |
| pr #4143 | MERGED | SEE 64bde42aef | REJECT:release-ci - | merge commit | ci: check Windows targets on sensitive pull requests |
| pr #4136 | MERGED | SEE 972a418983 | COVERED detached-child-console-windows; scheduled-console-host-allocates-console | merge commit | Keep GOAT background processes off the Windows desktop |
| pr #4129 | MERGED | SEE f93e4bf68e | COVERED canonicalize-verbatim-path | merge commit | fix(updater): each automatic-update item stands on its own (Child server, Windows probe and task pat |
| pr #4095 | MERGED | SEE 61fb27d01a | REJECT:already-covered-elsewhere ce151e690a | merge commit | fix(desktop): explain Windows computer use restart failures |
| pr #4091 | MERGED | SEE 61fb27d01a | REJECT:already-covered-elsewhere ce151e690a | merge commit | fix(desktop): explain Windows computer use restart failures |
| pr #3799 | MERGED | SEE 02a0063721 | REJECT:no-windows-mechanism - | merge commit | fix(goat-bot): re-check trigger authority at worker release and keep upgraded windows |
| pr #3771 | MERGED | SEE 6bc69b3e4b | REJECT:docs-only - | merge commit | docs(providers): MiniMax Code setup on Windows and for global accounts |
| pr #3668 | MERGED | SEE 6f872e6b2d | COVERED path-case-sensitive-map | merge commit | fix(desktop): the packaged server self-check accepts a Windows short temp path |
| pr #3662 | MERGED | SEE 9835304ca7 | REJECT:release-ci - | merge commit | fix(desktop): Windows packaging accepts the server's 67 prepared bytecode files |
| pr #3179 | CLOSED | REJECT:product-feature | - | gh lane | feat(pen): a GOAT desktop on Windows shows Pen machines |
| pr #3136 | CLOSED | REJECT:release-ci | - | gh lane | test(pen): Windows probes for share-mode reads and the open-session summary (diagnostic, do not merg |
| pr #3132 | MERGED | SEE baf9e23893 | NEW read-sharing-violation-during-replace #68 | merge commit | fix(pen): state reads retry a moment when a concurrent replace refuses the open on Windows |
| pr #2925 | MERGED | SEE ce5a5b0d95 | REJECT:no-windows-mechanism - | merge commit | fix(desktop): the Windows computer use helper accepts its app across signing certificate renewals |
| pr #2922 | MERGED | SEE de53d4bd85 | NEW node-pty-failed-conpty-double-close #73 | merge commit | fix(server): a Windows PTY that fails to connect releases its pseudoconsole |
| pr #2921 | CLOSED | COVERED | spawn-npm-enoent-einval | gh lane | fix(claude): the Windows folder-trust probe starts the npm claude.cmd shim |
| pr #2917 | MERGED | SEE 2912a963b9 | REJECT:repo-specific - | merge commit | fix(server): goat update -y restarts a Windows server started by hand |
| pr #2891 | MERGED | SEE e660cab81d | REJECT:no-windows-mechanism - | merge commit | fix(desktop): ship the GOAT Computer Use helper in Windows builds |
| pr #2877 | MERGED | SEE de452bfe8a | NEW node-pty-failed-conpty-double-close #73 | merge commit | fix(server): a Windows PTY that never connected no longer corrupts the heap |
| pr #2818 | MERGED | SEE 38cd6a7ce6 | REJECT:no-windows-mechanism - | merge commit | feat(pen): Pen runs on Windows |
| pr #2817 | CLOSED | SEE | #2877 | gh lane | fix(server): a Windows PTY that never connected no longer corrupts the heap |
| pr #2801 | CLOSED | REJECT:repo-specific | - | gh lane | fix(desktop): ship the GOAT Computer Use helper in Windows builds |
| pr #2799 | CLOSED | REJECT:release-ci | - | gh lane | fix(desktop): Windows packages ship the GOAT Computer Use helper |
| pr #2796 | MERGED | SEE f7467a2a9e | REJECT:no-windows-mechanism - | merge commit | perf(ssh): a Windows first probe skips the capability start and the second goat.exe hash |
| pr #2795 | MERGED | SEE 6dda410d77 | REJECT:repo-specific - | merge commit | perf(ssh): a Windows launch's readiness wait records the first pairing's live and compat facts |
| pr #2794 | CLOSED | COVERED | windows-fast-pid-reuse | gh lane | perf(ssh): a Windows launch starts its server and waits for its listener in one PowerShell |
| pr #2793 | MERGED | SEE f28368a5a7 | REJECT:no-windows-mechanism - | merge commit | perf(ssh): a Windows host's first probe asks goat.exe once for its manifest, commit, live and compat |
| pr #2792 | MERGED | SEE 39ad93ee0f | REJECT:no-windows-mechanism - | merge commit | perf(ssh): a Windows launch checks listener ownership with netstat before PowerShell |
| pr #2789 | MERGED | SEE 59b2a345e2 | REJECT:no-windows-mechanism - | merge commit | perf(ssh): a Windows live fact reads the ps -W row without starting awk |
| pr #2782 | MERGED | SEE b14827b24f | REJECT:repo-specific - | merge commit | perf(ssh): the Windows bounded runner waits without starting a process per pass |
| pr #2773 | MERGED | SEE f00c92cce6 | REJECT:no-windows-mechanism - | merge commit | fix(ssh): every Windows command after the launch listener wait runs bounded |
| pr #2772 | MERGED | SEE e6bb44ace8 | REJECT:repo-specific - | merge commit | fix(ssh): the Windows listener wait and a failed launch's checks end within their deadline |
| pr #2766 | MERGED | SEE 8cae7f8a04 | REJECT:repo-specific - | merge commit | fix(ssh): the Windows listener wait never runs past the launch deadline |
| pr #2764 | MERGED | SEE f6916aedc9 | REJECT:repo-specific - | merge commit | perf(ssh): Git Bash SSH scripts start fewer processes and ask goat less often |
| pr #2753 | MERGED | SEE eefc2a1f27 | REJECT:repo-specific - | merge commit | fix(ssh): Windows Git Bash hosts connect without timing out and stop leaving scripts behind |
| pr #2750 | CLOSED | COVERED | atomic-rename-loses-to-scanner | gh lane | fix(ssh): retry the Windows runtime publish while antivirus holds the new goat.exe |
| pr #2728 | MERGED | SEE 79fa2654fb | REF atomic-rename-loses-to-scanner #76 | merge commit | fix(ssh): retry Windows runtime publication while a scanner holds goat.exe |
| pr #2723 | MERGED | SEE 5aab80aa67 | COVERED-NOT-CITED env-path-vs-PATH-casing (REF dropped on verification: SystemRoot casing in Git Bas | merge commit | fix(ssh): detect System32 tar on Git Bash hosts via cygpath -S |
| pr #2697 | MERGED | SEE 12d329ea9b | NEW windows-excluded-tcp-port-ranges #73 | merge commit | fix(desktop): Tailscale HTTPS avoids ports Windows reserves and says why it is unreachable |
| pr #2619 | MERGED | SEE 65862d2d6d | COVERED utf8-bom-still-breaks-grep | merge commit | fix(memory): imports work on Windows and explain what blocked them |
| pr #2568 | MERGED | SEE 56a9832d17 | REJECT:no-windows-mechanism - | merge commit | fix(desktop): Windows nightly fits the speech dictation natives |
| pr #2544 | MERGED | SEE 07263c8de0 | REJECT:release-ci - | merge commit | fix(desktop): macOS x64 and Windows nightly packaging works with prepared server bytecode |
| pr #2493 | MERGED | SEE 9a5576ceec | REJECT:test-only - | merge commit | test(server): the long-path cursor test runs on Windows |
| pr #2455 | MERGED | SEE cf758e9a1b | REF msys-rewrites-slash-args #76 | merge commit | fix(ssh): find existing servers on Git Bash Windows hosts |
| pr #2325 | MERGED | SEE d9c828dfbf | REJECT:ui-only - | merge commit | fix(screen): app inputs that worked are confirmed from the window, and late same-app windows are see |
| pr #2299 | MERGED | SEE 2dc2aca1db | REJECT:product-feature - | merge commit | feat(screen): Windows point clicks are checked against the driver window basis |
| pr #2185 | MERGED | SEE 9eb7f75f66 | REJECT:test-only - | merge commit | test: fix Windows, macOS and SSH test failures and the WindowServer init check |
| pr #2149 | MERGED | SEE dfc7420a3d | REJECT:no-windows-mechanism - | merge commit | fix(screen): app reads name rows, keep window chrome over budget, page, query and read big windows s |
| pr #2124 | MERGED | SEE 7fb38ae60c | REJECT:release-ci - | merge commit | ci: run Windows-sensitive tests on hosted Windows, and the helper installer swaps links there |
| pr #1997 | CLOSED | REJECT:repo-specific | - | gh lane | fix(provider-core): use Schema.is for taskkill error refinement\n |
| pr #1990 | MERGED | SEE 8b5a960855 | REJECT:no-windows-mechanism - | merge commit | fix(ssh): a cold Windows runtime probe starts the GOAT helper once instead of twice\n |
| pr #1899 | MERGED | SEE ac2782e784 | REJECT:no-windows-mechanism - | merge commit | fix(desktop): Windows frames carry their capture time, so desktop cards draw the cursor and spot a s |
| pr #1861 | MERGED | SEE 4a2d344ffb | REJECT:no-windows-mechanism - | merge commit | fix(server): screen-run binds Linux app windows when list_apps exceeds the channel cap |
| pr #1857 | MERGED | SEE 020f96895d | REJECT:repo-specific - | merge commit | fix(ssh): keep Windows host probes within the SSH timeout and clean up timed-out remote scripts |
| pr #1800 | MERGED | SEE 080f579766 | REJECT:product-feature - | merge commit | feat(desktop): menu-bar and tray menu, and close to tray on Windows and Linux |
| pr #1766 | MERGED | SEE 1e5e0144a9 | REJECT:repo-specific - | merge commit | fix(desktop): the app shows the headless server on Windows |
| pr #1748 | MERGED | SEE 6ed20dffd0 | REJECT:no-windows-mechanism - | merge commit | fix(desktop): skip driver-tagged pointer events and refuse protected Windows surfaces |
| pr #1718 | MERGED | SEE 05c0d099fb | REJECT:no-windows-mechanism - | merge commit | fix(computer-use): pin Cua Driver 0.37.0-goat.3 so long windows keep their controls |
| pr #1716 | MERGED | SEE 25d1cf0efe | REJECT:no-windows-mechanism - | merge commit | feat(cua): a launched app with no window yet tells the agent to list its windows |
| pr #1620 | MERGED | SEE 899293f44f | REJECT:no-windows-mechanism - | merge commit | fix(server): Linux readiness does not call app controls ready where the driver will not list windows |
| pr #1612 | MERGED | SEE 6314788600 | REJECT:no-windows-mechanism - | merge commit | fix(desktop): settle works for windows with no focused element |
| pr #1566 | MERGED | SEE 454726b7f5 | COVERED atomic-rename-loses-to-scanner | merge commit | test(desktop,shared): computer use tests run on Windows |
| pr #1549 | MERGED | SEE b2f37ca576 | REJECT:repo-specific - | merge commit | fix(server,desktop): Windows refuses computer use with a typed desktop reason |
| pr #1522 | MERGED | SEE 36b38fef14 | REJECT:no-windows-mechanism - | merge commit | fix(web): turning computer use on proves capture and the tree on a Windows host |
| pr #1466 | MERGED | SEE 211b5262bf | REJECT:no-windows-mechanism - | merge commit | fix(desktop): a password field on Windows pauses the agent controlling the desktop |
| pr #1430 | MERGED | SEE 81207df58b | REJECT:no-windows-mechanism - | merge commit | fix(server): an approved Linux app keeps its desktop id when list_apps nests its windows |
| pr #1418 | MERGED | SEE dbb63106b5 | REJECT:test-only - | merge commit | test(server): Claude replay covers live output from a Windows TEMP or TMP directory |
| pr #1417 | MERGED | SEE 811c8a5b85 | REJECT:no-windows-mechanism - | merge commit | feat(desktop): the Windows helper sends live frames of the controlled window |
| pr #1400 | MERGED | SEE a808fab1c9 | REJECT:no-windows-mechanism - | merge commit | fix(server): Linux window screenshots read only the pixmap the app redrew into, watching windows bef |
| pr #1379 | MERGED | SEE b62b02772f | REJECT:product-feature - | merge commit | fix(desktop): Windows computer use admits approved programs that have no Start menu entry |
| pr #1353 | MERGED | SEE aadef3c51e | REJECT:product-feature - | merge commit | feat(client-runtime): Windows computer use setup explains UAC, administrator apps and a blocked help |
| pr #1341 | MERGED | SEE cd4b977777 | REJECT:product-feature - | merge commit | feat(shared): Windows observations report checked, mixed and expanded from UI Automation |
| pr #1339 | MERGED | SEE e80bd284ec | REJECT:no-windows-mechanism - | merge commit | fix(desktop): no driver-captured pixel reaches a Windows agent |
| pr #1319 | MERGED | SEE 689e60903b | NEW windows-temp-ignores-tmpdir #69 | merge commit | fix(server): thread temp dirs on Windows, and goat app keeps finding the desktop |
| pr #1288 | MERGED | SEE a256e2bfb6 | REJECT:repo-specific - | merge commit | fix(server): Claude command rows stream live output on Windows |
| pr #1281 | MERGED | SEE eb0bfe46a9 | REF atomic-rename-loses-to-scanner #76 | merge commit | fix(server): secret writes survive a Windows rename lock |
| pr #1273 | MERGED | SEE f13d9ec2f3 | REJECT:no-windows-mechanism - | merge commit | feat(desktop): the Windows computer use helper raises private mode and human input signals |
| pr #1267 | MERGED | SEE 1cf4063129 | REJECT:ui-only - | merge commit | feat(desktop): opt-in Windows Mica and desktop glass accessibility fallbacks |
| pr #1257 | MERGED | SEE 634061804d | REJECT:product-feature - | merge commit | feat(shared): Windows computer use observations and readiness in protocol terms |
| pr #1249 | MERGED | SEE b014b5f4e5 | REJECT:repo-specific - | merge commit | fix(desktop): the Windows computer use helper runs every driver process from verified files |
| pr #1248 | MERGED | SEE 55564f045a | COVERED npm-global-install-is-only-shims | merge commit | fix(server): Windows npm-global installs report their ownership |
| pr #1229 | MERGED | SEE 31a37ccccb | REJECT:product-feature - | merge commit | feat(desktop): GOAT Computer Use helper for Windows |
| pr #1193 | MERGED | SEE b177f3799a | REJECT:test-only - | merge commit | test(server): SSH setup and installer fixtures hold on Windows |
| pr #1192 | MERGED | SEE 8acb02ebaa | REJECT:test-only - | merge commit | test(server): replay fixtures hold on Windows |
| pr #1191 | MERGED | SEE 6a4d24db34 | NEW windows-excluded-tcp-port-ranges #73 | merge commit | fix(web): browser tests skip ports Windows reserves |
| pr #1190 | MERGED | SEE eb87b72574 | REJECT:no-windows-mechanism - | merge commit | test(server): path fixtures hold on Windows |
| pr #1189 | MERGED | SEE d189bfef04 | REJECT:test-only - | merge commit | test(ci): rename gate result check runs Git Bash on Windows |
| pr #1188 | MERGED | SEE d26917c34d | REF node-path-host-delimiter #76 | merge commit | fix(scripts): check:changed selects POSIX test paths on Windows |
| pr #1071 | MERGED | SEE 5e16fe96a1 | REJECT:no-windows-mechanism - | merge commit | fix(server): pin node-pty so the CLI archive install applies its patch |
| pr #1070 | MERGED | SEE 33ba8e2ed3 | REJECT:no-windows-mechanism - | merge commit | fix(web): Windows Defender notice starts folded to one line |
| pr #742 | MERGED | SEE 091f5ce84b | REJECT:product-feature - | merge commit | feat(hub): join Windows devices as OpenCodex Hub clients |
| pr #737 | MERGED | SEE d5e9d909f8 | REJECT:release-ci - | merge commit | fix(release): extract Cua Driver with Windows tar on Windows desktop builds |
| pr #694 | MERGED | SEE 22fd201527 | REF kill-hits-one-pid-or-the-whole-tree #76 | merge commit | fix(server): Windows thread worktrees check out in seconds and survive slow hooks |
| pr #682 | MERGED | SEE 45f5ca03f6 | REF unlink-while-open-ebusy #76 | merge commit | fix(server): deleting the pre-0.1.0 database works on Windows |
| pr #674 | MERGED | SEE be67033b9e | REJECT:test-only - | merge commit | test(server): make Windows test fixtures portable |
| pr #644 | MERGED | SEE d82f3a638e | REJECT:product-feature - | merge commit | feat(server): Windows SSH runtimes update themselves when idle |
| pr #571 | MERGED | SEE f4d94ea111 | REF bash-on-path-may-be-wsl #76 | merge commit | test: Windows dev hosts skip POSIX-only fixtures, and the dev guide covers Git Bash and Playwright |
| pr #570 | MERGED | SEE f8951d2d24 | REF path-case-sensitive-map #76 | merge commit | fix: Windows hosts and servers compare and build paths by Windows rules, and a leftover plain runtim |
| pr #471 | MERGED | SEE 520855be01 | NEW msys-path-to-native-process #71 | merge commit | fix(ssh): Windows Git Bash hosts get native paths for projects, worktrees and cwd |
| pr #447 | MERGED | SEE d7d6d4395d | REJECT:repo-specific - | merge commit | fix(ssh): wget-only hosts retry transient download errors, and misconfigured Windows hosts say how t |
| pr #354 | MERGED | SEE cae38193bc | REJECT:no-windows-mechanism - | merge commit | fix(test): honor short TMPDIRs on macOS and enable the Windows temp leak guard |
| pr #251 | MERGED | SEE 95575e178e | REJECT:no-windows-mechanism - | merge commit | fix(desktop): sign-in popups that open blank or chain windows keep working |
| pr #159 | MERGED | SEE b6143561b6 | REJECT:no-windows-mechanism empty diff | merge commit | feat(ssh): run the remote server on Windows Git Bash hosts |
| issue #4131 | OPEN | REJECT:repo-specific | - | gh lane | [Bug]: [Windows] Google OAuth 콜백 완료 후에도 "the sign-in code expired; run goat2-pen login again" 반복 (Pe |
| issue #4130 | OPEN | COVERED | detached-child-console-windows | gh lane | [Bug]: [Windows] GOAT 2 Nightly 실행 시 빈 Windows Terminal 투명 창이 여러 개 계속 뜸 (CREATE_NO_WINDOW 누락 추정) |
| issue #4098 | OPEN | REJECT:repo-specific | - | gh lane | dev merge record: Windows computer-use restart diagnostics (#4095) |
| issue #4090 | OPEN | REJECT:repo-specific | - | gh lane | [Bug]: [Windows] Computer use readiness fails at restart on nightly 0.1.20-nightly.20261203.442 (fai |
| issue #4034 | CLOSED | REJECT:not-reproduced | - | gh lane | [Windows] GOAT 0.1.17 Computer Use readiness fails at restart |
| issue #3806 | CLOSED | REJECT:product-feature | - | gh lane | Windows: Desktop WSL probe pops up the WSL update/install console when WSL is not installed |
| issue #3722 | CLOSED | REJECT:repo-specific | - | gh lane | Live previews for agent browsers, windows, and devices |
| issue #3695 | CLOSED | REJECT:repo-specific | - | gh lane | Flaky on Windows: Pen pipe trace test sees a reused 'dead' port; relay session-cap test hangs 10m |
| issue #3677 | CLOSED | REJECT:release-ci | - | gh lane | ci: scripts/install-windows.test.ts runs nowhere in CI (Windows-only, not in WINDOWS_SUITES) |
| issue #3669 | CLOSED | COVERED | path-case-sensitive-map | gh lane | Windows: realPath is native since Effect 4.1, so comparisons with unresolved paths can disagree (8.3 |
| issue #3661 | CLOSED | REJECT:release-ci | - | gh lane | Windows packaging: the server's prepared bytecode cache grew from 53 to 68 files and broke the night |
| issue #3642 | CLOSED | REJECT:release-ci | - | gh lane | Flaky: ComputerUseHelperWindows signing-certificate test times out on Windows (csc compile inside a  |
| issue #3430 | CLOSED | REJECT:no-windows-mechanism | - | gh lane | OpenCodeServerLedger.test.ts group cleanup fails with kill EPERM under load |
| issue #3403 | CLOSED | REJECT:no-windows-mechanism | - | gh lane | launchListenerScripts deadline test fails under full-run load (stubborn PowerShell clock bound) |
| issue #3345 | CLOSED | REJECT:not-reproduced | - | gh lane | Flaky: TestServiceRegisterRefusesBadInput hangs 10m on Windows (holder.next never returns) |
| issue #3343 | CLOSED | REJECT:repo-specific | - | gh lane | GOAT Bot: an open task crushes the bot chat at 1000-1200px windows |
| issue #3330 | CLOSED | REJECT:repo-specific | - | gh lane | Codex: after a home change, the old home's usage windows stay if the system clock moved backwards be |
| issue #3203 | CLOSED | REJECT:not-reproduced | - | gh lane | Flaky: TestTheControlSocketClosesConnectionsPastItsCapAndServesTheOthers hangs 10m on Windows (read  |
| issue #2959 | CLOSED | COVERED | pathext-bare-name-enoent | gh lane | Windows: an unresolvable Claude Cloud binary reaches ConPTY and fails with a generic PTY error |
| issue #2939 | CLOSED | REJECT:not-reproduced | - | gh lane | Windows: a PTY that fails to connect keeps its node-pty native baton |
| issue #2923 | CLOSED | COVERED | spawn-npm-enoent-einval | gh lane | Windows: the Claude Cloud session start passes the npm claude.cmd shim straight to the PTY |
| issue #2904 | CLOSED | REJECT:repo-specific | - | gh lane | Windows: goat service install is unsupported |
| issue #2889 | CLOSED | REJECT:repo-specific | - | gh lane | Windows computer use helper rejects its app after a signing certificate rotation |
| issue #2879 | CLOSED | SEE | #2922 | gh lane | Windows: an unconnected PTY keeps its pseudoconsole after the #2785 heap fix |
| issue #2878 | CLOSED | COVERED | spawn-npm-enoent-einval | gh lane | Windows: Claude Code folder-trust probe cannot start the npm .CMD shim in a PTY |
| issue #2798 | CLOSED | REJECT:repo-specific | - | gh lane | perf(server): a fresh Windows SSH runtime takes ~5 s from spawn to listening |
| issue #2725 | CLOSED | COVERED | atomic-rename-loses-to-scanner | gh lane | Windows SSH runtime install: staging mv fails with Permission denied (temporary exe lock, no retry) |
| issue #2724 | CLOSED | COVERED | path-case-sensitive-map | gh lane | Windows SSH preflight: false 'missing System32 tar' (Git Bash exposes SYSTEMROOT, probe reads System |
| issue #2665 | CLOSED | COVERED | windows-excluded-tcp-port-ranges (#73) | coordinator | [Bug]: Windows: Tailscale HTTPS port picked inside a Windows-excluded port range; warning blames Tai |
| issue #2567 | CLOSED | REJECT:repo-specific | - | gh lane | Windows: goat update can't restart a hand-started/SSH-launched server and goat service is unsupporte |
| issue #2521 | CLOSED | COVERED | kill-hits-one-pid-or-the-whole-tree | gh lane | Soak driver: a force-killed driver can leave the server running on Windows |
| issue #2326 | CLOSED | REJECT:ui-only | - | gh lane | cua-driver (macOS): windows an input opens are reported only as result text, without window ids |
| issue #2322 | CLOSED | COVERED | windows-filename-forbidden-characters | gh lane | agentWorkspaceTerminal 2059 test fails on Windows: double quote is not a legal file name character |
| issue #2312 | CLOSED | REJECT:ui-only | - | gh lane | screen_run (desktop): successful inputs graded suspected_noop/unverifiable, and new windows from the |
| issue #2191 | CLOSED | REJECT:repo-specific | - | gh lane | Windows CI runs the Linux-only helper bundle tests, which read POSIX permission bits |
| issue #2182 | CLOSED | REJECT:release-ci | - | gh lane | test(desktop): WindowServerInitTests detects a missing connect() only with a Screen Recording grant |
| issue #2123 | CLOSED | COVERED | basename-split-slash-only | gh lane | Windows: Linux helper manifest test finds no notices/ keys when built on Windows |
| issue #2122 | CLOSED | COVERED | basename-split-slash-only | gh lane | Windows: atomicWrite test reads a relative symlink back with backslashes |
| issue #2121 | CLOSED | REJECT:release-ci | - | gh lane | Windows: ComputerUseGuide test expects /dev/null/not-a-directory to be unwritable |
| issue #2120 | CLOSED | COVERED | gnu-tar-windows-drive-colon | gh lane | Windows: CuaDriverInstallation tar.gz tests fail during extract |
| issue #2119 | CLOSED | REJECT:repo-specific | - | gh lane | Windows: Linux-only computer use tests hang because their fake X11 and D-Bus servers listen on Unix  |
| issue #2001 | CLOSED | REJECT:release-ci | - | gh lane | Pin the next OpenCodex release to turn on Windows Remote Link Children |
| issue #1697 | CLOSED | REJECT:ui-only | - | gh lane | WindowServerInitTests passes when the capture callback never arrives (ignored wait timeout) |
| issue #1688 | CLOSED | REJECT:repo-specific | - | gh lane | Computer use: driver file-output arguments (screenshot_out_file, image_path) may bypass GOAT capture |
| issue #1610 | CLOSED | REJECT:ui-only | - | gh lane | Linux native GNOME Wayland: the driver refuses list_windows (no display identity), while readiness s |
| issue #1586 | CLOSED | REJECT:ui-only | - | gh lane | cua(macOS): wait_for_window_settle is always unsupported for windows without a focused element (Calc |
| issue #1547 | CLOSED | REJECT:repo-specific | - | gh lane | Computer use: Stop during a driver call waiting for user override is not applied for 8 s on Windows  |
| issue #1538 | CLOSED | REJECT:repo-specific | - | gh lane | Computer use (Windows): readiness step 4 shows Needs attention right after a successful check, unlik |
| issue #1536 | CLOSED | REJECT:repo-specific | - | gh lane | Computer use (Windows): an approval granted for a window title cannot be used; the agent must ask ag |
| issue #1520 | CLOSED | REJECT:repo-specific | - | gh lane | Computer use (Windows): readiness step 3 never becomes Ready and shows macOS consent copy, so Settin |
| issue #1517 | CLOSED | REJECT:repo-specific | - | gh lane | Computer use (Windows): no human-input detection for agent connections, so unattended turns stay ref |
| issue #1516 | CLOSED | REJECT:repo-specific | - | gh lane | Computer use (Windows): a helper that cannot use the desktop gives agents no typed reason (Windows c |
| issue #1428 | CLOSED | REJECT:repo-specific | - | gh lane | Linux: an approved app is refused because nested list_apps windows overwrite its bundle id |
| issue #1416 | CLOSED | REJECT:repo-specific | - | gh lane | Computer use (Windows): an app started after the helper is outside the manifest even once approved |
| issue #1415 | CLOSED | REJECT:repo-specific | - | gh lane | Computer use (Windows): the desktop never starts the helper private-mode watch, so cuaPrivateMode is |
| issue #1385 | CLOSED | REJECT:release-ci | - | gh lane | CI: no Windows test run, so Windows-only failures in computer use code go unseen |
| issue #1382 | CLOSED | REJECT:repo-specific | - | gh lane | Computer use (Windows): a path-admitted app stays admitted if another executable is placed at the sa |
| issue #1381 | CLOSED | REJECT:ui-only | - | gh lane | Linux window capture: background-None windows can retain other apps' pixels in the Composite pixmap |
| issue #1378 | CLOSED | COVERED | caller-picks-interpreter-not-shebang | gh lane | Tests: two computer use test files fail on Windows (POSIX trap script, rename over a link) |
| issue #1370 | CLOSED | REJECT:ui-only | - | gh lane | Computer use (Windows): the agents-on-screen tile has no live picture because the Windows helper sen |
| issue #1368 | CLOSED | REJECT:repo-specific | - | gh lane | Computer use (Windows): an approved app is still refused as "outside the capability manifest", and t |
| issue #1357 | CLOSED | REJECT:repo-specific | - | gh lane | Windows readiness after a passing check says the helper is unauthenticated and input unavailable whi |
| issue #1355 | CLOSED | REJECT:ui-only | - | gh lane | Computer use: the agents-on-screen stack and its pop-out can't be shown on a Windows dev desktop wit |
| issue #1329 | CLOSED | REJECT:repo-specific | - | gh lane | Computer use (Windows): get_window_state falls back to a screen BitBlt that includes covering window |
| issue #1321 | CLOSED | REJECT:ui-only | - | gh lane | [GCU] Exclude GOAT's own pop-out stack and overlay windows from helper captures (setContentProtectio |
| issue #1316 | CLOSED | REJECT:release-ci | - | gh lane | Claude replay fixtures do not independently exercise the Windows TEMP/TMP task-output root |
| issue #1286 | CLOSED | REJECT:repo-specific | - | gh lane | [GCU] Windows: report checked/expanded from UIA patterns (driver omits unchecked state) |
| issue #1265 | CLOSED | REJECT:ui-only | - | gh lane | Verify opt-in Windows Mica system glass on real Windows 11 devices |
| issue #1247 | CLOSED | REJECT:repo-specific | - | gh lane | [GCU] Windows live smoke may have terminated the shared ApplicationFrameHost.exe on mini (UWP window |
| issue #1242 | CLOSED | REJECT:repo-specific | - | gh lane | [GCU] Windows: driver pipe instances are not authenticated after the first connection (same-user bou |
| issue #1228 | CLOSED | REJECT:release-ci | - | gh lane | [GCU] Proposal: ship and sign GOAT Computer Use.exe in Windows release builds |
| issue #1216 | CLOSED | COVERED | powershell-direct-no-interactive-desktop | gh lane | [GCU] Windows: SSH-launched GOAT runs in Session 0, so computer use cannot reach the user's desktop |
| issue #1177 | CLOSED | COVERED | atomic-rename-loses-to-scanner | gh lane | ServerSecretStore rename fails intermittently with EPERM on Windows |
| issue #1165 | CLOSED | REJECT:repo-specific | - | gh lane | Claude command rows do not stream live output on Windows |
| issue #1164 | CLOSED | COVERED | cwd-locked-cannot-unlink | gh lane | ACP agent still exits after a session release returns (Windows EBUSY on its cwd) |
| issue #1137 | CLOSED | REJECT:product-feature | - | gh lane | [GCU WS9] Windows helper (UI Automation) behind the common interface |
| issue #1125 | CLOSED | REJECT:release-ci | - | gh lane | test(server): npm-global install ownership has no Windows coverage |
| issue #1060 | CLOSED | SEE | #1188 | gh lane | Local tests fail on Windows on plain dev (path separators, WSL bash, reserved port) |
| issue #912 | CLOSED | REJECT:repo-specific | - | gh lane | Server tests: 13 SshHostSetup, Handoffs and ProviderHostSync cases fail locally on Windows |
| issue #677 | CLOSED | SEE | #694 | gh lane | Windows: creating a thread worktree is very slow and times out (Check out files stuck at 100%) |
| issue #623 | CLOSED | REJECT:repo-specific | - | gh lane | Manual checks left for #110/#111: signed macOS upgrade, Linux GNOME Keyring, Windows links |
| issue #612 | CLOSED | REJECT:repo-specific | - | gh lane | Windows SSH runtimes do not update themselves when idle |
| issue #588 | CLOSED | REJECT:release-ci | - | gh lane | test(windows): 10 server failures on mini in #570's live check (worktreesDirectory POSIX cases, GitV |
| issue #557 | CLOSED | SEE | #674 | gh lane | Windows: 44 apps/server tests fail on a Windows dev host (paths, file names, file locks) |
| issue #513 | CLOSED | SEE | #571 | gh lane | Windows dev setup: local browser tests need Playwright Chromium; pnpm cannot link vitest bins |
| issue #512 | CLOSED | COVERED | windows-temp-ignores-tmpdir | gh lane | OpenCode memory generation is unavailable on Windows hosts whose home has .claude or .agents |
| issue #511 | CLOSED | COVERED | windows-case-sensitive-directory-lowercase | gh lane | Windows: DesktopLinuxUrlHandler theme-icon tests collide on case-insensitive filesystems |
| issue #510 | CLOSED | REJECT:repo-specific | - | gh lane | Windows: packages/ssh tunnel.core.test.ts runtime-preparation tests fail (31) on a Windows dev host |
| issue #509 | CLOSED | COVERED | bash-on-path-may-be-wsl | gh lane | Windows dev host: plain `bash` in agent shells is WSL and cannot read GOAT worktrees |
| issue #507 | CLOSED | REJECT:repo-specific | - | gh lane | Windows host retains stale plain runtimes (0.1.0, 0.1.1) that sort above 0.1.0-dev.* and get started |
| issue #505 | CLOSED | SEE | #570 | gh lane | Windows server: worktree paths in shell or C:/ form are not normalized (worktreesDirectory, managed- |
| issue #504 | CLOSED | SEE | #570 | gh lane | SSH: linked-host project matching and workspace sync compare raw paths on Windows hosts |
| issue #157 | CLOSED | SEE | #159 | gh lane | Windows (Git Bash/OpenSSH) as SSH remote host |
