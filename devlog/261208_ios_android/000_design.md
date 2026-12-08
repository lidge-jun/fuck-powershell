# 2026-12-08 — iOS and Android tracks (Lane FP-IOS-ANDROID-1)

Brief: add `cases/ios/` and `cases/android/` as first-class platform tracks and land a first
batch of mobile and device-automation landmines (simulators, emulators, real devices and their
host toolchains: simctl, devicectl, CoreDevice/RSD, adb, uiautomator, Gradle SDK variables).
Public repository: only public evidence or first-party probes on this machine; no private
repositories, device identifiers or user paths; no app-internal bugs.

Baseline: origin/main 5ed5866, 336 cases. Builds on devlog/261207_macos_linux/000_design.md.

## Decisions

| id | decision | why |
|---|---|---|
| M1 | `OSES` gains `ios` and `android`; folders `cases/ios/` and `cases/android/`. A case names the platform whose behavior it documents. Host-side tools that exist only to drive that platform (simctl, devicectl, adb, Gradle SDK variables) belong to the target track; the host OS is stated in the body. Mobile cases name one OS. | A `--os macos` or `--os linux` lookup is about the host the code runs on; it must not return adb or simctl cases (no desktop noise). A two-OS case would land in `cross-platform/` and leak back into desktop scopes. |
| M2 | New range facets `ios` (iOS/iPadOS product version) and `android` (Android release version, e.g. `14`, not the API level). `verified_on` entries for those OSes need that version or `version-unrecorded`. | Same evidence rule as macOS (D4 of 261207). |
| M3 | Query grammar: `ios`, `ipados` (alias of ios) and `android` are OS words; a following version binds to that OS's facet (`ios 26.0`, `android 14`); a bare version binds when `os` is ios or android. | Mirrors `macos 15.4`. |
| M4 | `env` (positive-only) gains `simulator`, `emulator`, `physical`. | Whether the target is virtual matters (boot readiness, screenshots), but a query cannot prove absence, so it never excludes. |
| M5 | Preflight operation `device`: the device-control mechanisms (target selection, readiness, remote shell re-parse, transport). MCP `operation` and `os` enums gain the new values; server 0.4.0. | Lets an agent preflight "drive a device" work; same pattern as service/permission/process. |
| M6 | Lint vendor allowlist adds developer.android.com, source.android.com and android.googlesource.com (AOSP source). | Android's primary sources. |
| M7 | Site: OS order windows, macos, linux, ios, android with labels iOS and Android; home copy, OS table, sidebar, case header and graph labels; schema docs. | One OS vocabulary everywhere. |
| M8 | Categories unchanged; mobile cases use the existing 13. | No empty new buckets. |

## Seed cases (17)

| id | track | category | evidence | repro |
|---|---|---|---|---|
| ios-simctl-booted-picks-one-of-several | ios | ci-agents | first-party probe 2026-12-08 (simctl help text + two booted simulators, iOS 26.0) | verified |
| ios-simctl-needs-xcode-developer-dir | ios | env-paths | first-party probe (exit 72 under CommandLineTools) + flutter/flutter#94722 | verified |
| ios-simctl-errors-print-usage-on-stdout | ios | exit-codes | first-party probe (unknown subcommand: exit 1, usage on stdout; bad device: exit 148) | verified |
| ios-devicectl-human-output-unstable | ios | parsing | first-party probe of devicectl help (Xcode 27.0) | verified |
| ios17-legacy-developer-disk-image-gone | ios | versions | libimobiledevice#1452, #1465, #1547 | historical |
| ios-rsd-one-connection-per-peer-evicts-remoted | ios | services | doronz88/pymobiledevice3#1995 (merged 7f2e767) | historical |
| ios-developer-mode-required-for-dev-builds | ios | permissions | Apple: Enabling Developer Mode on a device | historical |
| android-adb-more-than-one-device | android | ci-agents | developer.android.com/tools/adb + whiskerrs/whisker#906 | historical |
| android-adb-shell-exit-status-zero-without-shell-protocol | android | exit-codes | AOSP adb/commandline.cpp (android-cts-7.0_r18) | historical |
| android-adb-shell-binary-output-crlf | android | streams | fastlane/fastlane#29548 + adb docs (exec-out) | historical |
| android-adb-server-client-version-mismatch | android | versions | Genymobile/scrcpy#5660 + FAQ | historical |
| android-adb-shell-args-reparsed-by-device-shell | android | args-quoting | andrepaim/libretto#130, appium/appium-adb#905 | historical |
| android-input-text-percent-s-becomes-space | android | args-quoting | google/artemis#160/#161, appium/appium#8306 | historical |
| android-boot-completed-before-package-manager | android | services | desquerteur/cellhasher-scripts#11 @a9479f1 | historical |
| android-single-uiautomation-connection | android | processes | xiaocong/uiautomator#218, kobiton/automate#120 + AOSP | historical |
| android-install-failed-test-only | android | permissions | developer.android.com/tools/adb (-t) + servo/servo#41910 | historical |
| android-sdk-root-and-home-disagree | android | env-paths | developer.android.com/tools/variables + gluonhq/substrate#1237 | historical |

Held (no public evidence or reproduction on this machine): CoreDevice HID service renames,
Liquid Glass tap dwell, 16-bit Display P3 device screenshots (a simulator screenshot here is
8-bit sRGB, which does not show the device behavior), DDI metadata build-version fields,
displayservice feature bits, AX tree chunking, pixel heuristics. Simulator boot readiness did
not reproduce (a launch right after `simctl boot` succeeded), so it is not a case.
Unix socket `sun_path` is already cases/macos/env-paths/macos-unix-socket-path-limit.md.

## Tests

- platform.test: `ios 26.0`, `ipados 18`, `android 14` bind; `os ios` + bare version; conflicts
  (`ios android`, os macos + `android`); matching of an ios-bounded case.
- schema.test: valid ios and android fixtures pass; `verified_on` without an ios/android version
  fails; an ios case in macos/ fails.
- cli/core: `--os macos` and `--os linux` never return ios/android cases; `--os android`
  returns them; preflight `--operation device --os android` reaches the adb cases on the real
  corpus.
- mcp: os enum includes ios and android; operation enum includes device.

## Verification

lint-cases, build-graph + validate-graph, build-skill with `git diff --exit-code -- skills`, the
six Node test files under Node and under Bun (FP_MCP_RUNTIME=bun), docs-site build.

## Plan audit (terra xhigh, FAIL) and dispositions

| # | finding | disposition |
|---|---|---|
| 1 | issue-only evidence; help-only devicectl claim | DDI case cites pymobiledevice3#1986 (merged PR); adb-version case carries a `## Verification note` naming scrcpy's FAQ (pinned blob); boot case cites commit a9479f1 by URL; devicectl case narrowed to the documented contract ("a column change between two Xcode releases was not captured"). Every ref URL fetched with HTTP 200 on 2026-12-08; mutable blob URLs pinned to commits/tags. |
| 2 | host-tool evidence must not invent a target version | host-only probes use `ios version-unrecorded`; host OS and Xcode version are stated in each body; no target range without evidence. |
| 3 | `not-observed` skipped provenance | `checkCaseSchema` now requires a reason after ` · `; unit-tested (blank reason, verified vs historical). |
| 4 | `ios 26 27` silently dropped 27 | a second, different bare version is a `PlatformConflict` for every OS with a version facet (`macos 15 16` too); tested in platform.test, CLI (exit 2) and MCP (isError). README documents ios/ipados/android as OS words. |
| 5 | `device` needs concrete edges | `OPERATION_MAP.device` lists 14 mechanism ids that the seed cases' `caused_by` edges use; CLI and MCP tests assert android/ios scopes reach the cases and windows/macos/linux scopes return none. |
| 6 | site version rendering | `RANGE_KEY`/facet skip list in site.ts and the label maps in index, graph and CaseHeader; checked in a browser on the built site (iOS OS page, iOS case fact block, cases filter os=android). |
| 7 | skill diff gate needs committed outputs | generated references, docs case pages and ontology pages are regenerated and committed with the cases; C re-runs the generators and requires an empty diff. |

## Code and case review (terra xhigh)

Round 1 (FAIL, P1 1 + P2 2) and round 2 (FAIL, P2 3, no P0/P1) were both fixed:

| round | finding | fix |
|---|---|---|
| 1 P1 | adb shell exit-status case filtered out of modern Android lookups | android <7 range dropped; `-x` repro added; CLI test for `android 14` failed before, passes after |
| 1 P2 | adb shell re-parse case presented a stand-in-adb test as a device run | primary source is AOSP commandline.cpp:810 (unescaped Join); libretto#130 labelled as a stand-in test |
| 1 P2 | RSD case missed the native vs userspace tunnel distinction | PR #1995's transport/UUID table; workaround is a separate userspace tunnel |
| 2 P2 | RSD workaround still suggested funnelling through one process | removed; the case says it does not help on the native tunnel; workaround renamed workaround-separate-userspace-rsd-tunnel |
| 2 P2 | CRLF case generalized a Windows tar-pipe report | symptom scoped to fastlane#29548's setup; repro is a conditional diagnostic |
| 2 P2 | iOS 17.4 Cryptex install stated as a platform rule | attributed to pymobiledevice3's auto-mount policy |
