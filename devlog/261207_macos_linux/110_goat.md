# goat-si/goat coverage (261207 macOS/Linux mining)

One row per candidate commit, then one row per macOS/Linux-titled pull request or issue.
Dispositions: NEW <case> #PR (case added this round), REF <case> #PR (commit or PR/issue cited on that case),
COVERED <case> (mechanism owned by that case; this row not cited), COVERED-NOT-CITED <case> (proposed as a citation,
dropped because it does not show the mechanism), REJECT:<reason>, DUP <sha> (same patch-id), SEE <sha> (a PR whose merge
commit carries the decision). decided-by: analyst lane, patch-id, auto, merge commit, or coordinator (every NEW/REF row
was resolved by the coordinator against the final case files).

Commit totals: 4227 rows; REJECT 3865, DUP 149, COVERED 85, NEW 54, REF 45, COVERED-NOT-CITED 29.

| sha | date | class | disposition | case / note | decided-by | subject |
|---|---|---|---|---|---|---|
| 000e5a28e4 | 2026-11-29 | CODE | COVERED-NOT-CITED flock-inherited-description-survives-close | cluster member, not cited | coordinator | host projects: review round 4 fixes (owner lock is a POSIX fcntl record lock plus an in-process registry so a  |
| 000f2bc586 | 2026-10-19 | CODE | REJECT:release-ci |  | goat-si_goat_01 | fix(ssh): a host with nothing installed gets the newest compatible published runtime (#456) |
| 00119f0400 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2: land P3-U computer use Always-allow & revoke hardening + C5-47 host wiring (squash of goat2_computer_us |
| 004bd93048 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_engine_acp-turn-id-nonce: P2-B P1: ACP turn ids are acp-turn-<sessionId>-<launchNonce>-<counter> (8-hex  |
| 005b581150 | 2026-10-25 | CODE | REJECT:repeated prompts observed but changing code identity is unverified | macos-keychain-dev-build-prompts-every-start | coordinator | fix(desktop): an opted-in dev desktop run never opens the keychain, and its launcher is named GOAT (#1414) |
| 006990fbed | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_01 | docs(memory): re-anchor the WP1 contracts plan on current dev |
| 00a7a2bebd | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2: fix live-QA P0s (goat_run auto-allow & identity, FullAccess CUA admission, approval dock buttons, setti |
| 00b1f22aa2 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_fix_mobile_bot_picker_and_faces: Mobile P0 real-device fixes: 1-tap New bot (createGoat2Bot inherits mai |
| 00d8e79078 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(server): Linux servers check the computer use helper bundle before running it (#2188) |
| 00de3b8d87 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(server): take the automatic join sync out; join says when routing is unshown and that repair can cut a tur |
| 00eb8f6183 | 2026-10-03 | CODE | REJECT:inferred without observed platform evidence | atomic-rename-replaces-symlink | coordinator | fix(settings): symlinked settings files stay linked when saved (#15009) |
| 00eeb71ef7 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(server,antigravity,mcp): Antigravity ToS compliance, MCP exclusivity, and connection/response hardening (# |
| 00eef30b1c | 2026-12-01 | CODE | REJECT:Linux-only implementation requires routine platform gating | linux-renameat2-unavailable-macos | coordinator | goat2_lifecycle2: R-L2 fix (urgent, lane E + lane G): goat2-host service is clean on macOS: renameat2 replace/ |
| 00f24bf0cd | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | cxc/grok-dual-auth-r2: Feature: Grok dual auth (API key + xAI OAuth) cleanly rebased onto e21729e70ea preservi |
| 00fe3d2af8 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(desktop,web): address Opus 5.5 R1 SnapShot review findings (P1-1, P2-1/3/4/5, P3s) |
| 00ff069907 | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(web,mobile): one switch sets up computer use; details fold under Advanced (#1427) |
| 0102c72f82 | 2026-11-07 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(providers): add OmO and an Oh My Pi preset (#2566) |
| 012193c1f4 | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(server): steering an Antigravity turn no longer stops its subagents (#39165) |
| 0133d9582c | 2026-02-11 | CODE | REJECT:product-feature |  | goat-si_goat_01 | Improve terminal resizing and perf |
| 013a95cd0f | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_cl_1500_clone_cleanup_scope: clones stage in a private dir and publish atomically (CORE-P5-CLONE-CLEANUP |
| 0150c6a53b | 2026-09-17 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(web): start new threads with multiple models in separate worktrees (#12179) |
| 0157ef881f | 2026-12-01 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(host/worktree): inventory and cleanup preview (read-only) lifted from v1 WorktreeInventoryService; holder |
| 016299e1ac | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(server): release finder admission during native retirement |
| 0173ebee9c | 2026-10-29 | CODE | REJECT:ui-only |  | goat-si_goat_01 | feat(preview): popups belong to the agent that opened them, point drag and wheel, and a one-frame element clic |
| 0175cb1574 | 2026-12-04 | CODE | REJECT:inferred without observed platform evidence | macos-shm-mmap | coordinator | no-pre-exec: off Linux the sandbox policy is a mode-0 unlinked POSIX shm object (review: a mode-0 file can be  |
| 01828a4c9a | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_01 | docs(AGENTS): .dSYM section wording (review LOWs): rustc or kache writes the bundle, opt-in path remap, check  |
| 0194c4a77d | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | chore(opencode): say why the service contender has no GOAT error guard |
| 01b52efb59 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2(host,contracts,pen): rebase sidecar + JWT revocation/owner-lineage onto goat2 with separated X-GOAT-Revo |
| 01db79cd11 | 2026-12-06 | DUP | DUP | a823ab5dc0 | patch-id | goat2_deflake_night_forge: goat2-host-forge: test-only: the four flaky vcs_broadcaster live-edit tests wait fo |
| 01df19e57b | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | perf(mobile,server,client-runtime): bottom-3-turn mobile tail, zero-jump anchoring, and sync catch-up coalesci |
| 020f96895d | 2026-10-28 | CODE | REJECT:repo-specific |  | goat-si_goat_01 | fix(ssh): keep Windows host probes within the SSH timeout and clean up timed-out remote scripts (#1857) |
| 021d4cc526 | 2026-12-05 | CODE | REJECT:inferred namespace and mount translation without OS reproduction | cgroup-mount-membership-resolution | coordinator | goat2_fleet_memory_pressure_os: review: read the cgroup mount root too (containers with their own cgroup names |
| 022aa27d17 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | contracts(P9): provider program, running programs, version/compatibility advisory, update state, update/cancel |
| 02320e93b5 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_rb1_1500_entitlement_room: entitlement-required relays require a room; real Go signer to relay roundtrip |
| 0237ea6fcb | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2(mobile,client-runtime): Wave B-1b 30-host <=2-socket transport, <100ms progressive boot, and dev-design  |
| 023f469cf6 | 2026-10-23 | CODE | REJECT:refactor |  | goat-si_goat_01 | refactor(server): memory store types, codecs and service shape move into store/ (#821) |
| 02443335b1 | 2026-09-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(mobile): configure iOS Keychain access group (#3665) |
| 02511156b0 | 2026-11-16 | CODE | REJECT:repo-specific |  | goat-si_goat_01 | chore(chase): upstream catch-up cycle 261114, combined (T3 Code through 93cbca3fcbd) (#3397) |
| 025348f5a6 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_pen2: R-A: Pen protocol specs rewritten clean-room from our code, tests and vectors (Jun 2026-12-01, git |
| 026f8a2d53 | 2026-12-07 | CODE | REF tcc-grant-follows-binary-path #79 |  | coordinator | fix(terminal): keep herdr-core's macOS privacy grant across updates (#4135) |
| 02837b61e1 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | M-A S1: goat-pen native module: Go WebSocket-over-Pen and pairing HTTP bridge on pen/mobile, Expo module (Swif |
| 0287bf6f1c | 2026-11-13 | CODE | REJECT:test-only |  | goat-si_goat_01 | test(pen): copy a running node's identity and mesh under its state lock (#3129) |
| 028f0c0a56 | 2026-11-15 | CODE | REJECT:test-only |  | goat-si_goat_01 | test(server): move the Codex installation test harness into a testkit |
| 02a7db89b2 | 2026-10-29 | CODE | REJECT:product-feature |  | goat-si_goat_01 | fix(screen): screen.app launches a closed or windowless app and binds its first window (#2153) |
| 02a843e1c3 | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(desktop): retry interrupted update downloads and show them in the sidebar (#3828) |
| 02a8fce573 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | S3+S4-CUA R2 polish: self.control fix (P0-1), shifted screenshot symbols (P1-2), camelCase bundleId + bind() c |
| 02a969137a | 2026-11-03 | CODE | REJECT:release-ci |  | goat-si_goat_01 | Deploy apps/marketing from 2e1b3963ed49225d27d1b27646351526f23724cd |
| 02aa563ce9 | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_01 | feat(web): thread composer from v1 (gap G5) — v1 ChatComposer frame and footer (ComposerSurface, ComposerAttac |
| 02dfe9566d | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(devin-cloud): a repository rejected before the first prompt fails with its reason (#1431) |
| 02e830e211 | 2026-12-03 | CODE | REJECT:product-feature |  | goat-si_goat_01 | Claude: add independent skill discovery |
| 02f7078624 | 2026-12-04 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | no-pre-exec: off Linux the sandbox policy is a mode-0 unlinked O_CLOEXEC file, not a pipe (macOS CLOEXEC gap) |
| 030974b89f | 2026-12-06 | CODE | REJECT:ui-only |  | goat-si_goat_01 | feat(web): M5 Remote MCP Connect Band 3 + M6 Hosted Browser Workspace UI, SRI & deploy workflow |
| 0310394e58 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_p7_bot_screens: TS-only: Settings > Bots > Tools (lifted v1 GoatBotToolsField: Allow all switch per kind |
| 0310cbf9f4 | 2026-09-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix: keep worktree setup visible after leaving and reopening the thread (#11836) |
| 031ac630fc | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_mobile_multi_hub_ha_failover: mobile multi-hub HA failover: 10s-grace standby hub promotion (one at a ti |
| 031f92753b | 2026-11-17 | CODE | REJECT:docs-only |  | goat-si_goat_01 | ci: test-changed's split and loopback-netns's pre-check fail closed on every bad input (#3646) |
| 03713a7453 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | Document portable migration and package-manager recovery |
| 038ada9cdf | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix: dev typecheck passes again across the repository (#1994) |
| 03910fc1d9 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(server): encode POSIX setup scripts (row #154, 83a276dfdd6) |
| 03a2b1acc6 | 2026-10-19 | CODE | REJECT:inferred mechanism without observed OS evidence | linux-headless-chrome-missing-fonts | coordinator | fix(cli): browser setup installs missing fonts (#17570) |
| 03ac1f0cd9 | 2026-07-07 | CODE | REJECT:release-ci |  | goat-si_goat_01 | fix(release): stage pnpm 11 allowBuilds for desktop installs (#3781) |
| 03ad00b694 | 2026-12-03 | DOCS | REJECT:docs-only |  | goat-si_goat_01 | goat2_backlog_docs: docs: backlog P0-P5 (open bugs, fix-forward items, proposals) by category (squash of goat2 |
| 03b140c40a | 2026-10-15 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(providers): cloud providers link to the local sign-in automatically (#246) |
| 03bd839554 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | perf(desktop): reuse the prepared shell environment in the local backend (#17384) |
| 03c6685097 | 2026-03-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | kewl |
| 03ea133461 | 2026-11-03 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(server): Codex app-server can run outside the GOAT server process (#2430) |
| 03ecb78fef | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | perf(ssh): a deferred refresh or a contended lock no longer costs a reconnect an extra remote command (#454) |
| 03f2d06073 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(server): refuse Antigravity runtimes below 1.5 (#38970) |
| 0418301de7 | 2026-07-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | Fix macOS fullscreen titlebar spacing (#4019) |
| 04298962be | 2026-03-29 | CODE | REJECT:inferred without observed platform evidence | proc-dup | coordinator | Fix server fallback to direct fd read on /proc/self/fd failure (#1488) |
| 043b2fd352 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | Publish pressure on meaningful changes |
| 046ad58ac7 | 2026-12-05 | CODE | NEW glibc-symbol-version-runtime-floor #94 |  | coordinator | goat2_release_linux_cua_fallback: Linux release legs ship no cua-driver until a glibc 2.28 build exists |
| 04779098ea | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_01 | docs(parity): side chat, inbox, thread-actions and terminal status after the goat2 runs |
| 04d048cd73 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_fleet_health_routes_desk2: provider route health: ProviderRouteHealth contract + optional host_status.pr |
| 04d196b8bd | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(live-view): S2 host browser live frames, CUA no-wildcard tightening, and GOAT2_MOBILE_LIVE_VIEW switch |
| 04db33ddfc | 2026-10-28 | CODE | REJECT:release-ci |  | goat-si_goat_01 | Deploy apps/marketing from ef769893c609b1ec4ffebf3cf26b25ea324bd2e1 |
| 04edaf5ee3 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | provider.diagnose/addable_list: wait for the first provider list on a headless host (providers_ready) |
| 04efa7907e | 2026-09-01 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(cli): open projects in the running desktop app (#8824) |
| 04f23098e1 | 2026-08-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(marketing): detect Mac chip on homepage download button (#4197) |
| 050c003a3d | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | Cfg-gate LinuxDirEvent and Linux dir-watch channel in vcs_broadcaster for macOS warnings-denied builds |
| 053f9f4e49 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(pen): bound invite follow-ups from the #3120, #3121 and #3122 reviews (#3125) |
| 0544455e35 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(provider-core): Vite+ system_first shims update the install they run |
| 054e9fb72b | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_mobile_data: M-B S1+S2a+S2b: phone speaks GOAT 2 frames on Pen routes (phone_hello first + env-id check, |
| 055897f0ea | 2026-04-21 | CODE | REJECT:inferred mechanism without observed OS evidence | wayland-hidden-window-ready-to-show-deadlock | coordinator | fix: enforce opencode >= 1.14.19 and reveal window on Wayland (#2262) |
| 0568e899f2 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_files: P3-F S14 fix (Dev 956edd6: an append to an open file went unseen): a file written in an open fold |
| 05696c636e | 2026-10-20 | CODE | REJECT:test-only |  | goat-si_goat_01 | test: delete 11k low-signal tests so CI runs faster and flakes less (#22557) |
| 0572cf3456 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_neon_w4_skills_mcp_core: Wave 4-3 Slice 1: GlobalSkills inventory/frontmatter/symlink-safe remove, exter |
| 0594d1e99e | 2026-12-04 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_p1_spawn_cua_desk: macOS CUA helpers start via direct posix_spawn (CLOEXEC_DEFAULT, child-only adddup2 o |
| 05ad901e49 | 2026-10-19 | CODE | REJECT:refactor |  | goat-si_goat_01 | refactor(provider): trace adapter operations without per-chunk spans (#21992) |
| 05cb9db23c | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_fleet_health_childsync: P1-03.1 host slice: opencodex_sync asks each OpenCodex Child over Pen for a fenc |
| 05db886c8b | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_relay: R-B slice 1+2: relay metering per account (terminal/file/tcp metered, control free within a 32 Mi |
| 05eb051184 | 2026-08-08 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(web): keep unsent drafts one click away in the sidebar (#5777) |
| 05f2845e5d | 2026-10-24 | CODE | REJECT:docs-only |  | goat-si_goat_01 | docs(computer-use): ADR-0023 and design for the signed GOAT Computer Use helper (#1184) |
| 06094dbd0b | 2026-12-03 | CODE | REF systemctl-user-needs-runtime-dir #97 |  | coordinator | goat2_fleet_headless_dispatch: install-goat2-server: keepalive (host only, never Pen) where no systemd user ma |
| 0619e68c2e | 2026-11-30 | CODE | REJECT:product-feature |  | goat-si_goat_01 | goat2_neon_generate_text: feat(engines): implement generate_text for remaining 9 local providers (Claude, Curs |
| 061f268fe2 | 2026-12-05 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(ssh): prepare native Windows OpenSSH hosts through PowerShell |
| 062b64b377 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(server): serialize owned snapshot mutations and classify ancestor drift |
| 06336460c9 | 2026-09-03 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(providers): add Google Antigravity via the official ACP agent (#9348) |
| 0643634a19 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_fleet_ui: R-E slice A: goat2-fleet crate takes this machine's platform reads (load, CPU, memory, disk) m |
| 0647c48101 | 2026-10-08 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(web): compact-before-send is a chip that shows the token count (#17127) |
| 0647d10824 | 2026-10-24 | CODE | REJECT:inferred without observed platform evidence | macos-helper-signature-tcc-grant | coordinator | fix(desktop): sign the computer use helper with Developer ID by default (#1337) |
| 0647fc9100 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_01 | goat2_spawn_cloexec_docs1: docs-only: lane doc after spawn_cloexec slices 1-11 landed (landed shas, 86 sites i |
| 06642c31fd | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | chore(chase): squash U26 Pi extensions, sessions and generation (1/2) |
| 066945c09f | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(desktop): Linux desktop builds run the packaged-server self-check |
| 066f3f3063 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(pen-relay): bind account-room NodeID, rate-limit push notify, harden push I/O & bound revocations |
| 066f84e4bc | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_pen_connection_path_join slice 3: Part 10 #2b join with a six-digit code on both screens, no account and |
| 0678e4e23d | 2026-10-07 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(desktop): install the t3 command from Settings (#16683) |
| 06bb8fd375 | 2026-10-19 | CODE | REJECT:test-only |  | goat-si_goat_01 | test(ssh): prove a stalled git fetch over SSH fails on keepalive, not the transfer cap (#408) |
| 06c210c919 | 2026-12-01 | CODE | REJECT:product-feature |  | goat-si_goat_01 | goat2_lifecycle2: R-L2 S8: Windows Task Scheduler backend for goat2-host service install/status/restart/uninst |
| 06c8fef302 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | Handle registry post-settle wakes |
| 06d1ecbdf3 | 2026-11-29 | CODE | NEW ps-lstart-locale-timezone-mismatch #93 |  | coordinator | fix(lifecycle): compare process identity in one locale and time zone |
| 06d372df30 | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_01 | docs(user): list Windows among SSH host requirements |
| 06d5c224b5 | 2026-11-29 | MERGE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | merge goat2_host_linux_clippy: server.rs: the private staging folder step is a named function (make_staging_pr |
| 06fa188c69 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | chore(chase): port 42 upstream web shell fixes through 93cbca3fcbd (#3306) |
| 0701f7b0f3 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_worktree: P5-W gate slice: host worktree module (git worktree add/list/remove under a creation lock, man |
| 070c984970 | 2026-12-01 | CODE | REJECT:ui-only |  | goat-si_goat_01 | goat2(web): compact RailAccountMenu popover and Cmd+, settings shortcut |
| 0715fa9727 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_perf_mcp_hygiene: PERF-P0-09 slice 1: read-only per-server MCP telemetry in host diagnostics (mcpServers |
| 071a5691e4 | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_01 | feat(web): thread timeline from v1 (owner 2026-11-29) — v1 MessagesTimeline mounted with ChatMarkdown (tables, |
| 07233ef678 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(cua): address Opus 5.5 review P1/P2 findings (private mode opt-in, hover target/scope, post_action_wait, f |
| 07263c8de0 | 2026-11-04 | CODE | REJECT:release-ci |  | goat-si_goat_01 | fix(desktop): macOS x64 and Windows nightly packaging works with prepared server bytecode (#2544) |
| 072e59c3d2 | 2026-10-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(channels): settle tasks from reported outcomes, grant requester memory, gate bot notes (#319) |
| 073654cb38 | 2026-10-25 | CODE | REJECT:docs-only |  | goat-si_goat_01 | docs(chase): track the Cua Driver fork as a second upstream axis (#1609) |
| 0736598981 | 2026-11-04 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(browser): GOAT fills one-time sign-in codes from a saved authenticator key (#2537) |
| 0739a3b7b1 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | Screen cell: own intrinsics, conservative outcomes, ready handshake |
| 074d3e0ebb | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | cua(helper-swift,privacy,manifest): fix fd-3 confirmHidden, unify PRIVATE_MODE default, sync 43 excluded apps  |
| 07549200dc | 2026-09-13 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(desktop): run the WSL backend from the Linux CLI archive (#11511) |
| 07560e3f16 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_mobile_status_row: mobile: one status capsule above the composer (GOAT 1), add-project waits on the host |
| 075a86e3b0 | 2026-09-06 | CODE | REJECT:ui-only |  | goat-si_goat_01 | feat(marketing): add a nightly channel to the download page (#10408) |
| 075aceccc0 | 2026-11-20 | CODE | REJECT:repo-specific |  | goat-si_goat_01 | fix(wsl): distinguish default environment labels |
| 0763a35fbc | 2026-03-07 | CODE | REJECT:inferred without observed platform evidence | detached-child-misses-terminal-signals | coordinator | Fix `bun run dev:desktop` from not terminating properly on SIGINT/SIGTERM/SIGHUP (#305) |
| 076a6c5c49 | 2026-10-25 | CODE | REJECT:inferred capture privacy risk without native reproduction | wayland-window-capture-output-crop-exposes-occluders | coordinator | fix(server): Linux window screenshots hold only that window, or are refused (#1335) |
| 077afe78a0 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(cua): dev checkouts expect the one dev Computer Use helper id (#1815) |
| 0793dd3a0c | 2026-11-16 | CODE | REJECT:release-ci |  | goat-si_goat_01 | chore(deps): upgrade Effect to 4.1.2 and alchemy to beta.85 (port of upstream 57cd05904d) |
| 07a8b9ece4 | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(web): centered scrollers no longer shift when the scrollbar appears (#17077) |
| 07a95e8379 | 2026-10-29 | CODE | REJECT:release-ci |  | goat-si_goat_01 | Deploy apps/marketing from a4a06af2acebaa7bf4f109ee013619997911ec7f |
| 07e142f6ea | 2026-11-04 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(server): Codex threads can each run in their own app-server (#2513) |
| 07e8c0e03a | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | cxc/w9-remote-mcp-tunnel-and-ws-sec: Security Wave 9 P1-2/P1-3/P2-1b/c: lock gatewayUrl trust boundary across  |
| 07eb54c5af | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(connection): reconnect promptly after the laptop wakes |
| 07f547d5c8 | 2026-10-26 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(desktop): a Mac can hide the headless server SSH work started on it |
| 07f89a8663 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | perf(host,client-runtime,mobile): compact 3-turn mobile tail, batched single-pass replay, and zero-jump anchor |
| 080f579766 | 2026-10-27 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(desktop): menu-bar and tray menu, and close to tray on Windows and Linux (#1800) |
| 08185494b6 | 2026-11-30 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | goat2_engine_acp-install-etxtbsy: P2-B registry installs: files written in-process (raw download, zip) are clo |
| 082358f9ef | 2026-09-01 | CODE | REJECT:release-ci |  | goat-si_goat_01 | fix(desktop): check artifact build prerequisites (#8975) |
| 082e6ea521 | 2026-08-25 | CODE | REJECT:ui-only |  | goat-si_goat_01 | feat(web): reveal chat file chips in the system file manager (#7140) |
| 084b6f219b | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_deskA_cua_mut: desk: Linux clippy fix: drop the unneeded mut in the busctl a11y probe (host-cua permissi |
| 0869869696 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(desktop): preview tabs can be read again and agent cursor tools answer (#1807) |
| 08731d2186 | 2026-11-11 | CODE | REJECT:release-ci |  | goat-si_goat_01 | Deploy apps/marketing from 28e5f7243d5c6c74c4e4748a9ae4cdc235c72de3 |
| 0876880a97 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(cua): clone launch before Linux-only preflight test borrow in engine.rs:19523 |
| 087cfb8ae2 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(cursor): discover symlinked skills as package boundaries (#9420) |
| 0882619ba0 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(server): a model the account cannot use is a permission error fallback chains move past (#1300) |
| 0891a77c1d | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2(web,thread-store,memory,host): fix V8 snapshot leak, zstd recovery scan, SQLite WAL hygiene, and Wave B- |
| 08aad594f0 | 2026-09-01 | CODE | REJECT:refactor |  | goat-si_goat_01 | chore: delete dead code, unused deps, and duplicate helpers (#9129) |
| 08b43f01af | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_p10_owner_host_deskA: goat2_p10_owner_host: Part 10 owner name + machine name: Pen status carries owner  |
| 08c08dddea | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_01 | t31 goat2_win_service_tests@d96acc4079d |
| 08d6d68b3d | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(server): deleting a thread never removes a worktree GOAT did not make |
| 08d7337b76 | 2026-11-27 | CODE | REJECT:ui-only |  | goat-si_goat_01 | fix(web): localize settings and Fleet controls (#3966) |
| 08e38750d2 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_web_ui_w1: web: portaled Details resize, PR mentions context/errors/multi-tab merge, focused browser Esc |
| 08fb33f2a8 | 2026-11-14 | CODE | REJECT:inferred without observed platform evidence | posix-backslash-valid-filename | coordinator | chore(chase): port 43 upstream VCS and workspace fixes through 93cbca3fcbd (#3218) |
| 0912b24577 | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | perf(web): stop re-rendering the conversation on streamed tokens, typing and server pushes (#20380) |
| 091f5ce84b | 2026-10-22 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(hub): join Windows devices as OpenCodex Hub clients (#742) |
| 0929907ff9 | 2026-08-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | fix(server): reconcile orphaned provider sessions (#7719) |
| 092d31afe5 | 2026-11-18 | CODE | REJECT:refactor |  | goat-si_goat_01 | refactor(server): move the boot service errors to bootServiceErrors.ts |
| 0939f7c627 | 2026-10-23 | DOCS | REJECT:docs-only |  | goat-si_goat_01 | docs(chase): record the contracts RPC leaves and memory application layers (#909) |
| 0951153761 | 2026-10-11 | CODE | REJECT:test-only |  | goat-si_goat_01 | test(ssh): split tunnel tests into parallel files |
| 095d57552c | 2026-09-11 | CODE | REJECT:inferred UI behavior without OS reproduction | macos-missed-keyup-quit-shortcut | coordinator | fix(desktop): hold-to-quit no longer strands the quit (#11016) |
| 096c5f6af6 | 2026-11-15 | CODE | REJECT:product-feature |  | goat-si_goat_01 | feat(antigravity): managed installs update to Google's verified native CLI |
| 096d380b68 | 2026-12-05 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | goat2-engine-claude test: canonicalize the workspace-probe scratch root (getcwd resolves a symlinked ~/.cache/ |
| 0978ac63c7 | 2026-10-29 | CODE | REJECT:ui-only |  | goat-si_goat_01 | fix(server): agent cursor moves to the element a screen_run desktop action targets (#2112) |
| 097aa46bff | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2_w6_watchdog_default_on: bot work ledger admits remote task.create; GOAT2_BOT_WATCHDOG default on |
| 097cdeb7aa | 2026-11-15 | CODE | REJECT:test-only |  | goat-si_goat_01 | test(server): move Codex session initialize and runtime policy tests out of CodexAdapterV2.test.ts |
| 0988d3ee41 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_01 | goat2(host,desktop): Wave C-1 Team-ID U9ATA49N28 pin, auto-updater core wiring, and remote update-storm guards |
| 098dd18df9 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_server_release_key: the server archive ships the release public key beside goat2-host |
| 09a4ee81e2 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_computer_use: P3-U slice 5b: computer use engine adds launch_app with bind (only the approved bundle_id  |
| 09aac71563 | 2026-09-05 | CODE | REJECT:ui-only |  | goat-si_goat_02 | feat(web): first-run welcome wizard with agent setup and project import (#5362) |
| 09d595aa99 | 2026-11-29 | CODE | REJECT:windows-only |  | goat-si_goat_02 | host projects: review round 2 fixes (a change applied without a durable folder sync returns NotDurable while m |
| 09d6a64627 | 2026-10-27 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | docs(cua): describe computer use approval as a 5 to 120 minute lease (#1814) |
| 0a090fb1a3 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_search: search tests: the four Blocking-store tests release by dropping the sender (one send freed one r |
| 0a205c0ba0 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | Test opt-in hard pressure admission |
| 0a3d509511 | 2026-12-01 | CODE | REF tcc-orphan-becomes-responsible-process #97 |  | coordinator | goat2_computer_use: P3-U G36 slices H2 + H3 part 1: the host runs computer use through the GOAT 2 Computer Use |
| 0a3dc30103 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_ci_linux_host_tests: fix the four Linux CI host test failures (CI green) |
| 0a590fa01a | 2026-09-04 | CODE | REJECT:test-only |  | goat-si_goat_02 | test(scripts): keep Windows packaging checks host-portable (#9589) |
| 0a5a20914d | 2026-11-02 | CODE | NEW spawn-inaccessible-cwd #92 |  | coordinator | fix(ssh): remote runtimes start from an accessible directory and report spawn cwd failures (#2408) |
| 0a65ccb9ad | 2026-11-30 | CODE | COVERED-NOT-CITED umask-private-file-group-writable | cluster member, not cited | coordinator | goat2_host_fixes: the data dir is made private at start, so host.json is written under umask 0002 (P5-N on lid |
| 0a712f0cdc | 2026-10-18 | CODE | REJECT:windows-only |  | goat-si_goat_02 | fix(shared): match Windows home paths case-insensitively in file links (#19627) |
| 0a88719a3a | 2026-03-31 | CODE | REJECT:inferred desktop association without observed OS evidence | linux-desktop-startup-wm-class-mismatch | coordinator | Improve Linux desktop identity packaged builds (#1201) |
| 0a9b8b66b0 | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat2/goat2_forge-f3f2625a16d35457 (branch  |
| 0aa378e8aa | 2026-11-20 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | docs(chase): record U55 implementation progress |
| 0ac59d569d | 2026-04-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | Feat: Added Trae IDE support for opening current working directory (#1656) |
| 0ad48890d2 | 2026-10-12 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | docs(devlog): plan the SSH worktree picker unit |
| 0ae0b6f77a | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | records(N15b): lane record at 661675656f (A1 fixed, Android and iOS captures, checks) |
| 0af27218fd | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | cxc/viz-ui-p1: TS-only: fix 7 P1 UI/perf/non-EN bugs (fullscreen runtimeJs, locale-independent Shift+Esc, Live |
| 0b21c0252b | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(cua): reject unsupported JSON-RPC ingress before dispatch (#1810) |
| 0b3b2c9914 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(server): Linux helper names the safety signals it does not raise yet (#1294) |
| 0b584a83e7 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | Normalize scanner metadata identity conversions |
| 0b6e7b4577 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s5_secrets: macOS CLOEXEC spawn leak slice 5: goat2-host-secrets 1Password CLI spawns unde |
| 0b7c902df7 | 2026-10-21 | CODE | REJECT:refactor |  | goat-si_goat_02 | refactor(web): the command palette's project items and pure helpers live in their own files (#22699) |
| 0b7dabe1a7 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(memory): align revert presentation with hub decisions |
| 0b80b0bc2f | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | perf(mobile): request provider catalogs on demand |
| 0b865d645c | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(memory): probe held pulls and bootstrap the hub replica |
| 0ba9fd44d6 | 2026-10-28 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(server): agents change every server setting through one settings path (#2081) |
| 0bb47c3737 | 2026-12-07 | DUP | DUP | 07e8c0e03a | patch-id | cxc/w9-remote-mcp-tunnel-and-ws-sec: harden Remote MCP gateway URL boundary, config serialization, WS liveness |
| 0bb5aa9e64 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(pen): explain missing host keys and unmanaged starts, and put pen on PATH (#2980) |
| 0bbde5e2c4 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | perf(ssh): an unchanged reconnect runs one remote command instead of probe plus launch (#428) |
| 0bc94bc24e | 2026-04-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fixing the input ui at certain endpoints causing the button to overflow. (#1574) |
| 0bcc5bdc38 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | forge: read the user's gh / GH_TOKEN login when no forge credential is stored (#4148) |
| 0bcef46510 | 2026-12-02 | CODE | REJECT:inferred mechanism without observed OS evidence | macos-retina-window-capture-scale | coordinator | cua(w2-d): fix fd-3 ack/humanInput, session lock guard, Esc fallback, guide polling, and Retina drag |
| 0bd18be8d7 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | agent-cursor: cursor spec json (goat.default) + goat-cu motion TS port passing golden.json; v1 cursor ordering |
| 0bde3615eb | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | Localize persistent desktop update guidance |
| 0bf23d9675 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(server): GOAT Bot reads personal data only when asked, and dev docs say what isolation covers (#2635) |
| 0bfa916619 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_bot_runtime_inbox_errors: P2-E inbox and decision readers report read failures instead of wrong items (l |
| 0bfb6df34b | 2026-09-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | perf(server): cut idle CPU use and stop provider event leaks (#8187) |
| 0c0da5235a | 2026-11-20 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(contracts): define speech stream RPC messages |
| 0c2e2907d0 | 2026-11-18 | CODE | REJECT:refactor |  | goat-si_goat_02 | refactor(scripts): move the Mac passkey signing errors to scripts/lib/mac-passkey-signing-errors.ts |
| 0c444cdc44 | 2026-12-02 | CODE | REJECT:product-feature |  | goat-si_goat_02 | goat2: add native-app-icon resolver, desktop_apps iconUrl, and @ mention/timeline app logos (Lane CM-5) |
| 0c59f649e7 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | S4-Browser R2 fixes: prevent Electron remote-echo self-revocation (R2-P1-1) and never drop Release on full con |
| 0c5b55ce08 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(server): a failed SQLite worker restarts instead of moving reads onto the main thread (#1930) |
| 0c650cb43a | 2026-11-27 | CODE | REJECT:ui-only |  | goat-si_goat_02 | fix(web): translate settings and composer labels (#3967) |
| 0c66e384fa | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_pen2: R-A slice 3b: path race: direct candidates race ahead of the relays (300 ms head start, relays at  |
| 0c6900b6c5 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_neon_cua_selfheal_windowid: fix(cua,desktop): DF-704 session_ended self-heal + generation labels, DF-201 |
| 0c7b3cda43 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | next3 K5: code log M1, 86e2cb21c9, fdd54b942d; R2 mirror quoted; IV widenings |
| 0c81b25f32 | 2026-10-23 | CODE | REJECT:refactor |  | goat-si_goat_02 | refactor(ssh): move GOAT remote shell fragments out of tunnel.ts (#817) |
| 0c954ba896 | 2026-10-28 | CODE | NEW mutter-headless-no-output-gtk-frame-clock #91 |  | coordinator | fix(server): Linux window screenshots and live previews work on GNOME X11 (#1913) |
| 0ca32e4e72 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_w2_android_host_r2: W2-L1 cross-platform Android device host (macOS/Linux/Windows SDK/JBR/GPU/ADB, Andro |
| 0ca6878e0c | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | checkpoints_e2e: wait for the first host to let go of store.lock before the restart (pen-linux load flake: Alr |
| 0caa95d6eb | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(storage): make worktree cleanup work and show why it skipped (#17563) |
| 0cab0432a8 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(claude): reject uncertified managed hooks before memory runs |
| 0cb02abf5b | 2026-09-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix: better shell syntax handling for labels (#9371) |
| 0cbbe1f273 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | records(T1): #3678 review report and the reviewer probe files (copied from /tmp/lease-review-545a8864/.review- |
| 0cc614550e | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | chore(chase): port 19 upstream web settings fixes through 93cbca3fcbd (#3193) |
| 0cef32a144 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(host/worktree): review round 2 - creation lock releasable until create returns, workspace lease across reu |
| 0d00aa1a33 | 2026-11-18 | CODE | REJECT:refactor |  | goat-si_goat_02 | refactor(server): move the launcher's database backup and restore to serviceLauncherDatabase.ts |
| 0d12dc1a93 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_acp_registry_wake_desk: acp: post-settle wake continuations for the Antigravity CLI and Hermes registry  |
| 0d19c19ea9 | 2026-10-15 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(memory): share client memory presentation and eligibility |
| 0d19c8f100 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_lifecycle2: R-L2 S9c: goat2-host update on Windows re-enabled with uncertain-stop recovery; all three ba |
| 0d5f0ef143 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(ssh,server): an approved forced update replaces a runtime GOAT cannot verify or drain (#2992) |
| 0d623589fd | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_hot_w2_ports: PART_HOT Wave 2 W2-ports part 2, WsHost/McpHost and the WsHost-naming helpers into goat2-h |
| 0d6bddf90f | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(shared): approved Linux apps without a desktop entry are granted by executable (#1523) |
| 0d8350811c | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2(worktree,host): extract pure worktree modules into crates/goat2-worktree |
| 0d89d9554e | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | chore(chase): record lane N13b review follow-up ready at 5fac7e3776 |
| 0dc8f325af | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | runtime updates: the probe searches only the app folders it is given (fixtures never see the machine /Applicat |
| 0dd7416a38 | 2026-12-02 | CODE | REJECT:product-feature |  | goat-si_goat_02 | goat2(mcp,screen,contracts,web): implement Universal Code Mode (goat_run) |
| 0de11d69ca | 2026-12-06 | CODE | REJECT:ui-only |  | goat-si_goat_02 | goat2_fix_bot_self_approvals: fix(mobile): show the bot own-thread approvals in Bot Chat (IMG_3251; Terra xhig |
| 0de9540739 | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | feat: sidebar v2 is now the default sidebar (#5672) |
| 0dfcd7fbcc | 2026-11-29 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(host/worktree): parallel worktrees part 1 - free-space floor for new worktrees (v1 15 GiB/5%, warn 50 GiB |
| 0e0040832c | 2026-07-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | Expose Clerk Google sign-in env vars to Expo (#3772) |
| 0e02579782 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_thread_store_handoff: G16 provider handoff, contract + store fold: provider.switched (v 2 line; checkpoi |
| 0e097a3037 | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | perf(desktop): package the macOS Cua Driver for the target architecture (#3844) |
| 0e1431f61c | 2026-10-15 | CODE | REJECT:ui-only |  | goat-si_goat_02 | fix(web): the chat view and composer no longer keep old renders alive (#19869) |
| 0e1c243b74 | 2026-11-14 | CODE | REJECT:inferred primary selection behavior without observed OS evidence | linux-middle-click-primary-selection | coordinator | fix(desktop): respect Linux primary paste settings |
| 0e2b13f2ca | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(goal): add 1-click non-chat goal control across host, codex, web, and mobile |
| 0e35aff0b8 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_contracts_c536: C5-36 attachment upload (P5-U2, lane E host): create_attachment_upload_url (threadId opt |
| 0e4c517655 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | records(10.028): reviews of K5 and K10; plans of K7b, N10, SF3 D5 |
| 0e5bd3e2de | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(desktop): leftover trim files of this writer are swept, and no new one is made while one cannot be removed |
| 0e65a7d98c | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(memory): admit canonical self-history during conflict resolution |
| 0e6acba7e0 | 2026-12-04 | CODE | COVERED glibc-symbol-version-runtime-floor | cluster member, not cited | coordinator | goat2_linux_glibc_floor_v2: release: Linux glibc <= 2.28 floor (zigbuild + dynamic NuGet ORT + clone.rs dlsym/ |
| 0e77fbd3d0 | 2026-09-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(server): prevent accidental service downgrades (#5302) |
| 0e9e682426 | 2026-12-04 | CODE | REJECT:reuse is a theoretical risk; observed test covers missed cleanup, not identifier reuse | process-group-id-reuse | coordinator | goat2_lidge_setup_drain: a Stop during the setup output drain kills the script's process group |
| 0ea639196a | 2026-03-30 | CODE | REJECT:refactor |  | goat-si_goat_02 | Refactor web orchestration sync to incremental events and isolated recovery (#1560) |
| 0ea8c40403 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_engine_acp: search test no longer reads the host's package managers |
| 0ec71851b7 | 2026-12-05 | CODE | NEW macos-fsevents-startup-race #88 |  | coordinator | goat2_deflake_vcs_live_tests: test-only deflake of two live-VCS tests (macOS FSEvents start gap) |
| 0ee1f2b66c | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | records(M3): next3 lane M3 plan (mobile follow-up, N15a, K11 device rows) |
| 0ef9f69303 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | chore(computer-use): pin Cua Driver 0.62.0-goat.2 (#4012) |
| 0f0aa81284 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_relay: R-B slice 5: meter state fixes (lowered burst caps the restored allowance, counts roll only forwa |
| 0f184c28b0 | 2026-04-17 | CODE | REJECT:windows-only |  | goat-si_goat_02 | fix(web): use capture-phase keydown listener so CTRL+J toggles terminal from terminal focus on Windows (#2113) |
| 0f408e7db1 | 2026-12-02 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(browser,host): add multi-profile/incognito sessions, downloads, passkeys, local cert override, and SQLite |
| 0f500f5762 | 2026-11-29 | MERGE | REJECT:release-ci |  | goat-si_goat_02 | merge goat2_desktop: lane machines need kache 2.4.0+ with its daemon and cache settings (scripts/dev-machine-c |
| 0f5a1513e0 | 2026-09-15 | CODE | REJECT:ui-only |  | goat-si_goat_02 | fix(web): stop the worktree setup card from flashing and shifting (#12015) |
| 0f5b888bc8 | 2026-12-05 | CODE | REJECT:product-feature |  | goat-si_goat_02 | Wire authenticated storage cleanup transport |
| 0f5ba5e561 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | cxc/w9-desktop-egress-guard-and-cua-timeout: Security Wave 9 P0-1/P2-4 (Desktop Fast-Lane): per-Session agent- |
| 0f74259c97 | 2026-12-07 | CODE | REJECT:ui-only |  | goat-si_goat_02 | fix(web): this Mac / this PC / this computer follows the host's platform in every language (#4162) |
| 0f8cd14448 | 2026-11-14 | DUP | DUP | 0e1c243b74 | patch-id | fix(desktop): respect Linux primary paste settings |
| 0fbb942485 | 2026-09-02 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(environments): draw each environment as the machine it runs on (#9299) |
| 0fcf93d99f | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(server): the first file search after a big folder lands no longer freezes the server |
| 0fe4c99ee6 | 2026-09-08 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | fix(desktop): neutral artwork for stable macOS installer (#10820) |
| 0ff9fb132a | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_ts_overlay_scrollbars_scope: TS-only (owner scope 2026-12-05): only the visibility of the scrollbars the |
| 10319f4887 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | chore(chase): port 7 upstream cloud launcher and relay fixes through 93cbca3fcbd (#3212) |
| 10365f8379 | 2026-12-05 | CODE | COVERED macos-fsevents-startup-race | cluster member, not cited | coordinator | goat2_deflake_vcs_live_status@63542058d96 onto train-31 stack (desk conflict resolution: none; applied cleanly |
| 1047dac0c5 | 2026-07-17 | CODE | REJECT:inferred mechanism without observed OS evidence | appimage-runtime-env-contaminates-child-shell | coordinator | fix(terminal): strip AppImage runtime env from spawned terminals (#3108) |
| 10568466a0 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(thread-store): compaction review 24 - read_page finds the hot start from a cached offset; delete polls ins |
| 105ee2e2b1 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(resource-monitor): avoid retaining unrelated macOS process details (#19745) |
| 108e01746c | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | Upgrade Effect and Alchemy betas (#4643) |
| 1099672c9d | 2026-12-02 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(p10): add identity multi-provider login, account room, relay metering entitlements, push & goat2 connect  |
| 10b47ab8c8 | 2026-10-13 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(devin): add Devin Cloud provider (#177) |
| 10d2eeeee0 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2(fleet,host): fleet cordon/drain admission, peer_may roles, relay telemetry, and worktree safety |
| 10f035d20b | 2026-11-10 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | perf(ssh): a launch drops the two protocol checks that repeat one with nothing between (#2783) |
| 1108be0fc8 | 2026-09-04 | CODE | REJECT:test-only |  | goat-si_goat_02 | test: skip POSIX mode-bit assertions on a Windows host (#9571) |
| 110cd39632 | 2026-10-22 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(server): SSH runtimes launched by a client update themselves when idle (#626) |
| 112a7088da | 2026-09-14 | CODE | REJECT:ui-only |  | goat-si_goat_02 | fix(web): use project monograms for automatic icon fallbacks (#11572) |
| 1143808b08 | 2026-11-20 | CODE | REJECT:ui-only |  | goat-si_goat_02 | fix(web): render Apple font samples with correct stacks |
| 114ec68190 | 2026-12-02 | CODE | REJECT:product-feature |  | goat-si_goat_02 | goat2(sandbox,host): add 3OS goat2-sandbox, McpCircuitBreaker, /auth/ws-ticket, and verified binary updater |
| 1150908038 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_mesh: R-D goat2-mesh review follow-ups for slices 2 and 3: snapshot cap counts the LF, UTF-16 lengths an |
| 115ade9825 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | Reserve installer stdin for package bytes and close Linux packaging entry |
| 115e405453 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(desktop): avoid temporary icon copies on Linux launches (#19589) |
| 116465030d | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2(web): fix double-Enter required to send after Korean IME composition in composer |
| 1174980f52 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | perf(server): Linux live previews check password focus in milliseconds, over one AT-SPI connection (#1919) |
| 11841d8dba | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_hot_w2_design: docs-only: PART_HOT Wave 2 design (core/ws/mcp split, ports) + 41_host_crates status (Fab |
| 11890cd14c | 2026-10-28 | CODE | REJECT:inferred without observed platform evidence | linux-arm64-elf-alignment | coordinator | fix(build): support Linux ARM64 kernels with larger pages (#1918) |
| 1192f129bc | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_desktop_updater: G6 S4a updater core (module only, not wired): v1 updates/{updateChannels,updateFailures |
| 11963acb10 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | R-L2 S9b: goat2-host update re-registers the service with the new version (asks before restarting) |
| 11a178f236 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(server): cursor overlays no longer hide a person's pointer input (#1498) |
| 11a41c0dd7 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(ssh): a failed remote GOAT download says what failed and how to install it (upstream 7aaf5ce21d) |
| 11e79dd508 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(find): match authored indentation in thread searches |
| 11e91f1264 | 2026-09-23 | CODE | REJECT:ui-only |  | goat-si_goat_02 | feat(mobile): capture Live Activities and agent notifications in showcase screenshots (#13316) |
| 11e9eb508f | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | P0-01.5 review R1 fixes: join code redacted before any cut, result fields bounded |
| 121b60e231 | 2026-10-15 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(memory): select and revalidate bounded execution snapshots |
| 122020b0b7 | 2026-11-16 | CODE | REJECT:ui-only |  | goat-si_goat_02 | feat(web): GOAT Bot routines show their recent runs as dots (#3457) |
| 12221e9a9f | 2026-11-15 | CODE | REJECT:ui-only |  | goat-si_goat_02 | fix(web): the GOAT Bot chat keeps 400px beside a task and a docked Home (#3349) |
| 12347082ef | 2026-04-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | [codex] Fix marketing download fallback links (#1747) |
| 123c8f3816 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | cxc/codex-claude-parity: Codex/Claude engine parity hardening (launch symlink/budget, secret redaction, HTTP 4 |
| 1257e52565 | 2026-12-02 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(w2-h2): browser element picker/annotation (S2-15) and mobile ScreenCell cards (S2-24) |
| 125b5a494c | 2026-10-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(ci): unblock goat-nightly checkout and replace count-based test waits (#316) |
| 1277ca8d49 | 2026-10-15 | CODE | REJECT:test-only |  | goat-si_goat_02 | test(memory): isolate physical growth measurement in CI |
| 12a2a657f7 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | Bound storage measurement replies and session visibility |
| 12ab77ebb4 | 2026-11-01 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(cua): press Esc to stop computer use, and a locked screen pauses it (#2374) |
| 12b6d026bd | 2026-09-04 | CODE | REJECT:test-only |  | goat-si_goat_02 | test(server): pin git config for fixtures and compare native realpaths (#9570) |
| 12b982e1a7 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_neon_w7_2_electron_fuses: lock 6 @electron/fuses security fuses, ASAR integrity, 4-plist minimal macOS e |
| 12c5ae1df3 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | Deploy apps/marketing from c7dfe2438d8df41c9e373d10e223fee7fc967a4b |
| 12d329ea9b | 2026-11-08 | CODE | REJECT:windows-only |  | goat-si_goat_02 | fix(desktop): Tailscale HTTPS avoids ports Windows reserves and says why it is unreachable (#2697) |
| 12edc3455c | 2026-03-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | Add plan interaction mode and user-input request handling |
| 12eddd5051 | 2026-11-07 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | docs(chase): record W1 bundle results |
| 1310045629 | 2026-03-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | Give Agents access to Terminal output (#1032) |
| 13309271ae | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(server): GitHub media sends the token only for the pull request's repository |
| 13329da685 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_p0_store_archive: verdicts for P0-02.4, P0-02.5, P1-03.2, P1-03.3 (all N/A on GOAT 2) with guard tests:  |
| 133fa64bd9 | 2026-12-06 | CODE | REJECT:windows-only |  | goat-si_goat_02 | cxc/d-br-desk-prompt-popups-helper: Wave D Desktop/Browser-Helper Wiring (B-P0-2/B-P1-2/B-P1-3/B-P1-4/B-P1-8/C |
| 1348af006e | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2: land MCP outbound result caps, ACP bridge timeouts & bounded list paging (squash of goat2_neon_mcp_caps |
| 135b16f46f | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(opencode): read usage from each instance data directory (#17759) |
| 137bcc8746 | 2026-12-06 | CODE | REJECT:ui-only |  | goat-si_goat_02 | fix(web): close M6-B Round 1 security, workflow, and visual/a11y findings |
| 1389cb8134 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(ssh): verify the launched server owns its ready port (#448) |
| 13baeb9cc6 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_02 | goat2_win_forge_acp_tests: Windows-correct forge and acp tests (test-only) |
| 13c091f48a | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_rp_pr_i18n: goat2_rp_pr_i18n: PR panel texts moved to t() keys with real translations in all 9 locales ( |
| 13c134c10b | 2026-09-13 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(ssh): run preview builds on remotes from the release archive (#11319) |
| 13c4951317 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(server): normalize string app query, serialize point batches, and harden desktop screenshot/settle/bounds  |
| 13c5328dd0 | 2026-10-08 | CODE | REJECT:ui-only |  | goat-si_goat_02 | feat(web): filter the Usage page to just the providers you want (#16970) |
| 13ced0c6b3 | 2026-12-04 | CODE | COVERED-NOT-CITED kill-hits-one-pid-or-the-whole-tree | cluster member, not cited | coordinator | goat2_lidge_submodule_stop: Stop during worktree preparation kills a running submodule update |
| 13d98bcb1f | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | runtime updates: install-kind module and fixture tests; red-first backend/coordinator tests (8 fail on the cur |
| 1406f2f492 | 2026-10-15 | DOCS | REJECT:docs-only |  | goat-si_goat_02 | docs(memory): re-anchor WP6 clients and reports on final WP3 |
| 141376263c | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | goat2_screen_thumbnails: P3-S screen-cell thumbnails: a completed cell row keeps up to 4 returned, engine-reda |
| 1419bf3989 | 2026-03-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix? |
| 1422fc2ba5 | 2026-10-29 | CODE | REJECT:product-feature |  | goat-si_goat_02 | feat(server): desktop observations keep focus and selection, selectText and menuBarExtras reach the driver, se |
| 142feeb968 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(desktop): the macOS helper lists apps for the manifest after verifying its driver (#1253) |
| 143ab1606d | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_02 | fix(acp): settle native foreground work independently (#21616) |
| 143ec79510 | 2026-12-02 | CODE | REJECT:product-feature |  | goat-si_goat_02 | goat2_p0_1752: wire Pen 2 mDNS & PenSupervisor + RFC 6762 security fixes |
| 14410e7dc7 | 2026-12-02 | CODE | REJECT:product-feature |  | goat-si_goat_02 | goat2(web): add Settings > Memory editor, search, forget, storage meter & Pen 2 sync panel |
| 1444a0daa1 | 2026-12-02 | CODE | REJECT:ui-only |  | goat-si_goat_03 | fix(phone,mobile): unblock phone router routes/commands, fix client adapters, and polish mobile memo/UX |
| 1444b3f994 | 2026-10-21 | CODE | REJECT:refactor |  | goat-si_goat_03 | refactor(web): the composer's footer controls render in ComposerControlsBar (#23058) |
| 14548bf74a | 2026-12-04 | CODE | REJECT:inferred without observed platform evidence | fsevents-watcher-teardown-deadlock | coordinator | goat2_git_live_refresh: Slice 4 live VCS status/branch broadcaster, OS watchers, auto-fetch scheduler, and web |
| 145a6548fe | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | chore(chase): record lane N13a (Office previews) ready at 6216af3736 |
| 145d3e43d9 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(server): worktrees of a submodule checkout land in their own directory (#1101) |
| 145dab9c05 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | records(next2-pr-plan): coordinator answers 11:34:08, 12:13:04, 12:33:55, 12:41:08 verbatim |
| 145ddfc408 | 2026-03-29 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | Document T3 Code install methods (#1564) |
| 146de729e7 | 2026-11-27 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(memory): pause conversation memory per environment (#3965) |
| 14770bf053 | 2026-11-30 | DUP | DUP | 0a65ccb9ad | patch-id | goat2-host: the data dir is made private at start, so host.json is written under umask 0002 |
| 14929e6ca3 | 2026-11-30 | CODE | NEW linux-fork-inherited-executable-writer-etxtbsy #92 |  | coordinator | goat2_engine_acp-flake-skills: P2-B tests: fake grok and agy scripts are written via a shared cp-based write_s |
| 1492a0feb7 | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_03 | fix(windows): one PATH splitter that an unmatched quote cannot break (WA-7) (#4181) |
| 14a64ae3db | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | records(N14, next2-pr-plan): review part B of 2a94ed4deb for N14; next3 notes (xi)-(xxi) |
| 14ab1107f1 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_pen2: R-A slice 6: addrs compared by record counter: the view carries each member addrs record counter ( |
| 14b47ee1b8 | 2026-10-20 | CODE | REJECT:windows-only |  | goat-si_goat_03 | ci(release): Make Windows arm64 CI job 50% faster (#22428) |
| 14b6bfdf15 | 2026-07-23 | CODE | REJECT:ui-only |  | goat-si_goat_03 | fix(web): unify and tune glass surfaces |
| 14c43eb24f | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(desktop): recover Linux microphone capture (#665) |
| 14da634577 | 2026-09-05 | CODE | REJECT:refactor |  | goat-si_goat_03 | refactor(desktop): remove unused keyring remediation text (#9981) |
| 14f498d51c | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | no-pre-exec R1-c: review P2/P3 fixes (clone PATH, test deadlines, browser precheck, ratchet cfg(all(test,..))) |
| 1503f7670c | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_03 | fix(windows): goat2-parity process tests are Unix-only (they run /bin/sh runners) |
| 151324b2c0 | 2026-09-22 | CODE | REJECT:ui-only |  | goat-si_goat_03 | perf(mobile): recycle the default v2 home list and scope the snooze minute tick (#13149) |
| 15523029d1 | 2026-11-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | chore(chase): follow t3code main through 83a3674ffd (#2634) |
| 155a80f86e | 2026-12-04 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | no-pre-exec 2/6: pass the sandbox policy fd and the Computer Use overlay socket by number (no pre_exec dup2 on |
| 155b03d55e | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_03 | goat2_deskA_t31a_p0_remote_dispatch_visible: goat2_p0_remote_dispatch_visible + _2 + goat2_fleet_scale_100_lin |
| 1562d4ab84 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | Ship speech helper in release artifacts |
| 157201115a | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_perf_workers: PERF-P1-04: measured main-thread long tasks while streaming (136/20 s, ~70% LegendList for |
| 1572836199 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2(host,contracts): add ssh.host_prepare auto-bootstrap and fleet auto-updater backend (Lane UPD-1) |
| 1587f248dd | 2026-09-04 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(server): measure provider turn token usage (#9132) |
| 15d6d23640 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | no-pre-exec R3-b: the sandbox policy reaches only its launcher; a launcher that stops before exec fails the st |
| 15f02f31d2 | 2026-11-18 | CODE | REJECT:release-ci |  | goat-si_goat_03 | fix(release): keep AppImage names versioned for the bridge release |
| 15f6871075 | 2026-12-04 | DOCS | NEW macos-local-network-privacy-udp-denied #95 |  | coordinator | backlog P2: a Mac host's Pen mDNS is blocked by macOS Local Network privacy |
| 1628347120 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_files: P3-F git colours, contract and host: workspace_git_status {cwd} answers the changed paths under t |
| 163d86a784 | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | perf(server): skip unused Linux process detail reads (#9768) |
| 166b83b24d | 2026-10-24 | CODE | REJECT:ui-only |  | goat-si_goat_03 | feat(web): @computer and @browser entries in the composer's @ list (#1272) |
| 166bce0389 | 2026-05-06 | CODE | REJECT:product-feature |  | goat-si_goat_03 | Feature/intellij editors (#2475) |
| 166d6070aa | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(server): separate descriptor instrumentation from broker globals |
| 16814feb7e | 2026-10-27 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | pr-assets: #1838 before-collapsed-rail.png, macos-glass-dark-40.png |
| 16879c1200 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix: dev is green and nightly passes release verification again |
| 1697b2e499 | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(desktop,web): live picture of the agent window in a desktop computer use tile (#1404) |
| 16a783e2f9 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(server): other GOAT homes, local server bindings and Messages are read off the main thread  (#1977) |
| 16c6eae0cf | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_worktree_projects_h1: goat2_worktree_projects H1: every card carries its folder main checkout (served-on |
| 16d20791e1 | 2026-10-24 | CODE | REJECT:ui-only |  | goat-si_goat_03 | fix(web): readiness steps say a shared cause once and line up with the card; Linux parity marks watch unsuppor |
| 16e59640fa | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_thread_actions_pin_dnd: P5-T web: pinned threads reorder by drag (owner audit at 7c22c93): v1 SidebarPoi |
| 16e660d7ce | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(server): a permanently failed database writer stops the server cleanly, and cleanup and terminal metadata  |
| 170dbb65c6 | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(server): Linux computer use helper behind the helper protocol (#1220) |
| 171edb509e | 2026-11-03 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(desktop): the server learns why the desktop is stopping it (#2432) |
| 1737f2b5ea | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | Wire host push relay and phone target |
| 1750098381 | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(memory): recover retained spaces with existing memories |
| 1787c86058 | 2026-12-06 | CODE | REJECT:windows-only |  | goat-si_goat_03 | goat2_deskB_cua_wiring_fmt: goat2_cua_wiring_engine_recovery@f97d1d742ff + desk cargo fmt of engine.rs: comput |
| 179937c3e1 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | P3-B slice 1: built-in browser tabs in the right panel (v1 Manager.ts split, <webview> tab body, address row,  |
| 179df8adf5 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_mcp_reply_delivery_s2: goat2_mcp_reply_delivery S2a: thread replies are an MCP resource on /mcp (goat:// |
| 17a5ca3b45 | 2026-11-14 | CODE | REJECT:release-ci |  | goat-si_goat_03 | Deploy apps/marketing from 987b7ab6d37db65860b8a29aea7669f6f5dce8bd |
| 17c0878941 | 2026-10-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix: restore service references breaking ci (#16495) |
| 17cf96fa8d | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_updater_parity@b1fb22059476 onto train-31 stack (desk conflict resolution: crates/goat2-host-service/src |
| 17d01fc01b | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(server): host sleep no longer times out an Antigravity turn (#39395) |
| 17d798fc44 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | Add bounded worktree candidate metadata measurement |
| 17e62e7419 | 2026-10-21 | CODE | REJECT:refactor |  | goat-si_goat_03 | refactor(web): typing no longer re-renders the composer model picker (#22721) |
| 17e7928994 | 2026-12-02 | CODE | REJECT:ui-only |  | goat-si_goat_03 | goat2(web): unified $/@ composer, multi-root skill badges & superior fuzzy/choseong ranking |
| 17fcd22a23 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | records(N4): N4b follow-ups at c3fd17ba86 (P2-A, P3-A, P3-C) |
| 18198f229b | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | records(next2-X1): fix round, lane=all run, READY f8c3a1897b |
| 18245df680 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | t31 goat2_cua_helper_parity@451656cadc4 (desk resolved: docs/backlog/P2.md ) |
| 183c36ff6d | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_03 | design: Part 9 mobile boards export (29 boards; new C0 Inbox, P1 pairing, O1 offline, S1 settings, N1 push) |
| 1840ea89c9 | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(provider-core): computer use guidance teaches diff reads, outcome waits and GOAT refusals (#1445) |
| 184d8ef33b | 2026-08-14 | CODE | REJECT:ui-only |  | goat-si_goat_03 | fix(mobile): steer active turns by default (#6543) |
| 185b003165 | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(contracts): computer use helpers raise private-mode and human-input signals (#1245) |
| 18610bc2ab | 2026-10-23 | CODE | REJECT:refactor |  | goat-si_goat_03 | refactor(server): memory claims, sync holds and resolution tickets move into store/ (#841) |
| 1874a78025 | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(desktop): GOAT Computer Use helper gets its own app icon (#1295) |
| 18798284c1 | 2026-12-01 | CODE | REJECT:test-only |  | goat-si_goat_03 | goat2_p5k_cleanupflake: P5-K test-only: fork-cleanup shutdown tests (stalled_orphan_cleanup_does_not_block_sen |
| 18813a144c | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(provider): readiness probe timeouts can be extended per provider |
| 189cdea989 | 2026-10-16 | CODE | REJECT:ui-only |  | goat-si_goat_03 | feat(mobile): add memory import and Settings administration |
| 18a41388eb | 2026-07-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | Fix desktop native optional dependency packaging (#3816) |
| 18b09e0f1c | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(cua): refuse unattended computer use while private mode is off (#1817) |
| 18b41f4037 | 2026-10-27 | CODE | REJECT:ui-only |  | goat-si_goat_03 | fix(composer): long app ids no longer collide in @app chips (#1845) |
| 18d34949fc | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_files: P3-F: Files tests hermetic against the machine's global git excludes (every fixture repo gets an  |
| 18dddc2cdc | 2026-10-19 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | docs(internals): decide how app and server updates relate across machines (#385) |
| 18f0460187 | 2026-12-04 | CODE | NEW rust-debug-async-future-stack-overflow #93 |  | coordinator | goat2_nightly2_ci_green: P0 Nightly .2 Rust CI: (1) goat2-host-cua live_cursor_hub fd3 overlay test gated to m |
| 18f26cf179 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(shared): T3 Connect devices connect to hosts with a Latvian, Lithuanian, Basque or Azerbaijani locale (#19 |
| 18ffc16abf | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(lifecycle): a host.json read error never authorizes a signal; engine starts are fenced at admission and in |
| 191da6e341 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(memory): keep batch move state body-free and recheck candidates |
| 191ed888dd | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_03 | goat2-fleet: this_machine_reads covers Windows (red: sampler stubs disk/memory/cpu) |
| 194c73f3f9 | 2026-10-05 | CODE | REJECT:release-ci |  | goat-si_goat_03 | chore(deps): upgrade Effect to stable 4.0.1 (#16138) |
| 195128a155 | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(server): a Linux server shows a live picture of its computer use window (#1444) |
| 1953fc2e32 | 2026-12-07 | CODE | REJECT:ui-only |  | goat-si_goat_03 | fix(web): bot inspector opens as a modal sheet when docking would squeeze the chat |
| 1963ca0abe | 2026-09-05 | CODE | REJECT:ui-only |  | goat-si_goat_03 | fix(web): keep the sidebar project filter across navigation (#9416) |
| 19654deb5e | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(memory): preserve stale submissions until keyed reconciliation |
| 19778bd195 | 2026-10-15 | CODE | REJECT:test-only |  | goat-si_goat_03 | test(server): canonicalize synthetic home for no-follow reader |
| 197d348711 | 2026-07-30 | CODE | REJECT:ui-only |  | goat-si_goat_03 | fix(web): show server update progress through reconnect (#4903) |
| 197e155cfe | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | P5-N: e2e for S19's web half, settings page path, demo host stamps latestRunCompletedAt, provenance; skip the  |
| 198a739f70 | 2026-10-15 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | docs(internals): agent surface design spec |
| 19907eb173 | 2026-11-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | chore(computer-use): pin Cua Driver 0.62.0-goat.1 (#3934) |
| 199ee70579 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_secrets_reader3: P3-V reader review 4: non-blocking waitid(WNOHANG/WNOWAIT) poll in place of a blocking  |
| 19ae7be1ba | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_03 | fix(web): thread and archive labels take the folder name from Windows paths (WA-5) (#4169) |
| 19ee1ae7f6 | 2026-12-06 | CODE | REJECT:ui-only |  | goat-si_goat_03 | i18n(mobile): complete 9-locale catalogs and wrap high-visibility mobile screens |
| 1a455ed6f5 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | pr-assets: #1574 linux-before-light.png, linux-after-light.png, linux-before-dark.png, linux-after-dark.png |
| 1a52a0202a | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s28_assets: macOS CLOEXEC spawn leak slice 28: goat2-host-assets browser_capture CDP/stder |
| 1a58d3c3b2 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(launch): validate the exact macOS app bundle before opening it |
| 1a7361ac68 | 2026-11-18 | CODE | REJECT:release-ci |  | goat-si_goat_03 | ci: goat-ci gate jobs run on GitHub-hosted runners again (#3707) |
| 1aa7179670 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(server): agent-browser and Chrome no longer outlive the agent that started them (#21299) |
| 1ab3256204 | 2026-02-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | light mode round 2 |
| 1abe208300 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_mcp_reply_delivery S3: per-caller reply inbox for outside MCP clients (thread.replies_inbox) |
| 1ac6ea93fb | 2026-11-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(goat-bot): personal data only through a connected connector, and no tool updates or sign-ins (#2677) |
| 1acd881063 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(cua): agents get typed macOS Automation refusals naming the app (#1820) |
| 1ad180e66c | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | Slice 1: remote settings and providers wire contracts, peer RPC, and WS routing |
| 1ad7202d6b | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2(web,desktop): fix multi-target CUA cursor/tray feed and updater policy/idle-install P0s |
| 1af163d97f | 2026-10-15 | CODE | REJECT:test-only |  | goat-si_goat_03 | test(server): verify descriptor writes and snapshot budget boundaries |
| 1af209bb74 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | chore(computer-use): pin Cua Driver 0.38.0-goat.8 (#2108) |
| 1b0bdb626f | 2026-11-30 | CODE | REJECT:test-only |  | goat-si_goat_03 | goat2_host_fixes: settings_writer stale-probe test holds the refresh's probe across the parked write (gate fla |
| 1b14223a76 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_worktree_removal: P5-W A2a: worktree removal core (not yet called): v1 removal gate (linked-worktree top |
| 1b19b5160e | 2026-12-07 | CODE | REJECT:ui-only |  | goat-si_goat_03 | fix(web): readable, translated Working and tool activity lines in the thread timeline (#4132) |
| 1b272fd709 | 2026-04-03 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat: support IntelliJ IDEA open-in launch (#1673) |
| 1b696ea2df | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_lidge_prep_stack_desk3: worktree preparation: Stop/task.cancel cancels it (checkout unlocked, setup proc |
| 1b77d99ff4 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | docs(chase): close card 10.026 (#3519 merged as 3ecea04f19); coordinator's merge note in next2 plan |
| 1b83cc8382 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | records(next2-N12): web Stop pass with captures, P1 rows for C23, C25 and desktop Stop |
| 1baf99195a | 2026-08-25 | CODE | REF service-manager-shell-environment #96 |  | coordinator | fix(server): keep provider CLIs available in the macOS service (#8173) |
| 1bd0691830 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2(host): provider.list and provider control answer on a headless host (start the initial probes, wait for  |
| 1bd2fa25e2 | 2026-07-18 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat: draft hero landing on the index route (#4055) |
| 1c06da9783 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(pen): serialize service start and stop |
| 1c166029ba | 2026-10-15 | CODE | REJECT:test-only |  | goat-si_goat_03 | test(memory): assert redacted pages through catalog recovery |
| 1c19814ac2 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(acp): port U46 #721 5e0127ca834 model discovery |
| 1c2231239a | 2026-10-20 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat: phones reach, steer and approve work on hub nodes through the hub (WP4) (#655) |
| 1c38c429f7 | 2026-11-18 | CODE | REF systemd-user-unit-directory-manager-environment #96 |  | coordinator | fix(server): the launcher repoints the unit the systemd manager loads |
| 1c47adaf1e | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_pr_checkout_symlink_path: goat2_pr_checkout_symlink_path: PR checkout behind a symlinked data dir: every |
| 1c773d822a | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | t31 goat2_mcp_tier1_safe@293de77d564 |
| 1c7f826afb | 2026-10-14 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(server): add memory migration and atomic store ports |
| 1c8f140364 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_pk3_1050_passkey_ceremony_wire: real passkey helper probe, gated executor/bridge, vendored public suffix |
| 1cb164a63b | 2026-11-15 | CODE | REJECT:test-only |  | goat-si_goat_03 | test(scripts): keep the macOS packaged payload describe name |
| 1cc858ad35 | 2026-10-19 | CODE | REJECT:release-ci |  | goat-si_goat_03 | ci(nightly): optionally release runtime archives on goat-si/goat so moving the runtime supply there is one lin |
| 1cccd56f11 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_hot_w2_boot: W2-boot: BuildInfo and bind_exclusive into kit, PeerAccess/DrainSource, hello helpers and P |
| 1ceb85d88d | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(desktop): agents can wait for a macOS window to settle (#1535) |
| 1ceff031ce | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(server): bring over upstream T3 server and shared fixes through 58e309e75b8 (#3899) |
| 1cf4063129 | 2026-10-24 | CODE | REJECT:windows-only |  | goat-si_goat_03 | feat(desktop): opt-in Windows Mica and desktop glass accessibility fallbacks (#1267) |
| 1cfa9019e9 | 2026-11-29 | CODE | REJECT:inferred without observed platform evidence | macos-acl-permissions-bypass-mode-check | coordinator | fix(lifecycle): final review 317a85e9ec findings (no signal on a stale snapshot: stdin EOF lets the host decid |
| 1cfad2c346 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(screen): a Linux script's window binds by window_id or the name discover lists (#2254) |
| 1cfc19032f | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_hot_w0a: PART_HOT Wave 0a: workspace table, layers, goat2-host-kit/testkit, check-layers (terra APPROVE) |
| 1d1d13cd51 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(host): wake a launched thread's origin once, not every turn or after its own report (#4182) |
| 1d2e72ff28 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_opus_builtin_skills_10_fixes: Fix bundled browser and CUA skill guidance (terra round 2 APPROVE) (squash |
| 1d35d6aff5 | 2026-12-01 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | goat2_engine_claude_probe_exec_wait: test-only (light check PASS on 6e47efd192, pool cc-02): Claude probe test |
| 1d410a8792 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | Verify Debian release artifacts before signing Linux feeds |
| 1d481739dc | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(auth): avoid replay writes during token exchange |
| 1d5b0c696f | 2026-11-29 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(host/secrets): stage 1 secure-input store and one-use refs, lifted from v1 SecretRequests |
| 1d6d66e707 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | devlog(chase): N8 lane record and card row |
| 1d8a0fbcac | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_p10_owner_host: Part 10 owner and machine name on the host: Pen op "owner" + status.owner, identity_read |
| 1dadaf6819 | 2026-11-14 | CODE | REJECT:test-only |  | goat-si_goat_03 | test(pen): three more flaky Pen tests wait on what they depend on (#3202) |
| 1dbdd044c3 | 2026-11-16 | CODE | REJECT:refactor |  | goat-si_goat_03 | refactor(server): move two test helpers out of files the next merge leaves at budget |
| 1dbf88cd70 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | docs(chase): N9b part 1 review items, merge line and part 2 coordinator texts |
| 1dc5ac2ea0 | 2026-11-20 | CODE | REJECT:inferred without observed platform evidence | posix-path-literal-quotes-whitespace | coordinator | fix(shell): preserve literal POSIX PATH entries |
| 1dc8cbe6d1 | 2026-09-25 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(observability): write a server heap snapshot on SIGUSR2 (#13694) |
| 1dcd09c573 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | cxc/w10-sdk-helper-redaction-pi-and-env: Security Wave 10 L45 R2: SDK helper redaction, Pi runtime hardening,  |
| 1dcd721d9a | 2026-11-12 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(pen-protocol): TypeScript Pen client for the phone, inert until later lanes (#3024) |
| 1dd6e9df8b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_settings_fleet_scope_web: web: machine-scoped settings selector (All environments / single machine) acro |
| 1dd8f060d2 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(cli): check the database before switching GOAT runtimes |
| 1deb19f4d9 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(server): provider sync approvals and results survive a restart (#927) |
| 1dfb572871 | 2026-10-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | perf(dev): faster first load for shared dev servers (#22776) |
| 1e08807869 | 2026-11-30 | CODE | NEW macos-fsevents-delayed-delivery #88 |  | coordinator | goat2_files: P3-F: the real-FSEvents append test is ignored by default on macOS (owner ruling; lane G's Dev ga |
| 1e29fe66f8 | 2026-10-28 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(connect): require MFA and browser-approved login (#1927) |
| 1e4cdf2dcd | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | goat2_screen_guide: C5-44 permission guide on the desktop relay (for P3-U G36 H3): show/close/guide_reply, cap |
| 1e504d5e79 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(server): Linux private mode turns on at the focus change, not the next probe (#1644) |
| 1e53570e0b | 2026-12-04 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | no-pre-exec R1-a: the Computer Use helper keeps its overlay on fd 3 through /bin/sh (review P1: GOAT 1 helpers |
| 1e57e5a383 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | records(chase): N9b part 3, O23 code complete, live read owed (672400a7da) |
| 1e5e0144a9 | 2026-10-27 | CODE | REJECT:windows-only |  | goat-si_goat_03 | fix(desktop): the app shows the headless server on Windows (#1766) |
| 1e659c9744 | 2026-10-20 | CODE | REJECT:windows-only |  | goat-si_goat_03 | fix(desktop): register Windows OAuth callbacks with the app entry point (#15995) |
| 1e844a3d06 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(editors): stop treating the agy CLI as the Antigravity IDE (#7079) |
| 1e9c36023c | 2026-10-01 | CODE | REJECT:refactor |  | goat-si_goat_03 | refactor(mobile): adopt Expo Modules 2.0 for function-only native members (#12051) |
| 1eef03c14b | 2026-10-27 | CODE | REJECT:product-feature |  | goat-si_goat_03 | feat(desktop): Linux deb package goat replaces t3code; executable goat-desktop (#1776) |
| 1efbe4f828 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | t31 goat2_win_fleet_probe@a2bfd47d00c |
| 1f0e9852ae | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(server): stopping agent-device also ends its retained XCTest runners (#2588) |
| 1f4947bc3a | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_03 | Pen LAN off (slice 2a): Windows relay only, migration advice, host switch behind HOST_DRIVES_SWITCH, host mDNS |
| 1f5a48772f | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(service): G4 goat service CLI bundle (#640) |
| 1f6412620a | 2026-12-04 | CODE | REJECT:ui-only |  | goat-si_goat_03 | goat2_p1_phone_reads_c: mobile/client-runtime: distinguish phone PR lookup failures from non-repository/no-PR  |
| 1f865bf06c | 2026-10-19 | DOCS | REJECT:docs-only |  | goat-si_goat_03 | docs(ssh): compare SSH reconnect with cmux, herdr and Codex, and plan the next hardening round (#389) |
| 1f86fc3088 | 2026-10-24 | CODE | REJECT:release-ci |  | goat-si_goat_03 | ci: fail on new T3 names after upstream chases (#950) |
| 1f8b22f5b5 | 2026-11-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_03 | fix(server): send no usage data before consent and stop reading provider logins (#3915) |
| 1f9f633a25 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_mobile_pen_media_perf: mobile/host: Pen media perf (video slot cap and priority, separate image/video ca |
| 1fa315ea93 | 2026-08-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(server): skip Linux libc detection on Windows/macOS (#5354) |
| 1fcededf9d | 2026-12-05 | CODE | REJECT:product-feature |  | goat-si_goat_04 | feat(cua): remove legacy helper fallback and add verified cross-OS provisioning |
| 1fd4dbc15f | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(web): sidebar review on ebfeea7 — the open thread's launch path keeps its root listed in a closed fold and |
| 1fea6ad94e | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_cq_0800_search_followups: landed by warm desk (MT18 queue; approved 8c31c62329) (squash of goat2_cq_0800 |
| 1ff78d1a2d | 2026-11-29 | CODE | REJECT:inferred without observed platform evidence | macos-case-insensitive-canonical-paths | coordinator | feat(host/worktree): parallel worktrees part 1 - free-space floor for new worktrees (v1 15 GiB/5%, warn 50 GiB |
| 20199d2e7d | 2026-11-03 | CODE | REJECT:repo-specific |  | goat-si_goat_04 | fix(desktop): backend stops record why and how they ended (#2418) |
| 202e5609ff | 2026-07-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(sidebar-v2): thread snoozing (#4311) |
| 20734d4a78 | 2026-06-20 | CODE | REJECT:repo-specific |  | goat-si_goat_04 | [codex] Structure macOS passkey signing failures (#3303) |
| 20a2da17b5 | 2026-10-30 | CODE | REJECT:release-ci |  | goat-si_goat_04 | chore(computer-use): pin Cua Driver 0.38.0-goat.15 (#2250) |
| 20a70420a8 | 2026-08-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(web): keep timestamp date and time in the same locale (#7081) |
| 20acd4371e | 2026-11-20 | CODE | REJECT:inferred without OS reproduction | linux-env-chdir-unavailable | coordinator | fix(server): use worker when env chdir is unavailable |
| 20bc335428 | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(acp): ACP instructions fit the 6144 B context budget again |
| 20c27a1ba0 | 2026-12-04 | CODE | COVERED rust-debug-async-future-stack-overflow | cluster member, not cited | coordinator | host-core/ws: move remote-settings guard out of handle_merge_back_inner and box conn state for Linux stack hea |
| 20c9dc00b4 | 2026-12-01 | CODE | REJECT:inferred without observed platform evidence | macos-unicode-normalization-filenames | coordinator | web(composer): Skills Web-S1/S2/S3 reactive feed, provider parity, and GOAT 1 trigger search |
| 20e0cb705e | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_desktop_fixes2: G6 S7a fix-forwards: keep-awake switch always shown, disabled with a reason when the hos |
| 20e2e899ec | 2026-09-08 | CODE | REJECT:repo-specific |  | goat-si_goat_04 | fix(desktop): defer keyring loading until macOS cookie import (#10667) |
| 20f37f367a | 2026-06-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | Avoid repeated theme DOM sync during startup (#2779) |
| 2103bfaa77 | 2026-10-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(server): stop the startup project sync from delaying the app window (#14912) |
| 210705018e | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | Wire physical iOS into device service |
| 2108996437 | 2026-09-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(web, mobile): replace Apple desktop machine labels (#10396) |
| 2109540510 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_l4_html_preview: MCP html.preview (v1 html_preview: headless Chrome over private CDP pipe, pinned chrome |
| 2115852616 | 2026-12-05 | CODE | REJECT:inferred without observed platform evidence | linux-electron-userns-sandbox-restricted | coordinator | goat2_linux_sandbox_launcher: Launch Linux desktop tarball without sudo on restricted kernels; APPROVE f8e1aad |
| 21199f3c07 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(server): browser primitives for blocking overlays, in-page fetch and scroll collection (#1751) |
| 211b3bff4a | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(desktop): preserve user links at the bundled launcher path |
| 211b5262bf | 2026-10-25 | CODE | REJECT:windows-only |  | goat-si_goat_04 | fix(desktop): a password field on Windows pauses the agent controlling the desktop (#1466) |
| 21231ae53e | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_04 | records(261114): P1 web third sitting on df1a69dfd2 (N14 rows) and the checkpoint ref audit |
| 212cd51f54 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | Deploy apps/marketing from b13e74176eb6e2c8ac611f33412195d7873559cb |
| 213659bd76 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(memory): address Opus 5.5 R1 review findings (status redaction, unified bot notes, cross-thread receipt sc |
| 218f607daf | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | auto-update S2/S3: each GOAT 2 host updates its own provider CLIs, OpenCodex and (as the background service) i |
| 21bc8a0932 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | pen + host: explain "unlisted" only under a list the host vouched for (review R1 P1s) |
| 21c65d8620 | 2026-11-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(memory): memory read tools work with only a query or id (#2416) |
| 21cf0983c3 | 2026-12-07 | DUP | DUP | 839ec7c024 | patch-id | cxc/repl-cursor-supervisor-hygiene-and-key-redaction: Security Wave 8 P0-2/P1-4/P2-1: JSON object-key redactio |
| 21dad1c635 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(web): add environment-scoped memory settings and entry points |
| 21e0eb7292 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | test(server): observe the locale of checkout and worktree add diagnostics |
| 21e694cb6f | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | test(usage): clarify reset choices and zero cap coverage |
| 2211ead7dc | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(server): distinguish reused process IDs in service selection leases |
| 221d8494c7 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | refactor(server): trace reusable domain operations (#21996) |
| 2226021a5b | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_sidebar_r7: P3-W blue unread dot on a hidden Side tab when its side chat answer changes (PRD part3/side- |
| 223c3dc800 | 2026-03-10 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | chore(ci): add and apply `fmt:check` script (#779) |
| 2252f0d47d | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_computer_use: P3-U slice 5a: the real computer use engine behind screen.app (CuaAppEngine over the pinne |
| 2254383019 | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_04 | chore(chase): record lane N11 (terminal and SSH) ready at 8e5d3cd774 |
| 22627f5b4d | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_web_browser_tests_red: web: 16 red browser tests green (stale tests after 30de067e/37d850fe/178f88ce/9ba |
| 2271a27dad | 2026-09-05 | CODE | REJECT:repo-specific |  | goat-si_goat_04 | fix(server): keep Homebrew mise shims manual-only (#10085) |
| 22772ede51 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_self_hosting_safety: scrub host runtime env for engines and parity; lane-merge and build-dev-app self-ho |
| 22840ab943 | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(deps): pin all patched package versions (#23798) |
| 229e9de725 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_worktree_snapshot_m: P5-W: worktree snapshots lifted from v1 worktreeSnapshots (capture with v1 refusals |
| 229fef4ee6 | 2026-11-30 | CODE | REJECT:reuse is a theoretical risk; observed test covers missed cleanup, not identifier reuse | process-group-id-reuse | coordinator | goat2_secrets_reader2: P3-V reader follow-up: OnePasswordReader gates its own reads (admitted_reader delegatio |
| 22d0724a92 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(phone): integrate agent-iphone Tier-1 runtime, screen.phone(), and 60Hz physical iOS WS input (PR-11) |
| 22e4231b01 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | chore(chase): port 21 upstream client runtime, SSH and Tailscale fixes through 93cbca3fcbd (#3233) |
| 22e9d35613 | 2026-10-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(web): outdated servers can be updated even when the client can't connect (#15002) |
| 22f021ed69 | 2026-06-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | [codex] Upgrade Legend List chat scrolling (#3545) |
| 22f562582a | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | web(live-view): close S5 R1 P1-1..P1-5 + P2/P3 polish (hide/dockedHidden, machineNodeId deps, CDP key text/IME |
| 22fd201527 | 2026-10-21 | CODE | REJECT:windows-only |  | goat-si_goat_04 | fix(server): Windows thread worktrees check out in seconds and survive slow hooks (#694) |
| 230e91e031 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | t31 goat2_remote_repo_key@aebd300b362 |
| 232e930cd2 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(web): implementation menu opens while preserving composer focus (#17111) |
| 2333823a28 | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(cli): match launcher form to target runtime |
| 2337940874 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_04 | records(T1): #3682 review report and the reviewer probe files (copied from /tmp/t1-review-ee1e6123/.review-mut |
| 233fc00f50 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(ci): install Playwright's Chromium shell for browser tests (#370) |
| 23429aa575 | 2026-11-17 | CODE | REJECT:inferred mechanism without observed OS evidence | xdg-relative-cache-home-ignored | coordinator | fix(server): a relative XDG_CACHE_HOME no longer picks the compile-cache folder |
| 2351c9352c | 2026-10-29 | CODE | COVERED-NOT-CITED | screen capture window picker approval is described separately from TCC grants | coordinator | fix(desktop): computer use keeps its screen capture approval across updates (#2176) |
| 235ba68390 | 2026-10-31 | CODE | REJECT:release-ci |  | goat-si_goat_04 | chore(computer-use): pin Cua Driver 0.38.0-goat.17 (#2307) |
| 23957c704b | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | refactor(usage): OpenCode usage comes from provider-opencode (#17577) |
| 2396bc71b9 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_phone_tailscale_no_relay_ts: TS/docs-only Part 10 #3 without an account: phone pairing screen says to tu |
| 23afddfbf9 | 2026-03-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | Add tagged desktop release pipeline and unified artifact builder |
| 23b5502217 | 2026-07-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(dev): Make t3 code dev instances shareable over Tailscale (#4556) |
| 23bbb5e614 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(cua): install Cua Driver from the GOAT fork and keep screencapture off (#1660) |
| 23c18fda7a | 2026-07-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(web): keep composer editable while disconnected (#4241) |
| 23ce025f58 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(telemetry): honor opt-out for relay tracing (#14413) |
| 23d7586418 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(provider-core): the computer use skill never calls an unconfirmed action done (#1602) |
| 23d84300a6 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | host cursor: ordered event dispatch (sequence order across threads, re-entrant sinks queue behind), CursorOps  |
| 23f1446065 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | R-L2 S9c: verify lifecycle state after uncertain service stop |
| 2416145900 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_p0p1_forge_git_s1: goat2_p0p1_forge_git_s1: concurrent raw git status per worktree is coalesced: eight s |
| 2419618634 | 2026-12-05 | CODE | COVERED linux-cgroup-memory-availability | cluster member, not cited | coordinator | goat2_fleet_memory_pressure_os: Windows and Linux cgroup memory: Task Manager available, commit charge, the lo |
| 241fa635ca | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | S4-Browser: host live-view browser takeover, input & remote relay |
| 243c9994d0 | 2026-10-11 | CODE | REJECT:windows-only |  | goat-si_goat_04 | fix(server): skip Windows cleanup for exited child processes (#16007) |
| 246e7158e1 | 2026-11-18 | CODE | REJECT:repo-specific |  | goat-si_goat_04 | fix(pi): teardown returns once the Pi process group exits (#38845) |
| 247025855b | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(shared): computer use actions on one exact window with typed D5 results (#1212) |
| 247544ccb5 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(opencode): identify orphaned servers through wrappers |
| 247a5b33cf | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_spawn_cloexec s34: goat2-host-forge helper child spawn and gh CLI spawn under spawn_guard (only the spaw |
| 24b04355dd | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2(fleet,host): fleet cordon/drain admission, peer_may roles, relay telemetry, and worktree safety |
| 24b5f6ec06 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | Lift GOAT 1 pull request timeline presentation |
| 24bb121dfd | 2026-11-29 | CODE | REJECT:test-only |  | goat-si_goat_04 | goat2_terminal_s13fix2: P3-T S13 follow-ups: closing a terminal clears its history (hc terminal.rm after kill, |
| 24c4a77dfd | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(server): Linux helper reports private mode and human input while watched (#1260) |
| 24c4ba68f5 | 2026-08-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(desktop): close the window before quit cleanup (#6562) |
| 24c842936b | 2026-02-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | Use Cursor --goto for file targets with line and column |
| 24d4ee846c | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | docs(devlog): record 2026-10-11 GOAT planning units |
| 24f0821d01 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_w2_physical_ios_wiring: W2-L5 physical iOS/iPadOS live router and host wiring in goat2-host-device: phys |
| 24fb304078 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | no-pre-exec FF R1-c: git on PATH that is present but not runnable reports EACCES, and a candidate gone meanwhi |
| 25097ebb68 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_mem_2255_core_status_isolation_watcher_fixes_rb: landed by warm desk (MT18 queue; approved a978b18793) ( |
| 2535aa6f72 | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | chore(chase): squash U50fix saved views, create-PR gate and translations |
| 253c503945 | 2026-11-29 | CODE | NEW linux-tcp-send-buffer-autotune #93 |  | coordinator | goat2_host_fixes: bound each connection kernel send buffer to 256 KiB (SO_SNDBUF on the listening socket in bo |
| 25431ab640 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_mcp_reply_delivery S1: thread.send returns baselineSeq; thread.wait reply mode (afterSeq, inputId, retur |
| 25725310ce | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | coding UI: add project palette and directory browsing |
| 258006082a | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(cua): one outcome contract tells agents when input may already have landed (#1865) |
| 259ea2dbcd | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_tool_image_outputs: tool image outputs stored as host assets and shown in the timeline |
| 259f841d8d | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_p9_fleet_switcher: TS-only: phone bot chat says 'Switching to <provider> next turn' while a running turn |
| 25b02f4ba2 | 2026-05-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | Enable stricter Effect LSP rules (#2596) |
| 25b0ef01e8 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_files: P3-F: search leaves out the host data folder for MCP workspace.search (P5-M): FilesService::searc |
| 25d1cf0efe | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(cua): a launched app with no window yet tells the agent to list its windows (#1716) |
| 25d45da82c | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | perf(mobile): omit providers from background refresh replies |
| 25dcee00a6 | 2026-08-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | perf(ci): speed up release builds and Windows packaging (#7975) |
| 25e2849da8 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(memory): opt-in read-only Aside import profile (aside-semantic-v1) (#606) |
| 2644cf0f0c | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(desktop): show SSH-launched threads by attaching the host's headless server (#95) |
| 265a8d21fa | 2026-11-14 | CODE | REJECT:repo-specific |  | goat-si_goat_04 | fix(desktop): avoid temporary Linux icon copies |
| 265b678b17 | 2026-12-04 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | cua: atomic O_CLOEXEC stdio pipes and single-owner reaping for macOS posix_spawn |
| 2665e59c5b | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(relay,pen-protocol): bind node-pinned ws-ticket entitlements, pre-auth IP rate limit, and tunnel dial/sess |
| 2672f4317a | 2026-11-29 | CODE | REJECT:repo-specific |  | goat-si_goat_04 | goat2_host_shutdown: shutdown waits (at most 2 s) for the tasks and engine starts it aborts, so the store lock |
| 2693df768b | 2026-11-30 | CODE | REJECT:reuse is a theoretical risk; observed test covers missed cleanup, not identifier reuse | process-group-id-reuse | coordinator | goat2_engine_acp-kill-p2: P2-B ACP process kill: leader exit is detected with waitid WNOWAIT and reaped only u |
| 26cc1fffb3 | 2026-04-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | Add assistant message copy action and harden related test/storage fallbacks (#1211) |
| 26d2d4b037 | 2026-11-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(server): a machine admits fleet work placed on it against its own limits (off by default) (#3006) |
| 26d3d62103 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(host): terminal module over herdr-core (hc) local socket |
| 26fc7a13e7 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_04 | records(N14): READY at 2a94ed4deb |
| 271364186c | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_neon_pr11_goat2_phone_tier1: feat(phone): add goat2-phone crate (pinned to lidge-jun/agent-iphone@39a9e0 |
| 2729e0b452 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | repository identity reader: the folder check never runs on an async worker |
| 272d5d23ca | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_server_full_archive: server-piece checks in verify-server-archive.ts (file-lines-over-1000 ratchet) |
| 2732d9f3db | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_04 | p1_providers ledger: verdicts for P1-02.6 and P1-02.7 items |
| 274a40b25a | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(server): the agent's browser pointer follows every screen_run tab input (#2127) |
| 274ad5da73 | 2026-11-29 | CODE | NEW macos-host-statistics-cpu-rate-limit #92 |  | coordinator | goat2_host_cpu_sample: host pressure CPU reading: macOS ticks from host_processor_info summed per CPU (modulo  |
| 2758a8a6f7 | 2026-12-01 | CODE | NEW linux-lsof-fuse-portal-warning #93 |  | coordinator | goat2_worktree_lsof: P5-W: lsof -w with completeness from its exit status (lidge fuse.portal warnings read as  |
| 275e55cfca | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | perf(web): the theme editor compiles with the React Compiler (#20458) |
| 27a3aa8bd3 | 2026-10-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix: keep unused implementation exports private (#672) |
| 27bdf1aa14 | 2026-09-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(codex): connect ChatGPT accounts with managed authentication (#14290) |
| 27ccbe9dd5 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(devices): skip Apple device discovery on non-Mac hosts (#18159) |
| 27f4acb7af | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(server): select the Cua Driver for each release archive (#1552) |
| 28132f2fd7 | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_04 | p1_providers ledger: #3822 split off after review R2 (open P1) |
| 2826021985 | 2026-11-11 | CODE | REJECT:inferred without OS reproduction | service-start-stop-race | coordinator | fix(pen): pen down during pen up leaves the node down under systemd and launchd (#2919) |
| 2829edcba0 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_mesh_penrun: R-D mesh: a Pen run is not lost for 30 s at 200 members (lane D G1b/G1c): the goat2-mesh sn |
| 283c7ac4ba | 2026-08-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix: normalize app icon glyph sizing (#5202) |
| 283d9d5aca | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_04 | devlog(chase): N8 merge of the integration head 8540be97ac |
| 284a3ea492 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_neon_w3_timeline_desktop_wiring: Wave 3-3: wire Wave 1 desktop preload bridges (deep-link, open-file wit |
| 2865fec868 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat/goat2-pi-verify-03-2e660d1c7d8d0806 (b |
| 2872fb47a4 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_n18_device_renderer_resume: N18: agent-device daemon proxy enforces project ownership for every session  |
| 2882efcb05 | 2026-10-15 | DOCS | REJECT:docs-only |  | goat-si_goat_04 | docs(memory): record the Node-only import reader decision |
| 288d66a681 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(codex): a managed Codex install can update past its pin |
| 288fd6585a | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_pr_card_state@c7693dd8fd7 squashed after settings fleet scope (desk): default_selection_update_frame set |
| 2893437f26 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | test(ssh): unreaped-server test no longer loses its zombie fixture (#22427) |
| 289c1145ec | 2026-10-29 | CODE | REJECT:repo-specific |  | goat-si_goat_04 | fix(desktop): keep /usr/bin/t3code after the deb replaces the t3code package (#2111) |
| 28c32d20c3 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(server): send telemetry through ingest.t3.codes (#15028) |
| 28c6dc57b6 | 2026-12-03 | CODE | REJECT:insufficient-evidence (condition asserted, no failure recorded) | macos-unix-socket-receive-timeout-einval | coordinator | goat2_l1_s1_remote_start: person-origin remote thread start from Fleet (ui_start_thread/1, keyed receipts), fa |
| 28c7305e7c | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | test(memory): sync conversation origins to a ready peer (red) |
| 28ce9d1c17 | 2026-10-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(auth): separate environment administration permissions (#9786) |
| 28d3205112 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(ssh): remote Node engine check survives bundling and SSR transforms (#377) |
| 28e5f7243d | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(pen): encrypted mesh with Google sign-in and a local dashboard so machines attach in seconds (#2784) |
| 2912a963b9 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(server): goat update -y restarts a Windows server started by hand (#2917) |
| 293de77d56 | 2026-12-05 | DUP | DUP | 1c773d822a | patch-id | feat(mcp): Tier 1 SAFE-NOW MCP prompt, catalog, ergonomics & concurrency diet (0% compat impact) |
| 293f7b1507 | 2026-02-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | Guard orphaned worktree deletion behind project context |
| 2946aea47f | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | goat2_spawn_cloexec slice 2: goat2-host-memory metered-network probes spawn under the spawn lock |
| 294c095ae1 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(lifecycle): final review a65106bb77 findings (lost stop reply, restart owns its child, stdin EOF through t |
| 295d7cba09 | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(web): queued messages send while their thread is not open (#13764) |
| 29812bf6a4 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | Lift pull request reviewer and label pickers |
| 2984b1ba91 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(server): providers keep computer use across Stop and re-approval without reloading (#1629) (#1690) |
| 2984fe4514 | 2026-12-01 | CODE | REJECT:inferred without OS reproduction | macos-ime-keycode-229-composition | coordinator | goat2_neon_w7_3b_ime_audit: fix(web): W7-3b IME isComposing // keyCode===229 audit and 15 real-gap fixes acros |
| 299404a754 | 2026-09-08 | CODE | REJECT:inferred mechanism without observed OS evidence | gnome-50-wayland-compositor-api-removed | coordinator | feat(desktop): add cross-platform window capture (#8103) |
| 29a7d80469 | 2026-10-20 | CODE | REJECT:repo-specific |  | goat-si_goat_04 | fix(server): preserve service environment across updates (#19486) |
| 29d46101f3 | 2026-10-19 | CODE | REJECT:inferred without observed platform evidence | linux-xdg-exec-quote | coordinator | fix(desktop): Linux URL handler quotes the Exec path only when it must (#16670) |
| 29dd1d2bd7 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(mobile/i18n): wrap 41 remaining screens across 9 locales (Wave 2) |
| 29edde2acb | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_04 | Record prepared release slices, upgrade proof and Nightly hold |
| 29ef56aaf1 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_04 | goat2_p6_i18n_web: TS-only cycle 2: GOAT 2 text outside the web catalog moved in (bot home/sidebar, Routines,  |
| 2a01f2594d | 2026-10-13 | CODE | REJECT:test-only |  | goat-si_goat_04 | fix: tests no longer leak goat-* temp directories, and CI fails when they do (#180) |
| 2a27e15355 | 2026-10-22 | CODE | REF macos-temp-path-realpath-alias #96 |  | coordinator | fix(server): server tests resolve the macOS temp dir symlink (#21442) |
| 2a3a51bf2d | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | forge: show a failed GitHub Actions job log in the PR panel (#4188) |
| 2a467408cc | 2026-11-29 | MERGE | REJECT:refactor |  | goat-si_goat_04 | merge goat2_lifecycle: Restart GOAT Host follow-ups (R-L slice 1b): the proof needs the recorded pid alive wit |
| 2a4f438d5a | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(ssh): hubs use the GOAT app server on hosts that run the app, instead of a second server (#1709) |
| 2a537e4f85 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(pen): relays count the bytes each session carries and keep per-node totals (#3081) |
| 2a64336db5 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(server): channel child-work progress narration and cancel traversal (#1386) |
| 2a68a777af | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix: a failed DPoP key load and a fresh maintenance read are no longer cached (#15500) |
| 2a6c967840 | 2026-12-03 | CODE | REJECT:test-only |  | goat-si_goat_04 | goat2_df3_macos_worktree_path: worktree_threads compares canonical worktree paths (test-only) |
| 2a7027f1fa | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_04 | docs(chase): record next3 TF1 dev tooling |
| 2a778f7a6e | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | feat(web): shell commands in the timeline are syntax highlighted (#15037) |
| 2a7c94e72e | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(client): a message the host never answers fails after 60 seconds instead of spinning forever (#35076) |
| 2a93885bac | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_04 | fix(connect): relay client updates itself and skips incompatible cloudflared (#17275) |
| 2a94bcd76b | 2026-11-15 | CODE | REJECT:ui-only |  | goat-si_goat_05 | fix(desktop): new tabs the agent opens from links no longer steal composer focus |
| 2aa5f095fc | 2026-08-19 | CODE | REJECT:inferred without OS reproduction | launchagent-stops-on-logout | coordinator | feat(server): run the background service on macOS via launchd (#6286) |
| 2ab2827651 | 2026-10-19 | CODE | REJECT:test-only |  | goat-si_goat_05 | test(desktop): installation scenarios use it.effect.each (#393) |
| 2ab4f4b68e | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(server): give each agent thread its own TMPDIR (#1278) |
| 2ab72ad83b | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | docs(chase): record K3 fix round 1 |
| 2abb767090 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(server): overload backoff, early worktree branch refusal, safer Antigravity writes (#74) |
| 2acf2f42f9 | 2026-12-05 | CODE | COVERED macos-system-bash-and-gnu-timeout | cluster member, not cited | coordinator | goat2_fleet_health_fresh: ops scripts (dev-machine-check, disk-preflight, sweep-lane) take their rules from or |
| 2ae63f4aa2 | 2026-03-04 | CODE | REJECT:windows-only |  | goat-si_goat_05 | Fix shell: true side effects on Windows (orphaned processes, swallowed ENOENT) |
| 2b024053a3 | 2026-12-05 | CODE | REJECT:inferred without OS reproduction | systemd-run-client-exits-before-unit | coordinator | goat2_updater_parity: review R2 fix: admission never reopens while the updater may stop the server |
| 2b0e75ae7f | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_bot_watchdog_blockers: goat2_bot_watchdog_blockers: W3b-Watchdog-Blockers (GOAT2_BOT_WATCHDOG stays defa |
| 2b1c19116b | 2026-11-15 | CODE | REJECT:refactor |  | goat-si_goat_05 | refactor(web): derive the chat's compaction state in its own module |
| 2b1f47244f | 2026-11-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(computer-use): setup says when GOAT Computer Use did not answer instead of asking for permission again (#3 |
| 2b28b46daa | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(server): updates no longer keep every old runtime on disk (#22253) |
| 2b2ba75eec | 2026-11-22 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(goat-bot): show alerts when a bot needs you (#3796) |
| 2b46941940 | 2026-11-30 | CODE | COVERED keychain-locked-headless | cluster headless-chromium-macos-keychain-prompt merged as duplicate | coordinator | goat2_ui_mesh30: mesh-30 spec (PRD perf.md #14, lane D contract docs/parity/mesh-30.md): apps/web/e2e/mesh-30. |
| 2b487b7f43 | 2026-11-03 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(desktop): a relaunch tells the backend it is a restart |
| 2b52ae76c1 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(ssh): the download failure advice pins GOAT_HOME so the install lands where the runner looks |
| 2b5818fc15 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | docs(chase): record next3 SF2 runtime and storage fixes |
| 2b60d6b30b | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | next3 K5: answers to review questions (a)-(g); prepared fixes (local) |
| 2b628cc650 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s31_device_test: macOS CLOEXEC spawn leak slices 24 + 29 + 31 in one squash (carries s24_c |
| 2b6611ca01 | 2026-10-15 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(server): t3 doctor reclaims database space (#19436) |
| 2b740dc268 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | pr-assets: #1540 linux-before-light.png, linux-after-light.png, linux-before-dark.png, linux-after-dark.png |
| 2b9930dc8c | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_p6_voice_host: P6 offline voice host: model catalog, download with progress, selection persisted across  |
| 2b993ff1c2 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(server): a session prepared outside a turn leaves its computer use control idle (#1556) |
| 2b99905f09 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(server): launch watches report runs their thread starts itself (#2218) |
| 2b9ee852bc | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_worktree_serial: P5-W: git worktree add/remove/prune one at a time per repository (fixes three_threads_g |
| 2bda69a8d6 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | W2-service: goat2-host-service lib.rs and deps, fmt, lower goat2-host-src-lines to 288504 |
| 2c1160783e | 2026-10-08 | CODE | REJECT:refactor |  | goat-si_goat_05 | refactor(settings): drop the legacy per-driver providers map (#17300) |
| 2c16c1d264 | 2026-09-15 | CODE | REJECT:ui-only |  | goat-si_goat_05 | fix(mobile): block incompatible server connections (#11974) |
| 2c19283afe | 2026-09-14 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(server): persist the worktree setup send and progress on the thread (#11852) |
| 2c199aacac | 2026-07-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(desktop): preserve main window bounds (#3851) |
| 2c286c6d65 | 2026-11-13 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(pen): status lists bound-invite features; close bound invite gaps from final review (#3120) |
| 2c495f4591 | 2026-11-19 | CODE | REJECT:test-only |  | goat-si_goat_05 | test(memory): keep open edits when another origin arrives (red) |
| 2c4cc7dde6 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | Implement bot wait registration and queries |
| 2c4e279cab | 2026-11-01 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(cua): computer use never controls system and credential apps, and organizations can block more (#2284) |
| 2c54f2ff17 | 2026-09-13 | CODE | REJECT:release-ci |  | goat-si_goat_05 | ci(release): build CLI archives for five targets, each on its own architecture (#11605) |
| 2c5fc99396 | 2026-10-16 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(memory): initialize new environments as memory hubs |
| 2c66060353 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(server): one outstanding heartbeat ping per socket; prove idle drain and server wiring |
| 2c9253bf83 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_tcc_hint: review r1 P2s: the folder-status watch rechecks every 5 s (a cancelled request's probe turning |
| 2c9963d26b | 2026-11-29 | CODE | REJECT:docs-only |  | goat-si_goat_05 | docs(measure): R-0 public method keeps no lab observations (moved to the private PRD); OpenSSH SIGHUP cited at |
| 2c9cfbbbe5 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_passkey_packaged_reachability: landed by warm desk (MT18 queue; approved e31b46f092) (squash of goat2_pa |
| 2ca5382c8d | 2026-11-30 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | goat2_engine_acp-resolve-program: P2-B: ACP resolve_program always returns an absolute path anchored at the ch |
| 2cb61169e0 | 2026-11-30 | CODE | NEW openssh-proxycommand-sighup #92 |  | coordinator | goat2_pen2: R-A slice 1: goat2-pen pipe and forward stop on SIGHUP like SIGTERM (nohup keeps ignoring it) so a |
| 2cbd273b12 | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | chore(chase): squash U45 Git refresh, refs and source-control actions (2/3) |
| 2ce5d31b09 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | records(261114): P1 integrated pass, web and desktop, first sitting on e04442e66c |
| 2d070c3e70 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | docs(chase): N9b part 2 record (L408, goat#3491, a3cde98425 remainder, gate) |
| 2d156a83b9 | 2026-09-01 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(shortcuts): copy active thread reference (#8994) |
| 2d28ef593b | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | style(devlog): format planning records so goat-check passes |
| 2d743c2f16 | 2026-10-15 | CODE | REJECT:release-ci |  | goat-si_goat_05 | ci: skip jobs a pull request cannot affect (#19587) |
| 2db144b54c | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_hot_1c_cua: PART_HOT Wave 1c, cua moved into goat2-host-cua |
| 2dc26716a3 | 2026-12-05 | DUP | DUP | 247a5b33cf | patch-id | goat2_spawn_cloexec_s34_forge: macOS CLOEXEC spawn leak slice 34: goat2-host-forge forge helper child and gh C |
| 2dc2aca1db | 2026-10-31 | CODE | REJECT:windows-only |  | goat-si_goat_05 | feat(screen): Windows point clicks are checked against the driver window basis (#2299) |
| 2ddb060d1b | 2026-10-14 | CODE | REJECT:test-only |  | goat-si_goat_05 | test(memory): verify recovery across ticket states and orphan rollback |
| 2de98f035c | 2026-10-16 | CODE | REJECT:ui-only |  | goat-si_goat_05 | perf(web): the sidebar compiles with no manual memoization (#20396) |
| 2e00369699 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_n14_1530_pen_link_conflict: serialize PenLinks lifecycle, atomic RemoteLinks add/remove, monotonic gener |
| 2e14a51037 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | goat2_perf_invariants_doc4: docs-only: lane doc goat2_perf_invariants: view bound LANDED 7ebfd041326 (macOS co |
| 2e1b3963ed | 2026-11-03 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(server): Codex turns keep running through GOAT server restarts (#2459) |
| 2e376a3ec3 | 2026-11-30 | CODE | REJECT:docs-only |  | goat-si_goat_05 | lanes: pen-linux retired (Jun 2026-11-30): Linux gates, post-merge checks, load loops and Android run on lidge |
| 2e3eabe8ad | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix: seven small test, CI and tooling fixes from the issue backlog (#3115) |
| 2e42f3fdf6 | 2026-04-13 | CODE | REF service-manager-shell-environment #96 |  | coordinator | Improve shell PATH hydration and fallback detection (#1799) |
| 2e4be0ab56 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(memory): scope resolution selectors to the current space |
| 2e4f6e410a | 2026-10-15 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | docs(memory): re-anchor WP6 plan on WP4 final |
| 2e587cabf9 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | WIP: stream ACP continuation frames after replay |
| 2e61513b2d | 2026-11-02 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(memory): agents recall memory across threads with one query (#2409) |
| 2e688a53cf | 2026-09-04 | CODE | REJECT:docs-only |  | goat-si_goat_05 | docs: keep internal guides focused on architecture (#9755) |
| 2e99a607fc | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(desktop): bundle the computer use helper on macOS (#1351) |
| 2eadb4d0d7 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_fleet_scale_100_cards: goat2_fleet_scale_100_cards: per-machine remote card cap (5,000) keeps running/wa |
| 2eb4e04a5b | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_hot_1a_diagnostics: PART_HOT Wave 1a, diagnostics moved into goat2-host-diagnostics |
| 2ebe280e56 | 2026-10-20 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(scheduled-tasks): replay dedupe and coalescing for webhook deliveries (#22234) |
| 2ed49da874 | 2026-11-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(goat-bot): bot sessions skip the owner's Codex hooks and use the owner's tools only when asked (#2685) |
| 2ed4be69a0 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(ssh): runtime replacement never strands a host, and an old build reports a newer database once (#645) |
| 2eda8ac6a3 | 2026-10-06 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(auth): separate source control write permissions (#9787) |
| 2edddbc847 | 2026-10-20 | CODE | REJECT:test-only |  | goat-si_goat_05 | test(desktop): prune low-value tests in desktop (second pass) (#22589) |
| 2f31662e30 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | goat2_win_forge_acp_tests: lane doc (parked): 46 goat2-host-forge Windows failures and goat2-engine-acp probe_ |
| 2f3b76c0c8 | 2026-12-07 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(mcp): attachments on thread.send, thread.launch, thread.start and task.create (lane AT, PR 1) |
| 2f46d3ef00 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(client): a Pen link no saved route holds is closed whoever opened it, and hidden route slots move only onc |
| 2f5271f5cc | 2026-11-23 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | pr-assets: #3829 quarantine-before.png, quarantine-after.png, error-before.png, error-after.png |
| 2f55b3d50d | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | perf(server): idle agent sessions free their memory after 2 minutes (#41174) |
| 2f6bbffc06 | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(provider-core): built-in computer use skill replaces the one-paragraph prompt (#1250) |
| 2f7616ef17 | 2026-09-13 | CODE | REJECT:release-ci |  | goat-si_goat_05 | ci(release): build the JS bundle once and run every platform and architecture in parallel (#11606) |
| 2f7d30d362 | 2026-10-29 | CODE | REJECT:release-ci |  | goat-si_goat_05 | chore(computer-use): pin Cua Driver 0.38.0-goat.9 (#2150) |
| 2f95ef1a75 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(usage): count Codex request ledgers and replace archived cache entries |
| 2fa37ec183 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | [codex] Enforce canonical Node namespace imports (#3238) |
| 2fa96cd5ac | 2026-11-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | Deploy apps/marketing from 1ceff031ce46ad9a50918649dc0d59344da99182 |
| 2fb5d4a110 | 2026-10-24 | CODE | REJECT:refactor |  | goat-si_goat_05 | refactor(server): parseGnomeShellMajor stays inside linuxSession |
| 2fb99a7a66 | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(server): only run provider updates through the installer that owns the binary (#9325) |
| 2fc6762395 | 2026-08-15 | DUP | DUP | 5e13f53571 | patch-id | fix: restore CLAUDE.md symlink target (#3929) |
| 2fcefc9abf | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(shared): hydrate Nushell environments in CLI and desktop (#7894) |
| 2fe86d83ee | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(server): the computer-use lease proxy can follow a thread's controls in one MCP session (#1629) (#1670) |
| 300d37e709 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_right_panel_git_pr: right panel S4: commit dialog file rows open the file in the editor at git's working |
| 300e356993 | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_05 | goat2_coding_ui_settings_projects: P5-U Settings > Projects: v1 ProjectSettingsPanel over the host projects fe |
| 301185cc60 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_pen2: R-A relay test mode follow-up (slice 12 review P2/P3s): lineage heads are fake members so the node |
| 30175a8af0 | 2026-08-30 | CODE | REJECT:ui-only |  | goat-si_goat_05 | fix(web): restore unified activity logs and composer banners (#8734) |
| 30267716fa | 2026-10-22 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(cua): computer use reaches agents, asks before it runs unattended, and checks each host's screen (#697) |
| 304a14de7d | 2026-03-09 | CODE | REJECT:inferred without observed platform evidence | rosetta-process-arch | coordinator | Fix users who installed intel builds on arm macs (#641) |
| 3051b3746b | 2026-10-13 | CODE | REJECT:ui-only |  | goat-si_goat_05 | fix(web): declutter the sidebar header so nothing truncates (#137) |
| 305cd2536c | 2026-10-12 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | docs(devlog): record visible GOAT copy as fork delta G13 |
| 3060cc4614 | 2026-09-15 | CODE | REJECT:release-ci |  | goat-si_goat_05 | fix(release): restrict stable channels to main |
| 306ec4bb84 | 2026-04-19 | CODE | REJECT:refactor |  | goat-si_goat_05 | Refactor OpenCode lifecycle and structured output handling (#2218) |
| 30a4053fc5 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | Deploy apps/marketing from ad80c3da917a294d48107f0bd03ec5e0c93df5a8 |
| 30a40980fd | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | cxc/webhook-redaction-and-backoff: Security Wave 4 P0-2/P1-4: scrub webhook credential headers/query before ou |
| 30ac78a71e | 2026-11-27 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(bot): show evidence and track required worker results (#3968) |
| 30b080876e | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | records(K7-review): the conn and wire reviews of 9fb762a2b5, verbatim |
| 30b71c05d8 | 2026-12-01 | CODE | REJECT:ui-only |  | goat-si_goat_05 | goat2_neon_w7_shell_rail_polish: feat(web): #4 Shell Polish (G23 resizable sidebar, narrow fluid gutters & 700 |
| 30c03e34c1 | 2026-10-27 | CODE | REJECT:ui-only |  | goat-si_goat_05 | feat(web): Liquid Glass appearance style (#1805) |
| 30c110263f | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | chore(chase): follow t3code main through 743bb8cf3d (#2780) |
| 30d0138540 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(devices): retain inventory when AVD enumeration fails (#19974) |
| 30de067e9d | 2026-12-03 | CODE | REJECT:ui-only |  | goat-si_goat_05 | goat2_sb_0450_child_rows_v1_structure: restore GOAT 1 sidebar launch fold, Lineage/Previous agents details, an |
| 30e7866181 | 2026-11-29 | CODE | REJECT:windows-only |  | goat-si_goat_05 | fix(lifecycle): final review 570fbc8bc4 findings (ownership at stop/detach, per-replacement identity, quit ask |
| 30f128faba | 2026-09-04 | CODE | REJECT:test-only |  | goat-si_goat_05 | test: skip symlink fixtures where the host cannot create symlinks (#9566) |
| 30f493f9ea | 2026-10-16 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | docs(memory): document imports, diagnostics and revert limits |
| 31115128c8 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(pen): a shared store's save keeps records another process wrote |
| 3117be980b | 2026-10-19 | CODE | REJECT:test-only |  | goat-si_goat_05 | test(runtime): prune duplicate cases and unused test-only exports (#21851) |
| 311fbe40b4 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | records(N14b, next2-pr-plan): review of fb4550219b (APPROVE WITH NITS) for N14; next3 note (xxv) |
| 312ffca874 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_pen2: R-A test-only: the 33rd-delivery daemon test splits its 32 deliveries across both relays so a back |
| 31322fcfb0 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_host_fixes_keytx: keyed store API for domains that settle their own MCP key (P5-M operation producers):  |
| 3137c2b162 | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | Preserve the thread shell while detail loads (#4830) |
| 315fcca10a | 2026-09-24 | CODE | REJECT:ui-only |  | goat-si_goat_05 | fix(web): web colors come from theme tokens (#13371) |
| 316b3ea812 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | docs(chase): append U01 review fixes and integration evidence |
| 317bb5de1c | 2026-10-15 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | docs(memory): fold WP5 re-audit r3 environment and retirement fixes |
| 3182a54238 | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | chore(chase): close cycle 261114 (upstream through 93cbca3fcbd, #3397 in dev 02511156b0) (#3173) |
| 3194ff2351 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | Add cross-platform host power source probe |
| 319580ce94 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | Lift pinned Ghostty terminal renderer and assets into GOAT 2 |
| 31a37032e6 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | Pen LAN off (slice 2b): connections on this network off by default, Settings switch, Add a machine lease, code |
| 31a37ccccb | 2026-10-24 | CODE | REJECT:windows-only |  | goat-si_goat_05 | feat(desktop): GOAT Computer Use helper for Windows (#1229) |
| 31aea68ba5 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | P3-B automation port contract, review FAIL on 34e16bd fixed: secret-memory-full is a mandatory guard input (an |
| 31be3e9b49 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(server): apps opened from T3 Code no longer inherit ELECTRON_RUN_AS_NODE (#20206) |
| 31c1c5996f | 2026-08-31 | CODE | REJECT:ui-only |  | goat-si_goat_05 | feat(mobile): add video playback with native iOS controls (#8919) |
| 31cffd715a | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_pen_device_refused_ts: goat2_pen_device_refused_ts: TS-only P1-01.5 mobile half (GOAT 1 #3472/#3473): th |
| 31d5704eab | 2026-10-23 | CODE | REJECT:release-ci |  | goat-si_goat_05 | ci(release): nightly builds the newest green dev commit, stable builds main (#764) |
| 31dcc7c513 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(server): make the remaining flaky server tests deterministic (#22559) |
| 31e68229d6 | 2026-06-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | Wrap authorized clients in fading scroll area (#3085) |
| 31ffc2168b | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_p5k_cleanupflake4: P5-K test-only: stalled_orphan_cleanup_does_not_block_send_input sends its independen |
| 321c6f9d26 | 2026-10-06 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(auth): separate filesystem read and write permissions (#9788) |
| 324ddda314 | 2026-08-18 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(cli): npx t3 triage hands broken installs to your own coding agent (#6563) |
| 3272319437 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | cua(w2-d): address Opus 5.5 review findings F1-F10 (session expiry, helper Esc tap, host-verified guide probe, |
| 3284143b45 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(server): slow terminal clients no longer queue unbounded output (#18429) |
| 329a84e433 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_engine_acp-kill-oracle: P2-B ACP: a test-only hook forces exit -> observe -> kill -> reap, so the leader |
| 32b49af536 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | security(desktop,cua-win): close Release SHA256 Authenticode bypass, trailing-dot/IPv6 SSRF, and weak signatur |
| 32c1f98a02 | 2026-03-28 | CODE | REF service-manager-shell-environment #96 |  | coordinator | Fix Linux desktop Codex CLI detection at startup (#1100) |
| 32cb545600 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2(screen,cua,host): extract goat2-screen and goat2-cua workspace crates (Wave 3A) |
| 32d17d3db5 | 2026-07-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | Add adaptive split-view layout for iPad/mobile workspace (#3514) |
| 32d89806d7 | 2026-03-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | Extract desktop update state helpers and improve update UX |
| 32d8f8f0d0 | 2026-10-20 | CODE | REJECT:test-only |  | goat-si_goat_05 | test(server): prune low-value tests in orchestration-v2 (second pass) (#22599) |
| 32e7844837 | 2026-07-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | Fix mobile legend anchor under automatic iOS insets (#3684) |
| 32e81a8ce7 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | thread_actions tests: snooze wake timing waits until the clock is past the previous step millisecond instead o |
| 32e926d662 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(goat-bot): failed messages can be discarded, and expired uploads ask to re-attach (#2514) |
| 32f3c37aea | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(browser,desktop,voice): harden headless redaction/eval timeout, wire BD-210 popup isolation, and abort web |
| 32fe80d164 | 2026-03-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | Fix terminal focus on toggle, clean up orphaned terminal state, and revoke optimistic message blob URLs on unm |
| 33291ddc41 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(host,web,desktop): harden CSS allowlist sanitizer, speech bridge/relay races, and settings.write gate |
| 3332dd545e | 2026-12-01 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | goat2_memory_files: lane MEM M1: lane brief and v1 memory research notes (docs only, no review per PART1 rule  |
| 333e80a6a3 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_mem_2315_bekko_onnx_runtime_and_wiring: landed by warm desk (MT18 queue; approved 6d686ef014) (squash of |
| 334aab5c6c | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | chore(chase): squash U27 Codex sessions, models and requests (1/2) |
| 336e5d8226 | 2026-11-29 | CODE | COVERED linux-tcp-send-buffer-autotune | cluster member, not cited | coordinator | fix(host): bound each connection kernel send buffer to 256 KiB (set on the listening socket, inherited by acce |
| 337056afde | 2026-11-21 | CODE | REJECT:test-only |  | goat-si_goat_05 | test(ssh): keep bounded probe logs under the file-size limit on Linux |
| 3384000a5d | 2026-11-12 | CODE | REJECT:ui-only |  | goat-si_goat_05 | fix(web): the bot chat keeps the reader's place on New, the pill and toggles (#3050) |
| 3399703d07 | 2026-10-25 | CODE | NEW linux-display-discovery-crosses-session #91 |  | coordinator | fix(server): a Linux server given a Wayland session never takes another session's X display (#1584) |
| 33a28d07fb | 2026-11-15 | CODE | REJECT:test-only |  | goat-si_goat_05 | test(mobile): translation catalogs match the strings the app renders |
| 33b0bbf675 | 2026-11-03 | CODE | REJECT:test-only |  | goat-si_goat_05 | test(server): exercise client runtime sessions in soak |
| 33b265d0eb | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(desktop): log trim cleans up only its own unique temp file; rotation stops when an oversized file can be n |
| 33b650a5b3 | 2026-08-26 | CODE | REJECT:release-ci |  | goat-si_goat_05 | feat(ci): download macOS preview DMGs without signing in (#8243) |
| 33c1fbc148 | 2026-11-10 | CODE | REJECT:windows-only |  | goat-si_goat_05 | perf(ssh): a Windows launch starts its server and waits for its listener in one PowerShell |
| 33cbc8ddca | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | fix(web,i18n): wrap remaining web UI strings and complete 9-locale parity |
| 33db3da398 | 2026-12-05 | CODE | REJECT:inferred without observed platform evidence | macos-st-dev-not-unique-mount | coordinator | Scan ACP package inventory safely on macOS |
| 33e219bf90 | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_05 | docs(memory): record the WP1 build, review and CI outcome |
| 3412097bff | 2026-09-24 | CODE | REJECT:product-feature |  | goat-si_goat_05 | feat(server): show and redeem Claude banked resets (#13118) |
| 3417bc3856 | 2026-10-14 | CODE | REJECT:inferred without observed platform evidence | macos-apfs-clone-can-copy | coordinator | fix(server): service updates no longer fail on full disks or large databases (#19311) |
| 341b3aabaf | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | web(hosted): wire live Google web OAuth exchange and Noise_IK E2EE HostClient transport (M6-LIVE) |
| 341f088678 | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_05 | goat2_fleet_ui: R-E slice B: this device's fleet feed: persisted device id (v1 environment-id) + v1 environmen |
| 3422fe4552 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_05 | goat2_w6_bot_ux_paste_polish: TS-only W6 Track E: mobile GoatBotComposer image paste joins the draft through t |
| 34252d8ac4 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_05 | goat2_p4_fleet_host_fields_relay: fleet Q17.3: rolling 24-hour Pen relay DATA bytes for this host's bound peer |
| 342f2ef2b3 | 2026-11-17 | CODE | REJECT:inferred without observed platform evidence | appimage-mount-path-compile-cache-growth | coordinator | fix(server): AppImage launches delete the legacy versioned compile-cache folders |
| 34322f01e4 | 2026-11-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(bot): show what done means for bot work (#3798) |
| 343db2c328 | 2026-09-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(web): reorganize settings pages (#9354) |
| 344213eec7 | 2026-10-15 | CODE | REJECT:inferred without observed platform evidence | posix-backslash-valid-filename | coordinator | fix(web): preserve picker paths and check file readability |
| 3448e01788 | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | perf(web): SnapShot settings compile with the React Compiler (#20514) |
| 346173b81c | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_cl_0525_clone_repository_flow: clone repository flow slice 1 (host only: WS project clone contracts + cl |
| 34742d7a61 | 2026-10-25 | CODE | REJECT:inferred without observed platform evidence | macos-tcc-computer-use-grants | coordinator | fix(server,desktop,web): say which macOS grant keeps agents from computer use (#1412) |
| 348162ce94 | 2026-11-14 | CODE | REJECT:repo-specific |  | goat-si_goat_06 | fix(pen): the real-ssh jump case puts ProxyJump first, a route that skips the host key check is refused, and a |
| 34855c91f9 | 2026-11-03 | CODE | REJECT:product-feature |  | goat-si_goat_06 | fix(server): full access refuses every common terminal and launch_app URL handoffs (#2490) |
| 348888a767 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(server): skip local Codex binaries missing codex-code-mode-host (#19154) |
| 348d029c91 | 2026-11-18 | DOCS | REJECT:repo-specific |  | goat-si_goat_06 | records(P1): #3660 integrated pass, mobile results on e04442e66c |
| 34984881d4 | 2026-10-29 | CODE | REJECT:release-ci |  | goat-si_goat_06 | chore(computer-use): pin Cua Driver 0.38.0-goat.10 (#2168) |
| 34a0fcf396 | 2026-12-06 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | goat2_chat_media_parity: docs-only: record landed S4b-host/S3 squash SHAs and green Linux post-merge check (S6 |
| 34b09ed311 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | coding UI (P5-U slice 1): v1 thread row menu, snooze menu and custom snooze dialog on the thread sidebar |
| 34bb18c8cf | 2026-05-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(marketing): Made marketing site less cringe (#2681) |
| 34ec8a86fb | 2026-05-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | [codex] add configurable automatic git fetch interval (#2605) |
| 34f458ac8b | 2026-12-05 | CODE | REJECT:product-feature |  | goat-si_goat_06 | goat2_p10_anon_gate: review r1 fixes: goat2-pen logout with no socket answering leaves signout.pending (Reques |
| 34f7270264 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(hub): attach to Nightly app server and keep host_status encodable (#1827, #1828) (#1834) |
| 34f7839989 | 2026-12-05 | CODE | COVERED macos-fsevents-watch-set-restart | cluster member, not cited | coordinator | fix(forge): harden live VCS status watcher retries, batch macOS FSEvents, and deflake broadcaster + forge_wiri |
| 350d99869a | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | chore(chase): follow t3code main through cefb544af3 (#2533) |
| 352abb67bd | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_pen2_server: ship the Pen 2 node goat2-pen beside goat2-host in every server archive |
| 353d8c55d8 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(server): refuse to share a T3 home with an older background service (#19715) |
| 3555c0c801 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | perf(server): the No project folder scan reads this server's threads once |
| 3555d5a2e5 | 2026-12-03 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | forge helper: lower priority after spawn instead of in pre_exec (posix_spawn path on macOS) |
| 35603625cf | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec s23: goat2-host spawns under spawn_guard: Pen supervisor child, shell-environment probe (s |
| 3563d6af97 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | desktop(cua): classify real host target_<hex>/window:<id> vs browser UUID targets |
| 356f01d5f9 | 2026-12-07 | CODE | REJECT:release-ci |  | goat-si_goat_06 | ci(release): cross-build win-arm64 host binaries on lidge (#4170) |
| 3570928363 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(server): worktree tools judge GOAT ownership by the same path rule as the delete prompt |
| 357d3c2ee7 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_bot_watchdog_work_s3b: W3-Watchdog-Work S3b: bot work ledger (maxLanes FIFO, 24h STOPPED_AGAIN, JOINED_N |
| 35822884d1 | 2026-04-26 | CODE | COVERED-NOT-CITED kill-hits-one-pid-or-the-whole-tree | cluster member, not cited | coordinator | Stop OpenCode refresh from leaking serve processes |
| 359b30ebb7 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(mobile): compare iOS chip sources by UTF-16 |
| 35a737b2dc | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | records(K5-review): the fresh review of 18c6644ea8, verbatim |
| 35b8e28954 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(server): screen cell rows say what the cell did, with an outcome subtitle (#2141) |
| 35b97310d9 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(server): sync managed SSH workspaces and fetch branches |
| 35bd52dd90 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat2/goat2_parity_rg1b2-abb15bece6e0bcfd ( |
| 35d5313f36 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_screen_relay_on: P3-S relay on for GOAT 2 Dev on macOS by default (GOAT2_SCREEN_RELAY=0 off switch), hos |
| 35e2b0f756 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_neon_w8_skills_carry: W8-2: composer @/$/slash trigger search & globalSkillsFeed parity; in-thread revie |
| 35e79ee0bc | 2026-12-04 | CODE | REJECT:test-only |  | goat-si_goat_06 | no-pre-exec FF 3/4: the screen cell priority test runs on macOS too |
| 361f91af41 | 2026-12-03 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | goat2_backlog_audit_1203: docs-only: backlog audit P0-P5 + tonight's unlanded lanes (coordinator, sol) (squash |
| 3621f4fe4b | 2026-12-04 | CODE | NEW macos-fd-duplication-floor-soft-limit #92 |  | coordinator | no-pre-exec carrier R1 P2s: launcher refuses a mapped policy object over MAX rounded to a page; limits fd test |
| 3625a0fb94 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(cua): switch computer use private mode off for now (#1695) |
| 362b3215a7 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | security(web,ci): harden hosted deploy workflow, CSP pinning, pen transport, and runtime gates (Wave 9 P1-5/6/ |
| 363fc594f1 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | refactor(ssh): move three blocks out of files at their code budget |
| 364f5084d7 | 2026-10-15 | CODE | REJECT:windows-only |  | goat-si_goat_06 | fix(server): Windows Codex install uses system tar and retries rename (#18523) |
| 3653cb22ff | 2026-09-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(desktop): address the browser import review left over from the stack (#9516) |
| 3662bd095a | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(shared): computer use excludes NordPass, Proton Pass and 1Password for Safari (#1633) |
| 36668dbe4f | 2026-09-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(desktop): share macOS permission onboarding (#11289) |
| 3674396ad1 | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | chore(chase): squash U44 desktop shell, native IPC and file actions (2/2) |
| 36854f1447 | 2026-11-18 | CODE | NEW sqlite-wal-symlink-realpath #88 |  | coordinator | fix(server): an update backs up a symlinked database's -wal and -shm from beside its real file |
| 368b2c84a2 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | docs(agents): name GOAT tools by their listed canonical names (#941) |
| 36937b581d | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_pen2: R-A slice 5: addrs follow-ups: the view is what a node published (saved list only when the view sh |
| 3697644915 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | ci: run typecheck inside the Build job (#19633) |
| 369826946a | 2026-10-19 | CODE | REJECT:windows-only |  | goat-si_goat_06 | fix(desktop): retry a timed-out Windows update signature check once (#21273) |
| 36ab02f53e | 2026-12-04 | CODE | REJECT:windows-only |  | goat-si_goat_06 | goat2_win_join: GOAT 2 builds for Windows (host compile errors, v1 alias resolution, forge-helper build, NSIS  |
| 36b38fef14 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(web): turning computer use on proves capture and the tree on a Windows host (#1522) |
| 36d1e2fec5 | 2026-10-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | refactor(web): proposed-plan follow-ups and implement-in-new-thread live in their own hooks (#23091) |
| 36d41ffa5e | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(clients): present local composer commands as sends |
| 36f91c4568 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(ssh): reconnecting keeps the remote server and its agents running (#19432) |
| 3700f124d4 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | docs(chase): record U14 port and verification |
| 37073207dd | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | docs(devlog): record goat CI speedup unit |
| 3708471a45 | 2026-12-04 | CODE | REJECT:inferred without observed platform evidence | linux-inotify-watch-limit-fallback | coordinator | goat2_git_live_refresh: Slice 4 R2 fixes (Git-aware noisy-dir policy, Linux watch pruning + overflow/failure f |
| 370e0bda92 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_desktop_permguide: G6 S10 (G36 desktop half): GOAT 1 macOS permission guide window lifted (MacPermission |
| 37352bef64 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | worktree removal: bound the managed record retirement; devlog |
| 373684da20 | 2026-10-24 | CODE | REJECT:inferred mechanism without observed OS evidence | gnome-wayland-driver-guard | coordinator | fix(server): Linux readiness judges the session as the helper does, so GNOME 50 on Wayland is never probed |
| 3738373aa5 | 2026-03-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(server): use waitForPush in terminal event broadcast test to prevent flaky failure (#606) |
| 3745c7243f | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | refactor(server): memory hub admin, source reads and hub writes move into store/ (#844) |
| 37464b2507 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | chore(computer-use): pin Cua Driver 0.38.0-goat.6 (#2045) |
| 3752c3e35d | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | docs(chase): #3519 integrated pass: owed real-client lines by surface, what needs a person or an account, and  |
| 3755b4970f | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | perf(server): skip idle port discovery on Linux and macOS (#20975) |
| 376aeaf7fe | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(auth): decode non-secret entitlement tier/quotas, avoid false waitlist, and pass expiresIn/interval + reco |
| 3772fa127c | 2026-05-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat: Hosted Frontend, Tailscale Integration & SSH Lancher (#2361) |
| 377d21211a | 2026-02-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | Revert "light mode (#4)" |
| 3795dbb017 | 2026-07-20 | CODE | REJECT:windows-only |  | goat-si_goat_06 | fix(server): resolve Claude SDK executable path on Windows npm installs (#3740) |
| 37a8e38625 | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(release): stable builds finalize and assemble with latest*.yml manifests (#741) |
| 37b771cdfc | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | docs(memory): re-anchor WP4 plan on final WP3 services |
| 37b816beb6 | 2026-12-04 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | cua: pass explicit --overlay-fd without pre_exec for GOAT 2 helpers |
| 37d4907e63 | 2026-11-07 | CODE | REJECT:windows-only |  | goat-si_goat_06 | wip(ssh): Windows SSH clients prefer and move to the desktop app server |
| 37d6e44c76 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s18_core: macOS CLOEXEC spawn leak slice 18: goat2-host-core sandbox status pipe, project  |
| 37e136bd03 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(server): isolate provider memory reads in bounded snapshots |
| 37f129f36e | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_n10_1530_nightly_import: offer one-time and Settings import from GOAT 2 (Dev) for settings, provider ins |
| 37f4f06fc7 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_p2_installer_keepalive: headless installer keepalive: keepalive.install.lock serializes installs into on |
| 380bba368a | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(desktop): stop unsolicited Messages code autofill (#19118) |
| 38149b6803 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_06 | goat2_win_store_identity: refuse every unreadable identity, trust ids only on local NTFS/ReFS, surface the dat |
| 3819eb367a | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(desktop): saved connections survive the Beta rename on macOS and Linux (#20907) |
| 3826754522 | 2026-12-04 | CODE | REF systemctl-user-needs-runtime-dir #97 |  | coordinator | auto-update: fix review P1s - admission hold (Scheduler::hold_new_runs) closed before any replacement and idle |
| 3838314d84 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | refactor(server): name the command thread module commandThreadId.ts like the other lanes |
| 38571328a4 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(desktop): T3 Code can be your default web browser on macOS (#17587) |
| 3857496bb1 | 2026-12-04 | DUP | DUP | 13ced0c6b3 | patch-id | goat2_lidge_submodule_stop: Stop during worktree preparation kills a running submodule update |
| 3862b95fd3 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s33_parity_runners: macOS CLOEXEC spawn leak slice 33: goat2-parity goat2_runner host spaw |
| 38969148a2 | 2026-09-30 | CODE | REJECT:test-only |  | goat-si_goat_06 | test(desktop): Keep WSL busy-runtime fixtures visible when sh is bash (#14351) |
| 38bb9d847a | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(live-view): S2 host browser live frames, CUA no-wildcard tightening, and GOAT2_MOBILE_LIVE_VIEW switch |
| 38c2ba358e | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_pr_composer: web: PR mentions keep listed PRs when the exact lookup fails, show the host cause, search a |
| 38cd6a7ce6 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(pen): Pen runs on Windows (#2818) |
| 38d6cf2e91 | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | chore(chase): squash U54 composer drafts, queued edits and uploads (2/4) |
| 38d7cf9248 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | chore(chase): next3 K5 plan (Claude adapter, C4) |
| 38e9012b75 | 2026-11-20 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | docs(chase): record U49 r3 progress and ownership |
| 38f20887b6 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_pen_device_refused: P1-01.5 Pen contract v1.8: a phone that asks and is not named by its host-vouched re |
| 39085494c6 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | t31 goat2_timeline_media_fix@81171a42aa1 |
| 3912b233d6 | 2026-11-19 | DUP | DUP | 17d01fc01b | patch-id | fix(server): host sleep no longer times out an Antigravity turn (#39395) |
| 391c9dfb2d | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(desktop): track title bar overlay support |
| 393a9f8950 | 2026-10-19 | CODE | REJECT:product-feature |  | goat-si_goat_06 | fix(grok): a Homebrew-installed Grok updates through brew and is compared against the cask (#18772) |
| 393f730d96 | 2026-12-07 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | docs(design): Pen LAN connections off by default (plan, lane R) |
| 393ff9476d | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(desktop): upgrades from pre-#127 builds keep their saved connections; freeze the remaining T3 identities ( |
| 39449e53e3 | 2026-09-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(desktop): import browser cookies into a profile (#7255) |
| 395201feea | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | P5-P projects host finish: title-only create, force-delete cascade, runOnSettle & runAsCheck, graceful project |
| 3967e442af | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(mobile): keep originWhitelist=['*'] so all WebView navigations hit fail-closed gate (Round 2) |
| 3971402e59 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | GOAT 2: clean start |
| 39ad93ee0f | 2026-11-10 | CODE | REJECT:windows-only |  | goat-si_goat_06 | perf(ssh): a Windows launch checks listener ownership with netstat before PowerShell (#2792) |
| 39b1ca9088 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(mobile): iOS builds no longer fail on Xcode 27.2 (#19037) |
| 39c71a0394 | 2026-03-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | Redesign marketing site with Astro (#187) |
| 39fa76dd06 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | cxc/diagnostics-strays-failclosed-and-storage-bounds: fail-closed truncated ps scan (P1-6), bounded consent ti |
| 3a01772e6f | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2(usage): surface secret-free quiet-provider diagnostic reasons across contracts, engines, host, usage-mod |
| 3a1ccae701 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(server): computer use refuses a driver that answers about another display (#1372) |
| 3a2b1e8036 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(computer-use): macOS input is read back, key names resolve, and window cursor moves work (#1867) |
| 3a43047102 | 2026-02-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | Sync diff renderer theme with app theme changes |
| 3a4f851596 | 2026-11-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(web): restore complete valid theme selection |
| 3a80980db0 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(desktop): an idle computer use helper that passed its check reads as ready (#1363) |
| 3a80e4a027 | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | docs(readme): upgrade GOAT 2 README with hero/architecture SVGs, migration notice, and Nightly quick start |
| 3aa8b1f787 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(git): selected-file commits work through symlinked subdirectories (#35278) |
| 3acd73fc62 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_df3_workspace_write_minimum: P0, workspace_write_file is bound to the thread and machine |
| 3adc04dd66 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_pen2: R-A slice 4: Pen 2 addrs record (owner decision ffe80fe4: stable addresses only, Tailscale + GOAT2 |
| 3adf82f725 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_updater_parity: light-check fix: admission reopens only on the updater's confirmed end |
| 3ae7c26648 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | goat2_part_hot_done_docs: docs-only: PART_HOT done: PART_HOT/PART_HOT_W2 landing SHAs per wave and W2 lane, 41 |
| 3b07702246 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_phone_perm_bounds: P1 phone permission bounds: bounded PhoneHello.scopes and Phones.phones JSON Schema m |
| 3b2203186d | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(scripts): computer use eval scores GOAT, Codex and Aside from observed results (#2078) |
| 3b230eec63 | 2026-11-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(goat-bot): start named bot work from signed webhooks (#3795) |
| 3b2d0af9ae | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_ts_p3_cursor_parity: TS-only Part 3 done condition #2: one agent cursor (GOAT 1 helper arrow #4585FF 15x |
| 3b47e9f8bc | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | chore(cua): pin cua-driver-rs 0.73.1-goat.3 -> 0.73.1-goat.4 (e1d41030b95b, run 47637430345) |
| 3b4a41f368 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | Keep terminal UI arguments out of herdr-core and give Codex the thread's runtime mode |
| 3b58c0548f | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | refactor(server): move the Codex release, startup check and error definitions out of CodexInstallation.ts |
| 3b5901123a | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | wip: subtask state at handoff to macbookpro2 (unreviewed, incomplete) |
| 3b5d476eb6 | 2026-08-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(desktop): stop overwriting a custom dock icon on launch (#7125) |
| 3b6d6b403c | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | docs(chase): record U06 review round one receipts |
| 3b883a880a | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(web): neutral approval, full access, restore banner and Stop controls (#4184) |
| 3b889c023a | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | P3-B browser full view: the tab row starts after the traffic lights and the title bar controls when the sideba |
| 3b98fe3548 | 2026-04-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | `effect-codex-app-server` (#1942) |
| 3bac67030b | 2026-02-09 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | Add agent guide and Claude symlink |
| 3bb89ea5f1 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(server): every full access run uses apps without approval, whatever started it (#1649) |
| 3bc7c5c104 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(memory): coordinate provider memory import through durable ports |
| 3bce731e7e | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_neon_fix_composer_v1_two_row: fix(web): restore GOAT 1 two-row composer with 1-line auto-growing editor  |
| 3bcf86d82e | 2026-12-05 | DOCS | NEW macos-disclaimed-executable-external-volume-hang #94 |  | coordinator | goat2_p0_cua_privacy_docs_land: lane doc: P0-01.7 landed (99e1ed3ffeb, 69725d60164); TCC disclaim hang is the  |
| 3be0fe32d5 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(server): headless servers update themselves on their channel with staged rollout (#499) |
| 3c4e7b5692 | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(memory): check imported Codex memories for updates (#3838) |
| 3c54b2953a | 2026-11-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | Deploy apps/marketing from cef833099265857002c0b95748ec476906d84bf3 |
| 3c60d20898 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | P10: harden gateway and entitlement seams |
| 3c798992db | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(web,updates): scope fleet updater selection/apply per tab and enforce Hub-first guard |
| 3c79b2e6b6 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(cua): enforce server-side screenshot pixel redaction and fail-closed privacy guards |
| 3cb1e17ffb | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(desktop): computer use helper checks its driver against the running helper (#1213) |
| 3cde99b259 | 2026-08-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(web): hide provider Update toast action while an update is running (#6544) |
| 3d16207fcb | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_ts_p6_i18n_sweep_s3: goat2_ts_p6_i18n_sweep gate + S3: TS-only: hard-coded UI text gate (scripts/lib/web |
| 3d17862e58 | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | refactor(server): one module per service instead of Services/ and Layers/ folders (#16295) |
| 3d32797f6f | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | fix(web): unify activity logs and composer banners (#8693) |
| 3d34e80d30 | 2026-11-09 | DOCS | REJECT:repo-specific |  | goat-si_goat_06 | docs: run dev servers in a kept terminal session, since nohup jobs die with the tool command (#2748) |
| 3d36ff956d | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_p0_fleet_host_down: P0: MachineState::GoatOff for Pen-online unlinked peers whose GOAT host is down (rea |
| 3d3ae29133 | 2026-11-29 | CODE | REJECT:refactor |  | goat-si_goat_06 | fix(host): the staging-folder ACL step is a named function instead of an immediately called closure (clippy::r |
| 3d4a2138e1 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_sidebar_busy_children: web sidebar + phone list: a thread whose own turn ended while its subagents / del |
| 3d553331cc | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(contracts): define memory identities and canonical codecs |
| 3d9b08b979 | 2026-10-18 | CODE | REJECT:product-feature |  | goat-si_goat_06 | feat(scripts): one-step install for a server-only GOAT with pairing links (#365) |
| 3da19bf197 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | feat(contracts): Part 3 first slice: right-panel kinds, agent cursor snapshot (fx/fy point), screen_run result |
| 3da7bba7b8 | 2026-12-05 | CODE | NEW macos-glibc-malloc-trim-link #94 |  | coordinator | RSS probes: trim through goat2_host_kit::heap (macOS link fix: no direct malloc_trim) |
| 3dc13308c0 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_ts_web_perf: TS-only Q5 slice 3b: with 10,000 cards changing 500 a second (mesh-30) the sidebar rebuilds |
| 3de2b24d21 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2_l3_s3_batch_marker: landed by warm desk (MT18 queue; approved ab06ced0a8) (squash of goat2_l3_s3_batch_m |
| 3e01c4bc57 | 2026-06-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | Migrate desktop auth to Clerk bridge (#3092) |
| 3e0499ce6c | 2026-11-28 | CODE | REJECT:inferred mechanism without observed OS evidence | macos-deep-link-no-activate | coordinator | fix(web,desktop): bring over upstream T3 web and desktop fixes through 16858030aab (#4008) |
| 3e0b75e593 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_06 | cua: startup phase test fires the call deadline only after the fake proves its phase |
| 3e11366acc | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | goat2: lift safe screen cell row formatting |
| 3e4ca8947a | 2026-12-01 | CODE | REJECT:repo-specific |  | goat-si_goat_06 | R-L2 S9b: update stopped services only after host absence check |
| 3e56b0fb16 | 2026-12-06 | CODE | COVERED-NOT-CITED orphan-child-inherited-pipe-holds-eof | cluster member, not cited | coordinator | security(checkpoint,slack): disable git hooks/fsmonitor, bound stderr drain, and redact Slack delivery error c |
| 3e72b0a26f | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | docs(memory): align WP3 relay ownership and sync error channels with WP4 |
| 3e75fd8f44 | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_06 | fix(windows): let the workspace test targets build on Windows (WA2) |
| 3e7619f58c | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_06 | pr-assets: #3397 mobile-4e096af-a1-language-ko.png, mobile-4e096af-a1-search-empty-ko.png, mobile-4e096af-a1-s |
| 3e90f35f90 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | wip(web): BranchToolbar lift closure complete (v1-lift 1120 lifted / 0 problems) and 13 seams (git actions, au |
| 3e963b6981 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_06 | chore(cua): pin goat-cu cua-driver-rs-v0.73.1-goat.1 (#4102) |
| 3e9734aa33 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | docs(chase): next2 lane N4 record (worktree restore and storage cleanup), READY at 957cea501d |
| 3ea0b1b9c7 | 2026-11-11 | CODE | REJECT:inferred without OS reproduction | osascript-argument-size-limit | coordinator | feat(server): Slack and iMessage replies turn Markdown tables into lists (#2867) |
| 3ecbd98ce3 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_computer_use: P3-U slice 3a: computer use approvals (Allow once / Always allow / Deny per thread+app, ow |
| 3ecea04f19 | 2026-11-17 | CODE | REJECT:release-ci |  | goat-si_goat_07 | chore(chase): upstream catch-up cycle 261114, second PR (remaining #3176 ports) (#3519) |
| 3edd552079 | 2026-11-17 | DOCS | NEW ubuntu-apparmor-userns-unshare-denied #95 |  | coordinator | records(next2-X1): goat#3646 cause, coordinator answer, probe, goat#3493 |
| 3edd9a1ce4 | 2026-10-12 | CODE | REF symlinked-parent-new-file-guard-bypass #96 |  | coordinator | fix(server): resolve Antigravity client file paths through the nearest existing ancestor |
| 3ee2e1011d | 2026-02-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | effect native open service |
| 3f0268f929 | 2026-12-03 | CODE | REJECT:refactor |  | goat-si_goat_07 | fleet updater: keep the goat2-host facade shrinking (ratchet goat2-host-src-lines) |
| 3f0289398c | 2026-11-10 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | perf(ssh): a fresh own-version launch asks its pinned candidate runner version, own and live in one start (#27 |
| 3f07298de8 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(cua): bind a Space approval to its execution ticket |
| 3f0cb73e11 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2: harden clone destination policy and cleanup |
| 3f0eab2619 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | records(chase): N9b part 3, O23 review P3 items, tightened live check (49c834520a) |
| 3f19300b96 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | Lift pinned Ghostty terminal renderer and assets into GOAT 2 |
| 3f1d5bf7d2 | 2026-12-05 | CODE | COVERED macos-fsevents-startup-race | cluster member, not cited | coordinator | goat2_deflake_vcs_live_tests: goat2_deflake_vcs_live_tests: host-forge vcs_broadcaster clean_repo_local_replay |
| 3f27edce7d | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(theme): support scoped environment styling |
| 3f38990e76 | 2026-12-01 | CODE | REJECT:test-only |  | goat-si_goat_07 | goat2_worktree_inboxflake: P5-W: inbox_frames project test names the state after the delete (lane G flake on p |
| 3f3cf2e682 | 2026-12-07 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | docs(windows): landmine audit of all 112 fuck-powershell cases (#4159) |
| 3f41d54d70 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | Localize updater diagnostics and refine native copy |
| 3f468101d5 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(web): add Settings Account page, J0 sign-in step, and RailAccountMenu i18n/token polish (UX-P10-ACCOUNT) |
| 3f4a5f0ed4 | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_07 | fix(windows): detect and update provider CLIs on Windows (#4150) |
| 3f5af3a08b | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | docs(devlog): record the preparation-orphans fork area under #3621 |
| 3f5e23e29d | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_deskA_mobile_live_view: goat2_mobile_live_view S2@c363354ba81 + S4-browser@4b201286ed0 + S3/S4-CUA@02a8f |
| 3f99fde5c5 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | records(10.028, next3-plan): next3 card, plan and the 21:08:21 ruling |
| 3f9bf17eff | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | chore(chase): squash U46 ACP registry, sessions and provider failures |
| 3fb03d940b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | probe only (never merge): goat2_p10_update_hybrid release builds, ABI floors and update tests on every release |
| 3fbd02c6cf | 2026-02-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | alright |
| 3fbf84fcdf | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(cua): computer use rows show the app they acted on |
| 3fc4c50205 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | docs(skills,catalog,instructions): sync browser, phone-use, CUA, and code-mode skills with live runtimes |
| 3fc4fffd5f | 2026-12-06 | CODE | REJECT:test-only |  | goat-si_goat_07 | fix(web): stabilize 4 Chromium browser tests on Linux CI (providerComposers select-all, AgentTranscript follow |
| 3fd9851e61 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): Antigravity writes stay in the workspace and launcher rollback respects the owner lock (#108) |
| 3ff2e3a20f | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | paper part9: Library Files (C4), thread opened from Inbox with approval dock (B6), iPad/unfolded with left tab |
| 3ffedba177 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_contracts_c56: C5-6 ChildCounts needsYou/failed/done (wire-only, stripped; running/total keep parent-log |
| 4010e0de23 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(usage): count shared Windows and WSL transcripts once |
| 4015c4297a | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | web,desktop: fix #156/#157 P0/P1 audit findings across Inbox, Usage, Pulls, Routines, Fleet & IME |
| 4019d379ba | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_cq_1240_remote_mention_machine: an @-mentioned remote thread keeps its machine end to end |
| 40223def63 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(pen): count relay traffic per member and relay, shown in pen ls and the dashboard (#3080) |
| 4032f37f3c | 2026-11-01 | CODE | REJECT:release-ci |  | goat-si_goat_07 | chore(chase): follow t3code main through 79f1fadfc6 (#2344) |
| 4039d6c116 | 2026-11-30 | CODE | REF tcc-orphan-becomes-responsible-process #97 |  | coordinator | goat2_computer_use: P3-U slice 2a: computer use counts the driver's TCC grants only for a validly signed GOAT  |
| 4040146bbf | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(desktop): exclude unrelated VPN addresses from Tailscale pairing (#15753) |
| 405fbd4426 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_files: P3-F Files viewer (S14): the Files tab opens files in v1's FilePreviewPanel (Markdown, source, la |
| 4088b7ac3c | 2026-03-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(desktop): use filesystem-friendly userData directory name (#607) |
| 408ff8ae9b | 2026-09-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix: detect installed editors outside PATH (#12439) |
| 4095a0481f | 2026-11-23 | DUP | DUP | 012193c1f4 | patch-id | fix(server): steering an Antigravity turn no longer stops its subagents (#39165) |
| 4095c2705f | 2026-10-24 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | pr-assets: #1335 linux-screen-with-other-app.png, linux-fixture-screenshot.png |
| 40986a1d99 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | desktop(cua): fix quit lifecycle, real screen-resume wire shape, and pause-hold resilience |
| 409ab97278 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(server): provider CLIs open URLs in their thread's browser preview (#1869) |
| 409ff90a14 | 2026-04-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | Nightly release channel (#2012) |
| 40a1384379 | 2026-11-08 | CODE | REJECT:windows-only |  | goat-si_goat_07 | fix(ssh): retry the Windows runtime publish while antivirus holds the new goat.exe |
| 40a3dadbaa | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | goat2_renningg_credit_survey: docs-only: renningg forward attribution trailer (65864e8f33e left it unparseable |
| 40e24c2f99 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(device): opt-in blockSensitiveApps (default false) + Toss iOS preset, physical iOS open/screenshot routin |
| 40fbcef60b | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | ci(marketing): publish a noindex preview of the site to a gh-pages branch from dev (#1627) |
| 411e4dd2b2 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s22_assets: macOS CLOEXEC spawn leak slices 12-15 + 22 in one squash (carries s15_sdk@34f1 |
| 412e2d0130 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(memory): retain tombstones across catalog absence |
| 41398ecfb2 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_mcp_parity_t3: MCP parity with GOAT 1: any thread reads, status-checks, waits on (as an observer) and di |
| 414c8a4a37 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_b2_stream_perf_ckpt_safety_palette_rebased: B2 stream perf, checkpoint safety, palette (rebased); confli |
| 4150381f75 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_n3_1520_cua_audit_rotate: computer-use audit fails closed on rotation, prune and sync errors (CORE-CUA-A |
| 41719437fa | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | wip(web): wp7 thread timeline from v1 — MessagesTimeline, message rows and ChatMarkdown lifted with their clos |
| 41862c3967 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_hot_w2_ports: W2-ports: shared MCP model and router/core helpers (part 1), WsHost/McpHost and the WsHost |
| 41879b8715 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2(host,pen): fix gateway webhook security order, connect CLI flags, and Pen entitlement wiring |
| 419425286b | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(connection): retry fast after wake, re-check blocked local proxies, and cancel attempts on suspend (#401) |
| 41b513d99a | 2026-10-20 | CODE | REJECT:refactor |  | goat-si_goat_07 | revert: "fix(desktop): saved connections survive the Beta rename on macOS and Linux" (#20907) (#22219) |
| 41c4604809 | 2026-11-10 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(server,web): import Codex threads from thread history (#2803) |
| 41cce503b7 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_files: P3-F host files module + Files tab: v1 WorkspaceEntries.list port with in-process git ignore answ |
| 41ce72713d | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(desktop): stop Computer Use from the tray menu (#1882) |
| 41fce9ea17 | 2026-10-20 | CODE | COVERED-NOT-CITED systemd-service-stop-kills-detached-child | cluster member, not cited | coordinator | fix(server): `t3 update` and `t3 service restart` run from inside T3 no longer leave the service stopped (#143 |
| 420eabc0e0 | 2026-11-30 | CODE | COVERED-NOT-CITED kill-hits-one-pid-or-the-whole-tree | cluster member, not cited | coordinator | goat2_screen_run_1c: P3-S slice 1c fix-forward: no ScreenCell row after run.finished (ownership recheck under  |
| 420fd76f60 | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(connections): balance new threads across connected machines (#9895) |
| 4217d17fcc | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(dev): worktree dev state is private, and dev and tests refuse an unsupported Node (#1664) |
| 4219065a36 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(mobile): resolve pool address through Tailscale |
| 42289688f8 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): validate memory guard check phase |
| 4242a168fa | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_deskA_t31a_runtime_update_ocx_pinned: goat2_runtime_update_ocx_pinned + goat2_runtime_update_shadowed_co |
| 4266fcf6cf | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | chore(cua): pin cua-driver-rs 0.73.1-goat.2 -> 0.73.1-goat.3 (6030bf0bd39c, run 47618958649) |
| 42742cc66b | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(cua): close R2 P1 #2 (cancel-safe shutdown fence, transport-loss guard, Reaping/GroupLingering liveness, F |
| 427e7830c2 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): computer use survives a dropped lease stream and reconnects (#1862) |
| 42821543ef | 2026-12-01 | CODE | REJECT:test-only |  | goat-si_goat_07 | goat2_worktree_racytest: P5-W: racy snapshot test made deterministic (file dated back before indexing). Light  |
| 4292720fd9 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(devices): report agent tool startup failures (#18502) |
| 42a0ea23ca | 2026-12-04 | DOCS | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | no-pre-exec FF: backlog entry: exec-line protocol, start tracking, the macOS fd-creation gap rated P1 by revie |
| 42a50ce934 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | no-pre-exec R3-c: LaunchStatus moves to goat2-sandbox, the launch tests to tests/sandbox_launch.rs (goat2-host |
| 42aaf8d408 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(screen): agents drive browser tabs and desktop apps from one bounded script cell (#1788) |
| 42bf8633ce | 2026-11-18 | CODE | REJECT:release-ci |  | goat-si_goat_07 | chore(chase): upstream catch-up cycle 261114, third PR (#3660) |
| 42bfc7e5c3 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(ssh): prevent stale reclaimers from deleting live runner locks |
| 42d41c576f | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(memory): preserve legacy ceiling during encoding |
| 42d47691fd | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_coding_ui2_disk_usage: P5-U2 Settings > Storage Disk usage (v1 DiskUsageSettings, one recorded condition |
| 42de58ac2b | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | docs: lane goat2_perf_host_memory verdicts (PERF-P0-01/02/03) |
| 42e11c4b23 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(mcp): agents see every argument description, worked examples for common paths, and goat_eval reaches keys |
| 42e5be36a2 | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): each Antigravity Google sign-in stays in its own instance (#39485) |
| 42f1f9a5ce | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(web): the browser panel shows claimed tabs and lets a person offer one (#2528) |
| 43052f7819 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): file search no longer freezes the server while fff's watcher reads a large file |
| 4309a05652 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(web): honor the send shortcut for follow-up actions (#20929) |
| 4311fa9fcc | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | p1_providers ledger: #3822 final verdict and slice evidence |
| 4315f4f3b0 | 2026-10-24 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | pr-assets: #1140 linux-settings-computer-use-light.png, linux-settings-computer-use-dark.png, linux-mentions-l |
| 4331220e92 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_p1_mobile_thread_state: mobile,client-runtime: thread-state UI parity (card-ahead activeRunId, fenced su |
| 4331d3ed73 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): the service starts again after another server gives up the GOAT home |
| 433697eb37 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(worktrees): protect remaining thread holders |
| 433be41bc3 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(desktop,server): readiness shows private mode detection right after a check, and admission rechecks the st |
| 4348cd38fa | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(memory): close MCP authority gaps and register source reads |
| 435cbafbc3 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(cua): keep dispatched actions uncertain until observed (#2065) |
| 4366c34706 | 2026-10-31 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(screen): keys, scrolls, drags, menus and selections join app input groups (#2281) |
| 4372d9de48 | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(ci): goat-ci gate jobs no longer queue behind the matrix on EPYC (#703) |
| 43b10aa5a7 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(p10): resolve all R1 review P1/P2/P3 findings across pen, contracts, and goat2 connect CLI |
| 43c108e22c | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(desktop): development-only macOS Liquid Glass candidate (#1270) |
| 43caf53440 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(memory): preserve MCP authorization refusals and verify live grants |
| 43df43e22e | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): settings, keybinding, theme and notes watchers reattach after a watcher error  (#1993) |
| 43e8bbd7ae | 2026-05-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix |
| 43f2e4be85 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(browser): redaction cascade/poisoning (BD-216-R1/R2), dialog click deadlock (BD-209-R1), HTML5 DnD/verify/ |
| 43f881545a | 2026-10-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(channels): continue remote channel work on another machine when its host stops answering (#334) |
| 4432d70f65 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): keep the orphan check's internals unexported |
| 4458d12212 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_fleet_health_childsync@dd4b7a9ae25e onto train-31 stack (desk conflict resolution: crates/goat2-host-cor |
| 4477dd2079 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(web): Notes moves to the rail with a faster list, editor, and thread links (#860) |
| 448f5cc0bc | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | records(N4c): narrow review of 4fa20e693f (BLOCK) for N4 |
| 449a40e883 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): the orphan check reads the oldest preparing runs first |
| 44afe784a3 | 2026-04-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | Add filesystem browse API and command palette project picker (#2024) |
| 44b0137a6f | 2026-11-29 | MERGE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | merge goat2_host_perf: perf audit (owner): text deltas coalesced per item (25 ms / 4 KB, flushed before any ot |
| 44b7372676 | 2026-12-05 | CODE | REF tcc-grant-follows-binary-path #97 |  | coordinator | t31 goat2_tcc_stable_identity@86c05e42aec (desk resolved: crates/goat2-host-service/src/service.rs ) |
| 44c2af796a | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): a grant block names only the grants still missing, and the preview drops it once every grant retu |
| 44d394933f | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s26_screen: macOS CLOEXEC spawn leak slices 21 + 25 + 26 in one squash (carries s21_screen |
| 44d44abce1 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2(contracts,codex,host,web): Wave B-2 checkpoint rollback with undo safety, turn fork (onForkFromRun), and |
| 44dea84fb6 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(connect): trusted account devices reach hub nodes; relay enforces invite access, quotas, suspension and a |
| 45042e553c | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_search: search_threads: the UI can search thread titles and messages (P5-S slice 4). ClientFrame search_ |
| 45195f17e5 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(client-runtime): computer use readiness refreshes when the helper reports (#1375) |
| 451c1e4ae6 | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(theme): serve signed published backgrounds |
| 451edf19c6 | 2026-12-03 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | goat2_part_hot_doc: docs-only: PART_HOT crate split plan (coordinator, Fable 5.2 review + research) (squash of |
| 4525a81e7b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | Guard browser web surfaces in desktop input |
| 454726b7f5 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | test(desktop,shared): computer use tests run on Windows (#1566) |
| 454b94a13a | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(desktop): passkeys in the in-app browser on macOS (#16952) |
| 454ccd5577 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | t31 goat2_runtime_update_ocx_pinned@1a5f3c31452 |
| 456a7dfd91 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | docs(chase): record K6 integration merge |
| 458f502988 | 2026-09-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | chore(refs): sync Effect reference to rc.112 (#10653) |
| 4591cf4942 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | test: HTTP test servers listen on 127.0.0.1, where their client connects (#2912) |
| 4594424099 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2(web): MCP-5 unstub MCP UX seam cards/docks and dev-design compliance sweep |
| 459fd346d1 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_rp_stack_desk2: right panel: Initialize Git in a non-repo thread folder (git_init, symlink-swap and canc |
| 45c2046e3b | 2026-12-05 | CODE | REF tcc-grant-follows-binary-path #95 |  | coordinator | goat2_p0_cwd_resolve_hang: P0: no thread-folder probe runs on a tokio worker any more: thread cwd resolution,  |
| 45ca826914 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2(desktop,host,contracts): desktop updater/tray/throttling hygiene, scheduled tasks security/RPC fixes, an |
| 45d9aa90ba | 2026-08-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(web): show Stop button while input is pending (#5554) |
| 45f5ca03f6 | 2026-10-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): deleting the pre-0.1.0 database works on Windows (#682) |
| 45f93e8f04 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): preview browser downloads Chrome 157.0.8103.78 with its security fixes |
| 46116c9167 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_timeline_render_inspector: P3-R slice 5: v1 expanded tool-call inspector back (V2ItemInspector + Command |
| 462fa32c1d | 2026-10-19 | CODE | REJECT:inferred without OS reproduction | homebrew-stale-package-metadata | coordinator | fix(server): show recovery commands for stale Homebrew metadata (#21452) |
| 46314327d2 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2(control,mesh,host,pen): control durability/snapshots, 1000-node scale, and mobile direct path racing (re |
| 4632a6075b | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(host/worktree): parallel worktrees part 1 - free-space floor for new worktrees (v1 15 GiB/5%, warn 50 GiB |
| 4632f5e7ed | 2026-11-15 | CODE | REJECT:inferred without observed platform evidence | macos-unicode-normalization-filenames | coordinator | fix(clients): the folder picker finds folders with accented names on macOS (#29617) |
| 463c23f341 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | cua: pin goat-cu v0.73.1-goat.6, C1/C2/C3 companion, DF-411, DX, PD-204/PD-106 |
| 4646cd9d93 | 2026-12-06 | CODE | REJECT:windows-only |  | goat-si_goat_07 | goat2_fix_windows_desktop_updater: Windows desktop auto-update: one click, then the new version runs. Detached |
| 46565c8245 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): provider drivers read the host PATH current at each check and launch (1/3: drivers, ACP session e |
| 4665967483 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(desktop): say why GOAT cannot update itself, and that its servers still can (#388) |
| 466bf5be98 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(web): bot chat answers render v1 markdown (gap G8); a started thread keeps its provider (gap G9, UI half) |
| 46729f9b2c | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(lifecycle): review r2 findings (legacy never signalled, backoff instead of holder ban, pending group, veri |
| 467309f686 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | cua/screen: wire default embedded daemon transport, cursor frames, recovery clamp, and waitFor hardening |
| 468ade3049 | 2026-10-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(mobile): adopt v5 navigation and native iPad columns (#16733) |
| 4699dbe2f3 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_update_latest_checks: Update dialog learns OpenCodex (GitHub release latest.json) and Antigravity (Googl |
| 46bea3dcc4 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | Define PR read wire contracts |
| 46c04c70a0 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | perf(host-core): the computer use desk reads only new log lines, bound to the thread incarnation (P1-03.7 c) |
| 46f0521715 | 2026-11-30 | CODE | REJECT:test-only |  | goat-si_goat_07 | goat2_desktop: Dev gate runs the macOS real-FSEvents append test explicitly (owner ruling); light check: bash  |
| 4701041eef | 2026-09-04 | CODE | REJECT:windows-only |  | goat-si_goat_07 | test(server): skip posix executable fixtures on a Windows host (#9565) |
| 4706fb1a59 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | Hold admission on critical resource pressure |
| 470d8c092f | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(web): configure agent memory limit |
| 47236ccdb8 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(server): one unresponsive provider no longer stalls every thread's effects (upstream cbc38a1b0f) |
| 4739e3257b | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_win_store_write_gate: thread store write gate, read-only open on unsupported volumes, and host shutdown  |
| 474574fafe | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | goat2_neon_w6_appearance_dark_mode: Wave 6-W3: reactive dark/light/system theme store (useTheme.ts + zero-FOWT |
| 476293133b | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | cxc/mobile-webview-url-sec: TS-only mobile security: fail-closed openExternalUrl scheme allowlist and 4-WebVie |
| 477282263a | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix: worktree threads keep their worktree when the agent starts, and messages sent during setup queue (#17654) |
| 477795697d | 2026-06-14 | CODE | REJECT:refactor |  | goat-si_goat_07 | refactor: resolve host process state through Effect (#2959) |
| 47871a62df | 2026-12-05 | CODE | COVERED-NOT-CITED tcc-grant-follows-binary-path | cluster member, not cited | coordinator | repository identity reader: stuck folder checks are bounded and never take Tokio's blocking pool |
| 478fdfc0ea | 2026-10-22 | CODE | COVERED macos-unix-socket-path-limit | cluster member, not cited | coordinator | fix(server): keep managed Codex token renewal in the server (#21786) |
| 479e550d6b | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | feat(pen): new meshes share their record space out by admission lineage (#2973) |
| 47b65896d1 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(web): drag any sidebar thread into the composer as context (#71) |
| 47c1f667eb | 2026-11-21 | CODE | REJECT:release-ci |  | goat-si_goat_07 | chore(chase): upstream catch-up cycle 261114, fourth PR (#3700) |
| 47e521bbe1 | 2026-12-03 | DOCS | REJECT:docs-only |  | goat-si_goat_07 | goat2_backlog_pq: docs-only: post-quantum crypto items (P0/P1) and goat2-host decomposition (P0), coordinator  |
| 47eed9face | 2026-09-08 | CODE | REJECT:windows-only |  | goat-si_goat_07 | fix(server): stop Windows terminal processes when closing (#10771) |
| 47ff71d171 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(release): install GOAT through private release tarballs (#1111) |
| 480224bafe | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_07 | fix(ssh): stop restarting goat on the host for answers a reconnect already has (#410) |
| 480ea8a06d | 2026-11-29 | MERGE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | merge goat2_notifications: thread notifications (P5-N, S19 web half) - v1's modes, sounds, tag hash, gate and  |
| 480ed90dac | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(ssh): ship GOAT's remote runtimes inside the desktop app |
| 48309b1e91 | 2026-11-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(pen): reject truncated streams, excess sessions, and unsafe SSH aliases (#2985) |
| 48481aa923 | 2026-04-02 | CODE | REJECT:ui-only |  | goat-si_goat_08 | Fix stale send spinner after completed turns (#1700) |
| 484be2caf5 | 2026-12-06 | CODE | REJECT:refactor |  | goat-si_goat_08 | fix(engine-claude): drop needless return in linux find_marked_processes |
| 4860734316 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_08 | goat2_deflake_vcs_live_tests: light check P2 fix-forward: count only delivered OS events (watcher errors exclu |
| 48922c40e0 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | chore(chase): port 40 upstream preview, storage cleanup, process and terminal fixes through 93cbca3fcbd (#3260 |
| 48a437e224 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(client-runtime): recover slow connections (chase 261028 B11) (#1922) |
| 48a8e4c02b | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | records(k9): record server, provider and MCP lane evidence |
| 48bee713ef | 2026-11-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Deploy apps/marketing from 5c58a5e0c08b96cbb8248737deba8de37dd427ff |
| 48bf123d0c | 2026-02-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | prod builds |
| 48cae400bd | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | goat2_p4_fleet_host_verdicts: Record Q17 fleet work-order verdicts and verified Linux and macOS results; docs- |
| 48d4823c2d | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | chore(computer-use): pin Cua Driver 0.38.0-goat.2 (#1791) |
| 490bba7679 | 2026-11-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(marketing): a beta page to install GOAT on iPhone and Android (#3062) |
| 491a352c38 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | docs(lanes): goat2_fleet_update_ops - fleet onto Nightly 20261205.1, version table and auto-update failure evi |
| 4923ff417f | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): bump node-pty to 1.2.0-beta.15 for linux-arm64 prebuild (#13748) |
| 4926d5cecd | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | base |
| 493d2715c2 | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_08 | paper part9: account menu (A3), Usage (U1), Pull requests (U2), empty Threads/Inbox (E1/E2), unreachable machi |
| 4949ab8e51 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Align storage measurement platform support |
| 494ec4a7d7 | 2026-12-05 | DUP | DUP | 46c04c70a0 | patch-id | goat2_perf_cua_desk_next_desk: goat2_perf_cua_desk_next@9a0ad4a26a top commit replayed onto goat2 (parent gate |
| 497451ebff | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): removed thread worktrees keep their project's skills in the picker (#32471) |
| 49808779cd | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(telemetry): GOAT's own analytics ingest replaces the upstream default (#1676) |
| 498256c166 | 2026-11-29 | MERGE | REJECT:test-only |  | goat-si_goat_08 | merge goat2_thread_actions_snooze_test: thread_actions snooze-wake tests wait until the clock is past the prev |
| 498ab9c399 | 2026-09-03 | CODE | REJECT:inferred without observed platform evidence | linux-chromium-secret-store-cookie-key | coordinator | feat(desktop): resolve Chromium cookie keys on Linux (#7261) |
| 49a74d32d9 | 2026-12-04 | DUP | DUP | 459fd346d1 | patch-id | c19 origin/goat2_rp_stack_desk |
| 49b655e1a6 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_browser_2335_w2i1_headless_server_browser_helper: headless server browser helper (W2-I1) |
| 49c0d96edf | 2026-07-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Reduce idle work and disk churn with native resource diagnostics (#2679) |
| 49c23221d8 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | [codex] Structure mobile secure storage failures (#3345) |
| 49f2e1594b | 2026-10-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(web): show everything running across machines in a Fleet rail view (#338) |
| 4a08686e74 | 2026-03-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Add Zed editor support across open-in flow |
| 4a1a023b5b | 2026-11-15 | CODE | REJECT:refactor |  | goat-si_goat_08 | refactor(opencode): move the probe failure messages out of status.ts |
| 4a21601aec | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(preview): desktop cards draw the cursor their frame was captured with, and say when the picture stalls (# |
| 4a2d344ffb | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): screen-run binds Linux app windows when list_apps exceeds the channel cap (#1861) |
| 4a41c606eb | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): desktop element frames are window points from the window's top-left (#2215) |
| 4a4c6dd2ad | 2026-09-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(settings): add open source license notices (#8962) |
| 4a55ca73db | 2026-10-14 | CODE | REJECT:test-only |  | goat-si_goat_08 | test(memory): align recovery fixtures with reconciliation barrier |
| 4a5f0e7269 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | gitignore .metadata_never_index (disk-preflight markers); structure/30_wire: agent_cursor frame rules |
| 4a66a5fc06 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_lifecycle2: R-L2 S4d: goat2-host service accepts and migrates units written by the S4b renderer (exact p |
| 4a74ff6cb7 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_08 | cua/engine test: startup phase timeout proves the phase before the deadline can fire |
| 4a96486d43 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(desktop): the macOS helper reports a focused secret field while agents control the host (#1338) |
| 4a9688229a | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_runtime_update_install_kinds: goat2_runtime_update_install_kinds: runtime updates go through each instal |
| 4a9c664cde | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | perf(mobile,client-runtime): rebase zero-freeze UI isolation onto latest goat2 |
| 4a9f62f6af | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_pen2: R-A slice 2: Pen 2 direct listener (contract v1.4 Direct listener): a node serves its own /v1/clie |
| 4ab069301d | 2026-11-05 | CODE | REJECT:release-ci |  | goat-si_goat_08 | ci: move EPYC jobs to GitHub-hosted runners (#2558) |
| 4ac094fef6 | 2026-07-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Surface pending tasks in mobile home and draft flow (#3670) |
| 4aed2883de | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(server): check a provider's CLI before sending work to another machine, and install it there (#3076) |
| 4aef08083a | 2026-10-23 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | docs(internals): revise the agent surface design after an adversarial review (#789) |
| 4b0212886b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | t31 goat2_pc_0930_provider_skills_rebased@7f2367ccc69 |
| 4b07ddaa1b | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_coding_ui_palette_add_project_3: P5-U Add project palette (G4, decision d5aea56c: v1 command palette, ad |
| 4b1ddf9e13 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2(web): wire Settings > Memory 1:1 to MS-H @goat2/contracts-rs types |
| 4b550421b3 | 2026-10-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(ssh): add trusted SSH host setup for agents and desktop (#343) |
| 4b6a0c433c | 2026-03-09 | CODE | REJECT:ui-only |  | goat-si_goat_08 | fix(web): fix native scrollbar being intercepted by sidebar rail on windows and linux (#618) |
| 4b7883f4aa | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): least-privilege thread approvals and GOAT Bot remote control (#637) |
| 4b91287959 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | chore(chase): next2 CF1 clients lane record (head fdfda95783) |
| 4b9ee24c1a | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Run mesh startup through real Pen relaytest fleet |
| 4bde230209 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(cua): let a person's full-access bot run auto-admit Computer Use |
| 4bf8b476fa | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(provider-muse): relaunch a host that died between turns (#19195) |
| 4c02d500a4 | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(web,mobile,desktop): bring over upstream T3 client fixes through 58e309e75b8 (#3839) |
| 4c18f97c42 | 2026-12-07 | CODE | REF electron-notification-permission-not-os #79 |  | coordinator | fix(web,permissions): never show Electron's notification permission as the OS answer (#4160) |
| 4c2488d038 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(cua): refuse approval requests for apps the host does not list (#1562) |
| 4c2873c6a0 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | ci: run goat-test's web tests in a loopback-only network namespace on lidge (#3646) |
| 4c470f395d | 2026-12-02 | CODE | REJECT:inferred without OS reproduction | launchd-bootstrap-does-not-start-job | coordinator | goat2(pen): kickstart & verify macOS launchd service after bootstrap |
| 4c48118da2 | 2026-10-20 | CODE | REJECT:windows-only |  | goat-si_goat_08 | ci(release): Windows arm64 verify no longer runs the crashing ARM PowerShell (#22494) |
| 4c61e3d7ec | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(mobile): synchronize native notification delegates (#12483) |
| 4c6fda6a56 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | app icon: the GOAT bot head on a dark tile for macOS/Windows/Linux (assets/goat2; Dev bundle uses goat2.icns,  |
| 4cb676cc16 | 2026-08-16 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | docs: point CLAUDE.md at AGENTS.md with an @import instead of a symlink (#7171) |
| 4cc688d041 | 2026-10-24 | CODE | REF tcc-orphan-becomes-responsible-process #97 |  | coordinator | feat(desktop): GOAT Computer Use helper owns computer use permissions on macOS (#1211) |
| 4ce1292799 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): Antigravity 1.5 temporary setup and text-helper sessions clean up their files (#39275) |
| 4cf713576e | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_hotfix_assemble_import: Defer desktop fuse imports to Linux and Windows artifact verification (squash of |
| 4d12e52223 | 2026-08-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): stop kills lingering Claude work (#5891) |
| 4d13a26390 | 2026-11-20 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | docs(chase): record U41 SSH catch-up |
| 4d1f2e34fe | 2026-10-21 | CODE | REJECT:release-ci |  | goat-si_goat_08 | fix(ci): trusted goat-ci runs go to EPYC, fork pull requests stay hosted (#688) |
| 4d44f3cefb | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_mobile_transport: Pen contract v1.6: a handshake with no free phone slot is refused 4429 (busy), not 440 |
| 4d66879ada | 2026-11-29 | MERGE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | merge goat2_relay_measure: R-0 Pen relay measurement method (sampler, sources, limits, synthetic example; numb |
| 4d7120b350 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Gate storage cleanup approval behind host opt-in |
| 4d7e9b7f45 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_files: P3-F (fix forward of review on 05762a37d): link kinds in listings looked up through the held root |
| 4d98b90007 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_mcp_reply_delivery_s2: goat2_mcp_reply_delivery S2a: thread replies are an MCP resource on /mcp (goat:// |
| 4d9b0ee76f | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): Antigravity resumes after its local harness fails (#23654) |
| 4daf888a21 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): a slow client can no longer make lifecycle and terminal-metadata streams grow without bound (#194 |
| 4dafe99f4d | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Require effective read access for candidate files |
| 4dbc0129c2 | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(server): bump Antigravity ACP agent to 1.3.0 (#15746) |
| 4dbccf8441 | 2026-12-04 | CODE | COVERED linux-glibc-freed-memory-retained | cluster member, not cited | coordinator | PERF-P0-02: release idle usage ledger events with no subscriber; heap trim helper |
| 4dddf8dfc6 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_ssh_fleet_connect: Fleet table shows each machine's GOAT version, newer-version notice and provider vers |
| 4de7dd1b3b | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_projects_clone: P5-P project.clone host API for P5-M (admit_clone/execute_admitted_clone, clone-only; re |
| 4de822c85e | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(desktop): let lifecycle shutdown finish before exiting (#20303) |
| 4e02305a9f | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(ssh): review R1 — pin checked and passed on every use, strict flattened jump routes, no shared connections |
| 4e088563c3 | 2026-11-07 | CODE | REJECT:windows-only |  | goat-si_goat_08 | wip(ssh): verified Windows desktop app server lookup and failing handoff tests |
| 4e169df1dd | 2026-08-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(web): remove duplicate provider update progress (#7761) |
| 4e1b167c07 | 2026-11-18 | CODE | REJECT:test-only |  | goat-si_goat_08 | test(memory): require conversation origins to bind browse pages (red) |
| 4e1da57513 | 2026-11-30 | CODE | NEW multicall-process-name #92 |  | coordinator | goat2_host_identity_linux: server tests keep their engine name under uutils (Ubuntu 26.04): Linux fake engine  |
| 4e45c1a6ab | 2026-03-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Fix store selector consistency, memoize timelineMessages, and suppress false-positive lint warnings |
| 4e5b63dce3 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_engine_acp-html-render-keys: P2-B html.render keys for host recovery: goat_call html.render and Antigrav |
| 4e6fd7a560 | 2026-12-04 | CODE | COVERED glibc-symbol-version-runtime-floor | cluster member, not cited | coordinator | release: enforce Linux glibc 2.28 floor, bundle hc everywhere, and fix cross-platform P0s |
| 4e8565f11f | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Fix macOS helper argv inference (#1798) |
| 4e8f897927 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | security(desktop,cua-win): fail-closed driver signing, harden updater redirects/anti-rollback/channel checks,  |
| 4e93ec4e9d | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_08 | goat2_ts_p6_i18n_sweep: goat2_ts_p6_i18n_sweep S1a: TS-only: thread view, sidebar, rail More, agents and linea |
| 4eb98293a6 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2(sandbox,mcp,updater,speech,snapshot,voice): wire P0 sandbox realpath, 10m breaker, Windows updater swap, |
| 4ebedfff8a | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | docs(prd): ingest GOAT 1/t3code catchup & 99 issues into P0-P3 PRD with commit markers |
| 4ec13ab28a | 2026-11-03 | CODE | REJECT:inferred without observed platform evidence | unix-nice-inheritance | coordinator | fix(server): run agent tool commands below the server and providers in CPU priority (#2444) |
| 4ee2aa79c6 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(ssh): attach to a compatible runtime that cannot drain instead of refusing (re-lands #420) (#460) |
| 4eec9fb643 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s19_parity: macOS CLOEXEC spawn leak slice 19: goat2-parity mesh30/cpu, part1_demo, refs,  |
| 4ef3f742a1 | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(contracts): accept optional speech streaming capability |
| 4f3b76cddd | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(pen): a resumed pen leave refuses when it cannot check daemon.lock (#2962) |
| 4f5eb3be4d | 2026-02-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Show worktree name in thread delete confirmation |
| 4f63275ac7 | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(source-control): host settings live on each host's definition, with a GitCafe token (#17901) |
| 4f6b60fc18 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(p0-9): enforce Plan mode across common MCP dispatch & child spawning, surface failed tray stop |
| 4f99a88676 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2(web,desktop): parity sweep Batch 1 — query runner, palette, git/changes, browser, sidebar, settings & PR |
| 4fc5cb66bc | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): Codex's managed-only start reads active.json, OpenCodex child setup never installs a newer releas |
| 4fde7dc38a | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(desktop): ship macOS Liquid Glass behind the System glass setting (#1768) |
| 4fe5f08d06 | 2026-12-05 | CODE | REF tcc-grant-follows-binary-path #95 |  | coordinator | goat2_p0_cwd_resolve_hang: fix: bounded, off-worker folder probes (fs_gate) for every request path that resolv |
| 4fe8fc0565 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): preserve checkpoint error wire compatibility |
| 4fed752da7 | 2026-12-02 | CODE | REJECT:refactor |  | goat-si_goat_08 | goat2(host): split providers/mod.rs into focused submodules (zero behavior change) |
| 4ff040bb9e | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(web): chat shows messages + decisions only; threads open in the right panel (Paper 25E-0) |
| 4ff38f9a07 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): access list keeps changes made while its stream opens |
| 500687bfb7 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(server): computer use and request_secret return the shared needs_human shape (#891) |
| 501ccfe6b7 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(parity): scenario format, comparator, GOAT 2 log mapping, ref checker, CLI and 16 recorded Codex scenario |
| 503d087b31 | 2026-12-01 | CODE | REJECT:release-ci |  | goat-si_goat_08 | goat2: 3-tier smart verification (fast Dev build, diff-scoped lane-merge gate) |
| 503f5bc037 | 2026-12-04 | CODE | REJECT:release-ci |  | goat-si_goat_08 | goat2_speed_ci_nextest: ci: own v1-packages workflow runs all 24 packages/v1 suites (not a release gate; branc |
| 5043d857ce | 2026-10-25 | CODE | REJECT:inferred without OS reproduction | macos-universal-native-addon-architecture | coordinator | fix(desktop): universal macOS builds pass lipo preflight and keep per-arch native payloads (#1419) |
| 505db9f696 | 2026-04-16 | CODE | REJECT:release-ci |  | goat-si_goat_08 | try out blacksmith for releases (#2101) |
| 5068441bd0 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_p10_owner_host: review R1 fixes: owner rename in one store-locked step, bounded tailscale read, partial- |
| 50875a6a7a | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(web): Memory search ignores the quarantine filter and its controls are translated (#3829) |
| 509e0e0549 | 2026-10-19 | CODE | REJECT:refactor |  | goat-si_goat_08 | refactor(server): trace provider operations and keep streamed events untraced (#21993) |
| 50a3032f70 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_win_tests_projects_codex: goat2_win_tests_projects_codex: goat2-host-projects and goat2-engine-codex tes |
| 50abd04970 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(codex): disable hooks in headless text generation |
| 50ad33f1a3 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2(host): address pre-merge review R1 findings across dreaming, receipts, and bot-notes |
| 50b90bb3ba | 2026-12-05 | CODE | REF tcc-grant-follows-binary-path #97 |  | coordinator | goat2-host-service: stable_install module (stable current/<label> copy, atomic swap, commit/revert) |
| 50c231bb97 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_mesh: R-D Pen 2 import: v1 apps/pen + pen-protocol contract/vectors @ 916b5ccc1b2 into pen/ (verbatim co |
| 50d1a08515 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_fleet_macos_memory_pressure: review r1 P2s: a Mac whose kernel level cannot be read is still judged by s |
| 50e4ab6ba6 | 2026-12-05 | MERGE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Merge origin/goat2 (Windows CUA compile fix dd65a13a1bb) into goat2_cua_wiring_engine_recovery |
| 50ee89ebfb | 2026-12-07 | DUP | DUP | a5cc924325 | patch-id | cxc/sandbox-macos-home-and-linux-landlock-seccomp: Security Wave 8 P1-1/P1-2/P1-3: macOS HOME forbidden-write- |
| 50ef03783f | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | goat2_perf_backlog: docs-only: backlog Performance rows (PRD Part 11) (squash of goat2_perf_backlog@1dad250e3c |
| 50f5f6769e | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | chore(chase): port 46 upstream ACP, Cursor, Pi, Grok and other provider fixes through 93cbca3fcbd (#3332) |
| 50ff4c371e | 2026-09-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(mobile): ensure a compatible native client before verification (#11862) |
| 5104a02d7f | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(ssh): a preparation that died unpublished no longer pins a host at preparing (#1036) |
| 518739cec3 | 2026-11-13 | CODE | REJECT:test-only |  | goat-si_goat_08 | test(pen): pin the traffic bucket limits to keepFor on either clock (#3121) |
| 51a92691a1 | 2026-11-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(pen): v1.3 daemon admits listed phone keys and service invites, unused until GOAT sends ops (#3038) |
| 51bf678b80 | 2026-12-01 | CODE | REJECT:ui-only |  | goat-si_goat_08 | goat2_providers_ui: P2-M: G16 handoff item in the v1 timeline (projectThread maps GOAT 2 handoff: no provider  |
| 51cd523cc3 | 2026-12-03 | CODE | REJECT:ui-only |  | goat-si_goat_08 | goat2_mobile_composer_triggers: mobile: composer $ @ / triggers aligned with GOAT 2 desktop (paren boundary, m |
| 51cfae9a4d | 2026-10-31 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(d6): expose scoped paginated history RPC |
| 51d3266718 | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | goat2_p0_client_integrity: docs-only: docs/lanes/goat2_p0_client_integrity.md R5 pre-check (menu Check for Upd |
| 51edeb57fd | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): a pen-<name> alias can join the hub as a Remote Link Child |
| 52068a8bb0 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(server): enforce agent memory limits on macOS |
| 520855be01 | 2026-10-19 | CODE | REJECT:windows-only |  | goat-si_goat_08 | fix(ssh): Windows Git Bash hosts get native paths for projects, worktrees and cwd (#471) |
| 521384a3fe | 2026-12-06 | DUP | DUP | 4bde230209 | patch-id | goat2_fix_bot_full_access_cua: P0 fix (IMG_3251): allow person-started top-level Bot FullAccess CUA auto-admit |
| 5225939acc | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | wip(P5-N): thread notifications over host cards, v1 lift, settings page, desktop bridge |
| 523041a841 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(contracts): define memory sync and local status views |
| 523430bf79 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_neon_desktop_open: Neon Wave 1: port externalLauncher (openInEditor/revealInFinder), desktop preload fil |
| 525db07b4c | 2026-11-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | docs: refresh the README and record the new history start (#2372) |
| 525f8e9f5b | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | PART3: P3-U goat-cu pin 36758aac (main after #322-#331, 3OS green) |
| 526f2a4309 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | c19 deskA/prep |
| 5293b660dd | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | docs(chase): record next3 K8 SSH and desktop ports |
| 5298a0c43c | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2_fix_ed25519_verify_size: desktop updates: Ed25519 in-memory verification cap 256 MiB -> 1 GiB (the .6 ma |
| 529d9dad21 | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(ssh): wait for boot service ownership |
| 52be2c0951 | 2026-10-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(codex): route Codex instances through an OpenCodex Home (#344) |
| 52c77c1ec4 | 2026-05-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(preview): in-app browser preview panel |
| 52d08a14b9 | 2026-09-20 | CODE | REJECT:inferred without observed platform evidence | flatpak-atspi-proxy | coordinator | fix(desktop): include SnapShot app text for Flatpak and GTK4 (#12635) |
| 52eba84734 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(provider-cursor): a symlinked skills root is no longer scanned twice (#18664) |
| 52f8eb50b4 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | chore: scaffold GOAT 2 (bot-first, lightweight) |
| 52fa6a7333 | 2026-03-28 | CODE | REJECT:windows-only |  | goat-si_goat_08 | fix(desktop): ensure all windows are destroyed before launching the NSIS installer during update process (#146 |
| 52fe185dda | 2026-11-11 | CODE | REJECT:windows-only |  | goat-si_goat_08 | fix(claude): launch Windows trust probes through cmd |
| 531462056f | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | feat(cua): S1-09 private mode/mask, S1-12 settle/hover/extras/foreground, S1-15/16 spctl/floor/tcc, S1-17 refu |
| 53460451e9 | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | PART3 P3-U: goat-cu pin bump required before Windows (post-merge review P0-1) |
| 535440aa1e | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | chore(chase): port 30 upstream web composer fixes through 93cbca3fcbd (#3177) |
| 53552b06d7 | 2026-12-05 | DUP | DUP | 230e91e031 | patch-id | t31 goat2_remote_repo_key@aebd300b362 |
| 535ab7eb30 | 2026-11-30 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | ES slice 1b: bounded ETXTBSY retry in codex/claude/sdk ChildProcess::spawn |
| 53612cc040 | 2026-09-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(server): detect unsupported legacy Android command-line tools (#12017) |
| 5365fdfb73 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | Record packaging baseline and close verified Windows ARM64 Cursor row |
| 5378f87f99 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | fix(preview): recover host registration after request timeouts (#12535) |
| 5385e5e103 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | goat2: align code mode parallel cap (32), CodeCellLimits (512 KiB), and safe read truncation |
| 53ab6cc5fa | 2026-11-14 | CODE | REJECT:test-only |  | goat-si_goat_08 | test(pen): four flaky Pen tests wait on the events they depend on (#3182) |
| 53accadd75 | 2026-12-05 | CODE | NEW linux-glibc-freed-memory-retained #94 |  | coordinator | goat2_perf_host_memory: PERF-P0-01/02/03 host memory: Bekko unloads 180 s after its last embedding even with s |
| 53b3a67d50 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_08 | Finish consent checked worktree removal |
| 53d03d74b2 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | records(next3-N10): standing rule, work log, D1 transcript, O25 updater evidence, goat#3579 measurement |
| 53f1144581 | 2026-11-20 | DOCS | REJECT:docs-only |  | goat-si_goat_08 | docs(chase): record U44 lane |
| 5405649dbc | 2026-11-11 | CODE | REJECT:release-ci |  | goat-si_goat_09 | Deploy apps/marketing from 38cd6a7ce699f7819c1dd3ee5293ca4664a5a0bb |
| 541c1cee77 | 2026-12-06 | CODE | REJECT:test-only |  | goat-si_goat_09 | goat2_fix_linux_cua_embedded_readiness_test: Test fix: return granted check_permissions in embedded_daemon_wir |
| 542c0e0ec7 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_fleet_health_routes: review P1 fix: the route monitor's tick starts the initial provider probes when not |
| 544d90d441 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(pen): close ONB-1 C-Gate findings (explicit LoginURL, nil localAcct init, waitlist exponential backoff) |
| 5452289490 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2: address Round 1 review findings across service CLI, sound presets, MCP host transports, residency wirin |
| 5469a9cfa1 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(server): make service database rollback fail closed |
| 5475881647 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_engine_sdk-skills: P2-S skills and slash commands in the provider probe, engine side (v1 parity audit):  |
| 54857078a1 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat(device): hands-free MCP contract, $dev-design Settings › Devices, and physical pairing/auth UX (W2-L4) |
| 549233b35a | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat(memory): add hub diagnostics and Settings reconciliation |
| 549273b7e8 | 2026-10-22 | CODE | REJECT:product-feature | Permission gating for the computer-use driver. | goat-si_goat_09 | feat(desktop): host and package Cua Driver 0.37.0 with notices (#667) |
| 5493cb61fc | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(server): a remote update moves the goat command to the new runtime |
| 54b6b667f3 | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(server): PR sync waits out a GitHub rate limit pause instead of failing every PR (#16203) |
| 54ce0ba452 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | chore: drop upstream workflows, AUR packaging and T3 Chat naming GOAT does not use (#1771) |
| 54e50e5ad4 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_engine_acp-antigravity-probe: P2-B Antigravity probe: status and models before any thread (background ca |
| 550a80e65f | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | S4-Browser R2 polish: remove coarse remote-echo override (P1-1), settle echo TTL post-CDP (P2-1), atomic human |
| 55179533b0 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(host): terminal ownership holds after attach; review round 1 |
| 551effee81 | 2026-11-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat: ask before sharing usage data and add a Settings switch (#3916) |
| 553867262c | 2026-08-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(terminal): protect held Ctrl/Cmd+W close shortcut (#5322) |
| 5556b60a29 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | web,desktop: harden overlay selectors, IME Mod-chords, and Cmd+W DevTools routing |
| 556c73bbab | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_worktree_p1: P5-W parallel worktrees part 1: free-space floor for new worktrees (v1 15 GiB/5%, warn 50 G |
| 5578b101b2 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s23_host: goat2_spawn_cloexec_s23_host: macOS CLOEXEC spawn leak slice 23 (goat2-host): Pe |
| 55792e7fad | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_09 | feat(web): side chats as Side 1, Side 2 tabs of the right panel (P3-T, PRD part3/side-chat.md) |
| 558737599b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_pr_host_methods_checkout@04425e8fd7b onto train-31 stack (desk conflict resolution: packages/contracts-r |
| 559fb16a90 | 2026-10-17 | CODE | REJECT:release-ci |  | goat-si_goat_09 | ci: run related server tests on pull requests and full suites on demand (#328) |
| 55ad0b51a5 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2(host,contracts): full multi-root composer skills catalog ($cxc-loop) & zero-prompt CUA targets |
| 55b6d1b9e7 | 2026-12-05 | CODE | REJECT:release-ci |  | goat-si_goat_09 | Fix Linux clippy -D warnings after merging goat2 |
| 55ba1baa55 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | perf(server): batch checkpoint object flushes on macOS and Windows (#21291) |
| 55c24273a0 | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(desktop): align preview recording cursors and show input feedback (#12779) |
| 55c67b69cf | 2026-11-12 | CODE | REJECT:inferred mechanism without observed OS evidence | gdbus-localized-errors-break-parser | coordinator | fix(cua): recover driver readiness and Linux helper startup (#3059) |
| 55dd01612e | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | Link inline code file paths in chat markdown (#4726) |
| 55e247665b | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_09 | structure/90_gaps: E2-MCPKEYS P2 closed by be97bb6 |
| 55f4c70256 | 2026-10-19 | CODE | REJECT:ui-only |  | goat-si_goat_09 | fix(web): reopening Connections picks up new network addresses (#15840) |
| 55fe96de6c | 2026-11-30 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | goat2_engine_support: ES slice 1: codex/claude/sdk ChildProcess::spawn without pre_exec (macOS fork SIGKILL),  |
| 56038a3a9f | 2026-11-17 | CODE | REJECT:ui-only |  | goat-si_goat_09 | fix(web): Run in new threads unbinds a scheduled task again |
| 560af74e8a | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | web: fix composer send/stop wobble, pinned bot tile ring, and Cmd+N badge & dispatch |
| 562d6fb8fc | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2(cua): helper adoption, atomic installer, Developer ID signing, and status/toggle contracts |
| 5633082585 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_mobile_1hop_s2d: W2-Mobile-1Hop S2d: single-entry 1-hop Bots-first connection & lazy on-demand peer dial |
| 5654d251a9 | 2026-10-28 | CODE | REJECT:release-ci |  | goat-si_goat_09 | Deploy apps/marketing from 5db286d2bda2ae1416cbbd5474a8d3f7eb056dc7 |
| 5661c6116c | 2026-08-07 | CODE | REJECT:ui-only |  | goat-si_goat_09 | feat(web): drag pinned threads into your own order (#5581) |
| 56729040db | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(ssh): remember what an older runtime grants across desktop launches, in the encrypted catalog (#444) |
| 56785c0068 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | cxc/g-web-desk-r4: Wave G Round 4 Final TS Closure (R4B-P1-2/R4A-P2-1..3): Web remote CUA emergency-stop isola |
| 56874cfafb | 2026-11-16 | CODE | REJECT:ui-only |  | goat-si_goat_09 | fix(web): a typed answer on a GOAT Bot question card is kept until it's sent or the task records an answer (#3 |
| 568c9bc4d0 | 2026-09-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | chore: clear Effect language service suggestions (#13536) |
| 568cbb42e3 | 2026-10-21 | CODE | REJECT:refactor |  | goat-si_goat_09 | refactor(web): the typography settings section lives in its own file (#22667) |
| 569bd029ea | 2026-10-20 | CODE | REJECT:release-ci |  | goat-si_goat_09 | ci(release): build Windows x64 on Linux like arm64 (#22584) |
| 56a09ad1aa | 2026-02-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | Confirm project deletion and clean up orphaned worktrees |
| 56a3214f87 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_mobile_transport: P1.md:278 278a+278b: in-process network shaper (pen/internal/netsim) with the five mob |
| 56a3ad0f8b | 2026-03-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | kewl |
| 56abac90c8 | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_09 | docs(memory): fold WP3 reflection r2 and audit r2 into the hub sync plan |
| 56ae5cf67e | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(preview): scroll_collect reads nested and JSONP feeds, and desktop tabs present as Chrome (#2105) |
| 56b60b7eab | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(test): make flaky ssh, cloud, and dev-tool tests deterministic (#641) |
| 56c511e074 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | chore(computer-use): pin Cua Driver 0.38.0-goat.14 (#2221) |
| 56d1287def | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2(desktop,host,contracts,web): bundle forge-helper & goat2 CLI and wire usage_ledger end-to-end |
| 56f553c221 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_09 | goat2_win_ssh_pin: goat2-host-service ssh on Windows: pins, ssh and scp use Windows OpenSSH only from the OS s |
| 56ffc6bc62 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | C5-24 provider handoff (G16; E2 host, lane A fold): provider.switched log event (added type older readers skip |
| 570542662a | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(server): enforce one database owner and guard update rollback (#16102) |
| 5715a1efb0 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat(cua): computer use rows show the app they act on (#2010) |
| 57200f6fe2 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_09 | docs(chase): lane N9b part 2 merged into the integration branch at 0c3d629e2c (#3519) |
| 572143dae0 | 2026-11-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(server): open Claude sessions on macOS share one process-table poll (#37585) |
| 5726f6fd0f | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_09 | docs(memory): align WP5 import plan with release boundaries |
| 57358871da | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_ts_composer_chips_pick: TS-only: restore composer skill/PR chip insertion on Enter/Tab/Click and per-dra |
| 57399e0ead | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(server): stream scoped workspace assets from the authorized file handle |
| 573a7039d1 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | perf(server): reduce startup sweep contention (#4019) |
| 573aa12167 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(server): a computer use pause no longer refuses the MCP handshake (#1615) |
| 573e9bcdd3 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_relay: R-B slice 4: meter state review fixes (stream the snapshot, meter lock held only to copy pointers |
| 5753207d53 | 2026-10-12 | CODE | REJECT:inferred mechanism without observed OS evidence | hyprland-wayland-color-manager-primaries-crash | coordinator | fix(desktop): avoid Hyprland 0.48–0.50 Wayland color-manager startup crashes (#18566) |
| 5754121c23 | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(server): environment-hosted browser tabs behave like a normal browser (#16963) |
| 57705a1dc3 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat(server): a standalone Linux server runs its computer use helper for readiness and safety signals (#1494) |
| 5782b656ff | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_09 | next3 K5: merged; Limits wording for Linux without systemd; nits ruling quoted |
| 5790375058 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(scripts): CU eval drops the KakaoTalk tab task and ignores failed final reads (#2144) |
| 57a299a785 | 2026-08-14 | CODE | REJECT:ui-only |  | goat-si_goat_09 | feat(web): open remote environments in your local editor over SSH (#6572) |
| 57a86d78c8 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(desktop): Stop ends a computer use start instead of waiting it out (#2242) |
| 57b23a09f9 | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(desktop): preserve long offscreen text in SnapShots (#11250) |
| 57b2418d4f | 2026-10-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat(auth): separate diagnostics and usage permissions (#9790) |
| 57b412c093 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2(mcp,screen,contracts,web): implement Universal Code Mode (goat_run, D-2026-12-01-R) |
| 57be39b546 | 2026-10-13 | MERGE | REJECT:refactor |  | goat-si_goat_09 | chase(t3): merge upstream v0.0.46-nightly.20261012.3021 |
| 57ce494570 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2(host,web): gate remote terminals/search, wire secret-fill blocklist, and fix Slack & settings UX |
| 57d7debc73 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | perf(cua): a macOS app input is one driver call, and the proxy times each hop (#2257) |
| 57d8ab6c37 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_09 | docs(chase): record next3 N10 verification and handoff |
| 57da58b4b9 | 2026-11-15 | CODE | REJECT:ui-only |  | goat-si_goat_09 | fix(mobile): stale Claude threads show a compact-before-send notice |
| 57e666e2c1 | 2026-11-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | chore(computer-use): pin Cua Driver 0.40.1-goat.1 (#2680) |
| 580bd8593a | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(desktop): the macOS helper reports each mouse press with its own time (#1504) |
| 580ea6d253 | 2026-11-15 | CODE | REJECT:inferred mechanism without observed OS evidence | appimage-zygote-outlives-mount | coordinator | fix(desktop): AppImage quit no longer leaves zygotes running on an unmounted image |
| 5848f0e541 | 2026-12-06 | DUP | DUP | 550a80e65f | patch-id | S4-Browser R2 polish: remove coarse remote-echo override (P1-1), settle echo TTL post-CDP (P2-1), atomic human |
| 5851b8aca4 | 2026-03-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix: trust node-pty install scripts on linux (#1451) |
| 5856d1fd15 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(computer-use): a stuck driver call no longer stalls the whole cell (#2148) |
| 585702b4a4 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2-host-service ssh: nested jump route test links the hop program on POSIX instead of copying it |
| 58692df0d2 | 2026-02-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | Split send state into explicit worktree and turn phases |
| 586f000aa6 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_hot_w2_catalog_desk: W2-catalog: MCP catalog moved into goat2-host-mcp-catalog (approved goat2_hot_w2_ca |
| 588a741b22 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(browser): prevent agent self-lockout, isolate JS dialogs, fix unfocused Enter/scroll/drag & clean UA (BD-2 |
| 58916b6554 | 2026-10-09 | CODE | REJECT:refactor |  | goat-si_goat_09 | refactor: home directory comes from a HostProcessHomeDirectory reference (#17628) |
| 58a8d653a8 | 2026-02-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | Force-remove dirty git worktrees during orphan cleanup |
| 58c7e9f99d | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(acp-registry): keep sign-ins across launches, sign-out removes the kept key (review of c36434a8a6) |
| 58ce77820f | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | cua(live-view): S3+S4-CUA paired-person desktop app live-view takeover & input |
| 58e62d949d | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_09 | chore(chase): record N16 follow-up db2b1a4803 merged into chase/t3-261114-next at cb3d03bdce |
| 590accc479 | 2026-12-02 | CODE | NEW macos-data-volume-canonical-root #89 |  | coordinator | goat2(sandbox): refuse write_paths resolving under /System/Volumes/Data to a forbidden root (macOS autofs /hom |
| 5918f92cd4 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | docs(mcp): give outside clients the core tool listing (#1799) |
| 591bd2b211 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_parity: mesh-30 phase 1 (PRD perf.md #14): fake 30-machine host, runner scripts/mesh-30.sh, gate that re |
| 59226fd33f | 2026-11-30 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | goat2_screen_run_1c: P3-S slice 1c: per-thread screen-cell supervisor + screen_run MCP wiring (real cells for  |
| 59297c98aa | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(server): a run left preparing with nothing preparing it fails, so Retry works (#3595) |
| 59342c93ab | 2026-12-05 | DUP | DUP | 491a352c38 | patch-id | goat2_fleet_update_ops: goat2_fleet_update_ops: docs-only: fleet update ops lane doc (version table, auto-upda |
| 5949e406a2 | 2026-11-25 | CODE | REJECT:ui-only |  | goat-si_goat_09 | fix(web): translate integration and connection settings (#3908) |
| 594dbe5f0b | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(fleet,ws): fail-closed Hub-first fleet updater barrier and bound WS panel/workspace queues |
| 598171a316 | 2026-11-15 | CODE | REJECT:test-only |  | goat-si_goat_09 | test(antigravity): pin the native CLI manifest parser and its host allow-list |
| 5985966658 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_09 | goat2_win_codex_npm: drop the npm-shim -> native codex.exe mapping; codex.cmd is refused with the native binar |
| 5989de44a2 | 2026-09-03 | CODE | REJECT:ui-only |  | goat-si_goat_09 | fix(mobile): keep store screenshots free of system banners and show dictation (#9548) |
| 598f9dfd1f | 2026-12-05 | CODE | REF macos-temp-path-realpath-alias #96 |  | coordinator | goat2_worktree_projects_h3: goat2_worktree_projects H2+H3 in one squash (H3 is stacked on H2 ddc1096ad03 and e |
| 59a50db2a7 | 2026-10-14 | CODE | REJECT:test-only |  | goat-si_goat_09 | test(memory): exercise real hub replicas and automatic resolution |
| 59a75856ed | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_neon_w7_3a_ratchets_guards: chore(web): W7-3a wire pnpm check:ratchets (10 baseline-ceiling ratchets), p |
| 59ae0c3cc3 | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(server): Cursor history on large accounts loads in pieces and keeps what was read (#38567) |
| 59b2a345e2 | 2026-11-10 | CODE | REJECT:windows-only |  | goat-si_goat_09 | perf(ssh): a Windows live fact reads the ps -W row without starting awk (#2789) |
| 59bf13b5d2 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat(memory): activate guarded RPC routes and shared server graph |
| 59fa0dbfc8 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(site-notes): wire screen.run tab site notes and close Terra P1/P2 findings |
| 5a1772fe33 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(cua): agents and Settings stop calling computer use available while agent connections fail |
| 5a1b245e4e | 2026-12-01 | CODE | REF macos-temp-path-realpath-alias #96 |  | coordinator | goat2_mcp_coding: P5-M: mcp_worktree compares canonical paths (fix-forward of the macOS post-merge red at b194 |
| 5a2097a039 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_fleet_macos_memory_pressure_ts: Machines card says Memory available (Activity Monitor / Task Manager / M |
| 5a23eb412c | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(desktop): log writer blocks itself when its names cannot be made safe; appends check fstat for one link (r |
| 5a25c81fe1 | 2026-11-08 | CODE | REJECT:release-ci |  | goat-si_goat_09 | Deploy apps/marketing from d79a046a13061cb04b873ec3c68fb6e119c12614 |
| 5a26e20da1 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(server): ping clients and credit event loop stalls before closing idle sockets (#2438) |
| 5a287d4dcd | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2: address Opus 5.5 R1 review findings F1/F2/F4/F9 (drop item.ordinal fallback, strict packaged key fail-c |
| 5a2d79a44c | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_09 | goat2_fleet_health_childsync_contracts: goat2_fleet_health_childsync_contracts: contracts-only P1-03.1: OpenCo |
| 5a2ead36ab | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_09 | goat2_deflake_fleet_naming: stop the fake tailscale by process group (light check P2s) |
| 5a40017a70 | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(worktrees): bound holder scans by distinct paths |
| 5a4a24de47 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_09 | docs(chase): record SF3 round 9 memory refusal audit |
| 5a6e458a59 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(memory): enforce cursor limits and strengthen WP4 contract coverage |
| 5a81094d7f | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_ts_bot_home_p1: TS-only P1-04.1 (GOAT 1 #3367/#3474): the bot right panel stays mounted across the docke |
| 5a8faf1787 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(server): moving or deleting a note keeps an edit made at the same moment (#1082) |
| 5a95544c2d | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_fleet_health: dev-machine-check refuses a machine where cargo does not run rustc through kache or builds |
| 5a9569eebf | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | chase(t3): land the rest of cycle 261028 as one combined PR (#1982) |
| 5a959c29b7 | 2026-11-16 | CODE | REJECT:ui-only |  | goat-si_goat_09 | fix(mobile): a long routine-run reply can be read in full, and run times survive bad locales, zones and times  |
| 5a982c2cda | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2(host): fix Round 1 review P1/P2 findings in fleet_updater and host_prepare |
| 5a9c664b3e | 2026-10-09 | CODE | REJECT:refactor |  | goat-si_goat_09 | refactor(usage): Cursor account usage comes from provider-cursor (#17578) |
| 5abc8be29f | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | fix(cua): follow window glow and retire idle border (#2171) |
| 5acc12a545 | 2026-10-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat(ssh): show runtime status and support manual updates (#342) |
| 5ad0622a37 | 2026-10-25 | CODE | REJECT:test-only |  | goat-si_goat_09 | test(client-runtime): goatBot stamp tests hold in any device locale (#1539) |
| 5ad789131a | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat(server): clients can list and open GOAT Bot's saved files (#2603) |
| 5ae77c0d63 | 2026-06-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat(relay): Add managed relay tunnels and APN service (#2837) |
| 5af64bc793 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_pen2: R-A slice 3c: path race follow-ups: relay-only races skip the head-start gate, each URL races once |
| 5afb8c3082 | 2026-10-27 | CODE | REJECT:ui-only |  | goat-si_goat_09 | fix(web): pin computer and browser use to the thread that started them |
| 5b1b35c773 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | [codex] Preserve desktop shell environment probe failures (#3383) |
| 5b1c9221f9 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_desktop_permguide_ff: G6 S13: show_permission_guide target with any key besides bundlePath/name refused  |
| 5b224fa82c | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat(desktop,server): macOS agent connections detect a person's input and pause computer use (#1426) |
| 5b2ffb84bf | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_mobile_draft_replace_slide: mobile: new-thread host threadId handoff updates route params in place (no i |
| 5b39291ac3 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | Add provider workspace inventory contracts |
| 5b629a78ab | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_09 | pr-assets: #1377 linux-readiness-before-light.png, linux-readiness-after-light.png, linux-readiness-before-dar |
| 5b715cc13c | 2026-10-21 | CODE | REJECT:refactor |  | goat-si_goat_09 | refactor(web): resuming an interrupted run lives in its own hook (#23087) |
| 5b77eccc59 | 2026-10-12 | CODE | REJECT:ui-only |  | goat-si_goat_09 | fix(web): separate Priority from the thread roster and unclip the GOAT brand |
| 5bb74b1fff | 2026-12-05 | CODE | REJECT:release-ci |  | goat-si_goat_09 | cua/screen: add embedded daemon transport, Win/Linux lifecycle, monotonic cursor sync, and Windows clippy fixe |
| 5bed8e4df6 | 2026-10-20 | CODE | REJECT:inferred without observed platform evidence | appimage-stale-mount-search-path | coordinator | fix(desktop): an AppImage launch drops earlier launches' mount dirs from the server PATH (#18808) |
| 5beef02129 | 2026-11-20 | CODE | REJECT:refactor |  | goat-si_goat_09 | refactor(ssh): move remote port picker script |
| 5bf69b58e8 | 2026-12-04 | MERGE | REJECT:refactor |  | goat-si_goat_09 | merge origin/goat2 (slice 1 landed as f4d80bc6b49) into goat2_no_pre_exec_ff |
| 5c03804bac | 2026-03-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | Improve changed-files tree UX and harden attachment path handling |
| 5c03fb62c4 | 2026-03-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | Add Antigravity to supported editors in Open menu (macOS, Windows, and Linux) (#841) |
| 5c1139911e | 2026-12-05 | DUP | DUP | 5578b101b2 | patch-id | goat2_spawn_cloexec_s23_host: goat2_spawn_cloexec_s23_host: macOS CLOEXEC spawn leak slice 23 (goat2-host): Pe |
| 5c12e43b32 | 2026-11-14 | CODE | REJECT:test-only |  | goat-si_goat_09 | test: four flaky checks wait on what they depend on (ssh ports, tab-limit fence, hold release, Linux smoke) (# |
| 5c1e337eef | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_hot_1b_worktree: PART_HOT Wave 1b, worktree moved into goat2-host-worktree |
| 5c28794ebd | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_09 | docs(chase): record U08 preview-control ports and verification |
| 5c3aa07dff | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | runtime updates: probe and update each runtime through its own install channel with the host-recorded login PA |
| 5c40cbd96a | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_mobile_conn: M-A S1: goat-pen native module, the phone's link to a goat2 host over Pen 2: Go WebSocket-o |
| 5c4c65f41f | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat/goat2-pi-verify-05-82d4c9430936cd85 (b |
| 5c58a5e0c0 | 2026-11-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat(computer-use): GOAT's own input guards are an opt-in strict mode, off by default (#2379) |
| 5c5a92658e | 2026-11-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | perf(screen): an unchanged app observe costs a few hundred bytes instead of over a kilobyte (#2351) |
| 5c63815a91 | 2026-12-01 | CODE | REJECT:product-feature |  | goat-si_goat_09 | goat2_lifecycle2: R-L2 S5: scripts/install-goat2-server.sh + .ps1 (from R-L 2883ac54c5; v1 install-goat-server |
| 5c713c58cc | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_09 | docs(chase): append U64 review round 3 |
| 5c7b0507c6 | 2026-12-05 | CODE | REJECT:product-feature |  | goat-si_goat_09 | Fail closed for Linux archive and Debian update installs |
| 5c8c4d9d7b | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | feat(desktop): a closed gateway in main forwards a Pen member's GOAT to the renderer over one capability URL |
| 5cc5bf61fe | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | R-L2 S9b: update uses system tar/curl (no new crates) and rolls back a failed switch |
| 5cfb8cfb9d | 2026-10-19 | CODE | REJECT:release-ci |  | goat-si_goat_09 | ci: run goat-ci on GitHub-hosted ubuntu-24.04 runners (#435) |
| 5d02f9b2fd | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_09 | goat2_p0_host_mesh: client-gated star on headless workers, 512/64 DeliveryListener caps, and jittered establis |
| 5d14c0e968 | 2026-09-08 | DOCS | REJECT:docs-only |  | goat-si_goat_09 | fix(desktop): use official logo in macOS installer (#10819) |
| 5d2406bb3b | 2026-10-20 | CODE | REJECT:ui-only |  | goat-si_goat_09 | fix(web): release orphaned diff comment drafts (#18430) |
| 5d4a8d8bc7 | 2026-12-03 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | goat2_n12_1530_linux_flakes: Linux flake and tip-red deterministic test fixes (service_cmd ETXTBSY, usage_ledg |
| 5d4f26a2d0 | 2026-12-05 | DOCS | COVERED macos-disclaimed-executable-external-volume-hang | cluster member, not cited | coordinator | goat2_p0_cua_privacy_docs_final: lane doc: P0-01.2 landed (ce66008d8d5); P0-01.1/.3 confirmed defect, owner wi |
| 5d6e5ed45e | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(cua): window text no longer restarts the driver, read-back stays near and inside the call, and preview ref |
| 5d87b939f6 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(server): bound workspace finders and symlink scans |
| 5d9eb18312 | 2026-04-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix: don't let un-updateable builds check for an update (#1808) |
| 5da55957d4 | 2026-09-28 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat: save Bitbucket credentials from Source Control settings (#14103) |
| 5da9c9ec5a | 2026-11-18 | CODE | REJECT:test-only |  | goat-si_goat_10 | test(server): the config-lock switch case no longer waits on the real clock |
| 5db3ab3730 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(cua): a macOS input error after dispatch tells the agent it may have acted |
| 5dbed6c30a | 2026-11-18 | CODE | COVERED-NOT-CITED | POSIX group reaping does not show detached descendants escaping or SIGTERM resistance; Windows case is inappli | coordinator | fix(server): reaping a recorded Claude CLI takes the group it still leads |
| 5dd494cd6f | 2026-11-27 | CODE | REJECT:test-only |  | goat-si_goat_10 | test(eval): carry Bot and memory evaluation improvements (#3974) |
| 5ddaab8947 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | pr-assets: #1546 linux-before-light.png, linux-after-light.png, linux-after-with-1540-light.png, linux-before- |
| 5de8e9d1ae | 2026-03-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix: properly emit update metadata for intel macs (#446) |
| 5df9283b89 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | Record pressure banner ratchet fix for train 46 |
| 5e0e21b57a | 2026-11-23 | CODE | REJECT:release-ci |  | goat-si_goat_10 | ci(desktop): summarize macOS release download and bundle sizes (#3856) |
| 5e11361a16 | 2026-10-18 | CODE | REF sigterm-ignored-needs-kill-escalation #97 |  | coordinator | fix(ssh): port forwards die with their owner and teardown is bounded (#378) |
| 5e13f53571 | 2026-04-16 | DOCS | REJECT:inferred without observed platform evidence | symlink-target-trailing-newline | coordinator | fix: remove trailing newline from CLAUDE.md symlink (#2052) |
| 5e14182e0d | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | cua: startup phase timeout test waits up to 30 s for readiness, deadline in virtual time |
| 5e14737152 | 2026-08-15 | CODE | REJECT:ui-only |  | goat-si_goat_10 | fix(web): scale command details with code font (#6510) |
| 5e5f6915a3 | 2026-11-23 | DUP | DUP | 42e5be36a2 | patch-id | fix(server): each Antigravity Google sign-in stays in its own instance (#39485) |
| 5e61c065ec | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_10 | goat2-host-service ssh: red tests (review R1): Windows ssh/scp only from the OS system folder, typed ClientMis |
| 5e6fcfc4e2 | 2026-12-04 | MERGE | REJECT:refactor |  | goat-si_goat_10 | Merge branch 'dev' of https://github.com/goat-si/goat into test/super-room-handoff-recovery |
| 5e860bbed4 | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat2/goat2_notifications-c8b090f39d131e82  |
| 5e8667842d | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat(contracts): computer use helper protocol and stable macOS element refs (#1207) |
| 5e9f4d31ae | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs(chase): record next3 N10 verification and handoff |
| 5ea5a80a83 | 2026-08-18 | CODE | REJECT:ui-only |  | goat-si_goat_10 | fix(marketing): Safari gets the arm64 Mac download (#7473) |
| 5eaa862aa8 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_pen_connection_path_join slice 3: Part 10 #2b join with a six-digit code on both screens, no account and |
| 5eab021a51 | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | perf(web): stop rendering hidden terminals (#9718) |
| 5eace9d72a | 2026-11-28 | CODE | REJECT:ui-only |  | goat-si_goat_10 | feat(web): Paper bot home 1:1 (2R-1, FF-1, U8-1, 12P-1, rail search) on generated parts; Planned shells; remov |
| 5eb14e4c01 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2(browser,host,desktop,web): cap observe payload safely, fix CJK IME composition, and mount agent cursor o |
| 5ed53fecac | 2026-10-25 | CODE | REJECT:grant propagation and process caching not independently reproduced | macos-tcc-grant-propagation-delay | coordinator | fix(desktop): a just-granted macOS permission no longer reads as missing (#1603) |
| 5ed8945a00 | 2026-11-28 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat(cua): harden browser guards, host safety signals, and native desktop helpers (#4005) |
| 5efa100163 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_fleet_health_kache_daemon: dev-machine-check starts a stopped kache daemon once and fails only if it sta |
| 5f12fb1b81 | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs(memory): record WP3 completion decisions (rev 11g) |
| 5f22539563 | 2026-09-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | chore(review): keep review bots out of the vendored .repos references (#12333) |
| 5f368a4e34 | 2026-12-07 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs(artifacts): P1-A store design (contract, write protocol, quotas, recovery, AT split) |
| 5f58a6ce16 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | chore: rename internal T3 comments, identifiers and dev names to GOAT (#945) |
| 5f5b9f402d | 2026-10-19 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat: turn T3 Connect off and show GOAT Connect as coming soon (#421) |
| 5f7becf386 | 2026-04-13 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat: Add Kiro editor support to open picker (#1974) |
| 5f7ce53eca | 2026-11-19 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat(settings): move individual and selected memories |
| 5f993bbd57 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | chore: the disabled Connect stack and its relay use GOAT names (#1759) |
| 5fa104c9ad | 2026-10-26 | CODE | REJECT:windows-only |  | goat-si_goat_10 | fix(computer-use): pin Cua Driver 0.37.0-goat.3 so long windows keep their controls |
| 5fc1c5cb4c | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | perf(server): SQLite checkpoints no longer block the event loop (#19324) |
| 5fe6fd8be6 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | paper part9: tabs confirmed, Pulls/Usage in the account menu, lock-screen fix, note board N2, boards arranged  |
| 5fe7568e87 | 2026-10-11 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat: open T3 Code from a link with a prompt ready to send (#18454) |
| 5ffd8a0924 | 2026-11-29 | CODE | REJECT:inferred without OS reproduction | macos-monotonic-clock-pauses-during-sleep | coordinator | goat2_thread_actions: P5-T slice 2c snooze wake timer: when a snooze runs out the host retires it as v1 mark-u |
| 6026303edd | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | Add push signing credentials and presence logic |
| 602e4fce06 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_tcc_hint: host_status and the fleet sample list workspace folders that do not answer (HostFolderNotRespo |
| 603378136a | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_thread_actions_parity_fake: goat2-parity fake codex answers the host title-generation calls (mcp list -- |
| 604c36fb3e | 2026-12-05 | DUP | DUP | 44b7372676 | patch-id | t31 goat2_tcc_stable_identity@86c05e42aec (desk resolved: crates/goat2-host-service/src/service.rs ) |
| 609d18c033 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | List verified build outputs as protected inventory |
| 60b16d1f28 | 2026-06-19 | CODE | REJECT:refactor |  | goat-si_goat_10 | [codex] Refactor desktop app Effect services (#3185) |
| 60bff40d6d | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(server): a changed Codex subagent limit waits for a quiet thread, and GOAT records only config Codex loade |
| 60dc4af916 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | [codex] Structure desktop build script failures (#3452) |
| 60dd8f0269 | 2026-11-20 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs(chase): record U49 deferral ruling and gate |
| 60f6dd3a4d | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | Carry browser sessions downloads passkeys and site notes forward |
| 60fee09824 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_host_inbox_clamp: inbox feed clamps wire items (C5-21: clamp_for_wire on the feed's fresh copies before  |
| 61050c40e4 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(ci): a quick run that selects too many tests for test-changed runs the full suite |
| 610b3ab7d6 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_engine_acp-agy-usage: P2-B compliance: Antigravity usage only through the unmodified agy CLI (agy --vers |
| 6110bbaf78 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(cua): readiness checks the route agents use to start computer use |
| 612b4118f0 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(server,web): Fleet draws one node per physical machine (#1252) |
| 614194dc1e | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2: land C5-47 computer use app list/revoke contracts (squash of goat2_contracts_c547 @ 75df1990207) |
| 61496cd20a | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | C5-23 review fixes: read_directory_failed is failed_precondition (as the files module refuses an unreadable fo |
| 614aacf844 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_contracts_c539: C5-39 worktree inventory UI contract: list_worktrees (reserved read, rescans, 4 MiB inve |
| 614b432a79 | 2026-10-14 | CODE | REJECT:inferred without observed platform evidence | macos-sqlite-checkpoint-fullfsync | coordinator | fix(server): make SQLite checkpoints durable on macOS (#19304) |
| 61514c1294 | 2026-07-31 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat(cli): `npx t3 pair` - generate QR code from a running server (#4955) |
| 616819ac17 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(shared): checkpoint WAL without blocking the event loop (#21799) |
| 6169f71988 | 2026-11-16 | CODE | REJECT:test-only |  | goat-si_goat_10 | test(server): a detached execution settles its row and frees its thread; detach in the general lane (upstream  |
| 618761a2d6 | 2026-10-21 | CODE | REJECT:inferred without OS reproduction | pnpm-cross-device-store-copies | coordinator | build(setup): leaner installs on Mac and Linux, cross-device store warning, setup-done marker (#22718) |
| 6190291048 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix: new threads move from draft to Working in one step |
| 61903e977a | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_files: P3-F: descriptor listing and anchored write version check for MCP workspace.list/write (P5-M): li |
| 61a698902d | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs: lane goat2_perf_host_memory: coordinator decisions (fold deferred, jemalloc dropped, Codex arena note) |
| 61aade9ea4 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | [codex] Preserve desktop asset probe failures (#3373) |
| 61b1450de5 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | t31 goat2_tcc_hint@63d0f94106d |
| 61b3fd3307 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | goat2_cua_helper_parity: docs-only: goat2_cua_helper_parity lane record (outcomes, verification incl. post-mer |
| 61b8d3e0a0 | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(computer-use): restore launch grants and screen input errors (#2769) |
| 62034d6994 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs(chase): record upstream lane U01 |
| 6204cf9ddd | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | OS side effects: rule set, os-side-effect-apis ratchet, silent bot banners, no browser on redirects (#4134) |
| 62144bf0f8 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(desktop): read Chromium cookies stored as text (#19377) |
| 623ff6ba1f | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_10 | goat2_ui_botchat_fix: the bot chat shows messages and decision items only (owner 2026-11-30, after Neon's BotC |
| 624ff30f12 | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs(memory): finalize the WP2 store and service plan |
| 62508c0b0a | 2026-11-28 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat(thread-store): startup bench, fewer syncs on settlement, v1 rule ports, design doc |
| 6255619cc5 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_pr_card_state@cda4916a82f onto train-31 stack (desk conflict resolution: goat2-contracts codegen.rs/sett |
| 6268c302d2 | 2026-10-14 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat(memory): assemble durable processing status with bounded reads |
| 626aad5742 | 2026-12-05 | DUP | DUP | 5a2097a039 | patch-id | goat2_fleet_macos_memory_pressure_ts: TS-only: Machines card says Memory available (Activity Monitor/Task Mana |
| 627466f301 | 2026-12-06 | CODE | REJECT:test-only |  | goat-si_goat_10 | goat2_deskA_p1_demo_stack: Part 1 demo stack, one squash: goat2_p1_demo_startup@106317103f2 (cold card snapsho |
| 62a812d195 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | Add remote UI thread starts and CUA audit history |
| 62b6725f65 | 2026-11-10 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat(goat-bot): chat drops iMessage bubbles and bot work stays out of Threads (#2807) |
| 62bb97428a | 2026-08-15 | CODE | REJECT:ui-only |  | goat-si_goat_10 | fix(web): contain long approval commands (#6503) |
| 62d475b03e | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_p5k_cleanupflake3: P5-K: orphan fork cleanup git deadline 30 s (background, no command lock; only a same |
| 62df3dc071 | 2026-11-10 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | perf(ssh): a fact is stored without starting mkdir once its directory exists (#2790) |
| 62e1cbc086 | 2026-12-02 | CODE | REJECT:ui-only |  | goat-si_goat_10 | fix(web): resolve UX-P10-ACCOUNT R1 review findings (F1-F9) |
| 630681fed2 | 2026-11-30 | CODE | NEW open-file-soft-limit-emfile #90 |  | coordinator | goat2_host_nofile: goat2-host raises its RLIMIT_NOFILE soft limit toward the hard limit at start (once per pro |
| 630f47a215 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(dev): long-running dev servers no longer leak memory when other worktrees install |
| 6314788600 | 2026-10-25 | CODE | REJECT:windows-only |  | goat-si_goat_10 | fix(desktop): settle works for windows with no focused element (#1612) |
| 6317715c9d | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | Select speech helper by release target |
| 63495601d4 | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_10 | feat(terminal): wire Windows Named Pipe transport, hc.exe start, and TUI relay |
| 63542058d9 | 2026-12-05 | DUP | DUP | 10365f8379 | patch-id | test(forge_wiring): deflake vcs_live_status local/remote revision races |
| 636cb79129 | 2026-11-30 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat(host/bot): bot runtime (full, rebased on goat2 d0178bf; settings through host.inner.settings; handoff/sec |
| 637a983519 | 2026-10-13 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat: cloud agent provider foundation (#171) |
| 6391be2729 | 2026-09-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(server): newer Codex models get T3 Code's instructions again (#13547) |
| 639e161524 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_mobile_m01_direct_addrs: mobile m01: the phone dials the direct addresses its Pen node told it (merged w |
| 63b00871a8 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(memory): connect bounded space selectors and intent commit ports |
| 63b38c6fd2 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | goat2_runtime_autoupdate_v2_docs: docs-only: lane doc goat2_runtime_autoupdate_v2 (root causes of the cc VM Co |
| 63cd19e637 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_list_refs: list_refs git ref listing for the new-thread picker: closed list_refs frame + CommandValue.li |
| 63e705c130 | 2026-12-07 | CODE | REF listen-only-event-tap-prompts-input-monitoring #79 |  | coordinator | fix(cua,macos): no Input Monitoring prompt from the human-input watcher; first-run findings (#4154) |
| 63eb0429f4 | 2026-08-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | perf(desktop): cut macOS signing calls by 81% (#8093) |
| 63f39f9db0 | 2026-11-29 | MERGE | REJECT:inferred without observed platform evidence | openpty-winsize-pointer-platform-signature | coordinator | merge goat2_engine_claude_linux_clippy: clippy clean on Linux - openpty takes the window size as a raw pointer |
| 6401f7b82d | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | t31 goat2_win_ssh_pin@8a38f40d0c1 |
| 641a9e2364 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_mobile_conn: M-A S2: phone identity = 32-byte Noise key (R-A IdentityFromNoiseKey), cancellable Pen open |
| 641ef71670 | 2026-11-29 | CODE | NEW openssh-proxycommand-sighup #92 |  | coordinator | docs: R-0 Pen relay measurement method (sampler, sources, limits, synthetic example; live numbers in the priva |
| 6438f7688a | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(antigravity,acp): settle held prompts, escalate Stop, unblock handoffs, and quarantine session/load replay |
| 6440982165 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2(host,cli): add human-privileged settings updates and full domain CLI subcommands |
| 645b037c9e | 2026-02-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | Add configurable terminal keybindings loaded from ~/.t3 |
| 6461b91f79 | 2026-12-05 | DUP | DUP | 17cf96fa8d | patch-id | goat2_updater_parity@b1fb22059476 onto train-31 stack (desk conflict resolution: crates/goat2-host-service/src |
| 6463da3147 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | Add ephemeral agent cursor host frame |
| 647a7f4475 | 2026-11-18 | CODE | REJECT:test-only |  | goat-si_goat_10 | test(memory): cover byte boundaries and wide projections |
| 647cc27362 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_engine_codex_program: EngineSession::running_program / program_status (default None / Unknown; synchrono |
| 648f0676bd | 2026-03-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | Add VS Code Insiders and VSCodium to Open In editor picker (#1392) |
| 64a2918572 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_pen2: R-A slice 7: addrs edge cases: the view keeps a signer newest addrs record whatever the replay ord |
| 64a3cd6d7d | 2026-08-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(server): separate trial cleanup from handoff retention |
| 64b0bdf2dc | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs(chase): lane N9b record and row (4 rows READY at 7fe3d68aa5) |
| 64bde42aef | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_10 | ci: check Windows product targets on Windows-sensitive PRs (#4143) |
| 64c8a896aa | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | cua/engine: make timeout-suspect recycle test platform-neutral and load-safe |
| 64d21bd6d2 | 2026-03-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix: Prevent sidebar project dragging when using macos control+click to open context menu (#873) |
| 64e61638a9 | 2026-12-05 | DUP | DUP | 39085494c6 | patch-id | t31 goat2_timeline_media_fix@81171a42aa1 |
| 64fc04ba70 | 2026-10-23 | CODE | REJECT:refactor |  | goat-si_goat_10 | refactor(ssh): move runtime foundation types and helpers out of tunnel.ts (#826) |
| 65026147fb | 2026-11-12 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat(server): fork a thread into a new worktree (#2998) |
| 6517bd74ca | 2026-11-17 | CODE | REJECT:ui-only |  | goat-si_goat_10 | fix(web): a browser whose own server ended its session says so and stops retrying (#3592) |
| 6518b3b20e | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2(mcp): MCP-2 describe/call/screen_run, outbound cap, envelope & instructions parity |
| 6518c8243d | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(server): preserve config changes while the initial snapshot loads (#18406) |
| 65250c7e15 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | design: Part 1 Paper exports; lanes E host, F ui, G desktop + GOAT 2 (Dev) build |
| 6532ce6d50 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(client): the registry refuses a Pen route while the gate is closed; a discovery link opens with its releas |
| 655a489e95 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | S4-Browser R1 fixes: close all 4 P0s and 5 P1s + P2/P3 hardening |
| 655dfbe8ba | 2026-10-07 | CODE | REJECT:ui-only |  | goat-si_goat_10 | feat(web): old Claude threads compact on send instead of stacking notices (#16631) |
| 655ec96be5 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs(chase): record N10 exact-head gates and second review fixes |
| 656b1913f4 | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | goat2_p1_providers_ledger: docs-only: lane ledger goat2_p1_providers final verdicts and slice evidence (light  |
| 6573339aa4 | 2026-10-19 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs: agentic Kubernetes design — goals, controller, self-healing, resources and fallback chains (#501) |
| 657ad5c671 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(memory): retain authoritative snapshot selection metadata |
| 658393165e | 2026-10-12 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs(devlog): roadmap for one GOAT environment per host (#1) |
| 65862d2d6d | 2026-11-07 | CODE | REJECT:windows-only |  | goat-si_goat_10 | fix(memory): imports work on Windows and explain what blocked them (#2619) |
| 65864e8f33 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | goat2_credits_renningg: docs-only: forward attribution for GOAT 1 contributions carried into GOAT 2: CREDITS.m |
| 6595887d29 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2(browser,screen): unify local environmentId, auto-reveal agent tabs, and wire full browser ops |
| 659b87fef3 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_n5_1520_agent_cursor: N5 agent cursor: native macOS agent cursor overlay merged onto the W2 crates and N |
| 65a9a3dc77 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs(chase): record U37 review r1 btrfs deferral and final gate |
| 65c1dce838 | 2026-11-30 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | goat2_engine_acp-signin-flake: P2-B tests: fake agy scripts are written via a separate cp process, so a siblin |
| 65c608e473 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2(client-runtime,mobile): CORE-P9 full GOAT 2 adapter, bot/media/git/diff/secret/QR/HTTP-tunnel wiring |
| 65d6733c24 | 2026-10-12 | CODE | REJECT:test-only |  | goat-si_goat_10 | test(contracts): verify SSH workspace RPC scope middleware |
| 65f45c99ab | 2026-11-07 | CODE | REJECT:ui-only |  | goat-si_goat_10 | fix(web): restore the sidebar state after relaunch |
| 65fe5856df | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s7_mesh: macOS CLOEXEC spawn leak slice 7: goat2-host-mesh vcs_refs list_refs git spawn un |
| 65ff4a6ff1 | 2026-10-26 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat(cua): hosts list their running apps with names and icons for people |
| 6605c1d475 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | pr_card_state S2: headless pr_sync, card PR/watch/backgroundWake projection, watch toggle, refresh stream, mer |
| 661ed4ba20 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_lifecycle2: R-L2 S4c: goat2-host service install/restart/uninstall enabled (systemd --user): loaded-job  |
| 662148dd29 | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(desktop): tooltips no longer open under the macOS traffic lights (#17726) |
| 664451c296 | 2026-03-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | Replace prompt dialog with inline rename in sidebar |
| 664499c92e | 2026-08-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | Limit physical key fallback to non-Latin layout output (#4469) |
| 664bd5e524 | 2026-10-08 | CODE | REJECT:refactor |  | goat-si_goat_10 | refactor(provider-acp): move the shared ACP adapter into its own package (#17354) |
| 6658057177 | 2026-11-12 | CODE | REJECT:product-feature |  | goat-si_goat_10 | feat(pen): v1.3 contract and vectors for phone pairing, no daemon change (#3036) |
| 666d50fbb7 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_p0_host_send_stall: P0: an unknown send mode is invalid_params and never fences the thread; store-refuse |
| 66742deb1f | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_deflake_fleet_naming: deflake naming::tests::a_child_that_keeps_stdout_open_cannot_hold_the_read |
| 6676f9c83b | 2026-08-11 | CODE | REJECT:ui-only |  | goat-si_goat_10 | fix(mobile): stabilize thread composer and interactions (#5986) |
| 667cbb932e | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(scripts): build the computer use helper without --ad-hoc again (#1350) |
| 668d35e752 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | records(N14): round-3 review of db856aaa01 (APPROVE WITH NITS) and the reviewer's call-site test (copied from  |
| 6692d492eb | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(packaging): say why the Linux launcher names com.t3tools.T3Code |
| 669445a770 | 2026-10-19 | CODE | REJECT:refactor |  | goat-si_goat_10 | refactor(client): use Effect functions across web desktop and mobile (#21998) |
| 66a40312af | 2026-11-08 | CODE | REJECT:ui-only |  | goat-si_goat_10 | fix(mobile): the scroll-to-end circle no longer covers the fading Working pill when a turn ends (#2715) |
| 66c326b8c4 | 2026-04-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | Redesign model picker with favorites and search (#2153) |
| 66c703d3c7 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(tailscale): Tailscale HTTPS is advertised only when it reaches a GOAT server |
| 66e9ff30ee | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | test(web): bot-home baselines recaptured (rail Inbox counts per request: 3 in the demo) |
| 66ee628e08 | 2026-10-23 | CODE | REJECT:inferred without observed platform evidence | node-exit | coordinator | perf(scripts): check:changed finishes in about 10 s (#23581) |
| 66f09060b8 | 2026-12-05 | CODE | REF tcc-grant-follows-binary-path #97 |  | coordinator | launchd: run the service from its stable copy; update swaps it atomically and reverts on failure; docs |
| 670a554a45 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_bot_runtime: P2-E slice 2b: frozen first-message brief for a new bot session (v1 channelBotSessionBrief: |
| 6713504444 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | goat2_search: search: newest first is deterministic when times tie (owner top priority; fixes the pen-linux fl |
| 67233bb05a | 2026-10-27 | DOCS | REJECT:docs-only |  | goat-si_goat_10 | docs(chase): record the Cua Driver 0.38.0 cycle and goat.3 pin (#1840) |
| 672400a7da | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(provider-cursor): read Cursor account usage from api2 with team history (upstream 497aac20f7) |
| 672ca4d711 | 2026-11-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(server): bundle css-tree's data so the packaged CLI starts (#3789) |
| 6768f3ec7a | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_10 | fix(server): a remote update points the service unit at the runtime it committed |
| 677145a6f6 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_10 | goat2_ts_composer_machine_picker: TS-only: S2 Run on rows list each machine projects (get_machine_new_thread_o |
| 677d1527c3 | 2026-10-05 | CODE | REJECT:inferred without observed platform evidence | ubuntu-apparmor-chromium-userns-sandbox | coordinator | feat: agents can show HTML pages inline in threads (#15968) |
| 677e5394e3 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(server): MCP tools to list, remove, and clean up worktrees (#163) |
| 67857d7869 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Add checked worktree quarantine handoff |
| 678f23a699 | 2026-09-03 | CODE | REJECT:inferred UI behavior without OS reproduction | macos-missed-keyup-quit-shortcut | coordinator | fix(desktop): restore second-press quit fallback (#9485) |
| 679a06f665 | 2026-11-15 | CODE | REJECT:test-only |  | goat-si_goat_11 | test(server): the usage-home fake Codex is a signed-in ChatGPT login |
| 679c34c096 | 2026-09-26 | CODE | REJECT:inferred without observed platform evidence | macos-keychain-prompt-remote-timeout | coordinator | fix(clients): hide duplicate Cursor Keychain prompts (#13870) |
| 67a9b55dae | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2(web,mobile,pen): composer 60fps fix, appearance host sync, error boundary, remote decisions, pen bridge  |
| 67b839723c | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(server): never offer the refused Antigravity 1.4.5 pin |
| 67bbb41416 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2(mobile): live Usage tab (Remaining, Tokens & cost) & Pen 2 session auth |
| 67c84e5e99 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_files: P3-F S14: workspace asset URLs answer cross-origin fetches (v1 non-credentialed wildcard CORS on  |
| 67cd1c84f5 | 2026-12-07 | CODE | COVERED sqlite-nofollow-macos-var-symlink | cluster member, not cited | coordinator | cxc/w8-external-mailbox-watcher-bounds-and-durability: Security Wave 8 L36 (P1-5/P2-2/P2-3/P2-4): external_mai |
| 67e05acf81 | 2026-10-19 | CODE | REJECT:inferred without observed platform evidence | macos-git-fullfsync-unsupported | coordinator | fix(server): fall back when checkpoint fsync is unsupported (#14411) |
| 67e2fe71d9 | 2026-08-19 | CODE | REJECT:inferred without OS reproduction | macos-browser-user-agent-intel-on-arm | coordinator | fix(marketing): never serve the Intel build to Apple Silicon Macs (#7477) |
| 6832638a8d | 2026-11-18 | CODE | REJECT:test-only |  | goat-si_goat_11 | test(server): the reaper group case never signals the runner's own group |
| 683aa87096 | 2026-09-13 | CODE | REJECT:release-ci |  | goat-si_goat_11 | build(desktop): bundle the main process and stage only its native externals (#11410) |
| 683f66d06d | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(web): keep the collapsed composer row, align it like the footer |
| 6841fa17d4 | 2026-03-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Scope changed-files tree PR to relevant files |
| 6844d43ecd | 2026-12-05 | CODE | REJECT:release-ci |  | goat-si_goat_11 | Require installed Windows app for desktop release verification |
| 6855d0b051 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Check effective file access on macOS |
| 687897276e | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(hub): edit a Remote Link Child's routes from Settings and agent tools, and finish #3119's traffic follow- |
| 6887b3a5d6 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Track native pressure event coverage for adaptive sampling |
| 688c83424d | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | records(next3-N10): N10 plan, ancestry check, decisions D1-D6 |
| 6891c77d3e | 2026-04-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Build for Windows ARM (#2080) |
| 689a882045 | 2026-06-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | [codex] Add native mobile composer and markdown (#3101) |
| 68a41058fe | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_terminal_tuigrid: P3-T terminal UI hand-off opens at the drawer's measured grid (was v1's default 120x30 |
| 68c2277f50 | 2026-09-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(composer): fold large pastes into text attachments (#11442) |
| 68d66c46ed | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(server): provider process records never fail server startup |
| 68d778ba50 | 2026-02-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | ugh |
| 68e8b9c993 | 2026-11-30 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | fix(host/worktree): load-tolerant worktree tests - git spawn retried on ETXTBSY (a fake git written while anot |
| 68f5a78de6 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | forge: re-run failed checks from the PR panel (GitHub) (#4156) |
| 6910655fb7 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(windows): phone store and UI receipts sync their folder on Unix only (WA-1) (#4163) |
| 6948b8443a | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(lifecycle): final review cdfd3e8de3 findings (signal stops are marked under the lifecycle lock; engines sh |
| 694d3ab842 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | cxc/w10-acp-bounded-io-and-zip-symlink: Security Wave 10 L46: ACP bounded IO, stderr cap, ZIP symlink/path-tra |
| 6958838214 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(acp): project and resume native child sessions (#21617) |
| 69725d6016 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_p0_cua_privacy_s2b_desk: goat2_p0_cua_privacy_s2b@070cfd8a63d replayed onto goat2 (parent landed in trai |
| 699da95689 | 2026-10-10 | CODE | REJECT:test-only |  | goat-si_goat_11 | fix(tests): use POSIX paths for the simulated macOS device host (#17241) |
| 69ab1c6bc0 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Add isolated per-thread screen cell child |
| 69adfcd9e7 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_fleet_scale_100_locate: goat2_fleet_scale_100_locate: locate_thread asks every machine of a 100-machine  |
| 69c2870bad | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(web): launch SSH worktrees and open remote threads |
| 69dfb7f09a | 2026-08-02 | CODE | REJECT:inferred mechanism without observed OS evidence | linux-appimage-url-handler-desktop-id | coordinator | fix(desktop): claim the t3code:// scheme default on Linux at startup (#5054) |
| 69f4042aa8 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(grok): preserve native question multi-select (#20881) |
| 69fc08bad8 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat: agent screen cards show the app's icon and float the screen in a padded well (#2050) |
| 6a15fcd7e1 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(mobile): register a connected iPhone when archiving for TestFlight |
| 6a30a1dfa9 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | test: agent surface conformance and live smoke harness (#792) |
| 6a347d4844 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(server): make soak Codex pass provider discovery |
| 6a8faf0739 | 2026-11-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(providers): opt in to MiniMax Code account quota (#3783) |
| 6ac09ae3e1 | 2026-10-12 | CODE | NEW launchagent-sessioncreate-locks-login-keychain #95 |  | coordinator | fix(release): run the Mac release runner where the login keychain is usable (#70) |
| 6ac2dd997e | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Deploy apps/marketing from 47c1f667eb9d9d8133b8b3496009ab14c1115ca3 |
| 6ae65e129c | 2026-10-20 | CODE | REJECT:inferred without OS reproduction | macos-node-set-type-of-service-einval | coordinator | fix(server): a macOS setTypeOfService EINVAL no longer kills the backend (#20414) |
| 6afbed3c36 | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Clear provider update actions while updating (#4676) |
| 6b048d5598 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | acc: add D32b Pi availability and Default-switched-to-Plan MCP code-cell/CUA checks |
| 6b0f89701d | 2026-12-04 | CODE | REJECT:implementation and tests do not establish a platform incident | unix-path-unrunnable | coordinator | no-pre-exec FF 4/4: git clone goes on to later PATH entries when one cannot be run, as execvp does |
| 6b34dafca7 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | no-pre-exec 6/6: production-pre-exec ratchet (ceiling 0) with a reasoned allowlist; backlog entry with the lan |
| 6b34e575f4 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2(cm-1): address Opus 5.5 R1 findings (omit innerCalls from model payload, cellId recovery, atomic live re |
| 6b3ea2cb1f | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | perf(memory): seed item counters once and apply changed deltas |
| 6b3f0f667a | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(acp): a late session/load response no longer leaves the session without model controls (#23586) |
| 6b43524f0d | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(desktop): include Chrome app text in macOS SnapShots (#11325) |
| 6b450c75b5 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | bye npm (#20148) |
| 6b4b19096a | 2026-09-24 | CODE | REJECT:inferred without OS reproduction | macos-osascript-coregraphics-dock-icon | coordinator | fix(desktop): SnapShot shortcut helper no longer adds a Dock icon on macOS (#13286) |
| 6b4cd80b95 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Localize native desktop UI from the web catalog |
| 6b5a29e37d | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(fleet,host): address independent review r2 P2 findings |
| 6b5cf57f14 | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | PART3 P3-U: goat-cu pin -> release cua-driver-rs-v0.69.0-goat.1 (47b4f00f) |
| 6b9c6283f6 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2(security): enforce single-call bot.write gate, extra-dispatch auth, CUA triple guard, and engine allowli |
| 6ba650b4ca | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_relay: R-B slice 6: stale meter temp files matched by exact name, test for Serve failure plus failed fin |
| 6ba6a0daf4 | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(provider-muse): run on Muse 1.4.6, with linked web search hits and workflow results (#18409) |
| 6bb7acd8c8 | 2026-11-14 | DUP | DUP | 265a8d21fa | patch-id | fix(desktop): avoid temporary Linux icon copies |
| 6bcd907499 | 2026-12-04 | CODE | REJECT:release-ci |  | goat-si_goat_11 | goat2_ci_self_hosted: ci: Linux jobs of ci.yml (Rust gate stays hosted) and v1-packages run on the lidge-ci JI |
| 6bcd977c79 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2(web): Settings > Computer use helper status, onboarding & revoke UX |
| 6be45fb6fc | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(server,web): sync OpenCodex models after each update, and on request (#1464) |
| 6be4bffc8e | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(ssh): share one SSH master per host so a reconnect authenticates once (#406) |
| 6be7c36801 | 2026-10-21 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | docs(chase): cycle 261021 card, baseline, MOC and fork delta |
| 6c0e9dd672 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_computer_use_perms: P3-U: computer_use_permissions answered on macOS (C5-38 host side): reserved read, a |
| 6c1b647dfe | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(client-runtime): don't ask for a provider update the install channel lacks (#39966) |
| 6c1e34b574 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2: address Opus 5.5 review findings F1/F2/F3/F6 (Swift escapeAvailable stopHint, per-PID overlay test log, |
| 6c24a11f24 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_neon_fix_dark_mode_surfaces: fix(web): harmonize dark mode theme tokens across rail, sidebar, header, co |
| 6c343197be | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | structure/50: lidge and macmini added as lane machines; P5-N launched on lidge |
| 6c350489b1 | 2026-03-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Add desktop auto-update flow and publish updater assets |
| 6c3f046c00 | 2026-11-18 | CODE | NEW macos-bash32-xtracefd-unsupported #93 |  | coordinator | test(ssh): capture the runner trace on macOS Bash |
| 6c40027256 | 2026-12-05 | MERGE | REJECT:refactor |  | goat-si_goat_11 | Merge origin/goat2 (945caa6fb4e), merge 9 locales and regenerate v1-lift inventory |
| 6c583620ff | 2026-09-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(mobile): add Android agent notifications and ongoing activity (#10416) |
| 6c662de0a6 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(memory): keep the memory store under budget and stop retrying a full store (#2612) |
| 6c6740e381 | 2026-06-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Refine collaborative browser preview |
| 6c6a42935f | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | docs(chase): record N10 round 7 database recovery fixes |
| 6c79039ce7 | 2026-05-06 | CODE | REJECT:release-ci |  | goat-si_goat_11 | Cache desktop build assets in CI and release workflows (#2543) |
| 6c85f16cc2 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_fleet_pressure_disk: fleet pressure, one squash for the stack on top of 6ddd159fdae: macOS and Windows n |
| 6c8a71fcf2 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_n4_1520_browser_helper: browser helper packaging and security hardening |
| 6c96df9ba0 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | pr-assets: #1538 linux-notstarted-light.png, linux-notstarted-dark.png, linux-started-light.png |
| 6c993ea6f8 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_win_cua_compile: goat2-host-cua compiles, lints and tests on native Windows |
| 6ce5f3145e | 2026-11-14 | CODE | REJECT:windows-only |  | goat-si_goat_11 | fix(desktop): start WSL backends in Linux home (#35719) |
| 6ced12af15 | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | perf(web): the usage page compiles with the React Compiler (#20480) |
| 6cf0c6ea55 | 2026-09-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat: display native app and browser icons in work logs (#9093) |
| 6d08771c44 | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | docs(memory): rewrite the WP5 provider import plan against WP2-WP4 and dev |
| 6d0d5f7f74 | 2026-11-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | chore(chase): squash U55 environment themes, theme CSS and published backgrounds |
| 6d13ba9da4 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(web): cloud runs show one staged card instead of repeated errors (#771) |
| 6d206f8931 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(mobile): ship the mobile app as GOAT and upload it to TestFlight |
| 6d28d05a2d | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(preview): agents read and drive web pages in GOAT's built-in browser (#1907) |
| 6d2c65d5d0 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(ssh): post-install fact warming fits a slow host, and the live-record test fits its budget (#419) |
| 6d35a87c5d | 2026-07-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(dev): Fix electron dev launch and add test (#3662) |
| 6d36a2b3e0 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(server): add desktop observation evidence, sheet parent follow, and named actions (#2170) |
| 6d5060c2f0 | 2026-10-18 | CODE | REJECT:inferred without OS reproduction | homebrew-versionless-cask-update-detection | coordinator | fix(provider-core): stop false updates for versionless casks (#20386) |
| 6d566b494b | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(chase): U45 review follow-ups for worktree removal and fetch URL reads |
| 6d6b8412a9 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(mobile): preserve memory refresh and forget lifetimes |
| 6d750f0a13 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_neon_w7_unified_compact_composer: feat(web): unify compact 1-line auto-growing composer across Threads a |
| 6d7652a3e5 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(server): add transactional memory service operations |
| 6d7eb1f980 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Reject mixed browser targets and verify surface evidence |
| 6db8dba6da | 2026-10-18 | CODE | REJECT:release-ci |  | goat-si_goat_11 | fix(release): pass the nightly's macOS signature checks (#360) |
| 6dc6a44a21 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix: answering a question by picking its options no longer errors (#834) |
| 6dda410d77 | 2026-11-10 | CODE | REJECT:windows-only |  | goat-si_goat_11 | perf(ssh): a Windows launch's readiness wait records the first pairing's live and compat facts (#2795) |
| 6ddab2c162 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | docs(devlog): the preparation-orphans fork area covers the pending marks |
| 6ddd159fda | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_fleet_pressure_linux_events: fleet pressure sampling + Linux events in one squash (linux_events 95eadff9 |
| 6df50a6d0f | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(lifecycle): review r1 findings; goat2-host service install/status/uninstall/restart and serve --wait |
| 6dfe833628 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Remove group and world write access from the Debian payload |
| 6e1bf41a4a | 2026-10-20 | CODE | REJECT:inferred without observed platform evidence | git-common-dir-symlink-subdirectory | coordinator | fix(server): resolve git common dirs through symlinked subdirectories (#18152) |
| 6e20cce223 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | docs(chase): next2 plan: coordinator answer of 09:00 UTC (lidge read-only thread, N4 rule 3) |
| 6e26cdf307 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Open permission settings before host guide |
| 6e2d1414e3 | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | docs(memory): rewrite the WP6 clients and reports plan against WP2-WP5 and dev |
| 6e2f5d0864 | 2026-11-07 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | docs(chase): classify t3code main through 83a3674ffd |
| 6e32293c96 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_checkpoint_deleted_thread: checkpoint writes never recreate a deleted thread folder; restore refuses a d |
| 6e39a051a6 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(desktop): guide macOS grants to the computer use helper with a drag panel (#1276) |
| 6e3abec095 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_11 | goat2_mobile_transport_cutset: test-only deflake of TestFinishJoinFailsWhenAListedMachineTheServedViewCallsRev |
| 6e42231cb1 | 2026-07-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Extend Done display to 15 minutes and show up to 5 Live Activity banner rows (#3761) |
| 6e5e986f15 | 2026-09-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat: badge background thread notifications on desktop and web (#11569) |
| 6e6fcb2ad1 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(server): Storage Cleanup compares worktree roots by real path, so 8.3 names cannot move them (#3672) |
| 6e7fd90698 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_thread_actions_menu: P5-T sidebar thread menu: v1 buildThreadActionMenuItems (lifted verbatim) over the  |
| 6e845561e0 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | docs(chase): Cua runbook blocks keep their checkout; README says GOAT pins upstream binaries until #1591 (#161 |
| 6e9987cf17 | 2026-07-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Refresh app icons across release variants (#4080) |
| 6eaf9d5d33 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | terminal: a person's close removes the terminal's record and history (S13 follow-up 1) |
| 6eb17f5764 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(cua): keep admitted work running during human input (#1550) |
| 6ec8c04605 | 2026-11-30 | CODE | REJECT:release-ci |  | goat-si_goat_11 | lane-merge: build goat2-screen-cell before a scoped goat2-host test (supervisor tests spawn it); post-merge re |
| 6ed20dffd0 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(desktop): skip driver-tagged pointer events and refuse protected Windows surfaces (#1748) |
| 6ed6661718 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(opencode): a hung model read of a lent OpenCode 2 server ends at 20 seconds |
| 6ee76eaf1c | 2026-12-01 | CODE | REJECT:insufficient-evidence (delayed timeout only simulated) | launchd-bootout-shutdown-timeout | coordinator | goat2_lifecycle2: R-L2 S7b: launchd bootout gets up to 120 s inside a 180 s command deadline (v1 bootService.t |
| 6ef7aa8399 | 2026-07-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Fix composer context strip alignment and glass shell (#4404) |
| 6f04a5cffb | 2026-08-03 | CODE | REJECT:inferred without observed platform evidence | linux-electron-unknown-desktop-basic-secret-store | coordinator | fix(desktop): Niri/Hyprland - Linux secret storage backend (#2916) |
| 6f1144c13d | 2026-10-25 | CODE | COVERED-NOT-CITED macos-nested-code-signing | cluster member, not cited | coordinator | fix(desktop): keep the embedded computer use helper signed as built, and let unsigned builds carry it (#1343) |
| 6f2949876e | 2026-11-10 | CODE | REJECT:windows-only |  | goat-si_goat_11 | fix(ssh): a Windows spawn whose cmd.exe ended unbound is reported as not confirmed stopped |
| 6f2efa620b | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2: land worktree cleanup (squash of goat2_worktree_cleanup2 @ e150533a9f0) |
| 6f3701e100 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | refactor(server): emitters are created inside error guards, enforced by lint (#2439) |
| 6f872e6b2d | 2026-11-17 | CODE | REJECT:windows-only |  | goat-si_goat_11 | fix(desktop): the packaged server self-check accepts a Windows short temp path (#3668) |
| 6f8ca4c08f | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_host_settings: host settings: <dataDir>/settings.json (HostSettingsFile v1; a file that is not a readabl |
| 6f8e2534f2 | 2026-09-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | perf(ci): run PR checks side by side and balance server shards (#14025) |
| 6f9331361f | 2026-12-05 | DUP | DUP | 5068441bd0 | patch-id | goat2_p10_owner_host: review R1 fixes: owner rename in one store-locked step, bounded tailscale read, partial- |
| 6f9cea00ae | 2026-10-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | chore(refs): sync Effect and Alchemy references to 4.0.1 and beta.80 (#16170) |
| 6fb4d8542b | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | docs(chase): lane N7 part 2 (L13 4aab23cd72, 18866e52e4, 591188471a) READY at 4b455545a0 |
| 6fb7f175bb | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_plan_off_snapshot_off: Plan mode off on web, desktop, demo host and phone behind PLAN_MODE_ENABLED; the  |
| 6fbc0b42f0 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Deploy apps/marketing from 0bb5aa9e64976f16ee7b88130f8323477023eb0b |
| 6fbe79b424 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_git_sync item 2: Git Pull (--ff-only) up to the W2 boundary, behind a host capability |
| 6fd68f5c3e | 2026-09-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(source-control): support Forgejo and Gitea with fj and tea (#11436) |
| 6fd9bfe9de | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | DV-0: device host seam with fakes; WebRTC 429 lock prune; ticket expiry keeps live streams |
| 6fe129c91f | 2026-11-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(goat-bot): the Needs you strip recovers its change stream and reaches every listed ask (#3010) |
| 6ffeda5998 | 2026-12-05 | DUP | DUP | 08c08dddea | patch-id | goat2_win_service_tests: goat2_win_service_tests: test-only Windows fixes in goat2-host-service (absolute fixt |
| 7005c98110 | 2026-12-03 | CODE | COVERED-NOT-CITED keychain-locked-headless | cluster member, not cited | coordinator | goat2_devbuild_keychain_preflight: scripts: Developer ID signing preflight in build-dev-app.sh and build-compu |
| 700c201a4b | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix: Nightly threads run the Nightly goat CLI, and tests ignore ambient GOAT_* variables (#1099) |
| 7055191b69 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(server): include symlinks in workspace search |
| 70582117c2 | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | chore(chase): record lane N16 (source control and git test speed) ready at 8f7ba4655f |
| 708b8df760 | 2026-11-28 | CODE | COVERED-NOT-CITED sigterm-ignored-needs-kill-escalation | cluster member, not cited | coordinator | feat(desktop): shell supervises goat2-host; GOAT 2 (Dev) build script |
| 7090ca2d95 | 2026-12-05 | CODE | REJECT:release-ci |  | goat-si_goat_11 | goat2_cua_glibc228_repin: DO NOT LAND - placeholder repin to cua-driver-rs-v0.73.1-goat.3 (TODO-AFTER-RELEASE) |
| 7092daac23 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | S4-Browser: host live-view browser takeover, input & remote relay |
| 70a8b69181 | 2026-12-04 | CODE | REJECT:release-ci |  | goat-si_goat_11 | no-pre-exec policyfile macOS: import io::Write only on Linux in sealed_payload_file_reads_back_and_refuses_cha |
| 70ca859fdd | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | perf(server): desktop input started together reaches the driver as one run_steps (#2110) |
| 70d60e03a7 | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(web): the sidebar no longer crashes when a thread leaves it (#20522) |
| 70ef5cd930 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | runtime updates R2: npm/pnpm OpenCodex never updated unpinned (only bun pinned orchestrated update); unknown O |
| 70fa9a9738 | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | fix(provider): leave MacPorts-owned agent updates to MacPorts (#25208) |
| 7105bcb05a | 2026-11-15 | CODE | REJECT:inferred without observed platform evidence | appimage-unmount-sigbus | coordinator | fix(desktop): an exit that skips shutdown stops the app's children on Linux |
| 710ea16a18 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_11 | records(N14): fix-round review of 7e4fa90446 (BLOCK) for N14 |
| 711f14333f | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2(web): Part 4 Fleet/Machines UX, wide-screen responsive layout, Source Control & Channels settings, and a |
| 713442ccd7 | 2026-11-07 | CODE | REJECT:inferred without observed platform evidence | macos-git-system-language-without-lang | coordinator | fix(server): git failures are read in English when macOS git follows the system language (#32252) |
| 71628fe591 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(web): Fleet machines glow and burn with their load (#484) |
| 7165557bb0 | 2026-12-05 | CODE | REJECT:inferred without observed platform evidence | linux-polkit-graphical-session-environment | coordinator | Harden and localize Debian update authorization |
| 71679a82c9 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(evals): replay GOAT tool-use mistakes (chase 261028 B19) (#1961) |
| 7175edcff4 | 2026-10-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(auth): separate browser preview control permissions (#9789) |
| 7180351236 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | goat2_parity_rg1b2: R-G G1b: start cost through the real goat2-pen node and R-A's relaytest fleet (sid/kind ev |
| 719a76ca1d | 2026-09-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | feat(web): choose queue or steer for follow-up messages (#11964) |
| 71a183fcf4 | 2026-12-04 | DUP | DUP | 0d623589fd | patch-id | goat2_hot_w2_ports: PART_HOT Wave 2 W2-ports part 2, WsHost/McpHost and the WsHost-naming helpers into goat2-h |
| 71e108a7d4 | 2026-11-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_11 | Deploy apps/marketing from 1f8b22f5b578e56ed2078592404bdd45dab78093 |
| 71f0a1750d | 2026-11-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(screen): app notes in screen cells name screen calls, not hidden driver tools (#2353) |
| 7209d82a0a | 2026-10-19 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | docs: give GOAT its own README (#443) |
| 720c475ffe | 2026-12-04 | CODE | NEW fork-inherited-listener-remains-live #92 |  | coordinator | goat2_gate_flakes: gate flakes: provider.set_default no longer loses its own refresh to the re-enable's backgr |
| 72133fb995 | 2026-12-04 | DUP | DUP | 2872fb47a4 | patch-id | goat2_n18_device_renderer_resume: N18: agent-device daemon proxy enforces project ownership for every session  |
| 722256419e | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | perf(screen): faster desktop input with per-call timing, tab hover, waits and double click, and discover shows |
| 722bcf81ff | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | structure/50: lane SQ (send when idle never queues) on macbookpro2 |
| 723087bb3e | 2026-10-14 | CODE | REJECT:test-only |  | goat-si_goat_12 | test(memory): retain orphan query plan output |
| 7235d4a5a3 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2(web): address Opus 5.5 R1 findings (fail-closed gating, parser safety, polling/timeout resilience, row s |
| 72373c0c3d | 2026-12-04 | CODE | REJECT:inferred without OS reproduction | systemd-user-linger-headless-reboot | coordinator | goat2_fleet_health: no fleet host names or per-host facts in the public repo (coordinator 2026-12-04): lane do |
| 725353d891 | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_12 | goat2_ui_now: bot home Now strip (owner 2026-11-30 decisions): up to 3 compact cards above the pinned bots, ne |
| 7253a433ee | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(desktop,server): the computer use helper reports its readiness to the server (#1306) |
| 72672217f4 | 2026-10-23 | CODE | REJECT:test-only |  | goat-si_goat_12 | test(contracts): replace RPC declaration mirrors with one authorization invariant (#830) |
| 727afca352 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | pr-assets: #1140 linux-seat-approval-card.png, linux-seat-calculator-42.png, linux-seat-live-tile.png |
| 727b4e745c | 2026-10-15 | CODE | REJECT:release-ci |  | goat-si_goat_12 | ci: cut per-job setup time (#20044) |
| 729c56c3cb | 2026-10-20 | CODE | REJECT:test-only |  | goat-si_goat_12 | test(ssh): wait for server exit during handover (#22252) |
| 72b960fa39 | 2026-07-29 | CODE | REJECT:release-ci |  | goat-si_goat_12 | build(desktop): reduce installed app size by ~300MB (#4824) |
| 72bfbd12f8 | 2026-11-19 | CODE | REJECT:refactor |  | goat-si_goat_12 | refactor(desktop): move updater installation inspection and record helpers |
| 72c1225b5e | 2026-12-01 | CODE | REJECT:windows-only |  | goat-si_goat_12 | goat2_desktop_keepawake: G6 S5a keep-awake: goat2-host keep_awake.rs port of v1 apps/server/src/background/Kee |
| 72cb638a8a | 2026-09-06 | CODE | REJECT:ui-only |  | goat-si_goat_12 | fix(web): show Tux icon for WSL environments (#8511) |
| 72d03cd886 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(lifecycle): Restart GOAT Host replaces an attached host only when proven ours and idle (R-L slice 1b) |
| 72d0cac1c6 | 2026-12-06 | MERGE | REJECT:refactor |  | goat-si_goat_12 | desk merge: origin/goat2 1c12b0ca956 into goat2_cua_zero_fallback_provision@1fcededf9d7 (helper.rs: the branch |
| 72ea3d672f | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | docs(P2-U): provider program roadmap and design (PRD P9) |
| 72f0f361a2 | 2026-12-04 | CODE | COVERED rust-debug-async-future-stack-overflow | cluster member, not cited | coordinator | host-ws/core: box ws & peer command futures for Linux stack headroom and use conditional phone policy arm |
| 72f7ebf395 | 2026-10-14 | CODE | NEW macos-unix-socket-path-limit #89 |  | coordinator | fix(test): put the macOS test temp sandbox under /tmp so Unix sockets fit |
| 73089bc979 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(host): add local-UI account auth and Tailscale/CLI-proxy routing HTTP routes |
| 7310c643f6 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_12 | goat2_settings_fleet_scope_mcp: host/contracts/mcp: machine-scoped remote settings & providers transport (S1:  |
| 731a30d860 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | cxc/speech-ws-and-live-control-hygiene: Security/Hygiene Wave 6 P1-2/P2-1/P2-2: bounded /ws/speech concurrency |
| 734ab399eb | 2026-02-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | keybindings |
| 7354ef88d6 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(schedule): choose which completed runs notify you (#1785) |
| 736342008b | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_composer_status_banners: web: composer status banners lifted from GOAT 1 (tasks badge/drawer, background |
| 7376536b23 | 2026-09-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(devcontainer): make repository setup work (#7875) |
| 737894c7c2 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_git_live_refresh: invalidate uncovered >4096-file buckets on first sweep, enforce monotonic sub revision |
| 73ab8995ba | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(host): dynamic run admission from host pressure (owner decision 2026-11-29, PRD decisions.md): no fixed r |
| 73aea59a9d | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | cua(desktop,host-screen): harden TabLife destroy teardown, openAgentTab commit wait, 4-tuple browser target cl |
| 73b206f4bf | 2026-09-13 | CODE | REJECT:ui-only |  | goat-si_goat_12 | feat(web): show each worktree setup step and let users cancel it (#11372) |
| 73b449382e | 2026-12-06 | DUP | DUP | 19ee1ae7f6 | patch-id | cxc/i18n-mobile: TS-only: mobile i18n sweep across 26 screens and 9 locales (700->1091 keys); verifier C-Gate  |
| 73bb767a1a | 2026-12-06 | CODE | REJECT:ui-only |  | goat-si_goat_12 | feat(mobile): add 1/N request pager, persistent automation stop strip, Signin/Secret/Handoff parity & remote m |
| 73c310b040 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | cxc/f-desk-color-fence: Wave F Desktop & Browser-Helper Parity (R3-A-P1-1/2/P2-3/4): previewBridge.setColorSch |
| 73e87f683a | 2026-10-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(desktop): setup prompts name a t3 that runs on desktop installs (#16676) |
| 73ee2a8b60 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(scripts): Linux computer use smoke runs again, proves the agent cursor stays out of captures, and runs in  |
| 73f1bd1f55 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | perf(web): split renderer entry bundle, lazy-load Shiki/routes, and add webview LRU pool |
| 73f54bd7c4 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(cua): close terra R1 P1s (fail-closed visibility, positive shutdown proof/fence, suppress on capture error |
| 73f6836f89 | 2026-12-01 | DUP | DUP | 12b982e1a7 | patch-id | goat2_neon_w7_2_devcheck: W7-2: lock 6 Electron fuses, app.asar integrity, 4-plist minimal macOS entitlements  |
| 7405f52808 | 2026-11-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix: bring over upstream telemetry hardening (#3919) |
| 74072eae78 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2: land Bridge #1 Pen 2 machines (squash of goat2_neon_pen2_machines @ 1f86674e43a) |
| 743867ea80 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(client): keep slow connections until they are silent for five minutes (#2443) |
| 743a047d1b | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2(web,mobile,desktop): Wave C-4 streaming O(1) store perf, Korean i18n parity & ASAR packaging hygiene |
| 744e73d67d | 2026-10-15 | CODE | REJECT:ui-only |  | goat-si_goat_12 | fix(mobile): align memory sharing and records with settings UX |
| 745c225f92 | 2026-10-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(clients): learn an environment's LAN and tailnet addresses (#15468) |
| 746e70e6bb | 2026-11-19 | DUP | DUP | 4ce1292799 | patch-id | fix(server): Antigravity 1.5 temporary setup and text-helper sessions clean up their files (#39275) |
| 7476236e53 | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(ssh): verify a new remote runtime before switching to it |
| 7496ed3a8c | 2026-12-01 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | goat2_ui_baseline_usage: lane F: test-only, darwin baselines recaptured on mac-studio (reference Mac) after #6 |
| 74a4359073 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_p7_bot_screens: TS-only fix-forward of review P2s: the stall dock names the work and its quiet stretch i |
| 74c1c3e519 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(client-runtime): Linux computer use setup steps from helper readiness (#1269) |
| 74dcabf9c9 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(shared): pin managed cloudflared to 2026.10.4 (chase 261028 B04) (#1880) |
| 74dd6dc793 | 2026-11-28 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | docs(PAPER): platform boards (collapsed, macOS, Windows, Linux, iOS, Android) share one content layer |
| 74fa48f0fc | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2: wire cursor producers, webview Cmd+F find, preview/CUA polish, and Bot Home + ModelChip UX |
| 74fd9d15f5 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | t31 goat2_win_code_mode_probe@19fdc656003 (desk resolved: Cargo.toml ) |
| 7514447a90 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_12 | goat2_pc_skill_wire_fix: goat2_pc_skill_wire_fix: test-only: goat2-host builds its own fake Claude (bin goat2- |
| 7514fe58d1 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | chore(computer-use): pin Cua Driver 0.69.0-goat.1 (#4033) |
| 7519ba1863 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | cxc/w10-engine-helper-core-cursor-muse-slack: Security/Reliability Wave 10 P1-5/P1-6/P2-4..7 (engine-helper Fa |
| 752f96e9ae | 2026-04-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | Add server observability tracing and metrics (#1697) |
| 755f29aa42 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_df2_1600_prep_lifecycle_name: settle failed preparation and show script name |
| 757f01fe56 | 2026-11-17 | CODE | REJECT:release-ci |  | goat-si_goat_12 | Revert "ci(probe): branch-only netns-probe lane for goat#3646, not for merge" |
| 75aaee31ee | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | forge: keep the gh discovery tests off a real gh on Linux (#4168) |
| 75b28bbfae | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_spawn_cloexec s14 red: unlocked-spawns-and-pipes counts openpty (never close-on-exec); check:ratchets 2/ |
| 75d0d4d61c | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(cua): wire evidence pipeline, observe depth/multiline, strict guards, app_scope leases, and privacy-safe  |
| 75dfedc1bf | 2026-10-18 | CODE | REJECT:release-ci |  | goat-si_goat_12 | fix(release): unblock nightly desktop payload checks (private URL, Electron runtime) (#357) |
| 7622c5d6fa | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | chore(chase): record lane N16 merged into chase/t3-261114-next at ffeb104573, follow-up ready at db2b1a4803, f |
| 763b470a4f | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | docs(memory): plan cross-device, cross-provider memory |
| 764abb7a3d | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | docs(memory): fold WP4 reflection r1 and audit r1 into the MCP and injection plan |
| 765c1dc9e4 | 2026-03-16 | CODE | REF service-manager-shell-environment #96 |  | coordinator | fix(desktop): backfill SSH_AUTH_SOCK from login shell on macOS (#972) |
| 765f4cd00b | 2026-02-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | Add terminal word and line navigation arrow shortcuts |
| 768c4aba66 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_12 | goat2_deflake_fleet_naming_child: goat2-fleet: test-only deflake of naming::tests::a_child_that_keeps_stdout_o |
| 76ada98318 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_w2_physical_ios_bridge: host-device: physical iPhone/iPad (iOS 27+) CoreDevice host bridge, isolated in  |
| 76adb119ae | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(cursor): agent shell commands stream their output while they run (upstream 4e0b52806b) |
| 76b8c79105 | 2026-11-14 | CODE | REJECT:test-only |  | goat-si_goat_12 | test(provider): split Claude grant coverage |
| 76ca200865 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s35_service: macOS CLOEXEC spawn leak slice 35: goat2-host-service host_process id/ls/ps,  |
| 76cb251da1 | 2026-10-15 | CODE | REJECT:windows-only |  | goat-si_goat_12 | fix(providers): fall back to windows-x86_64 ACP binaries on Windows on ARM (#18521) |
| 76d07611e8 | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(fleet): hosts say what is wrong and offer the fix: stalls, storage, stray servers (#714) |
| 76d6117d85 | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | docs(chase): lane N7 record (6 rows, head 6162bd8be3) and its card row |
| 76d731da6a | 2026-11-19 | CODE | REJECT:refactor |  | goat-si_goat_12 | refactor(server): move ACP adapter host fixtures and focused cases |
| 76fc8bb551 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec s35: goat2-host-service spawns under spawn_guard (only the spawn; waits, timeouts, retries |
| 77133598fe | 2026-12-04 | CODE | REJECT:windows-only |  | goat-si_goat_12 | goat2_update_release_source: goat2 update: release key defaults to release-public-key.pem beside the canonical |
| 7726a59afb | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_desktop_basics: G6 S2 tray: v1 tray port (Needs you N -> inbox, recent threads + More, Open, New Thread, |
| 772ea1473a | 2026-09-09 | CODE | REJECT:ui-only |  | goat-si_goat_12 | fix(web): honor terminal link browser overrides (#10060) |
| 7733bc839e | 2026-09-28 | CODE | REJECT:inferred mechanism without observed OS evidence | linux-desktop-mime-cache-scheme-handler | coordinator | fix(desktop): make Linux URL handlers discoverable with the app icon (#8673) |
| 7734186cab | 2026-10-14 | MERGE | REJECT:refactor |  | goat-si_goat_12 | Merge WP3 L1 r17 orphan kind filter (reviewed) into hub sync |
| 7734c6d71b | 2026-09-10 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(devices): target concurrent agent sessions across hosts (#10855) |
| 77402b9f51 | 2026-10-19 | CODE | REJECT:test-only |  | goat-si_goat_12 | test: fix four goat-ci flakes at their root (lazy mock load, debounce race, replay status order, import in tes |
| 775019821d | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | chore(rename): GOAT sample repos in tests; drop upstream contribution triage (#1784) |
| 77716b4ccb | 2026-03-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat: add Claude Code adapter (#179) |
| 777dc5bb8e | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_12 | goat2_deskA_t31a_mcp_tier1_safe: goat2_mcp_tier1_safe: Part 13 Tier 1: orchestration instructions -40.6% (bot  |
| 7785d9e70f | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(pen): pen service register stops waiting for the node 30 s after stdin ends (#3137) |
| 7792cd5445 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(server): parent Stop clears orphaned delegated follow-ups (#20310) |
| 77d3708a2f | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(memory): recover sharing requests and keep records usable after forget |
| 77d9ffc822 | 2026-09-08 | CODE | REJECT:refactor |  | goat-si_goat_12 | refactor(server): classify telemetry exports (#10277) |
| 77daeb20a7 | 2026-10-24 | CODE | REJECT:inferred without OS reproduction | launchd-bootstrap-does-not-start-job | coordinator | fix(server): launchd service starts when installed from an SSH session (#1159) |
| 77dec68901 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(desktop,web): GOAT 2 CUA helper compatibility and web i18n catalog test parser (#4038) |
| 7800440e26 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_mesh_dialfix: R-D goat2-mesh dial tests wait for the stand-in pen, not the clock (lane G Dev gate race o |
| 78008cd6aa | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2: land P5-W A4 workspace restore (squash of goat2_neon_p5w_a4_restore @ 101e74a4998) |
| 7816410784 | 2026-12-02 | CODE | NEW sqlite-nofollow-macos-var-symlink #88 |  | coordinator | goat2(host): gateway SQLite store resolves its parent directory before SQLITE_OPEN_NOFOLLOW (macOS /var -> /pr |
| 781f41ef1f | 2026-09-04 | CODE | REJECT:windows-only |  | goat-si_goat_12 | fix(server): refuse symlinked theme files on Windows too (#9580) |
| 782988f9c2 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | docs(chase): record U77 lane |
| 782c2a57da | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2(cua,desktop,web): complete computer use cursor, safety, helper, and dock UI |
| 78365ad858 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2(host,contracts): add IdP/payment blocklist, passkeys backend, and share/webhooks gateway |
| 784bad1c68 | 2026-10-18 | CODE | REJECT:ui-only |  | goat-si_goat_12 | fix(web): the Tailscale HTTPS row says detection is off instead of telling users to start Tailscale (#18758) |
| 78552a8c61 | 2026-10-06 | CODE | REJECT:release-ci |  | goat-si_goat_12 | chore(deps): upgrade @effect/tsgo to 0.46.1 (#16360) |
| 78599831b4 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2(slack): Part 8 Slack integration (contracts, openraft lease host core, Socket Mode sidecar, settings UI) |
| 785d24ae89 | 2026-11-11 | CODE | REJECT:test-only |  | goat-si_goat_12 | test(web): app render scenarios press the platform mod key for the diff shortcut (#2910) |
| 7863691a5a | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_desktop: host.log keeps 4 rotated copies so the app's logs fit the 100 MB <dataDir>/logs budget with the |
| 7870dd3a32 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(memory): issue live MCP grants and expose core toolkits |
| 7875a97250 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(contracts): computer use readiness steps and reply-frame screenshots (#1226) |
| 7880fa60c9 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(server): preview pages loaded through a service worker identify as Chrome, not HeadlessChrome (#38445) |
| 7889538e3a | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_cua_driver_pin_0_73_1_goat_2: computer use: pin cua-driver-rs 0.73.1-goat.1 -> 0.73.1-goat.2 (live relea |
| 7895912ea9 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_mcp_reply_delivery S3: per-caller reply inbox for outside MCP clients (thread.replies_inbox) |
| 78c48763fb | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | Record real Pen mesh startup baseline |
| 78c9fcaafc | 2026-10-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(desktop): honor the telemetry opt-out from the shell profile (#16563) |
| 78d1beb3da | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | goat2_p0_secret_boundaries: lane doc with one verdict per row (P0-01.5 fixed; P0-01.6, P0-01.9 N/A with eviden |
| 78e40bb883 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(server): browser claims are judged at final admission, narrow fail-closed, and end only their own thread's |
| 78e7f71ae3 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_df1_linux_cellrequest_tests: fix 24 Linux screen cell fixtures (post-landing Opus review) |
| 78ef3f63ca | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(server): memory tools refuse missing arguments instead of reporting invalid_output (#1583) |
| 78ff4493df | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(server): every full-access run takes the foreground; origin tracking and steering gates wait for a later t |
| 790fda1a97 | 2026-03-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(github): add issue templates for automatic triage (#896) |
| 7912d0b9d2 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | Record the seven-condition Linux replay and startup measurements |
| 7913f3c55c | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | chore(chase): port 24 upstream Codex, ACP, Antigravity and Cursor adapter fixes through 93cbca3fcbd (#3271) |
| 7916b4ffad | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | credit renningg for GOAT 1 contributions carried into GOAT 2 |
| 791f2d0086 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(cua): agents read a computer use SKILL.md and get per-app notes, like Aside |
| 7925fb6e72 | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_12 | goat2_p6_i18n: P6-I: GOAT 1 i18n lifted verbatim at 916b5ccc1b2 (runtime, I18nProvider, 9 catalogs en/de/es/fr |
| 792a1404f6 | 2026-08-19 | CODE | REJECT:ui-only |  | goat-si_goat_12 | feat(web): attach composer state drawers (#7150) |
| 793b21ff68 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_neon_w5_s3_plan_composer: Wave 5-S3: Composer Plan mode toggle and thread context chip drag parity (cba8 |
| 7968f278ee | 2026-04-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | Fix terminal Cmd+Backspace on macOS (#2027) |
| 796fc1c66b | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | cxc/desktop-win-updater-sec: Desktop TS+C# security: unconditional Release Authenticode for cua-driver.exe, IP |
| 797651fc20 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(cua): tie Space approval to the waiting focus request |
| 798e945aa7 | 2026-10-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(preview): agent browser clicks no longer steal your composer focus (#15008) |
| 799f18e8de | 2026-11-28 | CODE | REJECT:ui-only |  | goat-si_goat_12 | design: workspace keeps rounded left corners, no bottom/right border, flush to window bottom |
| 79c32e1f0c | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2: fix live CUA app.screenshot cursor_hide_unconfirmed, tab.screenshot unavailable, and screen.app unsuppo |
| 79de95d5dd | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(memory): freeze WP4 access and relay contracts |
| 79e6e4d97c | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(usage): page saved history and bound Cursor backfills |
| 79e6fcf7a3 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2(desktop,web): isolated local preview protocol, browser permission dock & provider lifecycle |
| 79fa2654fb | 2026-11-09 | CODE | REJECT:windows-only |  | goat-si_goat_12 | fix(ssh): retry Windows runtime publication while a scanner holds goat.exe (#2728) |
| 7a1c64ac2b | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(fleet,host): address independent review r1 P1/P2/P3 findings |
| 7a7400f1c9 | 2026-12-07 | CODE | REJECT:ui-only |  | goat-si_goat_12 | fix(web): Windows and Linux say This PC / This computer and Ctrl, not This Mac and ⌘ (#4152) |
| 7a7a165846 | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(mcp): register GOAT's MCP server with providers as goat |
| 7a820abfdd | 2026-07-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat: add headless `t3 connect` setup for SSH hosts (#3749) |
| 7ac5a32ba7 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(client): detach terminal views immediately (row #239, e72dd5055eb) |
| 7afa184a99 | 2026-08-15 | CODE | REJECT:ui-only |  | goat-si_goat_12 | fix(web): keep send reachable while a turn is running on mobile (#4781) |
| 7b058e6c36 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_12 | goat2_deflake_engine_start_delete: goat2_deflake_engine_start_delete: test-only: deleting_a_thread_whose_engin |
| 7b069edb66 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(server): stall records show main-thread CPU, window and load (#2436) |
| 7b0d6d965f | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(contracts): add channel ledger, gateway, and Slack settings contracts |
| 7b1b1739a0 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_p5k_cleanupflake2: P5-K: orphan fork cleanup git deadline as ORPHAN_GIT_DEADLINE (10 s, cfg(test) per-da |
| 7b3639d41a | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2(host,contracts): add fact-checked memory dreaming, turn receipts, and unified CJK bot-notes search |
| 7b38fb5c6b | 2026-08-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(server): allow remote updates with database migrations (#5374) |
| 7b4a916bc0 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(auth): wire EA-M3 client/CLI/web early-access redeem and relay bearer auth |
| 7b523f2650 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat: GOAT Bot looks like Messages and talks over iMessage (#416) |
| 7b6a0359e9 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_p0_worktree_safety: P0-02.3 N/A + guard; P0-02.6 (#3703) checkpoint restores hold a Restore workspace le |
| 7b6c51a601 | 2026-11-23 | CODE | REJECT:release-ci |  | goat-si_goat_12 | Deploy apps/marketing from 7bb27f4129515e22050c44dadb661b87118991b8 |
| 7b7b60116c | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | Gate Git text generation on provider readiness; follow internal instruction symlinks |
| 7b81d4602a | 2026-10-25 | CODE | NEW macos-window-hide-fade-screen-capture #91 |  | coordinator | feat(desktop,server): the computer use helper draws the agent cursor overlay (#1373) |
| 7b94526c88 | 2026-12-05 | DUP | DUP | 1c773d822a | patch-id | t31 goat2_mcp_tier1_safe@293de77d564 |
| 7bb1967d80 | 2026-12-04 | CODE | REJECT:ui-only |  | goat-si_goat_12 | feat(i18n): consolidate web, desktop, and mobile localization updates (37 PRs) |
| 7bb27f4129 | 2026-11-24 | CODE | REJECT:inferred without observed platform evidence | linux-macos-timer-suspend-difference | coordinator | fix(providers): bring over upstream T3 provider fixes through 58e309e75b8 (#3863) |
| 7bd4c7284c | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | feat(memory): add fenced report delivery lifecycle and settings retry reset |
| 7be1026196 | 2026-11-11 | CODE | REJECT:test-only |  | goat-si_goat_12 | test(pen): the systemd and launchd turn test runs on Windows too |
| 7c16a4008a | 2026-10-20 | CODE | REJECT:test-only |  | goat-si_goat_12 | test(mobile): prune low-value tests in mobile (second pass) (#22588) |
| 7c1f6186e9 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(server): document offline recovery for damaged ownership logs |
| 7c2d19d950 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(server): keep turn starts waiting on a workspace lease out of effect workers (#355) |
| 7c570cb61e | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_failed_marks_sweep: failed marks (owner 2026-12-04, GOAT 1 parity docs/parity/failed-marks.md): a failed |
| 7c5fd4a0bb | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_12 | lanes: pen-linux is CI-only (not retired): no coding work there so CI keeps its CPU (Jun) |
| 7c70d66a0a | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(memory): filter orphan work kinds before decoding |
| 7c7c0e17f3 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(memory): Memory v2 status/proposals, MCP bot isolation/semantic recall, and watcher/sync P0 fixes |
| 7c83530d17 | 2026-10-19 | CODE | REJECT:ui-only |  | goat-si_goat_12 | fix(mobile): synchronize Expo network path updates (#22043) |
| 7c901a37c4 | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(cli): t3 triage points agents at log files that exist (#13685) |
| 7cc6ba1c39 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | goat2_slack_ts_glue_and_bot_p2: TS-only Slack lane 3 glue + bot chat P2: mobile Slack shows only the token-fre |
| 7cf93b61bc | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_12 | fix(server): CLI commands no longer migrate the database of a running server |
| 7cfb0059ad | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | contracts: define child counts and provider usage wire shape |
| 7d10005bdd | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_n8_1520_live_frames: live computer-use screen frames for the desktop preview |
| 7d15b1e39a | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(ci): four recurring flaky tests fixed at their cause (#2088) |
| 7d25f73356 | 2026-11-18 | CODE | REJECT:inferred mechanism without observed OS evidence | macos-chromium-shift-f10-contextmenu | coordinator | fix(desktop): give keyboard-opened message link menus their input source |
| 7d3fad60f4 | 2026-11-29 | CODE | REJECT:inferred without observed platform evidence | macos-acl-check-symlink-inheritance | coordinator | fix(lifecycle): final review f8e1ffddc3 findings (no group signal without the host's consent or exit; macOS AC |
| 7d45068e3d | 2026-12-04 | CODE | REJECT:reuse is a theoretical risk; observed test covers missed cleanup, not identifier reuse | process-group-id-reuse | coordinator | goat2_l3b_resume_v2: L3b on N5: overlay privacy fail-closed rules (StopUnconfirmed/CaptureCancelled/SecureInpu |
| 7d4fbb81c2 | 2026-10-24 | CODE | REJECT:test-only |  | goat-si_goat_13 | test(server): the GNOME 50 readiness test reaches the GNOME check, with a session bus set |
| 7d53ba57dc | 2026-11-29 | CODE | REJECT:test-only | FSEvents waiver references tests but does not establish the underlying mechanism. | goat-si_goat_13 | goat2_parity: Parts 3-5 parity: terminal_frame_bounds on goat2 and v1 (18 frame refusals before the terminal c |
| 7d5e709c35 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): reduce WebSocket RPC layer inference depth (#350) |
| 7d8f8849a2 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | chore(chase): squash U77 checkpoint integrity and worktree retention (2/2) |
| 7dab3229e8 | 2026-12-03 | CODE | REF orphan-child-inherited-pipe-holds-eof #96 |  | coordinator | goat2_df2_prep_followups: fence drain cancellation and redact credentials |
| 7de054fa49 | 2026-02-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | Surface worktree removal failures after thread deletion |
| 7dfb86a32b | 2026-10-05 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(server): scheduled tasks can run on a webhook (#15085) |
| 7dfc76700d | 2026-11-30 | CODE | REJECT:inferred without observed platform evidence | log-handles | coordinator | goat2_thread_store_fd_lru: store append handles capped (StoreOptions::max_open_logs 128, least recently used c |
| 7e01d33f0e | 2026-08-13 | CODE | REJECT:windows-only |  | goat-si_goat_13 | perf(build): stop unpacking node_modules wholesale from the Windows asar (#5877) |
| 7e0634a682 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_p6_keyboard: P6-K slice 1: lane audit (docs/lanes/goat2_p6_keyboard.md); Cmd+K with 1,000 threads lists  |
| 7e09bbb164 | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | chore(chase): record lane N13b (web panels) ready at cf4d7c1581 |
| 7e20b60f43 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): a remote launch on a host that is gone stops showing as running and can be dismissed (#3078) |
| 7e529d3e71 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | DV-0 review r1: close own WebRTC peer after ticket expiry; evict lost streams at the cap; idle disconnects |
| 7e65b226e7 | 2026-09-22 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(auth): share provider sign-in flows and credential bindings (#12983) |
| 7e6c626685 | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | goat2_perf_invariants_doc3: docs-only: lane doc goat2_perf_invariants: gate view LANDED 04927114ea1, computer  |
| 7e9df04798 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_w6_watchdog_default_on: watchdog+proposals default on, human-wait stall pause, remote needs_input hold,  |
| 7eaad5cdef | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2(pen,host,client-runtime,mobile): harmonize pen defaults, usage ledger, phone capabilities, and mobile li |
| 7eac14931f | 2026-10-25 | CODE | REJECT:ui-only |  | goat-si_goat_13 | fix(web,mobile): show the Linux computer use setup guide in readiness (#1377) |
| 7ebeef85b8 | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(desktop): the agents-on-screen stack pops out over other apps (#1320) |
| 7ebfd04132 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_perf_view_bound: bound gate and CUA desk log view memory per thread (MAX_HELD, witness-only compaction,  |
| 7eceb094e6 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_worktree_busyfix: P5-W: inventory busy counts live runtime work (native subagents, v1 pendingBackgroundT |
| 7ed1390343 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_p9_fleet_switcher: TS-only: phone bot model picker groups every enabled provider with a sign-in dot (sig |
| 7ed7407147 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_neon_w8_composer_confirm_wiring: feat(web): W8-1 wire showSkillsInSlashMenu, followUpBehavior + opposite |
| 7ee2839cb5 | 2026-10-14 | CODE | REJECT:inferred without observed platform evidence | mise-path-diff-wrapper-recursion | coordinator | fix: Claude and Codex no longer time out behind mise wrappers (#19340) |
| 7ee7c3d05b | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat/goat2-pi-verify-06-a8f584b1520737cd (b |
| 7ee9b171e7 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_pr_host_methods_wire_writes@5839031e2e9 onto train-31 stack (desk conflict resolution: crates/goat2-host |
| 7f23de1183 | 2026-11-18 | CODE | REJECT:refactor |  | goat-si_goat_13 | refactor(desktop): move WSL runtime cache scripts into their own module |
| 7f38b5787d | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | docs(memory): rewrite the WP4 MCP and injection plan against WP2, WP3 and dev |
| 7f3a56c242 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_13 | goat2_ts_release_packaging: TS/scripts/docs: P1 release packaging: Linux+Windows desktop exe get the macOS Ele |
| 7f52fabb36 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2(engine,host,contracts): Codex diff/launch fixes, Pi/OpenCode guards, slot run, federated search, docs/en |
| 7f5a858244 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_13 | goat2_win_mcp_keys: pin the Windows keys folder and file as handles, exact descriptor, set aside untrusted fol |
| 7f60b6c686 | 2026-10-11 | CODE | NEW dash-printf-backslash-double-quote #90 |  | coordinator | fix(ssh): keep remote launch output valid JSON under dash |
| 7f6a68e714 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(lifecycle): final review findings for slice 1; quit asks when this Mac runs work; service and install scri |
| 7f785fd2ec | 2026-12-04 | CODE | REJECT:release-ci |  | goat-si_goat_13 | chore(release): switch GOAT 1 goat-nightly.yml to manual-only and add helper script |
| 7f847ae484 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): report ffmpeg errors when opening Android emulators (#18784) |
| 7f8bc1178e | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | records(P1): L353 on the phone, one Codex gpt-6-luna turn in a scratch project, thumbnails on iOS and Android |
| 7f92fc1ff1 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(pen/mobile): same-relay phone-slot roaming and host relay refresh (#4127) |
| 7fae993a62 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | docs(chase): lane N3 record after the memoryAccessInputs fix and the follow-up merge |
| 7fb38ae60c | 2026-10-29 | CODE | REJECT:release-ci |  | goat-si_goat_13 | ci: run Windows-sensitive tests on hosted Windows, and the helper installer swaps links there (#2124) |
| 7fc217fa7b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2-host-mesh: find the goat2-pen shipped beside goat2-host first |
| 7fc7e63824 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | docs(computer-use): record the Cua Driver fork decision (D15) in ADR-0022/0023 and the design (#1614) |
| 7fde7ceae5 | 2026-12-05 | DUP | DUP | 61b1450de5 | patch-id | goat2_tcc_hint: goat2_tcc_hint: host_status, the fleet HostSample and diagnostics list workspace folders whose |
| 7febafe9be | 2026-12-07 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(web): move Fleet into Settings with separate Fleet, Machines, and Devices pages |
| 7ff3dfce60 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | goat2_win_forge_acp_tests: lane doc: per-failure classification, the two product fixes on goat2_win_forge_fetc |
| 8002558e0a | 2026-12-04 | CODE | NEW macos-ditto-zip-appledouble #92 |  | coordinator | goat2_release_dryrun_fixes: release: package-mac-release.ts passes --norsrc --noextattr --noacl to every ditto |
| 80062494d1 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server,providers,shared,web,release): bring over upstream T3 fixes through e1a0323a45 |
| 8028547891 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_contracts_c538: C5-38 computer-use permissions (P3-U host, G6 Settings > Permissions): computer_use_perm |
| 802de2e454 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(desktop): review round 1, stub host loop, 40px top bar, build from goat2 |
| 803c2b7738 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | [codex] Preserve desktop backend output read failures (#3444) |
| 8051682f41 | 2026-12-05 | CODE | REF flock-inherited-description-survives-close #96 |  | coordinator | goat2-host-worktree lease_registry red: a forked sibling holding a copy of a dead server's flock fd keeps it ' |
| 80632d2ee4 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(memory): revert reaches resolution originals across history pages and memory stays reachable after sharing |
| 80711c056c | 2026-10-14 | CODE | REJECT:test-only |  | goat-si_goat_13 | test(memory): cover requester deadlines and epoch-safe status |
| 807d33ae7b | 2026-11-29 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(host): worktree module lifted from v1 (git worktree add/remove/list, managed folder checks, start from or |
| 808d685355 | 2026-08-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): keep the managed tunnel across remote update restarts |
| 80996bbb06 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | docs(chase): record N10 conservative rollback verification |
| 80c1c1a161 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): Codex process cleanup fails closed whenever ownership is uncertain |
| 80ccedb872 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | records(next2-X1): 12:33:55 answer, follow-ups 031f92753b and their run |
| 810dc5e71b | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): Antigravity resumes after its local harness fails (#23654) |
| 8112539b27 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | P2-B review P1 fix: guard copy_user_rule_files against symlinks and non-UTF-8/unreadable files |
| 81171a42aa | 2026-12-05 | DUP | DUP | 39085494c6 | patch-id | fix(assets,web): serve thread-owned offloaded media paths in chat timeline |
| 811c8a5b85 | 2026-10-25 | CODE | REJECT:windows-only |  | goat-si_goat_13 | feat(desktop): the Windows helper sends live frames of the controlled window (#1417) |
| 81207df58b | 2026-10-25 | CODE | REJECT:windows-only |  | goat-si_goat_13 | fix(server): an approved Linux app keeps its desktop id when list_apps nests its windows (#1430) |
| 8130a9f13a | 2026-09-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): flush checkpoint objects and refs before publishing them (#10944) |
| 81393c9ea6 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_neon_w4_usage_rust: Wave 4-1 Slice A: add additive default EngineFactory::probe_instance_full seam, host |
| 81468212bc | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_screen_run_imgfix: P3-S fix forward: a non-completed screen cell carries no screenshots (review P2 on cd |
| 81525c897c | 2026-12-02 | CODE | REJECT:ui-only |  | goat-si_goat_13 | fix(web,usage-model): eliminate 60fps cursor snapshot churn, wire CUA/clone/secrets/routines, and polish UX |
| 815bb961c6 | 2026-11-07 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | docs: explain Linux desktop installation |
| 8165f751b8 | 2026-12-05 | MERGE | REJECT:refactor |  | goat-si_goat_13 | Merge origin/goat2 (9d37699aad4), merge 9 locales, HostErrorText, and v1-lift inventory |
| 81b1f4657c | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_ts_web_perf: TS-only Q5 slice 3a: reading a running thread clears its sidebar unread mark at once (unrea |
| 81c7169a35 | 2026-12-05 | DUP | DUP | 2b0e75ae7f | patch-id | goat2_bot_watchdog_blockers: goat2_bot_watchdog_blockers: W3b-Watchdog-Blockers (GOAT2_BOT_WATCHDOG stays defa |
| 81d1ade3cb | 2026-12-01 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | goat2_lifecycle2: R-L2 S3: headless shell PATH hydration (port of v1 os-jank.ts/shell.ts/shellEnvironmentCaptu |
| 81dea7821d | 2026-10-20 | CODE | REJECT:test-only |  | goat-si_goat_13 | test(web): disposable render helper and lint rule for browser tests (#22187) |
| 81e0650c32 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_n18_1745_device_renderer: device renderer (device panel, device hub routes, device.open authorization) |
| 81f170d5b2 | 2026-11-23 | DUP | DUP | 59ae0c3cc3 | patch-id | fix(server): Cursor history on large accounts loads in pieces and keeps what was read (#38567) |
| 8205658cf8 | 2026-11-17 | CODE | REJECT:ui-only |  | goat-si_goat_13 | fix(web,mobile): Resume of a held queue applies the composer's modes |
| 8235d0494e | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(editors): find JetBrains IDEs whose Toolbox script is named idea1 (#23743) |
| 823822844a | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | Add bot wait input validation helpers |
| 824e664615 | 2026-11-07 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | docs(chase): record W1 results so far (b15, #66 skip) |
| 8281ada325 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(desktop): GOAT and GOAT (Nightly) keep separate state, and a nightly copies it once with automation paused |
| 828318441d | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_deflake_shutdown_budget: goat2_deflake_shutdown_budget: test-only: shutdown budget tests time each stuck |
| 82a7942abf | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | docs(chase): defer U01 low-disk handoff row |
| 82b166ddc0 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(desktop): restore snapshot shortcut after portal restarts |
| 82d8653118 | 2026-10-12 | CODE | REJECT:release-ci |  | goat-si_goat_13 | feat(release): publish GOAT nightlies to goat-releases and update apps and SSH runtimes when idle (#52) |
| 82edba620b | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_computer_use: P3-U slices 5c-5e: computer use engine adds verify_state (same read as get_window_state, v |
| 8323623980 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | Update hard pressure reason expectations |
| 832de984b6 | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | structure/50_lanes: R-H launched on macbookpro2 (mcp:e97454c1) |
| 832f893696 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): full access threads use apps without asking, and an approval continues the same turn (#1617) |
| 834093ac0f | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(scripts): CI typecheck and agent-surface audit after the chase merges |
| 834aff3dd2 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_desk_sharded_gate: scripts+docs (landing-speed row 10): opt-in sharded long stage for desk trains, lane- |
| 83689f6caf | 2026-11-17 | CODE | REJECT:release-ci |  | goat-si_goat_13 | ci(probe): branch-only netns-probe lane for goat#3646, not for merge |
| 83762de703 | 2026-11-16 | CODE | REJECT:docs-only |  | goat-si_goat_13 | docs(contracts): the task.cancel guide explains force (goat#2338) |
| 83814d1e7e | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_ts_p10_onboarding_flows: TS-only Part 10 #2/#3 without an account: Add a machine says Tailscale is off ( |
| 838b8c4f0f | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): Storage lists idle No project folders for a person to delete |
| 8390734ed0 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(memory): bound resolution eligibility and head reads |
| 839ec7c024 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | security(repl,secrets,screen): redact JSON object keys, guard REPL cursor runs, prune ephemeral supervisor ses |
| 83a4dbc770 | 2026-10-12 | CODE | REJECT:test-only |  | goat-si_goat_13 | test(desktop): expect the GOAT display name in the macOS menu |
| 83b2421cd0 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_contracts_c546: C5-46 contract fix-forward bundle (review P2/P3s: C5-36 attachment_not_uploaded wording, |
| 83dad22dcf | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_desktop: no Node inspector in any child the host starts (owner 2026-11-30): goat2-engine-api node_inspec |
| 83e0f7a822 | 2026-10-20 | CODE | REJECT:refactor |  | goat-si_goat_13 | refactor(server): device hosts own their device operations (#21835) |
| 83f7f769c0 | 2026-11-07 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(goat-bot): open GOAT Bot's saved files in a Library tab and see its machines in Computer (#2607) |
| 8419bcbd1f | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(devices): retain devices when discovery is incomplete |
| 841cdb1a9e | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(web,server): agents on screen get one Aside-style card, and Stop all really stops them (#1468) |
| 84390f54b4 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_p0_cua_privacy_guidepaths: guideController tests build expected paths on the real scratch path (product  |
| 8440182e05 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(ssh): repair a hand-written launch identity for GOAT's own runtime (#970) |
| 8440423899 | 2026-10-29 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(screen): add mixed addressing, window points and downscaled screenshot mapping (#2159) |
| 84414ba8c5 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_codex_orphan_turn_acp_wake: acp: a Grok wake turn after a settled prompt is held and offered as a contin |
| 8474927381 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(ssh): hubs read a thread from the server that owns it when a host runs both (#1738) |
| 8489c12ec2 | 2026-11-03 | CODE | REJECT:test-only |  | goat-si_goat_13 | test(server): add a CPU pressure soak harness (#2466) |
| 849b3f8948 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): idle orphaned follow-ups can be cancelled without a running parent (#22581) |
| 849cb613eb | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | web(auth,hosted): adopt Recessed Precision onboarding + 1-click direct Google OAuth & handoff fallback |
| 84a0326c83 | 2026-11-15 | CODE | REJECT:ui-only |  | goat-si_goat_13 | fix(web): clear deleted checkout labels from the sidebar |
| 84a2abf7ef | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | contracts(P9): lane C review: schema bounds unknown enum strings at 128, demo host maintenance error never ech |
| 84aed53a62 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec s14: goat2-engine-acp spawns (agent stdio, sign-in PTY, registry install, group-RSS ps, mo |
| 84b52e284f | 2026-10-12 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat: write GOAT wire names and run the desktop as GOAT on goat://app (#127) |
| 84c27d1693 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(memory): guard forgotten dependencies and recover settings UX |
| 84e1cd0aef | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_relay: R-B slice 3: relay serve --meter-state keeps metered counts and the control allowance across rest |
| 84ee5fcff0 | 2026-12-04 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | no-pre-exec 1/6: lower the screen cell and forge helper priority from the host after spawn (no pre_exec) |
| 84f5839009 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | perf(server): keep the service launcher lightweight |
| 84ff96efb8 | 2026-10-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): worktree launches reuse a branch a failed attempt left behind (#675) |
| 85389b9883 | 2026-08-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | Nest mobile task settings in bottom sheets (#6224) |
| 853d5ab97f | 2026-11-01 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(computer-use): record thread input history (#2377) |
| 8541f86374 | 2026-10-21 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | docs(composer): queued messages follow the Follow-up behavior setting (#22857) |
| 85444d442d | 2026-11-19 | CODE | REJECT:test-only |  | goat-si_goat_13 | test(web): isolate checkout links from composer redirect tests |
| 856586789f | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | Tidy storage traversal lint |
| 8568090ea1 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s17_mesh: macOS CLOEXEC spawn leak slice 17: goat2-mesh pen/dial.rs Pen client spawn under |
| 856aea1a85 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_neon_w8_v1_shortcuts_dispatch: feat(web): W8-4 wire GOAT 1 daily keyboard shortcuts (Cmd+Shift+M/[/]/P/S |
| 858bd039b1 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_forge: P3-G WP2: real pinned v1 forge drivers in apps/forge-helper (GitHub, GitLab, Forgejo, Bitbucket,  |
| 85920591b0 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | chore(chase): port 15 upstream server fixes (usage, speech, schedules, environment) through 93cbca3fcbd (#3273 |
| 8597558557 | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | perf(usage): the Usage page shows numbers in under a second and dims only what is still loading (#17147) |
| 85a2364230 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(desktop): the Linux dev app starts again; the updater is built only when updates run (#1544) |
| 85a43493ae | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_hot_1c_screen: PART_HOT Wave 1c, screen and cursor moved into goat2-host-screen |
| 85b1734d4d | 2026-08-07 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(web): add modular theme library (#5226) |
| 85ba85374b | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | Protect push relay account configuration |
| 85bf223499 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | docs(chase): lane N3 record (Effect 4.1 and the non-blocking spawner) and card 10.026 rows |
| 85c1680c4b | 2026-12-06 | DUP | DUP | 594dbe5f0b | patch-id | cxc/fleet-hub-first-and-bounded-ws-queues: Reliability Wave 2A P1-4/P1-5: hub-first fleet updater fail-closed  |
| 85c174a6ca | 2026-03-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix: Linux icon now shows up (#807) |
| 85c6e5cd51 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | chore(chase): port 44 upstream shared and contracts fixes through 93cbca3fcbd (#3192) |
| 85c96b25a5 | 2026-11-20 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | docs(chase): record U29 SSH and process lane |
| 85cd94dbb4 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | wip(web): BranchToolbar seams compile (v1-all typecheck clean for the lift): refs commands and paginated branc |
| 85cf75c6ef | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_updater_parity: idle hosts take a new GOAT 2 server release (owner 2026-12-05) |
| 85dd165d31 | 2026-12-03 | DUP | DUP | 02e830e211 | patch-id | Claude: add independent skill discovery |
| 85ea81529d | 2026-11-20 | CODE | REJECT:ui-only |  | goat-si_goat_13 | fix(web): recheck agents after setup commands finish |
| 85fe62d402 | 2026-06-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | Stage fff native binaries in desktop builds (#3109) |
| 860d0def36 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_13 | ﻿goat2_win_mcp_keys: durable keyed MCP outcomes on Windows behind a verified owner-only ACL |
| 8615893f54 | 2026-10-27 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | docs(screen): record blocked Ubuntu runtime validation (#1789) |
| 861c2e9315 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_13 | fix(ssh): Windows review R1 — redact encoded-command payloads whenever a join code is in play, identity reads  |
| 86413539ec | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): Antigravity Google sign-in shows its link with the native CLI (#38953) |
| 86534db4d3 | 2026-10-16 | CODE | REJECT:refactor |  | goat-si_goat_13 | refactor: prune narration and history comments (#19559) |
| 8653c8f09b | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): keep sensitive values out of settings reads, startup logs and preview snapshots (#20446) |
| 866235e71b | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | cxc/d-mobile-cua-liveview: Wave D Mobile Wiring (C-P0-4/C-P0-1/X-P0-2/C-P1-2): Mobile CUA input history, remot |
| 8665f1e9a3 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(server): no computer-use control is minted while computer use is off, and full access counts as sharing th |
| 8693e21b35 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_composer_2315_w2g_structured_context_and_screen_capable: W2-G structured composer context and screen-cap |
| 869789b4ed | 2026-04-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | Extract ChatComposer to fix composer keystroke re-renders (#1857) |
| 86983cb126 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | mobile: phone races LAN-discovered direct candidates (iOS NWBrowser, Android NsdManager, _pen._tcp) and native |
| 86c05e42ae | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | stable_install: swap journal keeps the known-good copy after an interrupted update; install checks the stable  |
| 86c0859f19 | 2026-10-20 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(server): the hub serves one node list to every client (#449) |
| 86c5dad7da | 2026-11-03 | CODE | REJECT:release-ci |  | goat-si_goat_13 | ci(nightly): mirror the full release to goat-si/goat releases (#2420) |
| 86c9a9288b | 2026-08-30 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(mobile): pick, share, and receive files in threads (#8237) |
| 86caffd355 | 2026-12-04 | CODE | REJECT:refactor | Moved existing EMFILE commentary. | goat-si_goat_13 | goat2_hot_w2_ws: PART_HOT Wave 2 W2-ws, ws router into goat2-host-ws |
| 86d29a65a7 | 2026-12-05 | CODE | NEW glibc-symbol-version-runtime-floor #94 |  | coordinator | goat2_linux_release_gettid: P0 Nightly: Linux release links at the glibc 2.28 floor again (raw gettid syscall  |
| 86e1c0c7ca | 2026-12-06 | DUP | DUP | 0e2b13f2ca | patch-id | feat(goal): add 1-click non-chat goal control across host, codex, web, and mobile |
| 86e42450bd | 2026-12-05 | MERGE | REJECT:refactor |  | goat-si_goat_13 | merge goat2_ssh_connect_windows: Windows OpenSSH targets for Add a machine; POSIX Pen join uses <data dir>/pen |
| 86eaa619e2 | 2026-11-03 | CODE | REJECT:test-only |  | goat-si_goat_13 | test(server): abort soak on memory pressure |
| 870613a2c6 | 2026-11-08 | CODE | REJECT:windows-only |  | goat-si_goat_13 | fix(ssh): only blame antivirus when the Windows runtime rename itself failed |
| 87388a3915 | 2026-10-26 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(composer): @ lists running apps, and @Finder asks for computer use with that app |
| 873a3424f8 | 2026-12-05 | DUP | DUP | 76ada98318 | patch-id | feat(host-device): add physical iPhone/iPad (iOS 27+) CoreDevice host bridge |
| 87691ab0ae | 2026-12-05 | DUP | DUP | 4a9688229a | patch-id | goat2_runtime_update_install_kinds: goat2_runtime_update_install_kinds: runtime updates go through each instal |
| 876c099470 | 2026-10-19 | CODE | REJECT:product-feature |  | goat-si_goat_13 | feat(server): GOAT Bot shows what's pending, stops work on request, and runs at most four items per person (#4 |
| 8774d6ecdb | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | goat2_w3_browser_perf_reclaim: W3-L2 browser resource reclamation: goat2-host-assets process-group kill and ra |
| 87b47bcde0 | 2026-11-07 | DOCS | REJECT:docs-only |  | goat-si_goat_13 | docs(chase): record W2 bundle results |
| 87b8af6d71 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_13 | fix(desktop,server): an app approved after computer use started is added to the driver's manifest (#1455) |
| 87d173d648 | 2026-12-04 | DOCS | COVERED macos-disclaimed-executable-external-volume-hang | cluster member, not cited | coordinator | goat2_p0_cua_privacy: verdicts for the audit-log row and the #3720 items; P0-01.1/.2/.3 defects confirmed |
| 87d1cb5ebe | 2026-10-26 | CODE | REJECT:inferred without observed platform evidence | macos-case-insensitive-canonical-paths | coordinator | feat: warn before a disk fills up, and clean up GOAT storage with a person's approval (#1632) |
| 87e2bda4b6 | 2026-10-13 | CODE | REJECT:ui-only |  | goat-si_goat_14 | fix(web): keep the sidebar header controls, drop only the GOAT wordmark (#139) |
| 87faa5c9df | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(pen): an abandoned upgrade or a stalled session mint frees its pipe, a cut response is never passed as who |
| 8803bd698f | 2026-11-29 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(host): terminal module over herdr-core (hc) local socket |
| 880c213a54 | 2026-10-29 | CODE | REJECT:release-ci |  | goat-si_goat_14 | chore(computer-use): pin Cua Driver 0.38.0-goat.11 (#2204) |
| 881757889a | 2026-10-21 | CODE | REJECT:test-only |  | goat-si_goat_14 | test(ssh): synchronize protocol stop fixtures with process exit (#666) |
| 88195a42e2 | 2026-12-04 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | goat2_p1_spawn_forge_desk: forge helper spawned without pre_exec, priority lowered from the host after spawn ( |
| 882b02dd23 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_agy_signin_import: Antigravity: one-time adoption of the GOAT 1 sign-in into an empty GOAT 2 profile (pr |
| 8832d5c320 | 2026-10-19 | CODE | REJECT:inferred mechanism without observed OS evidence | macos-idle-bridge-advertised-lan | coordinator | fix(desktop): local network pairing links skip idle bridges and tunnels (#18085) |
| 884269c445 | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): Antigravity Google sign-in shows its link with the native CLI (#38953) |
| 8858190d9e | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(server): fleet goal workers run on and move to other hosts (#1557) |
| 88783a3eb9 | 2026-10-17 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat: continue a thread on another SSH host with its uncommitted work (#321) |
| 88836c822d | 2026-12-04 | DUP | DUP | 459fd346d1 | patch-id | c19 origin/goat2_rp_stack_desk |
| 88846d1774 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(cua): agents try the element token and keyboard before taking the person's cursor |
| 888a6a0c16 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): include thread context in generated pull requests (#18291) |
| 889bb95f7e | 2026-10-19 | CODE | REJECT:refactor |  | goat-si_goat_14 | refactor(server): use Effect functions at transport and startup boundaries (#21999) |
| 88a779defe | 2026-10-20 | CODE | REJECT:inferred without OS reproduction | linux-distro-ca-bundle-location | coordinator | fix(server): Antigravity can reach Google on NixOS (#20551) |
| 88a96aacfc | 2026-10-30 | CODE | REJECT:release-ci |  | goat-si_goat_14 | chore(computer-use): pin Cua Driver 0.38.0-goat.13 (#2211) |
| 88ab4925e7 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_phone_stop_scope@511c93181dc squashed onto train 18 (desk): actor Msg name match keeps ReconcileBotProvi |
| 88b3d3d15a | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_14 | fix(windows): stopping a provider or package install ends its whole process tree (WA-3) (#4173) |
| 88be5631ff | 2026-08-28 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(analytics): report connected client platforms (#8481) |
| 88bef1611a | 2026-11-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(cua): an app opened after computer use started can be bound once a person asks for it (#2381) |
| 88c936e2c1 | 2026-10-19 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(server): host status judges hosts by the protocols they serve, not their version (ADR-0016) (#497) |
| 88d0194ef7 | 2026-12-05 | DUP | DUP | 4b0212886b | patch-id | t31 goat2_pc_0930_provider_skills_rebased@7f2367ccc69 |
| 88d31ac4a7 | 2026-11-18 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(preview): find text in desktop browser pages |
| 88e3c9920a | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): an Antigravity install recorded by the 1.1.1 pin is offered updates again |
| 88e556e070 | 2026-12-04 | DUP | DUP | 0175cb1574 | patch-id | no-pre-exec: off Linux the sandbox policy is a mode-0 unlinked POSIX shm object (review: a mode-0 file can be  |
| 890562dd23 | 2026-11-12 | CODE | REJECT:ui-only |  | goat-si_goat_14 | fix(web): a peek that closes on its own no longer takes focus from the page (#3049) |
| 89199a7b0e | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2(pen,host,client-runtime,mobile): rebase account room, push/sleep-ingress bridge, and phone operational r |
| 8919f9de6a | 2026-12-04 | CODE | REJECT:ui-only |  | goat-si_goat_14 | goat2_pr_card_state_desk: P1 remote settings S1+S2 and PR card state S1+S2 (one squash, the second sits on the |
| 89363f49d3 | 2026-12-02 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(mobile,server): eliminate HubProxy latency bottlenecks and add direct Pen 1 mobile transport (#4046) |
| 8939965b70 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(agent-surface): key host actions, home claims and decision requests (#1180) |
| 8985853616 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | cxc/secret-redaction-rules-v2: Security: synchronized JS/Rust secret redaction v2 (15+ token families, PEM, JW |
| 899293f44f | 2026-10-25 | CODE | REJECT:inferred without observed platform evidence | linux-wayland-window-list-permissions | coordinator | fix(server): Linux readiness does not call app controls ready where the driver will not list windows (#1620) |
| 899faf8fb9 | 2026-10-15 | CODE | REJECT:ui-only |  | goat-si_goat_14 | fix(mobile): fence memory access changes and preserve retry intents |
| 89a5105ab4 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_mobile_transport_anonrelay: P0: a gated, signed-out Pen node opens relay uplinks when it is a current me |
| 89a8902094 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | Localize host errors at thread presentation boundaries |
| 89abe534ba | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(browser): sync live tab URLs, 1:1 tabId dedupe, instant close eviction & mini-popup wheel shield (BD-211,  |
| 89b657a534 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix: goat-ci package tests, macOS server tests, and migrate-dev-db source (#80) |
| 89d3b4ae85 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(cua): bind readiness checks to the running desktop session |
| 89d9574250 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | records(next2-pr-plan): coordinator 12:59:47 verbatim (SF1 #3558 mobile, N14 O1 rule 3) |
| 89dd9ab32b | 2026-09-07 | CODE | REJECT:refactor |  | goat-si_goat_14 | refactor(desktop): classify app exports (#10267) |
| 89ee69e443 | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): advertise truecolor in the integrated terminal (#7680) |
| 89ff253d0b | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | records(next2-X1): 10:57:56 and 11:00:49 answers, self-found defect, local fix round checks |
| 8a02c71861 | 2026-07-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | [codex] Expand real-route app store screenshot harness (#4014) |
| 8a0b04418d | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_mobile_fs_scope: Pen session GOAT 1 parity (filesystem:read + preparing-worktree guard, composer catalog |
| 8a0e115509 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | records(next2-M1): lane M1 goat#3655 record, #3679 accepted (12:50:34 verbatim), cleanup confirmed |
| 8a165ceda6 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_14 | goat2_ts_overlay_scrollbars: TS-only: scrollbars across the app stay hidden at rest, show while the pointer is |
| 8a1c65cdd5 | 2026-11-29 | DUP | DUP | 55179533b0 | patch-id | fix(host): terminal ownership holds after attach; review round 1 |
| 8a282225fe | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(desktop): prevent duplicate backends on macOS (#19554) |
| 8a35d0c201 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_parity_rg1: real goat2-host start-cost baseline through a fake Pen (control socket + dial binary) at 20/ |
| 8a5139c3d6 | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_14 | goat2_neon_ui_toast_g12_perf: feat(web): mount root toasts/confirm, fix G12 store/fold parity, sidebar settle/ |
| 8a575acfe2 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): standalone and Linux servers check requested apps against a fresh listing (#1574) |
| 8a7df09dda | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(screen): desktop observations carry element refs, diff with since, keep refs across screenshots, and keep  |
| 8a8342e8e3 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_fleet_health: dev-machine-check refuses a machine where cargo does not run rustc through kache or builds |
| 8a8bac7b34 | 2026-11-14 | CODE | REJECT:test-only |  | goat-si_goat_14 | test: tests ignore the host's global and system git config (#3247) |
| 8a92ebe413 | 2026-10-08 | CODE | REJECT:ui-only |  | goat-si_goat_14 | fix(mobile): Android composer picker scrolls past the first four rows (#15856) |
| 8a945244e9 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): isolate the Super room websocket handlers |
| 8aa1f96ab3 | 2026-11-13 | CODE | REF pid-reuse-stale-process-identity #96 |  | coordinator | fix(ssh,server): a forced runtime stop needs GOAT's own launch record, hands the start to the detached supervi |
| 8aa6dc1979 | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(desktop): run the computer use helper from a verified installed generation (#1344) |
| 8acea02156 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | Fix screen cell deadlines, bindings, and guest realms |
| 8ad083d319 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s16_small: macOS CLOEXEC spawn leak slice 16: goat2-host-cli slot/service_cmd and goat2-ho |
| 8ae38cb0a7 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(lifecycle): final review a20d497715 findings (host arbitrates detach vs the app's stop, background subagen |
| 8ae3f33912 | 2026-11-17 | CODE | REJECT:release-ci |  | goat-si_goat_14 | ci: test-changed runs only its web browser tests with loopback only, the rest on the host (#3646) |
| 8b0f807b24 | 2026-11-03 | CODE | REJECT:test-only |  | goat-si_goat_14 | test(server): drive soak workload over RPC |
| 8b185d74a2 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_p10_owner_ui: Part 10 first run J0 (owner + machine name, Tailscale only) and rail account menu A2 |
| 8b1f0f084a | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | cxc/e-br-sec-unify: Wave E Browser Security Unification (FA-P0-1/FA-P1-4/B-F13): browser-helper fill_secret/fi |
| 8b24adcd6a | 2026-12-05 | CODE | NEW rust-debug-async-future-stack-overflow #93 |  | coordinator | goat2_w6_pool_c4_brain_fence: Desk A stack bounce: one boxed handle call site in the actor mailbox loop (each  |
| 8b27ad856a | 2026-10-28 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(mcp): agents read PR activity, review threads, files, search, diffs, usage and history within a byte budg |
| 8b2838e0e8 | 2026-09-07 | CODE | REJECT:ui-only |  | goat-si_goat_14 | feat(web): group onboarding project import by repository (#10493) |
| 8b2ea5721a | 2026-08-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): order explicit service shutdown |
| 8b33799523 | 2026-07-17 | CODE | REJECT:inferred without observed platform evidence | electron-bundle-process-identity | coordinator | Preserve T3 Code identity in macOS development launcher (#4102) |
| 8b4b1ac024 | 2026-10-15 | CODE | REJECT:ui-only |  | goat-si_goat_14 | fix(web): recover corrupt desktop catalogs under compare-and-set |
| 8b5316e4d2 | 2026-12-06 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | goat2_mac_measure: Measure macOS GPU surfaces, scrolling and folded-child commits; Terra light PASS c5f370ed87 |
| 8b60717d30 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(desktop): a maximized window reopens on the display it was last used on |
| 8b8cc25bf3 | 2026-10-22 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | docs(ssh): record round 5 reconnect and wake measurements and what remains (#465) |
| 8bb3f70c17 | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(ssh): fetch GOAT runtimes with local gh instead of upstream releases |
| 8bb47b5b32 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): channel reception no longer loads the global Codex AGENTS.md (#105) |
| 8bb6839c0d | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2(host,desktop,web,engines,thread-store): address R1 review findings for passkey token scrubbing, policy/c |
| 8bb7b86663 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | docs(chase): record N10 round 4 fixes and recovery states |
| 8bc08efd4f | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_neon_cursor_auth: feat(sdk,helper): port Cursor in-app browser/API-key/Keychain auth and catalog probe ( |
| 8bc2df0822 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): a provider CLI that dies at startup names its exit and EPERM (#39299) |
| 8bef6aea4b | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): separate memory hub admission from local head checks |
| 8c287dc577 | 2026-10-27 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(computer-use): agents can force-quit apps they launched (#1856) |
| 8c3755aecc | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | [codex] Structure bootstrap errors (#3256) |
| 8c41972786 | 2026-12-01 | CODE | REF pid-reuse-stale-process-identity #96 |  | coordinator | goat2_computer_use: P3-U G36 fix-forwards + slice 5f: Accept on the computer-use permission request decides no |
| 8c47cdcd9f | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | chore(chase): squash U41 SSH runtime install, onboarding trust and release mirror |
| 8c5b8d3b72 | 2026-03-05 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | readme and shit |
| 8c63e4c224 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_secrets_canary: P3-V canary false positive (P5-W gate): the card code is matched as a token of its own ( |
| 8c70b5df8e | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): threads approved for different apps use computer use at once (#1484) |
| 8c79b3f375 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | docs(internals): mark the macOS physical kill switch as not implemented yet (#1507) |
| 8c89c40571 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | no-pre-exec FF R2-a: after "exec" only the descriptor closing counts as started; a stalled or stray-held statu |
| 8c8ddec9b6 | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(desktop): resolve SSH release mirrors after shell discovery |
| 8c904ffe34 | 2026-03-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | Add production favicon set for marketing page (#196) |
| 8c9a4cd0f6 | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_14 | fix(web): sidebar review P2s on 9efb28c — launch groups through the lifted v1 useLaunchGroups (collapse on the |
| 8caa025335 | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_14 | goat2_thread_actions_regen_ui: P5-T web: the row menu Regenerate title is live (host regenerate_thread_title): |
| 8cae7f8a04 | 2026-11-09 | CODE | REJECT:windows-only |  | goat-si_goat_14 | fix(ssh): only the PowerShell child watches the server during the Windows listener wait (#2766) |
| 8cb360c68f | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | docs(chase): next2 plan: coordinator answer of 09:12 UTC |
| 8cba4228f6 | 2026-10-19 | CODE | REJECT:ui-only |  | goat-si_goat_14 | feat(web): Fleet telemetry console with live host analytics, loaded after the graph paints (#470) |
| 8d18c10c69 | 2026-12-03 | CODE | REJECT:inferred without observed platform evidence | ubuntu-apparmor-chromium-userns-sandbox | coordinator | goat2_l4_html_preview_fix: html.preview fix-forward (AppArmor/root setup instructions, Browser.close before SI |
| 8d3b061121 | 2026-10-22 | CODE | REJECT:ui-only |  | goat-si_goat_14 | fix(mobile): unify draft and thread navigation and composer behavior (#23467) |
| 8d5b712de3 | 2026-09-02 | CODE | REJECT:product-specific packaging without observed platform failure | prebuild | coordinator | fix(desktop): exclude opposite macOS pty prebuilds (#9240) |
| 8d705b68e7 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_fix_macos_desktop_atomic_updater: desktop auto-updater: replace the running app in place and relaunch (m |
| 8d70b71b9e | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_p10_2245_gw_pen_seams: gateway Pen entitlement and seam ratchets (Opus APPROVE 925c354b58) |
| 8d75232489 | 2026-10-13 | CODE | REJECT:ui-only |  | goat-si_goat_14 | fix(web): let context handoff details use the available width (#19098) |
| 8d7c644df3 | 2026-10-25 | CODE | REJECT:release-ci |  | goat-si_goat_14 | Deploy apps/marketing from b2901ae03a997f3b643ed3dafbff86fe20abe593 |
| 8d80b26f69 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_skills_2315_w2b_builtin_refs_cursor_and_skill_dirs: W2-B rich built-in skills/refs, Cursor resume prompt |
| 8d846660ce | 2026-10-03 | CODE | REJECT:ui-only |  | goat-si_goat_14 | feat(mobile): beta Working section hides busy threads until they need you (#15346) |
| 8dba2d6484 | 2026-04-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | Adopt Node-native TypeScript for desktop and server (#2098) |
| 8dbb71880b | 2026-10-12 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat: hand a launched thread's questions to the thread that launched it |
| 8dc07f199c | 2026-10-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | chore(mobile): upgrade to Expo SDK 58 and React Native 0.88 RC (#12045) |
| 8dc33db7df | 2026-11-14 | CODE | REJECT:windows-only |  | goat-si_goat_14 | feat(desktop): the desktop on Windows reads Pen members from a pen child |
| 8dc7a17c58 | 2026-12-04 | DUP | DUP | 0e9e682426 | patch-id | goat2_lidge_setup_drain: a Stop during the setup output drain kills the script's process group |
| 8dcb96314c | 2026-08-29 | CODE | REJECT:refactor |  | goat-si_goat_14 | revert(web): restore previous composer banners (#8733) |
| 8dcff9fd71 | 2026-12-05 | CODE | NEW linux-cgroup-memory-availability #94 |  | coordinator | goat2_fleet_memory_pressure_os: lane doc (Linux cgroups, Windows research, model, fixtures, Windows and Linux  |
| 8dd107429e | 2026-02-15 | CODE | REJECT:windows-only |  | goat-si_goat_14 | Prevent config refetches and tighten Windows platform detection |
| 8ddf200e8f | 2026-10-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): one failing RPC handler no longer ends the client's other requests (#15515) |
| 8de9c12d17 | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | docs(memory): fold WP6 reflection r1 and audit r1 into the clients and reports plan |
| 8dfabcfde4 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | goat2_docs_landing_rules_1205: docs-only: landing-speed desk rules 2026-12-05 (squash of goat2_docs_landing_ru |
| 8e00cbbf0d | 2026-12-04 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | goat2_no_pre_exec_ff_macproof: sandbox launcher and project script start follow-ups to f4d80bc6b49: the launch |
| 8e0d5e5e4d | 2026-10-16 | CODE | REJECT:refactor |  | goat-si_goat_14 | refactor(server): resolve project and worktree folders in one place (#20449) |
| 8e0ee988be | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): desktop cursor scope respects window selectors (#1502) |
| 8e129a0dfb | 2026-09-06 | CODE | REJECT:ui-only |  | goat-si_goat_14 | feat(mobile): allow several new-task drafts per project (#10327) |
| 8e214cbc29 | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | lanes: macOS post-merge checks on macbookpro2, mac-studio reserved for the Dev gate; wait while load > cores |
| 8e2c14ae01 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(parity): Part 1 demo evidence names the temp work dir <work> |
| 8e2f736ae5 | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(cua): add shared helper service, peer locks, provision parity, and cancellation-safe session lifecycle (W |
| 8e38845c0f | 2026-10-30 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(browser): refresh imported desktop browser profiles for chosen sites (#2263) |
| 8e3d9a53fc | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_push_mobile_pen: Mobile Pen push: GoatPen native token registration (phone_hello push + extra.goatPenPus |
| 8e4e6221a1 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_14 | goat2_deflake_anon_gate_bind: test-only: after a gated restart wait for the restarted daemon's own relay uplin |
| 8e513cbfb8 | 2026-10-28 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | docs(connect): research and plan for opening GOAT Connect to the public (#1875) |
| 8e6ace6166 | 2026-10-16 | CODE | REJECT:ui-only |  | goat-si_goat_14 | perf(web): the app sidebar layout compiles with the React Compiler (#20569) |
| 8e754be1a5 | 2026-10-25 | CODE | REJECT:inferred mechanism without observed OS evidence | linux-x11-capture-before-redraw | coordinator | fix(server): a Linux window screenshot waits until the app has redrawn the whole window (#1390) |
| 8e7c6c0061 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_computer_use: P3-U G36 guide wiring: server.rs gives the computer use engine a PermissionGuide over the  |
| 8e931b8e7d | 2026-12-05 | DUP | DUP | 8b24adcd6a | patch-id | goat2_w6_pool_c4_brain_fence: Desk A stack bounce: one boxed handle call site in the actor mailbox loop (each  |
| 8e94de6bca | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(desktop): the macOS helper never pictures GOAT itself, and states its parent trust boundary (#1509) |
| 8ea52c8f2f | 2026-09-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(antigravity): update managed runtime to 1.1.1 (#9509) |
| 8eb63cf47f | 2026-12-05 | CODE | NEW linux-os-release-sourced-clobbers-vars #90 |  | coordinator | goat2_release_osrelease: P0 Nightly: Ubuntu 22.04 smoke reads os-release in a subshell (release VERSION was ov |
| 8ebd2479cf | 2026-02-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | bring back electron (+ websocket/package changes) (#10) |
| 8eca20005b | 2026-08-05 | CODE | REJECT:ui-only |  | goat-si_goat_14 | feat(web): configurable fonts and sizes under Settings → Appearance (#5103) |
| 8ee94f94f6 | 2026-10-14 | CODE | REJECT:windows-only |  | goat-si_goat_14 | feat(ssh): run the remote server on Windows Git Bash hosts (#159) |
| 8ef160c954 | 2026-10-15 | CODE | REJECT:test-only |  | goat-si_goat_14 | test(memory): cover body eviction and destination lifecycle |
| 8ef478eb0a | 2026-09-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(server): avoid extra round trips for terminal output (#11407) |
| 8efa444670 | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(cua): fix verdict classification and add Tier 2 refusal pass-through (W1-A) |
| 8efe5e1383 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_secrets: P3-V host secrets module, stage 1: secure-input store and origin-bound one-use refs (24 h), log |
| 8eff77f24e | 2026-12-05 | DUP | DUP | 18245df680 | patch-id | t31 goat2_cua_helper_parity@451656cadc4 (desk resolved: docs/backlog/P2.md ) |
| 8f263d2cdf | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(pen): wire fail-closed relay ws-ticket CLI flags and per-account ticket cap (P1-M6A-1, P2-M6A-2) |
| 8f2a20a7d1 | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | goat2_perf_invariants_doc: docs-only: lane doc goat2_perf_invariants verdicts for P1-03.7 (c) (12 upstream per |
| 8f2dc4c205 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | records(next2-X1): 10:07:04 answer, host comment, server proof run, check:changed on the integration head |
| 8f4488db55 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | records(K10-review): the fresh review of 4fa174d23c, verbatim |
| 8f46cd60b6 | 2026-11-18 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(settings): review memory suggestions and forget several memories |
| 8f54628626 | 2026-11-01 | CODE | REJECT:release-ci |  | goat-si_goat_14 | chore(computer-use): pin Cua Driver 0.38.0-goat.18 (#2376) |
| 8f568c3cfd | 2026-11-15 | CODE | REJECT:test-only |  | goat-si_goat_14 | test(opencode): move the Go usage limit tests beside usageLimits.ts |
| 8f66e67de3 | 2026-10-21 | CODE | REJECT:test-only |  | goat-si_goat_14 | test: local test runs use package configs and a clean env (#22714) |
| 8f6b6a4993 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_terminal_polish: P3-T polish: queued terminal opens (TUI hand-off and project script runs) wait for any  |
| 8f6ecd927d | 2026-10-24 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | pr-assets: #1267 pr-a-3828a0d-packaged-dialog-backdrop-opacity80-blur.png, pr-a-3828a0d-packaged-dialog-backdr |
| 8f72063d38 | 2026-11-12 | CODE | REJECT:release-ci |  | goat-si_goat_14 | Deploy apps/marketing from a71d1e326211a906086c66c3f3c70dd2a888430d |
| 8f7765cc70 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_thread_actions: P5-T person delete: Host::delete_thread (v1 thread.delete, ThreadDeletion.ts: stops runn |
| 8f7da3b99e | 2026-08-21 | CODE | REJECT:release-ci |  | goat-si_goat_14 | ci: only boot the macOS native lint runner when native sources change (#7283) |
| 8f857b9d31 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | docs(chase): record N10 first review fixes and verification status |
| 8f8dd9c729 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2(mcp-4): 1:1 provider MCP injection parity across all engines |
| 8f90b380f6 | 2026-09-13 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(server): install preview runtimes from release archives (#11318) |
| 8faae9a791 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | Fix receipt fixture paths and Darwin types |
| 8faf031c2d | 2026-09-04 | CODE | REJECT:inferred without observed platform evidence | posix-path-comparison-case-sensitive | coordinator | fix(web): respect case in POSIX file links (#9309) |
| 8fc66b16e2 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | docs(chase): record next3 SF2 review fixes |
| 8fc72daee4 | 2026-10-20 | CODE | REJECT:refactor |  | goat-si_goat_14 | revert: fourteen unverified desktop fixes from the takeover campaign (#22222) |
| 8feddd6687 | 2026-10-20 | CODE | REJECT:test-only |  | goat-si_goat_14 | test(packages): prune low-value tests in packages (second pass) (#22593) |
| 8ff1650ab2 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | fix(pen): a waiter hears what a join that used its invite did, never expired (#3126) |
| 8ff652b003 | 2026-11-30 | CODE | REJECT:test-only |  | goat-si_goat_14 | goat2_host_inbox_expiry: goat2_host_inbox_expiry: lane E v1-parity tests for the inbox feed (test-only plus PR |
| 8ffd2020aa | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_push_host_doorbell: L5 Push Host Doorbell: additive phone_hello.push, pen-push/1 Ed25519 zero-knowledge  |
| 900a25486b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_p0_cwd_resolve_hang: StartMark alias (clippy), 30_wire note for checkpoints and run starts |
| 9027962ecf | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | docs(memory): fold WP5 reflection r1 and audit r1 into the provider import plan |
| 9027d62679 | 2026-08-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | chore(desktop): use stable Clerk Electron release (#7602) |
| 903f05f2e7 | 2026-11-14 | CODE | REJECT:inferred without observed platform evidence | posix-backslash-valid-filename | coordinator | fix(server): workspace search keeps backslashes in POSIX file names (#35672) |
| 905c3e48af | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_14 | docs(release): note GOAT 2 migration and document GOAT 1 manual release methodology |
| 9080abd136 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_14 | goat2_p6_appearance: TS-only P6-A slice 1: Settings > Appearance imports VS Code color themes with GOAT 1's co |
| 908812124b | 2026-12-01 | CODE | REJECT:windows-only |  | goat-si_goat_14 | goat2_computer_use: P3-U slice 4a: v1 desktop engine pure parts ported line by line @916b5ccc1b2 (tree text, b |
| 908fe3ff0a | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_14 | goat2_l2_s12_pairing_copy: L2 S12: phone pairing screen uses GOAT 2 wording - points to desktop Settings > Mac |
| 90a7eebfd6 | 2026-10-26 | CODE | REJECT:product-feature |  | goat-si_goat_14 | feat(hub): SSH hosts opt into the OpenCodex Child bootstrap; cloud auto-join switch (#1682) |
| 90b011ebb3 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_15 | test(web): reproduce expanded disclosure across windows |
| 90c6ee93b2 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(desktop): show available and downloaded GOAT updates in the menu |
| 90e6942338 | 2026-11-30 | DUP | DUP | 535ab7eb30 | patch-id | goat2_engine_support: ES slice 1b: bounded ETXTBSY retry in codex/claude/sdk ChildProcess::spawn (ACP mechanis |
| 90ecbfa215 | 2026-12-01 | CODE | REJECT:ui-only | Permission guide window ordering. | goat-si_goat_15 | Create permission guide before opening settings |
| 90eea047a9 | 2026-05-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | Skip healthy env reconnects after browser resume (#2677) |
| 90fe4a41e4 | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_15 | fix(windows): device toolchain finds npm.cmd and never a relative node.exe (WA-2) (#4165) |
| 9118b6d3e8 | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(mobile): synchronize native permission registry access (#12482) |
| 9120283bb6 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | pr-assets: #1140 gnome46-wayland-approval-light.png, gnome46-wayland-readiness-dark.png, gnome46-wayland-readi |
| 9130d932f4 | 2026-09-14 | CODE | REJECT:ui-only |  | goat-si_goat_15 | feat(web): add composer and PR number shortcuts (#11615) |
| 9131c1e7cb | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | perf(server): skip compression for the desktop's local connection (#30832) |
| 914960c17a | 2026-11-18 | CODE | REJECT:inferred without observed platform evidence | electron-updater-versioned-appimage-replaces-path | coordinator | fix(desktop): AppImage updates keep their filename |
| 915c106877 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_pen2: R-A slice 8: pen/mobile, the phone Pen client for gomobile (owner decision, PRD part9/stack 5): Id |
| 915cfebe61 | 2026-10-27 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(server): one thread uses an app at a time; others get app_busy until its lease ends (D17) (#1679) |
| 9167622a4e | 2026-08-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | chore: move implementation plans out of repository (#7665) |
| 916b5ccc1b | 2026-11-28 | CODE | REJECT:repo-specific | Large upstream aggregate; listed exFAT realpath case is Windows-specific. | goat-si_goat_15 | fix(server): bring over upstream T3 server and shared fixes through 16858030aab (#4009) |
| 91cd91c087 | 2026-09-13 | CODE | REJECT:release-ci |  | goat-si_goat_15 | feat(release): publish npx t3 as a launcher over per-platform executable packages (#11607) |
| 91d310d663 | 2026-10-28 | CODE | REJECT:repo-specific | Rechecks application readiness after lifecycle transitions. | goat-si_goat_15 | fix(desktop): computer use rechecks itself after a restart, wake or update (#2046) |
| 91d7bf3eef | 2026-10-20 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(connect): t3 connect checks that other devices can reach this machine (#22172) |
| 91d9d103ab | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(desktop,server): every pointer event reaches the server in batched reports, and keys are polled every 25 m |
| 91e0d3d35c | 2026-10-23 | CODE | REJECT:refactor |  | goat-si_goat_15 | refactor(server): memory store reads and history move into store/ (#835) |
| 91ee69039f | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | docs(backlog): mark L3b cursor capture-cancel privacy race RESOLVED in P1.md |
| 91f76bf1d9 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | pen + host: a phone GOAT no longer lists gets a definite, authenticated refusal (P1-01.5, GOAT 1 #3472/#3473) |
| 922bd69225 | 2026-09-02 | CODE | REJECT:refactor |  | goat-si_goat_15 | refactor(media): unify file and media previews across clients (#9253) |
| 9234a210a1 | 2026-12-02 | CODE | REJECT:repo-specific | Application locking and symlink handling review changes. | goat-si_goat_15 | goat2(engine,host,contracts): address R1 review P1/P2/P3 findings (federated search host identity & switch, cr |
| 9243ead1c3 | 2026-06-20 | CODE | REJECT:repo-specific | Preserves application icon resize fallback errors. | goat-si_goat_15 | [codex] Preserve Linux icon resize fallback failures (#3447) |
| 9260c1e465 | 2026-12-04 | CODE | REJECT:windows-only |  | goat-si_goat_15 | goat2_win_join_desk: Windows build/package fixes: win_sandbox JOB_OBJECT_UILIMIT_ALL as OR of 8 flags, clone_f |
| 9268918dd6 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_pen2: R-A relaytest for lane D G1b: msg events carry sid and kind (client data/text; uplink auth/open/da |
| 926b97b815 | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | AGENTS.md: iOS/Android rules (reuse shared simulators/AVD, nothing left running, no per-task clones, weekly sw |
| 92819c6d22 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | records(next2-X1): lane=all run 44073635721 concluded success |
| 929b578ada | 2026-12-04 | CODE | REJECT:release-ci | ABI and archive verifier maintenance; pipe hardening lacks an observed platform failure. | goat-si_goat_15 | review(R1): allow minos 13.5 for upstream macOS server node, fix ELF SHT_NOBITS, harden clone.rs pipe2/EINTR |
| 929f68c159 | 2026-11-20 | CODE | REJECT:release-ci |  | goat-si_goat_15 | Deploy apps/marketing from 6a8faf0739635c952c3507532c2a5f64f0cbdce9 |
| 92bc15f067 | 2026-11-17 | CODE | NEW user-namespace-unmapped-root-ownership #90 |  | coordinator | ci: keep server tests on the host network; only web browser tests use loopback-netns (#3646) |
| 92cd4ae8b9 | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(server): a Linux server proves computer use setup before the first agent turn (#1546) |
| 92d1b32b0e | 2026-10-23 | CODE | REJECT:refactor |  | goat-si_goat_15 | refactor(server): memory reports, checkpoints and local intents move into store/ (#842) |
| 92d624c6e0 | 2026-10-27 | CODE | REJECT:ui-only |  | goat-si_goat_15 | fix(web): macOS system glass shows through the sidebar strip and chat pane (#1853) |
| 92e340d80c | 2026-05-03 | CODE | REJECT:ui-only |  | goat-si_goat_15 | feat(web): collapse mobile composer by default (#1263) |
| 92f0230d4e | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_15 | goat2_win_codex_npm: Windows on-disk tests compare paths case-insensitively (the hit is spelled as PATHEXT lis |
| 930712c613 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | Add bot wait persistence foundation |
| 9309410b6a | 2026-12-04 | CODE | REJECT:refactor | Moves existing file descriptor setup from pre_exec into a shell trampoline. | goat-si_goat_15 | no-pre-exec 3/6: Chrome gets its CDP pipes on fds 3 and 4 from /bin/sh, not a pre_exec dup2 |
| 930e170f1e | 2026-11-22 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(goat-bot): route Slack threads to named bots (#3803) |
| 932df4ed17 | 2026-05-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(ssh): fix reconnect issues and node binary path resolution (#2504) |
| 9332ce54b4 | 2026-11-30 | CODE | REJECT:no-platform-mechanism | Bounds external tools and inherited pipes; no OS-specific failure demonstrated. | goat-si_goat_15 | goat2_computer_use: P3-U slice 2a fix-forward: computer use identity tools bounded (codesign/plutil killed at  |
| 93365edf9c | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | no-pre-exec R2: off Linux the sandbox policy goes through a pipe (review R2 P1: named temp file race); helper  |
| 9343851e3e | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(web,desktop,mobile,client-runtime): bring over upstream T3 client fixes through ed721f7fb86 (#4035) |
| 934398bc41 | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | perf(web): settings search availability compiles without manual memoization (#20661) |
| 934be8ef4a | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_fleet_health_sweep: sweep-lane.sh takes GOAT-managed lane worktrees and removes each through its own rep |
| 93575905ea | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | perf(sidebar): avoid full git status for branch labels (#32947) |
| 935c55b377 | 2026-09-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(clients): disable incompatible environments during discovery (#11990) |
| 935c5b6074 | 2026-10-22 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(hub): join, leave and repair devices through ocx (#723) |
| 935ca543cd | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(screen): window open and close inputs confirm from the authoritative window list, and a running app is nev |
| 9381533771 | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(usage): Cursor account history loads about 4x faster (#17140) |
| 938214a966 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_pen2: R-A slice 3a: direct listener follow-ups: daemon Run waits for every direct socket (DirectServer.W |
| 938e24408e | 2026-12-05 | CODE | REJECT:release-ci |  | goat-si_goat_15 | lane-merge: fail-fast gate order (compile, cheap combined checks = exit 4, then clippy/long tests), --batch -- |
| 93c572744d | 2026-11-28 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | structure: window, build stamp, dev build rules |
| 93d5cd32d1 | 2026-10-23 | CODE | REJECT:repo-specific | Self-check accidentally inspected its temporary build path. | goat-si_goat_15 | fix(build): bundle self-check judges only the packaged tree, not the temp directory (#992) |
| 93e580c26e | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(server): a Linux helper that stops answering is no longer shown as authenticated (#1526) |
| 9403429a7a | 2026-03-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | Make server settings authoritative for runtime behavior (#1421) |
| 9404757f31 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | records(next2-X1): goat-ci-scope.cjs is a both-sides file at the final dev merge |
| 941fdda267 | 2026-12-04 | CODE | REJECT:windows-only |  | goat-si_goat_15 | goat2_hot_w2_service_desk: W2-service: service/ (+fixtures), config.rs, update.rs, ssh/ moved into goat2-host- |
| 9422e2ee12 | 2026-10-05 | CODE | REJECT:refactor |  | goat-si_goat_15 | refactor(server): T3 Connect link capabilities live in a CloudLink service (#16265) |
| 94455fd596 | 2026-12-05 | CODE | NEW pipefail-early-reader-sigpipe #93 |  | coordinator | goat2_release_lddpipe: P0 Nightly: release pipelines under pipefail lose their early-exit readers: smoke print |
| 9446663564 | 2026-12-01 | CODE | REJECT:ui-only | Validates permission guide target and preserves existing guide. | goat-si_goat_15 | goat2_desktop_permguide2: G6 S11: permission guide controller validates before replacing (a refused request ke |
| 944cdafa2e | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_updater_parity: review R1 fixes (hold until the updater ends, fallback on start failure, keep runtime ba |
| 945caa6fb4 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_15 | goat2_ts_composer_machine_picker: TS-only: the new thread Run on picker is GOAT 1 composer machine control (ic |
| 947a5eb495 | 2026-10-14 | CODE | REJECT:test-only |  | goat-si_goat_15 | test(server): fence symlink edits on watcher readiness |
| 948b5831de | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | docs(chase): next2 plan: coordinator answers 10:39 to 11:27 UTC; the 85 carried rows' verdicts (next3 groups K |
| 9497cecf16 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_15 | t31 goat2_win_code_mode_probe@19fdc656003 (desk resolved: Cargo.toml ) |
| 9499cc850b | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_15 | goat2_win_mcp_keys: refused Windows keys store says only how to reset it (decision (b) after R2) |
| 94a7ca622a | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_15 | goat2_p0_worktree_safety_mactest: test git never reads the person's XDG git ignore/attributes (testkit sets co |
| 94b68840f5 | 2026-11-30 | CODE | REJECT:test-only |  | goat-si_goat_15 | goat2_ui_remote_reset: remote cards in the web client (R-D, lane C contract): subscribe_cards includeRemote; a |
| 94b7037214 | 2026-11-05 | CODE | REJECT:release-ci |  | goat-si_goat_15 | ci(nightly): install libsecret headers for the hosted JS bundle job (#2560) |
| 94bce7f124 | 2026-10-21 | CODE | REJECT:refactor |  | goat-si_goat_15 | refactor(web): composer mode controls and footer actions live in ComposerFooterControls (#22720) |
| 94c42162b4 | 2026-09-26 | CODE | REJECT:ui-only | Changes presentation of application setup state. | goat-si_goat_15 | fix(usage): hide the Cursor keychain prompt when Cursor isn't set up (#13714) |
| 94cc703ccd | 2026-10-28 | CODE | REJECT:no-platform-mechanism | Async timeout avoids slow external version probes; no specific underlying OS failure shown. | goat-si_goat_15 | fix(server): Xcode git and GNOME version probes no longer block the server (#1937) |
| 94d13a2b75 | 2026-04-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | Preserve live stream subscriptions across explicit reconnects (#1972) |
| 94dc7565ac | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | cxc/e-web-preview-unify: Wave E Web Preview Unification (C-F06/FA-P1-2/3/5/FA-P2-3): portrait DevicePreviewCar |
| 94f1948166 | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(connect): explain DPoP connection failures (#8351) |
| 9503155da6 | 2026-10-06 | CODE | REJECT:ui-only |  | goat-si_goat_15 | fix(web): Apple logo no longer dips below the device host label (#14825) |
| 9515a556df | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | goat2_mobile: PART9: mobile build placement (Android on lidge via scripts/android-build.sh, iOS on macbookpro2 |
| 9517505ba7 | 2026-10-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(server): idle the service launcher when its database is ahead (#679) |
| 953b46d1c9 | 2026-11-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(screen): screen turns point every provider at the screen-code guide, which now carries the people and OS r |
| 953edeec9d | 2026-10-10 | CODE | REJECT:windows-only |  | goat-si_goat_15 | fix(server): Muse turns no longer fail on Windows (#17163) |
| 954d304b9f | 2026-10-26 | CODE | NEW macos-accessibility-enabled-but-denied-after-update #95 |  | coordinator | fix(cua): say how to recover an Accessibility switch that shows on but is refused |
| 95518e4be9 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(fleet,host): address independent review r1 P1/P2/P3 findings |
| 95528400a5 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(pen): a resumed pen leave keeps the service of a node joined before it decided (#2944) |
| 955374ec4a | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | records(next2-X1): coordinator answers 09:12 and 09:22, probe 2, wrapper proposal |
| 955b4cc801 | 2026-10-21 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(cli): start, message, and read threads from the terminal with t3 thread (#22732) |
| 95620218ed | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | host-core: isolate GitRunAction in execute_14 for Linux debug stack headroom and return Option from reject_unr |
| 95627fdb13 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | cxc/desktop-cua-feed-header-and-manifest-cap: Security Wave 5 P1-3 (Desktop): switch ComputerUseHostFeed & mai |
| 95657722e3 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_15 | goat2_checkpoint_deleted_thread_r0: goat2_checkpoint_deleted_thread_r0: checkpoint index/revert writes go thro |
| 956af3edec | 2026-11-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(screen): a stored app target survives rebinding its window, and stale targets say how to bind again (#2358 |
| 956edd6a72 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_host_frame_cap: C5-28 host frame cap backstop (lane E): one check (within_frame_cap) in send_text before |
| 957254a175 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(cua): desktop previews show the agent's window instead of No preview |
| 958679ba5b | 2026-12-05 | CODE | REJECT:inferred without observed platform evidence | symlink-parent-lexical-normalization | coordinator | goat2_p1_providers_s1: P1-02.1..02.7: ACP edit alias precedence (v1 #4041), Antigravity oversized full-file di |
| 959bb778fe | 2026-12-06 | CODE | REJECT:windows-only |  | goat-si_goat_15 | goat2_win_forge_fetch: Windows forge, one squash with its test base goat2_win_forge_acp_tests@00bb52495e: the  |
| 95bc6ed3f2 | 2026-12-05 | CODE | REJECT:repo-specific |  | goat-si_goat_15 | chore(governance,ci): port opencodex CI compression and contributor attribution rules |
| 95c5382a29 | 2026-12-04 | CODE | REJECT:ui-only |  | goat-si_goat_15 | goat2_mobile_ui_m4: mobile: stabilize first-send body mount, suppress code-context triggers, resolve inline to |
| 95d19f5300 | 2026-11-13 | CODE | REJECT:product-feature | SSH existing-only connection policy. | goat-si_goat_15 | feat(ssh): an existing-only connection attaches to or starts the GOAT a host already has and never installs, u |
| 95dda82697 | 2026-10-25 | CODE | REJECT:repo-specific | Readiness logic must await its own AT-SPI probe. | goat-si_goat_15 | fix(server): Linux readiness grants AT-SPI only after a real read answered (#1393) |
| 95eadff98a | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | Integrate adaptive pressure event sampling |
| 961397b499 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_push_mobile_entitlement_bridge: Mobile Pen push entitlement bridge: GoatPen push register/unregister thr |
| 96327bdfc7 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_push_pen_relay: Go-only pen relay background push Phase 1: APNs HTTP/2 + FCM v1 doorbell (signed registe |
| 963cea968f | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | records(N4): fix round after the C4 review of 957cea501d, lane head 349e167a32 |
| 9645478616 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_15 | goat2_fix_bot_scoped_routines_web: TS-only: each routine belongs to one bot: web Bot Home Routines shows only  |
| 965f33272d | 2026-11-02 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(server): discover live browsers through DevToolsActivePort (#2403) |
| 966a0c6256 | 2026-10-15 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | docs(memory): format WP6 plan |
| 96797a9779 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(server): an unloadable GOAT home prints its refusal, not a stack trace (port of upstream 0f5ecef914) |
| 9686cd9afe | 2026-09-16 | CODE | REJECT:ui-only |  | goat-si_goat_15 | feat(web): choose themes from chat with color previews (#12143) |
| 9688219979 | 2026-11-29 | CODE | REJECT:inferred without observed platform evidence | winsize | coordinator | fix(engine-claude): clippy clean on Linux - openpty takes the window size as a raw pointer (*mut on macOS, *co |
| 9688e74112 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(ssh): SSH launch no longer picks a port another server answers on (#19372) |
| 96c4bfa0a2 | 2026-09-22 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(providers): check remote compatibility ranges (#13130) |
| 96e1e3db5e | 2026-03-09 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(marketing): add platform detection for download button (#558) |
| 97037937fd | 2026-11-17 | CODE | REJECT:test-only |  | goat-si_goat_15 | test(memory): the web editor survives the one-minute body expiry and tells it from a forget (#3601) |
| 972143b5bb | 2026-10-15 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | docs(memory): fold WP6 r5 audit and reflection fixes |
| 972772432e | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | web: fix bell/rail/projects regressions, timeline follow, and add secrets & routines settings |
| 972a418983 | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_15 | fix(windows): prevent background terminal windows (#4136) |
| 973c87c24b | 2026-11-30 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | goat2_mesh_dialfix6: goat2-mesh dial tests (test only): a stand-in spawn that fails with ETXTBSY (Linux, anoth |
| 976317a180 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(scripts): worktree setup no longer downloads Node or vite-plus through npx (#3186) |
| 97717d81d0 | 2026-11-16 | CODE | REJECT:test-only |  | goat-si_goat_15 | test(server): the daemon log test provides its layers in one call (review N2-P3-4) |
| 978a1f96ef | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_neon_w7_v1_typography: feat(web): Settings › Appearance verbatim GOAT 1 v1-lift TypographySettings and F |
| 97ce8aa955 | 2026-11-03 | CODE | REJECT:refactor |  | goat-si_goat_15 | wip: handoff refactor/guard-error-emitters-server from jun's MacBook Pro (uncommitted work + plan docs; do not |
| 97d477ebef | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_15 | goat2_ssh_connect_host_desk2: Add a machine over SSH end to end: contracts ssh_hosts_list / ssh_connect / ssh_ |
| 97d5e18e08 | 2026-10-27 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(voice): add desktop streaming dictation bar and mobile remote transcription fallback (#1811) |
| 97d9d39d56 | 2026-12-05 | CODE | REJECT:release-ci | Debian verification and archive processing. | goat-si_goat_15 | Split Debian verification and drain archive streams |
| 980aedf5e8 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(acp): a process exiting during teardown no longer poisons the session |
| 982d2ac279 | 2026-10-18 | CODE | REJECT:ui-only |  | goat-si_goat_15 | fix(web): the Diff tab keeps its scope when you switch tabs (#20297) |
| 9833d2b1fd | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(server): remote full access threads and unattended work get computer use with private mode off (#1868) |
| 9863c91c14 | 2026-10-28 | CODE | REJECT:release-ci |  | goat-si_goat_15 | Deploy apps/marketing from 687fd20582fc9b872141cc198b7515011b7a44d7 |
| 987b7ab6d3 | 2026-11-14 | CODE | REJECT:repo-specific | Aggregate upstream ports without a distinct evidenced platform mechanism in packet. | goat-si_goat_15 | chore(chase): port 23 upstream CLI, service and device fixes through 93cbca3fcbd (#3234) |
| 989bc24eb7 | 2026-11-03 | CODE | REJECT:test-only |  | goat-si_goat_15 | test(relay): quarantine worker rate limit integration (#2502) |
| 98ad216b60 | 2026-11-30 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | goat2_worktree_etxtbsy: P5-W worktree test flake: git spawn retried on ETXTBSY (bounded, 10 tries) and worktre |
| 98b322efe3 | 2026-10-24 | CODE | REJECT:product-feature | Computer use onboarding. | goat-si_goat_15 | feat(client): model computer use onboarding and platform parity |
| 98b357b7a2 | 2026-12-07 | CODE | REF ext4-inode-reuse #96 |  | coordinator | goat2_deflake_host_batch_1207: deflake host restarts and managed worktree identity: start_inner waits for a he |
| 98b3c41bc4 | 2026-11-16 | CODE | REJECT:inferred without observed platform evidence | libuv-spawn-network-mount | coordinator | fix(server): a hung network mount no longer freezes the server when it spawns a process (port of upstream 65e4 |
| 98bd42748b | 2026-10-28 | CODE | REJECT:repo-specific |  | goat-si_goat_15 | chore(computer-use): pin Cua Driver 0.38.0-goat.5 (#2002) |
| 98c3ca360f | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(server): settle lost remote thread launches by resolve-or-fence (#1401) |
| 98e7aea851 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | records(SF1): narrow review of the fix round 410daab8e6 (APPROVE WITH NITS) and the reviewer probe (copied fro |
| 98efe24ef4 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_15 | goat2_win_store_write_gate: thread store write gate (tail repair, segment recovery, compaction, restore, appen |
| 98fd9764ad | 2026-11-19 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(server): configurable usage history retention |
| 98ff572b9c | 2026-12-05 | CODE | REJECT:repo-specific |  | goat-si_goat_15 | chore(computer-use): pin Cua Driver 0.73.1-goat.2 (#4103) |
| 991526383f | 2026-09-08 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(desktop): refresh macOS installer with aurora artwork (#10632) |
| 99209c7ffa | 2026-10-20 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(server): Expo credentials, EAS Simulator API, and EAS project lookup (#21843) |
| 99224def88 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_desktop: remove GOAT2_TEST_SKIP from build-dev-app.sh: all owner test waivers ended at f0d7a58, so the D |
| 9933d1d9d7 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(web,mobile): Usage Limits separates hub pools from direct logins and names every account (#2145) |
| 995440208b | 2026-11-01 | CODE | REJECT:repo-specific |  | goat-si_goat_15 | chore(computer-use): the driver fork is now goat-si/goat-cu (#2370) |
| 9988551ea1 | 2026-11-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(web,mobile): relay tracing needs an explicit opt-in; list network use that is not telemetry (#3930) |
| 99adc89570 | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_15 | feat(web): thread title bar from v1 (owner) — sidebar toggle, back, forward, GOAT logo (v1 SidebarTrigger / Hi |
| 99b9d7eb14 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_mobile_p0_native_path_desk: Mobile PRD Phase 0a: pathrace relay head start 100 ms (0 after a relay won), |
| 99d258913b | 2026-10-14 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(server): persist memory sync ownership and frozen claim recovery |
| 99e1ed3ffe | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_p0_cua_privacy: P0-01.7 (GOAT 1 #3935): screen.app() refuses input aimed at a browser's web content or a |
| 99e3b721c5 | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | fix(connect): diagnose incomplete headless server setup (#9602) |
| 99e7bf20e7 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_15 | goat2_p6_i18n_web: TS-only: GOAT 2 web catalogs in GOAT 1's 9 languages (de, es, fr, ja, pt-BR, ru, zh added,  |
| 9a067b2dfa | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | perf(server): skip unchanged device host refreshes (#19961) |
| 9a0766b023 | 2026-10-09 | CODE | REJECT:refactor |  | goat-si_goat_15 | refactor(usage): Antigravity usage is a reader on its driver (#17579) |
| 9a0ad4a26a | 2026-12-04 | DUP | DUP | 46c04c70a0 | patch-id | perf(host-core): the computer use desk reads only new log lines, bound to the thread incarnation (P1-03.7 c) |
| 9a1c4875a3 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | [codex] Remove redundant Effect type annotations (#3229) |
| 9a292667cd | 2026-10-15 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | docs(memory): fold WP5 round four planning fixes |
| 9a3070bcf0 | 2026-10-08 | CODE | REJECT:ui-only |  | goat-si_goat_15 | feat(web): improve terminal scrollback navigation and snapshots (#17091) |
| 9a31852ee0 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_15 | goat2_onboarding_popup: TS-only Part 10 first-run popup O1-O7 + O5 provider step: default provider empty on a  |
| 9a3330d9b0 | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_15 | fix(web): needs-you dock review — runless requests use their own item; a request whose item is not loaded fail |
| 9a49d6d5a6 | 2026-09-14 | CODE | REJECT:release-ci |  | goat-si_goat_15 | ci(desktop): sign fork PR macOS previews without exposing signing secrets (#11760) |
| 9a4a9ad47b | 2026-11-04 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(browser): agents ask for a site login and GOAT fills it without showing it (#2532) |
| 9a5384e440 | 2026-12-04 | CODE | REJECT:release-ci |  | goat-si_goat_15 | goat2_ci_red_1204: Linux CI reds: macOS-only ps probe types named by path (clippy unused imports), iOS agent_t |
| 9a5576ceec | 2026-11-03 | CODE | REJECT:test-only |  | goat-si_goat_15 | test(server): make the long-path cursor test portable (#2493) |
| 9a5ed4ce9d | 2026-12-05 | DUP | DUP | 39085494c6 | patch-id | goat2_timeline_media_fix: goat2_timeline_media_fix: the chat timeline serves thread-owned offloaded media path |
| 9a616b7a2a | 2026-12-06 | DUP | DUP | 0e2b13f2ca | patch-id | feat(goal): add 1-click non-chat goal control across host, codex, web, and mobile |
| 9a75b7aa96 | 2026-12-01 | DUP | DUP | 6ee76eaf1c | patch-id | R-L2 S7b: bootout deadline covers graceful exit, no kickstart -k after bootstrap |
| 9a79d1962d | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_search: search: rowids and thread order resolve time to the microsecond (fixes review_3_rowids_stay_in_m |
| 9a9c07311f | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_15 | structure/50_lanes: 8 stacked lanes on token-free machines (Kimi+Terra) |
| 9aab815f64 | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(pen): raise session/delivery/relay caps, wire relay flags, and allowlist Oracle relay |
| 9ab56bf7b0 | 2026-12-02 | CODE | COVERED-NOT-CITED | permission guide selects active helper; no path-change grant mechanism shown | coordinator | goat2(desktop,web): target active Computer Use helper in macOS permission guide & auto-close on grant |
| 9ab702938f | 2026-11-01 | CODE | REJECT:product-feature |  | goat-si_goat_15 | feat(browser): people can block hosts agents may not browse (#2276) |
| 9ac9072e5f | 2026-12-05 | DUP | DUP | 0ca32e4e72 | patch-id | feat(device): Android cross-platform host, USB/Wi-Fi ADB, safety guards, and 3-tier Hands-Free QuickStart |
| 9afc235245 | 2026-12-04 | DUP | DUP | 2872fb47a4 | patch-id | c18 origin/goat2_n18_device_renderer_resume |
| 9b1a5293c9 | 2026-12-05 | CODE | COVERED-NOT-CITED | separate helper generations need grants; no path-change mechanism shown | coordinator | goat2_cua_helper_parity: goat2_cua_helper_parity: computer use takes GOAT 2's own helper first and refuses old |
| 9b277a26ea | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_15 | goat2_ts_p3_right_sidebar_parity: web: right panel chords work while a web page has focus (Part 3 #5): Cmd+W,  |
| 9b2c03ee25 | 2026-10-06 | CODE | REJECT:inferred mechanism without observed OS evidence | appimage-legacy-runtime-needs-libfuse2 | coordinator | fix(desktop): build AppImage with the static runtime toolset (fixes libfuse2 launch failure) (#7765) |
| 9b604bcae1 | 2026-05-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | provider update advisories (#2312) |
| 9b9006fed5 | 2026-03-08 | CODE | REJECT:release-ci |  | goat-si_goat_16 | Fix release finalize lockfile refresh (#608) |
| 9b987e0528 | 2026-11-29 | CODE | REJECT:inferred without observed platform evidence | mach | coordinator | fix(host): admission review round 1: host pressure reads only event-loop stalls (a slow actor handler awaiting |
| 9babc8e6dc | 2026-12-02 | CODE | REJECT:inferred without observed platform evidence | macos-tcc-filesystem-probe-prompts | coordinator | goat2: address Opus 5.5 R1 findings (P1-1 lexical zero-TCC pre-check, P2-1 hot cache & budget, P2-2 failedSrcs |
| 9babe2fe28 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | docs(chase): next2 plan: coordinator answers 09:28 to 10:29 UTC (runner host, CF1 merged at bd3901fca9, S4 #35 |
| 9babe5ae6c | 2026-12-01 | CODE | REJECT:ui-only |  | goat-si_goat_16 | goat2(web): UX-PART3-5-POLISH Batch 1 (Changes/Files/PR, Agents/Storage, Side-Chat/Sidebar) |
| 9bc08101d1 | 2026-11-19 | CODE | REJECT:test-only |  | goat-si_goat_16 | test(memory): catch old-scope exposure on a lagging member (red) |
| 9bc2ea422a | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s10_kit: macOS CLOEXEC spawn leak slice 10: goat2-host-kit staging ACL tools and keep-awak |
| 9bca3adc80 | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_16 | goat2_neon_w4_usage_helper_ui: Wave 4-1 Slice B: wire HelperFactory::probe_instance_full & provider_usage brid |
| 9be9e25e8c | 2026-11-18 | CODE | REJECT:ui-only |  | goat-si_goat_16 | feat(web): show app bundle icons and open local apps from Markdown |
| 9c00f97233 | 2026-12-05 | CODE | REJECT:repo-specific |  | goat-si_goat_16 | goat2_p0_secret_boundaries_desk: P0-01.5 + P0-01.4 (GOAT 1 #3262, #3236): host-service command output in error |
| 9c329c1ebe | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | Detect driver transport EOF before Linux cleanup |
| 9c3e743a45 | 2026-10-21 | CODE | REJECT:refactor |  | goat-si_goat_16 | refactor(web): ChatView's module-level helpers live in their own files (#22665) |
| 9c49abc63c | 2026-10-25 | CODE | REF tcc-orphan-becomes-responsible-process #97 |  | coordinator | feat(desktop): relay macOS agent tools through native pipes (#1460) |
| 9c4c99ff30 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2_p6_appearance: TS-only P6-A slice 2: Settings > Appearance Community themes row searches Open VSX and in |
| 9c524d5771 | 2026-09-24 | CODE | REJECT:ui-only |  | goat-si_goat_16 | fix(mobile): capture a lit 6.9-inch lock screen in the agent-activity showcase (#13522) |
| 9c56466209 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2_fix_cua_mcp_hello_features: macOS CUA helper --mcp hello advertises required GOAT 2 features (sessions,  |
| 9c64f12ea0 | 2026-04-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | Add ACP support with Cursor provider (#1355) |
| 9c88cb671b | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(claude): allow memory generation after local policy inspection |
| 9ca2f15c3b | 2026-11-29 | DUP | DUP | 55179533b0 | patch-id | fix(host): terminal ownership holds after attach; review round 1 |
| 9caddbdec0 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | chore(chase): port 19 upstream web and desktop fixes through fa2f4ff2a2 (#2839) |
| 9cb586acd0 | 2026-09-18 | CODE | REJECT:refactor |  | goat-si_goat_16 | refactor: remove obsolete code (#9917) |
| 9cbbb1c8eb | 2026-12-06 | CODE | REJECT:ui-only |  | goat-si_goat_16 | cxc/e-approval-parity-slack-mobile: Wave E Mobile Approval Parity (B-F10): codeCellApproval single-call guard, |
| 9cbdd2fcf2 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(server): prepare private state directories for memory import |
| 9cce509013 | 2026-02-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | Add VS Code file icons and tighten workspace entry filtering |
| 9cce85520b | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_16 | goat2_browser_preview_mask_failclosed: TS-only: browser cards fail closed with no stored state: a window shows |
| 9ccfd9dfef | 2026-07-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(desktop): allow updater-controlled relaunch (#4721) |
| 9cd69936a7 | 2026-10-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(ssh): SSH runtimes stay reachable, adopt lost ownership, and prune on macOS (#683) |
| 9cddb97a31 | 2026-11-07 | CODE | REJECT:release-ci |  | goat-si_goat_16 | Deploy apps/marketing from 15523029d1d4a2fa9b8a7c108df17a92488947c9 |
| 9ce5645ce2 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | perf(memory): close recovery cycles against frozen rowid tails |
| 9cea8eab97 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_16 | goat2-host-service ssh: Windows takes ssh/scp only from the OS system folder (GetSystemDirectoryW, never Syste |
| 9cfd084377 | 2026-12-06 | DUP | DUP | e4453facd5 | patch-id | goat2_release_gh_fallback: release: fetch-cua-driver.sh works on runners without gh (Nightly .4 run 4756987720 |
| 9d029a1df2 | 2026-10-05 | CODE | REJECT:product-feature |  | goat-si_goat_16 | feat(acp): support local provider commands (#16021) |
| 9d0f2fc212 | 2026-08-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(ssh): surface a failed remote t3 install instead of a silent 0-byte server.log (#5132) |
| 9d170022a2 | 2026-10-15 | CODE | REJECT:release-ci |  | goat-si_goat_16 | fix(memory): release purged import quota and resolve synthetic growth conflicts |
| 9d1879b142 | 2026-09-01 | CODE | REJECT:product-feature |  | goat-si_goat_16 | feat(desktop): add configurable quit shortcut confirmation (#9076) |
| 9d24627dbc | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | Add pull request write wire contracts |
| 9d345fa957 | 2026-09-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | chore(refs): sync Alchemy reference to beta.76 (#10654) |
| 9d37699aad | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_16 | goat2_deskA_train31b: train 31b (desk-assembled on goat2 after 31a; conflicts resolved by desk subagents G1/G2 |
| 9d3df23bb0 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(server,web): #2129 follow-up — the tab pointer lands right on a new viewer and never draws for a stopped a |
| 9d55f63a43 | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | AGENTS: no load/flake proofs on juns-macbook-pro |
| 9d60164193 | 2026-11-29 | CODE | REJECT:test-only |  | goat-si_goat_16 | build: dev/test profile without debug info, so kache writes no .dSYM per test binary (AGENTS.md section 1 with |
| 9d6c43f32e | 2026-09-08 | CODE | REJECT:ui-only |  | goat-si_goat_16 | fix(mobile): respect notification permission when tokens rotate (#10850) |
| 9d94941ba8 | 2026-12-06 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | goat2_chat_media_parity: docs-only: Chat media parity inventory, gap table, lane boundaries, and slice roadmap |
| 9d984863a9 | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_16 | feat(host): add opt-in Remote MCP Connect gateway bridge, 3-level scope gate, and local-UI HTTP API (M5-B) |
| 9da8b9dc98 | 2026-12-04 | CODE | REJECT:windows-only |  | goat-si_goat_16 | no-pre-exec R3-a: gate the Computer Use helper command at compile time (coordinator P1-a: Windows build) |
| 9db3addcae | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | goat2_p0_run_lifecycle: docs-only: lane doc goat2_p0_run_lifecycle: corrected P0-03.3 orphan root cause (refus |
| 9dd425b223 | 2026-07-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | docs: split user and maintainer docs, fix 100+ stale claims (#4807) |
| 9de652a050 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(codex): allow probe startup work to finish |
| 9decaf8bcf | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2_perf_renderer: PERF-P0-04/05 renderer: threads screen at 140 cards/11 running: no root cards subscriptio |
| 9dffd069c0 | 2026-12-01 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | goat2_lifecycle2: R-L2 fix: goat2-host update retries running the just-staged binary for up to 2 s on ETXTBSY  |
| 9e1fb459a9 | 2026-09-04 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | docs: focus user guides on features and workflows (#9756) |
| 9e6509358c | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | records(next2-pr-plan): next3 notes, goat#3686 #3687 #3688 |
| 9e8ce7ad8d | 2026-11-17 | CODE | REJECT:test-only |  | goat-si_goat_16 | test(web): goat <dir> opens on the desktop own primary and waits while Local is off, before and after L373 |
| 9e9768faf2 | 2026-12-06 | CODE | REJECT:test-only |  | goat-si_goat_16 | Move phone host test to support |
| 9ea9c3d5d2 | 2026-09-18 | CODE | REJECT:ui-only |  | goat-si_goat_16 | fix(web): keep a file-to-symlink type change from crashing the diff view (#11075) |
| 9eb6ece2a7 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | records(k9): append the second review fix round |
| 9eb6f0f816 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | wip(cursor): preserve follow-up adapter fixes |
| 9eb7f75f66 | 2026-10-30 | CODE | REJECT:test-only |  | goat-si_goat_16 | test: fix Windows, macOS and SSH test failures and the WindowServer init check (#2185) |
| 9ec472c7d9 | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | perf(usage): OpenCode legacy walk stats entries before checking for symlinks (#17638) |
| 9ee3ff355c | 2026-12-01 | CODE | REJECT:test-only |  | goat-si_goat_16 | goat2_host_tool_output_mem: seal tool output without copying it (P2-B cc-02 review P2: 3-5x transient copies p |
| 9efb016900 | 2026-10-03 | CODE | REJECT:ui-only |  | goat-si_goat_16 | fix(web): keep sidebar branding and build pills from clipping at varying font sizes and zoom levels (#12141) |
| 9f006ff755 | 2026-10-28 | CODE | REJECT:test-only |  | goat-si_goat_16 | test(server): dev's computer use tests pass and fit the code budget again (#1972) |
| 9f087f782c | 2026-10-21 | CODE | REJECT:refactor |  | goat-si_goat_16 | refactor(web): ChatView's revert, rollback, and fork live in useTimelineRewind (#23066) |
| 9f0a9555a9 | 2026-11-15 | CODE | REJECT:refactor |  | goat-si_goat_16 | refactor(desktop): move update state helpers out of DesktopUpdates |
| 9f12eab383 | 2026-08-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | chore: stop committing pull request assets (#7762) |
| 9f204555f4 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(phone): resolve PR-11 Round-1 P0/P1 review findings and bump agent-iphone pin to 39a9e05be656 |
| 9f2a62d102 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_16 | Regenerate proposal contracts and fix test fixture |
| 9f333005c4 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2_pr_host_methods_desk: PR reads below the wire: forge-helper pr.timeline / pr.diff (paged under the 1 MiB |
| 9f3db70f58 | 2026-11-18 | CODE | REJECT:test-only |  | goat-si_goat_16 | test(release): verify both AppImage naming modes |
| 9f52dc28a9 | 2026-10-18 | CODE | REJECT:release-ci |  | goat-si_goat_16 | fix(web): paste terminal text once and clear the shortcut on release (#19366) |
| 9f5fce3b9b | 2026-12-01 | CODE | REJECT:ui-only |  | goat-si_goat_16 | goat2_neon_w7_v1_usage_dashboard: feat(web): #6E P6-U Live Usage Dashboard (/usage, RailUsage + Cmd+U, v1-lift |
| 9f61ba6741 | 2026-10-05 | CODE | REJECT:product-feature |  | goat-si_goat_16 | feat: agents ask the user for a secret through a private card (#15907) |
| 9f7353f184 | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_16 | wip(web): wp7 — v1 MessagesTimeline mounted for the thread view (LegendList, message rows, ChatMarkdown, folds |
| 9f7861aadd | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | [codex] Structure desktop update persistence errors (#3261) |
| 9f79d84bf4 | 2026-12-02 | CODE | REJECT:ui-only |  | goat-si_goat_16 | goat2(mobile): separate GOAT 2 app identity (si.goat.goat2.mobile), opaque icon & TestFlight script |
| 9f91e0feff | 2026-11-03 | CODE | REJECT:release-ci |  | goat-si_goat_16 | Deploy apps/marketing from a035b82c9ed36cab7f8e7065e9f030ab6580d799 |
| 9f9392c3ad | 2026-11-14 | CODE | REJECT:product-feature |  | goat-si_goat_16 | feat: attach and reissue disposable machines through Pen bound invites (#3127) |
| 9fa182eb46 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(server): Linux computer use names what to install or run, and asks to reopen apps it cannot read (#2592) |
| 9fb019aa70 | 2026-12-01 | CODE | REJECT:ui-only |  | goat-si_goat_16 | goat2_browser_clienthints: P3-B browser client hints: v1 low-entropy client hints (Sec-CH-UA-Mobile ?0) on bro |
| 9fc6cf0a02 | 2026-12-07 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | docs(design): UX audit plan, ledger and devlog (#4141) |
| 9feb3654b7 | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_16 | feat(web): read omitted tool output on expand via get_turn_item, v1 minimap + Part 3 item kinds verified (P3-R |
| a0066d5cb7 | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(desktop): generate valid User-Agent that follows RFC 9110 guidelines (#17264) |
| a0437b75cb | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(cua): address Round 1 C-Gate P1s (capture screen-origin shift, checked JPEG DC/AC math, nil bundleId allow |
| a04c09a190 | 2026-06-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | Use HttpApi for Environment APIs & standardize authn/authz (#2858) |
| a07c04ab29 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(cursor): Cursor no longer adds attribution when cli-config turns it off |
| a08564e635 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2_ui_prep_refs: new-thread BranchToolbar refs from the host list_refs (R-REF 63cd19e: Select ref lists the |
| a08e75cebb | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | chore(chase): port 51 upstream web timeline fixes through 93cbca3fcbd (#3293) |
| a0a601c262 | 2026-10-09 | CODE | REJECT:inferred without observed platform evidence | systemd-oom-policy | coordinator | fix(server): agents run in their own systemd scopes so an OOM kill spares the server (#17662) |
| a0b48543f2 | 2026-11-30 | CODE | REJECT:test-only |  | goat-si_goat_16 | goat2_host_fixes_settle: restart child reporting picks parents by children.total, not children.running (before |
| a0b6e5ea3f | 2026-10-28 | CODE | REJECT:product-feature |  | goat-si_goat_16 | feat(screen): apps and tabs share one Target shape, and the browser becomes a built-in skill (#2066) |
| a107f8a079 | 2026-09-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(clients): a preview app no longer knocks the desktop's own server offline (#13577) |
| a113cb9f9f | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(pi): dev servers a Pi agent starts show under its thread (#39007) |
| a126713f08 | 2026-11-12 | CODE | REF systemctl-user-needs-runtime-dir #97 |  | coordinator | fix(pen): a forward ends with its own machine, systemd from a cloud console, and the guide for Pen Children (# |
| a12d6ed942 | 2026-10-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | Merge commit from fork |
| a1351c458a | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2_deflake_anon_gate_bind: say why a relay socket that has not started yet cannot authenticate after the da |
| a147f6dac7 | 2026-10-13 | CODE | REJECT:release-ci |  | goat-si_goat_16 | fix(ci): release workflows set the GOAT_* names the build scripts read |
| a1491a7e85 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | docs(chase): N9b part 2 final review verdict, second merge 0c3d629e2c, known limits, goat#3648 |
| a1ce37d614 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(server): an unfinished CSI or plain escape is held for at most 4 KiB in terminal history (goat#3539) |
| a1dba6c407 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix: restart-stuck runs, origin-report wait defects, and dev tooling (B5) (#569) |
| a1fd12549e | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2_neon_s12_forge_host: S12/P3-G Host: ForgeHost + GitActions + WS frames + host_status.forge; r1 FAIL (3 P |
| a20815ece6 | 2026-03-09 | CODE | REJECT:ui-only |  | goat-si_goat_16 | fix(web): align sidebar logo with macOS traffic light buttons (#586) |
| a2382a4c97 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | Defer Copilot post-settle continuations |
| a23b83314e | 2026-06-14 | CODE | REJECT:inferred without observed platform evidence | node-cp-framework-symlinks-rewritten | coordinator | fix(desktop): mac start:desktop crash from rewritten framework symlinks (#3058) |
| a2411eaafb | 2026-10-14 | CODE | REJECT:test-only |  | goat-si_goat_16 | test(memory): cover refusal retirement and uncertain conflict discovery |
| a26022c0bc | 2026-11-03 | CODE | REJECT:product-feature |  | goat-si_goat_16 | feat(server): add agent memory guard core |
| a2609f0cb6 | 2026-11-30 | CODE | REJECT:test-only |  | goat-si_goat_16 | goat2_host_fixes_porttest: E2 port test (test only): while_the_host_runs_no_other_server_listens_on_its_port p |
| a26428f833 | 2026-10-18 | CODE | REJECT:test-only |  | goat-si_goat_16 | fix(desktop): a failed macOS test capture no longer blames the GNOME extension (#18857) |
| a26b82a0c1 | 2026-11-18 | CODE | REJECT:refactor |  | goat-si_goat_16 | refactor(desktop): move updater errors beside failure handling |
| a2748f9a95 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | docs(chase): record U37 runtime lane |
| a28e129287 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | docs(chase): next2 plan: coordinator answer of 09:22 UTC |
| a2aaef6360 | 2026-10-24 | CODE | REJECT:release-ci |  | goat-si_goat_16 | ci(release): dev is the only branch; stable promotes a nightly after 24 hours (#1081) |
| a2ca89aa10 | 2026-08-06 | CODE | REJECT:product-feature |  | goat-si_goat_16 | feat: native subagent & workflow observability (#5219) |
| a2cd4e1b63 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | docs(chase): record N10 round 6 database recovery fixes |
| a2f4df0412 | 2026-10-20 | CODE | REJECT:test-only |  | goat-si_goat_16 | test(server): prune low-value tests in apps/server (second pass) (#22592) |
| a30eea9690 | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_16 | goat2_fleet_ui: R-E slice C: Fleet Table tab (Paper M7): rail Machines opens Fleet; v1 FleetGraph + helpers li |
| a31ae02537 | 2026-10-20 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | docs(devlog): record chase cycle 261020 and close cycles 261012-261019 |
| a32701ef8d | 2026-02-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | use icon |
| a32711fb85 | 2026-10-12 | CODE | REJECT:ui-only |  | goat-si_goat_16 | fix(web): forward activity shortcuts from desktop browser pages |
| a32e804f5e | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2_bot_sota5a_wait_until: SOTA-5A: wait-until waits (bot waits + SSRF guard, MCP wait args, registry entrie |
| a33f2cfb3c | 2026-12-05 | DUP | DUP | 1efbe4f828 | patch-id | goat2_win_fleet_probe: goat2_win_fleet_probe: Windows machine probe reads disk, memory and CPU ticks (GetDiskF |
| a35aa3c874 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2(host,contracts): Wave B-3 core parity — Multi-PR forge, Git branch ops, HTTP media Range/MIME, terminal  |
| a3761402c1 | 2026-12-04 | DOCS | NEW macos-nonatomic-cloexec-spawn-race #92 |  | coordinator | no-pre-exec FF: backlog: P1 entry for the host-wide macOS pipe/socketpair CLOEXEC gap (separate lane), lane en |
| a39a0918a9 | 2026-11-07 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | docs(chase): close cycle 261107 records (MOC, baseline, card PR section) |
| a3aa4bd189 | 2026-03-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | Fix destructive menu icon showing app logo on non-macOS |
| a3abf939a5 | 2026-12-06 | CODE | REJECT:test-only |  | goat-si_goat_16 | goat2_deskA_p7_host_events_work_rows: goat2_p7_host_events_work_rows@18354e3007: P7 S5 bot work ledger rows on |
| a3ae6a9573 | 2026-11-17 | CODE | REJECT:ui-only |  | goat-si_goat_16 | fix(web): translate Settings' Activity rows and the window title's status words |
| a3bbe18b0d | 2026-11-06 | CODE | REJECT:inferred without observed platform evidence | macos-hardened-runtime-missing-jit-entitlement | coordinator | fix(server): Antigravity installs on Intel Macs (#30189) |
| a3bfc7433c | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(server): a join's sync runs inside the Child's fence, bound to its link by ocx sync --expect-link |
| a3c93e058e | 2026-10-18 | CODE | REJECT:test-only |  | goat-si_goat_16 | fix(scripts): satisfy typecheck and lint in the server install test (#367) |
| a3d1505141 | 2026-10-10 | CODE | REJECT:test-only |  | goat-si_goat_16 | test(server): resolve the temp dir before matching the symlinked entrypoint (#9400) |
| a3d93604b2 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | docs(chase): next2 plan: coordinator decision of 08:57 UTC on goat#3646 |
| a3dd2c6e8e | 2026-11-19 | DUP | DUP | 8bc2df0822 | patch-id | fix(server): a provider CLI that dies at startup names its exit and EPERM (#39299) |
| a3de2ae057 | 2026-10-19 | CODE | REJECT:inferred mechanism without observed OS evidence | linux-file-manager-select-dbus | coordinator | fix(server): select linked files when revealing on Linux (#14044) |
| a3ef296685 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(codex): diagnose startup config without blocking usable providers (#752) |
| a40fae49e7 | 2026-11-19 | DUP | DUP | 6b3f0f667a | patch-id | fix(acp): a late session/load response no longer leaves the session without model controls (#23586) |
| a4114dafb0 | 2026-12-04 | CODE | REJECT:test-only |  | goat-si_goat_16 | Codex home: red test for GOAT 1 #3261 (.. after a symlink in CODEX_HOME resolved lexically) |
| a41dc9cf5d | 2026-12-01 | CODE | NEW linux-proc-self-exe-survives-unlink #94 |  | coordinator | goat2_lifecycle2: R-L2 test fixes (lane G report): (1) tests that re-run their own binary use /proc/self/exe o |
| a421de6e7f | 2026-10-27 | CODE | REJECT:ui-only |  | goat-si_goat_16 | chore(mobile): native modules use GOAT names (#1769) |
| a423d359ae | 2026-11-09 | CODE | NEW macos-system-bash-and-gnu-timeout #93 |  | coordinator | perf(ssh): a bash deadline watchdog ticks without a child process (#2765) |
| a42736c2bc | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2(host): split core/commands.rs into <1k LOC submodules (zero behavior change) |
| a4392efb38 | 2026-11-19 | CODE | REJECT:product-feature |  | goat-si_goat_16 | feat(pen): every Pen member's GOAT shows the other members, with no hub and no automatic install (#3150) |
| a45cd39909 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2-host: Plan mode off by default; refuse only plan, accept default/inherit, serve and run saved Plan threa |
| a45d8f9bf5 | 2026-12-04 | CODE | REJECT:product-feature |  | goat-si_goat_16 | feat(cua): ask before switching macOS Spaces |
| a45f252dcb | 2026-12-04 | CODE | REJECT:test-only |  | goat-si_goat_16 | goat2-host-assets: keep the macOS leak probe fd above 4 in the fd 3/4 test |
| a4692b96b7 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(server): match replaced folders against canonical terminal cwd |
| a471dbe05e | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2_df2_1330_setup_script_approval: Start without setup for an unapproved goat.json setup script (B1) |
| a47decf230 | 2026-10-13 | CODE | REJECT:ui-only |  | goat-si_goat_16 | fix(web): remember editor selections before opening folders (#19078) |
| a4962503e7 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(server): the orphan check never acts on a run something owns |
| a498c5880c | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix: GOAT Connect copy replaces T3 Connect wherever GOAT writes it (#1619) |
| a4a06af2ac | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | chore(chase): follow t3code main through 9826dbb990 (#2163) |
| a4a0ee61ec | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2_server_full_archive: same-version reinstall compares the whole server archive tree (terra P2) |
| a4e1395582 | 2026-10-27 | CODE | REJECT:test-only |  | goat-si_goat_16 | chore: GOAT meta, test titles and chase card 10.014 for the T3 rename leftovers (#1637) |
| a4e923418a | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | lanes PART3: P3-B/P3-S/P3-U/P3-V gates from the computer-use corpus review (proposed 2026-11-29; clean-room wo |
| a4e9da8283 | 2026-10-19 | CODE | REJECT:product-feature |  | goat-si_goat_16 | feat(server): fleet limits, placement, and model fallback chains (#545) |
| a4f05a71c3 | 2026-11-17 | CODE | REJECT:test-only |  | goat-si_goat_16 | test(server): reds for the orphan check's final review |
| a4fa7550b0 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_16 | goat2_deskA_t31a_remote_repo_key: goat2_remote_repo_key: remote threads group under their project by repositor |
| a4ff40e6a7 | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | PART3 P3-U: goat-cu pin 36758aac -> 4691caa3 (post-merge hotfixes #332-#334), Windows hold lifted |
| a513d5fc66 | 2026-11-19 | CODE | REJECT:test-only |  | goat-si_goat_16 | test(memory): keep negotiated origins after paged checkpoint bootstrap (red) |
| a51691a9b0 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | [codex] Structure server environment-label probe failures (#3321) |
| a51cedd750 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(sqlite): clean up rejected commits before releasing the lease |
| a523b0036e | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix(provider-core): pnpm-global updates approve the provider's build (#20796) |
| a58de7ee5e | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_16 | docs(chase): record F3579 verification and readiness |
| a5bf024680 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2_neon_w6_timeline_embeds: Wave 6-W5: restore 5 return-null timeline embed seams from GOAT 1 (V2LifecycleR |
| a5c60b96e6 | 2026-12-06 | CODE | REJECT:ui-only |  | goat-si_goat_16 | goat2_mobile_perf_long_threads: perf(mobile): narrow feed viewability, gate idle/bg timers & shimmers, enroll  |
| a5cc924325 | 2026-12-06 | CODE | REJECT:inferred without observed platform evidence | linux-seccomp-signal-syscall-bypass | coordinator | sandbox: harden macOS HOME check, Linux Landlock write roots, and seccomp signal filtering |
| a5d97921f6 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | fix: command output streams live while it runs (#15094) |
| a5da0197ff | 2026-12-07 | DUP | DUP | 694d3ab842 | patch-id | cxc/w10-acp-bounded-io-and-zip-symlink: Wave 10 P2-2 ACP bounded line I/O + process_group(0) + timeouts & P2-3 |
| a5da54abb4 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | goat2_neon_w5_tiptap_composer_s1: Wave 5 Slice 1: TipTap rich composer core (@tiptap/* ^3.31.3), markdown roun |
| a5df1cc92b | 2026-11-29 | CODE | REJECT:product-feature |  | goat-si_goat_16 | feat(host/worktree): inventory, checked removal and cleanup sweep lifted from v1 (WorktreeInventoryService, Wo |
| a5e7fdb498 | 2026-10-18 | CODE | REJECT:inferred without OS reproduction | macos-duplicate-resume-events | coordinator | fix(desktop,web): one wake event per wake, and network path changes after a drop (#381) |
| a608046c51 | 2026-11-18 | CODE | REJECT:ui-only |  | goat-si_goat_16 | fix(web): Reply works in forks of older threads; queued edits and plan follow-ups check replies (#3699) |
| a6090d9e59 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s6_device: macOS CLOEXEC spawn leak slice 6: spawn_guard tokio_output/tokio_status (tokio  |
| a6112c5ff3 | 2026-11-14 | CODE | REJECT:test-only |  | goat-si_goat_16 | test(desktop): avoid late writes from AppImage shim |
| a636cca6af | 2026-11-14 | CODE | REJECT:windows-only |  | goat-si_goat_16 | feat(ssh): the exact Pen route check accepts the form pen writes on Windows, measured against the real ssh on  |
| a63f9d0f44 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_16 | Compact projection: review r1 fixes (backfill never fails a read, compact classified per driver in the compose |
| a65b43892f | 2026-10-08 | DOCS | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | docs(internals): add a checklist for adding a provider (#17229) |
| a65f7425cc | 2026-12-05 | DUP | DUP | 61b1450de5 | patch-id | t31 goat2_tcc_hint@63d0f94106d |
| a675b3c74e | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_17 | goat2_slack_sota_onboarding_web_mobile: TS-only: Slack onboarding. Shared Agent View manifest builder (contrac |
| a680780e2c | 2026-12-03 | CODE | REJECT:inferred without observed platform evidence | posix-spawnp-shebang | coordinator | goat2-host-assets: fix forward review P2/P3 on the Chrome posix_spawn path |
| a6a21b4c50 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | chore(chase): port 22 upstream OpenCode provider fixes through 93cbca3fcbd (#3270) |
| a6c1169297 | 2026-11-25 | CODE | REJECT:release-ci |  | goat-si_goat_17 | ci(release): stage notices, parallel staging downloads, smaller app.asar and size breakdown (#3902) |
| a6c842b66e | 2026-11-20 | CODE | REJECT:inferred without observed platform evidence | zed-openzfs-path-shadow | coordinator | fix(editors): find Zed past the OpenZFS daemon |
| a6eb0724a2 | 2026-12-03 | CODE | REJECT:ui-only |  | goat-si_goat_17 | goat2_mobile_composer_status: mobile: composer status banners (tasks, goal, background work, child inputs) + R |
| a6f3daefd0 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_cua_0000_w2i2_private_mask_settle_refusals_spctl: W2-I2 private CUA masking, settle and refusal hardenin |
| a6fa2ed05c | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | lanes: R-A, R-B, R-I launched on lidge (pen/ import 50c231b merged; mac-studio and macbookpro2 at cap) |
| a70001837b | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(server): fence resolution recovery and preserve claim replay guards |
| a707c102c0 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_neon_pios273_ios27_hotfix: fix(device): PIOS-273 iOS 27.3 tri-state lockstate + AX fallback, bounded Scr |
| a71375ad7b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | t31 goat2_win_core_paths@b7f54a95244 |
| a71d1e3262 | 2026-11-12 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | fix(desktop): GOAT finds installed CLIs when the login shell is slow or leaves their folder off PATH (#3071) |
| a734e2dccd | 2026-12-06 | CODE | REJECT:test-only |  | goat-si_goat_17 | goat2_deflake_night_checkpoint: goat2_deflake_night_checkpoint: test-only: revert_checkpoint_blocks_same_and_s |
| a73f35e227 | 2026-10-18 | CODE | REJECT:release-ci |  | goat-si_goat_17 | fix(release): keep electron-builder's per-file update manifest fields (#373) |
| a74ed8ed32 | 2026-05-06 | CODE | REJECT:release-ci |  | goat-si_goat_17 | Revert "Cache desktop build assets in CI and release workflows" (#2568) |
| a76eabc9ea | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(server): unkillable Claude survivors delay startup about a second in all |
| a773e2a7f1 | 2026-12-04 | CODE | REJECT:inferred without observed platform evidence | symlink-parent-lexical-normalization | coordinator | Codex home: a .. after a symlink in CODEX_HOME follows the link like the Codex CLI (GOAT 1 #3261) |
| a77beba59b | 2026-11-20 | CODE | REJECT:ui-only |  | goat-si_goat_17 | fix(web): translate the new task screen, composer and settings in every supported language (#3769) |
| a78760e5e7 | 2026-10-03 | CODE | REJECT:refactor |  | goat-si_goat_17 | refactor(server): check RPC scopes in group middleware (#15324) |
| a79aed532d | 2026-12-03 | CODE | REJECT:test-only |  | goat-si_goat_17 | goat2_l2_s3_phone_steer: L2 S3: GOAT 2 phone steers running human/worker threads (bots keep followup; refused  |
| a7a44d0662 | 2026-04-17 | CODE | REJECT:windows-only |  | goat-si_goat_17 | Fix Windows PATH hydration and repair (#1729) |
| a7c22f12b7 | 2026-10-21 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | fix(server): the background service picks up JAVA_HOME from the login shell (#22856) |
| a7ccac3960 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_l3b_0450_computer_use_finish: L3b S5 ScreenCellRow end to end; independent Opus APPROVE 9635642ec26a53ac |
| a7e0d51d84 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(contracts): drop the userIntervened readiness blocker nothing reports (#1565) |
| a7fe4c208f | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(ssh): isolate failed launch diagnostics |
| a808fab1c9 | 2026-10-25 | CODE | REJECT:inferred mechanism without observed OS evidence | x11-composite-pixmap-redraw-race | coordinator | fix(server): Linux window screenshots read only the pixmap the app redrew into, watching windows before listin |
| a814780835 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | records(next3-N10): rulings VI and II quoted, claims (4) and (5) exact |
| a823ab5dc0 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | Wait for worktree and branch updates before measuring live VCS edits |
| a82bb00bdd | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | p1_providers: rustfmt; lane ledger docs/lanes/goat2_p1_providers.md |
| a8375a91cf | 2026-12-01 | CODE | REJECT:ui-only |  | goat-si_goat_17 | goat2(cua,desktop,web): wire fd3 Esc emergency stop, typed cursor contracts, and live status strip |
| a8504e25e5 | 2026-10-15 | CODE | REJECT:test-only |  | goat-si_goat_17 | test(memory): cover import advertisement and live grant revocation |
| a866352465 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(goal): partition actor handle and split command pre-lock path for 2 MiB debug stack headroom |
| a87abe54cc | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_contracts_c544: C5-44 permission guide over the desktop screen relay (G36): ShowPermissionGuide/ClosePer |
| a8a44d4e4c | 2026-12-04 | DUP | DUP | 526f2a4309 | patch-id | c19 deskA/prep |
| a8be8d4d20 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(engines): codex pre-expiry OAuth refresh and claude parity fixes (#49277, #49420, #49438, #49350, 2.1.337) |
| a8c2e98224 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_mcp_reply_delivery: goat2_mcp_reply_delivery S1: MCP callers get the reply to their own thread.send with |
| a8caa97991 | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | goat2_thread_store: DESIGN.md: quarantine drops live subscribers (docs-only fix-forward of the review P3 on 0f |
| a8caef8ae5 | 2026-12-03 | CODE | REJECT:release-ci |  | goat-si_goat_17 | goat2_mem_2245_ux_ci_sparkles_mobile_web_wire: Memory v2 mobile/web UX, sparkles CI, phone wire, Dreaming appr |
| a8cd2ad2eb | 2026-08-07 | CODE | REJECT:ui-only |  | goat-si_goat_17 | fix(web): plans stop hijacking the UI, fold into chat instead (#5558) |
| a8d83f587a | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_17 | goat2_mobile_conn: M-A S3b: phone Pen pairing over goat-pen: lifted v1 pairingFlow (pending key before dial, 3 |
| a8f52a8505 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | devlog(chase): N8 review follow-up round |
| a8f93e207e | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | feat(server): self-healing host conditions, cordon/drain, and a rescheduler for goal attempts (#532) |
| a90f669cd2 | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | perf(desktop): build the macOS computer-use launcher for the target architecture (#3861) |
| a91294d8c3 | 2026-12-02 | CODE | REJECT:ui-only |  | goat-si_goat_17 | goat2(host,contracts,web): rebase CORE-P9-HOST phone WS security, 2m invite TTL, compact fleet summary/delta,  |
| a917a4c88b | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_17 | goat2_release_verify_eperm: P0 Nightly: release verifier retries Windows EPERM/EBUSY temp cleanup (windows-arm |
| a91aa275c0 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | feat(client-runtime): classify SSH connection failures and mark unreachable hosts (#361) |
| a91b8064dc | 2026-11-17 | CODE | COVERED ubuntu-apparmor-userns-unshare-denied | cluster member, not cited | coordinator | ci(probe): run the netns probe's browser file inside bwrap, not for merge |
| a91fee92a7 | 2026-12-04 | CODE | REJECT:ui-only |  | goat-si_goat_17 | goat2_pr_composer: web: Link pull request dialog + palette item (was a no-op; v1 LinkPullRequestDialog.tsx, Co |
| a9254e93a5 | 2026-11-12 | CODE | REJECT:ui-only |  | goat-si_goat_17 | feat(mobile): a GOAT Bot reply that names a saved file shows its preview card (#3025) |
| a9431aadc6 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | feat(server): add pure memory decisions and secret screening |
| a955106e19 | 2026-11-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix: line up control rows, rebuild the Fleet console, and stream text as deltas (#2549) |
| a9691577ca | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | perf(device): zero-copy device proxy, TCP_NODELAY, and idle resource reclamation |
| a9863f7eae | 2026-12-07 | DUP | DUP | a707c102c0 | patch-id | fix(physical-ios): PIOS-273 tri-state lock fallback, bounded AX/OCR capture, and agent baseUrl |
| a98ef84eb7 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(server): a launch watch reports a run retried in place (#1089) |
| a999cb99ae | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_files: P3-F: the asset route serves byte ranges for the Files large-file viewer (one range per request:  |
| a99c3c47bd | 2026-12-05 | DUP | DUP | 4b0212886b | patch-id | t31 goat2_pc_0930_provider_skills_rebased@7f2367ccc69 |
| a99dbdad38 | 2026-12-04 | CODE | REJECT:test-only |  | goat-si_goat_17 | no-pre-exec macOS proof: a concurrent child holds no launch descriptor (macOS form of the Linux /proc test, co |
| a9b1190a11 | 2026-06-27 | CODE | REJECT:windows-only |  | goat-si_goat_17 | Desktop: parallel WSL + Windows backends with mode picker (#2751) |
| a9bed88c6a | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_n16_1700_mcp_client_tokens: persistent MCP client tokens (Stage 1) |
| a9d1aec11d | 2026-11-19 | CODE | REJECT:test-only |  | goat-si_goat_17 | test(memory): require a stale replica to rebootstrap after a move (red) |
| a9dabb1e45 | 2026-12-07 | DUP | DUP | 1dcd09c573 | patch-id | cxc/w10-sdk-helper-redaction-pi-and-env: Wave 10 P1-3/P1-4/P2-1 Rust-side helper redaction, process-group reus |
| a9ecc45bbb | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | perf(cua): a desktop observe returns the driver's diff and no element list (#2267) |
| a9f48566aa | 2026-12-06 | CODE | REJECT:ui-only |  | goat-si_goat_17 | goat2_deskA_p7_s4_r3b: goat2_p7_host_events_s4_proposals_r3@8a4c6672f3a + goat2_onboarding_client_settings@975 |
| a9f766c502 | 2026-12-06 | CODE | REJECT:ui-only |  | goat-si_goat_17 | cua(web,contracts,live-frames): deduplicate preview cards, 4-tuple runtimeTabId, live frame-cursor pairing, Wi |
| a9f8e5d86f | 2026-11-18 | CODE | REJECT:ui-only |  | goat-si_goat_17 | fix(web): hand-started GOAT servers get an update command that updates them |
| aa096c9d2a | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | structure(50_lanes): P5-P launched on mac-studio, P5-T on macbookpro2 (after C5-1 f6b5399); R-C brief queued t |
| aa1c6f7b0e | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | Limit ACP wake quarantine to root session |
| aa219be713 | 2026-05-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | port desktop app to Effect (#2546) |
| aa2a0b5e3f | 2026-12-01 | CODE | REJECT:reuse is a theoretical risk; observed test covers missed cleanup, not identifier reuse | process-group-id-reuse | coordinator | goat2_lifecycle2: R-L2 S3b+S3c: headless shell PATH probe ON by default (skip for desktop GOAT2_SHELL_ENV=desk |
| aa2eaf2ff7 | 2026-10-10 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | feat(ssh): install the remote runtime from a local archive upload |
| aa40973415 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat/goat2-pi-verify-02-133e45666d2b7db1 (b |
| aa4277e583 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | pr-assets: #1395 linux-no-window-before-light.png, linux-no-window-after-light.png, linux-no-window-before-dar |
| aa75e20740 | 2026-11-20 | CODE | REJECT:refactor |  | goat-si_goat_17 | refactor(vcs): move git driver helper tests |
| aa81d1203e | 2026-10-14 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | fix(desktop): import CA trust variables from the login shell (#19604) |
| aa84793a67 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_17 | goat2_web_grok_ux_multibubble_dots: TS-only: Web Grok Bot multi-bubble user.notified projection+dedup, bare bo |
| aabf952a63 | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | 50_lanes: launch R-E (macbookpro2, moved from full mac-studio) and R-D (macbookpro2) after R-C1 + R-L merges |
| aacefcd7e9 | 2026-10-09 | CODE | REJECT:ui-only |  | goat-si_goat_17 | fix(web): timeline divider focus ring stays inside the pill (#17702) |
| aadef3c51e | 2026-10-24 | CODE | REJECT:windows-only |  | goat-si_goat_17 | feat(client-runtime): Windows computer use setup explains UAC, administrator apps and a blocked helper (#1353) |
| ab25c8a4a0 | 2026-12-01 | CODE | REJECT:windows-only |  | goat-si_goat_17 | goat2_computer_use: P3-U slice 4b: v1 desktop input building blocks ported line by line @916b5ccc1b2 (DesktopI |
| ab3824c0b6 | 2026-12-04 | CODE | REJECT:ui-only |  | goat-si_goat_17 | goat2_p0_remote_stop_delete: P0 remote delete/archive: delete_thread/archive_thread take machine and forward v |
| ab4a88386d | 2026-07-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | Add remote server updates and standalone service management (#4286) |
| ab67795dde | 2026-09-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(antigravity): load user skills from ~/.gemini for every project (#10257) |
| ab68b06f5b | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | host search (P5-S slice 1): search.sqlite FTS5 trigram index written on every append, v1 matching rules, backg |
| ab6eace1cc | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(server): the Linux fallback reports its signals, and a helper report that arrives meanwhile wins |
| ab8182cb4e | 2026-07-31 | CODE | REJECT:release-ci |  | goat-si_goat_17 | fix(ci): rotate iPad showcase captures without Simulator UI scripting (#5094) |
| ab835c8b2e | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(ssh): verify runtime hashes with literal paths |
| abd33b12ce | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(server): t3_thread_send reports why the orchestrator refused a message (#21027) |
| abe37ae094 | 2026-11-15 | CODE | REJECT:refactor |  | goat-si_goat_17 | refactor(opencode): move driver update tests to their own file |
| abf684070e | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | records(K4): record fix round 3 and guarded verification |
| abffa8cd70 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | perf(server): desktop observe and screenshot report their host time and skip redundant tree work (#2208) |
| ac05ddc0f9 | 2026-02-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | Remove dead code: unused shell env injection functions |
| ac2782e784 | 2026-10-28 | CODE | REJECT:windows-only |  | goat-si_goat_17 | fix(desktop): Windows frames carry their capture time, so desktop cards draw the cursor and spot a stalled pic |
| ac2a7fbb53 | 2026-11-30 | CODE | REJECT:release-ci |  | goat-si_goat_17 | goat2_desktop: build-dev-app bundles goat2-screen-cell beside goat2-host (P3-S 1c); proven by the Dev build at |
| ac327959ac | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_17 | goat2_browser_preview_card: TS-only: the browser preview card shows the agent's live hosted tab (GOAT 1 Native |
| ac3a331918 | 2026-08-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | Remove Messages Glass Lab experiment (#8599) |
| ac77133014 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(computer-use): an unchecked Mac reads Waiting and Settings can run the check (#1728) |
| ac8b33101b | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2(host): MCP-3b core MCP contracts and host-backed extra handlers |
| ac8e9453ca | 2026-10-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | feat(preview): run the browser on the environment server (#15328) |
| acacbda0b8 | 2026-11-14 | CODE | REJECT:inferred desktop association without observed OS evidence | linux-desktop-startup-wm-class-mismatch | coordinator | fix(packaging): match Linux launcher to window class |
| acc83e8aa1 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_n2_1520_restore_shelf: 7-day soft-delete restore shelf, 5s Delete Undo toast, owner-paired phone scopes  |
| acce1ec0de | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | feat(scripts): build and live-check the Linux computer use helper (#1232) |
| acf71dc230 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | W2-service: host-process helpers -> goat2-host-service, facade shims, normalize_alias -> kit |
| acf761b2f5 | 2026-07-31 | CODE | REJECT:ui-only |  | goat-si_goat_17 | feat(web): render terminals with libghostty-vt (#4860) |
| ad0d658539 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(screen): tab waits keep their timeout and handle, refusals leave the cell free, diffs keep element fields  |
| ad117235b5 | 2026-08-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | feat(desktop): add signal macOS DMG installer background (#6201) |
| ad15081e6d | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | goat2_p4_fleet_host_verdicts: Record all Q17 host and TS landings and post-merge macOS checks; docs-only (squa |
| ad2cb1dd57 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | [codex] Diagnose desktop client settings read failures (#3432) |
| ad37fcb532 | 2026-11-16 | CODE | REJECT:inferred without OS reproduction | linux-musl-glibc-runtime-incompatible | coordinator | fix(server): musl Linux is never offered Antigravity's glibc-only pinned runtime |
| ad384d1fbb | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_lifecycle2: R-L2 S8b: Windows service restart/uninstall send no /End after the graceful stop and refuse  |
| ad58be1931 | 2026-11-18 | CODE | REJECT:ui-only |  | goat-si_goat_17 | chore(mobile): sync Enriched Markdown with upstream 1d00a92a |
| ad5bcb62a9 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(opencode): updating restarts the background service on the new version |
| ad909a931f | 2026-11-29 | CODE | REJECT:test-only |  | goat-si_goat_17 | goat2_diff_flake: checkpoint tests keep v1's 5 s budget for starts that must succeed and shorten it only aroun |
| ada588ec5c | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | structure/90_gaps: E2-MCPKEYS (durable keyed MCP outcomes; Windows + nothingRan open) |
| adbff1eff7 | 2026-10-23 | CODE | REJECT:refactor |  | goat-si_goat_17 | refactor(ssh): move runtime provisioning out of tunnel.ts (#845) |
| addeb8bfb4 | 2026-12-05 | DUP | DUP | 938e24408e | patch-id | goat2_landing_speed_v5: lane-merge fail-fast gate order: compile (exit 3), then cheap combined checks (exit 4: |
| ae18972b82 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_hot_1c_projects: PART_HOT Wave 1c, projects moved into goat2-host-projects |
| ae3098092b | 2026-12-06 | DUP | DUP | 95627fdb13 | patch-id | fix(desktop): send Bearer header on CUA host feed WS and harden updater manifest Content-Length cap |
| ae3bab7acb | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(browser): resolve Round 1 P0/P1 security findings for OOPIF, inline PDF, and popups |
| ae3d78166a | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | Preserve allocated PR worktree paths through symlinks |
| ae3deefa6c | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | next3 K5: review fix round pushed at 50e90aaac3; section I quoted; limits, issue draft, lock hold, gates |
| ae4304d961 | 2026-11-17 | CODE | REJECT:test-only |  | goat-si_goat_17 | ci: run test-changed's browser and server tests and test-server with loopback only on lidge (#3646) |
| ae55f0a1da | 2026-10-26 | CODE | REJECT:product-specific UI behavior | macos-overlay-order | coordinator | fix(cua): the agent overlay hides behind windows that cover its target |
| ae7e88b0e0 | 2026-06-10 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | [codex] Sync app-server protocol, service tiers, and provider startup (#3036) |
| ae8494a549 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | docs(chase): next3 K4 section I after READY 2, prepared facts for (1)-(4) |
| aea1e52d19 | 2026-12-06 | CODE | REJECT:release-ci |  | goat-si_goat_17 | goat2_fleet_pressure_critical: fleet pressure critical: opt-in (GOAT2_ADAPTIVE_PRESSURE_SAMPLING=1, default OF |
| aebb7035fc | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_17 | goat2_win_code_mode_probe: Windows code mode is offered after a start-time AppContainer probe passes |
| aedd9236de | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | host-core/ws: move remote-settings guard out of handle_merge_back_inner and box conn state for Linux stack hea |
| aee0f18ef9 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | auto-update: ratchets - loop starts from Host::start_background when HostOptions.auto_update_service is set (p |
| af179a6516 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2(contracts,host,desktop): wire remote updates with auth/rollback, harden updaters, and add bot archive/re |
| af33f6a6a4 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | pr-assets: #1546 linux-settings-pre-turn-light.png, linux-settings-pre-turn-dark.png |
| af3d842a00 | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | chore(shared): bump managed cloudflared to 2026.10.0 (#11184) |
| af54c19756 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_n15_1600_passkey_helper: passkey helper canonical/IDNA origins, diagnostic redaction, probe gate |
| af6c138a0d | 2026-09-13 | CODE | REJECT:release-ci |  | goat-si_goat_17 | feat(server): manage runtimes as release archives only, never from npm (#11510) |
| af8389bfc8 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(pen): persist post-register entitlement JWT and add proactive + 403-triggered /v1/entitlement/refresh loop |
| af87ec0e46 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2(core): rebase secrets WS, phone pairing/CUA stop, diagnostics/usage v2, and CUA cursor onto goat2 |
| afb6e89bfd | 2026-03-10 | CODE | REJECT:ui-only |  | goat-si_goat_17 | feat(web): add shift-click multi-select for sidebar threads (#651) |
| afb84898be | 2026-09-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | feat(pull-requests): link multiple pull requests to threads (#10839) |
| afc3924393 | 2026-04-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | Add Zed support to Open actions via editor command aliases (#1303) |
| afd008951f | 2026-11-03 | CODE | REJECT:test-only |  | goat-si_goat_17 | test(server): a killed soak driver leaves no server running (#2486) |
| afe2db9c1f | 2026-11-30 | CODE | REJECT:test-only |  | goat-si_goat_17 | goat2_host_resume_cursor: goat2_host_resume_cursor: an overflowed or lagged WS subscription catches up in plac |
| b014b5f4e5 | 2026-10-24 | CODE | REJECT:windows-only |  | goat-si_goat_17 | fix(desktop): the Windows computer use helper runs every driver process from verified files (#1249) |
| b02d9cbdda | 2026-12-05 | CODE | REJECT:release-ci |  | goat-si_goat_17 | fix(super-room): satisfy CI checks for preview layout and shared contracts |
| b04e0e5d84 | 2026-12-04 | CODE | REJECT:release-ci |  | goat-si_goat_17 | goat2_p0_client_integrity: P1-04.3 desktop updater UX (GOAT 1 #3989/#3991/#3992/#3993, never merged there): ap |
| b05988af16 | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | feat(server): orchestrators hear when a host is overloaded and can rank hosts for new lanes (#676) |
| b05adb70b0 | 2026-10-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | feat(usage): fold preview model IDs into the model they belong to (#15333) |
| b08da4e6e4 | 2026-10-15 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | docs(memory): re-anchor WP5 import plan on final WP4 |
| b0a35898c4 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | inbox: render interactive Decisions, Approvals, and Questions inline with Master-Detail sidebar |
| b0c17d74c1 | 2026-10-24 | CODE | REJECT:test-only |  | goat-si_goat_17 | test(server): omo import tests run only where the host Git meets the reader's policy (#1043) |
| b0c36c9794 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | git_init P2 fix-forward (H27 review): resolve the folder once, check and initialize that folder, refuse when i |
| b0e0f824d2 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | feat(lifecycle): one goat2-host per machine: the app attaches to a live host.json server, the host holds its p |
| b0f5d241a2 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_rb3_0845_lazy_route_audit: guard lazy routes and restore palette navigation; APPROVE 1897498d205, preser |
| b0fa654133 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | feat(server): add the read-only goat_host_status MCP tool (#90) |
| b112150392 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_salvage_w2h_sitenotes_v2: salvage W2-H: SQLite SiteNotes store, tab.note delivery and screen.run tab.rea |
| b123cbb317 | 2026-09-04 | CODE | REJECT:windows-only |  | goat-si_goat_17 | test(server): make Windows path and async fixtures deterministic (#9576) |
| b126312917 | 2026-10-19 | CODE | REJECT:refactor |  | goat-si_goat_17 | refactor(effect): trace relay and development tooling operations (#21997) |
| b12b3c56f7 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix: Priority, OpenCodex host status, provider PATH, and client fixes (#3146) |
| b12bcd00ce | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | records(next2-X1): option A, its conditions, READY head 530fabce64 |
| b1337af14f | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_parity_rg1d: R-G G1b/G1c: start cost at 20/200 members rerun on 2829edcba0d (Pen watch fix): all synced  |
| b139e35820 | 2026-10-29 | DUP | DUP | 289c1145ec | patch-id | fix(desktop): restore the deb maintainer scripts #2127 dropped (#2128) |
| b13e74176e | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(server): the disposable machine key passes OpenCodex path rule, and enrollment reads its refusal (#3175) |
| b14827b24f | 2026-11-09 | CODE | REJECT:windows-only |  | goat-si_goat_17 | perf(ssh): the Windows bounded runner waits without starting a process per pass (#2782) |
| b14b35e3e4 | 2026-12-06 | CODE | REJECT:ui-only |  | goat-si_goat_17 | goat2_mobile_perf_long_threads: TS-only S1: eliminate long-thread snapshot storms (own/child card_changed filt |
| b167790ba4 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_17 | records(K7): coordinator 23:40 section I quoted, answers to I.4 (a)-(k) |
| b18adb24c6 | 2026-12-01 | CODE | NEW git-index-copy-mtime-racy-clean #90 |  | coordinator | goat2_worktree_snapfix: P5-W: snapshot fix-forwards + racy-index P1: the temporary index keeps the real index  |
| b18c7b9ccf | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_parity: work carried over from before the GOAT 2 clean start |
| b19fc1b87b | 2026-06-20 | CODE | REJECT:refactor |  | goat-si_goat_17 | [codex] refactor desktop Electron Effect services (#3178) |
| b1d8ee5d7e | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | fix(memory): read local processing and storage before hub binding |
| b1dc5be3df | 2026-10-12 | CODE | REJECT:inferred without observed platform evidence | macos-keychain-sibling-app-prompt | coordinator | fix(desktop): recover a connection catalog another GOAT channel encrypted (#131) |
| b1ec4b3687 | 2026-10-09 | CODE | REJECT:refactor |  | goat-si_goat_17 | refactor(usage): usage readers use Effect FileSystem and SqlClient (#17615) |
| b1f2f6b120 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_win_mcp_keys: narrow the refusal-marker guarantee to ACL and identity refusals (docs only) |
| b1fb220594 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | goat2_updater_parity: final-check fix: never end the updater by force; reopen admission only on a confirmed en |
| b214d781ed | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_17 | P10: harden gateway and entitlement seams |
| b23268cf9f | 2026-10-26 | CODE | COVERED macos-accessibility-enabled-but-denied-after-update | cluster member, not cited | coordinator | fix(cua): private mode fails closed, capture refusals name the cause, overlay skips off-screen targets |
| b232fa9f8a | 2026-10-20 | CODE | REJECT:inferred without observed platform evidence | macos-hardened-runtime-av-entitlements | coordinator | fix(desktop): grant camera and microphone entitlements to the signed macOS app (#22170) |
| b23429c533 | 2026-10-13 | CODE | REJECT:ui-only |  | goat-si_goat_17 | feat(web): replace the app icon set with Solar Linear (#151) |
| b2538472dc | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_17 | goat2_w3_cua_perf_reclaim: W3-L3 computer use resource reclamation: goat2-host-cua bounded leases/input log/ob |
| b269e1bfe7 | 2026-11-13 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(browser): agents set checkbox state, hold keys, scroll into view, and wait for URL globs and downloads (# |
| b26e42f65c | 2026-11-10 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | perf(ssh): a remembered runner key checks both files with one stat start (#2791) |
| b27765edf0 | 2026-12-04 | DOCS | NEW macos-seatbelt-profile-object-limit #95 |  | coordinator | no-pre-exec FF: backlog: policy carrier is a mode-0 unlinked POSIX shm object off Linux; host-wide macOS gap n |
| b278abe545 | 2026-11-18 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(desktop): drag local file chips into Finder on macOS |
| b280e7d385 | 2026-10-20 | CODE | REJECT:test-only |  | goat-si_goat_18 | test(lint): ban per-test timeouts and unreasoned skips (#22560) |
| b28bf4ac91 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(device): recover complete screenshots and SDK selection |
| b28f9bf0a1 | 2026-08-12 | CODE | REJECT:ui-only |  | goat-si_goat_18 | feat(web): pull request surfaces — filters & qualifiers, all-server listing, update branch, reactions, in-plac |
| b2a2d5e79b | 2026-10-28 | CODE | REJECT:test-only |  | goat-si_goat_18 | test(server): desktop suspected_noop stays uncertain, and the effect daemon claims once per lane (#2076) |
| b2cc18d3f2 | 2026-10-19 | CODE | REJECT:inferred without OS reproduction | systemd-oompolicy-scope-version | coordinator | fix(server): keep the shared Codex app-server scope alive after a tool OOM kill (#18329) |
| b2d17b7108 | 2026-06-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Add main sidebar toggle (#3497) |
| b2e15185ae | 2026-09-05 | CODE | REJECT:windows-only |  | goat-si_goat_18 | feat(marketing): add a Windows 95 landing page (#10286) |
| b2f25d390a | 2026-09-01 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(desktop): update the desktop app on remote Macs from the Update button (#6554) |
| b2f37ca576 | 2026-10-25 | CODE | REJECT:windows-only |  | goat-si_goat_18 | fix(server,desktop): Windows refuses computer use with a typed desktop reason (#1549) |
| b30a9bc414 | 2026-08-11 | CODE | REJECT:ui-only |  | goat-si_goat_18 | feat(web): make environment artwork theme aware (#6183) |
| b3290238a4 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(antigravity): isolate file token storage, scope /usage, harden logout & sign-in UX |
| b32fe81d1c | 2026-10-11 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(ssh): reuse a protocol-compatible remote runtime across nightly versions |
| b33eda1399 | 2026-10-01 | CODE | REJECT:ui-only |  | goat-si_goat_18 | feat(web): beta Working section hides busy threads until they need you (#13926) |
| b34026c04b | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | chore(chase): squash U56 settings, model saves, onboarding and display (2/2) |
| b3466dce43 | 2026-11-28 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(desktop): lift GOAT v1 window, menu, protocol, recovery policy, single instance, mac signing |
| b359c0d36f | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_lidge_prep_stop: Stop cancels a running workspace preparation |
| b36dd4e0c0 | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(cua): require explicit approval for foreground input (#1473) |
| b37377ce27 | 2026-11-30 | CODE | NEW macos-apfs-non-utf8-filenames #89 |  | coordinator | test(worktree carry): refuses_non_utf8_paths skips on macOS where APFS refuses non-UTF-8 names (EILSEQ 92); go |
| b39bbb7a18 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_18 | docs(chase): next2 plan: coordinator answers of 07:55 UTC (plan accepted, first three lanes approved after the |
| b39f45696e | 2026-10-20 | CODE | REJECT:no-platform-mechanism | Homebrew lookup caching and update behavior. | goat-si_goat_18 | fix(server): Homebrew installs no longer run brew info with update checks off (#19581) |
| b3b9467b31 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_p10_anon_gate: Pen anonymous relay gate: goat2-pen logout signs the daemon out (account + entitlement, o |
| b3bca04caf | 2026-03-25 | CODE | REJECT:no-platform-mechanism | Application secret transport. | goat-si_goat_18 | fix(security): send sensitive config over a bootstrap fd (#1398) |
| b3c32b9f47 | 2026-11-20 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(voice): live dictation over the WebSocket with a batch fallback (#898) |
| b3c422e2de | 2026-12-05 | DUP | DUP | 4458d12212 | patch-id | goat2_fleet_health_childsync@dd4b7a9ae25e onto train-31 stack (desk conflict resolution: crates/goat2-host-cor |
| b3de2bd926 | 2026-03-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Expose available editors and gate Open In options |
| b3e8764a7b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Confirm configured version and guard package-manager downgrade races |
| b3e8c0334b | 2026-05-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | T3 Code Mobile [WIP] (#2013) |
| b41649cf3f | 2026-12-03 | DOCS | REJECT:docs-only |  | goat-si_goat_18 | goat2_backlog_evening: docs-only: UI rule applied, landed items removed, evening follow-ups (coordinator) (squ |
| b41d8a52f4 | 2026-11-18 | CODE | REJECT:refactor |  | goat-si_goat_18 | refactor(server): move launcher backup and restore operations into a module |
| b434b9ae96 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | chore: remove internal T3 names (packages, env, paths, identifiers) (#98) |
| b43a5259fc | 2026-12-05 | CODE | REJECT:inferred without OS reproduction | macos-free-memory-pressure-misleading | coordinator | goat2_fleet_macos_memory_pressure: macOS memory pressure from the kernel level and swap traffic, Activity Moni |
| b440dd1812 | 2026-06-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Migrate workspace to Vite+ and pnpm (#2899) |
| b444d4a5d3 | 2026-12-03 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | goat2-host-assets: start Chrome with posix_spawnp, not a pre_exec fork |
| b44e730c2e | 2026-11-30 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(host/bot): P2-E slice 2b - frozen first-message brief for a new bot session (v1 channelBotSessionBrief: i |
| b4567ab489 | 2026-11-29 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(host): dynamic run admission from host pressure (owner decision 2026-11-29, PRD decisions.md): no fixed r |
| b462de4dce | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(server): a pen-<name> alias can join the hub and be set up as an OpenCodex Child (#2820) |
| b463055f0b | 2026-12-05 | MERGE | REJECT:refactor |  | goat-si_goat_18 | Merge pull request #4096 from goat-si/renningg/dev-pr-4089 |
| b4640172b9 | 2026-12-07 | CODE | REJECT:release-ci |  | goat-si_goat_18 | ci(release): cross-build win-x64 and linux-arm64 host binaries on lidge (#4161) |
| b46784f368 | 2026-11-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | feat: add opt-in project rooms for bounded agent handoffs |
| b4751f97de | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(client-runtime): retry messages after socket loss with the same command ID |
| b478df26fc | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Fix proposal and work row merge artifacts |
| b478e56b92 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Exercise real tar and Debian archives through the platform release verifier |
| b4920c0b95 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | host cursor: ScreenCursorPhases becomes a handle that owns its lock (every operation queues its own event, no  |
| b4a5342411 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_18 | docs(chase): record upstream lane U01 |
| b4a6481d55 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_web_ui_w2_sort: web: sidebar priority/child sort & status dots, narrow composer & deduped banner info, w |
| b4ac4947eb | 2026-10-15 | CODE | REJECT:ui-only |  | goat-si_goat_18 | fix(web): rebuild memory sharing settings and entry points |
| b4c03f47f7 | 2026-11-25 | CODE | REJECT:ui-only |  | goat-si_goat_18 | fix(web): translate settings pages (#3907) |
| b4cebe8b1d | 2026-10-19 | CODE | REJECT:inferred mechanism without observed OS evidence | macos-window-list-auxiliary-windows | coordinator | fix(desktop): skip auxiliary macOS snapshot windows (#12978) |
| b4d149fde7 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(server): Linux private mode reads every app in a gdbus reply (#1608) |
| b4d6477803 | 2026-12-05 | DUP | DUP | 0ca32e4e72 | patch-id | feat(device): Android cross-platform host, USB/Wi-Fi ADB, safety guards, and 3-tier Hands-Free QuickStart |
| b4dad9a89b | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | P0-03.3 review r1: settle only delegated children whose start's lease ended |
| b4e13c39ef | 2026-12-04 | CODE | REJECT:windows-only | Windows build fix. | goat-si_goat_18 | goat2_win_clone_etxtbsy: projects: clone.rs ETXTBSY spawn retry is cfg(unix) (libc is a unix-only dependency;  |
| b4fa7e2c15 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2(web): remove stub Build/Plan composer toggle |
| b5149f5959 | 2026-02-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Close git action toast before triggering follow-up action |
| b526f24587 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(lifecycle): final review 30e7866181 findings; the app never ends a host it did not start in this run |
| b53dbba353 | 2026-10-28 | CODE | REJECT:ui-only |  | goat-si_goat_18 | fix(web): agent card header buttons are told apart and named on hover (#2067) |
| b53dea9e4b | 2026-11-15 | CODE | REJECT:repo-specific | Application cached stale host environment. | goat-si_goat_18 | fix(server): ACP Registry, OpenCode and Pi follow the current PATH and profile (3/3) (#3209) |
| b55c6fdd5c | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(opencode): isolate memory generation servers from plugins |
| b57228be4f | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_parity: goat2_parity: mesh-30 phase 1 hidden CPU gate counts the browser's processes (renderer, main, he |
| b59034d2b3 | 2026-11-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Initial commit |
| b5962e8345 | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(contracts,server): live frames of a desktop computer use session, gated on its control (#1389) |
| b5a11ad93f | 2026-12-07 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(host): worktree cleanup runs once at a time, answers at once on request, and publishes progress (lane WC  |
| b5b3f36d64 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_screen_2230_w2c_api_parity_and_receipts: squash (desk prep) |
| b5cd7c1ef4 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | chore(chase): squash U25 web shell, thread navigation and search (1/2) |
| b5d2ac8076 | 2026-10-28 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(provider): add Vercel fx through ACP (chase 261028 B08) (#1938) |
| b5d7bca7af | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(cua): input keeps the agent's tokens, read-only scripts are not may-have-acted, and input reports stop flo |
| b5e4f1e0b0 | 2026-10-08 | CODE | REJECT:refactor |  | goat-si_goat_18 | refactor(provider-cursor): move Cursor into its own provider package (#17349) |
| b5e692c78b | 2026-12-06 | CODE | REJECT:windows-only |  | goat-si_goat_18 | Watch Windows memory and power hints |
| b5f9d53cbc | 2026-10-13 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(server): GOAT Bot answers host questions directly and stops dead-ending on project choice (#168) |
| b5fb3fba0f | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(desktop): isolate preview keyboard shortcuts from the host (#9840) |
| b60342b685 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_phone_ui_parity: mobile: keep single Syncing indicator on Threads home (remove duplicate NonBlockingSync |
| b60a34eba4 | 2026-03-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix: fix logo aligment regression on macOS (#960) |
| b6143561b6 | 2026-10-13 | EMPTY | REJECT:no-platform-mechanism | empty diff | auto | feat(ssh): run the remote server on Windows Git Bash hosts (#159) |
| b62b02772f | 2026-10-25 | CODE | REJECT:windows-only |  | goat-si_goat_18 | fix(desktop): Windows computer use admits approved programs that have no Start menu entry (#1379) |
| b636072fd8 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(ssh): the first reconnect after a runtime install stops re-asking goat for every answer (#415) |
| b64ae880e0 | 2026-07-28 | DOCS | REJECT:docs-only |  | goat-si_goat_18 | docs: overhaul agent guidance (#4782) |
| b64e932325 | 2026-12-06 | DUP | DUP | 362b3215a7 | patch-id | cxc/w9-hosted-deploy-csp-and-transport-sec: Security Wave 9 P1-5/P1-6/P1-7/P2-3 (Hosted Web/CSP/Deploy solo Fa |
| b65615995e | 2026-10-28 | CODE | REJECT:release-ci |  | goat-si_goat_18 | Deploy apps/marketing from 9933d1d9d72a722d38ad7ee96be09bb2b4092c77 |
| b65c6ccd3d | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(server): isolate checkpoint object writes |
| b668464325 | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_18 | goat2_p0_cua_privacy: lane roadmap and row table |
| b6734f538e | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_contracts_p4: R-C1 Part 4 machine and fleet contracts: MachineRef, MachineStatus, FleetSnapshot/Summary, |
| b6a829960b | 2026-10-11 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(ssh): reconcile the remote server when the app restarts |
| b6c590af38 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | [codex] Fix desktop preview event delivery errors (#3435) |
| b6e1b39335 | 2026-07-22 | CODE | REJECT:ui-only |  | goat-si_goat_18 | fix(web): default provider selection for users without Codex (#4117) |
| b6e6277893 | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(pen-relay): harden Go relayserver for multi-tenant auth, quotas, and isolated admin (EA-M1) |
| b6f426ef35 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | docs(repo): production README, scrub private PRD links & consolidate docs/structure |
| b707a08940 | 2026-11-29 | MERGE | REJECT:refactor |  | goat-si_goat_18 | merge goat2_parity: Part 1 demo - the seven done criteria headless against a real goat2-host with the fake cod |
| b71b135b60 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_p6_appearance slice 1: GOAT 1 VS Code theme import, Light/Dark pairing, faces follow Reduce motion |
| b72d5d7988 | 2026-08-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(desktop): timestamps follow the OS locale instead of en-US (#6190) |
| b72f0b0658 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_mobile_qr_direct_default: goat2_mobile_qr_direct_default: phone pairing QRs carry the machine's private/ |
| b73232bdd3 | 2026-08-12 | CODE | REJECT:ui-only |  | goat-si_goat_18 | feat(web): reset sidebar width on double click (#6320) |
| b7362d36d2 | 2026-11-30 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(engine-codex): read an item of a thread no session runs for (owner decision ac9b0022) |
| b73d7e164f | 2026-11-30 | CODE | REJECT:test-only |  | goat-si_goat_18 | goat2_desktop: desktop login-shell PATH test asserts an absolute PATH came back (owner OK; 20/20 on mac-studio |
| b741920522 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_rp_pr_checkout@57f5c086788 onto train-31 stack (desk conflict resolution: apps/web/src/v1/seam/goat2/for |
| b751a4a87d | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | chore(computer-use): pin Cua Driver 0.38.0-goat.7 (#2090) |
| b7559c4678 | 2026-04-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Implement server auth bootstrap and pairing flow (#1768) |
| b75d015bc8 | 2026-12-05 | CODE | REJECT:repo-specific | Avoids application status emission on replay. | goat-si_goat_18 | goat2_deflake_vcs_clean_replay: forge: a clean repo FSEvents replay emits no spurious VcsStatusChanged (force_ |
| b76609e59e | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_screen_run_1c: P3-S fix forward: screen tests build goat2-screen-cell on demand (fixes macOS goat2-host  |
| b76f161d55 | 2026-06-06 | CODE | REJECT:inferred without observed platform evidence | macos-tcc-repeated-directory-prompts | coordinator | fix(desktop): stop looping macOS TCC permission prompts (#2745) |
| b77f03d774 | 2026-11-12 | CODE | REJECT:release-ci |  | goat-si_goat_18 | Deploy apps/marketing from 490bba767955f4de35f249a09a909a1dcf09cd84 |
| b79ff462c1 | 2026-10-11 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(desktop): package GOAT as its own app with its own data and update feed |
| b7af720e0f | 2026-12-01 | CODE | REF tcc-orphan-becomes-responsible-process #97 |  | coordinator | goat2_computer_use: P3-U G36 slice H1: GOAT 2 Computer Use helper app (v1 GOAT Computer Use.app @916b5ccc1b2,  |
| b7d871cd14 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | SOTA-7A: 6-bit bot session capabilities and approveEscalation guard (#4151) |
| b7da85226d | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(device,web): harden REA HEVC 24kHz/GHEV/9022 pipeline and low-latency WebCodecs/WebGL2 renderer |
| b7dbbbaf6c | 2026-08-15 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(desktop): Chrome-style hold-to-quit (#5508) |
| b7f54a9524 | 2026-12-05 | DUP | DUP | a71375ad7b | patch-id | goat2_win_core_paths: Windows host-core reds in the part5 clone test and the docs traversal test. part5 clone  |
| b7fcac1b3e | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(server): the Claude descendant poll stops with its layer |
| b804a3059b | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(mcp,cua): trim screen.run catalog prose under 5500B and make 8 CUA unit tests cross-OS safe on Linux CI |
| b8137abcb0 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_worktree_projects: goat2_worktree_projects S1: TS-only: the phone Projects sheet and the desktop Project |
| b8262b4122 | 2026-09-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(desktop): hold-to-quit no longer gets stuck (#9141) |
| b827ca48d7 | 2026-10-17 | CODE | REJECT:test-only |  | goat-si_goat_18 | test(web): chat tests run in a real browser (#20870) |
| b8326fb1d5 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | chore(chase): squash U38 PR watch and forge activity |
| b83d731cab | 2026-10-06 | CODE | REJECT:ui-only |  | goat-si_goat_18 | feat(web): reopen closed tabs across the app (#15207) |
| b83e9c95e4 | 2026-05-12 | CODE | REJECT:refactor |  | goat-si_goat_18 | Refactor composer refs and context providers (#2664) |
| b859a575d1 | 2026-07-18 | CODE | REJECT:ui-only |  | goat-si_goat_18 | fix(web): handle macOS Home and End in composer (#2508) |
| b87e4634fc | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat2/goat2_parity_rg1-26edb99b3d9ff4d9 (br |
| b8965f0bea | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_18 | chore(chase): record lane N16 review fix round ready at 40dadeb1aa (L105, L118 C4) |
| b8b223054e | 2026-12-04 | DUP | DUP | b112150392 | patch-id | goat2_salvage_w2h_sitenotes_v2: salvage W2-H: SQLite SiteNotes store, tab.note delivery and screen.run tab.rea |
| b8c0d97bbe | 2026-10-20 | CODE | REJECT:ui-only |  | goat-si_goat_18 | fix(ui): G2 UI polish bundle (#639) |
| b8c6811760 | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(cua): readiness forgets its proof after sleep or a helper update, and captures like live pictures |
| b8d07eb852 | 2026-03-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Add downloads page and shared marketing layout (#802) |
| b8d59b7c54 | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_18 | fix(windows): git gets plain paths, never verbatim ones, in list_refs and worktree removal (WA-6) (#4174) |
| b8d8865c62 | 2026-12-04 | DUP | DUP | 3d36ff956d | patch-id | c18 origin/goat2_p0_fleet_host_down |
| b8dede402f | 2026-12-05 | DUP | DUP | b75d015bc8 | patch-id | fix(forge): suppress spurious clean-repo VCS status updates on delayed local watcher replays |
| b8fc5b3f87 | 2026-12-01 | DOCS | REJECT:docs-only |  | goat-si_goat_18 | docs(audit): full GOAT 1 (@916b5ccc1b2) vs GOAT 2 agent-behavior parity audit |
| b90d51db69 | 2026-11-11 | CODE | REJECT:test-only |  | goat-si_goat_18 | test(server): preview fixture servers listen on 127.0.0.1, which a later server cannot take (#2942) |
| b91c2ecc8a | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Pen: direct listener switch (direct.set), no behavior change (pen-lan-off slice 1) (#4142) |
| b954d11f2f | 2026-12-06 | DUP | DUP | 30a40980fd | patch-id | fix(webhooks,scheduled-tasks): redact dot-path/outbox credentials and prevent ticker hot-spin |
| b96308fc5a | 2026-04-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Prepare datamodel for multi-environment (#1765) |
| b978affdb0 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_rp_publish_repo: right panel row 19: Publish repository (ClientFrame publish_repository): after an unkno |
| b97c09ee46 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Enable verified snapshot approval requests |
| b987b5785f | 2026-10-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(android): a composer focused through an app switch stays above the keyboard (#20803) |
| b988daff58 | 2026-11-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | feat: worktrees are cleaned up by default, with a snapshot you can restore (#2555) |
| b9aaff46e0 | 2026-10-22 | CODE | REJECT:ui-only |  | goat-si_goat_18 | fix(web): provider updates no longer pop toasts on launch (#23233) |
| b9ce1f1863 | 2026-10-14 | CODE | REJECT:test-only |  | goat-si_goat_18 | test: give two process-teardown tests room on loaded CI runners |
| b9e529e0b5 | 2026-03-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Preserve draft terminal state during snapshot cleanup |
| b9f6d8bd22 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_hot_1a_secrets: PART_HOT Wave 1a, secrets moved into goat2-host-secrets |
| b9ff7aa5cd | 2026-02-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Make attachment writes transactional and decode attachment URLs |
| ba0da16c18 | 2026-12-01 | CODE | REJECT:product-feature | Implements launchd service management. | goat-si_goat_18 | goat2_lifecycle2: R-L2 S7: macOS launchd user agent backend for goat2-host service install/status/restart/unin |
| ba1a3f843a | 2026-10-14 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(server): add memory quota admission and FTS recovery |
| ba35888c9c | 2026-11-21 | DUP | DUP | 337056afde | patch-id | test: fix SSH ownership and POSIX PATH fixtures |
| ba37b39371 | 2026-10-25 | CODE | REJECT:ui-only |  | goat-si_goat_18 | feat(web): copy file and folder paths from the file view with shortcuts (#1422) |
| ba3d630d5d | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(release): share desktop CJK fonts with bundled SSH runtimes |
| ba4d86a6f1 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(memory): browse project memories, one search mode, and clearer empty states |
| ba5ba0fb0f | 2026-12-01 | CODE | REJECT:ui-only |  | goat-si_goat_18 | goat2_neon_g20_v1_command_palette: feat(web): G20 replace custom palette with verbatim GOAT 1 v1-lift CommandP |
| ba65eae6bc | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | docs(devlog): add a chase folder for following upstream T3 |
| ba69388ad6 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(server-archive): Option A Wave 0 P0 fixes, browser cache sharing, and hc version check |
| ba7598aace | 2026-11-28 | DOCS | REJECT:docs-only |  | goat-si_goat_18 | structure: desktop v1 lift and build gate merged |
| ba8cc749e2 | 2026-11-29 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(host/secrets): stage 0 hand-off state machine, lifted from v1 PreviewHandoffs |
| ba9c9ae81d | 2026-08-09 | CODE | REJECT:inferred without OS reproduction | systemd-oom-child-stops-service | coordinator | fix(server): one greedy agent process no longer takes down the whole server (#5788) |
| babace9c54 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_cua_macos_spawn_flakes: cua: embedded daemon client socket under the spawn lock; test binary makes every |
| bac75bdcfc | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | no-pre-exec FF R2-c: a start authorized before a stop, delete or settle of its thread is refused; a cancelled  |
| bad634bbe1 | 2026-11-13 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(server): disposable machines groundwork: exact Pen route, attach switch, records and class (inert) (#3116 |
| bad8e65654 | 2026-12-01 | CODE | REJECT:windows-only |  | goat-si_goat_18 | R-L2 S9c: Windows uncertain-stop recovery in update; Windows service update re-enabled |
| baf30dc052 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2(web): add fullscreen mode to Fleet topology graph |
| baf8348071 | 2026-11-22 | CODE | REJECT:ui-only |  | goat-si_goat_18 | feat(mobile): keep bot context offline (unit 080) (#3805) |
| bb13f89b5a | 2026-10-11 | CODE | REJECT:ui-only |  | goat-si_goat_18 | feat(web): redesign the composer footer like Codex |
| bb2164c945 | 2026-02-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | Prevent duplicate sends and sync worktree branch state |
| bb2694f408 | 2026-12-07 | DUP | DUP | 67cd1c84f5 | patch-id | fix(mailbox,mcp): bound remote watcher backoff/cap, reattach replyTo on replay, prune idempotency, harden SQLi |
| bb3703b35b | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(scripts): find vp when the desktop artifact script runs under node |
| bb4e4e7eca | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(desktop): agent typing in a preview tab no longer lands in the app (#18556) |
| bb5b39077e | 2026-12-05 | CODE | REJECT:product-feature | Adds pressure event hints. | goat-si_goat_18 | Watch macOS pressure change hints |
| bb60ce4907 | 2026-11-28 | CODE | REJECT:product-feature | Process groups used for isolation; no OS failure documented. | goat-si_goat_18 | feat(engine-sdk): helper driver (one Node helper per thread), JSONL transport, v1 capability literals, fake-en |
| bb631f165e | 2026-12-05 | DUP | DUP | 6401f7b82d | patch-id | t31 goat2_win_ssh_pin@8a38f40d0c1 |
| bb846e2a60 | 2026-11-17 | CODE | REJECT:test-only |  | goat-si_goat_18 | test(server): an AppImage launch keeps a broken link named like an engine folder |
| bb86c24139 | 2026-10-20 | CODE | REJECT:inferred mechanism without observed OS evidence | wayland-window-focus-activation | coordinator | fix(desktop): raise the window when a thread notification is clicked … (#12567) |
| bb87f04e20 | 2026-10-12 | DOCS | REJECT:docs-only |  | goat-si_goat_18 | pr-assets: orphan branch for PR screenshot evidence |
| bb9f886a14 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(server): judge browser claim replies before delivery |
| bba8e88c31 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(server): agent slice memory limits follow live memory changes (#30581) |
| bbbb2882f0 | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(cua): report host readiness and server tool availability |
| bbbf40ac3d | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2_hot_1c_terminal: PART_HOT Wave 1c, terminal moved into goat2-host-terminal |
| bbe826993f | 2026-10-18 | CODE | REJECT:windows-only |  | goat-si_goat_18 | fix(web): pending questions no longer squash the composer on narrow windows (#20391) |
| bbeb2217bf | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | fix(server): only offer desktop app updates the desktop can install |
| bbf7851c2d | 2026-12-03 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | goat2-host-assets: start Chrome with posix_spawnp, not a pre_exec fork |
| bc119009ef | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | goat2: address Opus 5.5 R1 findings (regenerate contracts, bound CDP fallback timeout, harden PID filter and p |
| bc3bdf0c59 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_18 | perf(host): run every host thread at macOS QoS user-initiated, tracing off by default (warn; GOAT2_LOG for mor |
| bc4c14b942 | 2026-11-19 | CODE | REJECT:refactor |  | goat-si_goat_18 | refactor(acp): split transport and registry test suites by behavior |
| bc606d30aa | 2026-10-12 | CODE | REJECT:product-feature |  | goat-si_goat_18 | feat(brand): replace the remaining T3 icons with the GOAT mark |
| bc7a705ad0 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(memory): preserve MCP retry identity and conversation provenance |
| bc93ad0875 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_19 | docs(chase): record approved U37 btrfs row and final gate |
| bcb855a633 | 2026-08-28 | CODE | REJECT:ui-only |  | goat-si_goat_19 | feat(web): attach PDFs, ZIPs, and other files to a turn (#8236) |
| bccb80c98b | 2026-12-04 | CODE | REJECT:ui-only |  | goat-si_goat_19 | goat2_mobile_ui_m4: mobile: reconcile phone permissions, align task visibility and per-target stop UI (terra R |
| bcd4bb9652 | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_19 | docs(parity): Parts 3-5 v1 behaviour specs - terminal, side chat, needs-you inbox, agent cursor, thread action |
| bcdb0d83dc | 2026-10-30 | CODE | REJECT:ui-only |  | goat-si_goat_19 | feat(web): turn on Network access and Tailscale HTTPS where you connect a device (#2227) |
| bcef18ee74 | 2026-11-03 | CODE | REF sigterm-ignored-needs-kill-escalation #96 |  | coordinator | fix(server): stop stalled login shell PATH probes (#2492) |
| bcf5a0bc46 | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(pen): point login.DefaultURL to auth.trygoat.ai and validate daemon loginUrl |
| bd37cbe2b1 | 2026-11-28 | CODE | REJECT:release-ci |  | goat-si_goat_19 | build(desktop): refuse to build unless typecheck and cargo test pass; plutil for strings; provenance |
| bd56e920b7 | 2026-09-07 | CODE | REJECT:refactor |  | goat-si_goat_19 | chore(deps): upgrade Effect to rc.112 and Alchemy to beta.76 (#10652) |
| bd57dd531f | 2026-11-03 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(server): agents save memory with just text and a scope (#2452) |
| bd62760ed0 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_19 | records(N4c): round-2 review of 928b1c5485 (APPROVE WITH NITS) and the reviewer's probe B (copied from /tmp/n4 |
| bd6c09f869 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(server): process group metrics no longer warn at every startup (#38026) |
| bd851c0203 | 2026-06-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | chore: add Alchemy reference repo subtree (#2918) |
| bd87653a8f | 2026-12-04 | CODE | REJECT:ui-only |  | goat-si_goat_19 | goat2_phone_stop_scope: P1 task visibility and stop scope: stop_agents cascades through nested wait-mode and p |
| bd8a261645 | 2026-10-15 | CODE | REJECT:test-only |  | goat-si_goat_19 | test(server): freeze synthetic provider memory import fixtures |
| bd9fae1287 | 2026-10-16 | CODE | REJECT:ui-only |  | goat-si_goat_19 | fix(mobile): preserve empty memory list message without coverage |
| bdf27377e7 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | chore(chase): port 37 upstream web panel fixes through 93cbca3fcbd (#3291) |
| bdfa1d2384 | 2026-11-19 | CODE | REJECT:ui-only |  | goat-si_goat_19 | chore(chase): squash U43 mobile outbox and attachment delivery (1/3) |
| be08fde9e5 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(shared): batch SQLite worker result transfers (upstream daed91f264) |
| be46bc662d | 2026-10-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(cua): agents on packaged macOS connect to computer use again |
| be4733ac09 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | engine(P9): HostEnv live login-shell overlay handle (goat2-engine-api); Codex applies it at spawn and resolves |
| be568f21ec | 2026-11-07 | CODE | REJECT:test-only |  | goat-si_goat_19 | test(mobile): fail on colour classes the theme does not define (#2584) |
| be67033b9e | 2026-10-21 | CODE | REJECT:test-only |  | goat-si_goat_19 | test(server): make Windows test fixtures portable (#674) |
| be6b501228 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | Bound desktop catalog payloads and honor locale plural rules |
| be957f42e1 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(browser): child-frame/OOPIF routing (BD-201), popup polish (BD-210), inline PDF read (BT-K09), and sync cl |
| bea2e4febb | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_19 | goat2_win_forge_fetch: Windows background fetch and PR-checkout home (product) |
| beb09243cf | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | chase(t3): keep the updater-owned quit across upstream quit-state tracking |
| beb1fc7845 | 2026-12-01 | DOCS | REJECT:docs-only |  | goat-si_goat_19 | goat2_laneg_ps_rule: lane G: AGENTS.md rule, never print process command lines or environments (owner 2026-12- |
| bed627647e | 2026-12-04 | DUP | DUP | a773e2a7f1 | patch-id | Codex home: a .. after a symlink in CODEX_HOME follows the link like the Codex CLI (GOAT 1 #3261) |
| bf0b85e4d2 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_19 | goat2_win_code_mode_probe: next host start deletes cell AppContainer profiles left by a crashed host; failed d |
| bf166efc3e | 2026-11-14 | CODE | REJECT:inferred without observed platform evidence | appimage-mount-group-signal | coordinator | fix(desktop): keep AppImage mounted during server shutdown |
| bf1957a56e | 2026-11-15 | CODE | REJECT:release-ci |  | goat-si_goat_19 | Deploy apps/marketing from 50f5f6769e6d86a88c3d674a3e4bf8a940aa6502 |
| bf4f3d7da6 | 2026-12-06 | CODE | REJECT:windows-only |  | goat-si_goat_19 | goat2_win_cua_compile: goat2-host-cua compiles, lints and tests on native Windows |
| bf93d7aaf6 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_19 | goat2_git_live_refresh_s3_deskA: goat2_git_live_refresh_s3: combined s2+s3: live commit/push hook progress (GI |
| bfce4301d5 | 2026-10-11 | CODE | REJECT:release-ci |  | goat-si_goat_19 | ci: run goat CI only on EPYC self-hosted runners |
| bfd33a5843 | 2026-10-31 | CODE | REJECT:release-ci |  | goat-si_goat_19 | Deploy apps/marketing from 4032f37f3c63eafe075f278fe9b4622711b317dd |
| bfed447196 | 2026-12-07 | DOCS | REJECT:docs-only |  | goat-si_goat_19 | docs(design): pen-lan-off plan r2 (code-join discovery, usable-relay migration, Windows in slice 2, lifecycle) |
| bfeecda473 | 2026-11-15 | CODE | REJECT:refactor |  | goat-si_goat_19 | refactor(client-runtime): share locale resolution with mobile |
| bff0db3824 | 2026-10-17 | CODE | REJECT:release-ci |  | goat-si_goat_19 | ci: run only the goat-ci tasks a pull request reaches and trigger dev CI by hand (#323) |
| bff2b1dbc4 | 2026-12-04 | CODE | REJECT:windows-only |  | goat-si_goat_19 | goat2_update_full_archive: goat2 update --archive stages the whole archive folder like install-goat2-server.sh |
| bff448153d | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_19 | docs(memory): re-anchor WP5 import plan on WP3 final |
| bff9497bbe | 2026-12-04 | CODE | REJECT:refactor |  | goat-si_goat_19 | W2-service: git mv service/, ssh/, update.rs, config.rs into goat2-host-service (pure renames) |
| c00898f03f | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(engines): address strict C-gate Round 1 P1 findings (symlink/empty-id guard, control redaction, HTTP 400/4 |
| c01c63aeac | 2026-12-04 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(super-room): inspect runs and preview files alongside the room queue |
| c01cbf33b7 | 2026-11-19 | CODE | REJECT:refactor |  | goat-si_goat_19 | refactor(mobile): extract the composer props and update scaling fixtures |
| c0279b45d8 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(cua): Linux elements show checked, mixed and expanded state instead of selected (#2181) |
| c028861492 | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(server): one preview session model for browser tabs and computer use (#1217) |
| c032800fe3 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | Implement durable bot proposals and review commands |
| c04d15d3be | 2026-06-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | document vp instead of mise |
| c059fbf2bf | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(server): the Claude descendant sampler keeps only live jobs |
| c0702bc9a1 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_19 | records(N14): review part A of 2a94ed4deb (BLOCK) and the reviewer's two probe tests (copied from /tmp/n14a-re |
| c07516a339 | 2026-12-05 | DUP | DUP | 34f7839989 | patch-id | goat2_deflake_vcs_broadcaster_and_wiring: forge: harden live VCS status watcher retries, batch macOS FSEvents, |
| c0773d13ad | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | chore: GOAT owns its package metadata, security reporting and contribution guide (#1667) |
| c086460ee4 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2(host,engines): fix CUA desk admission, MCP dispatch, SDK external MCP, handoff races, and bot routing |
| c09b419f19 | 2026-12-07 | DOCS | REJECT:docs-only |  | goat-si_goat_19 | docs(devlog): lane MF landed SHAs (#4164) |
| c0a7917070 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | Add pull request write contracts |
| c0c8efdece | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2_ui_rail_avatar: rail: account avatar replaces the settings gear (owner 2026-11-30): v1 Menu (lifted ui/m |
| c0db68afb4 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | Port ACP wake evidence and preferential buffer eviction |
| c0de6bd1b1 | 2026-10-15 | CODE | REJECT:windows-only |  | goat-si_goat_19 | fix(cli): t3 triage and prompts work from the desktop app's t3 on Windows (#20162) |
| c11e94424f | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | wip: subtask state at handoff to macbookpro2 (unreviewed, incomplete) |
| c13f7d93ff | 2026-09-24 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(release): ship a Linux .deb that updates itself (#13575) |
| c1549b8b45 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(server): the Linux helper reports neither safety signal until it watches (as #1294) |
| c15577a6c7 | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_19 | goat2_mobile: PART9: M-A plan on R-A pen/mobile 915c106877f (Dial stream behind a GOAT 2 connection target via |
| c159b1d7d4 | 2026-10-28 | CODE | REJECT:docs-only |  | goat-si_goat_19 | docs(connect): align GOAT identities and help (#1894) |
| c15a793282 | 2026-10-18 | CODE | REJECT:ui-only |  | goat-si_goat_19 | fix(mobile): remove orphaned temp files after atomic write failures (#20736) |
| c1674b85fd | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_19 | goat2_win_mcp_keys: refusal marker keeps a refused Windows keys store refused (decision (b) + refusal marker) |
| c1ade7db94 | 2026-10-09 | CODE | REJECT:inferred without observed platform evidence | macos-local-network-usage-description | coordinator | fix(desktop): declare macOS local network usage (#11922) |
| c1b2210411 | 2026-09-15 | CODE | REJECT:ui-only |  | goat-si_goat_19 | fix(desktop): keep the sidebar brand and window buttons aligned (#11906) |
| c1c2d5401d | 2026-08-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | feat: let an environment publish themes as a file (#8569) |
| c1d528a342 | 2026-10-11 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(provider-muse): native subagents open in their own child threads (#18353) |
| c1ec1915fc | 2026-07-12 | CODE | REJECT:ui-only |  | goat-si_goat_19 | [codex] Add Android mobile support (#3579) |
| c1fb7cd940 | 2026-11-29 | CODE | REJECT:test-only |  | goat-si_goat_19 | test(web): bot-home baselines recaptured (rail Inbox is live: v1 count, no Planned dimming); pin test waits fo |
| c2112aabde | 2026-12-04 | DUP | DUP | a82bb00bdd | patch-id | p1_providers: rustfmt; lane ledger docs/lanes/goat2_p1_providers.md |
| c211ff0c49 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2_upd_pen_alias_desk: fleet updater dials Pen 2 members through goat2-pen-<name> and reports the GOAT 2 de |
| c2160a792d | 2026-11-18 | CODE | REJECT:test-only |  | goat-si_goat_19 | test(server): a failed process table read forgets no Claude job |
| c21700d412 | 2026-10-20 | CODE | REJECT:ui-only |  | goat-si_goat_19 | fix(mobile): app no longer stays on Loading environments after a locked background launch (#15894) |
| c229384224 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(secrets): bind saved references to their destinations |
| c23d3a5276 | 2026-10-21 | CODE | REJECT:ui-only |  | goat-si_goat_19 | feat(web): Boat cloud machines show the Boat logo and state in Fleet (#659) |
| c23e7e2910 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | WIP preserve cursor overlay integration |
| c251e41b5e | 2026-09-04 | CODE | REJECT:test-only |  | goat-si_goat_19 | test(desktop): make path fixtures and timeouts host-portable (#9568) |
| c253687203 | 2026-11-18 | CODE | REJECT:test-only |  | goat-si_goat_19 | test(server): say the pending-subscription case covers GOAT's side only |
| c25b606a96 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix: computer use app chips show the app's own icon (#2574) |
| c25ba721ae | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(server): Codex no longer offers a one-click update for installs it can't detect (#22504) |
| c25ee501f6 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2_gate_flakes_web: web test flakes: per-file localStorage for browser tests (MinimapHoverOnly saw another  |
| c26f00f059 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2-host-device: fix C-Gate R1 findings for physical iOS wiring |
| c29976458a | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(server): open Cursor links in classic IDE mode (#11498) |
| c2bcbaa1a0 | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_19 | goat2_commit_parity_plan: docs-only: commit tracking, git sync, checkpoint, PR/VCS MCP and notification parity |
| c2c4185e17 | 2026-09-06 | CODE | REJECT:ui-only |  | goat-si_goat_19 | fix(web): onboarding installs agents without needing Node or npm (#10402) |
| c2d44a312c | 2026-06-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | Unify compact subheaders and diff file navigation |
| c2e3b0feab | 2026-12-06 | DUP | DUP | 8985853616 | patch-id | secret-redaction: add v2 token rules, PEM/JWE/case-insensitive auth, linear-time json-secret-pair, and split s |
| c2e5804f18 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(server): close a WebSocket that has been silent for two minutes (#403) |
| c2f32fcf2b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2_fleet_health_sweep_repo: sweep-lane.sh also accepts a lane worktree whose main repository is anywhere wi |
| c305c00183 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2: address Round 2 review findings (host-binary service dispatch, residency bridge guard, reqwest update c |
| c30a6d9b99 | 2026-08-04 | CODE | REJECT:inferred without observed platform evidence | appimage-stale-mount-search-path | coordinator | fix(server): scrub AppImage XDG_DATA_DIRS and GSETTINGS_SCHEMA_DIR from terminals (#5075) |
| c316e6b206 | 2026-11-28 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(contracts, engine-api): Part 2 step 1 - provider driver kinds, capabilities, probe, instructions/launch,  |
| c322b0b7e5 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2_terminal_scripts3: P3-T project script terminals (run side, lifted v1 control exported as V1ThreadProjec |
| c32dc2f1c9 | 2026-10-18 | CODE | REJECT:inferred mechanism without observed OS evidence | gnome-extension-shell-version-allowlist | coordinator | fix(desktop): the SnapShot GNOME extension loads on GNOME 51 (#17436) |
| c336b090dd | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(usage): revalidate retention before pruning Cursor history |
| c33843d40d | 2026-10-23 | CODE | REJECT:refactor |  | goat-si_goat_19 | refactor(contracts): move memory and hub node RPCs into their own modules (#882) |
| c34e65278e | 2026-12-05 | DUP | DUP | 40a3dadbaa | patch-id | Expand renningg attribution survey |
| c369b9d777 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2_files: P3-F slice 3: workspace_read_file / workspace_write_file / workspace_asset_url contracts (lane C  |
| c38611f35b | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(desktop): Codex sign-in links open on goat://, prompt links write goat:// (#1764) |
| c38777968b | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(server): explain root browser launch failures instead of pointing to setup (#19846) |
| c387f11ee4 | 2026-12-05 | CODE | COVERED linux-cgroup-memory-availability | cluster member, not cited | coordinator | Watch pressure in high-constrained cgroups |
| c393c6760c | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_19 | goat2_phone_tailscale_no_relay_pen: goat2_phone_tailscale_no_relay: pen/mobile test-only: a phone pairs and di |
| c39835d007 | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_19 | fix(web): sidebar review on 1fd4dbc — read state in threads/readState.ts (host unread unless read here with no |
| c3a36af872 | 2026-10-15 | CODE | REJECT:refactor |  | goat-si_goat_19 | refactor(github): all GitHub GraphQL on effect/graphql, one request policy for REST and GraphQL (#19224) |
| c3a65564f5 | 2026-10-17 | CODE | REJECT:ui-only |  | goat-si_goat_19 | perf(mobile): usage screens compile with the React Compiler (#20969) |
| c3b1223989 | 2026-12-04 | DUP | DUP | 95620218ed | patch-id | host-core: isolate GitRunAction in execute_14 for Linux debug stack headroom and return Option from reject_unr |
| c3ca80b645 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | chore: test samples and settings examples stop naming upstream maintainers (#1758) |
| c3cc46edb3 | 2026-12-05 | DUP | DUP | 74fd9d15f5 | patch-id | t31 goat2_win_code_mode_probe@19fdc656003 (desk resolved: Cargo.toml ) |
| c3e081f89c | 2026-10-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(claude-cloud): neutralize inherited Git pager for headless execution (#678) |
| c3eb6e833e | 2026-11-14 | CODE | REJECT:inferred without observed platform evidence | appimage | coordinator | fix(desktop): release AppImage handles on update |
| c408737628 | 2026-10-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(desktop): V2 imports stashed prompts and drafts from the V1 profile (#15072) |
| c41786c935 | 2026-11-30 | CODE | REJECT:ui-only |  | goat-si_goat_19 | goat2_pen2: R-A slice 9: Pen 2 daemon: only the goat2 registration holds the client list and service invites ( |
| c4353bc6b9 | 2026-09-04 | CODE | REJECT:ui-only |  | goat-si_goat_19 | fix(mobile): read file-backed image drafts before enabling them (#9713) |
| c442bda0c0 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(desktop): ask a sibling channel's key once per catalog, and log real re-encryption |
| c4528206c8 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | P5-N review r1: an ask replacing another at the same count notifies (also across a reconnect); a usage limit n |
| c4ab09e1c4 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(server): stopping the effect daemon interrupts in-flight executions together (upstream cbc38a1b0f, review  |
| c4b4da9760 | 2026-11-22 | DUP | DUP | 572143dae0 | patch-id | fix(server): open Claude sessions on macOS share one process-table poll (#37585) |
| c4f195797f | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | perf(host-core): bound the gate and desk log views' memory (P1-03.7 c, review P2) |
| c50d19d6e6 | 2026-12-01 | CODE | REJECT:ui-only |  | goat-si_goat_19 | goat2_neon_w6_command_palette: Wave 6-W2: Cmd+K/Ctrl+K Command Palette & Global Thread Search UI (instant loca |
| c51f252ff2 | 2026-02-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | light mode (#4) |
| c5202f780e | 2026-11-18 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(server): keep the host awake while agents work |
| c52498fe32 | 2026-12-02 | CODE | REJECT:ui-only |  | goat-si_goat_19 | fix(acp,cua,mcp,contracts,ws,web): close 6 P0 security & bricking regressions (P0-7) |
| c531f59773 | 2026-11-15 | CODE | REJECT:test-only |  | goat-si_goat_19 | test(desktop): move the preview manager helper tests into their own file |
| c543c77bc8 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2_deskB_settings_mcp_ux_merge: goat2_w2_settings_mcp_ux@cb4285aad17 + desk merge of goat2 13c091f48ad (9 l |
| c555dc73bf | 2026-11-30 | CODE | REF tcc-orphan-becomes-responsible-process #97 |  | coordinator | goat2_computer_use: P3-U slice 1: host cua module with a typed goat-cu adapter (driver release cua-driver-rs-v |
| c56ec88185 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_19 | goat2_p0_worktree_safety: docs-only: lane doc records #3666/#3757 landed (5cc5f83299), landed commits and the  |
| c572fddade | 2026-12-03 | CODE | REJECT:ui-only |  | goat-si_goat_19 | goat2_n9_1520_remote_panels: remote thread Files, terminal and Git panels over Pen 2 ui_remote_panels/1 |
| c57a04b722 | 2026-09-30 | CODE | REJECT:release-ci |  | goat-si_goat_19 | perf(release): start Windows builds without waiting for the Linux job (#14027) |
| c57ac3a9cc | 2026-12-02 | CODE | REJECT:ui-only |  | goat-si_goat_19 | goat2(desktop,web): fix tray CUA kill-switch, routines wire contract, updater policy/i18n, and web UX safety/a |
| c57aef8090 | 2026-12-04 | DUP | DUP | 88ab4925e7 | patch-id | c19 deskA/stopsc |
| c581deae9e | 2026-11-29 | CODE | REF launchctl-bootout-bootstrap-race #96 |  | coordinator | feat(lifecycle): headless install scripts (sh, ps1); service reinstall restarts (launchd bootout race, systemd |
| c58d558e10 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(desktop): a stuck quit no longer leaves the app unkillable (#23873) |
| c5ba51d629 | 2026-09-03 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(providers): add context compaction command (#9293) |
| c6050454ad | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(desktop,updates): automatic restarts wait for the person to be away and never take focus (#4157) |
| c60b48d4f1 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2_deflake_widget_coalescing: goat2_deflake_widget_coalescing: host-ws widget coalescing timer starts one p |
| c616e16c8f | 2026-10-13 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(chat): show pending context handoff when selecting a model (#18369) |
| c6235df700 | 2026-12-05 | CODE | REJECT:release-ci |  | goat-si_goat_19 | release: move the cua-driver artifact code out of the four over-budget release files |
| c62f0ef766 | 2026-11-30 | CODE | REJECT:windows-only |  | goat-si_goat_19 | goat2_files: P3-F slice 4: workspace search in the host files module (v1 WorkspaceSearchIndex search/searchCon |
| c6518d7a9b | 2026-10-21 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(opencodex): report local inventory and pair compatibility (#689) |
| c65c9babb4 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2_p6_storage_scan_host: Q11 S1: read-only measure_storage RPC + storageMeasure capability + TS client: bou |
| c6a82f862b | 2026-10-13 | CODE | REJECT:ui-only |  | goat-si_goat_19 | fix(mobile): build the iOS app with Xcode 27.0 |
| c6a8f83776 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2_files: P3-F serves C5-23 browse_directory (v1 filesystem.browse for P5-U's Add project): files/browse.rs |
| c6b4131c76 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | chase(t3): merge upstream main f0dd86f164 (cycle 261026) (#1767) |
| c6b52d2b6a | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(server): Cursor, Grok and fx sessions keep one environment and credential for their lifetime (2/3) (#3208) |
| c6b8bb8257 | 2026-08-25 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(desktop): build macOS previews from a PR label (#8182) |
| c6be793ddd | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2: close W1 wiring debt (CI workflow, desktop updater backend, MCP instructions parity, open_machine & che |
| c6c9655b3d | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(server): a Linux server admits apps approved after computer use started (#1871) |
| c6ca3511c2 | 2026-10-28 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(desktop): offer to restart when Liquid Glass needs a new window (#2042) |
| c6e4855722 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2-host-device: fence sidecar HID on agent revoke and seal shutdown |
| c6ed021ce2 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | chore(chase): port 29 upstream project and source-control fixes through 93cbca3fcbd (#3211) |
| c7081e32b3 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2_desktop: Dev app: no inspector in the installed build (EnableNodeCliInspectArguments fuse off unless GOA |
| c7222ca4df | 2026-08-25 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(claude): compact old threads before they burn through usage (#8144) |
| c730e47b9a | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | Lift pinned Ghostty terminal renderer and assets into GOAT 2 |
| c74d1eb5e0 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | cxc/projects-clone-and-forge-bounds: Security/Hygiene Wave 7 P1-7/P2-3: non-interactive git clone env scrub +  |
| c74f0a749d | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | chore(chase): port 20 upstream Claude adapter fixes through 93cbca3fcbd (#3222) |
| c767a7415f | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | goat2(cua): verify arm64 and x86_64 slices separately in lipo universal check |
| c76f62667d | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(memory): preserve matching resolution tickets during recovery |
| c76f91f58a | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(server): Linux AT-SPI focus events register only while a watch is active (#1680) |
| c78e323924 | 2026-12-02 | CODE | REJECT:inferred without observed platform evidence | macos-unicode-normalization-filenames | coordinator | feat(memory): implement Memory v2 core folder-first storage, bounded history/revert, and Bekko hybrid search ( |
| c7a697967a | 2026-10-28 | CODE | REJECT:inferred without observed platform evidence | macos-microphone-permission-entitlement | coordinator | fix(desktop): voice input records on macOS and transcribes on the device showing GOAT (#2017) |
| c7b00ec6c7 | 2026-10-31 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(browser): agents can use a tab the person claims in their own browser (#2288) |
| c7b375e9b0 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | [codex] Structure Electron window failures (#3276) |
| c7be2ce376 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(server): trace files keep the parent of every written span (#2483) |
| c7d42bc231 | 2026-10-15 | DOCS | REJECT:docs-only |  | goat-si_goat_19 | docs(memory): format WP6 plan tables |
| c7dfe2438d | 2026-11-03 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(server): macOS stops an agent that grows past its memory limit (#2433) |
| c7f23c4668 | 2026-09-13 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(cli): add t3 update for self-contained installs (#11451) |
| c806925566 | 2026-10-23 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(server): goat_describe and goat_call (#785) |
| c82962d4d1 | 2026-10-12 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(server): add the channel ledger and GOAT bot gateway (#32) |
| c83220e128 | 2026-12-02 | DUP | DUP | 6b5a29e37d | patch-id | fix(fleet,host): address independent review r2 P2 findings |
| c83c3659ce | 2026-12-06 | CODE | REJECT:inferred mechanism without observed OS evidence | wayland-window-placement-capture-exclusion | coordinator | cua(desktop,release): cross-OS Esc/activateDesktopApp, Mini-HUD/sessionLockGuard, and GOAT2_BUNDLE_LINUX_CUA p |
| c848033c10 | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_19 | design: thread sidebar boards (structure/72) |
| c84d5c72b4 | 2026-10-23 | CODE | REJECT:inferred without observed platform evidence | appimage-stale-mount-search-path | coordinator | fix(server): scope thread CLI credentials across providers (#1004) |
| c85dc64268 | 2026-10-09 | CODE | REJECT:ui-only |  | goat-si_goat_19 | feat(mobile): support Duo in the shared iOS app (#12648) |
| c863ce0f3f | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_19 | fix(memory): consume pending admission at open start |
| c8648d6bef | 2026-12-02 | CODE | REJECT:refactor |  | goat-si_goat_19 | goat2(host): split ws/mod.rs into 8 production and 16 test submodules (zero behavior change) |
| c893353618 | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_19 | feat(usage): include Muse Code session history (#22443) |
| c89798ecb1 | 2026-02-19 | CODE | REJECT:ui-only |  | goat-si_goat_20 | fix naming with annoying hacks |
| c8b6e89a09 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(server): screen cells show the app or page they acted on in the timeline (#2107) |
| c8b83155e8 | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(pen-relay): add per-account JWT and tier-default rate shaping for anti-covert-proxy hardening |
| c8bd330356 | 2026-12-04 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | no-pre-exec 5/6: the two sign-in PTY hooks (setsid + TIOCSCTTY) stay, each with its accepted risk beside it |
| c8dff9d56e | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_20 | goat2_deskA_p0_godcrate: docs-only: backlog P0 'goat2-host is a god crate' DONE (W2-core e152788a075; facade s |
| c8e1ace355 | 2026-11-30 | CODE | REJECT:product-feature |  | goat-si_goat_20 | goat2_mobile: M-0 mobile lift: GOAT 1 apps/mobile + v1 package closure (packages/v1/*, @goat/*) at 916b5ccc (8 |
| c8ee505198 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(cua): a driver fence counts only when the fenced desktop host generation stops (#2535) |
| c8fe6a8b75 | 2026-12-03 | CODE | REJECT:test-only |  | goat-si_goat_20 | goat2(cua): session-lock test asserts the cached Ready only where computer use is served (Linux CI red) |
| c9063f03ea | 2026-08-14 | CODE | REJECT:windows-only |  | goat-si_goat_20 | perf(desktop): speed up Windows update installation (#6169) |
| c90d146a29 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | perf(desktop): bounded tail virtualizer, zero-jump load-earlier, WS coalescing, and O(tail) host replay |
| c91ce8bd5b | 2026-11-20 | DOCS | REJECT:docs-only |  | goat-si_goat_20 | docs(chase): record U53 merge review |
| c926f6228a | 2026-12-04 | CODE | REJECT:inferred without observed platform evidence | proc-writable | coordinator | no-pre-exec R1-b: the sandbox policy copy cannot be changed by a stray holder (review P1) |
| c94eca08d4 | 2026-12-03 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | goat2_df2_1030_etxtbsy_test_flake: avoid inherited writers in executable test fixtures |
| c95dce8908 | 2026-10-14 | CODE | REJECT:inferred without observed platform evidence | macos-native-watch-event-timing | coordinator | test(server): deliver settings watch events after file commits |
| c9a6750bc9 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | Wire pull request checkout through host and clients |
| c9b04c40a8 | 2026-12-05 | CODE | REF tcc-grant-follows-binary-path #97 |  | coordinator | launchd: red tests for the stable service path (update, rollback, install) |
| c9b5b5638e | 2026-12-06 | DUP | DUP | 655a489e95 | patch-id | S4-Browser R1 fixes: close all 4 P0s and 5 P1s + P2/P3 hardening |
| c9c89316f9 | 2026-11-18 | CODE | REJECT:refactor |  | goat-si_goat_20 | refactor(mobile): move ThreadDetailScreenProps out of ThreadDetailScreen.tsx |
| c9d56c7fb6 | 2026-12-07 | CODE | REJECT:repo-specific |  | goat-si_goat_20 | goat2_worktree_remove_nonblocking: worktree removal: blocking fs off the Tokio runtime, bounded answer after m |
| c9e77eec6a | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | perf(cua): reclaim idle CUA resources across host, Windows helper, desktop, and web |
| c9fcd520a9 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | cxc/f-mobile-pen-cua: Wave F Mobile Pen/CUA/LiveView Parity (R3B-P0-1/2/P1-1..5/P2-1): penAwareFetch plumbed i |
| ca0fe7bcd0 | 2026-11-11 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(pen): a mesh of the shared epoch shares its record space out by admission lineage (#2969) |
| ca177e16c2 | 2026-10-24 | DOCS | REJECT:docs-only |  | goat-si_goat_20 | pr-assets: #1232 linux-1-before.png, linux-2-after-click.png, linux-3-after-set-value.png |
| ca1a15057f | 2026-12-06 | DUP | DUP | 046ad58ac7 | patch-id | goat2_release_linux_cua_fallback: release: Linux release legs ship no cua-driver until a glibc 2.28 build exis |
| ca2a813900 | 2026-11-15 | CODE | REJECT:refactor |  | goat-si_goat_20 | chore(desktop): remove a committed patch backup |
| ca5d6fd1c2 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_mobile_transport_relaydial: relay sockets (client sockets and uplinks) dial through a client without an  |
| caa8a0db98 | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(desktop): quit immediately on a second shortcut press (#9657) |
| cab0466620 | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(web): a right-side stack of what agents drive on screen (#1227) |
| cad2c93616 | 2026-08-10 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat: multi-provider pull requests page with in-app reviews (#4849) |
| cae38193bc | 2026-10-18 | CODE | COVERED macos-unix-socket-path-limit | cluster member, not cited | coordinator | fix(test): honor short TMPDIRs on macOS and enable the Windows temp leak guard (#354) |
| caed8dfb5c | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | perf(server): bound shell-snapshot callers with indexed filters and share repo-wide git metadata across worktr |
| cafe620e01 | 2026-10-11 | CODE | REJECT:ui-only |  | goat-si_goat_20 | fix(desktop): tooltips no longer open under the Windows and Linux window controls (#17672) |
| cb116c9779 | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(web): keyboard shortcuts for the Files panel and file viewer (#1478) |
| cb65643b07 | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | chore(deps): Effect 4.0.4 and OpenCode 2.0.28, dropping the patches they made unnecessary (#19213) |
| cb97415948 | 2026-09-26 | CODE | REJECT:product-feature |  | goat-si_goat_20 | fix(server): let agents use simctl and adb alongside device tools (#13908) |
| cb9d8a38b0 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_w3_browser_perf_reclaim: browser resource reclamation & performance across host-assets, browser-helper,  |
| cbbb4f2d10 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(ssh): name Tailscale, ProxyCommand, host key and timeout failures (#379) |
| cbfd0b9343 | 2026-10-25 | CODE | REJECT:inferred mechanism without observed OS evidence | linux-atspi-no-window-probe-ambiguous | coordinator | fix(client-runtime): the Linux guide asks for a window before saying AT-SPI is off (#1395) |
| cc0d80f58a | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(pen): traffic reports keep bytes one second short of a bucket (#3114) |
| cc1036cae9 | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(server): always-injected GOAT instructions under 6 KB, named by path through goat_call (#995) |
| cc134f841a | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_ts_p6_i18n_sweep_s5: goat2_ts_p6_i18n_sweep S5: TS-only: fix-forward: gate follows same-file const strin |
| cc1ba05500 | 2026-10-10 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(brand): show goat branding (mark, names, icons) |
| cc26c4847c | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_pen_code_join: goat2_pen_connection_path_join slices 2+3 in one squash (code_join carries the replanted  |
| cc3f518018 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(server): the boot service log is emptied in place once it passes 10 MiB |
| cc4092e2d1 | 2026-12-04 | CODE | REJECT:reuse is a theoretical risk; observed test covers missed cleanup, not identifier reuse | process-group-id-reuse | coordinator | fix(cua): keep unreaped leader as PGID ownership anchor until group drains and retain transport_eof via send_r |
| cc41482df0 | 2026-10-06 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(auth): allow passive terminal observation (#9791) |
| cc435d5267 | 2026-10-23 | CODE | REJECT:refactor |  | goat-si_goat_20 | refactor(server): move GOAT SSH runtime helper commands out of sshHelper (#827) |
| cc46450400 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_thread_store: a thread whose goat.jsonl was replaced outside the store stops taking appends (corrupt unt |
| cc4bac83e6 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_neon_w8_shared_topbar: W8 ONE shared 40px TopBar across all screens (BotHome, Threads, Inbox, Usage, Fle |
| cc50039792 | 2026-10-11 | CODE | REJECT:release-ci |  | goat-si_goat_20 | fix(ci): goat pre-push guard matches remotes case-insensitively |
| cc5427f39c | 2026-10-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(server): worktree removal by path no longer follows a thread's symlink |
| cc570fd14d | 2026-12-06 | DUP | DUP | 0af27218fd | patch-id | cxc/viz-ui-p1: fix 7 P1 live visuals, locale selectors, bot reset, mobile perf & updater bugs |
| cc60753aa2 | 2026-09-04 | CODE | REJECT:test-only |  | goat-si_goat_20 | test: stop path and platform tests depending on the host OS (#9564) |
| cc6881b539 | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(browser): collaborative soft-yield/auto-resume, sticky Take Over/Resume, person dialogs/downloads, HTML5  |
| cc839c42b1 | 2026-09-14 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(web): queue messages sent client-side while the agent is working (#11673) |
| cc8555ae6a | 2026-11-30 | CODE | COVERED linux-fork-inherited-executable-writer-etxtbsy | cluster member, not cited | coordinator | goat2_engine_acp-skills-etxtbsy: P2-B: one shared spawn_retrying_text_busy helper gives agent sessions, Grok s |
| cc9064cdd4 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(desktop): over-cap or linked log names are unlinked, never trimmed or followed; appends use O_NOFOLLOW (re |
| cc9e81ac93 | 2026-06-10 | CODE | REJECT:ui-only |  | goat-si_goat_20 | fix(marketing) : marketing showing wrong icons on linux (#2696) |
| ccaa58e393 | 2026-02-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | terminal links |
| ccacff5d30 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_20 | next3 K5: rows e4025c8528..5984bbb36e, merge, gate, NOT RUN; READY |
| ccad9f69aa | 2026-09-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | Use T3 Device panel for mobile testing (#12414) |
| ccd4d4e3b5 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | chore: remove remaining user-visible T3 branding (#99) |
| ccf220be20 | 2026-09-16 | CODE | REJECT:docs-only |  | goat-si_goat_20 | docs: make the standalone installer the primary way to get the CLI (#11696) |
| cd005b0fc3 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_thread_actions_delete_ui: P5-T web: the row menu Delete is live: v1 confirm question, then host delete_t |
| cd0b2f82c5 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_ts_p10_onboarding_flows: TS-only Part 10 #4b: Fleet Machines table and Settings > Machines name a route  |
| cd129e0b25 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_20 | goat2_fleet_ops_skill: docs-only: goat2-fleet repo skill + AGENTS.md fleet pointer (coordinator, no review nee |
| cd1d9c0326 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(server,web,mobile): the computer use approval card says once what is asked, without the run id or ISO time |
| cd2f95b309 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | 31b desk: UpdateEverythingDialog deferred reasons as a key map (file-lines-over-1000 ratchet) |
| cd3ca3da2a | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(copy): say GOAT instead of T3 Code in connection banners, CLI hints and docs (#943) |
| cd573f9ed9 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(server): settled threads and finished task lanes release their device sessions (#2580) |
| cd5cdc5dd9 | 2026-11-30 | CODE | REJECT:test-only |  | goat-si_goat_20 | goat2_worktree_cancelflake: P5-W test-only: worktree cancelling-after-the-add test waits for the add (pause ho |
| cd6ecb755d | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_20 | docs(chase): record U10 desktop verification |
| cd713679bb | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(web): stop panel motion during navigation (#9766) |
| cd7435c92e | 2026-10-26 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(cua): agents never move the person's pointer unless the host allows it |
| cd83838dd4 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | pr_card_state S1: contracts, store wire-only strip, host-forge tombstones/discovery/refresh-epoch |
| cd8ab94a3c | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_coding_ui_find_bar_2: P5-U ThreadFindBar: v1 find bar lifted onto the GOAT 2 timeline (Cmd+F and the row |
| cd91ec75f3 | 2026-06-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | Remove outdated plans for shared HTTP MCP server and visible preview browser automation via CDP. Consolidate a |
| cda4916a82 | 2026-12-05 | CODE | REJECT:repo-specific |  | goat-si_goat_20 | fix(pr-card-state): isolate Link/Unlink/WatchThreadPullRequest into execute_15 and box extra_dispatch::handle_ |
| cdbe1905a0 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(memory): close transport failures and retain query fences |
| cdc529b3f9 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(dev): generated files no longer restart the dev server, and submodule worktrees resolve to themselves (#14 |
| cddde21c66 | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(device): wire physical iOS HEVC stream, Korean IME & iOS paste, wheel scroll, live control bar & diagnost |
| cdeaca649f | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_worktree_inventory: P5-W: worktree inventory and cleanup preview (read-only) lifted from v1 WorktreeInve |
| ce0d6e8dad | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2(web): add GOAT 1 parity fleet Update modal UI, HostClient RPCs, and entry-point wiring |
| ce10eeaa5b | 2026-11-03 | CODE | REJECT:test-only |  | goat-si_goat_20 | test(web): click project names in the scope test (#2497) |
| ce2707b823 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | perf(desktop): show connecting splash while the local backend starts (#19706) |
| ce31a064bb | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(pen-relay): close Round 1 adversarial findings (4404 zero-oracle, XFF/CF-IP, lock-free JWKS, iat revocatio |
| ce32bcab38 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | Wire local storage MCP operations through host approval |
| ce4712d5b0 | 2026-09-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix: restore UX after performance improvements (#9799) |
| ce827de13f | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(server): retain finder slots through native teardown |
| ce920f2ac8 | 2026-10-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | chore(mobile): drive dev-menu suppression from the dev-client launch URL (#12049) |
| ce94feeea1 | 2026-04-18 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat: add opencode provider support (#1758) |
| ce96ad0b61 | 2026-02-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | UI fixes |
| ce981b6290 | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(pen): add browser /v2/ws-ticket relay auth, Noise proto param, and TS tunnel multiplexer (M6-A) |
| ce9c21035f | 2026-12-04 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | goat2_p1_spawn_chrome_desk2: Chrome via posix_spawnp with CDP fds 3/4; fd test probes host fds >= 5 (approved  |
| ceac188f8c | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_20 | docs(backlog): P2 row for ACP registry agents without post-settle wake continuations |
| cebaf683ca | 2026-11-19 | CODE | REJECT:test-only |  | goat-si_goat_20 | test(server): document POSIX process fixture (row #154, 83a276dfdd6) |
| cecac2952a | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(server): recheck ownership before selecting a per-user service unit |
| cecce88a86 | 2026-12-04 | CODE | REJECT:refactor |  | goat-si_goat_20 | P0-03.3 split: the live orphan watchdog moves to its own slice |
| cef8330992 | 2026-11-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | chore(chase): follow t3code main through 42a0e917cf (#2561) |
| cefef98d81 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_pen2_bundle: P0 Nightly: the Pen 2 node goat2-pen ships beside goat2-host in every release bundle (serve |
| cf0910a262 | 2026-10-15 | CODE | REJECT:test-only |  | goat-si_goat_20 | test(memory): cover checkpoint accounting upgrade and pinned boundaries |
| cf24816145 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(memory): long conversations can save memories again; forget, move and suggestions are one step (#3756) |
| cf2991030d | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | Add thread find bar from GOAT v1 |
| cf2f18937c | 2026-10-20 | EMPTY | REJECT:no-platform-mechanism | empty diff | auto | fix(server): file saves no longer follow symlinks out of the workspace (#18819) |
| cf3acd9001 | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(server): preserve typed requirements as the RPC group grows (#23813) |
| cf3d0b0499 | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_20 | fix(windows): start every background child with CREATE_NO_WINDOW (engines, cua, screen, speech, git, forge, de |
| cf60507205 | 2026-10-23 | CODE | REJECT:refactor |  | goat-si_goat_20 | refactor(contracts): move channel and decision RPCs into their own modules (#896) |
| cf69d0cfd0 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(server): writer off the event loop, reserved outbox lanes, bounded startup and settlement admission, and a |
| cf7025196a | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | perf(desktop): provision SSH runtimes on demand in release builds (#3855) |
| cf70b53da8 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_20 | goat2_bot_redesign_ledger_update: docs-only: bot redesign ledger: Waves 1-4 (21 slices), W3b watchdog blockers |
| cf7e7f7160 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | P3-G WP3 S6a: fake PR read routes behind test-only forge injection (production Inner.forge stays None: every P |
| cf83bc46fb | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(ssh): keep runner bytes source-free and refresh the runner baseline (#395) |
| cf84fc7772 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | perf(mobile): thread composer, route screen and queue control compile with the React Compiler (#21142) |
| cf87c3df1b | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(server): the Library lists only paths it can open and reports read failures |
| cf9f236c80 | 2026-04-10 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | Add headless `t3 serve` pairing output (#1871) |
| cfaf72dbfb | 2026-11-10 | CODE | REJECT:no-platform-mechanism | Bash 5 EPOCHSECONDS is a performance optimization with date fallback. | goat-si_goat_20 | perf(ssh): the fact age gate reads bash's clock instead of starting date (#2786) |
| cfb7f562dd | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(memory): fence hub reconciliation and preserve legacy status |
| cfda7acb22 | 2026-10-14 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(contracts): declare staged memory RPC and client guards |
| cfe41c57cb | 2026-10-16 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat: replace the GOAT mark with B2 horns and regenerate app icons |
| cff41b0be2 | 2026-12-02 | CODE | REJECT:inferred without observed platform evidence | macos-seatbelt-network-deny-connect | coordinator | goat2_cm_2325_w2j: test Seatbelt outbound connect EPERM in macOS isolation probe |
| cff5047c8f | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_mesh_flake: R-D: a remote cards_caught_up dropped on an overflowing queue no longer becomes the client c |
| d00f1c2124 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_20 | pr-assets: #1541 linux-desktop-before-light.png, linux-desktop-after-light.png, linux-desktop-before-dark.png, |
| d01bcef37b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_mcp_reply_delivery S2a: goat://threads/<id>/replies MCP resource with resources/read and subscriptions/l |
| d021f57bf3 | 2026-10-06 | CODE | REJECT:refactor |  | goat-si_goat_20 | refactor(server): instrument WS RPCs in group middleware (#15548) |
| d03b673382 | 2026-12-06 | DUP | DUP | 33cbc8ddca | patch-id | cxc/i18n-web: TS-only: web i18n sweep across 9 locales (6387->6523 keys, hardcoded baseline 27->23); verifier  |
| d03df9f247 | 2026-10-15 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(memory): bound search windows and maintain scoped counters |
| d04fd19258 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2(host,pen): address R1 review findings (two-step login, entitlement persistence, webhook IP/lock/SQLite h |
| d0603d6e7e | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_thread_store: quarantine the slot the read used, never a thread recreated under the id; quarantine disco |
| d0799fc60f | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_20 | docs(chase): record F3579 compatibility before implementation |
| d09bd8e49d | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(web): restore preferred sidebar width after resize |
| d09e503ef9 | 2026-11-15 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat: kept-machine route paths refuse a disposable machine, and Hub devices show its class (#3258) |
| d0ba49d476 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(web): probe routines via list_scheduled_tasks and wire live Account settings |
| d0be639e07 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_host_fixes: keyed MCP call outcomes survive a host restart (v1 ToolAdmission.ts / settlementOf @916b5ccc |
| d10621de5f | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(mobile): incompatible environments now say whether to update the app or the host (#19331) |
| d109aa74ea | 2026-10-16 | CODE | REJECT:refactor |  | goat-si_goat_20 | refactor(web): open and close thread terminals through one hook (#20289) |
| d10bd1360a | 2026-09-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | perf(desktop): cache compiled JavaScript between launches (#13501) |
| d12da198ad | 2026-06-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | Use `fff` for workspace search queries (#3099) |
| d14a86a70f | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_neon_browser_oopif_pdf: fix(desktop,browser-helper,screen): BD-201 child-frame/OOPIF ancestor fence & fa |
| d154f9218b | 2026-11-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(web): localize desktop update feedback (#3786) |
| d15909af15 | 2026-05-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | Use Effect child process for editor launches (#2659) |
| d162b65b26 | 2026-11-29 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(parity): Part 1 demo criterion 1 - owner rule: clean-shutdown case <= 50 logs, SIGKILL case with 5 open r |
| d19b452c6a | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(bot-waits): review R1 P1/P2 |
| d1b22f1f4f | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | chore(computer-use): pin Cua Driver 0.73.1-goat.1 (#4101) |
| d1b4ce93f2 | 2026-10-20 | CODE | REJECT:windows-only |  | goat-si_goat_20 | fix(server): Vite+ provider installs get update prompts on Windows (#19887) |
| d1eeb16247 | 2026-09-09 | CODE | REJECT:inferred primary selection behavior without observed OS evidence | linux-middle-click-primary-selection | coordinator | fix(web): middle-click pastes in the terminal on Linux (#11018) |
| d207275a43 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(cua): refuse capture file arguments on every desktop (#1819) |
| d23021ae66 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_l1_1425_nightly_channel: GOAT 2 (Nightly) desktop channel beside Dev |
| d249e628ee | 2026-03-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | Stage production icons for desktop builds and publish (#168) |
| d24fcd7732 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_pen2: R-A test-only: release relay list must name daemon.DefaultDownloadRelay; fixed vector for mobile.I |
| d265257a04 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(server): terminal requests no longer deadlock with a restore running its setup (#3682) |
| d26771c6a0 | 2026-11-15 | CODE | REJECT:inferred without observed platform evidence | linux-container-veth-lan | coordinator | fix(server): NixOS container and systemd-nspawn veths are no longer advertised as LAN routes (#32140) |
| d26917c34d | 2026-10-24 | CODE | REJECT:windows-only |  | goat-si_goat_20 | fix(scripts): check:changed selects POSIX test paths on Windows (#1188) |
| d28512d47e | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(pull-requests): search and retain requested reviewers |
| d29e2989d6 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(p0-9): rollback ordinal guard, tray CUA stop, compact instructions, CUA plan/session gates |
| d2ac6c5f5d | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(clients): restore token counts and neutral stopped runs (chase 261028 B22) (#1932) |
| d2b2085254 | 2026-11-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(shared): Windows command discovery no longer blocks the event loop (#27391) |
| d2b8f95fbc | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_ts_p6_i18n_sweep_s4: goat2_ts_p6_i18n_sweep S4: TS-only: desktop app menus, tray, context menus, dialogs |
| d2dc28e4db | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | cxc/cua-pixel-redaction-and-privacy: Security P0-1: pure-Rust PNG/JPEG 8x8 DCT pixel blackout redaction + Reti |
| d2ea8b01fd | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(cua): helper cursor overlay + fail-closed capture-cancel & privacy redaction (L3b) |
| d2eeacd8cc | 2026-09-10 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(devices): connect simulator hosts over SSH (#10856) |
| d2fec9a544 | 2026-12-04 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | no-pre-exec 4/6: git clone starts in the pinned folder through posix_spawn with an fchdir action; the login-sh |
| d3037064e6 | 2026-08-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(server): make remote updates rollback-safe (#5181) |
| d33086fbd6 | 2026-11-06 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(voice): dictate through a chosen environment with explicit model permission (#2562) |
| d33d27ac54 | 2026-10-19 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(ssh): remove old runtime versions nobody uses (#394) |
| d35ad47242 | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(server): bound channel bot child work with serialized admission and reconcile (#932) |
| d35c71d1b9 | 2026-09-01 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat(web): add pull request list filters (#8809) |
| d36b7da248 | 2026-10-20 | CODE | REJECT:release-ci |  | goat-si_goat_20 | fix(desktop): macOS release signing works on macOS 26.6 runners (#22277) |
| d39f110dfb | 2026-12-05 | CODE | REF tcc-grant-follows-binary-path #97 |  | coordinator | goat2_deskA_t31a_tcc_stable_identity: goat2_tcc_stable_identity + _ff: macOS launchd service runs a stable <pr |
| d3c2fc7316 | 2026-11-07 | CODE | REJECT:product-feature |  | goat-si_goat_20 | feat: GOAT-global MCP servers and skills, shown apart from provider ones (#2583) |
| d3c93752e5 | 2026-02-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | Adopt Base UI components and improve editor open behavior |
| d3dca44c2b | 2026-10-19 | CODE | REJECT:product-feature |  | goat-si_goat_20 | fix(device): launch older Android emulators and report boot failures (#22012) |
| d3ffccda65 | 2026-12-05 | DUP | DUP | 454ccd5577 | patch-id | t31 goat2_runtime_update_ocx_pinned@1a5f3c31452 |
| d401049539 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | fix(p10): address all 6 R2 review P2s (delete retry 404, holder revoke, login wait, unbound status, locked app |
| d4048d4420 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | web(live-view): S5 desktop parity — remote masked-until-open cards and interactive takeover overlay |
| d412406b90 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_20 | goat2_device_settings_page: TS: Settings › Devices page (GOAT 1 IntegrationsSettings.tsx:674-948 @ 916b5ccc1b2 |
| d445fdba5d | 2026-10-20 | CODE | REJECT:repo-specific |  | goat-si_goat_20 | fix(desktop): restart prompt returns after relaunching with a downloaded update (#18095) |
| d45d3ac76a | 2026-11-21 | CODE | REJECT:inferred mechanism without observed OS evidence | gnu-tar-delete-short-bsdtar-record | coordinator | fix(release): trim SSH runtime fonts from macOS archives on Linux (#3794) |
| d464fc75f3 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_slack_sota_host_runtime: goat2_slack_sota_host_runtime: Slack SOTA lane 3 host runtime (terra xhigh R2 A |
| d4751eb9fb | 2026-12-07 | CODE | REJECT:product-feature |  | goat-si_goat_21 | goat2_desktop_redesign_subagents: feat(web,mobile,engines): desktop redesign + DESIGN.md SSOT, PR inbox, provi |
| d489dcb51b | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_ui: work carried over from before the GOAT 2 clean start |
| d48da3afa3 | 2026-10-16 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(client-runtime): add memory import recovery and progress presentation |
| d4ab95c19d | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2(web,thread-store,memory,host): fix V8 snapshot leak, zstd recovery scan, SQLite WAL hygiene, and Wave B- |
| d4ae957823 | 2026-12-06 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | goat2_chat_media_parity_docs: docs-only: update goat2_chat_media_parity lane ledger and wind-down open items ( |
| d4ba9e9618 | 2026-06-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | Document browser preview phase 0.5 findings and plans |
| d50b99216d | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(server): provider CLI installs are pinned and verified, and always need a person's approval (#3103) |
| d532047235 | 2026-12-06 | CODE | REJECT:inferred mechanism without observed OS evidence | linux-appimage-mount-ephemeral-helper | coordinator | goat2_cua_zero_fallback_ratchet: computer use zero fallback (goat2_cua_zero_fallback_provision@1fcededf9d7 + d |
| d5371bafd9 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(shared): a foreground click that may have pressed is never reported as refused (#1234) |
| d547e3b12a | 2026-09-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | chore(deps): upgrade Effect to rc.115 and Alchemy to beta.78 (#12326) |
| d559f24299 | 2026-12-05 | DUP | DUP | a71375ad7b | patch-id | goat2_win_core_paths: goat2_win_core_paths: test-only + doc comment: host-core Windows tests pass plain (non-v |
| d56ce3e92f | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | Inventory receipt-backed ACP packages as protected |
| d571171934 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_deskA_p0p1_forge_git_s4: goat2_p0p1_forge_git_s4@a1ae982f3ae: bounded thread/turn local commit lists and |
| d58ff5de26 | 2026-03-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | Streamline composer behavior during pending approvals |
| d5b7095a09 | 2026-10-17 | CODE | REJECT:test-only |  | goat-si_goat_21 | test(web): every React test runs in a real browser (#20944) |
| d5b9410086 | 2026-09-04 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(mobile): paste the phone clipboard into the terminal (#9199) |
| d5bd4a5e07 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_bot_context_rotation_and_branching: bot context rotation (context_budget/idle_cold_context, restart-safe |
| d5d48742c9 | 2026-09-24 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(codex): require Codex 0.156 and regenerate its protocol (#13481) |
| d5d5abdb4d | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(web): translate snooze previews, decision button, sidebar header and background banner labels (#4139) |
| d5d7849330 | 2026-10-24 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | pr-assets: #1220 linux-1-before.png, linux-2-after-click.png, linux-3-after-set-value.png |
| d5e9768e72 | 2026-11-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | chore(chase): port remaining cycle 261110 commits (#2908) |
| d5f0dba12b | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_browser: P3-B slices 2a+2b: Screencast and Recording modules (rest of the v1 Manager.ts split), screensh |
| d5fae121ec | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_deflake_anon_gate_bind: light check P1: before draining, wait until the relay ended every uplink socket  |
| d6025c1858 | 2026-12-04 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | no-pre-exec FF R1-a: a program that cannot be exec'd is a failed start again (review P1) |
| d608709188 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(desktop): ignore snapshot shortcut repeats during flight (#11037) |
| d60e9d84d1 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | Preserve composer chips in draft state |
| d61552040e | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | chore(computer-use): pin Cua Driver 0.38.0-goat.19 (#2500) |
| d62dc175e3 | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_21 | feat(web): side chats as Side 1, Side 2 tabs of the right panel (P3-T, PRD part3/side-chat.md) |
| d62faf7386 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_21 | bot work ledger: clippy (boxed admission answer, test switch hook); redesign doc marks the three GOAT2_BOT_WAT |
| d63d6e8812 | 2026-10-22 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(server): verified Cua Driver 0.37.0 lifecycle with telemetry off (#665) |
| d648bab226 | 2026-10-15 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | docs(memory): correct WP6 sync error channel evidence |
| d64c998e3e | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | cua(helper,status,permissions,driver): stat-fingerprint cache, codesign dedupe, TCC/grantee fixes, and Win/Lin |
| d64f20d923 | 2026-12-02 | CODE | REJECT:inferred without observed platform evidence | macos-seatbelt-dyld-path-case | coordinator | goat2_cm_2325_w2j: address Opus 5.5 review R1 (no pre-redaction notify slicing, ordered MCP progress flush, bo |
| d66af91c8e | 2026-10-20 | CODE | NEW macos-lsof-missing-from-path #90 |  | coordinator | fix(ssh): find lsof before an SSH runtime replacement stops the server (#657) |
| d66fea4531 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_pen2_desktop: ship the Pen 2 node goat2-pen beside goat2-host in every desktop bundle |
| d6776c8314 | 2026-12-05 | CODE | REJECT:windows-only |  | goat-si_goat_21 | goat2_win_mcp_keys: goat2_win_mcp_keys: durable keyed MCP outcomes on Windows behind a verified owner-only des |
| d677adf5fb | 2026-11-12 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(server): Pen target side for mesh members, built and switched off (#3011) |
| d67dc43867 | 2026-12-02 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(desktop,web): restore Desktop SnapShot bridge, shortcut, composer & settings wiring (S4-08) |
| d6802b4acf | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(usage): omit Cursor warning when no login is saved (#13820) |
| d692d5e20b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_pm_0845_plan_followups: Plan follow-ups: Codex Plan capability per provider (ServerProviderEntry.planMod |
| d6d89233b3 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | Exercise speech management and helper protocols |
| d6e49e2278 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(contracts): enforce strict memory schema boundaries |
| d6eb386e3d | 2026-05-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | planning |
| d6f47ff972 | 2026-10-08 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(providers): run Muse Code as a native provider (#17082) |
| d7034db4c8 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | docs(chase): append U01 review round 2 |
| d70b631b4f | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_hot_0b_api: PART_HOT Wave 0b, api moved into goat2-host-api |
| d710c21706 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | cxc/e-web-env-fix: Wave E Web Env & Parity (FA-P0-2/FA-P1-2/C-F07): isElectron detection for window.goat2Deskt |
| d711607bf0 | 2026-12-05 | DUP | DUP | bf93d7aaf6 | patch-id | goat2_git_live_refresh_s3_deskA: goat2_git_live_refresh_s3: combined s2+s3: live commit/push hook progress (GI |
| d714e51862 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | next3 K5: lane moved to pen-mac-studio; 21:38:37 ruling quoted |
| d72788d4d4 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(pen): prevent code-join pre-hello DoS starvation and outbound SSRF |
| d730e07b78 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | docs(part1-demo): RESULT.md and evidence from the run at 3fee265 on goat2 with the host startup fix (7 of 7 pa |
| d73dbefaf9 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(desktop): refresh the GOAT launcher with the local environment off |
| d7475dfdb4 | 2026-12-03 | CODE | REJECT:test-only |  | goat-si_goat_21 | goat2_n12b_1725_product_races: goat2_n12b_1725_product_races: P1 memory watcher post-IO ordering (InternalMuta |
| d74f0a3d83 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(server): Linux agent screenshots show only GOAT's own window capture, never the driver's last frame (#1683 |
| d775d2d981 | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(goat-bot): dropped files attach, and the avatar reads on glass (#2540) |
| d78c574460 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | i18n gate: hard-coded UI text in GOAT 2 web/seam/packages fails check:ratchets (baseline only shrinks) |
| d792c3f829 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(memory): reject orphan checkpoint lifecycle totals |
| d79a046a13 | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(cua): allow all apps unless strict guards are on (#2747) |
| d7c409028a | 2026-12-06 | DUP | DUP | 0f5ba5e561 | patch-id | fix(desktop): harden agent webRequest/popup egress guard and bound CUA emergency-stop POST timeout |
| d7c88dfca2 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | chore(computer-use): pin Cua Driver 0.47.24-goat.1 (#3149) |
| d7d6d4395d | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(ssh): wget-only hosts retry transient download errors, and misconfigured Windows hosts say how to fix them |
| d7dcc1e1ca | 2026-12-03 | CODE | REJECT:inferred without observed platform evidence | macos-seatbelt-dyld-path-case | coordinator | goat2_cm_2325_w2j: Code Mode KV notify and seatbelt hardening |
| d7e5b10a16 | 2026-11-29 | CODE | REJECT:test-only |  | goat-si_goat_21 | goat2_host_perf3: capped host logs make room before a write (rotate first, drop a file already over its cap, s |
| d7eda36ba6 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_l3b_w2e_cua_audit: W2-E privacy-bounded computer-use audit and history association; independent Opus APP |
| d7f0f7ec11 | 2026-11-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | chore(chase): port 27 upstream server and provider fixes through fa2f4ff2a2 (#2836) |
| d7f3b72548 | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix: no more em dashes in product copy (#23799) |
| d802e418f0 | 2026-10-25 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | pr-assets: #1525 linux-desktop-before-dark.png, linux-desktop-after-light.png, linux-desktop-after-dark.png |
| d81e6def23 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | docs(chase): integrated pass B results (web, desktop, CLI, agent tools) for #3519 |
| d82f3a638e | 2026-10-22 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(server): Windows SSH runtimes update themselves when idle (#644) |
| d8422c58d2 | 2026-11-03 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(server): GOAT owns Codex app-servers it runs outside its process |
| d84da51d6a | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | rescue(lidge): uncommitted work from /home/lidgeai/.goat/worktrees/goat/goat2-pi-verify-04-eb6eb032e8d788ee (b |
| d84ebe8319 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | [codex] Structure process resource sampling failures (#3415) |
| d8620dd447 | 2026-12-04 | DUP | DUP | 70a8b69181 | patch-id | no-pre-exec policyfile macOS: import io::Write only on Linux in sealed_payload_file_reads_back_and_refuses_cha |
| d8629565ae | 2026-11-29 | CODE | REJECT:test-only |  | goat-si_goat_21 | feat(web): needs-you dock mounted and checked — v1 primary actions submit through a seam form; the bot drawer  |
| d8655ed2fc | 2026-09-13 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(cli): add t3 service restart and make t3 update repoint the service eagerly (#11702) |
| d876e5d711 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(desktop): repeated server crashes pause with a recovery dialog instead of restarting forever (#2016) |
| d88d7d99a0 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_21 | goat2_perf_trace_skip: perf trace test: skip when the trace probe records nothing (CI headless shell), asserti |
| d891cd100c | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | Hold new run admission under hard resource pressure |
| d89481ab37 | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(cli,screen): add goat2 repl CLI, authenticated /api/repl/run with structural zero-vault delegation, and b |
| d8aa2f85df | 2026-03-31 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | chore: effect rpc and layer based startup (#929) |
| d8b79e3ffe | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_p7_bot_screens: TS-only: right panel Work rows from the host work ledger behind host_status.botWorkLedge |
| d8dd6eb485 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_screen_run_image: P3-S screenshot port + live attachment (owner rulings goat2-G-appport-image-2/-3, both |
| d8e0ba3ea0 | 2026-07-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | Improve live activity routing and diagnostics (#3685) |
| d913b61603 | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | perf(web): the React Compiler compiles MessagesTimeline (#20402) |
| d915692150 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_coding_ui2_workspace_restore: P5-U2 S7c: v1 ThreadWorkspaceBanner (Restore / Start in a new worktree) on |
| d91c04d800 | 2026-12-06 | CODE | REF macos-temp-path-realpath-alias #96 |  | coordinator | goat2_fix_macos_removal_hook_canonicalize: Test fix: canonicalize worktree test_hooks paths in remove_host.rs  |
| d92560a50c | 2026-12-05 | CODE | REJECT:release-ci |  | goat-si_goat_21 | CI: Linux release artifacts job in lane=full |
| d92e36704b | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_p10_anon_gate: Part 10 Pen anonymous relay gate (coordinator decision 2026-12-05 option 1): goat2-pen lo |
| d93868ba1f | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | docs: Antigravity native goals, the one /goal form it accepts, Intel Macs on the pin, and supported-only offer |
| d93adc7257 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | acc: add D21-D30 acceptance specs, seedDataDir hook, and 2-worker config |
| d9598e6766 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | chore(chase): squash U34 dictation and native speech lane |
| d96acc4079 | 2026-12-05 | DUP | DUP | 08c08dddea | patch-id | goat2_win_service_tests: Windows-only goat2-host-service test fixes (test-only) |
| d99da95612 | 2026-12-05 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | cua: hydrate Linux systemd-user display env and clarify helper shim doc |
| d9bdcfc898 | 2026-10-12 | CODE | REJECT:ui-only |  | goat-si_goat_21 | feat(web): Hosts panel for host status and quota (#81) (#97) |
| d9cce6402a | 2026-03-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | Clean up orphaned composer drafts and harden draft checks |
| d9db072c6e | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_fleet_memory_pressure_os: review P2: a host without a load average (Windows) is ranked for placement by  |
| d9df52e3b6 | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | docs(memory): record strict codec enforcement and hash ownership |
| d9e0ab3e0e | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(grok): dual isolated GROK_HOME auth slots, CLI dedup, and Private Inference MCP guard |
| d9e10d06d1 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(acp,host): harden Antigravity turn completion against stuck session/prompt RPCs |
| d9e6e781e3 | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | lanes: P3-F, P3-D launched on lidge (macbookpro2 full), P3-B on mac-studio |
| d9f7c0caed | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(desktop): browser tab fixes for fullscreen, shortcuts, links, reload and hidden tabs (#16961) |
| da06c4b360 | 2026-12-03 | MERGE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | On (no branch): orphan WIP found by mt18prep2 desk 2026-12-03 on 946e40c6018 (commands.rs stack boxing) |
| da0d7d0e43 | 2026-11-30 | CODE | NEW macos-fsevents-delayed-delivery #88 |  | coordinator | goat2_files: P3-F test fix (blocks macOS gates): files::tests::an_append_to_a_file_in_an_open_folder_is_report |
| da1bebbb11 | 2026-09-05 | CODE | REJECT:refactor |  | goat-si_goat_21 | refactor(shared): remove retired PATH capture parser (#9991) |
| da2e2d1579 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | Serve bounded storage measurements over host WebSocket |
| da30c81140 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2_mobile_transport_retention: P1.md:275 slice 2: the phone's HTTP tunnel keeps one idle Pen session per no |
| da41289786 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | cxc/f-web-prompt-env: Wave F Web Prompt/Env/Preview Parity (R3-A-P0-1/P1-3/4/P2-1/2/R3B-P2-2): BrowserPromptDo |
| da49e1cf1e | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(review): exact clientRequestId outbox confirmation, 22MiB voice cap, drop guards, secret_requests cap, Thr |
| da6e1a9678 | 2026-08-04 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(sidebar-v2): thread pinning for sidebar v2 (#5312) |
| da70cc04ec | 2026-11-02 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(agents): route web pages to GOAT's browser, never screen.app() (#2395) |
| da75845a60 | 2026-11-28 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | docs: DECISIONS.md (color, execution on herdr-core, toolchain guards, 52px top bar, mobile account button) |
| da7d725c14 | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | 40_deps: goat2-screen-cell -> libc (Unix, OS isolation, P3-S) |
| da8a3bd7f5 | 2026-12-06 | DUP | DUP | 29dd1d2bd7 | patch-id | cxc/i18n-mobile-w2: TS-only: mobile i18n wave 2 across 42 more screens and 9 locales (1091->2202 keys); strict |
| da9475e0bf | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(mobile): pasted images over the size limit attach instead of vanishing |
| daa030116c | 2026-12-01 | CODE | REJECT:ui-only |  | goat-si_goat_21 | goat2_ui_ring_order: lane F: context ring before the model chip in thread + bot composers (v1 ComposerControls |
| daa43b79b2 | 2026-10-14 | CODE | REJECT:test-only |  | goat-si_goat_21 | test(memory): expose orphan plan through test console |
| daafcc4a97 | 2026-09-26 | CODE | REJECT:ui-only |  | goat-si_goat_21 | feat(web): add keyboard navigation for usage (#10158) |
| db13e77cef | 2026-12-05 | DUP | DUP | 44b7372676 | patch-id | t31 goat2_tcc_stable_identity@86c05e42aec (desk resolved: crates/goat2-host-service/src/service.rs ) |
| db2dda0885 | 2026-11-18 | CODE | REJECT:refactor |  | goat-si_goat_21 | refactor(desktop): move preview popup and editing policies out of manager |
| db303553cb | 2026-11-20 | DUP | DUP | 6c1b647dfe | patch-id | fix(client-runtime): don't ask for a provider update the install channel lacks (#39966) |
| db42d7fb88 | 2026-11-15 | CODE | REJECT:test-only |  | goat-si_goat_21 | test(server): drop duplicate Claude grant test, plain comment for Windows skip, GOAT temp prefix |
| db4bf9497b | 2026-09-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | chore: remove unused code and brittle tests (#9150) |
| db668e3a4b | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(skills): implement 4-layer L0-L3 ADE skill injection and cross-OS notes lookup (W3-C) |
| db8f56307a | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(host,acp): address CORE-P6-H1+U2 Round 1 review findings |
| db93f83885 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | Guard storage scans against mount crossings |
| dba687b4b1 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(desktop): recover startup failures (chase 261028 B16) (#1920) |
| dbb68a7893 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | chore(computer-use): pin Cua Driver 0.38.0-goat.1 (#1780) |
| dc0869b605 | 2026-09-14 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(server): use Clerk's device authorization grant for headless connect login (#11794) |
| dc0be3b1f5 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_21 | Localize composer and chat timeline surfaces |
| dc0ff8f13e | 2026-08-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(server): allow install scripts in npm-global provider updates (#5646) |
| dc1c049511 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2(cua,desktop,web): share cursor session, guard idle Esc stop, and inline chronological receipts |
| dc3f1850f6 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_21 | goat2_win_forge_acp_tests: acp engine and no_inspector tests on Windows (test-only) |
| dc78ac684f | 2026-12-04 | DUP | DUP | 659b87fef3 | patch-id | c18 origin/goat2_n5_1520_agent_cursor |
| dc8d6418d7 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | S3+S4-CUA R1 review fixes: close both P0s, all 5 P1s, and P2-1/2/3/5 + clippy fix |
| dc91dfa036 | 2026-11-20 | CODE | REJECT:test-only |  | goat-si_goat_21 | refactor(server): separate orphan recovery test |
| dc9ed35b2e | 2026-12-05 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | Compare canonical quarantine paths in worktree test |
| dca57972a1 | 2026-10-14 | CODE | REJECT:test-only |  | goat-si_goat_21 | test(memory): seed orphan recovery from an existing claim |
| dca7b59bea | 2026-09-10 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(devices): add simulator and emulator support (#10677) |
| dcc325d4ab | 2026-12-05 | CODE | REJECT:resource exhaustion under product-specific parallel workload; no distinct OS mechanism | macos-parallel-cargo-oom | coordinator | goat2_fleet_health_gate: lane-merge gate memory budget (P1.md:8, host-test OOM kills): the gate's cargo and po |
| dcdc49a09f | 2026-11-20 | CODE | REJECT:test-only |  | goat-si_goat_21 | test(speech): prove batch and live admission share a slot |
| dce33c5871 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | security(assets,gateway,host-kit): enforce 0700/0600 upload/blob perms, gateway share headers & auth-before-JS |
| dcec8086ac | 2026-11-29 | CODE | REJECT:test-only |  | goat-si_goat_21 | Add an opt-in real herdr-core test of the terminal UI hand-off |
| dd1728ad55 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(server): GOAT Bot sessions build their journal from the requester's current scopes (#2192) |
| dd2ab6af8c | 2026-10-12 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(contracts): define guarded SSH workspace RPCs |
| dd65a13a1b | 2026-12-06 | DUP | DUP | bf4f3d7da6 | patch-id | goat2_win_cua_compile_goat2: goat2-host-cua: native Windows compile fix for the train 37 transport squash ddf1 |
| dd666fcb0b | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(ssh): SSH setup on a host without gzip says gzip is missing (upstream a5bd0ba526) |
| dd6a21d3d6 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | goat2(web): bring Settings > Projects to GOAT 1 parity with calm GOAT 2 styling |
| dd7d4bc056 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(server): release keep-awake on disable or unknown activity |
| dd7dc6ff30 | 2026-11-19 | DUP | DUP | 03f2d06073 | patch-id | fix(server): refuse Antigravity runtimes below 1.5 (#38970) |
| dd912666f2 | 2026-02-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | Delete orphaned worktree when deleting a thread |
| dda446f9a1 | 2026-11-30 | DUP | DUP | 7cfb0059ad | patch-id | contracts: define child counts and provider usage wire shape |
| ddb7dce388 | 2026-12-07 | CODE | REJECT:refactor |  | goat-si_goat_21 | refactor(phone): replace 7 private agent-iphone git deps with zero-private-dep UDS sidecar client + SHA-256 pr |
| ddb93f2b5c | 2026-10-11 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(cli): ship the GOAT command as goat and keep SSH hosts under ~/.goat |
| ddbb4137a3 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | goat2_p1_demo_current_head: docs-only: Record Linux Part 1 replay at 64f9025ecf96 (APPROVE ed92e625a64c) (squa |
| ddc0ee7466 | 2026-11-29 | CODE | REF flock-inherited-description-survives-close #96 |  | coordinator | goat2_search: slice 3 (P5-S): LaneAStore::open retries a held store.lock for up to 1 s (a spawned child briefl |
| ddc1096ad0 | 2026-12-05 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | Fix managed worktree ownership through symlinked ancestors |
| ddd077c55c | 2026-11-23 | DUP | DUP | a113cb9f9f | patch-id | fix(pi): dev servers a Pi agent starts show under its thread (#39007) |
| ddd384e0df | 2026-12-04 | CODE | REJECT:test-only |  | goat-si_goat_21 | goat2_p1_spawn_screen: real screen cell starts without fork (pthread_atfork test + Linux stdio/fd checks) on t |
| dde21e02df | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_21 | Test storage cleanup approval over WebSocket |
| dde5013274 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(mobile,client-runtime): bring over upstream T3 mobile and client-runtime fixes through 16858030aab (#4006) |
| dde68e2366 | 2026-12-03 | DUP | DUP | 78e7f71ae3 | patch-id | goat2_df1_linux_cellrequest_tests: share Linux screen cell fixtures |
| ddf193a8e8 | 2026-12-06 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | goat2_cua_transport_win_linux: computer use transport: DriverTransport::{McpStdio, EmbeddedDaemon} with fail-c |
| ddfe45c66e | 2026-08-07 | CODE | REJECT:test-only |  | goat-si_goat_21 | test(server): catch client transfer regressions in CI (#5350) |
| de066a5a1e | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | wip: subtask state at handoff to macbookpro2 (unreviewed, incomplete) |
| de15687cd9 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | Record S1 landing and Part 5 cleanup decision |
| de18e5aa5b | 2026-11-02 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(server): add Effect browser stability tracker and AXWebArea guard (#2396) |
| de2937b820 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | dev-machine-check: lane machines need kache 2.4.0+ with its daemon and cache settings; disk-preflight and buil |
| de2dde4d79 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | records(261114): P1 web second sitting on 0be6f7c7f4 (N4c, N15bb, N12c rows) |
| de34391427 | 2026-10-02 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(orchestrator): introduce new orchestrator (#2829) |
| de49d637d4 | 2026-10-10 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(server): use macOS .icns app icons as project icons (#17149) |
| de5324df32 | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(server): accept case-insensitive DPoP authorization |
| de584c4d6d | 2026-10-28 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(opencodex): run Codex on a fresh Child through an OpenCodex Home without a sign-in (#2000) |
| de5ad65c4b | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_21 | goat2_ts_p3_many_agents_perf: TS-only Part 3 #4 S1: a thread with 30 running subagents no longer re-renders it |
| de64c56a44 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_21 | test desktop payload limits and locale plural rules |
| de72286ee5 | 2026-10-08 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | fix(server): Pi discovers optional T3 tools on demand (#17220) |
| de8bdc10fa | 2026-06-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_21 | Add workspace file browser and preview panel (#3087) |
| deb6248dc9 | 2026-12-01 | CODE | REF flock-inherited-description-survives-close #96 |  | coordinator | goat2_lifecycle2: R-L2 S9b: goat2-host update (--archive or --base-url/GOAT2_RELEASE_BASE_URL, checksum before |
| dec09bbdcf | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_21 | credit renningg: list all 159 pull requests and the issue opened on goat-si/goat |
| decd1af581 | 2026-12-03 | CODE | REJECT:inferred without observed platform evidence | priority | coordinator | forge helper: review P3 fix-forward (gate group kill on waitid, document PRIO_PGRP EACCES edge, backlog refs) |
| ded53e5fb8 | 2026-10-26 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(cua): desktop previews show where the agent's cursor is |
| df0bfa6a07 | 2026-10-25 | CODE | REJECT:product-feature |  | goat-si_goat_21 | feat(marketing): rebuild the site for GOAT in English and Korean (#1626) |
| df171cb12b | 2026-11-20 | CODE | COVERED-NOT-CITED service-manager-shell-environment | cluster member, not cited | coordinator | fix(server): discover file managers in desktop sessions |
| df20056da0 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(server): the computer-use lease stream can follow a thread's current control (#1629) (#1661) |
| df25b0606b | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_fork3: P5-K worktree fork: ForkThread with worktree options creates the fork in its own managed worktree |
| df2f5c96f4 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | Expose macOS thermal pressure state |
| df60592490 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(mcp): outside clients with settings:write turn computer use on or off (#1803) |
| df62924a10 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2(screen): API parity, host-only secret fills, rich receipts, and post-action verification (W2-C) |
| df6d2d7ae6 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(grok,mcp): harden dual-slot symlink fail-closed isolation, bridge args guard, and login child reaping (R2) |
| df78114360 | 2026-10-12 | CODE | REJECT:ui-only |  | goat-si_goat_22 | fix(web): sidebar toggle no longer sits under the macOS window buttons (#18193) |
| df951b6d14 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(contracts): the screen target API text fits its 16 KiB result budget again (#3131) |
| df9b4c8621 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2(skills,web): realpath dedupe, Codex/Claude plugins, harness-first ranking & Other Harnesses wall |
| dfab9857b6 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | Revert "ci(probe): run the netns probe's browser file inside bwrap, not for merge" |
| dfb11490fd | 2026-12-05 | CODE | REF tcc-grant-follows-binary-path #97 |  | coordinator | update: a service running from its stable copy of the version is current |
| dfc1938e00 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(desktop): a Pen gateway route names the GOAT socket path |
| dfc7420a3d | 2026-10-29 | CODE | REJECT:windows-only |  | goat-si_goat_22 | fix(screen): app reads name rows, keep window chrome over budget, page, query and read big windows smaller (#2 |
| dfc9425afa | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_hot_w2_catalog: PART_HOT Wave 2 W2-catalog, MCP catalog moved into goat2-host-mcp-catalog |
| dfd21b3f09 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec: macOS CLOEXEC spawn leak slice 1: goat2-engine-api spawn_guard (one process-wide lock for |
| dfd768cb52 | 2026-10-11 | CODE | REJECT:inferred without observed platform evidence | macos-case-insensitive-canonical-paths | coordinator | feat(ssh): let agents browse and start threads on SSH hosts |
| dfdcb88c61 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | Record train 44 disk landing and critical handoff |
| dfeb3dba08 | 2026-12-06 | CODE | REJECT:ui-only |  | goat-si_goat_22 | feat(web): unify approval dock queue, 32px CUA cap, inbox/tray sync & Esc/Cmd+. guards (U1) |
| dff8784aef | 2026-04-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | window controls overlay (windows&linux) (#1969) |
| e0078e92cd | 2026-10-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(server): guard worktree removal for branchless threads and unrecorded default branches (#185) |
| e052b10f2a | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(memory): activate provider import transport and reader runtime |
| e056f0cef2 | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | perf(server): trace files leave out fast routine spans and keep hours of history (#2460) |
| e0596e725a | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(brand): call the app GOAT in visible copy, agent guidance and docs |
| e05fea9e56 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | goat2_backlog_truth: docs-only: Audit 20 P0 and 90 P1 rows, preserve active lane ownership and record open wor |
| e0619b09d8 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_git_sync_pull: git sync item 2: Git Pull --ff-only behind host capability gitPull (off until the wiring  |
| e067472855 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(server): hub device changes ask a thread through an approval handoff (#929) |
| e06aba1c63 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_mobile_settings_uiux: Settings slice F: Thread behavior, Follow-ups, Keyboard and Decision inbox read in |
| e07852bf0b | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | structure/50_lanes: P5-S (macbookpro2) and P5-U (mac-studio) launched after P5-T first merge 1241eeef0a8 |
| e0891fc1b9 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_cua_glibc228_repin: bundle cua-driver on Linux again (CUA_DRIVER_BUNDLE_PLATFORMS / CUA_BUNDLED_OSES inc |
| e08c31e1a1 | 2026-10-10 | CODE | REJECT:ui-only |  | goat-si_goat_22 | fix(web): timeline divider pill shows a pointer, visible hover and focus ring (#15188) |
| e09e156e76 | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | PART1: test on both OSes before merging (lidge lanes on a Mac, OS-facing Mac changes on lidge) |
| e0a36af203 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_p0_cwd_resolve_hang: desk bounce (train 29): git branch recording and the restore idle check resolve fol |
| e0b4f46390 | 2026-08-22 | CODE | REJECT:ui-only |  | goat-si_goat_22 | feat(web): cmd+enter to create thread in background (#7821) |
| e0dbf432f9 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_l1_1550_remote_mark_read: remote thread mark_read routed to the owning machine |
| e0dc21a4a0 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_diff: host checkpoints (P3-D slice 1): per-thread turn refs lifted from v1 checkpointing/* at 916b5ccc1b |
| e0e0bcb115 | 2026-09-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(desktop): preserve browser editing shortcuts (#10621) |
| e0e43c15bf | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | refactor(server): move normalizeChildCommandName to childCommandName.ts |
| e0e6d027ea | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(ssh): explain how to clear an older GOAT server that cannot be verified |
| e0f269d0b5 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_lifecycle2: R-L2 S4+S4b: goat2-host service status/install/restart/uninstall for systemd --user (re-inte |
| e10fda6b05 | 2026-12-07 | CODE | REJECT:windows-only |  | goat-si_goat_22 | Fix Windows Pen process leaks and first-thread provider checks (#4158) |
| e120a8e08a | 2026-12-04 | DUP | DUP | b359c0d36f | patch-id | goat2_lidge_prep_stop: Stop cancels a running workspace preparation |
| e1330771ce | 2026-12-07 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | docs(design): agent attachments and artifacts over Pen 2 (lane AT) |
| e1457e545b | 2026-11-18 | CODE | REF setsid-escapes-process-group-cleanup #96 |  | coordinator | fix(server): stop jobs a Claude CLI moved out of its process group when the session closes |
| e152788a07 | 2026-12-04 | CODE | REJECT:windows-only |  | goat-si_goat_22 | goat2_hot_w2_core: W2-core: the rest of the goat2-host facade moved into goat2-host-core (140 renames, -M90%); |
| e1931b5689 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(server): keep a failed service start out of the current state (#12199) |
| e19decc4b2 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_git_live_refresh: Slice 3 isolated upstream fetch, branchChanges, sourceControlProvider, and automaticGi |
| e1c33dcd33 | 2026-03-07 | CODE | REJECT:inferred without observed platform evidence | fish-path-list-expansion-not-colon-separated | coordinator | Fix Fish shell PATH detection and clean up lint warnings (#323) |
| e1cbb70527 | 2026-09-22 | CODE | REJECT:ui-only |  | goat-si_goat_22 | fix(web): the custom snooze calendar starts the week where the locale does (#12745) |
| e1d116e2ce | 2026-12-01 | CODE | REJECT:windows-only |  | goat-si_goat_22 | goat2_host_ws_sub_generation: goat2_host_ws_sub_generation: lane E fix-forward, a per-subscription generation  |
| e1d2693fe7 | 2026-11-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | refactor(web): move the composer send input type out of useComposerSend.ts |
| e1f80170f1 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(desktop,server): each macOS agent connection runs its own computer use helper, with no driver socket (#13 |
| e204f5a5d3 | 2026-08-15 | CODE | REJECT:inferred without OS reproduction | macos-launchd-c-locale-pbcopy-mojibake | coordinator | fix(desktop): agent shells inherit a UTF-8 locale on macOS (#6236) |
| e21311ba80 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(screen): add pre-dispatch safety guards for table cells, chat sends and paste (#2151) |
| e216de75c8 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_win_mcp_keys: an existing keys store that is not owner-only fails closed, never reset (review R2) |
| e21729e70e | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_antigravity_auth_storage_fixes: Antigravity file-backed auth storage, profile-scoped usage, clean logout |
| e21cf0919c | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | next3 K5: 23:40 ruling quoted; local fix commits; item 3 path:line statements; (g) sentences |
| e22040dfc1 | 2026-09-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(settings): edit any scopable setting as a project override (#10639) |
| e22604bc5b | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | cxc/e-cua-crossos-unify: Wave E Cross-OS CUA Unification R2 (solo rollup=never, modifies .github/workflows/goa |
| e22cccba78 | 2026-12-05 | DUP | DUP | 7ee9b171e7 | patch-id | goat2_pr_host_methods_wire_writes@5839031e2e9 onto train-31 stack (desk conflict resolution: crates/goat2-host |
| e25021af76 | 2026-08-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(packaging): maintain AUR packages in-repo (#4128) |
| e26e55f389 | 2026-07-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(mobile): combined test branch — scroll, back-swipe, thread lists, computer switching (#3687) |
| e29a36bf67 | 2026-12-04 | DUP | DUP | 659b87fef3 | patch-id | goat2_n5_1520_agent_cursor: N5 agent cursor: v1 native macOS agent cursor overlay (helper fd 3 / --overlay-fd, |
| e2cbb34ab0 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(client): a Pen member that changes its Noise key keeps its stored route, updated in place |
| e2d1600d7f | 2026-12-04 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | cua: use direct macOS posix_spawn with atomic child-only fd actions |
| e2e12b5a23 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | chore(computer-use): pin Cua Driver 0.38.0-goat.16 (#2261) |
| e2e1e5b453 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(memory): add bounded sync coordinator and resolution registry |
| e2e64966a4 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(memory): fence generated content and bound local publication |
| e2e95a39d3 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(server): return null for unresolved optional commands (#18871) |
| e2efa04d5a | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_p10_update_hybrid: host updater verifies Ed25519 + ML-DSA-65 over SHA256SUMS (D-2026-12-03-K) |
| e2efe33aa4 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(web,contracts): opt-in blockSensitiveApps toggle (default OFF) & unified portrait Phone mini-popup (C-PHO |
| e3048a0ea7 | 2026-12-05 | CODE | COVERED linux-cgroup-memory-availability | cluster member, not cited | coordinator | goat2_fleet_memory_pressure_os: host memory pressure per OS: macOS kernel pressure level + swap traffic, Linux |
| e30852213e | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | refactor(shared): host process references live in a HostProcess module (#17641) |
| e311fbb48e | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(device): resolve 8 physical iOS pymobiledevice3 11.69.1 async, launch & WS 9022 bugs |
| e340aaeeb9 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(server): meter checkpoint git subprocess attempts (#24218) |
| e34250df46 | 2026-07-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | Add portable mobile app testing guidance (#4165) |
| e35240ecc7 | 2026-12-05 | DUP | DUP | a9691577ca | patch-id | goat2_device_stream_speed: goat2_device_stream_speed: device proxy zero-copy, end-to-end TCP_NODELAY (axum::se |
| e35f2c94d9 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_update_auto_desk: automatic runtime and server updates (S2/S3): each host updates its provider CLIs, Ope |
| e3663fc230 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec slice 1: process-wide spawn lock, ratchet, CUA overlay socket |
| e36c67495a | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(server): storage cleanup no longer deletes a new file that reused a reviewed file's inode (#2038) |
| e36fb93e69 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | ci(nightly): hand off build outputs through staging releases instead of Actions artifacts (#347) |
| e39ca1c6bb | 2026-12-05 | CODE | NEW macos-no-bin-true #88 |  | coordinator | goat2-engine-claude: the probe skills test uses /usr/bin/true (macOS has no /bin/true; provider_skills test wa |
| e3a2fd91a7 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_desktop_permissions: G6 S3a Settings > Permissions (macOS desktop): rows for Accessibility/Screen Record |
| e3a3b350a2 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | goat2_skill_folder: docs-only: goat2-skill/ folder replaces .agents/skills/goat2-fleet + AGENTS.md fleet secti |
| e3aac0b3b5 | 2026-12-04 | DUP | DUP | 3621f4fe4b | patch-id | no-pre-exec carrier R1 P2s: launcher refuses a mapped policy object over MAX rounded to a page; limits fd test |
| e3b1dbf1cc | 2026-12-04 | DUP | DUP | 02f7078624 | patch-id | no-pre-exec: off Linux the sandbox policy is a mode-0 unlinked O_CLOEXEC file, not a pipe (macOS CLOEXEC gap) |
| e3b36fee5e | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_cm_2325_w2j: Code Mode KV store/load/delete, mid-cell notify, macOS Seatbelt default-deny, Windows Chann |
| e3c85ead63 | 2026-09-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | chore(refs): sync Effect and Alchemy references to rc.115 and beta.78 (#12327) |
| e3dd831140 | 2026-10-30 | CODE | REJECT:inferred without observed platform evidence | macos-app-bundled-cli-not-on-path | coordinator | fix(tailscale): find the macOS CLI when tailscale is not on PATH (#2225) |
| e3f1405884 | 2026-06-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | chore: add vendored reference repo subtree sync tooling (#2902) |
| e3f9fc952b | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | Keep legacy Plan detection consistent across host and Pi |
| e3fb17ec5b | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(server): computer use admits apps approved between turns, under a whole-screen grant, or by executable pat |
| e407f9bb09 | 2026-09-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(ci): shard release tests like pull request CI (#13321) |
| e40ac8d192 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(server): screen-run keeps desktop access across a thread's turns (#1864) |
| e424e004b6 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_hot_w0a: PART_HOT Wave 0a: workspace table and layers, 20 empty host crates, goat2-host-kit and goat2-ho |
| e439993d32 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | Deploy apps/marketing from d8edec036bfc445194d1fdf140c0849488ef05f6 |
| e4422eec75 | 2026-09-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(desktop): find linuxbrew node for the WSL backend (#7827) |
| e4453facd5 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_release_gh_fallback: fetch-cua-driver.sh works without gh on PATH |
| e45251776c | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | test(memory): keep provenance behind an explicit projection opt-in (red) |
| e456ba55e1 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(auth): align EA-M3 wire contract 1:1 with goat-cloud, wire forward/login auth, fail closed waitlist & redi |
| e468f32781 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s3_diagnostics: macOS CLOEXEC spawn leak slice 3: goat2-host-diagnostics stray scan ps spa |
| e47bfe4617 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(server): Claude works next to an enterprise managed-mcp.json (#18706) |
| e47d3d74fd | 2026-11-28 | CODE | REJECT:ui-only |  | goat-si_goat_22 | design: Paper board T4 queued messages (1MFK-1); structure: queued-inputs live |
| e4829603ff | 2026-07-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | perf(ci): cut stale runs and redundant setup (#4802) |
| e484821097 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | goat2_ts_p6_voice_offline: docs-only: goat2_ts_p6_voice_offline lane end: per-item verdict table (landed slice |
| e4ac4faf7d | 2026-10-12 | CODE | REJECT:ui-only |  | goat-si_goat_22 | feat(web): GOAT Bot messenger screen (#56) |
| e4b7dd26f0 | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(speech): route live transcription over websocket |
| e4e2a7e653 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(desktop): trim oversized logs in place, no temp files to own, sweep or count (review logcap4-1..3) |
| e4fb9f2ccf | 2026-10-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | test(web): hook-harness tests run in a real browser (#20866) |
| e5018c9191 | 2026-12-07 | CODE | REJECT:reuse is a theoretical risk; observed test covers missed cleanup, not identifier reuse | process-group-id-reuse | coordinator | cxc/w10-claude-codex: bounded stdout framing, lossy UTF-8, probe caps, PGID reuse guard, and Drop detached swe |
| e517612a84 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_computer_use: P3-U G36 grantee + H3 part 2 (engine side): Settings > Permissions names the grantee (the  |
| e534ba8bbc | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_lifecycle2: R-L2 test data: launchctl macOS capture fixture trimmed to placeholders (home paths, SSH_AUT |
| e54fa2c9ac | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(computer-use): agents can select text in macOS app fields; menu bar extras stay out with their reason (#22 |
| e55b695129 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(connections): one Add device → SSH preflight for people and agents (#458) |
| e577b5e7f8 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | docs(computer-use): record the D7 amendment: human input no longer pauses admitted work (#1559) |
| e57b5e0968 | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | lanes: on pen-linux/pen-cc merge from a goat2 worktree whose origin is goat2-relay (no GitHub creds there) |
| e585922e3e | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | Support confined storage measurement on macOS |
| e5a1f5ff65 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | docs: lane doc for runtime update install kinds; GOAT 1 difference: no GOAT-side OpenCodex hold, OpenCodex pla |
| e5a46d6c5d | 2026-09-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(usage): read cursor, opencode, and antigravity history (#10409) |
| e5dd657e11 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_neon_browser_redaction_dialog: fix(desktop,screen,redaction): BD-216-R1/R2 & Booking B0+B1 redaction cas |
| e5eb6265e1 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | docs(chase): record U14 port and verification |
| e60a68c5b6 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat: GOAT names for installed OS identities, helper binaries, telemetry and mobile fonts (#130) |
| e63d5b240f | 2026-02-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | effect cli |
| e6435f5761 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(pen/mobile): reach a host that moved to another allowlisted relay (#4125) |
| e64766c56a | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | ci(release): build macOS desktop on Blacksmith runners again (#22613) |
| e657df43c3 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(server): Antigravity threads stay working while a background command runs, and Stop ends it (#38916) |
| e6585c1c90 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | paper part9: iOS 27 status bar + Dynamic Island on iOS boards, GOAT 1 mobile theme colors, Inbox cards to v1 c |
| e660cab81d | 2026-11-11 | CODE | REJECT:windows-only |  | goat-si_goat_22 | fix(desktop): ship the GOAT Computer Use helper in Windows builds (#2891) |
| e6638842b8 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2(host,usage,diagnostics): add Part 6 health diagnostics, usage ledger v2, Antigravity WAL scanner, and qu |
| e6765094cb | 2026-10-20 | CODE | REJECT:ui-only |  | goat-si_goat_22 | fix(web): show minimap previews as plain text, not raw markdown (#15715) |
| e687457ef1 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | R-L2 S9b: recover uncertain stops and restore stopped services |
| e6951dd04c | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | records(next2-X1): the coordinator's 11:26:34 message verbatim, the comment rule |
| e69e0467bf | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_perf_host_push: push/1 phone push budget, contract + host behind GOAT2_PUSH=1 (off): set_push coalescing |
| e6a109b9f7 | 2026-08-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(server): thread delete no longer fails on already-removed worktrees (#8076) |
| e6abc01788 | 2026-10-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(shared): find versioned JetBrains macOS app bundles (#16246) |
| e6bb44ace8 | 2026-11-09 | CODE | REJECT:windows-only |  | goat-si_goat_22 | fix(ssh): the Windows listener wait and a failed launch's checks end within their deadline (#2772) |
| e6d7a305f7 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | review rules: by risk, max two rounds, P0/P1 only block, v1 question, cross-OS host check, switches for split  |
| e6e7b7011f | 2026-12-05 | DUP | DUP | 08b43f01af | patch-id | goat2_p10_owner_host_deskA: goat2_p10_owner_host: Part 10 owner name + machine name: Pen status carries owner  |
| e6e81828e3 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | Record train 45 critical pressure handoff |
| e6f12b225d | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | build-dev-app: bundle herdr-core hc 0.1.22 (pinned SHA-256, tied to HC_PINNED_VERSION, version-checked in the  |
| e6fb101e78 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | Deploy apps/marketing from 0cc614550e869fa0430466bc3c7b8b04b66af1cc |
| e74d1e7b31 | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | docs(memory): rewrite the WP3 hub sync plan against WP2 and dev |
| e75048fbed | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | records(10.029): catch-up card, triage of 93cbca3fcbd..8a6342e7613, 94-lane split |
| e76e2950c2 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_fork1: P5-K fork: native fork when the engine supports it (Unsupported falls back to portable, Refused a |
| e7768551ca | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_fleet_health_contracts: contract first for provider route health (P1 backlog 2026-12-03: a worker's mode |
| e78a836ed2 | 2026-11-20 | CODE | REJECT:windows-only |  | goat-si_goat_22 | perf(server): launch Windows processes off thread |
| e79ed00c07 | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(assets): admit agent attachment paths against a thread boundary (lane AT) |
| e7fcfc55a9 | 2026-10-25 | CODE | REF tcc-orphan-becomes-responsible-process #97 |  | coordinator | fix(desktop): packaged macOS runs computer use only through its helper (#1618) |
| e800e4ef81 | 2026-12-05 | DUP | DUP | 1efbe4f828 | patch-id | t31 goat2_win_fleet_probe@a2bfd47d00c |
| e816064945 | 2026-09-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(desktop): keep preview keystrokes out of the composer (#11354) |
| e81b4e390a | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_neon_device_stream_renderer_rea: fix(device,web): REA-driven 24kHz HEVC RTP/14B trailer/hvcC/SSRC+35ms r |
| e835d376cf | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_win_store_identity: fail closed on unreadable identity, NTFS-only index fallback, tagged FileId (review  |
| e8376b377f | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_22 | feat(web): side chats as Side 1, Side 2 tabs of the right panel (P3-T, PRD part3/side-chat.md) |
| e837bc48b7 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(desktop): wait for prior backend during update relaunch |
| e86ebf93c6 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(server): wait for the runtime selected by service restart |
| e898afeee1 | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_22 | structure(50_lanes): P3-K launched on juns-macbook-pro, P3-V launched on mac-studio (macbookpro2 disk 1% free) |
| e89cb745dc | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(mobile): add environment-scoped memory management and entry points |
| e8d87689b8 | 2026-10-19 | CODE | REJECT:ui-only |  | goat-si_goat_22 | fix(web): keep macOS Command-arrow navigation at editor boundaries (#22011) |
| e8d97cb294 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | chore: carry reviewed community fixes (#4032, #4027, #3990, #3988) (#4039) |
| e8de9f4b5b | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat: promote a delegated task to a top-level thread |
| e8e6b7c2a7 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_22 | goat2_p6_appearance slice 2: Open VSX theme search in Settings > Appearance |
| e8e78213d8 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | Discover build outputs within verified worktrees |
| e8ed1e7dd6 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fleet updater: dial Pen 2 members through goat2-pen-<name>, report the GOAT 2 desktop app |
| e8f5b4ad5b | 2026-04-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | [codex] Revert stale send spinner fix (#1704) |
| e925fe754e | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | perf(web): ChatComposer compiles with no manual memoization (#20397) |
| e93126f1a2 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | security(mobile): harden external URL scheme allowlist and mobile WebViews (Wave 5 P0-1, P1-6) |
| e93c3e3343 | 2026-12-04 | DOCS | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | no-pre-exec FF: backlog entry: first slice at the desk, follow-ups in lane, macOS CLOEXEC gap per descriptor |
| e941b1efaf | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(hub): managed OpenCodex installs update Home first, then each Child, with probation (#727) |
| e95b57dc26 | 2026-06-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | [codex] Rewrite client connection architecture (#2978) |
| e95d9a9695 | 2026-11-30 | CODE | REJECT:inferred without observed platform evidence | macos-case-insensitive-canonical-paths | coordinator | goat2_files: P3-F: file_io::read_anchored for MCP workspace.read (P5-M): held root, file opened name by name w |
| e97404a5a8 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2(cm-1): separate goat_run from screen redaction, decompose inner calls, preserve screen_run metadata |
| e98625ebc0 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_plan_off_host: goat2-host: Plan mode off by default (owner 2026-12-05): HostOptions::plan_mode_enabled = |
| e9a2998195 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | feat(client): the closed Pen viewer resolves a member through the desktop gateway and discovers members withou |
| e9a5974379 | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | ci(release): build macOS desktop on GitHub macos-26-xlarge runners (#22264) |
| e9ed70c5b9 | 2026-06-25 | CODE | REJECT:inferred mechanism without observed OS evidence | chromium-synthetic-macos-meta-editing-commands | coordinator | [codex] Fix preview automation edge cases (#3561) |
| ea090e43fb | 2026-11-29 | DUP | DUP | 09d595aa99 | patch-id | host projects: review round 2 fixes (a change applied without a durable folder sync returns NotDurable while m |
| ea32bf794e | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_p0_1752: address Opus 5.5 review F1/F3/F4/F7 (deliberate stop, TTL/mesh/on-link caps, refreshMDNS, statu |
| ea5a100a74 | 2026-03-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | Defer release commit+tag to finalize job |
| ea6e6be6d8 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | goat2_mobile_transport_deflake: deflake pathrace TestOpenPathsCancelsBlackholedDirectDialImmediatelyOnRelayWin |
| ea71a19d41 | 2026-09-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_22 | fix(claude): skills picked from the composer now run (#9128) |
| ea73386ed7 | 2026-11-18 | CODE | REJECT:inferred mechanism without observed OS evidence | appimage-update-invalidates-desktop-entry | coordinator | fix(desktop): carry the original AppImage path through an update |
| ea7a374eec | 2026-10-12 | CODE | REJECT:release-ci |  | goat-si_goat_23 | ci(release): stable channel and an opt-in publish gate for goat-releases (#106) |
| ea7c42ea41 | 2026-11-25 | CODE | REJECT:release-ci |  | goat-si_goat_23 | Deploy apps/marketing from 551effee81e992f3f849f13a249a30a55b33e4c6 |
| ea7d46ac10 | 2026-09-26 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(build): validate Linux node-pty prebuilds in Windows artifacts (#13867) |
| ea8abc4fd1 | 2026-12-03 | CODE | REJECT:ui-only |  | goat-si_goat_23 | goat2_cl_0525_clone_slice2: clone UI and host path hardening; APPROVE 90fad83f5f3, preserve explicit allowed-r |
| ea97e8ba31 | 2026-10-17 | CODE | REJECT:test-only |  | goat-si_goat_23 | test(mobile): measure renders on a device (#21001) |
| ea9890871e | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_thread_actions_title_release: P5-T title job leaves the running set in its completion write (P5-K flake: |
| eacdf2c16d | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_p0_host_send_stall_retry: P0: provider retry/silence visible as ThreadCard.providerWait, give-up stops t |
| eace0985e1 | 2026-11-23 | CODE | REJECT:windows-only |  | goat-si_goat_23 | fix(shared): Windows command discovery no longer blocks the event loop (#27391) |
| ead93e65b4 | 2026-11-09 | CODE | NEW bash-redirect-saved-fd-keeps-pipe-open #93 |  | coordinator | test(ssh): deadline and command-count tests pass on macOS (#2781) |
| eae221da8a | 2026-12-05 | DOCS | COVERED glibc-symbol-version-runtime-floor | cluster member, not cited | coordinator | goat2_skill_public: docs-only: public goat2-skill (goat2-dev), private fleet details removed (squash of goat2_ |
| eb014a9e16 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_desktop_fixes: G6 S6 fix-forwards: GOAT 2 tray template from the goat2 bot head (assets/goat2 @4c6fda6a5 |
| eb0d37ef8e | 2026-11-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server,codex): stop orphan goal continuations after wake pause (#3911) |
| eb1085957e | 2026-10-20 | CODE | REJECT:test-only |  | goat-si_goat_23 | test(web): prune low-value tests in apps/web (second pass) (#22591) |
| eb2a806987 | 2026-12-05 | DUP | DUP | 558737599b | patch-id | goat2_pr_host_methods_checkout@04425e8fd7b onto train-31 stack (desk conflict resolution: packages/contracts-r |
| eb2e848eab | 2026-10-20 | CODE | REJECT:product-feature |  | goat-si_goat_23 | feat(notes): hub notes — markdown notes shared by people and agents, with start-work and offline phone drafts  |
| eb5021dbcd | 2026-12-03 | DUP | DUP | 02e830e211 | patch-id | Claude: add independent skill discovery |
| eb51389e4e | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(desktop): keypad shortcuts and Ctrl+wheel zoom the app (#21200) |
| eb733c10f2 | 2026-07-17 | CODE | REJECT:inferred without observed platform evidence | home-override-relocates-login-keychain | coordinator | fix(server): use CLAUDE_CONFIG_DIR instead of HOME for Claude instanc… (#4017) |
| eb7c428a2d | 2026-03-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | Defer proposed plan rendering until expand in ChatView |
| eb8bd62f8b | 2026-12-05 | DUP | DUP | 6255619cc5 | patch-id | goat2_pr_card_state@cda4916a82f onto train-31 stack (desk conflict resolution: goat2-contracts codegen.rs/sett |
| eb8f6f42a5 | 2026-09-13 | CODE | REJECT:release-ci |  | goat-si_goat_23 | ci(release): build, sign, and publish self-contained CLI archives (#11317) |
| ebb1ca0b79 | 2026-10-24 | CODE | REJECT:product-feature |  | goat-si_goat_23 | feat(server): every computer use turn runs behind the stoppable proxy (#1209) |
| ebc91b18d6 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | W3-Watchdog-Work S3b: bot work ledger (maxLanes FIFO, 24h STOPPED_AGAIN, JOINED_NOTE) and watchdog (stalled, s |
| ebcd16a5dc | 2026-12-07 | DUP | DUP | e5018c9191 | patch-id | cxc/w10-claude-codex-framing-and-process-hygiene: Security Wave 10 L44: Claude & Codex bounded JSONL framing + |
| ebd47fabf4 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_23 | goat2_p10_anon_gate: delta-check fixes: a requested sign-out decides under acctSave whether the request still  |
| ebe997981b | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | perf(web): usage provider settings compile with the React Compiler (#20499) |
| ebf51d5f29 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | perf(opencode): stopping an OpenCode server no longer always waits a second |
| ec1bb688f6 | 2026-11-19 | DOCS | REJECT:docs-only |  | goat-si_goat_23 | docs(chase): record U06 iOS gallery verification |
| ec36176e4f | 2026-09-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(web): onboarding wizard now supports light mode (#10432) |
| ec4dfc72d6 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_server_full_archive_desk: server archive carries the full runtime: engine-api process::{current_exe_dir, |
| ec614e0419 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | PERF-P0-01: unload Bekko 180 s after the last embedding; ONNX arena off |
| ec80933ac8 | 2026-10-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(connect): Cloudflare and other VPN addresses no longer show as Tailscale (#17158) |
| ec9357704c | 2026-12-01 | CODE | REJECT:test-only |  | goat-si_goat_23 | goat2_ui_baseline_ref: lane F: test-only, darwin baselines recaptured on mac-studio (single reference Mac, own |
| ecaddd7fd5 | 2026-12-05 | DUP | DUP | 454ccd5577 | patch-id | t31 goat2_runtime_update_ocx_pinned@1a5f3c31452 |
| ecaed89445 | 2026-10-24 | CODE | REJECT:ui-only |  | goat-si_goat_23 | feat(web): the readiness list offers the macOS grant guide for the next permission (#1334) |
| ecb4a1efa4 | 2026-03-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | Add VS Code open support and stabilize chat autoscroll |
| ecec5f0e63 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | Prevent suspended screen promises crossing cells |
| ecfdda5fa8 | 2026-10-05 | CODE | REJECT:refactor |  | goat-si_goat_23 | refactor: layer variables are named layer or layerXyz (#16282) |
| ed052fa4f2 | 2026-12-04 | CODE | REJECT:test-only |  | goat-si_goat_23 | goat2_perf_timeline_layout: TS/CSS perf: P.Frame rail rule's :has() moved onto the rail (was tested on every d |
| ed07a8b948 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_23 | goat2_deskA_t31a_viz_p1_sota: goat2_viz_p1_sota: Part 12 Visualize P1: native chart-json fast path (web SVG +  |
| ed0f7b908b | 2026-10-11 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server): Sol Ultrafast stops vanishing from the Codex model picker (#18200) |
| ed15e7baa5 | 2026-10-22 | CODE | REJECT:product-feature |  | goat-si_goat_23 | feat(server): decision inbox for goatclaw (#700) |
| ed2bdbb278 | 2026-09-04 | CODE | REJECT:product-feature |  | goat-si_goat_23 | feat(desktop): import cookies from Safari (#7262) |
| ed2ca82d80 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(opencode): a tool killed for memory no longer stops every OpenCode thread (#19367) |
| ed354b8339 | 2026-12-07 | CODE | NEW macos-bash32-empty-array-nounset #93 |  | coordinator | fix(ci): make pr-evidence-upload.sh work on macOS bash 3.2 (#4117) |
| ed4734916c | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(screen): name cells refuse unedited input, and observe() follows the Go to Folder window (#2209) |
| ed52a60378 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_23 | goat2_pen2_server: ABI-floor ELF parser accepts SHT_NOBITS sections whose offset lies past EOF (Go's static .n |
| ed531dc218 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix: integration check fixes for the combined bot-cluster dev (#94) |
| ed628283e1 | 2026-12-04 | DUP | DUP | ae18972b82 | patch-id | goat2_hot_1c_projects: PART_HOT Wave 1c, projects moved into goat2-host-projects |
| ed689e7ee8 | 2026-11-07 | DOCS | REJECT:docs-only |  | goat-si_goat_23 | docs: clarify diagnostic export controls |
| ed7463f7db | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s9_memory_timeout: macOS CLOEXEC spawn leak slices 2 + 9 in one squash (carries goat2_spaw |
| edadd36a6a | 2026-11-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | wip(cua): preserve terminal state across queued calls |
| edb0251436 | 2026-12-05 | CODE | REF flock-inherited-description-survives-close #96 |  | coordinator | goat2_spawn_cloexec_s30_lease_test: test-only fix for the goat2 CI flake at goat2-host-worktree lease_registry |
| edb4004bbb | 2026-11-02 | CODE | REJECT:product-feature |  | goat-si_goat_23 | feat(server): update adopted OpenCodex installs and keep Home sync local when ocx fans out (#2414) |
| edb8a34212 | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_23 | goat2_docs_gaps_backlog_1204: docs-only: CU-ENGINE gap row to current CUA wiring, Wave 1c host crate rows real |
| edd35b1923 | 2026-12-03 | CODE | REJECT:test-only |  | goat-si_goat_23 | goat2_n3_cua_permissions_macos_test: cua/permissions macOS test: detect GOAT 2 bundle from disk plist and asse |
| edd9093765 | 2026-12-07 | DOCS | REJECT:docs-only |  | goat-si_goat_23 | devlog: lane R OS side effects and Pen LAN off (#4179) |
| eddbb3a7bc | 2026-10-19 | CODE | REJECT:test-only |  | goat-si_goat_23 | test(server): Grok timeout tests no longer hang under load (#561) |
| ede8231030 | 2026-12-07 | CODE | REJECT:docs-only |  | goat-si_goat_23 | docs(skills): correct browser/CUA built-in skill guidance from Nightly .3 sweep |
| eded60dec5 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_p6_voice_release: goat2_p6_voice_release: release builds ship the speech helper (apps/speech-helper, tra |
| edf1159ff4 | 2026-11-03 | DOCS | REJECT:docs-only |  | goat-si_goat_23 | wip: handoff feat/codex-session-survives-restart from jun's MacBook Pro (uncommitted work + plan docs; do not  |
| ee137b3f18 | 2026-11-12 | CODE | REJECT:release-ci |  | goat-si_goat_23 | Deploy apps/marketing from 55c67b69cf9201e8b1c8f19636535446fdbe5fdb |
| ee18e56f90 | 2026-09-25 | CODE | REJECT:product-feature |  | goat-si_goat_23 | feat(observability): record event loop stalls in the server trace (#13697) |
| ee1d0216a5 | 2026-11-16 | CODE | REJECT:release-ci |  | goat-si_goat_23 | Deploy apps/marketing from 02511156b0578331f88540ad6818d1b1ac332b61 |
| ee204022c5 | 2026-12-01 | CODE | REJECT:test-only |  | goat-si_goat_23 | goat2_pen2: R-A slice 12: relay test mode (PART4 R-A): relaytest -members N fake devices of one signed shared- |
| ee29e35bcf | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_23 | Record overnight pressure lane verdicts, measurements and open work |
| ee2d3f1a5d | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2(raft,fleet,web): wire Raft Pen reconnect, multi-node timings, PeerAccess/drain callers, and Fleet/Safety |
| ee3faba2d9 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_23 | goat2_mobile_transport_roomdial: the phone's account room dials its WebSocket without an idle pool, so a subsc |
| ee61ccc0a9 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | chore(chase): squash U22 authentication, pairing and peer transport |
| ee6e83716d | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | Add model management wire contracts |
| ee724a9f68 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | Move the new Plan tests out of the goat2-host facade src (goat2-host-src-lines ratchet) |
| ee758cc30d | 2026-12-01 | DOCS | REJECT:test-only |  | goat-si_goat_23 | goat2_ui_baselines_topbar: darwin baselines after shared TopBar cc4bac83e6a; recaptured on mac-studio (test-on |
| ee91f18998 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_desktop_permguide_c544: G6 S12 (G36 desktop wiring of C5-44): desktop relay answers show_permission_guid |
| ee92e6d60e | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_contracts_c535: C5-35 keep awake while agents work (G6 S5): HostSettings field default true, person-only |
| eeaac49a9d | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix: update all no longer runs agents twice or loses background work (#19291) |
| eeb8a744cb | 2026-11-29 | DOCS | REJECT:docs-only |  | goat-si_goat_23 | docs(lanes): Part 3, 4, 5 lane briefs + planned lanes in structure/50 (waves, machines, gates; standalone-on-t |
| eec6debc04 | 2026-10-25 | CODE | REJECT:test-only |  | goat-si_goat_23 | test(server): Linux capture hears of a child added while the window tree is listed (#1446) |
| eee6e019d0 | 2026-12-04 | CODE | REJECT:test-only |  | goat-si_goat_23 | goat2_test_git_isolation: tests run git with an isolated config: goat2-host-testkit pre-main constructor drops |
| eee8c6fb2d | 2026-11-14 | DUP | DUP | c3eb6e833e | patch-id | fix(desktop): release AppImage handles on update |
| eefc2a1f27 | 2026-11-09 | CODE | REJECT:windows-only |  | goat-si_goat_23 | fix(ssh): Windows Git Bash hosts connect without timing out and stop leaving scripts behind (#2753) |
| ef07ac1f34 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_p7_bot_screens: stall dock Stop through the run-fenced work_stall_stop behind host_status.botStallStop ( |
| ef2a47aa45 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | Add verified Linux desktop update installer |
| ef2d491c4f | 2026-12-07 | DUP | DUP | 63495601d4 | patch-id | cxc/win-terminal-herdr-named-pipe: Windows Terminal Parity L51 R2: Named Pipes (\.\pipe\herdr-core-*) + generi |
| ef48c2c574 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(clippy): resolve 7 remaining goat2-host-cua clippy errors from 8e2f736ae57 |
| ef4cc28168 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server): replace memory import Python broker with Node snapshots |
| ef4ec2ad4b | 2026-07-31 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server): self-update no longer rolls itself back on restart (#5095) |
| ef508528ac | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_server_full_archive: the server core archive and installers carry everything a headless host needs |
| ef651b901d | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server,desktop): browser tools report why a page failed to load |
| ef656f3dda | 2026-11-15 | CODE | REJECT:test-only |  | goat-si_goat_23 | test(desktop): move the backend configuration test fixtures into a testkit |
| ef7014d851 | 2026-09-01 | CODE | REJECT:inferred mechanism without observed OS evidence | electron-macos-hidden-webview-blank | coordinator | fix(preview): restore recording and macOS rendering after Electron 43 (#9001) |
| ef769893c6 | 2026-10-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix: remote hosts report browser and computer use readiness with the real reason (#2073) |
| efa4d4af62 | 2026-12-06 | CODE | REJECT:product-feature |  | goat-si_goat_23 | feat(updater): enforce hub-first server updates, fix feed-URL 404, and atomically sync goat2-pen |
| efbab1b104 | 2026-02-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | branding v1 |
| efc4416b6d | 2026-10-25 | CODE | REF tcc-orphan-becomes-responsible-process #97 |  | coordinator | fix(desktop): the macOS readiness check reads the driver over stdio, with no socket (#1508) |
| efdda5e521 | 2026-10-21 | CODE | REJECT:inferred without observed platform evidence | macos-git-xcrun-shim-overhead | coordinator | perf(server): skip the macOS xcrun git shim (#22759) |
| eff44be433 | 2026-09-16 | CODE | REJECT:product-feature |  | goat-si_goat_23 | feat(usage): show OpenCode Go, Cursor, and Grok subscription limits (#12115) |
| effabf6b8f | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_23 | goat2_win_codex_npm: goat2_win_codex_npm: on Windows a bare codex resolves only through absolute PATH entries  |
| f006c52ab8 | 2026-12-04 | CODE | REJECT:test-only |  | goat-si_goat_23 | goat2_dv0_device_seam_desk: DV-0: DeviceHost seam with test-support fakes, WebRTC 429 cap prunes lost streams, |
| f00c92cce6 | 2026-11-09 | CODE | REJECT:windows-only |  | goat-si_goat_23 | fix(ssh): every Windows command after the launch listener wait runs bounded (#2773) |
| f0116e44b6 | 2026-06-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(desktop): Include standard Linux AppImage icons for Niri/Noctalia (#2915) |
| f04546609a | 2026-10-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server): restore OpenCode Go limits for Console API keys (#21007) |
| f04a651af5 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(cua): unify bundled helper path, 1x Screen Recording guide gate & preserve structured driver refusal/yield |
| f04ec6137a | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_codex_orphan_turn_desk: codex: engine-started turns never wedge a thread: a goal continuation turn joins |
| f059dfde7b | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | chore(chase): squash U29 SSH launcher, home ownership and install launcher |
| f0676b0c15 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server): require recovery when an interrupted restore encounters another owner |
| f06f579fbb | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | AGENTS.md: worktrees, disk and caches (no .dSYM, fixed build folders, one reused review worktree, free-space p |
| f084d30fb5 | 2026-10-25 | CODE | REJECT:refactor |  | goat-si_goat_23 | refactor: GOAT Connect identifiers, provider labels and private build names follow GOAT (#1628) |
| f0d3cde8fe | 2026-10-28 | DOCS | REJECT:docs-only |  | goat-si_goat_23 | docs(chase): classify upstream f0dd86f164..36d4d711b7 for manual cycle 261028 (#1874) |
| f0d7a58c5b | 2026-11-29 | CODE | NEW macos-fsevents-watch-set-restart #88 |  | coordinator | goat2_files: P3-F fix forward: macOS FSEvents restart after a watch-set change rereads exactly the open, watch |
| f0d82b1a8c | 2026-12-05 | CODE | REJECT:inferred namespace and mount translation without OS reproduction | cgroup-mount-membership-resolution | coordinator | Watch Linux memory pressure events |
| f0e157fa3f | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_23 | goat2_win_core_tests: goat2_win_core_tests: test-only goat2-host-core Windows fixes (File::set_modified aging, |
| f0f16e4f6e | 2026-07-30 | CODE | REJECT:ui-only |  | goat-si_goat_23 | perf(mobile): sends respond instantly, thread opens stop freezing (#4882) |
| f0f3767749 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | Distinguish macOS pressure notification hints |
| f0fb406acf | 2026-08-07 | CODE | REJECT:ui-only |  | goat-si_goat_23 | feat(web): make sidebar artwork theme-aware (#5636) |
| f1134dd943 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_update_auto (train 22 candidate squash) |
| f11d445a28 | 2026-11-12 | CODE | REJECT:release-ci |  | goat-si_goat_23 | Deploy apps/marketing from a126713f08804192301f4f460fc98f991e209295 |
| f1263e338e | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_23 | goat2_p0_run_lifecycle: docs-only: lane doc goat2_p0_run_lifecycle: orphan watchdog DEFERRED as P2 safety net  |
| f129f0590f | 2026-12-06 | DUP | DUP | 066f3f3063 | patch-id | cxc/pen-relay-accountroom-p0-sec: Security Wave 7 P0-1/P1-1/P1-2/P1-3 (Go Relay Fast-Lane): bind ent.NodeID to |
| f136420144 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_fleet_scale_100_tscheap: TS/tooling: apps/web typecheck runs the v1 tsc pass with --max-old-space-size=4 |
| f136d5a755 | 2026-10-21 | CODE | REJECT:refactor |  | goat-si_goat_23 | refactor(web): ChatView's send paths live in useComposerSend (#23062) |
| f138f7d9d6 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(cloud): start-up pruning and goat update read the service unit before deleting a runtime (#3266) |
| f1413afa4f | 2026-12-06 | DUP | DUP | 2665e59c5b | patch-id | cxc/w9-relay-wsticket-binding-and-tunnel-mux: Security/Reliability Wave 9 P1-4/P2-2 (Go+TS Fast-Lane): node-pi |
| f14851757f | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(release): treat bundled Cua Driver as third-party in the payload scan (#738) |
| f15680bd3c | 2026-08-30 | CODE | REJECT:ui-only |  | goat-si_goat_23 | feat(mobile): update tool summaries and chat transitions (#8793) |
| f15cb310df | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server): provider drivers read the host PATH current at each check and launch |
| f194c9661c | 2026-02-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | Monorepo electron init |
| f1a0dcb292 | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server): expand home paths before editor launches |
| f1a5025c5d | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(usage): show zero spend caps in account details |
| f1ad1b6658 | 2026-11-28 | CODE | REJECT:ui-only |  | goat-si_goat_23 | design: re-export Part 1 boards with 40px top bar; v1 timeline rendering; old prototype UI obsolete |
| f1b31ebfd5 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | Wait for remote VCS publications before one-shot edits |
| f1b407c7da | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(desktop): an emptied browser cookie jar imports as empty instead of failing (#34698) |
| f1d4685826 | 2026-11-17 | CODE | REJECT:test-only |  | goat-si_goat_23 | test(web): a folder dropped on the sidebar opens only on this computer (L373) |
| f1e257595d | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_computer_use_driver: P3-U: the Dev app ships the pinned cua-driver (cua-driver-rs-v0.69.0-goat.1, fetch- |
| f2315e15b4 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | Build Debian desktop packages alongside portable archives and gate publication |
| f265c2352e | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2(host): split core/mcp_ops.rs into <1k LOC core/mcp_ops/ submodules (zero behavior change) |
| f26965e2ab | 2026-12-05 | DUP | DUP | 10365f8379 | patch-id | goat2_deflake_vcs_live_status@63542058d96 onto train-31 stack (desk conflict resolution: none; applied cleanly |
| f27a0c2622 | 2026-11-30 | CODE | REJECT:test-only |  | goat-si_goat_23 | feat(engine-codex): Codex running_program / program_status (P9, host check goat2 783a7843763): a session keeps |
| f28368a5a7 | 2026-11-10 | CODE | REJECT:windows-only |  | goat-si_goat_23 | perf(ssh): a Windows host's first probe asks goat.exe once for its manifest, commit, live and compat facts (#2 |
| f2aaf09efe | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | perf(desktop): bound remote editor probes and share PATH lookups |
| f2ccea9af3 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_screen_run: P3-S slice 1b: per-thread screen-cell child process (crates/goat2-screen-cell: rquickjs runn |
| f2ce3009a8 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | repository key on cards: group a remote thread under its project by repository identity |
| f2d5fc91e3 | 2026-08-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(desktop): stop automatic passkey prompts (#7522) |
| f31c0e6424 | 2026-10-19 | CODE | REJECT:test-only |  | goat-si_goat_23 | test(ssh): align package tests with runtime cleanup (#404) |
| f32233ad17 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server,shared): agents never screenshot the whole display (#1323) |
| f3263eb20a | 2026-12-04 | DUP | DUP | 3d36ff956d | patch-id | goat2_p0_fleet_host_down: P0: MachineState::GoatOff for Pen-online unlinked peers whose GOAT host is down (rea |
| f33b060caf | 2026-10-05 | CODE | REJECT:ui-only |  | goat-si_goat_23 | feat(relay,server,web,mobile): opt-in to hold webhooks while offline (#15487) |
| f3467ca2a3 | 2026-11-14 | DUP | DUP | 82b166ddc0 | patch-id | fix(desktop): restore snapshot shortcut after portal restarts |
| f34b9d31b3 | 2026-08-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(web): command-click spaced folder links (#6439) |
| f34d365eef | 2026-10-29 | CODE | NEW apple-silicon-x64-needs-rosetta #94 |  | coordinator | fix(release): nightly launches the macOS app only where its architecture can run (#2106) |
| f353fa86b9 | 2026-10-15 | CODE | REJECT:ui-only |  | goat-si_goat_23 | feat(web): open typed paths and folders from the file picker |
| f35aadbad5 | 2026-11-16 | CODE | REJECT:ui-only |  | goat-si_goat_23 | feat(mobile): GOAT Bot routine rows show their recent runs (#3451) |
| f374e6c8a4 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | chore(computer-use): pin Cua Driver 0.38.0-goat.3 (#1839) |
| f37c512169 | 2026-11-29 | MERGE | REJECT:refactor |  | goat-si_goat_23 | merge goat2_contracts_c52c: Part 5 contracts C5-2a + C5-2b + C5-2c, carrying step 3h-2 inbox contracts. 3h-2:  |
| f39a4d74c2 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_hot_w2_ws_desk: W2-ws: ws router, phone streams, peer router, remote_panel stream, remote_thread, phone_ |
| f3cb7f5095 | 2026-08-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(desktop): prevent quit shortcut spillover (#7397) |
| f3df0f0526 | 2026-10-31 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | wip(cua): observe physical escape in helper |
| f3eedec976 | 2026-11-03 | CODE | REJECT:release-ci |  | goat-si_goat_23 | Deploy apps/marketing from 07e142f6ea2f0edebaecb6e919161d1ab66214e2 |
| f3f0aeb3fc | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_fleet_health_release_key: release: commit the Ed25519 release public key (apps/desktop/resources/release |
| f41e9b5200 | 2026-10-27 | CODE | REJECT:product-feature |  | goat-si_goat_23 | feat(server): align server browser engine, GPU launch flags, and Sec-CH-UA metadata (#1752) |
| f421bd9241 | 2026-11-09 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server): GOAT Bot remembers which machine and thread its SSH chores landed on |
| f425d22b09 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_23 | goat2_mobile_direct_tailscale: Pen contract v1.7: pairing QR v2 carries the machine's private/Tailscale addres |
| f43cca3541 | 2026-10-23 | CODE | REJECT:refactor |  | goat-si_goat_23 | refactor(ssh): move SSH failure diagnostics out of tunnel.ts (#850) |
| f444c409af | 2026-11-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server): the memory guard no longer stops a shared Codex or OpenCode server (#2470) |
| f44cf0a6ec | 2026-12-05 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | Adopt managed worktrees under symlinked ancestors |
| f459165344 | 2026-10-15 | CODE | REJECT:release-ci |  | goat-si_goat_23 | chore(deps): update Expo and Clerk SDKs (#20067) |
| f48a38ef22 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server): only offer claude update for native Claude installs |
| f49e178e78 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2(web): wire Settings > Computer use live toggle & helper permission fields |
| f4b1b3adb3 | 2026-11-29 | CODE | REJECT:ui-only |  | goat-si_goat_23 | feat(web): one GOAT 1 face engine for every bot (owner FACE FINAL, PRD goat2-design b794ff3) |
| f4b65935a9 | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(pen): a registration's last answers survive its close, and a failed forward ends service register (#3111) |
| f4b6c14e5f | 2026-10-12 | CODE | REJECT:ui-only |  | goat-si_goat_23 | feat(web): align the resting composer and shrink primary actions |
| f4c394323d | 2026-07-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | Add background preview capture and picture-in-picture support (#4397) |
| f4d80bc6b4 | 2026-12-04 | CODE | COVERED macos-multithreaded-fork-libsystem-abort | cluster member, not cited | coordinator | goat2_no_pre_exec_shm_macproof: no production Command::pre_exec on the screen cell, sandbox launcher and git c |
| f4d94ea111 | 2026-10-19 | CODE | REJECT:windows-only |  | goat-si_goat_23 | test: Windows dev hosts skip POSIX-only fixtures, and the dev guide covers Git Bash and Playwright (#571) |
| f4da4f3b40 | 2026-07-20 | CODE | COVERED-NOT-CITED macos-temp-path-realpath-alias | cluster member, not cited | coordinator | fix(opencode): resume the OpenCode session on follow-ups instead of starting an empty one (#3617) |
| f4e2bce0ce | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(ssh): bound ownership probes and launch waits |
| f4ed70b4f9 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | cxc/d-web-br-perms-liveview: Wave D Web Browser Wiring (B-P0-1/B-P1-1/5/6/7/9/X-P0-2): non-modal BrowserPermis |
| f4f148eb67 | 2026-10-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(desktop): include Linux package license and app metadata (#16597) |
| f505125345 | 2026-11-17 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | fix(server): the orphan check decides its fail inside the fail's commit |
| f50b9a3fc7 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_chat_media_parity_s4b_host: goat2_chat_media_parity S4b host: guarded outside-repo folder listing and di |
| f523012c5e | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_host_tool_output_blob: tool output kept in blobs (owner P1 2026-12-01): CommandExecution/DynamicTool out |
| f52bc73a30 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_23 | goat2_ts_p6_voice_offline: speech helper: apps/speech-helper runs transcribe-cpp 0.4.1 (as GOAT 1) behind a st |
| f53d9c3a40 | 2026-12-03 | CODE | REJECT:ui-only |  | goat-si_goat_23 | goat2_pr_0525_pr_panel_and_mentions: repository pull-request search and # mentions in the composers (PR slice  |
| f554ce0215 | 2026-11-03 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | wip: handoff feat/desktop-stop-intent from jun's MacBook Pro (uncommitted work + plan docs; do not merge) |
| f55ae1c75e | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_git_sync_textgen_desk: git sync item 3: commit message / feature branch / PR title+body generation porte |
| f57d2bcd94 | 2026-10-17 | MERGE | REJECT:refactor |  | goat-si_goat_24 | Merge pull request #313 from goat-si/codex/lane-correctness |
| f58aeb3bb3 | 2026-12-01 | CODE | REJECT:ui-only |  | goat-si_goat_24 | goat2_browser_sheet: P3-B G32: below 980 px the Browser page shows inside the right panel sheet as in v1 (shee |
| f5908df258 | 2026-11-28 | CODE | REJECT:ui-only |  | goat-si_goat_24 | design: thread-mode boards redrawn from GOAT v1 code (T0 1N65-1, T1 1NEM-1, T4 1OXX-1, T2 1NPV-1, T3 1OE0-1) |
| f5a7651aea | 2026-10-19 | CODE | REJECT:test-only |  | goat-si_goat_24 | test(ssh): prove stalled-link recovery and measure what a reconnect costs (#400) |
| f5b14afbcb | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | Install signed Debian updates through privileged helper |
| f60c6d2355 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | Read counted relay usage from local Pen node |
| f615264140 | 2026-12-05 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | Record landed opt-in hard admission and overnight closeout |
| f61f7f93a5 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server,providers,shared,contracts): bring over upstream T3 server, provider, shared and contract fixes thr |
| f62095c508 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_fleet_health_invite_error: goat2_fleet_health_invite_error: Add a machine over SSH shows Pen's own invit |
| f6222123f8 | 2026-11-29 | CODE | REF flock-inherited-description-survives-close #96 |  | coordinator | goat2_thread_store: store.lock: Store::open waits up to 1 s for a briefly held lock and unlocks explicitly on  |
| f626f3ad3b | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s11_fleet: macOS CLOEXEC spawn leak slice 11: goat2-fleet label probe under spawn_locked,  |
| f62abdb9fd | 2026-12-05 | DUP | DUP | a71375ad7b | patch-id | t31 goat2_win_core_paths@b7f54a95244 |
| f62c7710d7 | 2026-11-27 | CODE | REJECT:ui-only |  | goat-si_goat_24 | fix(web): translate pairing and connection settings (#3983) |
| f634ad1ed7 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s4_terminal: macOS CLOEXEC spawn leak slice 4: goat2-host-terminal start_core (hc server s |
| f6432bc48b | 2026-12-05 | CODE | REJECT:inferred without observed platform evidence | darwin-mode-t-variadic-promotion | coordinator | Fix storage transaction portability on macOS |
| f665457861 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_p10_anon_gate: review r2 P1: a running daemon checks signout.pending every second (a dial failure does n |
| f666b33b84 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): new turns wait for overlapping checkpoint file restores |
| f67827ea20 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): a helper report that arrives during a failed Linux read still wins |
| f67ade672d | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2(host,web,desktop): add appearance sanitizer/MCP, speech PCM relay, and macOS snapshot capture |
| f689e9235c | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_ts_p6_i18n_sweep_s1b: goat2_ts_p6_i18n_sweep S1b: TS-only: composer, chat timeline items, code-cell appr |
| f68eb7f1a0 | 2026-10-18 | CODE | REJECT:test-only |  | goat-si_goat_24 | fix(web): cap browser test pages so goat-ci's EPYC runners stop stalling (#372) |
| f6916aedc9 | 2026-11-09 | CODE | REJECT:windows-only |  | goat-si_goat_24 | perf(ssh): Git Bash SSH scripts start fewer processes and ask goat less often (#2764) |
| f6c04c552c | 2026-09-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat(web): add customizable project icons (#9137) |
| f6cc6bc7e9 | 2026-09-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(mobile): respect word wrap in diffs (#12590) |
| f6ea4376b6 | 2026-11-30 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | lanes: heavy builds/tests run on pen-linux (then lidge); pen-cc VMs take reviews, TS tests and single-crate ch |
| f6f3dc246f | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2(web): bring Settings > General to GOAT 1 parity & add keyword settings search |
| f706802179 | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_neon_s19_sound_modes: P5-N S19 4 notification sound modes parity hardening & unit tests; light check PAS |
| f729e0ebfe | 2026-10-04 | CODE | COVERED-NOT-CITED | runtime directory used for emulator token, not systemd user bus | coordinator | fix(server): recover Linux runtime directory for device hub (#12402) |
| f7306bf3a1 | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): GOAT servers on one machine respect each other's workspace leases (#2114) |
| f738f65120 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_ts_p3_right_sidebar_parity: web: right panel keyboard (Part 3 #5): Cmd+Shift+T reopens the last closed r |
| f73917f1b3 | 2026-12-03 | CODE | REJECT:release-ci |  | goat-si_goat_24 | goat2_n17_1705_release_pipeline: public GOAT 2 cross-platform release pipeline and Stable desktop channel |
| f73f39022e | 2026-11-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): bound desktop session discovery output |
| f7467a2a9e | 2026-11-10 | CODE | REJECT:windows-only |  | goat-si_goat_24 | perf(ssh): a Windows first probe skips the capability start and the second goat.exe hash (#2796) |
| f74894c1a2 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | chore(chase): port 25 upstream web sidebar fixes through 93cbca3fcbd (#3305) |
| f74f24b6d0 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(sandbox,mcp,updater,speech,snapshot,voice): resolve all R1 review findings (F1-F12) |
| f759fdd79b | 2026-11-12 | CODE | REJECT:docs-only |  | goat-si_goat_24 | Deploy apps/marketing from d50b99216d7a391be4ec7e3aaeb48302274d2c37 |
| f768384c91 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | docs(chase): N9b part 2 fix round 2 (N9b2F-P2-1 OmO, P3-1..4, goat#3608), head 5f857339c8 |
| f787de8097 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat: sync provider CLIs across connected hosts (provider × host matrix, per-host install and sign-in, MCP) (# |
| f799fc8d38 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(client): the last shown route goes with its Pen route kept in one save, and a removed route closes its gat |
| f79f37a637 | 2026-10-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): missing agent binaries report launch failure |
| f7ad7f2dca | 2026-10-19 | CODE | REJECT:inferred mechanism without observed OS evidence | appimage-update-loses-scale-arguments | coordinator | fix(desktop): preserve Linux device scale across updates (#14421) |
| f7ae0e5c99 | 2026-12-07 | DUP | DUP | 0c6900b6c5 | patch-id | fix(cua,desktop): DF-704 session_ended self-heal, DF-201-R1 window_id, non-bundled diagnostic & cliShim |
| f7b0e9e6ea | 2026-12-06 | DUP | DUP | 5298a0c43c | patch-id | desktop(updates): raise Ed25519 in-memory verification cap to 1 GiB and fail fast pre-download |
| f7b4a28a3c | 2026-10-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(release): macOS builds drop the camera request Electronʼs template Info.plist carries (#2104) |
| f7b7339916 | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | records(chase): N9b part 3, O23 held out of #3519 (goat#3632) |
| f7bfdea73c | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_p0_store_archive_2: P0-02.4: thread store compacts a hot log over 4 MiB that is mostly superseded checkp |
| f7d20d33f6 | 2026-12-05 | CODE | REJECT:ui-only |  | goat-si_goat_24 | goat2_neon_bot_ux_web_chrome: TS-only web(bot-home): monochrome SVG chrome icons & neutral chips for Sidebar,  |
| f7fa62aaf9 | 2026-04-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | Add shell snapshot queries for orchestration state (#1973) |
| f7fdb4d15a | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(ssh): preserve runtime ownership on contended attach (#445) |
| f80048da1f | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat(desktop): the computer use helper service hosts agent sessions, each with its own driver (#2245) |
| f800504fcd | 2026-11-12 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(goat-bot): routine chips open their routine, sit on its name, and survive long titles (#3052) |
| f80bd18721 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_pm_0845_plan_followups (train 22 candidate squash) |
| f812e3fe01 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | Fix worktree measurement root and list protected ownerless entries |
| f8478a99ef | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(web): the translation catalogs drop 17 entries no source string produces |
| f857b002e3 | 2026-11-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(desktop): installing an update closes SSH port forwards before relaunch |
| f8582e7d96 | 2026-12-06 | DUP | DUP | c74d1eb5e0 | patch-id | fix(projects,forge): harden clone env/stall timeout and bound forge maps |
| f85d5855dd | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec_s27_worktree: macOS CLOEXEC spawn leak slices 20 + 27 in one squash (carries s20_worktree@ |
| f867a86a82 | 2026-11-17 | DUP | DUP | 97037937fd | patch-id | test(memory): the web editor survives the one-minute body expiry and tells it from a forget (#3601) |
| f8776f4200 | 2026-12-05 | MERGE | REJECT:refactor |  | goat-si_goat_24 | desk merge: origin/goat2 13c091f48ad into goat2_w2_settings_mcp_ux@cb4285aad17 (9 locale JSON files: 3-way key |
| f8883d0495 | 2026-02-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | settings page |
| f88ab6809d | 2026-11-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | Deploy apps/marketing from 350d99869a9f88cf75f278dfe802159becb32bc4 |
| f891699fc5 | 2026-12-05 | DUP | DUP | 08c08dddea | patch-id | t31 goat2_win_service_tests@d96acc4079d |
| f8951d2d24 | 2026-10-19 | CODE | REJECT:windows-only |  | goat-si_goat_24 | fix: Windows hosts and servers compare and build paths by Windows rules, and a leftover plain runtime no longe |
| f8a0540f80 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | parity: drive Parts 3-5 scenarios on goat2 - side chats, archive, requests |
| f8b476186a | 2026-10-25 | CODE | REJECT:inferred mechanism without observed OS evidence | electron-node-child-macos-dock-registration | coordinator | fix(server): keep Electron provider children out of the Dock (#1548) |
| f8c3a1897b | 2026-11-17 | CODE | REJECT:release-ci |  | goat-si_goat_24 | ci: loopback-netns fails closed, wraps apps/web browser tests only, and the CI text says so (#3646, #3493) |
| f8d4cd305b | 2026-11-30 | DUP | DUP | be4733ac09 | patch-id | engine(P9): HostEnv live login-shell overlay handle (goat2-engine-api); Codex applies it at spawn and resolves |
| f8f0b07687 | 2026-10-27 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(cua): full access requests admit apps opened after the driver started (#1816) |
| f8f71f2c94 | 2026-10-14 | CODE | REJECT:test-only |  | goat-si_goat_24 | test(memory): cover production bootstrap and hub device propagation |
| f8fbdfa397 | 2026-10-14 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | docs(memory): record WP3 integration decisions (rev 11f) |
| f91c53bfe3 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): reap recorded Linux Claude survivors before recovery |
| f9236b577b | 2026-11-16 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | chore(chase): record the N13a review rulings and the built-app PowerPoint check |
| f932dfe7a3 | 2026-11-18 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | docs(user): closing a Claude session stops the helpers it started |
| f93e4bf68e | 2026-12-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(updater): each automatic-update item stands on its own (Child server, Windows probe, task path and lookup) |
| f94a0d646e | 2026-08-28 | CODE | REJECT:windows-only |  | goat-si_goat_24 | fix(desktop): Cache Runtime locally on WSL Filesystem, dramatically improving launch times  (#5769) |
| f95f4786d0 | 2026-11-15 | CODE | REJECT:refactor |  | goat-si_goat_24 | refactor(scripts): move Linux extra resources out of build-desktop-artifact |
| f9612ae1a1 | 2026-12-04 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | goat2_merge_backlog: docs-only: fleet storage cleanup results, merge backlog, and owner cleanup list (2026-12- |
| f9775d2da0 | 2026-12-06 | CODE | NEW rust-debug-async-future-stack-overflow #93 |  | coordinator | cxc/goal-1click-r5: Feature + Linux 2 MiB Stack-Overflow Unblock (sole CONTRACTS slice): Codex Goal 1-Click +  |
| f98118d033 | 2026-10-18 | CODE | REJECT:inferred mechanism without observed OS evidence | wayland-app-id-icon-theme-lookup | coordinator | fix(desktop): Install Linux theme icons named after the app id (#14471) |
| f981663175 | 2026-10-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat(server): link headless GOAT servers over HTTPS so MCP host tools reach them (#364) |
| f992f31920 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2: add Pen 2 mDNS discovery, host supervisor, CLI service/update, onboarding J1-J5, and notifications/skil |
| f994bf2ad8 | 2026-11-14 | DUP | DUP | a6112c5ff3 | patch-id | test(desktop): avoid late writes from AppImage shim |
| f99e578a0e | 2026-12-06 | CODE | REJECT:release-ci |  | goat-si_goat_24 | goat2_hotfix_fullci_web_mobile_3: CI Full fix: remove unused Google Fonts from apps/web/index.html CSP (RootEr |
| f9a4c2238c | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | Define pull request read contracts |
| f9a4f59930 | 2026-07-18 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | Fix documented task-runner commands (bun run -> vp) (#3965) |
| f9a7e111b9 | 2026-12-05 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | goat2_spawn_cloexec slice 1: baseline includes goat2-host-service auto_update.rs (landed after it, e35f2c94d99 |
| f9d1c65d47 | 2026-09-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | chore: bump vendored GhosttyKit and update terminal integration (#9155) |
| f9dd25914d | 2026-10-20 | CODE | REJECT:test-only |  | goat-si_goat_24 | test: remove the timing races behind recurring CI and release failures (#22523) |
| f9e8236899 | 2026-08-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): release the tunnel when an explicit stop interrupts an update |
| f9f036dcd2 | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_24 | goat2_fix_agent_opened_devices_n22: TS(test-only): replace brittle 6-microtask settle() in agentOpenedDevices. |
| f9f1d8133b | 2026-11-19 | CODE | REJECT:refactor |  | goat-si_goat_24 | refactor(server): move launch types and Git test groups before catch-up |
| f9f5c61be3 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(memory): fence snapshot restoration and bounded read admission |
| f9f78c6efe | 2026-11-13 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(pen): five small fixes from review follow-ups (#3107) |
| fa1184d29e | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): report orphaned managed worktrees (#19749) |
| fa52edfc8c | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(mcp): expose memory object schemas and retain strict decoding |
| fa570fcc4d | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): an update rollback restores -wal and -shm beside the database's real file |
| fa5aa8abab | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | Resolve Debian upgrade dependencies before replacing the installed payload |
| fa7414ef0b | 2026-11-14 | DUP | DUP | e837bc48b7 | patch-id | fix(desktop): wait for prior backend during update relaunch |
| fa83f4fd56 | 2026-10-21 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(fleet): one slow host no longer blanks every host's metrics (#673) |
| fa9356c3a9 | 2026-12-06 | DUP | DUP | f1b31ebfd5 | patch-id | goat2_deflake_vcs_remote_wiring: goat2_deflake_vcs_remote_wiring: test-only: remote_panels remote_subscribe_vc |
| fa9f936ef5 | 2026-10-09 | CODE | REJECT:windows-only |  | goat-si_goat_24 | fix(desktop): sign Windows native addons (#8206) |
| faccdd4ca9 | 2026-06-20 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | [codex] Preserve desktop backend log failures (#3375) |
| fad1c3a5b7 | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | chore(chase): squash U42 terminal attach, input and platform paths (1/3) |
| fae2145fc6 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat(memory): add guarded ephemeral client runtime |
| faec120e7e | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(desktop): one computer use helper service per channel, started once and reused (#2240) |
| faf517dafa | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_ts_desktop_app_update_row: TS-only: Update dialog desktop app row follows the app own updater (up to dat |
| fb1589750a | 2026-11-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(device): honor login shell Android SDK changes |
| fb18b2de16 | 2026-03-19 | CODE | REJECT:ui-only |  | goat-si_goat_24 | fix(web): show text input for adding projects on Linux desktop (#1075) |
| fb237f507f | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): five MCP tool responses report what actually happened (#1079) |
| fb33cefc42 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2(mobile,host): Wave B-1 paired phone /ws + PhoneHello, thread launch, WS adapters, and Android nav/tablet |
| fb47f61768 | 2026-12-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2-host-assets: fix forward review P2/P3 on the Chrome posix_spawn path |
| fb5a9e2c59 | 2026-11-14 | DUP | DUP | bf166efc3e | patch-id | fix(desktop): keep AppImage mounted during server shutdown |
| fb5c352897 | 2026-11-18 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): Antigravity threads stay working while a background command runs, and Stop ends it (#38916) |
| fb5eee528b | 2026-11-17 | CODE | REJECT:ui-only |  | goat-si_goat_24 | fix(web): a redirect whose mode change is refused declines nothing |
| fb670f8412 | 2026-11-29 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(host): admission review round 1: host pressure reads only event-loop stalls (a slow actor handler awaiting |
| fb6ae2ee99 | 2026-11-29 | DUP | DUP | 26d3d62103 | patch-id | feat(host): terminal module over herdr-core (hc) local socket |
| fb705f1c40 | 2026-11-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat(server): refuse screen.app() input aimed at browser pages (#2406) |
| fb7489e5ad | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(web): render Super room conversations with chat Markdown |
| fb85641314 | 2026-11-16 | CODE | REJECT:test-only |  | goat-si_goat_24 | test(server): two terminal history test comments say what the tests check |
| fb8c5e804d | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | desktop(cua): add floating Computer Use Mini-HUD and direct host state feed |
| fb95153388 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_rp_pr_checkout@57f5c086788 onto train-31 stack (desk conflict resolution: apps/web/src/v1/seam/goat2/for |
| fbbe3e3dbf | 2026-10-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat(web): add memory import and settings administration controls |
| fbcc0ca235 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat(web): destination rail with a continuous titlebar line |
| fbe080e842 | 2026-10-24 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat(server): cloud machines a hub creates join it as OpenCodex Children (#1048) |
| fbe205398c | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_24 | goat2_spawn_cloexec slice 1: review R1 P2s (stress children live until every check; shell signals after closin |
| fbe69f01fc | 2026-12-04 | DUP | DUP | 2732d9f3db | patch-id | p1_providers ledger: verdicts for P1-02.6 and P1-02.7 items |
| fbe95afaea | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_p7_bot_screens: TS-only: item 5 stalled work: watchdog/routine user.notified notices are quiet system li |
| fbecb7365e | 2026-07-31 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(desktop): bump Clerk Electron SDK to 0.0.24 and register t3code:// scheme on Linux (#5015) |
| fc118754cd | 2026-11-13 | CODE | REJECT:test-only |  | goat-si_goat_24 | test: five flaky tests stop depending on timing, and a refused popup's failed close is handled (#3138) |
| fc522357f4 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): storage cleanup keeps the runtime a stopped service starts (#3278) |
| fc919ea59e | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | Add bounded read-only storage measurement |
| fcab788163 | 2026-10-19 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(desktop): handle macos command-plus zoom input (#18439) |
| fccec9f097 | 2026-07-31 | CODE | REJECT:release-ci |  | goat-si_goat_24 | fix(ci): capture iPad App Store screenshots in landscape (#5065) |
| fced2bf6fc | 2026-11-07 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(desktop): exclude opposite architecture macOS prebuilds |
| fcedbc5ef2 | 2026-10-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(memory): wake recovery scheduling and verify independent hub replicas |
| fcf21d3154 | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): parallel worktree launches no longer leave all but one branch on its t3/ name (#31662) |
| fcfd6e093d | 2026-10-31 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | perf(screen): macOS screenshots use the driver's model-sized image, sent once per cell (#2294) |
| fd07691888 | 2026-10-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(screen): tabs take screenshots and click a canvas at their [x, y] pixels (#2223) |
| fd14c1fb31 | 2026-10-25 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(desktop): dev:desktop no longer relaunches Electron when output bytes are unchanged (#1611) |
| fd1c95e901 | 2026-10-23 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | refactor(server): memory work queue, outbox and deferred work move into store/ (#839) |
| fd2097fde3 | 2026-11-03 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | wip: handoff feat/agent-memory-guard-macos from jun's MacBook Pro (uncommitted work + plan docs; do not merge) |
| fd30310319 | 2026-11-30 | CODE | REJECT:test-only |  | goat-si_goat_24 | goat2_thread_actions_runner_deadline: goat2-parity runner (test tooling): the end-of-run wait first sees every |
| fd44cc3f99 | 2026-12-04 | DUP | DUP | a4114dafb0 | patch-id | Codex home: red test for GOAT 1 #3261 (.. after a symlink in CODEX_HOME resolved lexically) |
| fd48e2b2be | 2026-11-14 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat(server): GOAT Bot task lookup by id and title search for one bot (#3164) |
| fd4967728b | 2026-12-05 | CODE | REJECT:release-ci |  | goat-si_goat_24 | ci(goat2): add Rust changed-crate PR scoping, draft skipping, hosted fork cache warm, and selective small slic |
| fd509fb59f | 2026-12-05 | CODE | REJECT:test-only |  | goat-si_goat_24 | goat2_p0_cwd_resolve_hang: red: a thread folder that never answers parks the runtime worker in resolve_existin |
| fd5c814120 | 2026-11-19 | CODE | REJECT:test-only |  | goat-si_goat_24 | test(memory): preserve optimistic remembers and backfill pre-activation origins (red) |
| fd6d8a8e17 | 2026-12-05 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_browser_preview_owner_lag: browser cards fail closed on host-side tab ownership + owner-stream lag recov |
| fd7ee2c30a | 2026-10-02 | CODE | REJECT:test-only |  | goat-si_goat_24 | chore(lint): forbid declaring tests inside for loops (#14921) |
| fdabe71fd9 | 2026-11-25 | CODE | REJECT:ui-only |  | goat-si_goat_24 | fix(web): clarify usage period loading (#3909) |
| fdb2c30754 | 2026-12-02 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2(host,desktop,web,thread-store): wire macOS passkey bridge and harden SQLite WAL & zstd recovery bounds |
| fdca15471d | 2026-07-16 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | Add native mobile share target support (#4021) |
| fddf4fc2f1 | 2026-10-25 | CODE | NEW gtk4-atspi-collection-unavailable #91 |  | coordinator | fix(server): Linux private mode reads focus in GTK4 apps, which have no AT-SPI Collection (#1621) |
| fdfb67d1d3 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(providers): bring over upstream T3 provider fixes through 16858030aab (#4007) |
| fdff4ad5b0 | 2026-11-15 | CODE | REJECT:ui-only |  | goat-si_goat_24 | fix(server): a git action that fails partway refreshes the Git panel |
| fe0f1ba610 | 2026-12-06 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | cxc/d-web-cua-remote-cursor: Wave D Web CUA Wiring (C-P0-2/C-P0-1/C-P1-1/C-P1-5/X-P0-1): agent_cursor unified  |
| fe5dd6e184 | 2026-11-30 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2_neon_acp_auth: feat(acp,host): port Grok xAI auth, Antigravity logout/4-mode auth, Unix PTY terminal aut |
| fe866a78a2 | 2026-12-04 | CODE | COVERED macos-nonatomic-cloexec-spawn-race | cluster member, not cited | coordinator | no-pre-exec FF 2/4: the launch status answer is its first line, so a stray holder of the status pipe cannot fa |
| fe8b95194c | 2026-10-26 | CODE | COVERED macos-accessibility-enabled-but-denied-after-update | cluster member, not cited | coordinator | fix(cua): a macOS Accessibility switch that is on but refused shows as stale, with a way to fix it |
| fe93a5dbdd | 2026-10-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): offer one-click provider updates for every install (#15416) |
| fe9b259455 | 2026-10-15 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(desktop): serialize shared connection catalog saves |
| feba980646 | 2026-11-11 | DUP | DUP | 95528400a5 | patch-id | fix(pen): a resumed pen leave keeps the service of a node joined before it decided |
| febea45c13 | 2026-11-29 | CODE | REJECT:refactor |  | goat-si_goat_24 | revert slice 2 inspector from this merge (review P1 on 349925f: the real host still refuses get_turn_item); ke |
| fed08d64fe | 2026-11-07 | CODE | REJECT:inferred mechanism without observed OS evidence | wayland-window-capture-needs-xwayland | coordinator | Deploy apps/marketing from 9fa182eb46d82ca677403a47f2b4eb82db4a0e89 |
| fee10def1a | 2026-08-17 | CODE | REJECT:ui-only |  | goat-si_goat_24 | feat(lint): ban native title tooltips and migrate to styled Tooltip (#7209) |
| fee395c01f | 2026-12-01 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | goat2: land Bridge #3 S1+S2 non-bot core instructions, sender framing, built-in & turn skills (squash of goat2 |
| ff172c4b62 | 2026-10-19 | CODE | REJECT:inferred without observed platform evidence | node-intel-mac-sea | coordinator | feat(ssh): hosts download their GOAT runtime themselves, and the app uploads only when they cannot (#434) |
| ff31a2a62b | 2026-10-22 | CODE | REJECT:release-ci |  | goat-si_goat_24 | fix(mobile): capture folded and unfolded Duo store screenshots (#23849) |
| ff32ed77f7 | 2026-10-21 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | docs: goatclaw hub design on OpenCodex Remote Link (#684) |
| ff397a2952 | 2026-10-05 | CODE | REJECT:refactor |  | goat-si_goat_24 | chore(lint): catch known tags with Effect.catchTags (#16361) |
| ff3b9eb98d | 2026-11-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat(goat-bot): keep memory scoped to each bot (#3804) |
| ff3f9d4502 | 2026-12-04 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | Antigravity background commands: reports and kills end both trackers; an ACK naming no task never holds end_tu |
| ff525478e2 | 2026-10-22 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | fix(server): SSH hosts no longer keep every old 300 MB runtime after desktop updates (#23113) |
| ff5843410d | 2026-09-03 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat(desktop): import from Chrome, Edge, Brave, Vivaldi, Opera, Arc and Firefox (#7260) |
| ff696ca58c | 2026-11-17 | DOCS | REJECT:docs-only |  | goat-si_goat_24 | docs(chase): N9b part 2 item 7, merge of the post-N3 integration head f848a4dcd2, head 19a0127f5b |
| ff873b2ec1 | 2026-10-05 | CODE | REJECT:refactor |  | goat-si_goat_24 | refactor(server): CloudLink keeps only the link lifecycle; pure checks live beside it (#16340) |
| ff93aba61d | 2026-09-01 | CODE | REJECT:ui-only |  | goat-si_goat_24 | feat(web): search individual settings by detail (#8831) |
| ffddf5c34a | 2026-12-03 | CODE | REJECT:inferred without OS reproduction | unix-socket-connect-full-backlog-blocks | coordinator | goat2_n15_probe_nonblocking: make passkey probe_socket_live non-blocking via O_NONBLOCK connect and async spaw |
| fff291aff9 | 2026-11-28 | CODE | REJECT:no-platform-mechanism |  | goat-si_goat_24 | feat(web): thread mode from v1-derived boards (1N65-1 Updating + Activity sidebar, 1NEM-1 timeline + composer, |
| fffc4d95b6 | 2026-12-06 | DUP | DUP | 0c59f649e7 | patch-id | S4-Browser R2 fixes: prevent Electron remote-echo self-revocation (R2-P1-1) and never drop Release on full con |

## Pull requests and issues

Totals: 415 rows; REJECT 245, SEE 130, NEW 24, REF 8, COVERED-NOT-CITED 7, COVERED 1.

| item | state | disposition | case / note | decided-by | title |
|---|---|---|---|---|---|
| pr #4195 | MERGED | REJECT:repo-specific | Archive driver discovery and build-feature configuration. | gh_goat-si_goat_00 | fix(host,browser,speech,terminal): Option A Wave 0 server-archive P0 fixes (macOS CUA, speech-helper auto-disc |
| pr #4170 | MERGED | SEE 356f01d5f9 | REJECT:release-ci | merge commit | ci(release): cross-build win-arm64 host binaries on lidge |
| pr #4168 | MERGED | SEE 75aaee31ee | REJECT:no-platform-mechanism | merge commit | forge: keep the gh discovery tests off a real gh on Linux |
| pr #4161 | MERGED | SEE b4640172b9 | REJECT:release-ci | merge commit | ci(release): cross-build win-x64 and linux-arm64 host binaries on lidge |
| pr #4160 | MERGED | SEE 4c18f97c42 | REF electron-notification-permission-not-os #79 | merge commit | fix(web,permissions): never show Electron's notification permission as the OS answer |
| pr #4157 | MERGED | SEE c6050454ad | REJECT:no-platform-mechanism | merge commit | fix(desktop,updates): automatic restarts wait for the person to be away and never take focus |
| pr #4154 | MERGED | SEE 63e705c130 | REF listen-only-event-tap-prompts-input-monitoring #79 | merge commit | fix(cua,macos): no Input Monitoring prompt from the human-input watcher; first-run findings |
| pr #4152 | MERGED | SEE 7a7400f1c9 | REJECT:ui-only | merge commit | fix(web): Windows and Linux say This PC / This computer and Ctrl, not This Mac and ⌘ |
| pr #4135 | MERGED | SEE 026f8a2d53 | REF tcc-grant-follows-binary-path #79 | merge commit | fix(terminal): keep herdr-core's macOS privacy grant across updates |
| pr #4117 | MERGED | SEE ed354b8339 | NEW macos-bash32-empty-array-nounset #93 | merge commit | ci: make pr-evidence-upload.sh run on macOS bash 3.2 |
| pr #4097 | MERGED | REJECT:product-feature | Project group chat. | gh_goat-si_goat_00 | feat(super-room): add project group chats with bounded agent handoffs |
| pr #4096 | MERGED | SEE b463055f0b | REJECT:refactor | merge commit | feat(cua): ask before switching macOS Spaces |
| pr #4092 | MERGED | REJECT:product-feature | Project group chat. | gh_goat-si_goat_00 | feat(super-room): add project group chats with bounded agent handoffs |
| pr #4089 | MERGED | SEE b463055f0b | REJECT:refactor | merge commit | feat(cua): ask before switching macOS Spaces |
| pr #4064 | CLOSED | REJECT:ui-only | iOS prompt localization. | gh_goat-si_goat_00 | fix(mobile): translate the iOS microphone permission prompt |
| pr #4063 | CLOSED | REJECT:ui-only | Mobile accessibility localization. | gh_goat-si_goat_00 | fix(mobile): translate native navigation accessibility labels |
| pr #4055 | CLOSED | REJECT:ui-only | Notification localization. | gh_goat-si_goat_00 | fix(web): translate slow request notifications |
| pr #4045 | MERGED | SEE 6438f7688a | REJECT:no-platform-mechanism | merge commit | fix(antigravity,acp): settle held prompts, escalate Stop, unblock handoffs, and quarantine session/load replay |
| pr #4030 | CLOSED | REJECT:release-ci | Debian archive size optimization. | gh_goat-si_goat_00 | perf(desktop): shrink arm64 Debian packages with stable tar order |
| pr #4029 | CLOSED | REJECT:release-ci | Debian archive ordering for differential updates. | gh_goat-si_goat_00 | perf(desktop): stabilize amd64 Debian package order for differential downloads |
| pr #4028 | MERGED | REJECT:repo-specific | GOAT focus events trigger excessive resubscriptions and state invalidation. | gh_goat-si_goat_00 | perf(client,web): fix 10-30s multi-env window-focus renderer freeze |
| pr #4027 | CLOSED | REJECT:release-ci | Electron asset packaging for updater efficiency. | gh_goat-si_goat_00 | perf(desktop): reuse fonts and device models in macOS updates |
| pr #4026 | CLOSED | REJECT:repo-specific | Thread history restoration. | gh_goat-si_goat_00 | fix(server): restore settled history before thread snapshots |
| pr #4011 | MERGED | SEE caed8dfb5c | REJECT:no-platform-mechanism | merge commit | perf(server): bound shell-snapshot callers with indexed filters and share repo-wide git metadata across worktr |
| pr #4001 | MERGED | REJECT:repo-specific | Connection and snapshot management. | gh_goat-si_goat_00 | perf(client-runtime): bound concurrent connection setup, cap retained thread snapshots, and cache memory space |
| pr #3963 | MERGED | REJECT:release-ci | Hosted runner timeout. | gh_goat-si_goat_00 | ci: hosted goat-test-server shards get room to finish |
| pr #3961 | CLOSED | REJECT:ui-only | Localized snapshot settings. | gh_goat-si_goat_00 | fix(web): translate snapshot setup and capture status |
| pr #3914 | MERGED | REJECT:repo-specific | Saved SSH host identity catalog. | gh_goat-si_goat_00 | fix(ssh): refuse re-adding a machine that was replaced |
| pr #3877 | CLOSED | REJECT:ui-only | Snapshot settings localization. | gh_goat-si_goat_00 | fix(web): translate screen snapshot settings availability |
| pr #3871 | CLOSED | REJECT:release-ci | Bundle size report. | gh_goat-si_goat_00 | ci(desktop): break down macOS bundle sizes by payload |
| pr #3861 | MERGED | SEE a90f669cd2 | REJECT:no-platform-mechanism | merge commit | perf(desktop): build the macOS computer-use launcher for the target architecture |
| pr #3860 | CLOSED | REJECT:release-ci | Target-specific Swift launcher packaging. | gh_goat-si_goat_00 | perf(desktop): build the macOS computer-use launcher for the target architecture |
| pr #3856 | MERGED | SEE 5e0e21b57a | REJECT:release-ci | merge commit | ci(desktop): summarize macOS release download and bundle sizes |
| pr #3852 | CLOSED | REJECT:release-ci | Release size report. | gh_goat-si_goat_00 | ci(desktop): summarize macOS release download and bundle sizes |
| pr #3851 | CLOSED | REJECT:release-ci | Artifact compression settings. | gh_goat-si_goat_00 | perf(ci): skip outer compression for macOS desktop release artifacts |
| pr #3844 | MERGED | SEE 0e097a3037 | REJECT:no-platform-mechanism | merge commit | perf(desktop): package the macOS Cua Driver for the target architecture |
| pr #3832 | CLOSED | REJECT:release-ci | Thin universal binary in packaging. | gh_goat-si_goat_00 | perf(desktop): package the macOS Cua Driver for the target architecture |
| pr #3829 | MERGED | SEE 50875a6a7a | REJECT:no-platform-mechanism | merge commit | fix(web): Memory search ignores the quarantine filter and its controls are translated |
| pr #3794 | MERGED | SEE d45d3ac76a | REJECT:inferred mechanism without observed OS evidence | merge commit | fix(release): trim SSH runtime fonts from macOS archives on Linux |
| pr #3792 | CLOSED | REJECT:ui-only | Memory search filter behavior. | gh_goat-si_goat_00 | fix(web): disable quarantine filtering during Memory search |
| pr #3570 | MERGED | REJECT:ui-only | Connection refusal copy. | gh_goat-si_goat_00 | fix(goat-bot): the chat says a refused home did not accept this device |
| pr #3552 | MERGED | REJECT:ui-only | Status card refusal copy. | gh_goat-si_goat_00 | fix(web): GOAT Bot's Status card says the computer refused this device instead of offline |
| pr #3494 | MERGED | SEE 5a959c29b7 | REJECT:ui-only | merge commit | fix(mobile): a long routine-run reply can be read in full, and run times survive bad locales, zones and times |
| pr #3471 | MERGED | REJECT:ui-only | Bot roster after refusal. | gh_goat-si_goat_00 | fix(mobile): once a computer refuses this phone or is removed, the Bots roster shows and speaks nothing it rea |
| pr #3459 | MERGED | REJECT:ui-only | Android list spacing. | gh_goat-si_goat_00 | fix(mobile): Android's Bots list ends without room for buttons it does not show |
| pr #3309 | MERGED | REJECT:repo-specific | Disposable machine link policy. | gh_goat-si_goat_00 | fix(server): hub leave and repair refuse a disposable machine's own link |
| pr #3304 | MERGED | REJECT:repo-specific | Detach messages and tests. | gh_goat-si_goat_00 | fix(server): detach texts name what OpenCodex really refuses, and the tests run states it can produce |
| pr #3258 | MERGED | SEE d09e503ef9 | REJECT:product-feature | merge commit | feat: kept-machine route paths refuse a disposable machine, and Hub devices show its class |
| pr #3189 | MERGED | SEE 5c12e43b32 | REJECT:test-only | merge commit | test: four flaky checks wait on what they depend on (ssh ports, tab-limit fence, hold release, Linux smoke) |
| pr #3138 | MERGED | SEE fc118754cd | REJECT:test-only | merge commit | test: five flaky tests stop depending on timing, and a refused popup's failed close is handled |
| pr #3135 | MERGED | REJECT:test-only | Timing races in tests. | gh_goat-si_goat_00 | test(pen): make the full-mesh sync, snapshot generation and relay summary tests independent of timing |
| pr #3132 | MERGED | REJECT:windows-only | Windows sharing violation during replacement. | gh_goat-si_goat_00 | fix(pen): state reads retry a moment when a concurrent replace refuses the open on Windows |
| pr #3113 | MERGED | REJECT:repo-specific | Browser snapshot name parsing. | gh_goat-si_goat_00 | fix(server): stop content-built names in snapshots |
| pr #3110 | MERGED | REJECT:repo-specific | Browser snapshot name parsing. | gh_goat-si_goat_00 | fix(server): stop content-built names in snapshots |
| pr #3108 | MERGED | REJECT:repo-specific | Browser snapshot name parsing. | gh_goat-si_goat_00 | fix(server): keep fields out of snapshot container names |
| pr #3106 | CLOSED | REJECT:repo-specific | Browser snapshot parsing. | gh_goat-si_goat_00 | fix(server): stop field values naming snapshot containers |
| pr #3105 | CLOSED | REJECT:repo-specific | Browser snapshot parsing. | gh_goat-si_goat_00 | fix(server): stop field values naming snapshot containers |
| pr #3104 | MERGED | REJECT:repo-specific | Browser snapshot parsing. | gh_goat-si_goat_00 | fix(server): keep whole lines in snapshot cuts |
| pr #3096 | MERGED | REJECT:repo-specific | Browser snapshot parsing. | gh_goat-si_goat_00 | fix(server): harden interactive snapshot parsing |
| pr #3082 | MERGED | REJECT:repo-specific | Browser snapshot interactive elements. | gh_goat-si_goat_00 | fix(server): keep interactive browser snapshot elements |
| pr #3059 | MERGED | SEE 55c67b69cf | REJECT:inferred mechanism without observed OS evidence | merge commit | fix(cua): recover driver readiness and Linux helper startup |
| pr #3049 | MERGED | SEE 890562dd23 | REJECT:ui-only | merge commit | fix(web): a peek that closes on its own no longer takes focus from the page |
| pr #2962 | MERGED | SEE 4f3b76cddd | REJECT:no-platform-mechanism | merge commit | fix(pen): a resumed pen leave refuses when it cannot check daemon.lock |
| pr #2961 | CLOSED | REJECT:repo-specific | GOAT cleanup ignores lock-check errors. | gh_goat-si_goat_00 | fix(pen): a resumed pen leave refuses when it cannot check daemon.lock |
| pr #2958 | MERGED | REJECT:ui-only | Mobile bot announcement and focus. | gh_goat-si_goat_00 | fix(mobile): GOAT Bot hears each wait once, reads only while active, focuses the New line once shown, and repl |
| pr #2919 | MERGED | SEE 2826021985 | REJECT:inferred without OS reproduction | merge commit | fix(pen): pen down during pen up leaves the node down under systemd and launchd |
| pr #2914 | MERGED | REJECT:repo-specific | Mesh store concurrency. | gh_goat-si_goat_00 | fix(pen): a retired mesh store no longer burns an invite it then refuses to sign |
| pr #2906 | MERGED | REJECT:repo-specific | Thread admission race. | gh_goat-si_goat_00 | fix(server): a start freed after a goal turn is not refused on a stale goal block |
| pr #2876 | MERGED | REJECT:ui-only | Draft focus in web sheet. | gh_goat-si_goat_00 | fix(web): a GOAT Bot draft action in the narrow home sheet leaves focus in the message box |
| pr #2856 | MERGED | REJECT:ui-only | Web panel focus. | gh_goat-si_goat_00 | fix(web): GOAT Bot Home keeps keyboard focus in place |
| pr #2819 | MERGED | SEE a126713f08 | REF systemctl-user-needs-runtime-dir #97 | merge commit | fix(pen): a forward ends with its own machine, systemd from a cloud console, and the guide for Pen Children |
| pr #2781 | MERGED | SEE ead93e65b4 | NEW bash-redirect-saved-fd-keeps-pipe-open #93 | merge commit | test(ssh): deadline and command-count tests pass on macOS |
| pr #2712 | MERGED | REJECT:repo-specific | Notes mutation after refusal. | gh_goat-si_goat_00 | fix(goat-bot): a tidy no longer removes a note whose forget was refused |
| pr #2710 | MERGED | REJECT:repo-specific | Notes refusal messages. | gh_goat-si_goat_00 | fix(goat-bot): a refused notes change still says why when no work starts |
| pr #2631 | MERGED | REJECT:ui-only | Mobile sheet layout. | gh_goat-si_goat_00 | fix(mobile): the GOAT Bot Work sheet leaves room for the list at large text sizes |
| pr #2592 | MERGED | SEE 9fa182eb46 | REJECT:no-platform-mechanism | merge commit | fix(server): Linux computer use names what to install or run, and asks to reopen apps it cannot read |
| pr #2585 | MERGED | REJECT:ui-only | Mobile interface fixes. | gh_goat-si_goat_00 | fix(mobile): Settings search X, new note focus, 44pt pills, thread row icon, GOAT Bot profile order |
| pr #2556 | MERGED | REJECT:ui-only | Mobile and web interface. | gh_goat-si_goat_00 | polish(goat-bot): reachable Bots tab on iOS, clearer task status, focus and empty states |
| pr #2555 | MERGED | SEE b988daff58 | REJECT:no-platform-mechanism | merge commit | feat: worktrees are cleaned up by default, with a snapshot you can restore |
| pr #2544 | MERGED | SEE 07263c8de0 | REJECT:release-ci | merge commit | fix(desktop): macOS x64 and Windows nightly packaging works with prepared server bytecode |
| pr #2509 | MERGED | REJECT:repo-specific | GOAT terminal admission catalog. | gh_goat-si_goat_00 | fix(server): strict full access refuses terminals the app catalog names, at call admission |
| pr #2508 | MERGED | REJECT:repo-specific | Task child grouping and notifications. | gh_goat-si_goat_00 | fix(client): Fleet, the tray and notifications fold remote task children under their parent |
| pr #2502 | MERGED | SEE 989bc24eb7 | REJECT:test-only | merge commit | test(relay): quarantine the Worker rate-limit HTTP test |
| pr #2490 | MERGED | SEE 34855c91f9 | REJECT:product-feature | merge commit | fix(server): full access refuses every common terminal and launch_app URL handoffs |
| pr #2484 | MERGED | REJECT:repo-specific | Shared application snapshots. | gh_goat-si_goat_00 | fix(server): shared shell snapshot data stays read-only for every caller |
| pr #2440 | MERGED | REJECT:repo-specific | Application snapshot request deduplication. | gh_goat-si_goat_00 | perf(server): concurrent shell snapshot loads share one read |
| pr #2433 | MERGED | SEE c7dfe2438d | REJECT:product-feature | merge commit | feat(server): macOS stops an agent that grows past its memory limit |
| pr #2431 | MERGED | REJECT:repo-specific | Application snapshot decoding. | gh_goat-si_goat_00 | perf(server): opt-in shell snapshots skip decoding idle subagents |
| pr #2406 | MERGED | SEE fb705f1c40 | REJECT:no-platform-mechanism | merge commit | feat(server): refuse screen.app() input aimed at browser pages |
| pr #2355 | MERGED | REJECT:repo-specific | Screen cell receipts. | gh_goat-si_goat_00 | fix(screen): refused calls stay refused at cell end, and the cell error names its first failure |
| pr #2352 | MERGED | REJECT:repo-specific | Browser snapshot focus diff. | gh_goat-si_goat_00 | fix(screen): a tab diff no longer lists a row that only lost focus |
| pr #2350 | MERGED | REJECT:repo-specific | Screen element handle serialization. | gh_goat-si_goat_00 | fix(screen): an element handle is never dropped on the way out; a misplaced or hidden one is refused unsent |
| pr #2331 | MERGED | REJECT:product-feature | Screen element handles. | gh_goat-si_goat_00 | feat(screen): agents hold an element across reads with obs.ref(n), refused unsent once stale |
| pr #2294 | MERGED | SEE fcfd6e093d | REJECT:no-platform-mechanism | merge commit | perf(screen): macOS screenshots use the driver's model-sized image, sent once per cell |
| pr #2290 | MERGED | REJECT:repo-specific | Driver response format parsing. | gh_goat-si_goat_00 | fix(screen): read focus restoration notes from the driver text block |
| pr #2257 | MERGED | SEE 57d7debc73 | REJECT:no-platform-mechanism | merge commit | perf(cua): a macOS app input is one driver call, and the proxy times each hop |
| pr #2254 | MERGED | SEE 1cfad2c346 | REJECT:no-platform-mechanism | merge commit | fix(screen): a Linux script's window binds by window_id or the name discover lists |
| pr #2228 | MERGED | REJECT:repo-specific | GOAT control lease and receipt handling. | gh_goat-si_goat_00 | fix(computer-use): a refused read after sent input keeps the input and no longer says nothing was sent |
| pr #2225 | MERGED | SEE e3dd831140 | REJECT:inferred without observed platform evidence | merge commit | fix(tailscale): find the macOS CLI when tailscale is not on PATH |
| pr #2222 | MERGED | SEE e54fa2c9ac | REJECT:no-platform-mechanism | merge commit | fix(computer-use): agents can select text in macOS app fields; menu bar extras stay out with their reason |
| pr #2220 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(screen): tab options, hover selectors, observe timing and refused opens match the cell API |
| pr #2209 | MERGED | SEE ed4734916c | REJECT:no-platform-mechanism | merge commit | fix(screen): name cells refuse unedited input, and observe() follows the Go to Folder window |
| pr #2203 | MERGED | SEE 1422fc2ba5 | REJECT:product-feature | merge commit | feat(server): desktop observations keep focus and selection, selectText and menuBarExtras reach the driver, se |
| pr #2192 | MERGED | SEE dd1728ad55 | REJECT:no-platform-mechanism | merge commit | fix(server): GOAT Bot sessions build their journal from the requester's current scopes |
| pr #2188 | MERGED | SEE 00d8e79078 | REJECT:no-platform-mechanism | merge commit | fix(server): Linux servers check the computer use helper bundle before running it |
| pr #2185 | MERGED | SEE 9eb7f75f66 | REJECT:test-only | merge commit | test: fix Windows, macOS and SSH test failures and the WindowServer init check |
| pr #2181 | MERGED | SEE c0279b45d8 | REJECT:no-platform-mechanism | merge commit | fix(cua): Linux elements show checked, mixed and expanded state instead of selected |
| pr #2180 | MERGED | SEE 73ee2a8b60 | REJECT:no-platform-mechanism | merge commit | fix(scripts): Linux computer use smoke runs again, proves the agent cursor stays out of captures, and runs in  |
| pr #2161 | MERGED | REJECT:product-feature |  | gh_goat-si_goat_01 | fix(screen): refuse screen.menuBarExtras() before dispatch until driver pin and test drag conflicts |
| pr #2142 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(screen): tab observations keep numbered, named elements and retake snapshots during load |
| pr #2106 | MERGED | SEE f34d365eef | NEW apple-silicon-x64-needs-rosetta #94 | merge commit | fix(release): nightly launches the macOS app only where its architecture can run |
| pr #2104 | MERGED | SEE f7b4a28a3c | REJECT:no-platform-mechanism | merge commit | fix(release): macOS builds drop Electron's camera usage description |
| pr #2095 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(screen): desktop input from screen_run reaches the driver, says why when refused, and a refused call frees |
| pr #2070 | MERGED | REJECT:test-only |  | gh_goat-si_goat_01 | fix(test): refuse to run while the repository git config holds a test identity |
| pr #2064 | MERGED | REJECT:product-feature |  | gh_goat-si_goat_01 | feat(preview): clicks report what changed, screen runs keep refs and catch failures, snapshots carry only fail |
| pr #2056 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(preview): a bare snapshot ref clicks, and a target that never appears reports nothing sent |
| pr #2028 | MERGED | REJECT:product-feature |  | gh_goat-si_goat_01 | feat(server): goat_eval composes GOAT calls with a replay-safe journal, opt-in, and agents call common paths w |
| pr #2017 | MERGED | SEE c7a697967a | REJECT:inferred without observed platform evidence | merge commit | fix(desktop): voice input records on macOS and transcribes on the device showing GOAT |
| pr #1919 | MERGED | SEE 1174980f52 | REJECT:no-platform-mechanism | merge commit | perf(server): Linux live previews check password focus in milliseconds, over one AT-SPI connection |
| pr #1918 | MERGED | SEE 11890cd14c | REJECT:inferred without observed platform evidence | merge commit | fix(build): support Linux ARM64 kernels with larger pages (chase 261028 B15) |
| pr #1913 | MERGED | SEE 0c954ba896 | NEW mutter-headless-no-output-gtk-frame-clock #91 | merge commit | fix(server): Linux window screenshots and live previews work on GNOME X11 |
| pr #1871 | MERGED | SEE c6c9655b3d | REJECT:no-platform-mechanism | merge commit | fix(server): a Linux server admits apps approved after computer use started |
| pr #1867 | MERGED | SEE 3a2b1e8036 | REJECT:no-platform-mechanism | merge commit | fix(computer-use): macOS input is read back, key names resolve, and window cursor moves work |
| pr #1861 | MERGED | SEE 4a2d344ffb | REJECT:no-platform-mechanism | merge commit | fix(server): screen-run binds Linux app windows when list_apps exceeds the channel cap |
| pr #1853 | MERGED | SEE 92d624c6e0 | REJECT:ui-only | merge commit | fix(web): macOS system glass shows through the sidebar strip and chat pane |
| pr #1820 | MERGED | SEE 1acd881063 | REJECT:no-platform-mechanism | merge commit | fix(cua): agents get typed macOS Automation refusals naming the app |
| pr #1819 | MERGED | SEE d207275a43 | REJECT:no-platform-mechanism | merge commit | fix(cua): refuse capture file arguments on every desktop |
| pr #1817 | MERGED | SEE 18b09e0f1c | REJECT:no-platform-mechanism | merge commit | fix(cua): refuse unattended computer use while private mode is off |
| pr #1800 | MERGED | SEE 080f579766 | REJECT:product-feature | merge commit | feat(desktop): menu-bar and tray menu, and close to tray on Windows and Linux |
| pr #1798 | MERGED | SEE 4e8565f11f | REJECT:no-platform-mechanism | merge commit | fix(desktop): type macOS helper arguments before C-string conversion |
| pr #1795 | CLOSED | REJECT:no-platform-mechanism | Swift type inference compile defect, not demonstrated OS behavior. | gh_goat-si_goat_01 | fix(desktop): build the macOS helper with typed spawn arguments |
| pr #1789 | MERGED | SEE 8615893f54 | REJECT:docs-only | merge commit | docs(screen): record blocked Ubuntu archive and runtime validation |
| pr #1786 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(server): preview reports small, child-filled and iframe modals and consent bars, and masks cookie values i |
| pr #1776 | MERGED | SEE 1eef03c14b | REJECT:product-feature | merge commit | feat(desktop): Linux deb package goat replaces t3code; executable goat-desktop |
| pr #1768 | MERGED | SEE 4fde7dc38a | REJECT:no-platform-mechanism | merge commit | feat(desktop): ship macOS Liquid Glass behind the System glass setting |
| pr #1761 | MERGED | REJECT:product-feature |  | gh_goat-si_goat_01 | feat(server): wire browser primitives into ServerBrowser, snapshots and preview MCP tools |
| pr #1748 | MERGED | SEE 6ed20dffd0 | REJECT:no-platform-mechanism | merge commit | fix(desktop): skip driver-tagged pointer events and refuse protected Windows surfaces |
| pr #1745 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(server): a server refused by another owner exits with the code that stops desktop restarts |
| pr #1683 | MERGED | SEE d74f0a3d83 | REJECT:no-platform-mechanism | merge commit | fix(server): Linux agent screenshots show only GOAT's own window capture, never the driver's last frame |
| pr #1680 | MERGED | SEE c76f91f58a | REJECT:no-platform-mechanism | merge commit | fix(server): Linux AT-SPI focus events register only while a watch is active |
| pr #1664 | MERGED | SEE 4217d17fcc | REJECT:no-platform-mechanism | merge commit | fix(dev): worktree dev state is private, and dev and tests refuse an unsupported Node |
| pr #1644 | MERGED | SEE 1e504d5e79 | REJECT:no-platform-mechanism | merge commit | fix(server): Linux private mode turns on at the focus change, not the next probe |
| pr #1621 | MERGED | SEE fddf4fc2f1 | NEW gtk4-atspi-collection-unavailable #91 | merge commit | fix(server): Linux private mode reads focus in GTK4 apps, which have no AT-SPI Collection |
| pr #1620 | MERGED | SEE 899293f44f | REJECT:inferred without observed platform evidence | merge commit | fix(server): Linux readiness does not call app controls ready where the driver will not list windows |
| pr #1618 | MERGED | SEE e7fcfc55a9 | REF tcc-orphan-becomes-responsible-process #97 | merge commit | fix(desktop): packaged macOS runs computer use only through its helper |
| pr #1615 | MERGED | SEE 573aa12167 | REJECT:no-platform-mechanism | merge commit | fix(server): a computer use pause no longer refuses the MCP handshake |
| pr #1612 | MERGED | SEE 6314788600 | REJECT:windows-only | merge commit | fix(desktop): settle works for windows with no focused element |
| pr #1608 | MERGED | SEE b4d149fde7 | REJECT:no-platform-mechanism | merge commit | fix(server): Linux private mode reads every app in a gdbus reply |
| pr #1603 | MERGED | SEE 5ed53fecac | REJECT:grant propagation and process caching not independently reproduced | merge commit | fix(desktop): a just-granted macOS permission no longer reads as missing |
| pr #1584 | MERGED | SEE 3399703d07 | NEW linux-display-discovery-crosses-session #91 | merge commit | fix(server): a Linux server given a Wayland session never takes another session's X display |
| pr #1583 | MERGED | SEE 78ef3f63ca | REJECT:no-platform-mechanism | merge commit | fix(server): memory tools refuse missing arguments instead of reporting invalid_output |
| pr #1574 | MERGED | SEE 8a575acfe2 | REJECT:no-platform-mechanism | merge commit | fix(server): standalone and Linux servers check requested apps against a fresh listing |
| pr #1562 | MERGED | SEE 4c2488d038 | REJECT:no-platform-mechanism | merge commit | fix(cua): refuse approval requests for apps the host does not list |
| pr #1555 | MERGED | REJECT:repo-specific | Electron guest compositor behavior, no OS-specific mechanism established. | gh_goat-si_goat_01 | fix(server,web): one agent browser tab gets one card on desktop, which paints, and snapshots no longer stall b |
| pr #1549 | MERGED | SEE b2f37ca576 | REJECT:windows-only | merge commit | fix(server,desktop): Windows refuses computer use with a typed desktop reason |
| pr #1546 | MERGED | SEE 92cd4ae8b9 | REJECT:product-feature | merge commit | feat(server): a Linux server proves computer use setup before the first agent turn |
| pr #1544 | MERGED | SEE 85a2364230 | REJECT:no-platform-mechanism | merge commit | fix(desktop): the Linux dev app starts again; the updater is built only when updates run |
| pr #1539 | MERGED | SEE 5ad0622a37 | REJECT:test-only | merge commit | test(client-runtime): goatBot stamp tests hold in any device locale |
| pr #1535 | MERGED | SEE 1ceb85d88d | REJECT:product-feature | merge commit | feat(desktop): agents can wait for a macOS window to settle |
| pr #1526 | MERGED | SEE 93e580c26e | REJECT:no-platform-mechanism | merge commit | fix(server): a Linux helper that stops answering is no longer shown as authenticated |
| pr #1523 | MERGED | SEE 0d6bddf90f | REJECT:no-platform-mechanism | merge commit | fix(shared): approved Linux apps without a desktop entry are granted by executable |
| pr #1509 | MERGED | SEE 8e94de6bca | REJECT:no-platform-mechanism | merge commit | fix(desktop): the macOS helper never pictures GOAT itself, and states its parent trust boundary |
| pr #1508 | MERGED | SEE efc4416b6d | REF tcc-orphan-becomes-responsible-process #97 | merge commit | fix(desktop): the macOS readiness check reads the driver over stdio, with no socket |
| pr #1507 | MERGED | SEE 8c79b3f375 | REJECT:docs-only | merge commit | docs(internals): mark the macOS physical kill switch as not implemented yet |
| pr #1504 | MERGED | SEE 580bd8593a | REJECT:no-platform-mechanism | merge commit | fix(desktop): the macOS helper reports each mouse press with its own time |
| pr #1494 | MERGED | SEE 57705a1dc3 | REJECT:no-platform-mechanism | merge commit | feat(server): a standalone Linux server runs its computer use helper for readiness and safety signals |
| pr #1460 | MERGED | SEE 9c49abc63c | REF tcc-orphan-becomes-responsible-process #97 | merge commit | feat(desktop): relay macOS agent tools through native pipes |
| pr #1446 | MERGED | SEE eec6debc04 | REJECT:test-only | merge commit | test(server): Linux capture hears of a child added while the window tree is listed |
| pr #1444 | MERGED | SEE 195128a155 | REJECT:product-feature | merge commit | feat(server): a Linux server shows a live picture of its computer use window |
| pr #1430 | MERGED | SEE 81207df58b | REJECT:windows-only | merge commit | fix(server): an approved Linux app keeps its desktop id when list_apps nests its windows |
| pr #1426 | MERGED | SEE 5b224fa82c | REJECT:no-platform-mechanism | merge commit | feat(desktop,server): macOS agent connections detect a person's input and pause computer use |
| pr #1419 | MERGED | SEE 5043d857ce | REJECT:inferred without OS reproduction | merge commit | fix(desktop): universal macOS builds pass lipo preflight and keep per-arch native payloads |
| pr #1414 | MERGED | SEE 005b581150 | REJECT:repeated prompts observed but changing code identity is unverified | merge commit | fix(desktop): an opted-in dev desktop run never opens the keychain, and its launcher is named GOAT |
| pr #1412 | MERGED | SEE 34742d7a61 | REJECT:inferred without observed platform evidence | merge commit | fix(server,desktop,web): say which macOS grant keeps agents from computer use |
| pr #1400 | MERGED | SEE a808fab1c9 | REJECT:inferred mechanism without observed OS evidence | merge commit | fix(server): Linux window screenshots read only the pixmap the app redrew into, watching windows before listin |
| pr #1395 | MERGED | SEE cbfd0b9343 | REJECT:inferred mechanism without observed OS evidence | merge commit | fix(client-runtime): the Linux guide asks for a window before saying AT-SPI is off |
| pr #1393 | MERGED | SEE 95dda82697 | REJECT:repo-specific | merge commit | fix(server): Linux readiness grants AT-SPI only after a real read answered |
| pr #1390 | MERGED | SEE 8e754be1a5 | REJECT:inferred mechanism without observed OS evidence | merge commit | fix(server): a Linux window screenshot waits until the app has redrawn the whole window |
| pr #1377 | MERGED | SEE 7eac14931f | REJECT:ui-only | merge commit | fix(web,mobile): show the Linux computer use setup guide in readiness |
| pr #1372 | MERGED | SEE 3a1ccae701 | REJECT:no-platform-mechanism | merge commit | fix(server): computer use refuses a driver that answers about another display |
| pr #1364 | MERGED | SEE e1f80170f1 | REJECT:no-platform-mechanism | merge commit | feat(desktop,server): each macOS agent connection runs its own computer use helper, with no driver socket |
| pr #1351 | MERGED | SEE 2e99a607fc | REJECT:no-platform-mechanism | merge commit | fix(desktop): bundle the computer use helper on macOS |
| pr #1338 | MERGED | SEE 4a96486d43 | REJECT:no-platform-mechanism | merge commit | feat(desktop): the macOS helper reports a focused secret field while agents control the host |
| pr #1335 | MERGED | SEE 076a6c5c49 | REJECT:inferred capture privacy risk without native reproduction | merge commit | fix(server): Linux window screenshots hold only that window, or are refused |
| pr #1334 | MERGED | SEE ecaed89445 | REJECT:ui-only | merge commit | feat(web): the readiness list offers the macOS grant guide for the next permission |
| pr #1294 | MERGED | SEE 0b3b2c9914 | REJECT:no-platform-mechanism | merge commit | fix(server): Linux helper names the safety signals it does not raise yet, fixes https://github.com/goat-si/goa |
| pr #1276 | MERGED | SEE 6e39a051a6 | REJECT:no-platform-mechanism | merge commit | feat(desktop): guide macOS grants to the computer use helper with a drag panel |
| pr #1270 | MERGED | SEE 43c108e22c | REJECT:no-platform-mechanism | merge commit | feat(desktop): development-only macOS Liquid Glass candidate |
| pr #1269 | MERGED | SEE 74c1c3e519 | REJECT:no-platform-mechanism | merge commit | feat(client-runtime): Linux computer use setup steps from helper readiness |
| pr #1267 | MERGED | SEE 1cf4063129 | REJECT:windows-only | merge commit | feat(desktop): opt-in Windows Mica and desktop glass accessibility fallbacks |
| pr #1260 | MERGED | SEE 24c4a77dfd | REJECT:no-platform-mechanism | merge commit | feat(server): Linux helper reports private mode and human input while watched |
| pr #1253 | MERGED | SEE 142feeb968 | REJECT:no-platform-mechanism | merge commit | fix(desktop): the macOS helper lists apps for the manifest after verifying its driver |
| pr #1234 | MERGED | SEE d5371bafd9 | REJECT:no-platform-mechanism | merge commit | fix(shared): a foreground click that may have pressed is never reported as refused |
| pr #1232 | MERGED | SEE acce1ec0de | REJECT:no-platform-mechanism | merge commit | feat(scripts): build and live-check the Linux computer use helper |
| pr #1220 | MERGED | SEE 170dbb65c6 | REJECT:product-feature | merge commit | feat(server): Linux computer use helper behind the helper protocol |
| pr #1211 | MERGED | SEE 4cc688d041 | REF tcc-orphan-becomes-responsible-process #97 | merge commit | feat(desktop): GOAT Computer Use helper owns computer use permissions on macOS |
| pr #1207 | MERGED | SEE 5e8667842d | REJECT:product-feature | merge commit | feat(contracts): computer use helper protocol and stable macOS element refs |
| pr #1194 | MERGED | REJECT:ui-only |  | gh_goat-si_goat_01 | feat(web): group General settings into focused sections |
| pr #1159 | MERGED | SEE 77daeb20a7 | REJECT:inferred without OS reproduction | merge commit | fix(server): launchd service starts when installed from an SSH session |
| pr #1100 | MERGED | REJECT:repo-specific | Electron guest compositor behavior, no OS-specific mechanism established. | gh_goat-si_goat_01 | fix(preview): snapshots of hidden desktop tabs finish, and time out on the deadline they report |
| pr #1088 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(server): provider add refuses a bad linkTo before saving; diagnosis fixes name goat_call paths |
| pr #1086 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(server): preview snapshot, logs and wait read the agent's own tab while a human drives it |
| pr #1028 | MERGED | REJECT:test-only |  | gh_goat-si_goat_01 | test(ssh): identity repair refuses another user and an unfinished install |
| pr #935 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(cli): one origin credential for goat thread; refuse minting inside threads |
| pr #918 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(server): refuse thread-only tools at the access layer and keep refusal codes |
| pr #913 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(server): goatclaw refusals name the ceiling that refused |
| pr #702 | MERGED | REJECT:test-only |  | gh_goat-si_goat_01 | test(ssh): SSH facts launches get headroom on the shared EPYC host |
| pr #692 | MERGED | REJECT:product-feature |  | gh_goat-si_goat_01 | feat(server): inventory repos and deliver read-only reference snapshots |
| pr #687 | MERGED | REJECT:test-only |  | gh_goat-si_goat_01 | test(provider): record Codex weekly-only usage snapshot |
| pr #683 | MERGED | SEE 9cd69936a7 | REJECT:no-platform-mechanism | merge commit | fix(ssh): SSH runtimes stay reachable, adopt lost ownership, and prune on macOS |
| pr #681 | CLOSED | REJECT:grant propagation and process caching not independently reproduced | macos-tcc-grant-propagation-delay | coordinator | feat(desktop): ask once about computer use and prove macOS grants from inside the driver |
| pr #642 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(memory): import preview, checkpoint accounting, provenance formats, dev-db snapshot and settings writes (b |
| pr #435 | MERGED | SEE 5cfb8cfb9d | REJECT:release-ci | merge commit | ci: run goat-ci on GitHub-hosted ubuntu-24.04 runners |
| pr #390 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(server): queue resume waits during drains, and SSH updates journal their outcome |
| pr #371 | MERGED | NEW playwright-ubuntu-unsupported-distro #90 |  | coordinator | fix(ci): use Playwright's Ubuntu 24.04 build on the 26.04 runners |
| pr #360 | MERGED | SEE 6db8dba6da | REJECT:release-ci | merge commit | fix(release): pass the nightly's macOS signature checks |
| pr #354 | MERGED | SEE cae38193bc | COVERED macos-unix-socket-path-limit | merge commit | fix(test): honor short TMPDIRs on macOS and enable the Windows temp leak guard |
| pr #252 | MERGED | REJECT:product-feature |  | gh_goat-si_goat_01 | feat(files): view PDFs with page navigation, zoom and search |
| pr #250 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(files): saves refuse to overwrite changes made on disk |
| pr #204 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(server): thread launch refuses a model or provider this GOAT lacks before creating the thread |
| pr #147 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(server): refuse to merge or arm auto-merge on a held pull request |
| pr #146 | MERGED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(server): refuse agent launches into a missing folder before creating a thread |
| pr #80 | MERGED | SEE 89b657a534 | REJECT:no-platform-mechanism | merge commit | fix: goat-ci package tests, macOS server tests, and migrate-dev-db source |
| pr #70 | CLOSED | NEW launchagent-sessioncreate-locks-login-keychain #95 |  | coordinator | fix(release): run the Mac release runner where the login keychain is usable |
| issue #4145 | OPEN | REJECT:repo-specific |  | gh_goat-si_goat_01 | GOAT 2 macOS server archive cannot provision its computer-use component |
| issue #4105 | OPEN | NEW macos-dmg-open-does-not-install #90 |  | coordinator | [Bug]: macOS Nightly self-update opens the 0.1.0-nightly.20261206.3 DMG and quits the host without applying th |
| issue #4100 | OPEN | REJECT:product-feature |  | gh_goat-si_goat_01 | dev merge record: Super Room project group chats and bounded agent handoffs (#4097) |
| issue #4099 | OPEN | REJECT:product-feature |  | gh_goat-si_goat_01 | dev merge record: macOS Spaces approval for computer use (#4096) |
| issue #3773 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_01 | [Bug]: Antigravity + Gemini turns fail with 400 'enum[0]: cannot be empty' on memory history tool's includeRef |
| issue #3758 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_01 | Storage Cleanup can delete an edit made while it removes a worktree that has a snapshot |
| issue #3713 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_01 | Remote worktree dispatch to an older host is refused without a reason (remote_refused) |
| issue #3710 | CLOSED | NEW macos-open-over-ssh-inherits-ssh-environment #89 |  | coordinator | Desktop launched over SSH keeps SSH_CONNECTION, so Antigravity refuses to sign in |
| issue #3705 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_01 | A redirect's model change can be refused after its approvals were declined |
| issue #3687 | CLOSED | REJECT:ui-only |  | gh_goat-si_goat_01 | Mobile: a redirect whose permission mode change is refused still declines the pending approval |
| issue #3686 | CLOSED | REJECT:no-platform-mechanism | FSEvents attribution explicitly unproven; observed watcher restarts only. | gh_goat-si_goat_01 | dev: vp run dev restarts its server every few seconds on FSEvents bursts with no file change |
| issue #3671 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_01 | Storage Cleanup: a snapshot misses edits outside a sparse worktree's patterns, and the worktree is then remove |
| issue #3666 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_01 | Start in a new worktree should apply the cleanup snapshot when the old worktree cannot be restored |
| issue #3664 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_01 | Storage Cleanup can clean a worktree that Restore then refuses (cleanup accepts any depth under the worktrees  |
| issue #3635 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_01 | A computer refused through its hub blames the computer, not the hub, and does not say to pair with the hub aga |
| issue #3631 | CLOSED | REJECT:test-only |  | gh_goat-si_goat_01 | Flaky: Pen TestAWallClockJumpPastTheAwakeClockRedialsTheUplinks hangs to the 10m package timeout on Linux |
| issue #3630 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_01 | A foreground GOAT server has no shutdown deadline: a finalizer that never ends keeps it running after SIGTERM |
| issue #3607 | CLOSED | REJECT:ui-only |  | gh_goat-si_goat_01 | mobile(android): TalkBack focus jumps to the top after Back closes an anchored menu that has a title |
| issue #3604 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_01 | Memory editor: a save refused as revision_changed is resent forever, and conflicted/deleted close as success |
| issue #3598 | CLOSED | REJECT:ui-only |  | gh_goat-si_goat_01 | Web: the refused own-server banner hides its pair-again step below 400 px |
| issue #3583 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(client-runtime): a hub that refuses this device before its first node list removes every computer reached  |
| issue #3557 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_01 | fix(mobile): a refused "Create worktree" during a turn leaves the new worktree and branch behind |
| issue #3555 | CLOSED | REJECT:ui-only |  | gh_goat-si_goat_01 | Mobile: GOAT Bot surfaces still say the home is offline after it refused this device |
| issue #3550 | CLOSED | REJECT:ui-only |  | gh_goat-si_goat_01 | GOAT Bot chat banner says the computer is offline after this device was refused (both clients) |
| issue #3532 | CLOSED | REJECT:ui-only |  | gh_goat-si_goat_01 | GOAT Bot Status card says the home is offline after this device was refused (shared diagnostics have no refusa |
| issue #3488 | CLOSED | REJECT:test-only |  | gh_goat-si_goat_01 | flaky: tunnelOwner SIGKILL test hits EADDRINUSE on the CI runner (goat-test-ssh) |
| issue #3479 | CLOSED | NEW macos-swift-sdk-compiler-version-mismatch #88 |  | coordinator | test env: pen-macbookair gate host fails $HOME-git-shim and swiftc/MacOSX27 SDK tests |
| issue #3478 | CLOSED | REJECT:ui-only |  | gh_goat-si_goat_02 | mobile: say why the Bots roster is empty once a computer has refused this phone |
| issue #3472 | CLOSED | REJECT:product-feature |  | gh_goat-si_goat_02 | Hide cached thread messages after the computer refuses access |
| issue #3440 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | Scheduled tasks: the task list read itself is unbounded (rows, snapshots, a logged cause) |
| issue #3439 | CLOSED | REJECT:no-platform-mechanism |  | gh_goat-si_goat_02 | NotesGit.test.ts large-attachment case fails on macOS: newest commit is the note update |
| issue #3395 | CLOSED | NEW localhost-ipv6-only-listener-ipv4-refused #93 |  | coordinator | test-goat-mobile: the pairing script is refused inside a GOAT thread |
| issue #3380 | CLOSED | REF macos-temp-path-realpath-alias #96 |  | coordinator | fx skills tests fail on macOS when TMPDIR is behind a symlink |
| issue #3363 | CLOSED | NEW macos-bash32-xtracefd-unsupported #93 |  | coordinator | runtimeFactsScripts.test.ts fails with macOS /bin/bash 3.2 (BASH_XTRACEFD ignored) |
| issue #3355 | CLOSED | REJECT:no-platform-mechanism |  | gh_goat-si_goat_02 | Migration 026 test fails locally on macOS (options stay a JSON string), passes in CI |
| issue #3353 | CLOSED | REJECT:ui-only |  | gh_goat-si_goat_02 | Opening a thread steals focus from the sidebar search box while typing |
| issue #3345 | CLOSED | REJECT:windows-only |  | gh_goat-si_goat_02 | Flaky: TestServiceRegisterRefusesBadInput hangs 10m on Windows (holder.next never returns) |
| issue #3344 | CLOSED | COVERED keychain-locked-headless | cluster macos-keychain-prompt-blocks-electron-main merged as duplicate | coordinator | Dev desktop app blocks on a keychain prompt in GOAT-managed worktrees despite GOAT_DEV_INSECURE_SECRET_STORAGE |
| issue #3342 | CLOSED | REJECT:ui-only |  | gh_goat-si_goat_02 | GOAT Bot mobile, Android: the Bots list ends with empty room for floating buttons it does not show |
| issue #3248 | CLOSED | REJECT:ui-only |  | gh_goat-si_goat_02 | web: fallback context menu follow-ups after #3245 (focus requests, stranded menus, palette Escape) |
| issue #3239 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | Provider snapshots keep the earlier sign-in state when the host's home or credential variables change |
| issue #3238 | CLOSED | REJECT:no-platform-mechanism |  | gh_goat-si_goat_02 | app.test.ts relative-flag case hangs on macOS (serverCwd fixture start never exits) |
| issue #3161 | CLOSED | REJECT:test-only |  | gh_goat-si_goat_02 | Flaky: Pen relay test harness fails when wrangler dev finds its port in use (trafficRoom.test.ts) |
| issue #3158 | CLOSED | REJECT:no-platform-mechanism |  | gh_goat-si_goat_02 | Flaky: goat-smoke-linux-computer-use fails with "The fixture did not answer in time" |
| issue #3133 | CLOSED | REJECT:test-only |  | gh_goat-si_goat_02 | Flaky: pen daemon TestSnapshotWatchSendsCompleteLinesWhoseGenerationRisesByOnePerChange (a new watcher raised  |
| issue #3087 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | [Bug]: Fleet sync never applies goatclaw policy to a linked host: its approval-required ceiling refuses full-a |
| issue #3067 | CLOSED | REF service-manager-shell-environment #96 |  | coordinator | [Bug]: macOS desktop app reports Claude not found on PATH when launched from Finder/Dock |
| issue #2951 | CLOSED | REJECT:inferred without OS reproduction | macos-ipv6-wildcard-allows-ipv4-rebind | coordinator | test(desktop): popup-lifecycle Electron fixture listens on :: and can lose its port on macOS |
| issue #2927 | CLOSED | REJECT:inferred without OS reproduction | macos-ipv6-wildcard-allows-ipv4-rebind | coordinator | test: loopbackHttpServer regression test cannot catch the old dual-stack binding on Linux |
| issue #2903 | CLOSED | REJECT:test-only |  | gh_goat-si_goat_02 | pen: measure relay memory on arm64 and verify the Noise vectors from TypeScript |
| issue #2864 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | pen: one member can fill the mesh record space so its own revoke is refused |
| issue #2835 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | A goal turn ending clears its stop fence before the goal block, so a waiting start can be claimed and refused |
| issue #2733 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | Codex routed through OpenCodex without an OpenAI login is reported unauthenticated and refuses child tasks |
| issue #2681 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | GOAT Bot tidy still removes a note whose Memory tab forget was refused |
| issue #2679 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | GOAT Bot: a skill proposal answer from the same person's other session is refused for GOAT memory |
| issue #2674 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | GOAT Bot: a 'tidy my notes' task also carried out a note request the server had refused |
| issue #2666 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | [Bug]: macOS host's Tailscale HTTPS port changed on restart (47743 → 443), silently breaking saved host links |
| issue #2660 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | GOAT Bot: keep the notes-change mark on reception replies so refused changes always get a reason |
| issue #2557 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | Worktree restore refuses deleted paths whose name starts with '..' (e.g. '..foo') |
| issue #2468 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | Follow-ups from #2466: SIGKILLed soak driver leaves server running; spawned server inherits full env; mock pee |
| issue #2453 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | Follow-ups from #2451: remote child placement when the parent machine is offline; fleet counts, tray and notif |
| issue #2441 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | Follow-ups from #2440 and #2438: shared snapshot read caveats; process-wide ping set reaches proxy sockets |
| issue #2337 | CLOSED | REF ubuntu-cloud-node-missing-libatomic #96 |  | coordinator | Ship libatomic in the Linux CLI archive once GOAT runners have patchelf |
| issue #2326 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | cua-driver (macOS): windows an input opens are reported only as result text, without window ids |
| issue #2303 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | Browser tab claims: refuse and end claims on blocked hosts once #2276 lands |
| issue #2252 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | screen.app({window_id}) alone cannot bind a macOS window above layer 0 |
| issue #2248 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | screen.app cannot bind discovered Linux window by window ID |
| issue #2247 | CLOSED | NEW debian-gdbus-separate-from-atspi #91 |  | coordinator | Linux computer use: gdbus (libglib2.0-bin) is required but undocumented; readiness blames at-spi2-core; standa |
| issue #2196 | CLOSED | NEW macos-path-max-1024 #89 |  | coordinator | macOS check:changed reproduces #2059 long-path fixture failure at e119ddf9ad |
| issue #2191 | CLOSED | REJECT:windows-only |  | gh_goat-si_goat_02 | Windows CI runs the Linux-only helper bundle tests, which read POSIX permission bits |
| issue #2186 | CLOSED | NEW macos-path-max-1024 #89 |  | coordinator | agentWorkspaceTerminal #2059 test fails on macOS with ENAMETOOLONG |
| issue #2184 | CLOSED | REJECT:test-only |  | gh_goat-si_goat_02 | test(web): SidebarProjectScope browser test cannot find the Search projects combobox on macOS |
| issue #2165 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | GOAT Bot session journals use the requester's scopes from intake, not current ones |
| issue #2164 | CLOSED | NEW macos-path-max-1024 #89 |  | coordinator | test: #2059 long-path cursor test fails on macOS with ENAMETOOLONG |
| issue #2123 | CLOSED | REJECT:windows-only |  | gh_goat-si_goat_02 | Windows: Linux helper manifest test finds no notices/ keys when built on Windows |
| issue #2119 | CLOSED | REJECT:windows-only |  | gh_goat-si_goat_02 | Windows: Linux-only computer use tests hang because their fake X11 and D-Bus servers listen on Unix socket pat |
| issue #2008 | CLOSED | REF tcc-orphan-becomes-responsible-process #97 |  | coordinator | Desktop: give agent and terminal processes their own macOS microphone identity |
| issue #1830 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | preview.snapshot fails on desktop preview tabs: Storage.getCookies not supported |
| issue #1778 | CLOSED | REJECT:product-feature |  | gh_goat-si_goat_02 | Linux desktop identity: app id, D-Bus names, capture helpers (needs real sessions) |
| issue #1777 | CLOSED | REJECT:release-ci |  | gh_goat-si_goat_02 | Verify Linux deb rename (goat replaces t3code) on the next nightly |
| issue #1712 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | Linked host: thread.watch refused with capability_denied on a full-access link |
| issue #1696 | CLOSED | REJECT:inferred without observed platform evidence | macos-ax-subrole-error-is-not-nonsecure | coordinator | macOS private mode fails open when the AX subrole read fails (secure field treated as capturable) |
| issue #1695 | CLOSED | REJECT:focus error and underlying cause unconfirmed | macos-ax-unknown-focus-fails-closed | coordinator | Computer use private mode is switched off; re-enable with a scoped unknown-focus rule |
| issue #1688 | CLOSED | REJECT:repo-specific |  | gh_goat-si_goat_02 | Computer use: driver file-output arguments (screenshot_out_file, image_path) may bypass GOAT capture checks on |
| issue #1684 | CLOSED | REJECT:inferred capture privacy risk without native reproduction | wayland-window-capture-output-crop-exposes-occluders | coordinator | Linux agent screenshots on GNOME/KDE Wayland: reopen once a window-only, current capture can be proven |
| issue #1677 | CLOSED | NEW mutter-locked-session-stale-window-pixels #91 |  | coordinator | Linux agent screenshots can be stale: while the screen is locked, get_window_state returns the last painted fr |
| issue #1668 | CLOSED | NEW mutter-headless-no-output-gtk-frame-clock #91 |  | coordinator | Linux window screenshots are always refused on a GNOME X11 session: the redraw check never completes under Mut |
| issue #1665 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Codex Stop: a rejected interrupt with no terminal notification is still recorded as an interrupted turn |
| issue #1658 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Codex reload guard: per-thread terminal snapshots can miss a terminal started after its thread was queried |
| issue #1653 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | computer use: a full-access run that reuses the control after the old grant was revoked gets foreground refuse |
| issue #1650 | CLOSED | REJECT:inferred mechanism without observed OS evidence | dbus-unknown-header-field-must-be-ignored | coordinator | Linux AT-SPI focus events: register only while watching, and two parser cleanups |
| issue #1638 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Linux private mode: react to AT-SPI focus events instead of waiting for the next 500 ms probe |
| issue #1610 | CLOSED | REJECT:repo-specific | Driver get_screen_size falls back to X11 on GNOME Wayland; dependency-specific unsupported path. | gh_goat-si_goat_03 | Linux native GNOME Wayland: the driver refuses list_windows (no display identity), while readiness says Ready |
| issue #1607 | CLOSED | NEW gtk4-atspi-collection-unavailable #91 |  | coordinator | Linux private mode: GTK4 apps have no AT-SPI Collection, so their focus is always unknown (private) |
| issue #1606 | CLOSED | NEW gdbus-array-type-annotation-first-element #91 |  | coordinator | Linux private mode never clears with more than one accessible app: gdbus reply parser drops all but the first |
| issue #1605 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Cua Driver notices must ship with every helper (Linux too) when switching to the fork |
| issue #1604 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Computer use: a private-mode pause refuses the MCP handshake, so the agent loses its tools for the turn |
| issue #1597 | CLOSED | REJECT:grant propagation and process caching not independently reproduced | macos-tcc-grant-propagation-delay | coordinator | [GCU] macOS permission probe waits briefly before reporting a fresh grant missing |
| issue #1596 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | [GCU] What GOAT takes from Orca's computer use (clean-room comparison) |
| issue #1588 | CLOSED | REJECT:unexpected prompt observed but proposed screencapture cause unconfirmed | macos-screencapture-microphone-tcc-prompt | coordinator | macOS computer use raises a Microphone permission prompt for GOAT Computer Use during a background action |
| issue #1586 | CLOSED | REJECT:duplicate | Duplicate of #1585. | gh_goat-si_goat_03 | cua(macOS): wait_for_window_settle is always unsupported for windows without a focused element (Calculator) |
| issue #1585 | CLOSED | REJECT:product-specific | macos-ax-focused-element-may-be-absent | coordinator | wait_for_window_settle never settles on apps without a focused AX element (Calculator), and its card still say |
| issue #1581 | CLOSED | NEW linux-display-discovery-crosses-session #91 |  | coordinator | Linux: a server that names its Wayland session still discovers another session's X display |
| issue #1564 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Computer use: after Stop, the same thread stays refused with userStoppedSession even after a new approval |
| issue #1561 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Standalone and Linux servers do not check requested apps against a listing (#1536 follow-up) |
| issue #1545 | CLOSED | NEW linux-electron-unpackaged-invalid-updater-version #91 |  | coordinator | Linux desktop dev with mock updates still constructs the updater before the disabled guard |
| issue #1543 | CLOSED | NEW linux-electron-unpackaged-invalid-updater-version #91 |  | coordinator | Linux desktop dev app exits at startup: updater rejects app version "0.0" |
| issue #1542 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Computer use (Linux): Settings cannot prove setup until the first agent turn starts the driver |
| issue #1538 | CLOSED | REJECT:windows-only |  | gh_goat-si_goat_03 | Computer use (Windows): readiness step 4 shows Needs attention right after a successful check, unlike macOS |
| issue #1530 | CLOSED | REJECT:test-only | Locale-sensitive label test. | gh_goat-si_goat_03 | test(client-runtime): goatBot labels test assumes an English locale |
| issue #1520 | CLOSED | REJECT:windows-only |  | gh_goat-si_goat_03 | Computer use (Windows): readiness step 3 never becomes Ready and shows macOS consent copy, so Settings always  |
| issue #1517 | CLOSED | REJECT:windows-only |  | gh_goat-si_goat_03 | Computer use (Windows): no human-input detection for agent connections, so unattended turns stay refused on Wi |
| issue #1514 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Computer use (Linux): Settings keeps 'Helper authenticated' and 'Tools available' Ready while the helper does  |
| issue #1513 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Computer use (Linux): an approved app without a .desktop entry is always refused by the driver manifest |
| issue #1505 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | cua(macOS): the physical Escape kill switch in the design doc is not implemented |
| issue #1501 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | cua: the shared-screen rule refuses move_cursor calls that only move the overlay |
| issue #1500 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | cua: move_cursor with desktop scope and window selectors counts as pointer input although Linux runs it as a w |
| issue #1488 | CLOSED | REJECT:inferred without OS reproduction | macos-event-age-polling-misses-intervening-input | coordinator | cua(macOS helper): input polled as newest age per kind can hide a person's event behind an agent's |
| issue #1486 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | cua: window-scoped move_cursor on macOS hides a person's pointer input as the agent's |
| issue #1480 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | [GCU] Pinned foreground primitives cannot fence native focus restoration against a newer human choice |
| issue #1456 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Linux standalone server: an app approved after computer use started stays outside the driver manifest |
| issue #1442 | CLOSED | NEW gtk4-atspi-collection-unavailable #91 |  | coordinator | Linux: GTK4 apps always count as private because the AT-SPI focus probe needs Collection.GetMatches |
| issue #1428 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Linux: an approved app is refused because nested list_apps windows overwrite its bundle id |
| issue #1399 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | [GCU] macOS: computer use silently not attached when the helper lacks grants; no reason in tile, settings, age |
| issue #1394 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Linux setup guide says AT-SPI is off when no window has been read yet |
| issue #1392 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Linux readiness shows AT-SPI "Access granted" when AT-SPI does not answer |
| issue #1391 | CLOSED | REJECT:duplicate | Duplicate of #1392. | gh_goat-si_goat_03 | Linux readiness shows AT-SPI as granted when AT-SPI does not answer |
| issue #1381 | CLOSED | NEW x11-composite-unpainted-pixmap-foreign-pixels #91 |  | coordinator | Linux window capture: background-None windows can retain other apps' pixels in the Composite pixmap |
| issue #1368 | CLOSED | REJECT:windows-only |  | gh_goat-si_goat_03 | Computer use (Windows): an approved app is still refused as "outside the capability manifest", and the admissi |
| issue #1359 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Computer use (Linux): the #1269 setup steps are never rendered |
| issue #1358 | CLOSED | NEW linux-display-discovery-crosses-session #91 |  | coordinator | Computer use (Linux): a standalone server drove the logged-in desktop instead of its own DISPLAY |
| issue #1354 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Computer use (macOS): the readiness check still runs the driver on a listening socket |
| issue #1346 | CLOSED | COVERED-NOT-CITED kill-hits-one-pid-or-the-whole-tree | cluster member, not cited | coordinator | [GCU] Helper killed with SIGKILL leaves its Cua Driver daemon running (liveness pipe EOF not honored) |
| issue #1340 | CLOSED | COVERED-NOT-CITED macos-nested-code-signing | cluster member, not cited | coordinator | [GCU] Universal macOS builds break the embedded helper seal |
| issue #1328 | CLOSED | REJECT:inferred capture privacy risk without native reproduction | wayland-window-capture-output-crop-exposes-occluders | coordinator | Computer use (Linux): get_window_state can return a crop of the whole Wayland output, with other apps in it |
| issue #1303 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | [GCU] Desktop preview relay: drop agent text cut by Stop/private after the focus probe |
| issue #1298 | CLOSED | REJECT:repeated prompts observed but changing code identity is unverified | macos-keychain-dev-build-prompts-every-start | coordinator | Dev desktop app prompts for the login keychain on every start, blocking automated UI verification |
| issue #1293 | CLOSED | REJECT:release-ci | Conflicting merged shared contract breaks typecheck. | gh_goat-si_goat_03 | [GCU] dev typecheck broken: #1245 and #1220 merged separately (linuxSession.ts:87 TS2741 signals missing) |
| issue #1291 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Project override of Agent device access grants the capability but DeviceService still refuses |
| issue #1290 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | review.findings_record refuses review rounds not created with the review role; task.create's guide never says  |
| issue #1284 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Dev desktop build still presents itself as "T3 Code (Dev)" in macOS keychain prompts |
| issue #1274 | CLOSED | REF pid-reuse-stale-process-identity #96 |  | coordinator | [GCU] macOS helper stop() can signal a reused pid after Foundation reaps the daemon |
| issue #1266 | CLOSED | REJECT:ui-only | Liquid Glass product visual acceptance. | gh_goat-si_goat_03 | macOS native Liquid Glass: promotion gates for the development candidate |
| issue #1261 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | Computer use (Linux): driver does not export checked or expanded element states |
| issue #1243 | CLOSED | COVERED-NOT-CITED | Accessibility discrepancy observed but cause and path identity mismatch unproven | coordinator | [GCU] Accessibility shows GOAT Computer Use ON but the helper reads false (stale entry from an earlier build s |
| issue #1241 | CLOSED | REJECT:repo-specific | GOAT or driver behavior; no independently established OS mechanism. | gh_goat-si_goat_03 | [GCU] macOS: the agents' manifest runs the helper's driver before the helper verifies it |
| issue #1239 | CLOSED | REJECT:grant propagation and process caching not independently reproduced | macos-tcc-grant-propagation-delay | coordinator | [GCU WS13] macOS permission-grant UX for GOAT Computer Use.app |
| issue #1235 | CLOSED | REJECT:product-feature | Secure-field and human-input feature proposal. | gh_goat-si_goat_04 | [GCU] Helpers must report secure-field focus (cuaPrivateMode) and human input (cuaHumanInput) |
| issue #1225 | CLOSED | REJECT:test-only | Missing Xvfb package on one test host; later session-bus failure has undetermined cause. | gh_goat-si_goat_04 | lidge-ai host: Xvfb is not installed for Linux computer use live checks |
| issue #1224 | CLOSED | REJECT:release-ci | Helper signing proposal. | gh_goat-si_goat_04 | Proposal: build, sign and verify the Linux computer use helper in CI |
| issue #1223 | CLOSED | REJECT:repo-specific | Helper integration missing. | gh_goat-si_goat_04 | Computer use (Linux): servers should launch goat-computer-use instead of cua-driver |
| issue #1221 | CLOSED | REJECT:driver-specific overlay exclusion failure | x11-cursor-overlay-captured-in-screenshot | coordinator | Computer use (Linux): Cua Driver's agent cursor overlay is captured into window screenshots |
| issue #1208 | CLOSED | REF tcc-orphan-becomes-responsible-process #97 |  | coordinator | [GCU] Provider processes inherit GOAT.app TCC grants (Screen Recording, Accessibility) |
| issue #1204 | CLOSED | COVERED-NOT-CITED keychain-locked-headless | cluster member, not cited | coordinator | [GCU] Live TCC verification of the signed helper needs Jun: grant Accessibility/Screen Recording to the dev he |
| issue #1195 | CLOSED | REJECT:docs-only | Application setting prerequisite. | gh_goat-si_goat_04 | test-goat-mobile skill omits the Agent device access prerequisite (device.list refused) |
| issue #1176 | CLOSED | REJECT:repo-specific | Desktop artifact omits required payload. | gh_goat-si_goat_04 | [GCU] macOS desktop artifact copies only cua-driver, but the release manifest requires cua-cursor-theme |
| issue #1175 | CLOSED | REJECT:ui-only | Missing usage descriptions affect prompt text; inferred. | gh_goat-si_goat_04 | [GCU] macOS Info.plist lacks NSAccessibilityUsageDescription / NSAppleEventsUsageDescription for computer use |
| issue #1174 | CLOSED | REF tcc-orphan-becomes-responsible-process #97 |  | coordinator | [GCU] Standalone server spawns cua-driver with --embedded --host-bundle-id si.goat.server from a non-.app pare |
| issue #1162 | CLOSED | REJECT:product-feature | Trust and update qualification requirements, no demonstrated failure. | gh_goat-si_goat_04 | [GCU] Qualify helper identity, IPC trust and TCC revocation across updates |
| issue #1146 | CLOSED | REJECT:repo-specific | Vendor refusal misreported. | gh_goat-si_goat_04 | [GCU] Codex computer use refuses the Aside window but reports it as 'stopped by the user' |
| issue #1138 | CLOSED | REJECT:product-feature | Linux helper workstream. | gh_goat-si_goat_04 | [GCU WS10] Linux helper (AT-SPI / X11 / Wayland portal) behind the common interface |
| issue #1131 | CLOSED | REJECT:release-ci | Helper packaging workstream. | gh_goat-si_goat_04 | [GCU WS4] Helper packaging: signing, notarization, auto-update, third-party notices |
| issue #1129 | CLOSED | REJECT:product-feature | Helper implementation workstream. | gh_goat-si_goat_04 | [GCU WS3] macOS helper core: GOAT Computer Use.app (bundle/TCC identity, authenticated IPC, capture, AX snapsh |
| issue #1084 | CLOSED | REJECT:repo-specific | Snapshot timeout mechanism unresolved. | gh_goat-si_goat_04 | fix(server): preview snapshot times out on a caller-owned tab and reports the wrong deadline |
| issue #1005 | CLOSED | REJECT:repo-specific | Versioned memory snapshot compatibility. | gh_goat-si_goat_04 | memoryContext "more memories" notice names tools that leave the listing; changing it needs a versioned snapsho |
| issue #982 | CLOSED | REJECT:repo-specific | Application tab control gating. | gh_goat-si_goat_04 | fix(server): preview snapshot, logs and wait refuse the agent's own tab while a human drives it |
| issue #947 | CLOSED | REJECT:repo-specific | Application bridge protocol migration. | gh_goat-si_goat_04 | HTML render bridge still writes t3/notifications/* until clients read goat/ |
| issue #919 | CLOSED | REJECT:test-only | Linux fixture failure with unknown platform cause. | gh_goat-si_goat_04 | server.memoryImportGraph.test.ts: omo-memory-core-beta63 import fails with source_unreadable on Linux aarch64 |
| issue #864 | CLOSED | REJECT:repo-specific | Stale remote model catalog. | gh_goat-si_goat_04 | Remote launch refuses a model the host's Codex now offers until provider diagnose refreshes it |
| issue #855 | CLOSED | REJECT:repo-specific | Incorrect permission ceiling message. | gh_goat-si_goat_04 | goatclaw: a capability refusal names the stored profile, not the ceiling that refused |
| issue #786 | CLOSED | REJECT:repo-specific | Remote permission ceiling mismatch. | gh_goat-si_goat_04 | goatclaw: goat_thread_send refuses a remote thread that goat_ssh_thread_launch just accepted (different ceilin |
| issue #656 | CLOSED | NEW macos-lsof-missing-from-path #90 |  | coordinator | SSH runtime upgrade strands a macOS host: launcher can't find lsof when login PATH lacks /usr/sbin ("needs /pr |
| issue #646 | CLOSED | REJECT:repo-specific | Electron migration materializes oversized IndexedDB data in memory; not an OS-specific mechanism. | gh_goat-si_goat_04 | Desktop crash loop on launch: V8 OOM in main during renderer-origin migration (#127) with large legacy t3code  |
| issue #623 | CLOSED | COVERED-NOT-CITED | manual migration checks planned, no observation of account mismatch | coordinator | Manual checks left for #110/#111: signed macOS upgrade, Linux GNOME Keyring, Windows links |
| issue #622 | CLOSED | REJECT:ui-only | Older server setting toggle display. | gh_goat-si_goat_04 | Automatic server updates toggle snaps back on servers older than #499 |
| issue #617 | CLOSED | REF zombie-signal-zero-process-alive #96 |  | coordinator | SSH runtime replacement leaves a host with no server when the old server becomes a zombie (containers without  |
| issue #614 | CLOSED | NEW macos-electron-safestorage-keychain-account-name #95 |  | coordinator | desktop: safeStorage key migration never finds the old Keychain key, so upgrades from pre-#127 builds lose sav |
| issue #585 | CLOSED | REJECT:test-only | Real-clock timeout under test load. | gh_goat-si_goat_04 | flaky(server): CloudMachineService.ensureReady 'expired snapshot and readiness timeout' hits the 120 s test ti |
| issue #556 | CLOSED | REJECT:repo-specific | Filtered SQLite copy violates foreign keys across platforms. | gh_goat-si_goat_04 | migrate-dev-db: snapshot fails with FOREIGN KEY constraint failed on a large live database |
| issue #527 | CLOSED | REJECT:repo-specific | Repository pre-push guard policy. | gh_goat-si_goat_04 | pre-push workflow guard refuses every push from dev: close-outside-prs.yml is active by design |
| issue #524 | CLOSED | NEW macos-fsevents-startup-race #88 |  | coordinator | test(ssh): replacement-lock milestones can miss fs.watch events on macOS |
| issue #518 | CLOSED | REJECT:duplicate | Duplicate pre-push workflow guard. | gh_goat-si_goat_04 | pre-push workflow guard refuses every push because close-outside-prs.yml is intentionally active |
| issue #511 | CLOSED | REJECT:windows-only | Observed NTFS collision in Linux-specific tests. | gh_goat-si_goat_04 | Windows: DesktopLinuxUrlHandler theme-icon tests collide on case-insensitive filesystems |
| issue #503 | CLOSED | REJECT:repo-specific | Dev archive intentionally builds host target only. | gh_goat-si_goat_04 | dev:runtime-archive builds only the host platform, so SSH uploads to Linux hosts cannot be tested from a Mac d |
| issue #490 | CLOSED | REJECT:duplicate | Same SQLite snapshot foreign key failure as #556. | gh_goat-si_goat_04 | migrate-dev-db fails with FOREIGN KEY constraint during the read-only snapshot |
| issue #231 | CLOSED | REJECT:repo-specific | Premature final transcript flag. | gh_goat-si_goat_04 | Claude workflow member text appended after a terminal notification is never read |
| issue #152 | CLOSED | REJECT:repo-specific | Launch preflight logic. | gh_goat-si_goat_04 | Launch preflight: scheduled tasks from the UI skip it, and Scratch folder recovery is refused |
| issue #112 | CLOSED | REJECT:product-feature | Mobile native naming migration. | gh_goat-si_goat_04 | T2 follow-up: mobile native module, view, font and notification channel names (D18) |
| issue #34 | CLOSED | COVERED-NOT-CITED | path-alias cause explicitly unconfirmed | coordinator | [Bug]: Five apps/server tests fail on macOS but pass on Linux CI |
| issue #28 | CLOSED | REJECT:repo-specific | General check-then-write race and path validation, not macOS/Linux specific. | gh_goat-si_goat_04 | [Bug]: Antigravity client file writes: check-then-write race and refused '..name' folders |
| issue #20 | CLOSED | COVERED-NOT-CITED symlinked-parent-new-file-guard-bypass | cluster member, not cited | coordinator | [Bug]: Antigravity client file writes into a new subdirectory are refused on macOS (/var vs /private/var) |
