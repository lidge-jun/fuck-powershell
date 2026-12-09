---
title: Mechanisms
description: Root causes shared across cases.
---

## absent builtin noop

POSIX builtins absent in PowerShell (command -v) parse as argument noise and fail silently instead of erroring.

Cases: [command-v-noop](/fuck-powershell/cases/aliases/command-v-noop/)

## folder lookup answers empty instead of failing

A known-folder lookup verifies the directory before answering and returns an empty string rather than an error when it is absent, and that empty string is a valid argument to every path function downstream, so the failure becomes a relative path instead of an exception.

Cases: [known-folder-empty-not-error](/fuck-powershell/cases/env-paths/known-folder-empty-not-error/)

## non-atomic ACL mutation order

Windows permissions are changed by a sequence of separate mutations with no atomic replace, and removing inheritance takes effect immediately, so an interrupted restrict-then-grant order leaves an empty DACL that denies everyone including the owner.

Cases: [icacls-inheritance-r-empty-dacl](/fuck-powershell/cases/env-paths/icacls-inheritance-r-empty-dacl/)

## adb exec-out runs raw without the shell protocol

adb exec-out runs the device command as a raw subprocess without the shell protocol: after a successful connection the client exits 0 whatever the command returned, and the command's stderr shares the stdout socket, so warnings and usage text are mixed into binary output.

Cases: [android-exec-out-merges-stderr-and-exits-zero](/fuck-powershell/cases/streams/android-exec-out-merges-stderr-and-exits-zero/) (android)

## adb client and server must share a version

An adb client that finds a per-host adb server of a different version kills it and starts its own, dropping the connections other tools held through it.

Cases: [android-adb-server-client-version-mismatch](/fuck-powershell/cases/versions/android-adb-server-client-version-mismatch/) (android)

## adb shell exit status needs the shell protocol

adb shell returns the remote exit code only when the client and the device's adbd both use the shell protocol (Android 7.0+); otherwise, or with -x, it returns 0 after a successful connection.

Cases: [android-adb-shell-exit-status-zero-without-shell-protocol](/fuck-powershell/cases/exit-codes/android-adb-shell-exit-status-zero-without-shell-protocol/) (android)

## adb shell translates line endings

adb shell is a terminal path that can translate LF to CRLF, corrupting binary data; adb exec-out carries raw bytes.

Cases: [android-adb-shell-binary-output-crlf](/fuck-powershell/cases/streams/android-adb-shell-binary-output-crlf/) (android)

## adb shell re-parses arguments on the device

adb shell joins its arguments with spaces into one command line that the device's /system/bin/sh parses again, so host quoting or an argv array does not protect spaces or shell syntax.

Cases: [android-adb-shell-args-reparsed-by-device-shell](/fuck-powershell/cases/args-quoting/android-adb-shell-args-reparsed-by-device-shell/) (android) · [android-input-text-percent-s-becomes-space](/fuck-powershell/cases/args-quoting/android-input-text-percent-s-becomes-space/) (android)

## adb needs exactly one target device

With several devices or emulators attached and no -s, -d, -e, -t or ANDROID_SERIAL, adb refuses a device command instead of choosing one.

Cases: [android-adb-more-than-one-device](/fuck-powershell/cases/ci-agents/android-adb-more-than-one-device/) (android)

## alias shadowing

Built-in aliases (curl, wget) and PATH shims shadow the binaries users intend to run.

Cases: [curl-alias](/fuck-powershell/cases/aliases/curl-alias/) · [timeout-is-not-a-command-wrapper](/fuck-powershell/cases/aliases/timeout-is-not-a-command-wrapper/) · [ps51-vs-7-split](/fuck-powershell/cases/versions/ps51-vs-7-split/)

## AltGr is reported as Ctrl+Alt

Windows implements right Alt as Ctrl plus Alt, so a character typed with AltGr arrives carrying both modifiers and any handler treating Ctrl as a shortcut prefix silently consumes real text, but only on layouts that need AltGr to produce it.

Cases: [altgr-reports-as-ctrl-alt](/fuck-powershell/cases/parsing/altgr-reports-as-ctrl-alt/)

## ancestor watcher receives child-list change ticks

On Windows a watched parent can report a change to a child directory when entries inside that child are added or removed. Treating the notification as ancestor replacement can trigger a reconciliation that changes the child list again.

Cases: [ancestor-watch-child-churn](/fuck-powershell/cases/env-paths/ancestor-watch-child-churn/)

## SDK location variables must agree

ANDROID_SDK_ROOT is deprecated; when it is set, Android Studio and the Android Gradle plugin check that it matches ANDROID_HOME and fail on a mismatch.

Cases: [android-sdk-root-and-home-disagree](/fuck-powershell/cases/env-paths/android-sdk-root-and-home-disagree/) (android)

## testOnly apps need an installer that allows test packages

An APK with android:testOnly=true installs only through adb when the install allows test packages (adb install -t).

Cases: [android-install-failed-test-only](/fuck-powershell/cases/permissions/android-install-failed-test-only/) (android)

## APFS rejects invalid UTF-8 names

On the observed macOS APFS filesystem, creating a filename containing invalid UTF-8 bytes fails with EILSEQ.

Cases: [macos-apfs-non-utf8-filenames](/fuck-powershell/cases/encoding/macos-apfs-non-utf8-filenames/) (macos)

## app execution alias stub

A Microsoft Store App Execution Alias is a real file that resolves by name and, when run, advertises the Store instead of starting the program. Presence checks all pass and only execution disagrees.

Cases: [windowsapps-python3-stub-needs-probe](/fuck-powershell/cases/env-paths/windowsapps-python3-stub-needs-probe/)

## AppArmor user namespace restriction

Ubuntu AppArmor user namespace restrictions can deny unprivileged namespace setup depending on the calling executable and policy.

Cases: [ubuntu-apparmor-userns-unshare-denied](/fuck-powershell/cases/permissions/ubuntu-apparmor-userns-unshare-denied/) (linux)

## AppContainer environment missing LOCALAPPDATA

A replacement environment omitting LOCALAPPDATA can prevent an AppContainer launch.

Cases: [appcontainer-missing-localappdata](/fuck-powershell/cases/env-paths/appcontainer-missing-localappdata/)

## unregistered AppContainer profile

Deriving an AppContainer SID does not create a registered profile.

Cases: [appcontainer-derived-sid-unregistered](/fuck-powershell/cases/ci-agents/appcontainer-derived-sid-unregistered/)

## append handle lacks truncate access

On Windows a Rust append-only file handle lacks FILE_WRITE_DATA, which SetEndOfFile requires to change the file length; appending can work while set_len is denied.

Cases: [rust-append-handle-cannot-truncate](/fuck-powershell/cases/env-paths/rust-append-handle-cannot-truncate/)

## appexeclink

WindowsApps store aliases are zero-byte IO_REPARSE_TAG_APPEXECLINK files that pass stat probes but EPERM on spawn.

Cases: [git-merge-driver-sh-escapes](/fuck-powershell/cases/args-quoting/git-merge-driver-sh-escapes/) · [windowsapps-alias-eperm](/fuck-powershell/cases/env-paths/windowsapps-alias-eperm/)

## Apple Silicon Intel translation

An Intel-only macOS executable requires Rosetta translation to run on Apple Silicon.

Cases: [apple-silicon-x64-needs-rosetta](/fuck-powershell/cases/versions/apple-silicon-x64-needs-rosetta/) (macos)

## asynchronous pipe stream error

An in-flight pipe write can report failure via an asynchronous stream error event.

Cases: [linux-child-stdin-epipe-async](/fuck-powershell/cases/streams/linux-child-stdin-epipe-async/) (linux)

## bash saved redirect fd

A shell can save a copy of a redirected file descriptor and keep its underlying pipe open during a command.

Cases: [bash-redirect-saved-fd-keeps-pipe-open](/fuck-powershell/cases/streams/bash-redirect-saved-fd-keeps-pipe-open/) (macos)

## bom displaced by prepend

Prepending text before a leading BOM moves document metadata into the content.

Cases: [prepended-text-displaces-utf8-bom](/fuck-powershell/cases/encoding/prepended-text-displaces-utf8-bom/) (windows, macos)

## bom sniffing

Windows PowerShell 5.1 decides a script file's encoding by BOM presence; no BOM means the legacy ANSI code page.

Cases: [bom-less-ps1-cp949](/fuck-powershell/cases/encoding/bom-less-ps1-cp949/) · [cmd-bom-displaces-label](/fuck-powershell/cases/encoding/cmd-bom-displaces-label/)

## boot_completed precedes service readiness

sys.boot_completed=1 marks the end of boot, not that system services such as the package manager already answer promptly.

Cases: [android-boot-completed-before-package-manager](/fuck-powershell/cases/services/android-boot-completed-before-package-manager/) (android)

## BROWSER is run by the program that reads it

The program that reads BROWSER decides how to run it, usually with the URL as one argument and no escaping. On Windows a .cmd or .bat value then runs through cmd.exe, which splits the URL at &; the user who set the variable cannot add escaping.

Cases: [browser-env-cmd-wrapper-splits-url](/fuck-powershell/cases/args-quoting/browser-env-cmd-wrapper-splits-url/)

## Bun asynchronous pull cancellation crash

Canceling a stream while an asynchronous pull is active can coincide with a Bun runtime crash.

Cases: [bun-async-pull-cancel-segfault](/fuck-powershell/cases/streams/bun-async-pull-cancel-segfault/) (macos, linux)

## Bun empty child PATH substitution

An explicitly empty PATH is replaced by an inherited nonempty PATH in the observed Bun version.

Cases: [bun-empty-path-child-inheritance](/fuck-powershell/cases/env-paths/bun-empty-path-child-inheritance/) (macos)

## Bun Windows deleted environment property remains readable

In the reported Bun Windows version a deleted process.env key disappears from enumeration while direct lookup still returns the old value.

Cases: [bun-windows-deleted-env-stale](/fuck-powershell/cases/env-paths/bun-windows-deleted-env-stale/)

## Bun native HTTP response buffering

The native response sink can drain a JavaScript stream while an HTTP client is not reading.

Cases: [bun-native-http-sink-eager-buffering](/fuck-powershell/cases/streams/bun-native-http-sink-eager-buffering/) (macos)

## Bun child inherits a Windows listener handle

On affected Windows Bun versions, a spawned child may inherit a listener handle and keep its port bound after the parent closes its own handle or exits.

Cases: [bun-windows-child-inherits-listener](/fuck-powershell/cases/env-paths/bun-windows-child-inherits-listener/)

## Bun npm postinstall placeholder

The Bun npm package initially contains a small executable placeholder that its postinstall replaces with the runtime. A concurrent launcher can see the path before the runtime is ready, or the placeholder can persist when scripts do not run.

Cases: [bun-npm-placeholder-exit-216](/fuck-powershell/cases/versions/bun-npm-placeholder-exit-216/)

## bun payload invalid signature

a Bun standalone executable can be killed by macOS code signature validation

Cases: [macos-bun-standalone-invalid-signature](/fuck-powershell/cases/permissions/macos-bun-standalone-invalid-signature/) (macos)

## Bun spawnSync finalizer poll drift

A finalizer changes a cached synchronous spawn loop poll count, preventing later child exits from being observed.

Cases: [bun-spawnsync-timeout-hang](/fuck-powershell/cases/processes/bun-spawnsync-timeout-hang/) (macos, linux)

## Bun tee and pull rewrite stall

A Bun stream path combining tee with a JavaScript pull-based rewrite can stall before forwarding response events on the observed Darwin configuration.

Cases: [bun-darwin-tee-stream-rewrite-stalls](/fuck-powershell/cases/streams/bun-darwin-tee-stream-rewrite-stalls/) (macos)

## Reported Bun Windows child exit status truncation

A Windows child exit status reported by Bun is observed as a smaller number consistent with retaining only its low eight bits; broader version and status coverage is unconfirmed.

Cases: [bun-windows-exit-code-truncation](/fuck-powershell/cases/exit-codes/bun-windows-exit-code-truncation/)

## Numeric exclusive-create flags can fail to create a file in Bun on Windows

Bun on Windows was reported to open a numeric O_WRONLY or O_CREAT or O_EXCL flag combination without the create bit, so an exclusive create of a new file fails with ENOENT. The string flag wx is the usual equivalent; affected Bun versions are not recorded.

Cases: [bun-windows-numeric-exclusive-open-enoent](/fuck-powershell/cases/env-paths/bun-windows-numeric-exclusive-open-enoent/)

## Bun Windows unreferenced drain timer

In reported Bun Windows CI shutdown and stream-drain states, an unreferenced timer used to complete a pending drain did not run, leaving the drain unresolved. The exact runtime conditions and internal event-loop cause are not established.

Cases: [bun-windows-unref-drain-timer](/fuck-powershell/cases/ci-agents/bun-windows-unref-drain-timer/)

## bun windowstyle argv reject

Bun 1.3.14 Windows spawn fails outright when powershell.exe argv contains the -WindowStyle Hidden pair.

Cases: [bun-ps-windowstyle-argv](/fuck-powershell/cases/args-quoting/bun-ps-windowstyle-argv/)

## caller chosen interpreter

On Windows the interpreter is chosen by the caller, by file association, or by PATHEXT, and none of them reads the shebang. A file can be valid in one language and executed as another.

Cases: [caller-picks-interpreter-not-shebang](/fuck-powershell/cases/env-paths/caller-picks-interpreter-not-shebang/) (windows, macos)

## case-insensitive filesystem, case-sensitive containers

NTFS matches paths without regard to case while preserving the casing written, so two spellings name one file, but every ordinary string container treats them as distinct keys and the same lowercasing fix would be wrong on a case-sensitive filesystem.

Cases: [path-case-sensitive-map](/fuck-powershell/cases/env-paths/path-case-sensitive-map/) (windows, macos)

## Windows directory case sensitivity

A Windows directory can use case-sensitive name lookup, allowing entries that differ only by case to name distinct objects.

Cases: [windows-case-sensitive-directory-lowercase](/fuck-powershell/cases/env-paths/windows-case-sensitive-directory-lowercase/)

## cgroup memory limit

A Linux cgroup and its ancestors can constrain memory independently of machine-wide available memory.

Cases: [linux-cgroup-memory-availability](/fuck-powershell/cases/processes/linux-cgroup-memory-availability/) (linux)

## character device is not necessarily a terminal

A character-device file type includes devices that do not support terminal operations.

Cases: [char-device-is-not-terminal](/fuck-powershell/cases/streams/char-device-is-not-terminal/) (macos, linux)

## child environment missing Windows bootstrap state

A spawn given a replacement environment drops OS variables a Windows child may need, such as SystemRoot, windir, TEMP and TMP. One project's authors attributed a child that died before its first output to missing SystemRoot (system DLL loading); its Windows shard passed after several changes that included forwarding these variables.

Cases: [child-env-missing-systemroot](/fuck-powershell/cases/env-paths/child-env-missing-systemroot/)

## A descriptor created before close-on-exec is set may be inherited across a concurrent spawn

A descriptor created before close-on-exec is set may be inherited across a concurrent spawn.

Cases: [macos-nonatomic-cloexec-spawn-race](/fuck-powershell/cases/processes/macos-nonatomic-cloexec-spawn-race/) (macos)

## ClosePseudoConsole signals only attached clients

ClosePseudoConsole sends CTRL_CLOSE_EVENT only to processes still attached to the pseudoconsole. Children that got their own console (start, Start-Process) or none (detached) keep running after the terminal closes; only a kill-on-close Job Object around the root ends them.

Cases: [kill-hits-one-pid-or-the-whole-tree](/fuck-powershell/cases/exit-codes/kill-hits-one-pid-or-the-whole-tree/)

## cmd bat spawn hardening

Node CVE-2024-27980 hardening: spawning .bat/.cmd without shell errors EINVAL (18.20.2/20.12.2/21.7.3+).

Cases: [spawn-npm-enoent-einval](/fuck-powershell/cases/aliases/spawn-npm-enoent-einval/)

## cmd percent expansion affects block syntax

In a parenthesized cmd batch block, percent expansion can introduce a closing parenthesis into the parsed command text, closing the block early and disrupting the script.

Cases: [cmd-date-parentheses-break-block](/fuck-powershell/cases/parsing/cmd-date-parentheses-break-block/)

## cmd reparse

Any command line routed through cmd.exe is re-tokenized; metacharacters and newlines inside arguments become command syntax.

Cases: [shell-true-fallback-injects](/fuck-powershell/cases/args-quoting/shell-true-fallback-injects/) (windows, macos) · [get-command-where-disagree](/fuck-powershell/cases/aliases/get-command-where-disagree/) · [browser-env-cmd-wrapper-splits-url](/fuck-powershell/cases/args-quoting/browser-env-cmd-wrapper-splits-url/) · [cmd-shim-reparses-argv](/fuck-powershell/cases/args-quoting/cmd-shim-reparses-argv/) · [cmd-start-ampersand-splits](/fuck-powershell/cases/args-quoting/cmd-start-ampersand-splits/)

## cold module autoload discovery

Resolving an unloaded PowerShell command can require module discovery; with a cold module analysis cache, that work can consume a bounded invocation's deadline before the requested operation completes.

Cases: [powershell-cold-module-autoload-timeout](/fuck-powershell/cases/ci-agents/powershell-cold-module-autoload-timeout/)

## collection unrolling

PowerShell unrolls pipelines: zero items become null, one item loses its array, many become Object[] — types change with count.

Cases: [get-content-scalar-collapse](/fuck-powershell/cases/collections/get-content-scalar-collapse/) · [return-does-not-mean-return](/fuck-powershell/cases/collections/return-does-not-mean-return/) · [if-nativecmd-truthiness](/fuck-powershell/cases/exit-codes/if-nativecmd-truthiness/)

## CreateProcess command line capped at 32767

CreateProcess limits the whole assembled command line to 32767 characters and reports the overflow with the same Win32 code used for an over-long path, so a payload passed as an argument fails under an error that describes filenames.

Cases: [createprocess-cmdline-32767](/fuck-powershell/cases/args-quoting/createprocess-cmdline-32767/)

## comparison as filter

Comparison operators against a collection FILTER it (returning matching elements) instead of returning a boolean.

Cases: [ne-filters-instead-of-compares](/fuck-powershell/cases/collections/ne-filters-instead-of-compares/)

## console allocation

Console-subsystem binaries get a new console at CreateProcess when the parent has none — before any flag is parsed.

Cases: [windowstyle-hidden-vs-windowshide](/fuck-powershell/cases/args-quoting/windowstyle-hidden-vs-windowshide/) · [detached-child-console-windows](/fuck-powershell/cases/ci-agents/detached-child-console-windows/) · [scheduled-console-host-allocates-console](/fuck-powershell/cases/ci-agents/scheduled-console-host-allocates-console/)

## container missing mount capability

container root can lack permission to create a bind mount

Cases: [container-root-without-mount-capability](/fuck-powershell/cases/permissions/container-root-without-mount-capability/) (linux)

## CRLF residue after LF-only splitting

Windows tools end lines with CRLF, so splitting text on LF alone leaves a trailing CR on every line; exact comparisons and anchored patterns then fail against a character that is invisible in editors, diffs, and terminal output.

Cases: [autocrlf-shebang-cr](/fuck-powershell/cases/encoding/autocrlf-shebang-cr/) (windows, macos, linux) · [lf-pure-transform-mixes-eol](/fuck-powershell/cases/encoding/lf-pure-transform-mixes-eol/) (windows, macos) · [split-n-leaves-cr](/fuck-powershell/cases/encoding/split-n-leaves-cr/) (windows, macos) · [cmd-lf-drops-first-byte](/fuck-powershell/cases/encoding/cmd-lf-drops-first-byte/)

## culture parsing

Numeric/date casts honor the host culture; comma-decimal locales parse differently than invariant culture.

Cases: [culture-comma-decimal-cast](/fuck-powershell/cases/parsing/culture-comma-decimal-cast/)

## cwd handle held

Windows holds a process's current directory as an open handle without FILE_SHARE_DELETE for as long as it is the cwd, so the directory cannot be unlinked until some process chdir()s away. POSIX keeps only an inode reference, so the name can go while the process stays inside.

Cases: [cwd-locked-cannot-unlink](/fuck-powershell/cases/env-paths/cwd-locked-cannot-unlink/)

## A printf format that escapes double quotes produces invalid JSON under dash

Single-quoted shell strings pass the backslash to printf. Dash retains this unsupported escape in the format, while Bash drops it; the stray backslash makes the generated JSON invalid.

Cases: [dash-printf-backslash-double-quote](/fuck-powershell/cases/parsing/dash-printf-backslash-double-quote/) (linux)

## debian gdbus separate package

Debian packages the gdbus executable separately from the AT-SPI service, so the service can work while a helper that invokes gdbus cannot start.

Cases: [debian-gdbus-separate-from-atspi](/fuck-powershell/cases/env-paths/debian-gdbus-separate-from-atspi/) (linux)

## default encoding

5.1 cmdlets default to UTF-16LE or ANSI when writing; 7 defaults to BOM-less UTF-8 — same code, different bytes.

Cases: [bom-less-ps1-cp949](/fuck-powershell/cases/encoding/bom-less-ps1-cp949/) · [bomless-bat-oem-codepage](/fuck-powershell/cases/encoding/bomless-bat-oem-codepage/) · [oss-outfile-bom](/fuck-powershell/cases/encoding/oss-outfile-bom/) · [redirected-ps-output-mojibake](/fuck-powershell/cases/encoding/redirected-ps-output-mojibake/) · [tee-object-utf16](/fuck-powershell/cases/encoding/tee-object-utf16/) · [utf8-bom-still-breaks-grep](/fuck-powershell/cases/encoding/utf8-bom-still-breaks-grep/) · [wsh-bomless-vbs-codepage](/fuck-powershell/cases/encoding/wsh-bomless-vbs-codepage/) · [ps51-vs-7-split](/fuck-powershell/cases/versions/ps51-vs-7-split/)

## default shell selection

CI runners pick a default shell per OS (pwsh on windows-latest); unmarked run: steps inherit it.

Cases: [actions-default-shell](/fuck-powershell/cases/ci-agents/actions-default-shell/) · [npm-script-runs-under-cmd](/fuck-powershell/cases/ci-agents/npm-script-runs-under-cmd/)

## deleted directory watch can repeat removal events

A Windows directory watcher can continue reporting removals after its watched directory has disappeared, so a consumer that assumes disappearance terminates the stream can repeatedly process notifications.

Cases: [windows-deleted-watch-repeats](/fuck-powershell/cases/env-paths/windows-deleted-watch-repeats/)

## detached descendant changes process group

A descendant can enter a new session and process group, escaping signals addressed to the original group.

Cases: [setsid-escapes-process-group-cleanup](/fuck-powershell/cases/processes/setsid-escapes-process-group-cleanup/) (linux)

## detached process no console

DETACHED_PROCESS (Node detached:true) starts a child with no console. CREATE_NO_WINDOW is ignored alongside it, so every console program that child later starts without its own flag gets a new, visible console.

Cases: [detached-child-console-windows](/fuck-powershell/cases/ci-agents/detached-child-console-windows/)

## Device number is not durable across reboot

A filesystem device number used for current stat identity can change across reboots even when the file and inode remain unchanged.

Cases: [apfs-device-number-changes-after-reboot](/fuck-powershell/cases/env-paths/apfs-device-number-changes-after-reboot/) (macos)

## devicectl human output is unversioned

devicectl's help says the JSON written by --json-output is versioned and stable across releases, while standard output is for people and may change in any release.

Cases: [ios-devicectl-human-output-unstable](/fuck-powershell/cases/parsing/ios-devicectl-human-output-unstable/) (ios)

## display discovery cross session

Host-wide X socket discovery can associate a reachable display with an unrelated named desktop session.

Cases: [linux-display-discovery-crosses-session](/fuck-powershell/cases/env-paths/linux-display-discovery-crosses-session/) (linux)

## MS-DOS device names reserved in every directory

Win32 path parsing recognizes legacy device names such as CON, NUL, and COM1 as their own path type and rewrites them into the NT device namespace before any directory applies, with or without an extension, so opening one succeeds as a device rather than creating a file.

Cases: [reserved-dos-device-names](/fuck-powershell/cases/env-paths/reserved-dos-device-names/)

## drive letter parses as a URL scheme

A Windows absolute path begins with a drive letter and colon, so any API that parses its input as a URL reads that letter as the protocol, while an absolute POSIX path coincidentally parses as root-relative and works.

Cases: [dynamic-import-needs-file-url](/fuck-powershell/cases/env-paths/dynamic-import-needs-file-url/)

## A descriptor duplication minimum at or above the open-file soft limit cannot be allocated

A descriptor duplication minimum at or above the open-file soft limit cannot be allocated.

Cases: [macos-fd-duplication-floor-soft-limit](/fuck-powershell/cases/processes/macos-fd-duplication-floor-soft-limit/) (macos)

## Electron execPath is the app binary

In an Electron app process.execPath is the app's main executable. It runs as Node only while ELECTRON_RUN_AS_NODE is set and the runAsNode fuse is on; otherwise a spawn of it starts another copy of the GUI app, which on macOS registers as a Foreground app and quits as a second instance.

Cases: [electron-execpath-child-launches-gui-app](/fuck-powershell/cases/processes/electron-execpath-child-launches-gui-app/) (macos)

## GUI Electron CLI missing console stdin

A Windows GUI-subsystem Electron executable used as a CLI can have console output while its standard input descriptor is absent.

Cases: [electron-gui-cli-missing-console-stdin](/fuck-powershell/cases/streams/electron-gui-cli-missing-console-stdin/)

## ELECTRON_RUN_AS_NODE inherited

ELECTRON_RUN_AS_NODE set on an Electron app's Node-mode backend is inherited by every process spawned below it unless removed, so an Electron app later launched from that tree starts as plain Node when its runAsNode fuse is on (the default); apps with the fuse off ignore the variable.

Cases: [electron-run-as-node-leaks-into-electron-apps](/fuck-powershell/cases/env-paths/electron-run-as-node-leaks-into-electron-apps/) (macos, linux)

## electron sandbox helper permissions

an Electron app can fail to start when its Linux sandbox helper lacks its expected permissions

Cases: [electron-chrome-sandbox-setuid-root](/fuck-powershell/cases/permissions/electron-chrome-sandbox-setuid-root/) (linux)

## electron session permission

In Electron, the renderer's Notification.permission is answered by the session's permission handler. It does not read the OS notification authorization, so it can say granted after the person denied notifications in the OS prompt.

Cases: [electron-notification-permission-not-os](/fuck-powershell/cases/permissions/electron-notification-permission-not-os/) (macos)

## Electron updater rejects dev version

An unpackaged Electron app can report a non-semver version that electron-updater rejects when its lazy platform updater is constructed.

Cases: [linux-electron-unpackaged-invalid-updater-version](/fuck-powershell/cases/versions/linux-electron-unpackaged-invalid-updater-version/) (linux)

## reparse point written without a print name

A mount-point reparse point stores a substitute name in the NT object namespace and a print name in Win32 form. A buffer built by hand often carries only the substitute name, so the kernel still resolves the link while Win32 path resolution through it yields nothing — and an empty directory is not an error, so every caller reports success.

Cases: [junction-empty-print-name](/fuck-powershell/cases/env-paths/junction-empty-print-name/)

## emulator adb serial is derived from the console port

An emulator's adb serial is emulator-<console port>; the AVD name is not part of it, so a serial coming online does not identify which AVD answers, and a freed port can be taken by another emulator.

Cases: [android-avd-name-is-not-adb-serial](/fuck-powershell/cases/ci-agents/android-avd-name-is-not-adb-serial/) (android)

## env casing

Windows env names are case-insensitive but JS objects are not; Path and PATH can coexist and fight.

Cases: [env-path-vs-PATH-casing](/fuck-powershell/cases/env-paths/env-path-vs-PATH-casing/)

## env derived identity

USERDOMAIN/USERNAME env vars are writable, unreliable identity sources; workgroup machines put the computer name in USERDOMAIN.

Cases: [env-domain-principal](/fuck-powershell/cases/env-paths/env-domain-principal/) · [wslenv-shared-with-host](/fuck-powershell/cases/env-paths/wslenv-shared-with-host/)

## errorrecord format

Formatting an ErrorRecord (Out-String) renders multi-line error views including position/script text, multiplying one line into many.

Cases: [out-string-multiplies-stderr](/fuck-powershell/cases/streams/out-string-multiplies-stderr/)

## exe only bare name lookup

Rust std's Command searches PATH for a bare program name with only .exe appended. It ignores PATHEXT, so npm.cmd, codex.cmd and other batch shims are never found by name.

Cases: [npm-global-install-is-only-shims](/fuck-powershell/cases/aliases/npm-global-install-is-only-shims/) · [spawn-npm-enoent-einval](/fuck-powershell/cases/aliases/spawn-npm-enoent-einval/)

## execution policy gate

Execution policy gates script FILES (.ps1, -File) while in-memory command text bypasses it.

Cases: [npm-ps1-not-comspec](/fuck-powershell/cases/aliases/npm-ps1-not-comspec/) · [execution-policy-file-block](/fuck-powershell/cases/ci-agents/execution-policy-file-block/)

## exit code propagation

Exit codes cross process/host boundaries by convention, not guarantee: hosts, wrappers, and CI steps each apply their own rule.

Cases: [pwsh-leaks-lastexitcode](/fuck-powershell/cases/exit-codes/pwsh-leaks-lastexitcode/) (windows, macos, linux) · [cmd-command-not-found-exit-9009](/fuck-powershell/cases/exit-codes/cmd-command-not-found-exit-9009/) · [exit-code-vs-dollar-q](/fuck-powershell/cases/exit-codes/exit-code-vs-dollar-q/) · [explorer-exits-one](/fuck-powershell/cases/exit-codes/explorer-exits-one/) · [perl-alarm-raw-wait-status](/fuck-powershell/cases/exit-codes/perl-alarm-raw-wait-status/) · [start-process-no-lastexitcode](/fuck-powershell/cases/exit-codes/start-process-no-lastexitcode/) · [start-process-null-exitcode](/fuck-powershell/cases/exit-codes/start-process-null-exitcode/) · [startup-artifact-is-not-a-process](/fuck-powershell/cases/exit-codes/startup-artifact-is-not-a-process/)

## Explorer slash switch parsing

Explorer command-line parsing may interpret forward slashes in a Windows path as switch syntax, so a slash-separated folder argument can open the wrong location.

Cases: [explorer-forward-slash-switch](/fuck-powershell/cases/env-paths/explorer-forward-slash-switch/)

## expression vs command mode

PowerShell chooses command or expression parsing from the first token of a line. A leading quoted string selects expression mode, so the string is a value and the argument after it is a syntax error, regardless of whether the path names an executable.

Cases: [ps-quoted-path-is-expression](/fuck-powershell/cases/args-quoting/ps-quoted-path-is-expression/)

## extension dispatch

powershell/pwsh -File dispatches on filename extension; non-.ps1 files are rejected before parsing.

Cases: [ps-file-extension-dispatch](/fuck-powershell/cases/args-quoting/ps-file-extension-dispatch/)

## Creating a Windows file symlink can require a privilege or Developer Mode

Windows restricts symbolic-link creation based on privilege and configuration; support cannot be inferred merely from the filesystem.

Cases: [file-symlink-needs-privilege](/fuck-powershell/cases/env-paths/file-symlink-needs-privilege/)

## file url scheme path

A file: URL's pathname keeps the leading slash and treats the drive letter as the first segment (/D:/a/...), which is a valid URL path but not a Windows filesystem path; only fileURLToPath converts and decodes it.

Cases: [file-url-pathname-drive-slash](/fuck-powershell/cases/env-paths/file-url-pathname-drive-slash/)

## flush needs write access

On Windows fsync is FlushFileBuffers, which requires a handle opened with GENERIC_WRITE; a read-only handle is refused with ERROR_ACCESS_DENIED (EPERM), where POSIX fsync accepts any descriptor for the file.

Cases: [fsync-readonly-handle-eperm](/fuck-powershell/cases/env-paths/fsync-readonly-handle-eperm/)

## A forked child retains an inherited writable executable descriptor until it closes it or execs

A forked child retains an inherited writable executable descriptor until it closes it or execs.

Cases: [linux-fork-inherited-executable-writer-etxtbsy](/fuck-powershell/cases/processes/linux-fork-inherited-executable-writer-etxtbsy/) (linux)

## Fork copies a listening socket descriptor, keeping the listener live until every copy closes

Fork copies a listening socket descriptor, keeping the listener live until every copy closes.

Cases: [fork-inherited-listener-remains-live](/fuck-powershell/cases/processes/fork-inherited-listener-remains-live/) (macos)

## mechanism-fsevents-delayed-delivery

Asynchronous FSEvents notifications may arrive after a short deadline, making an event-driven test time out.

Cases: [macos-fsevents-delayed-delivery](/fuck-powershell/cases/env-paths/macos-fsevents-delayed-delivery/) (macos)

## mechanism-fsevents-start-gap

A newly installed FSEvents watch may not yet deliver callbacks, allowing an immediate change to be missed.

Cases: [macos-fsevents-startup-race](/fuck-powershell/cases/env-paths/macos-fsevents-startup-race/) (macos)

## mechanism-fsevents-watch-restart

A watcher backend that restarts an FSEvents stream from now when its watch set changes may lose changes during the gap.

Cases: [macos-fsevents-watch-set-restart](/fuck-powershell/cases/env-paths/macos-fsevents-watch-set-restart/) (macos)

## gdbus array annotation

gdbus GVariant text can omit repeated type annotations on later elements of a typed array.

Cases: [gdbus-array-type-annotation-first-element](/fuck-powershell/cases/parsing/gdbus-array-type-annotation-first-element/) (linux)

## git checkout eol

Git checkout can convert LF text to CRLF, changing the bytes hashed on different machines.

Cases: [autocrlf-invalid-pnpm-patch](/fuck-powershell/cases/encoding/autocrlf-invalid-pnpm-patch/)

## A freshly copied Git index can miss a same-tick same-size edit

Git uses the index mtime to identify potentially racy entries requiring content checks. A fresh copy can make an entry look safely older, so the unchanged stat data is trusted.

Cases: [git-index-copy-mtime-racy-clean](/fuck-powershell/cases/env-paths/git-index-copy-mtime-racy-clean/) (linux)

## Git parses GIT_SSH_COMMAND as a shell command

Git interprets GIT_SSH_COMMAND as a shell command string, so unquoted spaces and shell escapes in an interpolated argument change the arguments received by the SSH program.

Cases: [git-ssh-command-windows-key-path](/fuck-powershell/cases/args-quoting/git-ssh-command-windows-key-path/) (windows, macos)

## Git can check out a symbolic link as a plain file containing its target

With core.symlinks disabled, Git preserves the link text as a regular file rather than creating a working-tree symbolic link.

Cases: [git-symlink-checkout-plain-file](/fuck-powershell/cases/env-paths/git-symlink-checkout-plain-file/)

## Git for Windows can reject NUL as the global config file

Git for Windows 2.56 was reported to reject GIT_CONFIG_GLOBAL=NUL with "unable to access NUL: Invalid argument", while /dev/null, which its compatibility layer maps to the null device, works.

Cases: [git-windows-global-config-nul](/fuck-powershell/cases/env-paths/git-windows-global-config-nul/)

## Git worktree cleanup handles Windows junctions inconsistently

Git for Windows worktree cleanup is reported to follow directory junctions in older versions and leave them behind in later versions, rather than consistently unlinking them without traversing their targets.

Cases: [git-worktree-remove-junction](/fuck-powershell/cases/env-paths/git-worktree-remove-junction/)

## glibc-specific allocator API

A native program references an allocator API available in glibc but absent from another platform runtime.

Cases: [macos-glibc-malloc-trim-link](/fuck-powershell/cases/versions/macos-glibc-malloc-trim-link/) (macos)

## glibc retains freed heap

Freed allocations may remain in glibc allocator arenas rather than being returned immediately to the operating system.

Cases: [linux-glibc-freed-memory-retained](/fuck-powershell/cases/processes/linux-glibc-freed-memory-retained/) (linux)

## glibc symbol version floor

Versioned glibc imports impose a minimum compatible runtime version on a Linux ELF binary.

Cases: [glibc-symbol-version-runtime-floor](/fuck-powershell/cases/versions/glibc-symbol-version-runtime-floor/) (linux)

## gtk4 no atspi collection

Some GTK4 accessibility objects do not implement the AT-SPI Collection interface, so GetMatches on those objects fails.

Cases: [gtk4-atspi-collection-unavailable](/fuck-powershell/cases/versions/gtk4-atspi-collection-unavailable/) (linux)

## exit races a closing handle

An immediate process exit tears the runtime down without waiting for libuv to finish closing handles; a handle still in the closing state trips an assertion, which Windows surfaces as a fastfail while POSIX teardown absorbs the same race silently.

Cases: [process-exit-fastfail-0xc0000409](/fuck-powershell/cases/exit-codes/process-exit-fastfail-0xc0000409/)

## hardened runtime library validation

macOS hardened runtime library validation restricts the code that a signed process can load, including a native library extracted to a temporary file with a different signing Team ID.

Cases: [macos-hardened-runtime-extracted-addon-team-id](/fuck-powershell/cases/permissions/macos-hardened-runtime-extracted-addon-team-id/) (macos)

## hidden console under restrictive job limits

A hidden console process can fail initialization when the console host it needs conflicts with restrictive process limits; the separate contribution of each limit may require verification.

Cases: [create-no-window-conhost-job-limit](/fuck-powershell/cases/ci-agents/create-no-window-conhost-job-limit/)

## homedir uses userprofile

On Windows, os.homedir() reads USERPROFILE rather than HOME, so a test or process that overrides HOME alone still resolves the real user profile as its home.

Cases: [homedir-escapes-test-sandbox](/fuck-powershell/cases/env-paths/homedir-escapes-test-sandbox/)

## host path separator

node:path join and separator behavior follows the host OS unless posix or win32 is selected explicitly, so host-built fixture paths can disagree with paths for a simulated platform.

Cases: [node-path-host-delimiter](/fuck-powershell/cases/env-paths/node-path-host-delimiter/) (windows, macos, linux)

## host vs pipeline

Write-Host and return semantics: host output bypasses the success pipeline, and functions emit every uncaptured value.

Cases: [return-does-not-mean-return](/fuck-powershell/cases/collections/return-does-not-mean-return/) · [start-process-no-lastexitcode](/fuck-powershell/cases/exit-codes/start-process-no-lastexitcode/) · [write-host-not-success-stream](/fuck-powershell/cases/streams/write-host-not-success-stream/)

## hosted runner variance

A shared windows-latest job runs several Bun/Node pools on one machine, so identical work takes 2x or more longer from one run to the next (8.5 s vs 18.7 s measured for one three-child test). Any budget sized from a single observation, and especially from a developer laptop, is inside that spread.

Cases: [test-budget-sized-from-local-timing](/fuck-powershell/cases/ci-agents/test-budget-sized-from-local-timing/)

## icacls retains explicit grants to other principals

Removing inheritance and replacing grants for one principal leaves explicit ACEs for other principals in the Windows DACL.

Cases: [icacls-grant-retains-other-explicit-aces](/fuck-powershell/cases/env-paths/icacls-grant-retains-other-explicit-aces/)

## iex session

Invoke-Expression runs text in the CURRENT session: exit kills the caller's host, and parameters cannot be forwarded.

Cases: [piped-iex-drops-params](/fuck-powershell/cases/args-quoting/piped-iex-drops-params/) · [irm-iex-kills-host](/fuck-powershell/cases/exit-codes/irm-iex-kills-host/)

## inert file association

A file extension is registered but its association carries no executing verb, so shell-level dispatchers resolve it, do nothing and return success, while CreateProcess refuses the same file outright.

Cases: [dot-sh-association-exits-zero](/fuck-powershell/cases/env-paths/dot-sh-association-exits-zero/)

## inherited flock description

A flock associated with an open file description can persist while an inherited duplicate remains open.

Cases: [flock-inherited-description-survives-close](/fuck-powershell/cases/processes/flock-inherited-description-survives-close/) (linux, macos)

## inherited pipe writer

A descendant retains a pipe write descriptor, delaying EOF until every writer closes.

Cases: [orphan-child-inherited-pipe-holds-eof](/fuck-powershell/cases/streams/orphan-child-inherited-pipe-holds-eof/) (macos)

## inode reuse after unlink

A filesystem may assign the inode number of an unlinked file to a newly created file, so device and inode alone do not establish identity across deletion.

Cases: [ext4-inode-reuse](/fuck-powershell/cases/env-paths/ext4-inode-reuse/) (linux)

## input text replaces %s with a space

Android's input text command replaces every %s in its argument with a space and has no escape for a literal %s.

Cases: [android-input-text-percent-s-becomes-space](/fuck-powershell/cases/args-quoting/android-input-text-percent-s-becomes-space/) (android)

## input text types only what the virtual key map can produce

adb shell input text converts the string to key events through the virtual keyboard's KeyCharacterMap; getEvents returns null for characters the map cannot produce (CJK, emoji), and the command throws a NullPointerException.

Cases: [android-input-text-unmappable-chars-npe](/fuck-powershell/cases/encoding/android-input-text-unmappable-chars-npe/) (android)

## interactive shell startup output

Interactive shell startup files can write to stdout before the requested command, contaminating a caller’s captured output.

Cases: [ubuntu-interactive-bash-rc-stdout](/fuck-powershell/cases/versions/ubuntu-interactive-bash-rc-stdout/) (linux)

## Developer Mode gates development-signed software

iOS, iPadOS, watchOS and visionOS run development-signed apps only with Developer Mode on; enabling it is a paired, on-device step with a restart and passcode confirmation.

Cases: [ios-developer-mode-required-for-dev-builds](/fuck-powershell/cases/permissions/ios-developer-mode-required-for-dev-builds/) (ios)

## iOS 17 personalized developer disk image

From iOS 17 developer services come from one personalized image signed per device through TSS, not a per-version image with a static signature; tools mount it over CoreDevice or, in some tools, install it as a Cryptex over RSD.

Cases: [ios17-legacy-developer-disk-image-gone](/fuck-powershell/cases/versions/ios17-legacy-developer-disk-image-gone/) (ios)

## breakaway not permitted by the enclosing job

CreateProcess with CREATE_BREAKAWAY_FROM_JOB from a process inside a job fails with ERROR_ACCESS_DENIED (5) unless that job sets JOB_OBJECT_LIMIT_BREAKAWAY_OK; no child is created. Task Scheduler task jobs, OpenSSH sessions and some terminals do not set it.

Cases: [scheduled-task-breakaway-access-denied](/fuck-powershell/cases/ci-agents/scheduled-task-breakaway-access-denied/)

## json depth default

ConvertTo-Json defaults to -Depth 2, replacing deeper data with type names; 5.1/7.0 truncate silently, 7.1+ warn.

Cases: [convertto-json-depth-two](/fuck-powershell/cases/parsing/convertto-json-depth-two/)

## json leading bom

A leading UTF-8 BOM decoded as U+FEFF is not accepted by JSON.parse as JSON whitespace.

Cases: [windows-utf8-bom-json-parse](/fuck-powershell/cases/encoding/windows-utf8-bom-json-parse/) (windows, macos)

## keychain prompt blocks lookup

a locked login keychain can stall a headless credential lookup

Cases: [keychain-locked-headless](/fuck-powershell/cases/permissions/keychain-locked-headless/) (macos)

## no keyguard is shown when the lock screen is None

With the screen lock set to None, SystemUI skips the keyguard (unless the SIM is PIN-locked, absent or permanently disabled while required, or the keyguard is forced), so keyguard state stays 'unlocked' while the screen is off; interactivity is the separate power wakefulness state.

Cases: [android-keyguard-check-misses-screen-off](/fuck-powershell/cases/services/android-keyguard-check-misses-screen-off/) (android)

## large async future stack

Large async state machines and their construction temporaries can exhaust bounded thread stacks, especially in debug builds.

Cases: [rust-debug-async-future-stack-overflow](/fuck-powershell/cases/processes/rust-debug-async-future-stack-overflow/) (macos, linux)

## LaunchAgent security session

A LaunchAgent configured with SessionCreate starts in a new security session, which may not have the logged-in user’s unlocked login keychain.

Cases: [launchagent-sessioncreate-locks-login-keychain](/fuck-powershell/cases/permissions/launchagent-sessioncreate-locks-login-keychain/) (macos)

## launchctl domain query ambiguity

A failed domain query may mean the domain is unavailable rather than that a job is absent.

Cases: [launchctl-domain-probe-errors](/fuck-powershell/cases/services/launchctl-domain-probe-errors/) (macos)

## launchctl load failure with zero exit

The legacy load command can report an unsuccessful load on standard error while returning status zero.

Cases: [launchctl-load-failure-zero-exit](/fuck-powershell/cases/exit-codes/launchctl-load-failure-zero-exit/) (macos)

## launchd bootout drains asynchronously

Bootout can return while a registration is still draining, racing a subsequent bootstrap.

Cases: [launchctl-bootout-bootstrap-race](/fuck-powershell/cases/services/launchctl-bootout-bootstrap-race/) (macos)

## launchd cached job definition

A registered job may restart from its loaded definition without rereading a changed plist.

Cases: [launchd-caches-loaded-plist](/fuck-powershell/cases/services/launchd-caches-loaded-plist/) (macos)

## A launchd job unloads itself

A process handling a request can be terminated when it unloads the launchd job that owns it, before later cleanup runs.

Cases: [launchd-unload-terminates-own-handler](/fuck-powershell/cases/services/launchd-unload-terminates-own-handler/) (macos)

## launchservices open activates

open (LaunchServices) activates the app it launches unless asked not to (-g), and an app that shows and focuses its first window activates itself as well.

Cases: [open-n-relaunch-takes-focus](/fuck-powershell/cases/processes/open-n-relaunch-takes-focus/) (macos)

## LaunchServices registers a helper under its app ancestor

On macOS 27.2 (observed), an unbundled executable that checks in with LaunchServices is registered under the nearest registered app on its live parent chain, with that app's name, bundle ID and a brief Foreground stage that shows the Dock icon. Coalition, responsibility and environment do not change it.

Cases: [macos-unbundled-helper-registers-as-ancestor-app](/fuck-powershell/cases/processes/macos-unbundled-helper-registers-as-ancestor-app/) (macos)

## libuv process title checks in with LaunchServices

On macOS libuv sets process.title by checking the process in with LaunchServices using the main bundle's Info.plist; inside an app bundle without LSUIElement the process becomes a Foreground app with a Dock tile.

Cases: [macos-electron-node-process-title-dock-icon](/fuck-powershell/cases/processes/macos-electron-node-process-title-dock-icon/) (macos)

## Linux dynamic library prerequisite

A Linux executable dynamically linked to a shared library needs that library available to the loader on the target host before it can run.

Cases: [ubuntu-cloud-node-missing-libatomic](/fuck-powershell/cases/versions/ubuntu-cloud-node-missing-libatomic/) (linux)

## Sourcing os-release overwrites a release script VERSION

Sourcing executes assignments in the current shell, so the distribution file and caller share the VERSION variable.

Cases: [linux-os-release-sourced-clobbers-vars](/fuck-powershell/cases/env-paths/linux-os-release-sourced-clobbers-vars/) (linux)

## listen event tap tcc

Creating any CGEvent tap, even listen-only and pointer-only, makes WindowServer ask tccd for kTCCServiceListenEvent (Input Monitoring), which prompts when no grant exists. Polling CGEventSource idle times does not prompt.

Cases: [listen-only-event-tap-prompts-input-monitoring](/fuck-powershell/cases/permissions/listen-only-event-tap-prompts-input-monitoring/) (macos)

## Local Network privacy

macOS Local Network privacy can restrict network access by a process.

Cases: [macos-local-network-privacy-udp-denied](/fuck-powershell/cases/permissions/macos-local-network-privacy-udp-denied/) (macos)

## locale preferred encoding is the ANSI codepage

Python text mode without an explicit encoding decodes with the locale preferred encoding, which on Windows is the ANSI codepage rather than UTF-8, and UTF-8 mode changes what that function reports without changing what native children emit.

Cases: [python-subprocess-locale-encoding](/fuck-powershell/cases/encoding/python-subprocess-locale-encoding/)

## localized tool output

Windows built-in command-line tools translate their column headings, status words, and error messages to the system UI language, so only structure and exit codes are stable; matching English substrings tests the machine's language rather than its state.

Cases: [localized-cli-output-parsing](/fuck-powershell/cases/parsing/localized-cli-output-parsing/)

## Loopback address family mismatch

An IPv6 loopback listener and the IPv4 loopback address are distinct endpoints; an IPv6-only listener does not accept IPv4 connections.

Cases: [localhost-ipv6-only-listener-ipv4-refused](/fuck-powershell/cases/processes/localhost-ipv6-only-listener-ipv4-refused/) (macos)

## inconclusive loopback connection attempt

A loopback connection can time out or be denied before it establishes whether a service is listening; host-specific filtering is one reported source of access denial, while the timeout's underlying cause is not established.

Cases: [unused-loopback-connect-times-out](/fuck-powershell/cases/env-paths/unused-loopback-connect-times-out/)

## loose string escape layer

A loose string or config layer consumes a backslash as an escape introducer and keeps the letter after it, so a Windows path silently loses its separators. A strict parser refuses the same input instead, which is why the failure arrives late.

Cases: [config-string-eats-windows-path](/fuck-powershell/cases/parsing/config-string-eats-windows-path/)

## lsof metadata stall

A socket-owner lookup using lsof can stall while accessing filesystem metadata on a busy removable volume, exceeding a caller deadline.

Cases: [macos-lsof-removable-volume-stall](/fuck-powershell/cases/env-paths/macos-lsof-removable-volume-stall/) (macos)

## lsof portal warnings on stderr

lsof can report inaccessible FUSE portal mounts on stderr even when its exit status indicates success.

Cases: [linux-lsof-fuse-portal-warning](/fuck-powershell/cases/exit-codes/linux-lsof-fuse-portal-warning/) (linux)

## macOS ACL display names are not UIDs

A resolved macOS ACL principal display name is a directory record name and does not independently establish a numeric UID.

Cases: [macos-acl-display-names-not-uid](/fuck-powershell/cases/permissions/macos-acl-display-names-not-uid/) (macos)

## macOS data volume has canonical aliases

A macOS path may canonicalize to a /System/Volumes/Data spelling for the same root, so literal comparisons against the root spelling miss it.

Cases: [macos-data-volume-canonical-root](/fuck-powershell/cases/env-paths/macos-data-volume-canonical-root/) (macos)

## macos ditto zip appledouble

ditto can package extended attributes and resource forks as AppleDouble sidecar entries. A verifier that rejects those entries will reject the archive even when ordinary files are present.

Cases: [macos-ditto-zip-appledouble](/fuck-powershell/cases/env-paths/macos-ditto-zip-appledouble/) (macos)

## Opening a macOS DMG does not replace the installed application

INFERRED: opening a disk image exposes its contents but is not itself a bundle replacement or a relaunch. The updater treated a successful open as a completed installer launch.

Cases: [macos-dmg-open-does-not-install](/fuck-powershell/cases/versions/macos-dmg-open-does-not-install/) (macos)

## macOS dynamic proxy store

Effective session proxy settings can differ from per-network-service proxy preferences.

Cases: [macos-dynamic-system-proxy-not-networksetup](/fuck-powershell/cases/env-paths/macos-dynamic-system-proxy-not-networksetup/) (macos)

## A macOS child forked while another thread initializes libSystem can be killed before exec

A macOS child forked while another thread initializes libSystem can be killed before exec.

Cases: [macos-multithreaded-fork-libsystem-abort](/fuck-powershell/cases/processes/macos-multithreaded-fork-libsystem-abort/) (macos)

## macos host statistics cpu rate limit

The change attributes the repeated values to machine-wide rate limiting and cached host_statistics counters. With zero total tick delta, a utilization ratio is undefined.

Cases: [macos-host-statistics-cpu-rate-limit](/fuck-powershell/cases/processes/macos-host-statistics-cpu-rate-limit/) (macos)

## A macOS login PATH without sbin can hide lsof

Command lookup searches PATH; the recorded login environment did not include the directory containing lsof. This listener probe also could not use Linux `/proc`.

Cases: [macos-lsof-missing-from-path](/fuck-powershell/cases/env-paths/macos-lsof-missing-from-path/) (macos)

## macos tool version gap

Scripts can assume GNU utilities and newer Bash builtins that are absent from a stock macOS environment.

Cases: [macos-system-bash-and-gnu-timeout](/fuck-powershell/cases/versions/macos-system-bash-and-gnu-timeout/) (macos)

## mandatory file locking

Windows enforces file locks at the OS level: a handle opened without FILE_SHARE_DELETE blocks deletes and renames until it closes, where POSIX unlink only removes a name and lets the data outlive its last reference.

Cases: [killed-run-contaminates-next-run](/fuck-powershell/cases/ci-agents/killed-run-contaminates-next-run/) · [async-child-holds-dir-after-stop](/fuck-powershell/cases/env-paths/async-child-holds-dir-after-stop/) · [atomic-rename-loses-to-scanner](/fuck-powershell/cases/env-paths/atomic-rename-loses-to-scanner/) · [cwd-locked-cannot-unlink](/fuck-powershell/cases/env-paths/cwd-locked-cannot-unlink/) · [read-sharing-violation-during-replace](/fuck-powershell/cases/env-paths/read-sharing-violation-during-replace/) · [unlink-while-open-ebusy](/fuck-powershell/cases/env-paths/unlink-while-open-ebusy/)

## MAX_PATH is an API ceiling, not a filesystem limit

Win32 caps a pathname at 260 characters including drive, separators, and the terminating NUL, and directory creation reserves twelve more, so a path NTFS would store is refused by the API unless the caller uses the extended-length prefix or opts in with both the registry value and a long-path-aware manifest.

Cases: [max-path-260](/fuck-powershell/cases/env-paths/max-path-260/)

## missing opener spawn error

A missing browser-opening executable causes a child-process spawn error that must be handled asynchronously.

Cases: [xdg-open-missing-headless](/fuck-powershell/cases/env-paths/xdg-open-missing-headless/) (linux)

## dynamic MSVC runtime dependency

An executable linked dynamically to a Microsoft C runtime requires a compatible runtime DLL on the target machine at load time.

Cases: [rust-msvc-runtime-missing](/fuck-powershell/cases/versions/rust-msvc-runtime-missing/)

## msys path conversion

MSYS2, which Git for Windows is built on, rewrites arguments that look like POSIX paths into Windows paths when launching a non-MSYS child. A lone switch such as /c is indistinguishable from a one-character root and arrives as C:/.

Cases: [msys-rewrites-slash-args](/fuck-powershell/cases/args-quoting/msys-rewrites-slash-args/)

## MSYS OpenSSH and Windows config paths

Git for Windows MSYS OpenSSH and Windows OpenSSH can interpret Windows-form SSH configuration paths differently; a drive-qualified Include may be treated as relative by the MSYS client.

Cases: [msys-openssh-windows-paths](/fuck-powershell/cases/env-paths/msys-openssh-windows-paths/)

## msys textmode crlf

A text-mode filter can remove carriage returns before a downstream byte-sensitive check sees them.

Cases: [git-bash-text-mode-hides-crlf](/fuck-powershell/cases/encoding/git-bash-text-mode-hides-crlf/)

## msystem path mismatch

An inherited MSYSTEM marker and a replaced PATH can describe inconsistent Git for Windows environments.

Cases: [git-bash-msystem-path-mismatch](/fuck-powershell/cases/env-paths/git-bash-msystem-path-mismatch/)

## multicall process name

The multicall binary selects its utility from the invocation name. A symlink with an unrelated name is not necessarily a usable alias for sleep. On macOS the cited test notes that ps identifies scripts by their interpreter, so the Linux script fixture does not provide the same identity there.

Cases: [multicall-process-name](/fuck-powershell/cases/processes/multicall-process-name/) (linux, macos)

## Mutter frame clock without painting

GTK drawing can stall when a Mutter X11 session does not paint frames, leaving previously drawn window pixels in place.

Cases: [mutter-headless-no-output-gtk-frame-clock](/fuck-powershell/cases/versions/mutter-headless-no-output-gtk-frame-clock/) (linux) · [mutter-locked-session-stale-window-pixels](/fuck-powershell/cases/versions/mutter-locked-session-stale-window-pixels/) (linux)

## native argv rebuild

PowerShell historically rebuilds one command-line string for native processes, re-quoting heuristically; quotes and empty args are lost.

Cases: [backslash-quote-ends-span](/fuck-powershell/cases/args-quoting/backslash-quote-ends-span/) · [oss-native-arg-quoting](/fuck-powershell/cases/args-quoting/oss-native-arg-quoting/) · [prose-as-unknown-flags](/fuck-powershell/cases/args-quoting/prose-as-unknown-flags/)

## native realpath fails on some removable volumes

On some Windows removable drives a native realpath lookup is reported to return ENOENT even when the file is readable and Node's JavaScript realpath can resolve it; the underlying cause is unknown.

Cases: [native-realpath-removable-drive-enoent](/fuck-powershell/cases/env-paths/native-realpath-removable-drive-enoent/)

## nested PowerShell CLIXML on stderr

An inner Windows PowerShell process emits serialized progress to stderr, which passes through a native wrapper into an outer PowerShell error-stream parser; a parsing failure can interrupt pipe draining.

Cases: [encodedcommand-clixml-stderr-pipe](/fuck-powershell/cases/streams/encodedcommand-clixml-stderr-pipe/)

## nested native code signing

unsigned nested native addons can cause macOS notarization to reject an app

Cases: [macos-nested-code-signing](/fuck-powershell/cases/permissions/macos-nested-code-signing/) (macos)

## no POSIX process group

Windows offers termination of one process or of a live parent-PID tree, with no group you opted into, so killing a child orphans its descendants while a tree kill sweeps up any caller that happens to descend from the target.

Cases: [killed-run-contaminates-next-run](/fuck-powershell/cases/ci-agents/killed-run-contaminates-next-run/) · [kill-hits-one-pid-or-the-whole-tree](/fuck-powershell/cases/exit-codes/kill-hits-one-pid-or-the-whole-tree/)

## Node X OK does not test a POSIX execute bit on Windows

Windows Node access checks do not implement the POSIX execute mode bit, so passing X_OK is not proof that the file can be launched as a program.

Cases: [node-access-x-ok-windows](/fuck-powershell/cases/env-paths/node-access-x-ok-windows/)

## failed ConPTY connection double close

A node-pty Windows failed-connect cleanup path can close the same pseudoconsole twice and corrupt the process heap.

Cases: [node-pty-failed-conpty-double-close](/fuck-powershell/cases/exit-codes/node-pty-failed-conpty-double-close/)

## node-pty ConPTY name does not set TERM

The node-pty Windows ConPTY backend does not set the child TERM variable from the name option, unlike its Unix backend.

Cases: [node-pty-conpty-term-not-set](/fuck-powershell/cases/env-paths/node-pty-conpty-term-not-set/)

## Windows node-pty defers process creation

Some node-pty versions defer Windows process creation until named-pipe setup completes, so the spawn result can exist before it contains a usable process ID.

Cases: [node-pty-windows-pid-deferred](/fuck-powershell/cases/env-paths/node-pty-windows-pid-deferred/)

## Node watch messages share helper IPC

Node watch dependency reporting can send messages on a worker or fork IPC channel also used for a helper's application protocol, so consumers must distinguish the two kinds of message.

Cases: [node-watch-conpty-helper-ipc](/fuck-powershell/cases/ci-agents/node-watch-conpty-helper-ipc/)

## Node on Windows omits the no-follow open constant

When a platform does not expose Node's O_NOFOLLOW constant, JavaScript bitwise coercion turns the undefined value into zero, so OR-ing it into open flags does not request refusal of a symbolic link.

Cases: [node-windows-no-nofollow-flag](/fuck-powershell/cases/env-paths/node-windows-no-nofollow-flag/)

## open file soft limit

The current per-process RLIMIT_NOFILE soft limit restricts available file descriptors even when the hard limit is higher.

Cases: [open-file-soft-limit-emfile](/fuck-powershell/cases/processes/open-file-soft-limit-emfile/) (macos)

## nonspace prefix kills label

A batch label is recognised when its colon is the first non-whitespace character of the line. Spaces and tabs are tolerated; a BOM is not whitespace, so it turns the label into a command cmd.exe must parse.

Cases: [cmd-bom-displaces-label](/fuck-powershell/cases/encoding/cmd-bom-displaces-label/)

## npm shim only install

npm install -g on Windows links only cmd-shim launchers (name, name.cmd, name.ps1) into the prefix. The real program is a .js file or a package-bundled .exe under prefix\node_modules, reachable only through a shell or by following the shim.

Cases: [npm-global-install-is-only-shims](/fuck-powershell/cases/aliases/npm-global-install-is-only-shims/)

## NTFS last-access disabled

NTFS does not update a file's last-access time on ordinary reads: client SKUs have had NtfsDisableLastAccessUpdate=1 since Vista/7, and Windows 10 1803+/Server 2019+ use a "system managed" mode (fsutil DisableLastAccess = 2/3) that enables updates only on small volumes and coalesces them to once per hour. atime is therefore not evidence that a read happened.

Cases: [ntfs-atime-disabled-by-default](/fuck-powershell/cases/env-paths/ntfs-atime-disabled-by-default/)

## old bash empty array nounset

Older Bash treats expansion of an empty array as an unbound variable when nounset is enabled.

Cases: [macos-bash32-empty-array-nounset](/fuck-powershell/cases/versions/macos-bash32-empty-array-nounset/) (macos)

## old bash missing xtracefd

Bash releases before 4.1 do not route tracing through BASH_XTRACEFD.

Cases: [macos-bash32-xtracefd-unsupported](/fuck-powershell/cases/versions/macos-bash32-xtracefd-unsupported/) (macos)

## Windows OpenSSH cmd probe trailing quote

In a reported Windows OpenSSH default-shell configuration, a remote bare cmd probe echoes a trailing quote; the exact server and cmd parsing interaction is not isolated.

Cases: [openssh-cmd-probe-trailing-quote](/fuck-powershell/cases/args-quoting/openssh-cmd-probe-trailing-quote/)

## OpenSSH config inherited ACL

A Windows SSH config inherits an ACL granting another account write access, and OpenSSH rejects the config when its permission checks find it too permissive.

Cases: [openssh-config-acl-rejected](/fuck-powershell/cases/env-paths/openssh-config-acl-rejected/)

## unquoted OpenSSH proxy host expansion

Win32 OpenSSH may substitute a host name into a ProxyCommand command line without quoting it, then start the program without a shell; whitespace in that name can be parsed as argument separators by the target.

Cases: [openssh-proxycommand-no-shell](/fuck-powershell/cases/args-quoting/openssh-proxycommand-no-shell/)

## openssh proxycommand sighup

OpenSSH sends SIGHUP to a still-running ProxyCommand as the session ends. Default signal termination bypasses application cleanup; merely handling SIGTERM does not handle this path.

Cases: [openssh-proxycommand-sighup](/fuck-powershell/cases/processes/openssh-proxycommand-sighup/) (macos, linux)

## Windows OpenSSH session process lifetime

Windows OpenSSH session process accounting can tie descendants to the session's lifetime: a remaining child may delay channel completion, and a process intended to survive disconnect may instead be terminated with the session job.

Cases: [openssh-session-job-kills-background](/fuck-powershell/cases/ci-agents/openssh-session-job-kills-background/) · [win-openssh-channel-descendant-delay](/fuck-powershell/cases/ci-agents/win-openssh-channel-descendant-delay/)

## optional VBScript engine

A Windows installation can omit the optional VBScript component, leaving WSH scripts that depend on that language engine unable to execute.

Cases: [optional-vbscript-wsh-launcher](/fuck-powershell/cases/versions/optional-vbscript-wsh-launcher/)

## output truthiness

A native command in a PowerShell expression evaluates to its captured OUTPUT; if() branches on output presence, not exit code.

Cases: [if-nativecmd-truthiness](/fuck-powershell/cases/exit-codes/if-nativecmd-truthiness/)

## package resource layout

A package can install resources in a directory separate from its executable, so lookup relative to the executable alone can miss installed assets.

Cases: [tauri-package-resource-path](/fuck-powershell/cases/env-paths/tauri-package-resource-path/) (linux)

## package updates must match the installed signature

The package manager rejects an update whose signing certificate differs from the installed package's with INSTALL_FAILED_UPDATE_INCOMPATIBLE; -r does not relax it, and per-machine debug keystores make builds differ.

Cases: [android-install-failed-update-incompatible](/fuck-powershell/cases/permissions/android-install-failed-update-incompatible/) (android)

## path delimiter

PATH list separator is host-dependent (';' Windows, ':' POSIX); colon-joined lists corrupt drive-letter entries.

Cases: [node-path-host-delimiter](/fuck-powershell/cases/env-paths/node-path-host-delimiter/) (windows, macos, linux) · [path-colon-not-delimiter](/fuck-powershell/cases/env-paths/path-colon-not-delimiter/)

## pathext resolution

Windows resolves extensionless command names by walking PATH entries and PATHEXT extensions in order; results differ from POSIX execvp and between resolvers.

Cases: [path-dot-hijacks-bare-npm](/fuck-powershell/cases/env-paths/path-dot-hijacks-bare-npm/) (windows, macos, linux) · [get-command-where-disagree](/fuck-powershell/cases/aliases/get-command-where-disagree/) · [npm-ps1-not-comspec](/fuck-powershell/cases/aliases/npm-ps1-not-comspec/) · [spawn-npm-enoent-einval](/fuck-powershell/cases/aliases/spawn-npm-enoent-einval/) · [timeout-is-not-a-command-wrapper](/fuck-powershell/cases/aliases/timeout-is-not-a-command-wrapper/) · [pathext-bare-name-enoent](/fuck-powershell/cases/env-paths/pathext-bare-name-enoent/) · [pathext-exe-beats-cmd](/fuck-powershell/cases/env-paths/pathext-exe-beats-cmd/)

## percent-star unshifted

cmd.exe expands %* to the command tail exactly as it arrived, and shift renumbers only %1 through %9. A batch file that must drop its first argument therefore has no correct expansion, and falls back to positional forwarding with its eight-argument ceiling.

Cases: [cmd-star-ignores-shift](/fuck-powershell/cases/args-quoting/cmd-star-ignores-shift/)

## pipefail early reader

A pipeline reader that exits early can cause its producer to receive SIGPIPE, which pipefail includes in the pipeline status.

Cases: [pipefail-early-reader-sigpipe](/fuck-powershell/cases/exit-codes/pipefail-early-reader-sigpipe/) (linux)

## pipeline chain ops

&& and || are PowerShell 7.0+ pipeline chain operators; 5.1 treats them as parser errors.

Cases: [ps51-no-and-and](/fuck-powershell/cases/versions/ps51-no-and-and/)

## platform executable layout

An executable path available on one platform may be absent on another.

Cases: [macos-no-bin-true](/fuck-powershell/cases/env-paths/macos-no-bin-true/) (macos)

## Playwright platform table

A pinned Playwright release selects browser builds from a platform table that may not recognize a newer distribution.

Cases: [playwright-ubuntu-unsupported-distro](/fuck-powershell/cases/versions/playwright-ubuntu-unsupported-distro/) (linux)

## port probe race

Closing a probe socket before a later bind leaves the port available to competing binders.

Cases: [reserve-port-then-bind-race](/fuck-powershell/cases/env-paths/reserve-port-then-bind-race/) (macos)

## posix dev null

/dev/null is a POSIX device path; Windows treats it as a relative file path under the current drive.

Cases: [dev-null-redirect](/fuck-powershell/cases/streams/dev-null-redirect/)

## posix inline env

VAR=value cmd per-command environment is POSIX shell syntax; cmd.exe executes the literal token instead.

Cases: [cmd-posix-env-prefix](/fuck-powershell/cases/ci-agents/cmd-posix-env-prefix/)

## filesystem path alias

Distinct path strings can resolve through symbolic links to the same filesystem location, making literal comparisons disagree with physical identity.

Cases: [macos-temp-path-realpath-alias](/fuck-powershell/cases/env-paths/macos-temp-path-realpath-alias/) (macos)

## Path length is bounded in bytes

Path operations can reject paths that exceed the operating system path length limit, even if each component is valid.

Cases: [macos-path-max-1024](/fuck-powershell/cases/env-paths/macos-path-max-1024/) (macos)

## detached Windows PowerShell command not run

A reported Windows PowerShell launch with DETACHED_PROCESS exits successfully without executing the supplied command. The internal cause and applicable environments are not established.

Cases: [detached-powershell-exits-success-without-command](/fuck-powershell/cases/exit-codes/detached-powershell-exits-success-without-command/)

## PowerShell null to string conversion

At a .NET string argument boundary, Windows PowerShell can convert a null value to an empty string, changing the meaning of APIs that distinguish null from an empty path.

Cases: [powershell-nullstring-file-replace](/fuck-powershell/cases/args-quoting/powershell-nullstring-file-replace/)

## proc executable link after unlink

Linux procfs exposes a running process executable through /proc/self/exe even if the original directory entry was unlinked, subject to procfs and access permissions.

Cases: [linux-proc-self-exe-survives-unlink](/fuck-powershell/cases/processes/linux-proc-self-exe-survives-unlink/) (linux)

## variable proc TCP table size

The Linux proc TCP tables grow with socket entries, including non-listening states.

Cases: [linux-proc-tcp-table-unbounded](/fuck-powershell/cases/processes/linux-proc-tcp-table-unbounded/) (linux)

## prose as argument

English connectors like 'and' between commands parse as positional arguments of the first command.

Cases: [english-and-not-separator](/fuck-powershell/cases/args-quoting/english-and-not-separator/)

## proxy server scheme collapse

A translator reduces Windows ProxyServer's scheme-specific endpoint list to one proxy, losing the destination scheme associated with each endpoint.

Cases: [proxyserver-per-scheme](/fuck-powershell/cases/env-paths/proxyserver-per-scheme/)

## Process start time rendering depends on environment

ps renders process start times as text affected by locale and time zone, so readers using different settings may obtain different strings for the same process.

Cases: [ps-lstart-locale-timezone-mismatch](/fuck-powershell/cases/processes/ps-lstart-locale-timezone-mismatch/) (macos)

## PTY echoes typed input on its output

A pseudoterminal echoes input back on its output: the Unix line discipline echoes keystrokes (and erases as backspace-space-backspace), and a Windows pseudoconsole renders its screen, including a cooked-mode read's echo. A secret written to the input returns on the output stream, split across reads.

Cases: [pty-echo-leaks-injected-secret](/fuck-powershell/cases/streams/pty-echo-leaks-injected-secret/) (windows, macos)

## Python isolated mode ignores Python environment settings

Python isolated mode implies ignoring PYTHON-prefixed environment variables, so environment-based encoding overrides do not configure that interpreter.

Cases: [python-isolated-mode-ignores-utf8-env](/fuck-powershell/cases/encoding/python-isolated-mode-ignores-utf8-env/) (windows, macos)

## PATH entries may be quoted

A Windows PATH entry may be wrapped in quotes so a directory name can contain a semicolon, which forces correct parsers to be quote-aware; an unmatched quote then opens a span that swallows every later entry into one fictional path.

Cases: [path-unmatched-quote-swallows](/fuck-powershell/cases/env-paths/path-unmatched-quote-swallows/)

## A read-only destination can block an atomic replacement on Windows

The destination read-only file attribute can prevent replacement on Windows, independently of an open-handle sharing conflict.

Cases: [readonly-destination-blocks-atomic-replace](/fuck-powershell/cases/env-paths/readonly-destination-blocks-atomic-replace/)

## recursive mkdir on a Windows drive root can fail

A recursive directory creation request directed at an already existing Windows drive root can fail with EPERM instead of behaving like recursive creation of an ordinary existing directory.

Cases: [recursive-mkdir-drive-root-eperm](/fuck-powershell/cases/env-paths/recursive-mkdir-drive-root-eperm/)

## registry env snapshot

Environment variables live in the registry; a process gets a merge snapshot at creation and never sees later writes.

Cases: [envpath-pollutes-user](/fuck-powershell/cases/env-paths/envpath-pollutes-user/) · [session-path-stale](/fuck-powershell/cases/env-paths/session-path-stale/)

## rem parameter substitution

REM and :: suppress command parsing, so operators and quotes inside a batch comment are inert. They do not suppress batch parameter substitution, which runs earlier, so a %~ form the parser cannot resolve aborts the script instead of being skipped.

Cases: [cmd-rem-substitutes-parameters](/fuck-powershell/cases/parsing/cmd-rem-substitutes-parameters/)

## remote session separate from signed-in desktop

A remote logon executes in its own session and does not automatically share the signed-in console user's interactive desktop, so GUI processes launched there cannot be assumed to appear or operate on that desktop.

Cases: [powershell-direct-no-interactive-desktop](/fuck-powershell/cases/ci-agents/powershell-direct-no-interactive-desktop/)

## Atomic rename replaces the inode

Renaming a newly created temporary file over a destination replaces its directory entry with the new inode and its metadata.

Cases: [atomic-rename-replaces-file-ownership](/fuck-powershell/cases/permissions/atomic-rename-replaces-file-ownership/) (linux)

## process identifier reuse

After a process exits, the operating system may assign its PID to another process, so a later PID-only probe cannot establish the identity of the original process.

Cases: [pid-reuse-stale-process-identity](/fuck-powershell/cases/processes/pid-reuse-stale-process-identity/) (linux) · [windows-fast-pid-reuse](/fuck-powershell/cases/ci-agents/windows-fast-pid-reuse/)

## device keeps one RSD connection per peer

From iOS 26.2 a device keeps one RemoteServiceDiscovery connection per peer UUID, and on remoted's own tunnel a single one, so a second client evicts macOS remoted's connection.

Cases: [ios-rsd-one-connection-per-peer-evicts-remoted](/fuck-powershell/cases/services/ios-rsd-one-connection-per-peer-evicts-remoted/) (ios)

## Run registry command line length limit

Windows Run and RunOnce registry entries limit the startup command line to 260 characters, independently of the length limits for individual filesystem paths or CreateProcess command lines.

Cases: [run-registry-command-260-limit](/fuck-powershell/cases/env-paths/run-registry-command-260-limit/)

## safeStorage Keychain account

Electron safeStorage stores its macOS key under a Keychain service and account pair; a migration must match the actual account name as well as the service.

Cases: [macos-electron-safestorage-keychain-account-name](/fuck-powershell/cases/permissions/macos-electron-safestorage-keychain-account-name/) (macos)

## sc.exe error on stdout

sc.exe can emit a service query failure diagnostic on stdout, so searching only stderr can miss it.

Cases: [sc-exe-error-on-stdout](/fuck-powershell/cases/streams/sc-exe-error-on-stdout/)

## scheduled task default is BelowNormal

Task Scheduler defaults an omitted task priority to 7, corresponding to BelowNormal; under CPU contention a latency-sensitive task may miss deadlines.

Cases: [scheduled-task-default-below-normal-priority](/fuck-powershell/cases/ci-agents/scheduled-task-default-below-normal-priority/)

## a scheduled task's job owns its descendants

Task Scheduler runs a task instance in a job. A descendant that stays in that job keeps the instance reported as Running after the first process exits, so the descendant cannot start the same task again under IgnoreNew, and stopping the task ends it.

Cases: [scheduled-task-breakaway-access-denied](/fuck-powershell/cases/ci-agents/scheduled-task-breakaway-access-denied/)

## scheduler registration visibility delay

A standard-token verification may temporarily see an elevated Task Scheduler creation as absent or incomplete after the create operation returns; the internal reason is not established by the incident.

Cases: [scheduler-registration-view-lags](/fuck-powershell/cases/ci-agents/scheduler-registration-view-lags/)

## schtasks XML output encoding boundary

Captured schtasks XML can use an encoding different from the parent's assumed decoder or the task document's declaration; conversion to a limited code page can also replace characters before the bytes reach the parent.

Cases: [schtasks-xml-output-encoding](/fuck-powershell/cases/encoding/schtasks-xml-output-encoding/)

## Seatbelt data object size

A generated Seatbelt profile can contain a data object exceeding the loader limit, regardless of the input policy size limit.

Cases: [macos-seatbelt-profile-object-limit](/fuck-powershell/cases/permissions/macos-seatbelt-profile-object-limit/) (macos)

## backslash is data inside a URL path

A general-purpose URL type percent-encodes a backslash because it is an ordinary path character rather than a separator; only implementations following the WHATWG special-scheme rule convert it, so the same conversion is correct in one language and broken in another.

Cases: [file-url-encodes-backslash](/fuck-powershell/cases/env-paths/file-url-encodes-backslash/)

## service environment differs from shell

Services and desktop processes inherit a manager environment that is separate from changes made in shell startup files.

Cases: [service-manager-shell-environment](/fuck-powershell/cases/env-paths/service-manager-shell-environment/) (linux)

## Service job pins a binary outside the app

A launchd job or systemd unit stores the absolute program path chosen at install. An app update that replaces its bundle neither rewrites nor restarts a job whose path points outside the bundle, so the old daemon keeps running.

Cases: [service-job-outside-app-runs-stale-daemon](/fuck-powershell/cases/services/service-job-outside-app-runs-stale-daemon/) (macos, linux)

## service executable path goes stale

A persistent service definition points into a versioned installation directory that an upgrade removes.

Cases: [service-versioned-executable-path-stale](/fuck-powershell/cases/services/service-versioned-executable-path-stale/) (linux)

## setsid utility unavailable

The setsid command-line utility may be absent even on a system with session APIs.

Cases: [macos-lacks-setsid-command](/fuck-powershell/cases/env-paths/macos-lacks-setsid-command/) (macos)

## config command line is parsed by sh before the program is found

Git runs commands supplied through configuration by handing them to its bundled sh, so the configured value is a shell command line rather than an argv vector. Backslashes in a Windows path are consumed as escape characters before any program lookup happens, and the resulting 'command not found' is absorbed by whatever fallback the calling feature defines.

Cases: [git-merge-driver-sh-escapes](/fuck-powershell/cases/args-quoting/git-merge-driver-sh-escapes/)

## shell drive path passed to native Windows

A POSIX shell drive-mount path such as /c/tool, passed as data to a native Windows process, is not automatically interpreted as C:/tool; native path resolution or executable search uses Windows path rules.

Cases: [msys-path-to-native-process](/fuck-powershell/cases/env-paths/msys-path-to-native-process/)

## shim path recursion

A saved launcher can resolve its command name through PATH back to the wrapper that invokes it, creating a cycle of exec calls.

Cases: [unix-version-manager-shim-exec-recursion](/fuck-powershell/cases/processes/unix-version-manager-shim-exec-recursion/) (macos)

## signal zero permission checks

A signal-zero probe checks both existence and permission; EPERM does not establish that a process is absent.

Cases: [kill-zero-eperm-not-dead](/fuck-powershell/cases/processes/kill-zero-eperm-not-dead/) (linux)

## SIGTERM can be caught or ignored

A process may catch or ignore SIGTERM, so delivery does not guarantee its exit.

Cases: [sigterm-ignored-needs-kill-escalation](/fuck-powershell/cases/processes/sigterm-ignored-needs-kill-escalation/) (linux)

## simctl booted alias picks any booted device

simctl resolves the special device name booted to one of the currently booted simulators; with several booted, which one is unspecified.

Cases: [ios-simctl-booted-picks-one-of-several](/fuck-powershell/cases/ci-agents/ios-simctl-booted-picks-one-of-several/) (ios)

## simctl launch reuses a running app process

simctl launch on an app that is already running foregrounds the existing process and reports its pid, ignoring new argv and SIMCTL_CHILD_ environment unless --terminate-running-process is passed.

Cases: [ios-simctl-launch-running-app-drops-args](/fuck-powershell/cases/processes/ios-simctl-launch-running-app-drops-args/) (ios)

## simctl recordVideo finalizes only on SIGINT

simctl io recordVideo finalizes the movie only when it receives SIGINT; SIGTERM or SIGKILL leaves a 0-byte file and the simulator keeps refusing new recordings until it is rebooted.

Cases: [ios-simctl-recordvideo-sigterm-wedges-recorder](/fuck-powershell/cases/processes/ios-simctl-recordvideo-sigterm-wedges-recorder/) (ios)

## simctl prints usage to stdout and uses per-subcommand exit codes

On an unrecognised subcommand simctl writes its usage to stdout and exits 1; other failures use subcommand-specific codes such as 148, which are not a documented interface.

Cases: [ios-simctl-errors-print-usage-on-stdout](/fuck-powershell/cases/exit-codes/ios-simctl-errors-print-usage-on-stdout/) (ios)

## one UiAutomation connection per device

Android's accessibility manager registers a single UI test automation service; a second registration throws IllegalStateException already registered.

Cases: [android-single-uiautomation-connection](/fuck-powershell/cases/processes/android-single-uiautomation-connection/) (android)

## spawn inaccessible cwd

INFERRED: process creation must establish the requested working directory before executing the command; failure of that step can surface through the same spawn error channel as a missing executable. A deleted inherited directory can also make cwd resolution fail.

Cases: [spawn-inaccessible-cwd](/fuck-powershell/cases/processes/spawn-inaccessible-cwd/) (macos, linux)

## SQLite COMMIT needs EXCLUSIVE

In rollback-journal mode a writing COMMIT escalates to EXCLUSIVE and must wait for every other SHARED lock to drain; the connection's busy_timeout, including 0, governs that wait.

Cases: [sqlite-busy-timeout-zero-fails-commit](/fuck-powershell/cases/processes/sqlite-busy-timeout-zero-fails-commit/) (macos, linux)

## mechanism-sqlite-nofollow-parent

SQLite no-follow opening rejects a symlink in a database path, including a symlinked parent component.

Cases: [sqlite-nofollow-macos-var-symlink](/fuck-powershell/cases/env-paths/sqlite-nofollow-macos-var-symlink/) (macos)

## mechanism-sqlite-symlink-sidecars

SQLite sidecars for a database opened through a symlink can be located beside its resolved target rather than beside the link.

Cases: [sqlite-wal-symlink-realpath](/fuck-powershell/cases/env-paths/sqlite-wal-symlink-realpath/) (macos, linux)

## mechanism-sqlite-wal-missing-shm

A read-only SQLite connection to a WAL database can fail when shared-memory sidecars are absent and cannot be initialized.

Cases: [sqlite-wal-readonly-missing-shm](/fuck-powershell/cases/env-paths/sqlite-wal-readonly-missing-shm/) (macos)

## GUI app inherits SSH environment

An app started through an SSH launch path can retain SSH session variables and pass them to children, which may misclassify the session.

Cases: [macos-open-over-ssh-inherits-ssh-environment](/fuck-powershell/cases/env-paths/macos-open-over-ssh-inherits-ssh-environment/) (macos)

## stale Accessibility state

An enabled Accessibility row can disagree with actual helper access after an update; the cause of the stale state is not established.

Cases: [macos-accessibility-enabled-but-denied-after-update](/fuck-powershell/cases/permissions/macos-accessibility-enabled-but-denied-after-update/) (macos)

## stale apt package index

A cached apt index can refer to package archives that the repository no longer serves.

Cases: [apt-package-index-stale-or-missing](/fuck-powershell/cases/env-paths/apt-package-index-stale-or-missing/) (linux)

## statement terminator

';' terminates a PowerShell statement; joining fragments of ONE call with ';' splits it into broken statements.

Cases: [cmd-c-newline-not-separator](/fuck-powershell/cases/args-quoting/cmd-c-newline-not-separator/) · [join-semicolon-splits-startprocess](/fuck-powershell/cases/args-quoting/join-semicolon-splits-startprocess/)

## Stream tee slow branch buffering

A tee can retain chunks for a slow branch while a faster branch keeps the source flowing.

Cases: [bun-macos-rss-retention-stream-tee](/fuck-powershell/cases/streams/bun-macos-rss-retention-stream-tee/) (macos)

## stream wrapping

5.1 wraps redirected native stderr lines in ErrorRecord objects, converting output into error-stream objects.

Cases: [native-stderr-errorrecord](/fuck-powershell/cases/streams/native-stderr-errorrecord/) · [out-string-multiplies-stderr](/fuck-powershell/cases/streams/out-string-multiplies-stderr/)

## strictmode contract

Set-StrictMode changes property access on missing members from returning null to throwing.

Cases: [strictmode-missing-property](/fuck-powershell/cases/versions/strictmode-missing-property/)

## string interpolation

Double-quoted PowerShell strings interpolate $tokens; backslash is not an escape — backtick is.

Cases: [dollar-backslash-vars](/fuck-powershell/cases/args-quoting/dollar-backslash-vars/) · [dq-regex-interpolates](/fuck-powershell/cases/args-quoting/dq-regex-interpolates/) · [prose-as-unknown-flags](/fuck-powershell/cases/args-quoting/prose-as-unknown-flags/)

## Swift SDK compiler mismatch

A Swift SDK module interface can require language features unavailable in the installed compiler.

Cases: [macos-swift-sdk-compiler-version-mismatch](/fuck-powershell/cases/versions/macos-swift-sdk-compiler-version-mismatch/) (macos)

## symlinked parent of new file

A nonexistent leaf may remain unresolved even though a symlink in its parent path redirects file creation into a different directory.

Cases: [symlinked-parent-new-file-guard-bypass](/fuck-powershell/cases/env-paths/symlinked-parent-new-file-guard-bypass/) (macos, linux)

## syspolicyd first exec check

On first exec syspolicyd assesses the binary file. If the file is replaced or moved within about 0.3 s of the exec, the check cannot read it and the process is killed as a malware rejection.

Cases: [syspolicyd-kills-binary-replaced-after-exec](/fuck-powershell/cases/permissions/syspolicyd-kills-binary-replaced-after-exec/) (macos)

## systemctl option depends on version

Older systemctl releases support property queries but lack the --value option.

Cases: [systemctl-value-unsupported-old-systemd](/fuck-powershell/cases/versions/systemctl-value-unsupported-old-systemd/) (linux)

## systemd service cgroup termination

Stopping a service with control-group kill mode terminates remaining processes in its cgroup, including detached children.

Cases: [systemd-service-stop-kills-detached-child](/fuck-powershell/cases/services/systemd-service-stop-kills-detached-child/) (linux)

## systemd manager uses its own environment

A running user manager determines its unit search paths from its own configuration and environment, not the environment of a later client.

Cases: [systemd-user-unit-directory-manager-environment](/fuck-powershell/cases/services/systemd-user-unit-directory-manager-environment/) (linux)

## systemd user bus runtime dir

systemctl --user finds the per-user manager through XDG_RUNTIME_DIR (/run/user/<uid>/bus). A command runner outside a login session (cloud-init, remote exec) has no XDG_RUNTIME_DIR, so systemctl --user fails even when linger keeps the manager running.

Cases: [systemctl-user-needs-runtime-dir](/fuck-powershell/cases/services/systemctl-user-needs-runtime-dir/) (linux)

## tar drive colon

A tar implementation using host:archive syntax can interpret a Windows drive letter as a remote host.

Cases: [gnu-tar-windows-drive-colon](/fuck-powershell/cases/env-paths/gnu-tar-windows-drive-colon/)

## scheduled task battery conditions

Task Scheduler power conditions can prevent a task from starting on battery or stop it when the machine switches to battery. The default start restriction can leave an unattended task queued without running its action.

Cases: [scheduled-task-battery-defaults](/fuck-powershell/cases/ci-agents/scheduled-task-battery-defaults/)

## task dacl elevated registration

A scheduled task registered from an elevated context can carry a security descriptor that gives the signed-in user read access only (0x120089). A standard-token process can run and query the task but cannot change its action.

Cases: [versioned-task-action-standard-token](/fuck-powershell/cases/env-paths/versioned-task-action-standard-token/)

## Tauri CSP nonce rewriting

Tauri CSP rewriting can introduce nonces or hashes without adding a nonce to an asset-protocol script, leaving the script blocked.

Cases: [tauri-linux-asset-csp-script-nonce](/fuck-powershell/cases/versions/tauri-linux-asset-csp-script-nonce/) (linux)

## TCP control block outlives the socket

Windows retains the transmission control block for a closed socket so the endpoint stays unbindable, and its SO_REUSEADDR waives that state by also permitting an active listener to be hijacked, so runtimes refuse to set it and the POSIX escape hatch is unavailable rather than merely ineffective.

Cases: [tcp-tcb-survives-listener](/fuck-powershell/cases/env-paths/tcp-tcb-survives-listener/)

## tcc path identity

A TCC grant for a command-line program is its path plus its code-signing designated requirement. A new build at the same path keeps the grant; a running program is judged at its current path, so renaming its folder is a new identity, and deleting the file makes every request an immediate deny.

Cases: [tcc-grant-follows-binary-path](/fuck-powershell/cases/permissions/tcc-grant-follows-binary-path/) (macos)

## tcc responsible process

TCC attributes a request to the responsible process, normally the app or daemon that started the chain. When that process exits, a surviving child becomes its own responsible process and is judged by its own binary.

Cases: [macos-disclaimed-executable-external-volume-hang](/fuck-powershell/cases/permissions/macos-disclaimed-executable-external-volume-hang/) (macos) · [tcc-orphan-becomes-responsible-process](/fuck-powershell/cases/processes/tcc-orphan-becomes-responsible-process/) (macos)

## TCP send buffer hides backpressure

A TCP socket can buffer writes in the kernel even when the remote application is not reading, delaying application-level backpressure.

Cases: [linux-tcp-send-buffer-autotune](/fuck-powershell/cases/streams/linux-tcp-send-buffer-autotune/) (linux)

## test path includes system dirs

A test that sets PATH to a realistic service PATH (/usr/bin:/bin...) to prove a tool is not on PATH still exposes the machine's real tools there; on many Linux hosts the distro package installs the tool into /usr/bin.

Cases: [test-path-finds-distro-tool](/fuck-powershell/cases/ci-agents/test-path-finds-distro-tool/) (linux)

## test resource outlives file

A test finishes without clearing its deadline or awaiting request/socket teardown, leaving timers or handles active in the shared test process after the file ends.

Cases: [aside-sync-resources-outlive-isolate-file](/fuck-powershell/cases/ci-agents/aside-sync-resources-outlive-isolate-file/)

## typescript output mode

a TypeScript emitted CLI can lose its executable bit and fail through an npm bin link

Cases: [typescript-emitted-cli-loses-executable-bit](/fuck-powershell/cases/versions/typescript-emitted-cli-loses-executable-bit/) (macos)

## umask filters requested mode

A process umask clears bits from requested creation permissions; a permissive mask can leave group-write enabled when the requested mode includes it.

Cases: [umask-private-file-group-writable](/fuck-powershell/cases/permissions/umask-private-file-group-writable/) (linux, macos)

## cmd.exe cannot hold a UNC current directory

The current directory is drive-relative in cmd.exe's model, so a UNC path cannot be one; started in a UNC directory it warns and silently relocates to the Windows directory, and every batch shim that hops through it inherits the wrong working directory.

Cases: [cmd-unc-cwd-not-supported](/fuck-powershell/cases/env-paths/cmd-unc-cwd-not-supported/)

## a UNC path may be served by a non-NTFS provider

A UNC root can be backed by a provider with entirely different semantics from NTFS, such as the WSL 9P filesystem, so operations that assume a Windows security descriptor fail with access-denied on a path that reads and lists normally.

Cases: [wsl-unc-rejects-nt-acl](/fuck-powershell/cases/env-paths/wsl-unc-rejects-nt-acl/)

## text-mode write translates newlines

CPython text I/O applies universal newlines when writing as well as reading, so a lone line feed becomes the platform terminator wherever a TextIOWrapper sits in the path, including inside a subprocess pipe opened in text mode.

Cases: [python-textio-newline-translation](/fuck-powershell/cases/encoding/python-textio-newline-translation/)

## Unix socket address has a fixed path byte budget

A pathname Unix socket address has a fixed-size sun_path field; the full encoded pathname and terminating NUL must fit.

Cases: [macos-unix-socket-path-limit](/fuck-powershell/cases/env-paths/macos-unix-socket-path-limit/) (macos)

## unowned child lifetime

A spawned child whose promise or handle is dropped keeps running after its parent decides it is finished; Windows has no process group to tie the two, so the child's open handles outlive every shutdown step the parent awaited.

Cases: [killed-run-contaminates-next-run](/fuck-powershell/cases/ci-agents/killed-run-contaminates-next-run/) · [test-budget-sized-from-local-timing](/fuck-powershell/cases/ci-agents/test-budget-sized-from-local-timing/) · [async-child-holds-dir-after-stop](/fuck-powershell/cases/env-paths/async-child-holds-dir-after-stop/)

## unquoted executable in command line

A command line omits quotes around an executable path containing spaces, leaving its boundary with the arguments ambiguous to a launcher that must infer the executable.

Cases: [unquoted-run-executable-path](/fuck-powershell/cases/args-quoting/unquoted-run-executable-path/)

## unscoped logon trigger

A Task Scheduler logon trigger without a UserId applies to any user's logon; registering it can be denied to a non-elevated user even when the task's principal uses the interactive token with least privilege.

Cases: [schtasks-unscoped-logon-trigger](/fuck-powershell/cases/ci-agents/schtasks-unscoped-logon-trigger/)

## Daemon status reply carries no version

A daemon whose status reply has no version or feature list leaves its client to infer age from unknown-operation errors, so a stale daemon becomes a silent fallback instead of a diagnosable mismatch.

Cases: [service-job-outside-app-runs-stale-daemon](/fuck-powershell/cases/services/service-job-outside-app-runs-stale-daemon/) (macos, linux)

## Unmapped file owner appears as overflow UID

A user namespace exposes a file owner outside its UID mapping as an overflow UID rather than its host UID.

Cases: [systemd-user-namespace-root-overflow-uid](/fuck-powershell/cases/permissions/systemd-user-namespace-root-overflow-uid/) (linux)

## Host root ownership can appear unmapped inside a user namespace

Host uid 0 is not mapped into this unprivileged user namespace; the kernel exposes an overflow uid for the unmapped owner. The application’s root-or-current-user ownership check therefore rejects the ancestor.

Cases: [user-namespace-unmapped-root-ownership](/fuck-powershell/cases/permissions/user-namespace-unmapped-root-ownership/) (linux)

## user registry is independent of redirected home

Changing HOME, USERPROFILE or temporary directory variables redirects process path lookups but does not redirect the current user's Windows registry hive.

Cases: [sandbox-home-does-not-isolate-registry](/fuck-powershell/cases/env-paths/sandbox-home-does-not-isolate-registry/)

## verbatim canonical path

Rust's std::fs::canonicalize on Windows returns extended-length \\?\C:\ or \\?\UNC\ paths. Task Scheduler, git and shells store or expect the plain Win32 form, so string comparisons fail and some tools cannot open the path.

Cases: [canonicalize-verbatim-path](/fuck-powershell/cases/env-paths/canonicalize-verbatim-path/)

## whitespace command ambiguity

A flattened process command string does not reliably mark where an executable path containing spaces ends and arguments begin.

Cases: [macos-process-argv-spaces](/fuck-powershell/cases/processes/macos-process-argv-spaces/) (macos)

## win32 file id number rounding

Bun 1.4.0 Windows stats expose 64-bit dev and ino values as JavaScript numbers, where distinct file IDs can round to the same represented value.

Cases: [bigint-file-identity-on-windows](/fuck-powershell/cases/env-paths/bigint-file-identity-on-windows/)

## Win32 filename character restrictions

Ordinary Windows path components cannot contain certain reserved characters, including question mark, even when those characters are valid filename data on POSIX filesystems.

Cases: [windows-filename-forbidden-characters](/fuck-powershell/cases/env-paths/windows-filename-forbidden-characters/)

## win32 path normalization

Win32 trims trailing dots/spaces from paths at the API boundary; different runtimes normalize differently, so existence checks disagree.

Cases: [esm-is-main-file-url](/fuck-powershell/cases/env-paths/esm-is-main-file-url/) (windows, macos) · [basename-split-slash-only](/fuck-powershell/cases/parsing/basename-split-slash-only/) (windows, macos, linux) · [canonicalize-verbatim-path](/fuck-powershell/cases/env-paths/canonicalize-verbatim-path/) · [test-path-trailing-whitespace](/fuck-powershell/cases/env-paths/test-path-trailing-whitespace/) · [windows-dotdot-reparse-lexical](/fuck-powershell/cases/env-paths/windows-dotdot-reparse-lexical/) · [windows-rooted-path-current-drive](/fuck-powershell/cases/env-paths/windows-rooted-path-current-drive/) · [zip-entry-drive-letter-escapes](/fuck-powershell/cases/parsing/zip-entry-drive-letter-escapes/)

## Window hide animation overlaps capture

A window hide request can start a fade whose visible frames are still captured immediately afterward.

Cases: [macos-window-hide-fade-screen-capture](/fuck-powershell/cases/versions/macos-window-hide-fade-screen-capture/) (macos)

## Windows child termination metadata lacks POSIX signal identity

A Windows process termination is represented by an exit code rather than POSIX signal status; a Bun child killed with SIGKILL can therefore report null signalCode and a nonzero exit code.

Cases: [killed-child-null-signal](/fuck-powershell/cases/exit-codes/killed-child-null-signal/)

## Windows excludes TCP port ranges

Windows networking components can exclude TCP port ranges from ordinary application binds, making a port unavailable even without an ordinary listener on it.

Cases: [windows-excluded-tcp-port-ranges](/fuck-powershell/cases/env-paths/windows-excluded-tcp-port-ranges/)

## Windows forced signal termination

On Windows Node's process kill operation emulates selected signals by terminating the target rather than delivering a catchable POSIX signal to its handler.

Cases: [windows-sigterm-skips-handler](/fuck-powershell/cases/exit-codes/windows-sigterm-skips-handler/)

## Windows load average unavailable

Node returns zero load averages on Windows where the Unix load-average metric is unavailable, so a consumer may mistake the sentinel for an idle host.

Cases: [windows-load-average-always-zero](/fuck-powershell/cases/ci-agents/windows-load-average-always-zero/)

## Windows OpenSSH profile home

The examined Windows OpenSSH implementation resolves its SSH home from the token user's profile registry entry rather than the HOME or USERPROFILE environment variable, so a wrapper using an overridden environment home can select different files.

Cases: [windows-openssh-profile-home](/fuck-powershell/cases/env-paths/windows-openssh-profile-home/)

## Windows pipes lack POSIX poll

Windows anonymous pipe handles cannot be used with the Unix poll file descriptor readiness interface.

Cases: [windows-pipes-cannot-use-posix-poll](/fuck-powershell/cases/streams/windows-pipes-cannot-use-posix-poll/)

## A POSIX mode on a secret file does not make its Windows ACL private

Windows access is governed by the security descriptor and inherited DACL; the POSIX group and other bits in a Node creation mode do not encode a private Windows ACL.

Cases: [windows-posix-mode-does-not-secure-acl](/fuck-powershell/cases/env-paths/windows-posix-mode-does-not-secure-acl/)

## Windows process creation blocks its caller

A slow Windows process creation call occupies the calling thread, delaying event-loop callbacks if launch runs on that thread.

Cases: [createprocess-blocks-node-event-loop](/fuck-powershell/cases/ci-agents/createprocess-blocks-node-event-loop/)

## Windows retains the original parent PID after parent exit

An orphaned Windows process can continue to report its original parent PID after that parent exits, so a watcher that relies on the PID changing does not detect parent loss.

Cases: [windows-orphan-parent-pid-stale](/fuck-powershell/cases/ci-agents/windows-orphan-parent-pid-stale/)

## Windows temp directory environment selection differs

Some runtimes choose the Windows temporary directory from TEMP or TMP rather than TMPDIR, so redirecting only TMPDIR can leave temporary files in the inherited location.

Cases: [windows-temp-ignores-tmpdir](/fuck-powershell/cases/env-paths/windows-temp-ignores-tmpdir/)

## A working Windows Unix socket can be listed while lstat denies access

A Windows AF_UNIX socket file is a reparse point. On Windows 11 with Bun 1.3.14 the socket served requests while lstat on its path failed with EACCES, existsSync returned false and readdir still listed it, so existence checks on the socket path lie.

Cases: [windows-unix-socket-lstat-eacces](/fuck-powershell/cases/env-paths/windows-unix-socket-lstat-eacces/)

## pending Windows Unix socket read misses close

A pending AF_UNIX read on Windows may fail to return when the peer closes or half-closes, leaving a protocol waiting for an end-of-stream notification.

Cases: [windows-af-unix-missed-close](/fuck-powershell/cases/streams/windows-af-unix-missed-close/)

## unread Unix socket input leads to reset and lost reply

A Windows AF_UNIX connection closed with inbound data unread can reset, discarding replies the peer has not yet read.

Cases: [windows-socket-reset-discards-replies](/fuck-powershell/cases/streams/windows-socket-reset-discards-replies/)

## winget update not applicable status

winget install can return a nonzero update-not-applicable status when a package is already installed and no newer version applies, although the caller's presence goal may already be met.

Cases: [winget-already-installed-nonzero](/fuck-powershell/cases/exit-codes/winget-already-installed-nonzero/)

## wsl appended windows path

WSL may append Windows PATH directories to the Linux PATH, exposing Windows-side launchers.

Cases: [wsl-inherits-windows-path](/fuck-powershell/cases/env-paths/wsl-inherits-windows-path/)

## wsl custom automount

WSL can mount Windows drives under a configured root instead of the default /mnt.

Cases: [wsl-custom-automount-root](/fuck-powershell/cases/env-paths/wsl-custom-automount-root/)

## WSL inherits the launcher working directory

The WSL launcher can start a Linux command in the Windows caller's translated working directory, so relative paths need not resolve from the Linux user's home.

Cases: [wsl-inherits-windows-working-directory](/fuck-powershell/cases/env-paths/wsl-inherits-windows-working-directory/)

## wsl launcher path translation

The WSL launcher on PATH is not a POSIX shell. It starts a guest with no C: drive and consumes the backslashes of a Windows path handed to it, so the path cannot resolve. Its callers have reported it exiting 0 on that failure.

Cases: [bash-on-path-may-be-wsl](/fuck-powershell/cases/aliases/bash-on-path-may-be-wsl/)

## WSL interop selectively forwards environment variables

WSL interop uses WSLENV to select and optionally translate environment variables crossing between Windows and Linux; an ordinary Windows variable is not automatically passed merely because it exists in the launcher environment.

Cases: [wslenv-cross-boundary-env](/fuck-powershell/cases/env-paths/wslenv-cross-boundary-env/)

## x11 composite inherited pixels

An X Composite backing pixmap can contain pixels copied from a parent drawable in regions the redirected window has not painted.

Cases: [x11-composite-unpainted-pixmap-foreign-pixels](/fuck-powershell/cases/permissions/x11-composite-unpainted-pixmap-foreign-pixels/) (linux)

## xcrun searches only the active developer directory

xcrun finds tools in DEVELOPER_DIR or the xcode-select choice; the Command Line Tools package has no simctl or devicectl, which ship only inside Xcode.

Cases: [ios-simctl-needs-xcode-developer-dir](/fuck-powershell/cases/env-paths/ios-simctl-needs-xcode-developer-dir/) (ios)

## XDG config override

An XDG-aware application uses XDG_CONFIG_HOME when set instead of the default configuration directory under HOME.

Cases: [xdg-config-home-overrides-home](/fuck-powershell/cases/env-paths/xdg-config-home-overrides-home/) (linux)

## zombie process remains addressable

An exited process can remain as a zombie until reaped and still have a PID that responds to a signal-zero existence check.

Cases: [zombie-signal-zero-process-alive](/fuck-powershell/cases/processes/zombie-signal-zero-process-alive/) (linux)

