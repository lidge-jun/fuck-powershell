# 2026-12-07 — macOS and Linux mining round (Lane FPM)

Lane FPM extended the corpus from Windows to macOS and Linux in the same repository and then mined every
macOS and Linux landmine fixed in goat-si/goat (all branches, including GOAT 1 `dev`), lidge-jun/opencodex
(+ the LilMGenius fork), lidge-ai/ima2-gen (+ fork), LilMGenius/show-me-the-env and LilMGenius/paperthin.
The completion criterion is the coverage ledger: one disposition row for every candidate commit and every
macOS/Linux-titled pull request or issue, zero undecided ([coverage.md](coverage.md)).

Result: 207 -> 332 cases. 125 new cases (66 macOS, 48 Linux, 11 cross-platform); 101 rest on a failure
recorded in the cited source (`repro: verified`), 24 on code or docs without a recorded failure
(`repro: historical`). The OS re-audit of the 207 pre-schema cases gave 15 of them macOS or Linux scope.
Final split: 192 Windows, 66 macOS, 48 Linux, 26 cross-platform.

New cases citing each source (a case can cite several): goat-si/goat 83, lidge-jun/opencodex 48,
LilMGenius/show-me-the-env 6, LilMGenius/paperthin 3, lidge-ai/ima2-gen 2.

## Schema and layout

- [000_design.md](000_design.md): the platform axis (`os`, `applies`, `verified_on`), three-valued
  matching, and the four lookups gaining `os`/platform filters with the tool count unchanged (#78; two
  terra review rounds, FAIL then NEAR-PASS, dispositions in the doc).
- [010_os_reaudit.md](010_os_reaudit.md): every pre-schema case re-decided from its own evidence, then the
  move to `cases/{windows,macos,linux,cross-platform}/<category>/` with a lint rule tying folder to `os` (#82).

## Method

1. Inventory ([inventory.sh](inventory.sh)): every ref except `refs/pull/*`. macOS- and Linux-only tokens
   (launchd, TCC, codesign, notarize, quarantine, APFS, FSEvents, dyld, Keychain, systemd, journalctl,
   XDG_*, D-Bus, Wayland/X11, inotify, cgroup, glibc/musl, AppArmor, AppImage, /proc, setsid, pidfd...) are
   matched in subject, body and diff content; generic tokens (signals, locale, arm64, symlink, umask,
   process group, headless...) in subject and body only; plus macOS/Linux file paths. PR and issue titles
   through [gh-listing.sh](gh-listing.sh). Patch-id dedupe in [packets.mjs](packets.mjs).
2. Analyst lanes (GPT-6.1 Terra, xhigh): 56 commit lanes and 13 PR/issue lanes gave every packet
   NEW / REF / COVERED / REJECT:<reason>.
3. Clustering: NEW rows were grouped per mechanism (one pass over opencodex, ima2-gen, show-me-the-env and
   paperthin; six topic passes over goat-si/goat: process/fd, process/pid, services/env,
   filesystem/watch/path, TCC/signing/Keychain, Linux desktop). Each cluster became CASE, REF or DROP.
4. Drafting and verification: 24 drafting lanes (D1-D8, E1-E16) wrote the CASE clusters; a separate
   verifier lane re-read every draft against its cited commits, PRs and docs, relabelled OBSERVED and
   INFERRED claims, downgraded cases with no recorded failure to `repro: historical`, and dropped
   unsupported cases and refs. Citation lanes R1, R2a and R2b appended REF rows; R1 was verified twice.
   Every ref passed the citation check (commit and file exist at that SHA, line range inside the file, PR or
   issue exists, vendor URL answers).
5. Ledger: [resolve.py](resolve.py) resolves every NEW and REF row against the final case files (a row is NEW
   or REF only when the landed case cites it); [build_ledgers.py](build_ledgers.py) writes one ledger per
   source and exits 1 on any undecided row. `bun scripts/check-coverage.mjs <repo> 261207_macos_linux`
   re-checks each.

## Batches

| PR | squash | title | cases added (folder) |
|---|---|---|---|
| #78 | 1175fb8b04 | feat(platform): macOS and Linux platform axis with scoped lookups (0 cases) | - |
| #79 | 1b6c3465fd | feat(cases): record GOAT 2 macOS and Linux landmines — 8 cases (207 -> 215) | test-path-finds-distro-tool (linux); electron-notification-permission-not-os (macos); listen-only-event-tap-prompts-input-monitoring (macos); syspolicyd-kills-binary-replaced-after-exec (macos); tcc-grant-follows-binary-path (macos); open-n-relaunch-takes-focus (macos); tcc-orphan-becomes-responsible-process (macos); systemctl-user-needs-runtime-dir (linux) |
| #80 | f054b8abc4 | feat(cases): record launchd, systemd and Ubuntu landmines — 7 cases (215 -> 222) | launchctl-load-failure-zero-exit (macos); launchctl-bootout-bootstrap-race (macos); launchctl-domain-probe-errors (macos); launchd-caches-loaded-plist (macos); service-versioned-executable-path-stale (linux); ubuntu-cloud-node-missing-libatomic (linux); ubuntu-interactive-bash-rc-stdout (linux) |
| #81 | 331f66be01 | feat(cases): record systemd, XDG and Linux service environment landmines — 6 cases (222 -> 228) | apt-package-index-stale-or-missing (linux); service-manager-shell-environment (linux); xdg-config-home-overrides-home (linux); xdg-open-missing-headless (linux); systemd-service-stop-kills-detached-child (linux); systemd-user-unit-directory-manager-environment (linux) |
| #82 | b515db5642 | refactor(cases): split cases/ by OS and re-audit the OS of every pre-schema case | - |
| #83 | 4e71cabf11 | feat(cases): record POSIX process identity and signal landmines — 6 cases (228 -> 234) | kill-zero-eperm-not-dead (linux); pid-reuse-stale-process-identity (linux); setsid-escapes-process-group-cleanup (linux); sigterm-ignored-needs-kill-escalation (linux); zombie-signal-zero-process-alive (linux); macos-lacks-setsid-command (macos) |
| #85 | 2bb90d0f83 | feat(cases): record pipe, terminal, lock and port landmines — 6 cases (234 -> 240) | flock-inherited-description-survives-close (cross-platform); char-device-is-not-terminal (cross-platform); linux-proc-tcp-table-unbounded (linux); linux-child-stdin-epipe-async (linux); reserve-port-then-bind-race (macos); orphan-child-inherited-pipe-holds-eof (macos) |
| #86 | 3fdd63cfb2 | feat(cases): record macOS path, filesystem and Bun runtime landmines — 10 cases (240 -> 250) | symlinked-parent-new-file-guard-bypass (cross-platform); umask-private-file-group-writable (cross-platform); bun-spawnsync-timeout-hang (cross-platform); bun-async-pull-cancel-segfault (cross-platform); ext4-inode-reuse (linux); bun-empty-path-child-inheritance (macos); macos-lsof-removable-volume-stall (macos); macos-temp-path-realpath-alias (macos); bun-macos-rss-retention-stream-tee (macos); bun-native-http-sink-eager-buffering (macos) |
| #87 | 5ceb0c28e1 | feat(cases): record macOS signing, Keychain and Linux sandbox landmines — 6 cases (250 -> 256) | container-root-without-mount-capability (linux); electron-chrome-sandbox-setuid-root (linux); keychain-locked-headless (macos); macos-bun-standalone-invalid-signature (macos); macos-nested-code-signing (macos); typescript-emitted-cli-loses-executable-bit (macos) |
| #88 | 0313499514 | feat(cases): record FSEvents, SQLite and macOS system-layout landmines — 10 cases (256 -> 266) | sqlite-wal-symlink-realpath (cross-platform); macos-dynamic-system-proxy-not-networksetup (macos); macos-fsevents-delayed-delivery (macos); macos-fsevents-startup-race (macos); macos-fsevents-watch-set-restart (macos); macos-no-bin-true (macos); sqlite-nofollow-macos-var-symlink (macos); sqlite-wal-readonly-missing-shm (macos); macos-acl-display-names-not-uid (macos); macos-swift-sdk-compiler-version-mismatch (macos) |
| #89 | ef8ede5622 | feat(cases): record APFS, path-limit, launchd and systemd landmines — 10 cases (266 -> 276) | atomic-rename-replaces-file-ownership (linux); systemd-user-namespace-root-overflow-uid (linux); systemctl-value-unsupported-old-systemd (linux); macos-apfs-non-utf8-filenames (macos); apfs-device-number-changes-after-reboot (macos); macos-data-volume-canonical-root (macos); macos-open-over-ssh-inherits-ssh-environment (macos); macos-path-max-1024 (macos); macos-unix-socket-path-limit (macos); launchd-unload-terminates-own-handler (macos) |
| #90 | 5671be390a | feat(cases): record shell, Git, lsof, DMG and runtime-tooling landmines — 9 cases (276 -> 285) | git-index-copy-mtime-racy-clean (linux); linux-os-release-sourced-clobbers-vars (linux); dash-printf-backslash-double-quote (linux); user-namespace-unmapped-root-ownership (linux); playwright-ubuntu-unsupported-distro (linux); macos-lsof-missing-from-path (macos); open-file-soft-limit-emfile (macos); bun-darwin-tee-stream-rewrite-stalls (macos); macos-dmg-open-does-not-install (macos) |
| #91 | 87404741dd | feat(cases): record Linux desktop, accessibility and screen-capture landmines — 10 cases (285 -> 295) | debian-gdbus-separate-from-atspi (linux); linux-display-discovery-crosses-session (linux); gdbus-array-type-annotation-first-element (linux); x11-composite-unpainted-pixmap-foreign-pixels (linux); gtk4-atspi-collection-unavailable (linux); linux-electron-unpackaged-invalid-updater-version (linux); mutter-headless-no-output-gtk-frame-clock (linux); mutter-locked-session-stale-window-pixels (linux); tauri-linux-asset-csp-script-nonce (linux); macos-window-hide-fade-screen-capture (macos) |
| #92 | f96a5a7bcd | feat(cases): record fork, exec, descriptor and process-identity landmines — 10 cases (295 -> 305) | multicall-process-name (cross-platform); openssh-proxycommand-sighup (cross-platform); spawn-inaccessible-cwd (cross-platform); linux-fork-inherited-executable-writer-etxtbsy (linux); macos-ditto-zip-appledouble (macos); fork-inherited-listener-remains-live (macos); macos-fd-duplication-floor-soft-limit (macos); macos-host-statistics-cpu-rate-limit (macos); macos-multithreaded-fork-libsystem-abort (macos); macos-nonatomic-cloexec-spawn-race (macos) |
| #93 | a9fb4ca652 | feat(cases): record Bash 3.2, pipeline, network and process-tool landmines — 10 cases (305 -> 315) | rust-debug-async-future-stack-overflow (cross-platform); linux-lsof-fuse-portal-warning (linux); pipefail-early-reader-sigpipe (linux); linux-tcp-send-buffer-autotune (linux); localhost-ipv6-only-listener-ipv4-refused (macos); ps-lstart-locale-timezone-mismatch (macos); bash-redirect-saved-fd-keeps-pipe-open (macos); macos-bash32-empty-array-nounset (macos); macos-bash32-xtracefd-unsupported (macos); macos-system-bash-and-gnu-timeout (macos) |
| #94 | 25659d08e8 | feat(cases): record executable identity, glibc and memory landmines — 10 cases (315 -> 325) | tauri-package-resource-path (linux); linux-cgroup-memory-availability (linux); linux-glibc-freed-memory-retained (linux); linux-proc-self-exe-survives-unlink (linux); glibc-symbol-version-runtime-floor (linux); macos-disclaimed-executable-external-volume-hang (macos); macos-process-argv-spaces (macos); unix-version-manager-shim-exec-recursion (macos); apple-silicon-x64-needs-rosetta (macos); macos-glibc-malloc-trim-link (macos) |
| #95 | 7c51bfaeb2 | feat(cases): record macOS privacy, sandbox, Keychain and signing landmines — 7 cases (325 -> 332) | ubuntu-apparmor-userns-unshare-denied (linux); launchagent-sessioncreate-locks-login-keychain (macos); macos-accessibility-enabled-but-denied-after-update (macos); macos-electron-safestorage-keychain-account-name (macos); macos-hardened-runtime-extracted-addon-team-id (macos); macos-local-network-privacy-udp-denied (macos); macos-seatbelt-profile-object-limit (macos) |
| #96 | 984d40d0b8 | docs(cases): cite more macOS and Linux evidence on 19 cases — 0 cases (332 -> 332) | citations on 18 cases |
| #97 | 95a8bfe91b | docs(cases): cite more GOAT 2 and opencodex evidence on 4 macOS and Linux cases — 0 cases (332 -> 332) | citations on 4 cases |

## GOAT 2 seeds

| seed | outcome |
|---|---|
| TCC grants follow path + signing identity (goat #4135) | `tcc-grant-follows-binary-path` |
| orphaned child becomes its own responsible process | `tcc-orphan-becomes-responsible-process` |
| Input Monitoring prompt from a listen-only event tap (#4154) | `listen-only-event-tap-prompts-input-monitoring` (observed mechanism on macOS 27.0; the 26.6.2 VM prompt is the symptom, its cause inferred) |
| `open -n` relaunch steals focus (#4157) | `open-n-relaunch-takes-focus` (activation from `open` and from the app's own show/focus) |
| Electron `Notification.permission` is not the macOS authorization (#4160) | `electron-notification-permission-not-os` |
| systemd user units, linger | `systemctl-user-needs-runtime-dir` |
| tests pick the real /usr/bin/gh (#4168) | `test-path-finds-distro-tool` (Linux observation only) |
| binary on an external volume waits in dyld | `macos-disclaimed-executable-external-volume-hang`, historical: the original probe trace was not found |
| launchd minimal PATH hides gh (#4148) | not a case from this seed: goat-si/goat docs/design/forge-cli-credentials.md says PATH was not the cause; the service-PATH mechanism is `service-manager-shell-environment` from other evidence |
| signed and notarized DMG "is damaged" | no case: unexplained, no mechanism in evidence |
| cc VM gh token 403 on PR creation | no case: a token-scope problem, no OS mechanism |

## What did not improve (pessimist notes)

- The Windows corpus did not grow here, and the re-audit found cross-platform evidence for only 15 of 207
  Windows cases. The guess that many Windows cases also bite on POSIX died for lack of evidence: most
  candidates were plausible but uncited, so they stayed Windows-only with a note.
- 24 of the 125 new cases are `historical`. They describe a mechanism the code defends against without a
  recorded failure; a fresh reproduction on a current macOS or Linux could still refute them.
- Most analyst NEW proposals collapsed: 243 proposal rows ended as REJECT (inferred without observed
  platform evidence) and 208 as COVERED or COVERED-NOT-CITED. The forks contributed no fork-only
  macOS/Linux commits, and ima2-gen, show-me-the-env and paperthin are cited by 11 new cases between them.
- Version facets are thin: most `verified_on` entries carry the OS release seen in one incident, so a
  case that is `verified` on macOS 26 says nothing about 27. A reproduction that passes on a newer
  release should narrow `applies`, not delete the case.
