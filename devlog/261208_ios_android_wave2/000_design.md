# 2026-12-08 — iOS and Android wave 2 (Lane FP-IOS-ANDROID-2)

Brief: extend `cases/android/` and `cases/ios/` with black-box device-automation landmines.
Clean-room rules: public primary evidence (AOSP source pinned to a tag, developer.android.com,
public GitHub issues/PRs/commits) or a first-party probe on this Mac, observed only through
public commands and documented output. No private names, private repositories, device
identifiers or third-party app internals. Every ref URL fetched with HTTP 200; AOSP links pinned
to `refs/tags/android-*`.

Baseline: origin/main 36b835f (PR #101), 353 cases (7 iOS, 10 Android). Builds on
devlog/261208_ios_android/000_design.md (M1-M8 unchanged).

Probe host: macOS with Xcode 27.0 (27A266a), iOS 26.0 simulator runtime (23A343), the shared
"GOAT Dev iPhone" simulator. No Android SDK on this machine, so Android cases are
`repro: historical` with `not-observed` or third-party `verified_on` entries.

## Cases (7)

| id | track | category | evidence | repro |
|---|---|---|---|---|
| android-exec-out-merges-stderr-and-exits-zero | android | streams | AOSP adb client/commandline.cpp (android-15.0.0_r1) L1784-1809: exec-out copies the socket and returns 0; daemon/services.cpp L351-353 + shell_service.cpp L322-328: exec: is raw with no shell protocol, so stderr shares the stdout socket; screencap.cpp: `-j` exists only from android-16.0.0_r1 (L290), an unknown option prints usage to stderr and returns 1 (android-15.0.0_r1 L291-297); MaaAssistantArknights/MaaAssistantArknights#16927 (Pixel Fold: multi-display warning ahead of the PNG bytes) | historical |
| android-input-text-unmappable-chars-npe | android | encoding | AOSP InputShellCommand.java (android-14.0.0_r1) L316-319 and Input.java (android-10.0.0_r1) L167-168: `kcm.getEvents(chars)` then `events.length`; developer.android.com KeyCharacterMap.getEvents: "null if the given char array can not be generated"; Nsdddszjs/My_s#38 (Android 14, `NullPointerException: Attempt to get length of null array at InputShellCommand.sendText(InputShellCommand.java:319)`); yhuangsh/adbmcp#3 | historical |
| android-avd-name-is-not-adb-serial | android | ci-agents | developer.android.com/tools/adb (serial is `emulator-<console port>`), /studio/run/emulator-commandline (`-port`, adjacent console/adb ports), /studio/run/emulator-console (`avd name`, `kill`); expo/expo-device-hub#551 (two tools on one console port; `emu kill` to a serial without checking `emu avd name`) | historical |
| android-keyguard-check-misses-screen-off | android | services | developer.android.com KeyguardManager.isKeyguardLocked ("logical state ... regardless of whether the screen happens to be on"), PowerManager.isInteractive; AOSP KeyguardViewMediator.java (android-14.0.0_r1) L2205-2208 ("doKeyguard: not showing because lockscreen is off"); PowerManagerService.java L4540-4541 (`mWakefulness=` in dumpsys) + PowerManagerInternal.java L35-68 (Asleep/Awake/Dreaming/Dozing) | historical |
| android-install-failed-update-incompatible | android | permissions | AOSP PackageManager.java (android-14.0.0_r1) L1871-1879 (different signature, old data not removed); n00ner/android_debug_tool#57 (Android 15, `adb install -r` -> `INSTALL_FAILED_UPDATE_INCOMPATIBLE ... signatures do not match newer version`, unpinned build keystore); brikell69/nookdevs#181 | historical |
| ios-simctl-recordvideo-sigterm-wedges-recorder | ios | processes | first-party probe 2026-12-08 (SIGKILL: exit 137, 0-byte file, ffprobe "moov atom not found"; SIGTERM: exit 143, same; next recordVideo exit 16 "Host recording is already in progress" still after 20 s; shutdown + boot clears; SIGINT: exit 0, playable .mov); `simctl io help` text ("Send SIGINT ... simctl exits once ... the video file is finalized"); Ogard-Labs/octant#1383 (merged); auto-mobile-oss/auto-mobile#12294; nodejs.org child_process subprocess.kill default SIGTERM | verified |
| ios-simctl-launch-running-app-drops-args | ios | processes | first-party probe 2026-12-08 (second `simctl launch` with new argv and SIMCTL_CHILD_FPPROBE returns the same pid, exit 0; `ps -o command=` / `ps -E` read back the first launch's argv and env; `--terminate-running-process` gives a new pid with the new argv and env); callstack/agent-device#5259 + merged #5324 | verified |

New concepts (18): 7 mechanisms (adb-exec-raw-no-status, input-text-virtual-keymap-only,
emulator-serial-from-console-port, keyguard-skipped-without-lockscreen,
package-signature-update-check, simctl-recorder-finalizes-on-sigint,
simctl-launch-reuses-running-process), 4 error signatures (image-bad-magic, input-text-npe,
host-recording-in-progress, install-failed-update-incompatible) and 7 workarounds.
OPERATION_MAP.device gains the 7 mechanisms; tests/cli.test.mjs asserts that each case is
reached through its mechanism edge (failed before the map change: reason was only `id:recordvideo`).

## Dropped (with reason)

| candidate | reason |
|---|---|
| screencap "unsupported flag exits 0" as stated | AOSP screencap returns 1 on an unknown option at every tag checked (7.0, 9, 11, 13, 14, 15, 16). The exit-0 belongs to `adb exec-out`, so the case is reframed as android-exec-out-merges-stderr-and-exits-zero. |
| am start `Outer$Inner` dollar expansion | Same mechanism as android-adb-shell-args-reparsed-by-device-shell (device sh re-parse, which already lists `$(...)`); no public issue isolating the `$Inner` symptom was found. |
| `adb emu kill` must come after teardown | Not documented; folded into the AVD/serial case as an ordering note only. |
| Chrome/WebView lazy accessibility tree | No public primary source (Chromium source is not in the vendor list and no public issue states the deferral). |
| `adb reverse` vs `adb forward` | Documented in AOSP adb's man page, but no public report or primary source of a failure mode (direction mix-up, rules lost on reconnect) was found to build a case on. |
| iOS 16-bit Display P3 PNG screenshots | Held again: needs a physical HDR device capture; simulator screenshots here are 8-bit; no public primary source states the device behavior. |
| WebCodecs key-chunk watchdog | The W3C requirement is browser decoder state, not iOS behavior; filing it under ios would break M1 (a case names the platform whose behavior it documents). Not a shell/process landmine. |
| simctl status_bar override lost on reboot | Reproduced (override cleared by shutdown + boot) but no public reference exists to cite, and the corpus requires one public URL. |
| simctl screenshot ignores the extension | Did not reproduce: `screenshot shot.jpg` writes JPEG ("Detected file type from extension: JPG"). |
| Private protocol and private-service behavior from the brief's hold list | Out of scope by the clean-room rule; not named here. |

## Plan audit (terra xhigh, FAIL) and dispositions

| # | finding | disposition |
|---|---|---|
| P1 | "ASCII-only" is false: the virtual key map types some accented letters | mechanism renamed input-text-virtual-keymap-only; the case says characters the map cannot produce (CJK, emoji), ASCII plus some accented letters work |
| P2 | `adb reverse` drop reason wrong (AOSP man page documents it) | drop reason corrected: documented, but no failure-mode evidence |
| P2 | AVD-name check is neither ownership proof nor atomic; expo#551 only infers a wrong kill | the case states the inference and the residual race between check and kill; workaround adds per-launcher port ranges and keeping the launch handle |
| P2 | same pid alone does not prove argv/env were dropped | probe repeated with `ps -o command=` and `ps -E` readback; scoped to iOS 26.0 simulator on Xcode 27.0 |
| P2 | `git diff --exit-code` misses untracked generated files | C gate also requires an empty `git status --porcelain` after regeneration, and the CLI test covers device preflight on the real corpus |
| P2 | dropped-row names private components | names removed from this file |

## Verification

lint-cases; build-graph + validate-graph; build-skill and sync-cases/sync-ontology with
`git diff --exit-code` after regeneration; the six Node test files under Node and under Bun
(FP_MCP_RUNTIME=bun); docs-site build; `git status --porcelain` empty after regeneration and
commit; curl HTTP 200 on every new ref; a hygiene grep over the diff for hex addresses, binary
inspection tools, private names, user paths and UDIDs (no hits).

## Code and case review (terra xhigh, round 1 FAIL: P2 3, P3 2, no P0/P1)

| # | finding | fix |
|---|---|---|
| P2 | exec-out "always exits 0" ignores the failed-connection path (-1) | title, cause and concept say it exits 0 after a successful connection whatever the device command returned |
| P2 | recordVideo cause generalized to every non-SIGINT signal | scoped to SIGTERM and SIGKILL as probed; other signals stated as untested |
| P2 | install case copied a third-party fixture APK and package name | replaced with placeholders, issue kept as the source |
| P3 | install case mixed the issue's observation with its same-source hypothesis | observed branch-to-branch conflict and the issue's general expectation separated; repro labelled as the general shape |
| P3 | keyguard skip omitted the SIM and force-show conditions | cause cites `!lockedOrMissing && !forceShow` (lines 2193-2208) in case and concept |
| - | devlog ended with a blank line (`git diff --check`) | trimmed |

Round 2 (FAIL, P2 1 + P3 1, no P0/P1):

| # | finding | fix |
|---|---|---|
| P2 | recordVideo workaround rebooted on every exit 16, which also happens while another recorder is legitimately running | look for a live recorder and coordinate first; reboot only for an orphaned recording on a simulator you own (case and concept) |
| P3 | keyguard condition omitted a permanently disabled SIM | case and concept list PIN-locked, absent or permanently disabled (when required) SIM; lines 2188-2208 |
