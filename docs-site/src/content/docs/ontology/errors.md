---
title: Error signatures
description: Symptom-first reverse index.
---

Saw an error? Find the landmine.

## abi-floor-failure

A build or audit fails because a binary requires a symbol outside the supported runtime ABI.

[glibc-symbol-version-runtime-floor](/fuck-powershell/cases/versions/glibc-symbol-version-runtime-floor/) (linux)

## access-denied

Win32 ERROR_ACCESS_DENIED (5), HRESULT 0x80070005 or the text 'Access is denied', often surfaced by a wrapper only as exit 1.

[umask-private-file-group-writable](/fuck-powershell/cases/permissions/umask-private-file-group-writable/) (linux, macos) · [systemd-user-namespace-root-overflow-uid](/fuck-powershell/cases/permissions/systemd-user-namespace-root-overflow-uid/) (linux) · [scheduled-task-breakaway-access-denied](/fuck-powershell/cases/ci-agents/scheduled-task-breakaway-access-denied/) · [schtasks-unscoped-logon-trigger](/fuck-powershell/cases/ci-agents/schtasks-unscoped-logon-trigger/) · [read-sharing-violation-during-replace](/fuck-powershell/cases/env-paths/read-sharing-violation-during-replace/) · [rust-append-handle-cannot-truncate](/fuck-powershell/cases/env-paths/rust-append-handle-cannot-truncate/) · [versioned-task-action-standard-token](/fuck-powershell/cases/env-paths/versioned-task-action-standard-token/) · [windows-unix-socket-lstat-eacces](/fuck-powershell/cases/env-paths/windows-unix-socket-lstat-eacces/)

## account-sid-mapping

'No mapping between account names and security IDs' from icacls/ACL calls with unresolvable principals.

[env-domain-principal](/fuck-powershell/cases/env-paths/env-domain-principal/)

## adb-more-than-one-device

adb: more than one device/emulator

[android-adb-more-than-one-device](/fuck-powershell/cases/ci-agents/android-adb-more-than-one-device/) (android)

## adb-server-version-mismatch

adb server version (N) doesn't match this client (M); killing...

[android-adb-server-client-version-mismatch](/fuck-powershell/cases/versions/android-adb-server-client-version-mismatch/) (android)

## address-in-use

A socket bind fails because the requested address and port conflict with an existing binding.

[reserve-port-then-bind-race](/fuck-powershell/cases/env-paths/reserve-port-then-bind-race/) (macos)

## ambiguous-executable-path

An unquoted command line admits multiple possible executable paths, risking a failed launch or an unintended program.

[macos-process-argv-spaces](/fuck-powershell/cases/processes/macos-process-argv-spaces/) (macos) · [unquoted-run-executable-path](/fuck-powershell/cases/args-quoting/unquoted-run-executable-path/)

## apt-download-404

A package installation fails because the repository returns HTTP 404 for an indexed archive.

[apt-package-index-stale-or-missing](/fuck-powershell/cases/env-paths/apt-package-index-stale-or-missing/) (linux)

## architecture-translation-unavailable

A program cannot start because its executable architecture needs a translation layer that is unavailable on the host.

[apple-silicon-x64-needs-rosetta](/fuck-powershell/cases/versions/apple-silicon-x64-needs-rosetta/) (macos)

## assertion-mismatch

expect(received).toBe(expected) with Expected/Received differing — the test ran to its assertion and the observed value was wrong, as opposed to a crash, timeout, or setup error.

[test-path-finds-distro-tool](/fuck-powershell/cases/ci-agents/test-path-finds-distro-tool/) (linux) · [ubuntu-interactive-bash-rc-stdout](/fuck-powershell/cases/versions/ubuntu-interactive-bash-rc-stdout/) (linux) · [macos-temp-path-realpath-alias](/fuck-powershell/cases/env-paths/macos-temp-path-realpath-alias/) (macos) · [macos-bash32-xtracefd-unsupported](/fuck-powershell/cases/versions/macos-bash32-xtracefd-unsupported/) (macos) · [windows-fast-pid-reuse](/fuck-powershell/cases/ci-agents/windows-fast-pid-reuse/) · [bigint-file-identity-on-windows](/fuck-powershell/cases/env-paths/bigint-file-identity-on-windows/) · [homedir-escapes-test-sandbox](/fuck-powershell/cases/env-paths/homedir-escapes-test-sandbox/) · [ntfs-atime-disabled-by-default](/fuck-powershell/cases/env-paths/ntfs-atime-disabled-by-default/) · [killed-child-null-signal](/fuck-powershell/cases/exit-codes/killed-child-null-signal/) · [windows-socket-reset-discards-replies](/fuck-powershell/cases/streams/windows-socket-reset-discards-replies/)

## atspi-focus-unknown

An accessibility focus probe returns unknown and the caller presents the session as private or paused.

[gdbus-array-type-annotation-first-element](/fuck-powershell/cases/parsing/gdbus-array-type-annotation-first-element/) (linux)

## atspi-unknown-method

An AT-SPI method call returns the D-Bus UnknownMethod error because the target does not provide the interface or method.

[gtk4-atspi-collection-unavailable](/fuck-powershell/cases/versions/gtk4-atspi-collection-unavailable/) (linux)

## bad-interpreter

A POSIX exec layer reports the shebang target as missing, usually 'bad interpreter: No such file or directory', naming an interpreter that exists. A trailing carriage return inside the name is the usual cause.

[autocrlf-shebang-cr](/fuck-powershell/cases/encoding/autocrlf-shebang-cr/) (windows, macos, linux)

## bun-async-stream-crash

A process crashes while an asynchronous stream response is canceled.

[bun-async-pull-cancel-segfault](/fuck-powershell/cases/streams/bun-async-pull-cancel-segfault/) (macos, linux)

## bun-placeholder-exit-216

Running Bun's npm executable placeholder on Windows is reported to exit 216 and show an Unsupported 16-Bit Application dialog in an interactive session.

[bun-npm-placeholder-exit-216](/fuck-powershell/cases/versions/bun-npm-placeholder-exit-216/)

## child-harness-failure

A parent reports a child-process harness failure after the child closes before sending the expected protocol result.

[systemd-service-stop-kills-detached-child](/fuck-powershell/cases/services/systemd-service-stop-kills-detached-child/) (linux) · [macos-multithreaded-fork-libsystem-abort](/fuck-powershell/cases/processes/macos-multithreaded-fork-libsystem-abort/) (macos) · [child-env-missing-systemroot](/fuck-powershell/cases/env-paths/child-env-missing-systemroot/)

## child-stdin-epipe

A child stdin stream emits EPIPE when its reader has closed.

[linux-child-stdin-epipe-async](/fuck-powershell/cases/streams/linux-child-stdin-epipe-async/) (linux)

## cli-permission-denied

a TypeScript emitted CLI can lose its executable bit and fail through an npm bin link

[typescript-emitted-cli-loses-executable-bit](/fuck-powershell/cases/versions/typescript-emitted-cli-loses-executable-bit/) (macos)

## clixml-error-stream

An error reporting that PowerShell cannot process XML from the error stream, observed alongside a blocked stderr writer in a nested process.

[encodedcommand-clixml-stderr-pipe](/fuck-powershell/cases/streams/encodedcommand-clixml-stderr-pipe/)

## codesign-invalid-page

a Bun standalone executable can be killed by macOS code signature validation

[macos-bun-standalone-invalid-signature](/fuck-powershell/cases/permissions/macos-bun-standalone-invalid-signature/) (macos)

## command-not-found

A shell cannot locate the requested executable on its command search path.

[macos-lacks-setsid-command](/fuck-powershell/cases/env-paths/macos-lacks-setsid-command/) (macos)

## command-not-recognized

'X is not recognized as an internal or external command' — stale PATH snapshot or wrong-shell syntax.

[macos-system-bash-and-gnu-timeout](/fuck-powershell/cases/versions/macos-system-bash-and-gnu-timeout/) (macos) · [browser-env-cmd-wrapper-splits-url](/fuck-powershell/cases/args-quoting/browser-env-cmd-wrapper-splits-url/) · [msys-rewrites-slash-args](/fuck-powershell/cases/args-quoting/msys-rewrites-slash-args/) · [actions-default-shell](/fuck-powershell/cases/ci-agents/actions-default-shell/) · [cmd-posix-env-prefix](/fuck-powershell/cases/ci-agents/cmd-posix-env-prefix/) · [npm-script-runs-under-cmd](/fuck-powershell/cases/ci-agents/npm-script-runs-under-cmd/) · [bomless-bat-oem-codepage](/fuck-powershell/cases/encoding/bomless-bat-oem-codepage/) · [cmd-lf-drops-first-byte](/fuck-powershell/cases/encoding/cmd-lf-drops-first-byte/) · [path-unmatched-quote-swallows](/fuck-powershell/cases/env-paths/path-unmatched-quote-swallows/) · [session-path-stale](/fuck-powershell/cases/env-paths/session-path-stale/) · [cmd-command-not-found-exit-9009](/fuck-powershell/cases/exit-codes/cmd-command-not-found-exit-9009/)

## developer-mode-disabled

The device refuses to run or install development-signed software because Developer Mode is off.

[ios-developer-mode-required-for-dev-builds](/fuck-powershell/cases/permissions/ios-developer-mode-required-for-dev-builds/) (ios)

## developer-service-unavailable

A developer service such as screenshotr cannot start (Invalid service) because no developer disk image is mounted.

[ios17-legacy-developer-disk-image-gone](/fuck-powershell/cases/versions/ios17-legacy-developer-disk-image-gone/) (ios)

## dll-init-failed

Windows process initialization failed with status 0xC0000142.

[create-no-window-conhost-job-limit](/fuck-powershell/cases/ci-agents/create-no-window-conhost-job-limit/)

## eaddrinuse

A bind is refused because the endpoint is occupied, and on Windows the occupant may be a leftover transmission control block rather than a process, so the port appears busy while every process listing is empty.

[bun-windows-child-inherits-listener](/fuck-powershell/cases/env-paths/bun-windows-child-inherits-listener/) · [tcp-tcb-survives-listener](/fuck-powershell/cases/env-paths/tcp-tcb-survives-listener/)

## ebusy

Node reports EBUSY when Windows refuses a rename or delete because another handle holds the file without FILE_SHARE_DELETE; the error names neither the holder nor the reason.

[async-child-holds-dir-after-stop](/fuck-powershell/cases/env-paths/async-child-holds-dir-after-stop/) · [atomic-rename-loses-to-scanner](/fuck-powershell/cases/env-paths/atomic-rename-loses-to-scanner/) · [cwd-locked-cannot-unlink](/fuck-powershell/cases/env-paths/cwd-locked-cannot-unlink/) · [unlink-while-open-ebusy](/fuck-powershell/cases/env-paths/unlink-while-open-ebusy/)

## econnreset

Connection reset by peer (ECONNRESET, ConnectionResetError).

[ios-rsd-one-connection-per-peer-evicts-remoted](/fuck-powershell/cases/services/ios-rsd-one-connection-per-peer-evicts-remoted/) (ios)

## eftype

Wrong file type for execution — e.g. attempting to CreateProcess a .ps1 script.

[get-command-where-disagree](/fuck-powershell/cases/aliases/get-command-where-disagree/) · [dot-sh-association-exits-zero](/fuck-powershell/cases/env-paths/dot-sh-association-exits-zero/)

## eilseq

A filesystem or runtime operation reports an illegal byte sequence, including an invalid filename byte sequence.

[macos-apfs-non-utf8-filenames](/fuck-powershell/cases/encoding/macos-apfs-non-utf8-filenames/) (macos)

## einval

Invalid argument from spawn — on Windows typically the .cmd/.bat hardening or malformed argv.

[macos-unix-socket-path-limit](/fuck-powershell/cases/env-paths/macos-unix-socket-path-limit/) (macos) · [macos-fd-duplication-floor-soft-limit](/fuck-powershell/cases/processes/macos-fd-duplication-floor-soft-limit/) (macos) · [spawn-npm-enoent-einval](/fuck-powershell/cases/aliases/spawn-npm-enoent-einval/) · [git-windows-global-config-nul](/fuck-powershell/cases/env-paths/git-windows-global-config-nul/)

## electron-node-bad-option

An Electron binary running as Node rejects app or Chromium flags with '<binary>: bad option: --flag' and exit 9, or exits 0 without a window when started bare.

[electron-run-as-node-leaks-into-electron-apps](/fuck-powershell/cases/env-paths/electron-run-as-node-leaks-into-electron-apps/) (macos, linux)

## electron-sandbox-startup-failure

an Electron app can fail to start when its Linux sandbox helper lacks its expected permissions

[electron-chrome-sandbox-setuid-root](/fuck-powershell/cases/permissions/electron-chrome-sandbox-setuid-root/) (linux)

## electron-updater-invalid-version

electron-updater rejects an application version that is not valid semver.

[linux-electron-unpackaged-invalid-updater-version](/fuck-powershell/cases/versions/linux-electron-unpackaged-invalid-updater-version/) (linux)

## emfile-open-files

Opening a file or socket fails with EMFILE when the process runs out of available file descriptors.

[open-file-soft-limit-emfile](/fuck-powershell/cases/processes/open-file-soft-limit-emfile/) (macos)

## empty-backup-path

A file replacement operation receives an empty backup path where a null backup name was intended, and fails; the cited incident does not record the exception text.

[powershell-nullstring-file-replace](/fuck-powershell/cases/args-quoting/powershell-nullstring-file-replace/)

## enametoolong

Win32 reports a path over the API ceiling as ERROR_FILENAME_EXCED_RANGE or ERROR_BUFFER_OVERFLOW; Node surfaces both as ENAMETOOLONG while Python maps the same code to ENOENT, so one wall is reported as two different problems.

[macos-path-max-1024](/fuck-powershell/cases/env-paths/macos-path-max-1024/) (macos) · [createprocess-cmdline-32767](/fuck-powershell/cases/args-quoting/createprocess-cmdline-32767/) · [max-path-260](/fuck-powershell/cases/env-paths/max-path-260/)

## enoent

File or command not found — on Windows often a PATHEXT/extension resolution miss, not a missing file.

[android-adb-shell-args-reparsed-by-device-shell](/fuck-powershell/cases/args-quoting/android-adb-shell-args-reparsed-by-device-shell/) (android) · [spawn-inaccessible-cwd](/fuck-powershell/cases/processes/spawn-inaccessible-cwd/) (macos, linux) · [debian-gdbus-separate-from-atspi](/fuck-powershell/cases/env-paths/debian-gdbus-separate-from-atspi/) (linux) · [xdg-open-missing-headless](/fuck-powershell/cases/env-paths/xdg-open-missing-headless/) (linux) · [linux-proc-self-exe-survives-unlink](/fuck-powershell/cases/processes/linux-proc-self-exe-survives-unlink/) (linux) · [systemd-user-unit-directory-manager-environment](/fuck-powershell/cases/services/systemd-user-unit-directory-manager-environment/) (linux) · [macos-no-bin-true](/fuck-powershell/cases/env-paths/macos-no-bin-true/) (macos) · [get-command-where-disagree](/fuck-powershell/cases/aliases/get-command-where-disagree/) · [npm-global-install-is-only-shims](/fuck-powershell/cases/aliases/npm-global-install-is-only-shims/) · [spawn-npm-enoent-einval](/fuck-powershell/cases/aliases/spawn-npm-enoent-einval/) · [appcontainer-derived-sid-unregistered](/fuck-powershell/cases/ci-agents/appcontainer-derived-sid-unregistered/) · [test-budget-sized-from-local-timing](/fuck-powershell/cases/ci-agents/test-budget-sized-from-local-timing/) · [bun-windows-numeric-exclusive-open-enoent](/fuck-powershell/cases/env-paths/bun-windows-numeric-exclusive-open-enoent/) · [cmd-unc-cwd-not-supported](/fuck-powershell/cases/env-paths/cmd-unc-cwd-not-supported/) · [file-url-encodes-backslash](/fuck-powershell/cases/env-paths/file-url-encodes-backslash/) · [file-url-pathname-drive-slash](/fuck-powershell/cases/env-paths/file-url-pathname-drive-slash/) · [msys-path-to-native-process](/fuck-powershell/cases/env-paths/msys-path-to-native-process/) · [native-realpath-removable-drive-enoent](/fuck-powershell/cases/env-paths/native-realpath-removable-drive-enoent/) · [pathext-bare-name-enoent](/fuck-powershell/cases/env-paths/pathext-bare-name-enoent/) · [test-path-trailing-whitespace](/fuck-powershell/cases/env-paths/test-path-trailing-whitespace/) · [dev-null-redirect](/fuck-powershell/cases/streams/dev-null-redirect/)

## envvar-not-found

Windows error 203 reports a missing environment variable.

[appcontainer-missing-localappdata](/fuck-powershell/cases/env-paths/appcontainer-missing-localappdata/)

## eperm

Operation not permitted — including WindowsApps appExecLink spawn denials.

[ubuntu-apparmor-userns-unshare-denied](/fuck-powershell/cases/permissions/ubuntu-apparmor-userns-unshare-denied/) (linux) · [tcc-grant-follows-binary-path](/fuck-powershell/cases/permissions/tcc-grant-follows-binary-path/) (macos) · [tcc-orphan-becomes-responsible-process](/fuck-powershell/cases/processes/tcc-orphan-becomes-responsible-process/) (macos) · [killed-run-contaminates-next-run](/fuck-powershell/cases/ci-agents/killed-run-contaminates-next-run/) · [async-child-holds-dir-after-stop](/fuck-powershell/cases/env-paths/async-child-holds-dir-after-stop/) · [atomic-rename-loses-to-scanner](/fuck-powershell/cases/env-paths/atomic-rename-loses-to-scanner/) · [file-symlink-needs-privilege](/fuck-powershell/cases/env-paths/file-symlink-needs-privilege/) · [fsync-readonly-handle-eperm](/fuck-powershell/cases/env-paths/fsync-readonly-handle-eperm/) · [icacls-inheritance-r-empty-dacl](/fuck-powershell/cases/env-paths/icacls-inheritance-r-empty-dacl/) · [readonly-destination-blocks-atomic-replace](/fuck-powershell/cases/env-paths/readonly-destination-blocks-atomic-replace/) · [recursive-mkdir-drive-root-eperm](/fuck-powershell/cases/env-paths/recursive-mkdir-drive-root-eperm/) · [unlink-while-open-ebusy](/fuck-powershell/cases/env-paths/unlink-while-open-ebusy/) · [windowsapps-alias-eperm](/fuck-powershell/cases/env-paths/windowsapps-alias-eperm/) · [wsl-unc-rejects-nt-acl](/fuck-powershell/cases/env-paths/wsl-unc-rejects-nt-acl/)

## etxtbsy

An attempt to execute a file open for writing fails with ETXTBSY, or text file busy.

[linux-fork-inherited-executable-writer-etxtbsy](/fuck-powershell/cases/processes/linux-fork-inherited-executable-writer-etxtbsy/) (linux)

## excluded-port-bind-eacces

A TCP bind reports access denied for a port covered by a Windows exclusion, even when no ordinary listener explains the port's unavailability. Access denial alone does not establish this cause.

[windows-excluded-tcp-port-ranges](/fuck-powershell/cases/env-paths/windows-excluded-tcp-port-ranges/)

## exit-code-leak

A handled or meaningless exit code propagates into step/process failure.

[pwsh-leaks-lastexitcode](/fuck-powershell/cases/exit-codes/pwsh-leaks-lastexitcode/) (windows, macos, linux) · [file-url-pathname-drive-slash](/fuck-powershell/cases/env-paths/file-url-pathname-drive-slash/) · [bun-windows-exit-code-truncation](/fuck-powershell/cases/exit-codes/bun-windows-exit-code-truncation/) · [explorer-exits-one](/fuck-powershell/cases/exit-codes/explorer-exits-one/) · [perl-alarm-raw-wait-status](/fuck-powershell/cases/exit-codes/perl-alarm-raw-wait-status/) · [winget-already-installed-nonzero](/fuck-powershell/cases/exit-codes/winget-already-installed-nonzero/)

## failed-to-connect-to-bus

systemctl --user reports "Failed to connect to bus" (no XDG_RUNTIME_DIR or no user bus) and the user unit is not installed, started or removed.

[systemctl-user-needs-runtime-dir](/fuck-powershell/cases/services/systemctl-user-needs-runtime-dir/) (linux)

## false-listener-refusal

A listener inspection rejects a valid listener because its input exceeds an assumed limit.

[linux-proc-tcp-table-unbounded](/fuck-powershell/cases/processes/linux-proc-tcp-table-unbounded/) (linux)

## fastfail

Windows reports a runtime that aborted itself with the fastfail code 0xC0000409, whose documented meaning is stack buffer overrun; a libuv assertion during teardown surfaces this way and misdescribes the cause.

[process-exit-fastfail-0xc0000409](/fuck-powershell/cases/exit-codes/process-exit-fastfail-0xc0000409/)

## file-access-denied

A process cannot open a file because filesystem access checks deny it permission.

[atomic-rename-replaces-file-ownership](/fuck-powershell/cases/permissions/atomic-rename-replaces-file-ownership/) (linux)

## git-process-crash

Git exits unsuccessfully while starting a subprocess.

[git-bash-msystem-path-mismatch](/fuck-powershell/cases/env-paths/git-bash-msystem-path-mismatch/)

## host-recording-in-progress

simctl io recordVideo exits 16 with NSPOSIXErrorDomain Code=16 "Resource busy" and "Host recording is already in progress".

[ios-simctl-recordvideo-sigterm-wedges-recorder](/fuck-powershell/cases/processes/ios-simctl-recordvideo-sigterm-wedges-recorder/) (ios)

## identity-check-refusal

A process identity check rejects an otherwise live process.

[ps-lstart-locale-timezone-mismatch](/fuck-powershell/cases/processes/ps-lstart-locale-timezone-mismatch/) (macos)

## image-bad-magic

A decoder rejects a captured image because the bytes do not begin with the PNG (89 50 4E 47) or JPEG (FF D8 FF) signature, typically because text was written into the same stream.

[android-exec-out-merges-stderr-and-exits-zero](/fuck-powershell/cases/streams/android-exec-out-merges-stderr-and-exits-zero/) (android)

## input-monitoring-prompt

macOS shows "<app> would like to receive keystrokes from any application" (Input Monitoring) although the app never asked for keyboard access.

[listen-only-event-tap-prompts-input-monitoring](/fuck-powershell/cases/permissions/listen-only-event-tap-prompts-input-monitoring/) (macos)

## input-text-npe

Exception occurred while executing 'text': java.lang.NullPointerException: Attempt to get length of null array at InputShellCommand.sendText.

[android-input-text-unmappable-chars-npe](/fuck-powershell/cases/encoding/android-input-text-unmappable-chars-npe/) (android)

## install-failed-test-only

Failure [INSTALL_FAILED_TEST_ONLY: Failed to install test-only apk. Did you forget to add -t?]

[android-install-failed-test-only](/fuck-powershell/cases/permissions/android-install-failed-test-only/) (android)

## install-failed-update-incompatible

Failure [INSTALL_FAILED_UPDATE_INCOMPATIBLE: Existing package <name> signatures do not match newer version; ignoring!] from adb install.

[android-install-failed-update-incompatible](/fuck-powershell/cases/permissions/android-install-failed-update-incompatible/) (android)

## invalid-batch-substitution

cmd.exe rejects a %~ batch-parameter substitution it cannot resolve, reports the usage as invalid and points the reader at CALL /? or FOR /?, then aborts the script with exit 255.

[cmd-rem-substitutes-parameters](/fuck-powershell/cases/parsing/cmd-rem-substitutes-parameters/)

## invalid-json

Downstream JSON parse failure after the shell shredded quoted arguments.

[windows-utf8-bom-json-parse](/fuck-powershell/cases/encoding/windows-utf8-bom-json-parse/) (windows, macos) · [ios-simctl-errors-print-usage-on-stdout](/fuck-powershell/cases/exit-codes/ios-simctl-errors-print-usage-on-stdout/) (ios) · [backslash-quote-ends-span](/fuck-powershell/cases/args-quoting/backslash-quote-ends-span/)

## invalid-url-scheme

Node's ESM loader rejects a specifier whose scheme is not file, data, or node; on Windows an absolute path supplies its drive letter as the scheme.

[dynamic-import-needs-file-url](/fuck-powershell/cases/env-paths/dynamic-import-needs-file-url/)

## invalid-window-handle

HRESULT 0x80070578, corresponding to Win32 error 1400 (invalid window handle), surfaced when an operation cannot use the expected window handle.

[powershell-direct-no-interactive-desktop](/fuck-powershell/cases/ci-agents/powershell-direct-no-interactive-desktop/)

## keychain-item-not-found

A lookup using incorrect Keychain attributes misses an existing item and may cause creation of a new encryption key.

[macos-electron-safestorage-keychain-account-name](/fuck-powershell/cases/permissions/macos-electron-safestorage-keychain-account-name/) (macos)

## keychain-locked

A credential or signing operation fails because the login keychain is locked or unavailable in its security session.

[launchagent-sessioncreate-locks-login-keychain](/fuck-powershell/cases/permissions/launchagent-sessioncreate-locks-login-keychain/) (macos)

## keychain-lookup-blocked

a locked login keychain can stall a headless credential lookup

[keychain-locked-headless](/fuck-powershell/cases/permissions/keychain-locked-headless/) (macos)

## lan-no-route

A LAN or multicast UDP send reports no route to host.

[macos-local-network-privacy-udp-denied](/fuck-powershell/cases/permissions/macos-local-network-privacy-udp-denied/) (macos)

## launchctl-bootstrap-failed

launchctl bootstrap reports an error, including Bootstrap failed: 5: Input/output error.

[launchctl-bootout-bootstrap-race](/fuck-powershell/cases/services/launchctl-bootout-bootstrap-race/) (macos)

## library-validation-rejected

A native library load fails because its code signature does not satisfy the process library validation policy.

[macos-hardened-runtime-extracted-addon-team-id](/fuck-powershell/cases/permissions/macos-hardened-runtime-extracted-addon-team-id/) (macos)

## lock-busy

A nonblocking lock attempt fails because a conflicting lock remains held.

[flock-inherited-description-survives-close](/fuck-powershell/cases/processes/flock-inherited-description-survives-close/) (linux, macos)

## loopback-connect-inconclusive

A local TCP connect times out or fails with connect EACCES instead of producing a usable refusal or connection, leaving the listener's presence undetermined.

[unused-loopback-connect-times-out](/fuck-powershell/cases/env-paths/unused-loopback-connect-times-out/)

## loopback-transport-error

A client fails to reach a service through a loopback endpoint.

[localhost-ipv6-only-listener-ipv4-refused](/fuck-powershell/cases/processes/localhost-ipv6-only-listener-ipv4-refused/) (macos)

## macos-ditto-zip-appledouble

OBSERVED: a macOS release dry run failed artifact verification because the ZIP contained AppleDouble ._ entries; the commit reports a real ditto check.

[macos-ditto-zip-appledouble](/fuck-powershell/cases/env-paths/macos-ditto-zip-appledouble/) (macos)

## macos-lsof-missing-from-path

OBSERVED: a Mac login PATH omitted `/usr/sbin`; a remote upgrade failed with “this host needs /proc or lsof” and stopped the old server, although `/usr/sbin/lsof` existed.

[macos-lsof-missing-from-path](/fuck-powershell/cases/env-paths/macos-lsof-missing-from-path/) (macos)

## malware-rejection-kill

The process is killed at start; syspolicyd logs "Terminating process due to Malware rejection".

[syspolicyd-kills-binary-replaced-after-exec](/fuck-powershell/cases/permissions/syspolicyd-kills-binary-replaced-after-exec/) (macos)

## missing-link-symbol

A linker cannot resolve a required symbol for the target platform.

[macos-glibc-malloc-trim-link](/fuck-powershell/cases/versions/macos-glibc-malloc-trim-link/) (macos)

## missing-shared-library

A dynamic loader cannot find a shared library required by an executable, preventing it from starting.

[ubuntu-cloud-node-missing-libatomic](/fuck-powershell/cases/versions/ubuntu-cloud-node-missing-libatomic/) (linux)

## module-not-found

A runtime reports 'Cannot find module' for a path the author never wrote, because a layer between the config and the loader rewrote it.

[tauri-package-resource-path](/fuck-powershell/cases/env-paths/tauri-package-resource-path/) (linux) · [config-string-eats-windows-path](/fuck-powershell/cases/parsing/config-string-eats-windows-path/)

## mojibake

Corrupted text output from encoding mismatches (UTF-16/BOM/ANSI vs UTF-8).

[bom-less-ps1-cp949](/fuck-powershell/cases/encoding/bom-less-ps1-cp949/) · [bomless-bat-oem-codepage](/fuck-powershell/cases/encoding/bomless-bat-oem-codepage/) · [oss-outfile-bom](/fuck-powershell/cases/encoding/oss-outfile-bom/) · [python-subprocess-locale-encoding](/fuck-powershell/cases/encoding/python-subprocess-locale-encoding/) · [redirected-ps-output-mojibake](/fuck-powershell/cases/encoding/redirected-ps-output-mojibake/) · [schtasks-xml-output-encoding](/fuck-powershell/cases/encoding/schtasks-xml-output-encoding/) · [tee-object-utf16](/fuck-powershell/cases/encoding/tee-object-utf16/) · [wsh-bomless-vbs-codepage](/fuck-powershell/cases/encoding/wsh-bomless-vbs-codepage/) · [ps51-vs-7-split](/fuck-powershell/cases/versions/ps51-vs-7-split/)

## mount-permission-denied

container root can lack permission to create a bind mount

[container-root-without-mount-capability](/fuck-powershell/cases/permissions/container-root-without-mount-capability/) (linux)

## multicall-process-name

OBSERVED on Ubuntu 26.04 with uutils 0.10.0: a test symlink named codex to /bin/sleep exited immediately with a requested utility mismatch, breaking two identity tests. The revised fixture also passed on macOS.

[multicall-process-name](/fuck-powershell/cases/processes/multicall-process-name/) (linux, macos)

## native-runtime-unavailable

A native program cannot execute as expected on a target lacking a required runtime DLL; the incident may provide no loader error text.

[rust-msvc-runtime-missing](/fuck-powershell/cases/versions/rust-msvc-runtime-missing/)

## nativecommanderror

PS 5.1 wrapper around native stderr lines when redirected under strict error preference.

[native-stderr-errorrecord](/fuck-powershell/cases/streams/native-stderr-errorrecord/)

## node-pty-helper-crash

A Windows node-pty helper crashes while its host is running under Node watch mode; the cited fix does not give an error message or stack trace.

[node-watch-conpty-helper-ipc](/fuck-powershell/cases/ci-agents/node-watch-conpty-helper-ipc/)

## not-a-git-repository

git reports 'not a git repository' or 'could not open ... for writing' for a path that exists, because the path reached git in a form it cannot open.

[canonicalize-verbatim-path](/fuck-powershell/cases/env-paths/canonicalize-verbatim-path/)

## not-a-powershell-script

-File refused a file lacking the .ps1 extension.

[ps-file-extension-dispatch](/fuck-powershell/cases/args-quoting/ps-file-extension-dispatch/)

## notarization-rejected

unsigned nested native addons can cause macOS notarization to reject an app

[macos-nested-code-signing](/fuck-powershell/cases/permissions/macos-nested-code-signing/) (macos)

## openssh-bad-permissions

OpenSSH reports bad permissions when a security check rejects permissions on an SSH file.

[openssh-config-acl-rejected](/fuck-powershell/cases/env-paths/openssh-config-acl-rejected/)

## owner-unverified

Startup refuses because the process recorded as owner cannot be verified.

[pid-reuse-stale-process-identity](/fuck-powershell/cases/processes/pid-reuse-stale-process-identity/) (linux)

## parameterbinding

Parameter binding failure — often an alias hijack or interpolated/mangled arguments.

[curl-alias](/fuck-powershell/cases/aliases/curl-alias/) · [english-and-not-separator](/fuck-powershell/cases/args-quoting/english-and-not-separator/) · [piped-iex-drops-params](/fuck-powershell/cases/args-quoting/piped-iex-drops-params/) · [utf8-bom-still-breaks-grep](/fuck-powershell/cases/encoding/utf8-bom-still-breaks-grep/) · [ps51-vs-7-split](/fuck-powershell/cases/versions/ps51-vs-7-split/)

## parsererror

PowerShell parser rejection — e.g. && on 5.1.

[prepended-text-displaces-utf8-bom](/fuck-powershell/cases/encoding/prepended-text-displaces-utf8-bom/) (windows, macos) · [ps-quoted-path-is-expression](/fuck-powershell/cases/args-quoting/ps-quoted-path-is-expression/) · [actions-default-shell](/fuck-powershell/cases/ci-agents/actions-default-shell/) · [ps51-no-and-and](/fuck-powershell/cases/versions/ps51-no-and-and/)

## pipe-eof-delayed

A reader waits for pipe EOF while a write descriptor remains open.

[bash-redirect-saved-fd-keeps-pipe-open](/fuck-powershell/cases/streams/bash-redirect-saved-fd-keeps-pipe-open/) (macos)

## playwright-unsupported-platform

Playwright reports that a browser build is unsupported for the detected host platform.

[playwright-ubuntu-unsupported-distro](/fuck-powershell/cases/versions/playwright-ubuntu-unsupported-distro/) (linux)

## pnpm-invalid-patch

pnpm reports that a dependency patch is invalid or cannot be applied.

[autocrlf-invalid-pnpm-patch](/fuck-powershell/cases/encoding/autocrlf-invalid-pnpm-patch/)

## process-timeout

A caller reports that a subprocess or CLI operation exceeded its deadline.

[android-boot-completed-before-package-manager](/fuck-powershell/cases/services/android-boot-completed-before-package-manager/) (android) · [bun-spawnsync-timeout-hang](/fuck-powershell/cases/processes/bun-spawnsync-timeout-hang/) (macos, linux) · [macos-lsof-removable-volume-stall](/fuck-powershell/cases/env-paths/macos-lsof-removable-volume-stall/) (macos) · [electron-execpath-child-launches-gui-app](/fuck-powershell/cases/processes/electron-execpath-child-launches-gui-app/) (macos) · [orphan-child-inherited-pipe-holds-eof](/fuck-powershell/cases/streams/orphan-child-inherited-pipe-holds-eof/) (macos) · [powershell-cold-module-autoload-timeout](/fuck-powershell/cases/ci-agents/powershell-cold-module-autoload-timeout/) · [scheduled-task-default-below-normal-priority](/fuck-powershell/cases/ci-agents/scheduled-task-default-below-normal-priority/)

## propertynotfound

StrictMode throw on missing property access.

[strictmode-missing-property](/fuck-powershell/cases/versions/strictmode-missing-property/)

## pssecurityexception

Execution policy refused to run a script file.

[npm-ps1-not-comspec](/fuck-powershell/cases/aliases/npm-ps1-not-comspec/) · [execution-policy-file-block](/fuck-powershell/cases/ci-agents/execution-policy-file-block/)

## python-not-found

The Microsoft Store alias exits 9009 printing 'Python was not found; run without arguments to install from the Microsoft Store' instead of running an interpreter.

[windowsapps-python3-stub-needs-probe](/fuck-powershell/cases/env-paths/windowsapps-python3-stub-needs-probe/)

## scan-incomplete-refusal

An operation is refused because a file or process scan is classified as incomplete.

[linux-lsof-fuse-portal-warning](/fuck-powershell/cases/exit-codes/linux-lsof-fuse-portal-warning/) (linux)

## sdk-location-conflict

Several environment variables and/or system properties contain different paths to the SDK.

[android-sdk-root-and-home-disagree](/fuck-powershell/cases/env-paths/android-sdk-root-and-home-disagree/) (android)

## seatbelt-object-too-large

Seatbelt rejects a profile with a data object length exceeding 65535 bytes.

[macos-seatbelt-profile-object-limit](/fuck-powershell/cases/permissions/macos-seatbelt-profile-object-limit/) (macos)

## service-probe-unknown

A service query cannot be classified and the caller reports an unknown state despite a missing-service diagnostic.

[sc-exe-error-on-stdout](/fuck-powershell/cases/streams/sc-exe-error-on-stdout/)

## shell-unbound-variable

A shell running with nounset aborts with an unbound variable error.

[macos-bash32-empty-array-nounset](/fuck-powershell/cases/versions/macos-bash32-empty-array-nounset/) (macos)

## signal-permission

A process signal probe fails because the caller lacks permission.

[kill-zero-eperm-not-dead](/fuck-powershell/cases/processes/kill-zero-eperm-not-dead/) (linux)

## sigpipe-pipeline

A pipeline reports failure after an upstream writer receives SIGPIPE.

[pipefail-early-reader-sigpipe](/fuck-powershell/cases/exit-codes/pipefail-early-reader-sigpipe/) (linux)

## sqlite-busy

SQLite returns SQLITE_BUSY ("database is locked") when a connection cannot obtain a required lock before its busy timeout expires.

[sqlite-busy-timeout-zero-fails-commit](/fuck-powershell/cases/processes/sqlite-busy-timeout-zero-fails-commit/) (macos, linux)

## sqlite-open

A SQLite database open fails.

[sqlite-nofollow-macos-var-symlink](/fuck-powershell/cases/env-paths/sqlite-nofollow-macos-var-symlink/) (macos)

## sqlite-preflight-refusal

An application refuses a preflight after a SQLite read fails.

[sqlite-wal-readonly-missing-shm](/fuck-powershell/cases/env-paths/sqlite-wal-readonly-missing-shm/) (macos)

## ssh-command-failure

A Git operation using an SSH transport fails when the SSH command cannot use the intended identity or arguments.

[git-ssh-command-windows-key-path](/fuck-powershell/cases/args-quoting/git-ssh-command-windows-key-path/) (windows, macos) · [macos-open-over-ssh-inherits-ssh-environment](/fuck-powershell/cases/env-paths/macos-open-over-ssh-inherits-ssh-environment/) (macos)

## ssh-invalid-quotes

An SSH client reports invalid quotes while parsing an option or configuration input.

[msys-openssh-windows-paths](/fuck-powershell/cases/env-paths/msys-openssh-windows-paths/)

## stack-overflow

A thread exhausts its stack and the process aborts or a test fails.

[rust-debug-async-future-stack-overflow](/fuck-powershell/cases/processes/rust-debug-async-future-stack-overflow/) (macos, linux)

## stale-accessibility-grant

An Accessibility setting appears enabled while an actual accessibility operation is refused.

[macos-accessibility-enabled-but-denied-after-update](/fuck-powershell/cases/permissions/macos-accessibility-enabled-but-denied-after-update/) (macos)

## stale-file-identity-refusal

A tool reports that its managed file was replaced and refuses to repair it because a stored file identity no longer matches.

[apfs-device-number-changes-after-reboot](/fuck-powershell/cases/env-paths/apfs-device-number-changes-after-reboot/) (macos)

## swift-sdk-unsupported

Swift module build fails because the selected SDK is not supported by the installed compiler.

[macos-swift-sdk-compiler-version-mismatch](/fuck-powershell/cases/versions/macos-swift-sdk-compiler-version-mismatch/) (macos)

## syntaxerror

An interpreter reports a syntax error in a file that is valid in the language it was actually written in, because something else chose which interpreter would run it.

[caller-picks-interpreter-not-shebang](/fuck-powershell/cases/env-paths/caller-picks-interpreter-not-shebang/) (windows, macos)

## tar-extraction-failed

Archive extraction exits unsuccessfully.

[gnu-tar-windows-drive-colon](/fuck-powershell/cases/env-paths/gnu-tar-windows-drive-colon/)

## task-registration-not-visible

An installer reports that its scheduled task is not installed immediately after a create operation, even though the task may become visible on a later query.

[scheduler-registration-view-lags](/fuck-powershell/cases/ci-agents/scheduler-registration-view-lags/)

## tcc-prompt-hang

A file operation blocks in open() while a TCC consent prompt waits for a click; with nobody at the screen it waits indefinitely.

[tcc-grant-follows-binary-path](/fuck-powershell/cases/permissions/tcc-grant-follows-binary-path/) (macos) · [tcc-orphan-becomes-responsible-process](/fuck-powershell/cases/processes/tcc-orphan-becomes-responsible-process/) (macos)

## terminal-killed

The user's interactive session terminates because script text ran in-session (iex + exit).

[irm-iex-kills-host](/fuck-powershell/cases/exit-codes/irm-iex-kills-host/)

## test-timeout

"this test timed out after N ms" from the test runner: the body was aborted, not an assertion. Children it spawned are still running until the runner reaps them at the end.

[aside-sync-resources-outlive-isolate-file](/fuck-powershell/cases/ci-agents/aside-sync-resources-outlive-isolate-file/) · [bun-windows-unref-drain-timer](/fuck-powershell/cases/ci-agents/bun-windows-unref-drain-timer/) · [test-budget-sized-from-local-timing](/fuck-powershell/cases/ci-agents/test-budget-sized-from-local-timing/) · [windows-af-unix-missed-close](/fuck-powershell/cases/streams/windows-af-unix-missed-close/)

## uiautomation-already-registered

IllegalStateException: UiAutomationService ... already registered!

[android-single-uiautomation-connection](/fuck-powershell/cases/processes/android-single-uiautomation-connection/) (android)

## unexpected-at-this-time

cmd.exe reports a token it cannot place as '<token> was unexpected at this time', naming the token rather than whatever displaced the line that produced it.

[cmd-bom-displaces-label](/fuck-powershell/cases/encoding/cmd-bom-displaces-label/) · [cmd-date-parentheses-break-block](/fuck-powershell/cases/parsing/cmd-date-parentheses-break-block/)

## unexpected-prompt

A program incorrectly prompts for interactive input when stdin is not a terminal.

[char-device-is-not-terminal](/fuck-powershell/cases/streams/char-device-is-not-terminal/) (macos, linux)

## unhandled-rejection

"Unhandled error between tests" (Bun) or an unhandledRejection event: a promise rejected with no awaiter, typically a race branch that lost and was rejected later by a kill or teardown.

[test-budget-sized-from-local-timing](/fuck-powershell/cases/ci-agents/test-budget-sized-from-local-timing/)

## unknown-arguments

A CLI reports prose words as unknown flags because the shell split one argument into many.

[systemctl-value-unsupported-old-systemd](/fuck-powershell/cases/versions/systemctl-value-unsupported-old-systemd/) (linux) · [prose-as-unknown-flags](/fuck-powershell/cases/args-quoting/prose-as-unknown-flags/)

## unset-variable

StrictMode 'variable cannot be retrieved' from unintended string interpolation.

[dq-regex-interpolates](/fuck-powershell/cases/args-quoting/dq-regex-interpolates/)

## user-namespace-unmapped-root-ownership

OBSERVED: in proof run 44062651705, server test shards had 11 and 23 failures when host root-owned ancestors appeared as uid 65534 in the bubblewrap user namespace.

[user-namespace-unmapped-root-ownership](/fuck-powershell/cases/permissions/user-namespace-unmapped-root-ownership/) (linux)

## vacuous-pass

A test reports pass but its assertion cannot fail on this platform: the property it checks is never observed, so a broken implementation would pass identically. Worse than a failure because it is invisible.

[ntfs-atime-disabled-by-default](/fuck-powershell/cases/env-paths/ntfs-atime-disabled-by-default/)

## watch-timeout

A test times out while awaiting a filesystem notification.

[macos-fsevents-delayed-delivery](/fuck-powershell/cases/env-paths/macos-fsevents-delayed-delivery/) (macos)

## window-redraw-timeout

A window capture is refused because a requested redraw did not finish before its deadline.

[mutter-headless-no-output-gtk-frame-clock](/fuck-powershell/cases/versions/mutter-headless-no-output-gtk-frame-clock/) (linux)

## windows-heap-corruption

A Windows process terminates with STATUS_HEAP_CORRUPTION, 0xC0000374.

[node-pty-failed-conpty-double-close](/fuck-powershell/cases/exit-codes/node-pty-failed-conpty-double-close/)

## windows-invalid-filename

A file or directory operation fails because a path component contains a character reserved by ordinary Windows naming rules; runtime-specific error codes and messages vary.

[windows-filename-forbidden-characters](/fuck-powershell/cases/env-paths/windows-filename-forbidden-characters/)

## wsh-engine-unavailable

A Windows Script Host script cannot execute because its required scripting engine is unavailable; the exact error depends on the host configuration.

[optional-vbscript-wsh-launcher](/fuck-powershell/cases/versions/optional-vbscript-wsh-launcher/)

## xcrun-unable-to-find-utility

xcrun: error: unable to find utility "<tool>", not a developer tool or in PATH (exit 72).

[ios-simctl-needs-xcode-developer-dir](/fuck-powershell/cases/env-paths/ios-simctl-needs-xcode-developer-dir/) (ios)

