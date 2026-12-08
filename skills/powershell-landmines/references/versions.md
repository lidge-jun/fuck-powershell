
# two different adb binaries on one machine keep killing each other's server: "adb server version (40) doesn't match this client (41); killing..."

Applies: android
Seen on: android version-unrecorded · Genymobile/scrcpy#5660

## Symptom

A tool prints

```
adb server version (40) doesn't match this client (41); killing...
```

and its device connection, or another tool's, drops. It recurs whenever the two tools take
turns: an IDE or emulator with one platform-tools, a package-manager adb on PATH, and a tool
that bundles its own adb (scrcpy reports #5660, #3135).

## Repro

Reported in scrcpy#5660 and #3135 (not run here: no Android SDK on this machine). Start the
server with one adb (`adb start-server`), then run any command with an adb of a different
version.

## Verification note

The issues show the message; the mechanism and fix come from scrcpy's FAQ section "Conflicts
between adb versions", which the maintainer linked as the answer in #5660. No adb was run for
this case.

## Cause

The adb client talks to one background server per host (port 5037) and requires the same
version. A client that finds a server of another version kills it and starts its own, which
drops every connection the other tools had through the old server.

## Workaround

Use one adb on the machine: find them with `which -a adb` (`where adb` on Windows) and
`adb version`, remove or stop using the extra copies, and point bundling tools at the same
binary (scrcpy reads `ADB=/path/to/adb`; the Android Gradle plugin and Studio use the SDK's
`platform-tools`). Then `adb kill-server` once.


---


# An Intel macOS app cannot launch on Apple Silicon without Rosetta

Applies: macos · arch arm64
Seen on: macos version-unrecorded · goat-si/goat#2106

## Symptom

OBSERVED: the linked PR reports that a nightly run failed to launch an x64 app on an Apple Silicon runner without Rosetta, with `electron.launch: spawn Unknown system error -86` (EBADARCH).

## Repro

Not run here. Attempt to launch an x86_64-only macOS app on an Apple Silicon system without Rosetta installed; the outcome depends on the OS and installation state.

## Cause

Apple Silicon runs Intel code through Rosetta translation. A native arm64 binary does not need that translation.

## Workaround

Use the arm64 or universal app, install Rosetta where appropriate, or run the Intel launch check on an Intel runner. The workflow skips its x64 launch on the arm64 runner; that leaves the skipped launch untested there.


---


# an npm-installed Bun executable can exist before postinstall makes it runnable

## Symptom

A Windows service finds its bundled `bun.exe` during an in-place npm update but cannot launch it yet. The OpenCodex commit reports exit 216 and an interactive modal "Unsupported 16-Bit Application" dialog when the temporary placeholder is executed; the dialog can block the restart loop. Its source describes this behavior; the accompanying test uses a synthetic batch placeholder and does not independently demonstrate the actual dialog.

## Repro

Historical reconstruction, not independently run: on Windows with Node and npm, in a disposable directory install the same Bun package version with its lifecycle scripts disabled:

```powershell
npm install --ignore-scripts bun@1.4.0
Get-Item .\node_modules\bun\bin\bun.exe | Select-Object Length
# Running the placeholder can produce a modal dialog; dismiss it to unblock the process.
& .\node_modules\bun\bin\bun.exe --version
$LASTEXITCODE
```

The pinned OpenCodex dependency is Bun 1.4.0. The source describes a small placeholder at that path until Bun's postinstall supplies the real executable. An in-place update can expose that same intermediate state to a concurrent launcher. If scripts are disabled indefinitely, it may persist. The exact command, binary and dialog behavior have not been independently checked here.

## Cause

The source explains that the npm package initially extracts a small placeholder and postinstall later replaces it with the runtime. **INFERRED:** a concurrent process that checks only file existence can race with this replacement and try to execute the placeholder. The exit and dialog described in the source are a Windows-specific consequence; existence alone does not establish readiness. This differs from the permanent WindowsApps execution alias and from npm's command shims.

## Workaround

Wait for the installation and its lifecycle scripts to finish before starting consumers. OpenCodex uses a package-specific size threshold of 1,000,000 bytes and retries a small or temporarily unreadable file every five seconds; its missing-file path instead attempts backup restore and then exits. Its documented recovery for a persistent placeholder is to reinstall with Bun's install script allowed. Surface a persistent failure to the operator rather than waiting unnoticed. A size gate is a heuristic for this package, not proof that any executable is valid; concurrent replacement can still race a check.

## Verification note

The source commit states the exit and dialog behavior, but the checked Windows test models the placeholder with a `.cmd` file and a simulated replacement. No independent Windows run or actual placeholder execution was checked for this draft.


---


# A newer glibc symbol can break an older Linux runtime

Applies: linux · libc glibc
Seen on: linux version-unrecorded · goat-si/goat@046ad58ac7

## Symptom

OBSERVED: a release ABI audit rejected Linux driver prebuilts requiring GLIBC_2.29 and GLIBC_2.30 against a 2.28 floor. A separate build targeting that floor failed on `gettid`; the target was an ABI constraint, not an observed runtime host.

## Repro

Not run here. Inspect a Linux ELF binary's version requirements:

```sh
readelf --version-info ./program
```

Compare every executable and shared library's GLIBC requirements with the oldest supported runtime.

## Cause

INFERRED: versioned glibc imports require the target loader to supply the required symbol versions. A binary built with newer imports can fail on an older runtime. The cited failure was an audit and a link failure, not an actual launch on glibc 2.28.

## Workaround

Build against the oldest supported ABI and audit all bundled ELF files. The project temporarily omitted incompatible driver prebuilts; this removes that bundled feature until a compatible driver is supplied. Its `gettid` call was replaced by a Linux syscall, a specific fix that must account for syscall errors and portability.


---


# GTK4 accessibility objects can lack the AT-SPI Collection interface

Applies: linux
Seen on: linux ubuntu 22.04.5 · goat-si/goat#1442

## Symptom

OBSERVED with GTK 4.6.9 on Ubuntu 22.04.5 in private Xvfb: `Collection.GetMatches` returned `UnknownMethod`, and `GetInterfaces` showed no Collection interface. A focus probe that required it could not determine focus and paused observation as private.

## Repro

Not rerun here. In an isolated Xvfb and AT-SPI session, launch a GTK4 app, locate its accessible window and call `org.a11y.atspi.Collection.GetMatches` on that object. The report records `UnknownMethod` for a real GTK4 fixture; GTK3 on the same display was readable by the original probe.

## Cause

Some GTK4 accessible objects do not expose Collection. An AT-SPI client cannot assume every toolkit implements that optional interface.

## Workaround

Check `GetInterfaces` after the missing-method error and walk accessible children, reading state and role with a bounded budget. Treat incomplete or changing scans as unknown. The issue reports a live GTK4 test in which the fallback identified public and password focus; the implementation notes that focus changes during traversal still require care. A password field created and focused after its parent was walked can be missed until the next probe; focus changes after the last read also wait for the next probe.


---


# from iOS 17 there is no per-version Developer Disk Image to mount, so tools built on the old image mounter lose screenshots and debugging

Applies: ios >=17 · env physical
Seen on: ios 17 physical · libimobiledevice/libimobiledevice#1452; ios 17 physical · libimobiledevice/libimobiledevice#1465

## Symptom

On an iOS 17 device, a tool that worked on iOS 16 fails before it does anything useful:

```
Failed to capture device screen shot: Could not start screenshotr service: Invalid service
Remember that you have to mount the Developer disk image on your device ...
```

and the mount it asks for cannot be done, because Xcode no longer ships a disk image and
signature for that iOS version (libimobiledevice#1465, #1452).

## Repro

Historical, from the cited reports (no physical device was available for this case):

1. Plug an iOS 17 device into a Mac with Xcode 15 or later.
2. Look for `Platforms/iPhoneOS.platform/DeviceSupport/17.x/DeveloperDiskImage.dmg`: the
   per-version folders stop at 16.4 (#1452, #1547).
3. Run `idevicescreenshot` or `ideviceimagemounter`: the screenshot service is missing and the
   legacy mount has nothing to mount.

## Cause

From iOS 17 the developer services come from one personalized image (`iOS_DDI.dmg` under
Xcode's `CoreDeviceDDIs`), signed for the specific device through Apple's TSS server, instead
of a per-version image plus a static `.dmg.signature` (#1452, #1547). How a tool gets that image
onto the device is its own choice: pymobiledevice3#1986 makes its `auto-mount` install a Cryptex
through `cryptexd` over an RSD tunnel from iOS 17.4, and still mounts the personalized image
elsewhere, so the plain lockdown image-mounter path of iOS 16 tools is not the whole story.

## Workaround

Use a toolchain that performs personalized mounting over CoreDevice: Xcode/`devicectl`, or
pymobiledevice3's `mounter auto-mount`, which picks the legacy image, the personalized image
or the Cryptex install by iOS version. Check the device's iOS version before choosing the
code path, and report a missing developer service as "developer image not mounted" instead
of a generic service error.


---


# An unpackaged Linux Electron app can fail when the updater reads version 0.0

Applies: linux
Seen on: linux Ubuntu 24.04 x64 X11 · goat-si/goat#1543

## Symptom

OBSERVED on Ubuntu 24.04 x64 X11: a bare Electron development launch exited with `App version is not a valid semver version: "0.0"`; its launcher restarted 33 times in 20 seconds.

## Repro

Historical procedure, not rerun here: launch a Linux Electron main script without a nearby package manifest and access electron-updater's `autoUpdater` during startup. In the reported project, `DISPLAY=<display> vp run dev:desktop` triggered the failure.

## Cause

The reported bare script had no adjacent `package.json`, and Electron reported `0.0`. Accessing the lazy updater getter constructed Linux's `AppImageUpdater`; its base constructor rejected that value as invalid semver. A separate review identified that setting a mock feed before a disabled-updates guard can construct the same updater too; that path was inferred, not independently reproduced in the report.

## Workaround

The fix delayed constructing the updater until first use, after the disabled-updates guard. On Linux the development app then opened without the semver error. The mock-feed setup still ran before the guard and remained a separate unresolved path; gate that access too, or supply a valid semver version. A packaged AppImage update against a real feed was not tested.


---


# Bash 3.2 treats an empty array expansion as unbound under nounset

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat#4117

## Symptom

OBSERVED: an evidence-upload script crashed on macOS Bash 3.2 when iterating an initialized but empty array with `set -u`.

## Repro

```bash
# /bin/bash 3.2; illustrative, not run for this draft.
set -u
items=()
printf '%s\n' "${items[@]}"
```

## Cause

Before Bash 4.4, expanding an empty array with nounset can be treated as expanding an unbound variable. An initialized array is therefore not sufficient protection.

## Workaround

The fix uses `${items[@]+"${items[@]}"}` for expansions that may be empty, preserving individual elements when present. Test both empty and populated arrays under the actual supported Bash versions.


---


# Bash 3.2 sends xtrace to stderr instead of BASH_XTRACEFD

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat#3363

## Symptom

OBSERVED on macOS system Bash 3.2.57: a test expected one trace line but got zero; the trace file was empty and xtrace appeared on stderr.

## Repro

```bash
# Run under /bin/bash 3.2; illustrative, not run for this draft.
exec 9>trace.log
BASH_XTRACEFD=9
set -x
: test
set +x
```

## Cause

BASH_XTRACEFD support arrived in Bash 4.1. In 3.2 the assignment does not redirect tracing, so an assertion that counts lines on fd 9 reads an empty file.

## Workaround

The cited test redirects stderr to the trace file instead. This also captures other stderr, so isolate the traced command or filter the output. Alternatively use a compatible newer Bash and select it explicitly.


---


# Opening a macOS DMG does not replace the installed application

Applies: macos
Seen on: macos arm64 version-unrecorded · goat-si/goat#4105

## Symptom

OBSERVED: four update attempts logged that a verified installer had launched and quit the app; the installed bundle remained on the old version. After the first attempt the host stayed down until a manual relaunch. The report identifies the artifact as a DMG; the logs do not independently establish that the image mounted.

## Repro

Not run here: with an app distributed in a DMG, open the image and inspect the version of the existing application in `/Applications`; opening alone does not copy the app into place.

## Cause

Opening a disk image mounts or exposes its contents; it does not itself replace an installed bundle or relaunch the application. INFERRED for this incident: the open call did not complete an install. The updater treated a successful open as a completed installer launch.

## Workaround

A follow-up says the machine was manually moved to the target version; it does not specify the procedure. An updater should perform or guide the actual install, verify the installed version, and arrange a relaunch; opening a DMG alone does not prove success.


---


# A glibc malloc_trim call fails to link on macOS

Applies: macos
Seen on: macos not-observed · commit describes a link fix without a recorded failure

## Symptom

INFERRED: a direct `malloc_trim` reference can fail to link on macOS. The commit describes a macOS link fix for an RSS example, but records no failing run or linker transcript.

## Repro

Not run here. An unconditional foreign function declaration and call to `malloc_trim(0)` in a native macOS executable can reach the link step without a corresponding symbol.

## Cause

INFERRED: `malloc_trim` is a glibc allocator API; macOS does not provide glibc as its system allocator. A Linux-only OS guard is also insufficient for non-glibc Linux targets.

## Workaround

Guard the call for Linux with the GNU libc environment and use a platform-specific implementation or no operation elsewhere. The cited wrapper does the latter.


---


# A newer macOS SDK can fail to build with an older Swift compiler

Applies: macos · arch arm64
Seen on: macos 26.6.2 arm64 · goat-si/goat#3479

## Symptom

OBSERVED on macOS 26.6.2 arm64: native helper builds failed with `failed to build module 'Swift'; this SDK is not supported by the compiler`. The selected macOS 27.0 SDK was built with Swift 6.4, while the installed compiler was Swift 6.3.3. Multiple test files failed during their native build.

## Repro

The source issue records the failing builds; this diagnostic was not rerun here:

```sh
swiftc --version
xcode-select -p
xcrun --show-sdk-path
```

Compare the selected SDK with the compiler reported in the build error; the issue records Command Line Tools as the selected developer directory.

## Cause

INFERRED from the recorded compiler diagnostics: the SDK's Swift module interface used language features the installed compiler could not process. SDK selection and compiler installation therefore need compatible versions; merely having an SDK present is not sufficient.

## Workaround

The issue suggests installing a matching Xcode or Command Line Tools toolchain, or selecting the existing 26.5 SDK through `SDKROOT` for test runs. These are proposed remedies, not a recorded successful fix; check the selected compiler and rebuild after changing the environment.


---


# A macOS runner can lack GNU timeout and Bash mapfile

Applies: macos
Seen on: macos 26.2 arm64 · lidge-jun/opencodex#5439

## Symptom

OBSERVED on macOS 26.2 arm64: a batch runner exited 69 because GNU `timeout` was unavailable; with it installed, system Bash 3.2.57 then reported `mapfile: command not found`.

## Repro

```bash
# On a stock macOS system Bash with no GNU coreutils on PATH; not run for this draft.
command -v timeout || echo 'timeout unavailable'
/bin/bash -c 'mapfile -t lines'
```

## Cause

The runner assumed GNU coreutils and a Bash 4 builtin. Stock macOS provides an older system Bash, while GNU timeout is an additional dependency. Adding timeout alone does not upgrade the interpreter. The watchdog code in the cited GOAT commit similarly notes that Bash 3.2 lacks EPOCHREALTIME.

## Workaround

Install and explicitly select a compatible newer Bash and GNU coreutils, accounting for the installed timeout executable's actual name and PATH; or implement and test portable alternatives for both facilities. The issue requests a portable runner but does not document a completed fix.


---


# A fading macOS panel can remain in a capture immediately after hiding

Applies: macos
Seen on: macos 26 · goat-si/goat@7b81d4602a

## Symptom

OBSERVED in the source's macOS 26 measurement: a fading overlay panel still appeared in `screencapture` images taken immediately after hiding it. A logical hide alone is not a reliable indication that the visual transition has finished.

## Repro

Historical procedure, not rerun here: show an animated AppKit panel, hide it, then take a `screencapture` immediately and inspect the captured image for the panel. The source used a standalone host and captured after the hide acknowledgment; the host source was not included.

## Cause

INFERRED: the hide animation remains visible during the interval between the hide request and the completed window-server update. Capture can sample that interval.

## Workaround

The implementation sets `panel.animationBehavior = .none`, orders the panel out, flushes the Core Animation transaction and acknowledges on the next main-loop turn before proceeding. In the standalone host, 17 of 20 captures after the acknowledgment still showed the default fade; with animation disabled, 20 of 20 matched a capture taken one second later. If an acknowledgment can time out, callers must account for that separately.


---


# A monitorless xrdp session can stop GTK window painting

Applies: linux
Seen on: linux version-unrecorded X11 · goat-si/goat#1668

## Symptom

OBSERVED in a GNOME 46 X11 xrdp session without a connected client or xrandr output: a redraw-gated capture refused GTK3 and GTK4 windows, three times each, after about 500 ms. AT-SPI text changed, but a raw XDamage test saw only initial creation damage for the GTK window; xclock produced updates.

## Repro

Historical procedure, not rerun here: start GNOME on an xrdp X11 session with no connected client, check `xrandr` for no outputs, type into a GTK window, and monitor XDamage while requesting a redraw. Compare with a session using xrdp Xvnc with a connected virtual output.

## Cause

The report infers that without an output Mutter does not paint frames and GTK waits for compositor frame-drawn replies. The measurements establish missing GTK damage, but do not separately prove every step in that mechanism. Whether every physical monitor being disconnected has the same effect remains open. A later change also notes that synthetic Expose alone need not produce full drawing under GNOME, even apart from this particular setup.

## Workaround

Provide a display output: after switching the reported session to xrdp Xvnc with `VNC-0` connected, the same capture probe returned PNGs three out of three times for each GTK window. Avoid assuming that an accessibility tree proves a current painted frame.


---


# A locked GNOME X11 session can return stale window pixels

Applies: linux
Seen on: linux version-unrecorded X11 · goat-si/goat#1677

## Symptom

OBSERVED on GNOME 46 X11: after the screen locked, repeated captures showed `Count: 3` while AT-SPI showed `Count: 60` and rising. A separate capture path refused three times with a redraw timeout. After unlocking, it succeeded and its pixels matched AT-SPI.

## Repro

Historical procedure, not rerun here: run a GTK window whose label changes periodically, let the GNOME X11 session lock, then compare repeated window screenshots with the label read through AT-SPI. Unlock and repeat. The reported test sampled every ten seconds for a minute.

## Cause

The issue attributes the stale pixmap to Mutter not painting covered windows while locked and the GTK frame clock waiting for the compositor. That causal mechanism is INFERRED from the observed behavior; a capture API that returns a backing pixmap without checking freshness can pass the old image off as current.

## Workaround

Refuse captures when a fresh frame cannot be established, or while the session is locked; the reported helper refused while locked and worked after unlocking. A later change relaxed that helper’s full-redraw requirement, so its successful return alone no longer establishes freshness. Do not treat a successfully returned image as proof of freshness.


---


# A WSH launcher can lack its optional VBScript engine

## Symptom

OBSERVED in the project's Windows troubleshooting documentation: "Some Windows images omit the optional VBScript component." Its installer selects a JScript launcher on those images; the documentation says that launcher requires Windows Script Host and JScript. The commit records no specific error text or real-host failure transcript.

## Repro

On a Windows installation where the optional VBScript component is absent and WSH is available, create and run two scripts:

```powershell
$dir = New-Item -ItemType Directory -Path (Join-Path $env:TEMP ("fpx-wsh-" + [guid]::NewGuid().ToString("N")))
[IO.File]::WriteAllText("$dir\check.vbs", 'WScript.Quit 0')
[IO.File]::WriteAllText("$dir\check.js", 'WScript.Quit(0);')
cscript.exe //nologo "$dir\check.vbs"
$LASTEXITCODE
cscript.exe //nologo "$dir\check.js"
$LASTEXITCODE
Remove-Item -LiteralPath $dir -Recurse
```

The first requires the VBScript engine; the second requires JScript. Compare results on the affected image with an image that has VBScript installed. An unavailable or policy-disabled WSH or JScript invalidates the control.

## Cause

INFERRED: the host executable and its language engines are separate dependencies. A launcher that assumes VBScript exists cannot execute its VBS body on an installation without that component, even if WSH is present. Exact errors and exit codes are not established by the cited commit.

## Workaround

Check that the selected script engine is available and permitted. Where JScript and WSH are available, provide a JScript launcher; otherwise install the optional component or report the missing dependency. The cited implementation selects JScript if its `vbscript.dll` file probe reports ENOENT, and propagates other probe errors rather than treating them as absence. A file presence check alone does not prove an engine is registered or usable.

## Verification note

The source describes the image condition and includes simulated tests, not a standalone observed Windows failure. This reproduction is a historical sketch, untested here.


---


# A newer Ubuntu runner can be unrecognized by the pinned Playwright release

Applies: linux · distro ubuntu · arch x64
Seen on: linux ubuntu 26.04 x64 · goat-si/goat#371

## Symptom

OBSERVED: on Ubuntu 26.04 x64 CI runners, Playwright 1.60's Chromium installation failed with `Playwright does not support chromium-headless-shell on ubuntu26.04-x64`. Browser test jobs failed before their tests could run.

## Repro

On the affected runner with Playwright 1.60 installed, run its Chromium headless-shell installation (`playwright install --only-shell chromium`). The original CI jobs failed; this draft did not rerun them.

## Cause

The runner's detected platform was not supported by that Playwright release's platform selection. A newer distribution can arrive before an older pinned tool knows its platform identifier; this does not by itself prove a browser binary cannot run there.

## Workaround

The cited change sets `PLAYWRIGHT_HOST_PLATFORM_OVERRIDE=ubuntu24.04-x64` consistently for install and test steps. It also retains an `ldd` check for missing system libraries; a platform override is not proof that the selected binary is compatible. Upgrade Playwright when an appropriately tested release supports the host.


---


# PowerShell 5.1 has no && or || — agents loop on parser errors

## Symptom

An AI agent (or a developer used to bash/pwsh 7) runs `build.cmd && deploy.cmd`
in Windows PowerShell 5.1 and gets "The token '&&' is not a valid statement
separator in this version." Agents told to "retry" replay the same line and loop
forever on the identical parser error.

## Repro

```powershell
# Windows PowerShell 5.1
echo a && echo b
# ParserError: The token '&&' is not a valid statement separator in this version.
# pwsh 7: works (pipeline-chain operators were added in PowerShell 7).
```

## Cause

Pipeline-chain operators `&&`/`||` shipped in PowerShell 7. 5.1 treats them as
parser errors. The trap compounds for agents: `;` is NOT a substitute (it runs
the next statement unconditionally, losing the failure gate), and bash habits
like `cd /d` or heredocs also die in PS.

## Workaround

- Gate conditionally: `command1; if ($?) { command2 }` — or check
  `$LASTEXITCODE` for native commands.
- Agent system prompts targeting Windows hosts must ban `&&`/`||` for 5.1 and
  map POSIX recovery commands (cat/ls/grep) to PS equivalents
  (Get-Content/Get-ChildItem/Select-String). The referenced fix ships exactly
  that guidance into an agent bridge.


---


# powershell.exe and pwsh are different languages wearing one syntax

## Symptom

A script works in local testing but breaks in CI (or vice versa): encoding
parameters do not exist, aliases behave differently, stderr handling changes,
Unicode corrupts. Nothing in the script changed — only which PowerShell ran it.

## Repro

```powershell
# pwsh 7: works
Set-Content -Path out.txt -Value "한글" -Encoding utf8NoBOM
# Windows PowerShell 5.1: parameter does not exist
# Set-Content : Cannot bind parameter 'Encoding' ... "utf8NoBOM"
```

GitHub Actions `shell: powershell` selects 5.1; `shell: pwsh` selects 7. The
referenced CI fix migrated a Windows workflow from `powershell` to `pwsh` and to
`utf8NoBOM` explicitly because Unicode was corrupting in the 5.1 lane.

## Cause

Windows PowerShell 5.1 (.NET Framework) and PowerShell 7 (.NET) diverge in
encodings (default code page + BOM vs UTF-8), aliases (curl/wget), native stderr
handling, and available parameters. Scripts that "target PowerShell" without
pinning a version target two runtimes at once.

## Workaround

- Declare the floor: `#Requires -Version 5.1` and test both runtimes in CI when
  you must support both (the cli-jaw installer CI runs 5.1 and 7 lanes).
- In GitHub Actions, choose `shell: pwsh` deliberately, not by default.
- Gate 7-only parameters behind `$PSVersionTable.PSVersion.Major` checks.


---


# a Rust MSVC binary can need a runtime missing on the target Windows machine

## Symptom

OBSERVED as reported in the show-me-the-env commit: the native Rust floor "printed nothing on agenv-win11-eval". The commit says the default-built binaries imported `VCRUNTIME140.dll` and attributes the failure to that runtime being absent. It records no specific Windows loader error, so a missing DLL was the project's diagnosis rather than a loader message quoted here.

## Repro

Run it from a new empty temporary folder, so nothing existing can be overwritten:

```powershell
$ErrorActionPreference = 'Stop'
Set-Location (New-Item -ItemType Directory (Join-Path $env:TEMP ('fpx-' + [guid]::NewGuid().ToString('N'))))
```

Historical reconstruction, not independently run. On a Windows build machine with Rust's `x86_64-pc-windows-msvc` target and Visual Studio C++ build tools, build a small program with the default target settings:

```powershell
cargo new runtime-probe --bin
Set-Location runtime-probe
cargo build --release --target x86_64-pc-windows-msvc
```

Inspect `target\x86_64-pc-windows-msvc\release\runtime-probe.exe` with the Visual Studio Developer Command Prompt's `dumpbin /dependents` and check its actual DLL imports. Copy the exe to a disposable matching-architecture Windows guest known to lack the required VC runtime and run it. Compare with the same guest after installing the matching Microsoft Visual C++ Redistributable. Do not remove shared runtime files from a working system. Depending on the toolchain and target environment, the build may not have the stated dependency or the guest may already have it.

## Cause

INFERRED from the commit's diagnosis: a binary dynamically linked to a Microsoft C runtime needs the matching runtime available at load time on the destination; building successfully on a development machine does not prove that dependency exists on a fresh target. The failure is a missing native dependency, distinct from a WindowsApps interpreter alias that launches a Store prompt.

## Workaround

Provision the appropriate supported Visual C++ Redistributable for the target architecture, or build with static CRT linkage where the target and dependencies support it. The project sets `rustflags = ["-C", "target-feature=+crt-static"]` for `x86_64-pc-windows-msvc`. Inspect the resulting dependencies and test on a clean target; static CRT linkage does not guarantee that every other native DLL dependency is bundled.

## Verification note

The commit reports the silent execution and its runtime diagnosis; it does not quote a loader error or show the diagnostic procedure. The reproduction and redistributable control have not been independently run for this draft.


---


# Set-StrictMode turns missing JSON fields into crashes

## Symptom

A script parses a JSON manifest and reads optional fields (`$entry.tag`,
`$entry.artifacts.$arch`). It works for months — then dies with
PropertyNotFoundException the first time a manifest omits an optional field,
because the script also sets `Set-StrictMode -Version Latest`.

## Repro

```powershell
Set-StrictMode -Version Latest
$entry = '{"name":"x"}' | ConvertFrom-Json
$entry.tag
# PropertyNotFoundException — without StrictMode this quietly yields $null
```

## Cause

StrictMode changes the CONTRACT of property access: missing note-properties go
from "$null" to "throw". Optional-field patterns written under default mode
become latent crashes when someone adds StrictMode later (usually to catch the
dq-regex class of bug — the two traps travel together).

## Workaround

```powershell
if ($entry.PSObject.Properties.Name -contains 'tag') { $entry.tag }
```

Probe `PSObject.Properties.Name` before dereferencing optional fields; the
referenced fix wraps every optional manifest access this way.


---


# Older systemctl rejects the show --value option

Applies: linux · init systemd
Seen on: linux CentOS 7.6 systemd 219 · lidge-jun/opencodex#2866

## Symptom

OBSERVED: on CentOS 7.6, a service installer failed on its `systemctl --value` probe. The associated fix identifies systemd 219 as lacking that switch. The issue does not include the exact error output.

## Repro

Not rerun here; on the affected version compare:

```sh
systemctl show -p LoadState --value example.service
systemctl show -p LoadState example.service
```

The first form uses the unsupported option; the second selects the property in key=value form. The original report ran the installer rather than this isolated example.

## Cause

The `--value` option is unavailable in systemd 219 even though property selection with `-p` is supported, according to the associated change.

## Workaround

Select the property with `-p LoadState` and parse the explicit `LoadState=` prefix. Treat empty, malformed, unrelated or failed output as unknown rather than proof that a unit is absent. The associated change implements this and reports focused tests; it does not report a rerun on the affected host.


---


# Tauri CSP rewriting can block an asset-protocol bootstrap script

Applies: linux
Seen on: linux Debian version-unrecorded · lidge-jun/opencodex#5416

## Symptom

OBSERVED in a Debian-packaged Tauri desktop app on GNOME: the static bootstrap page displayed, but its JavaScript did not run. Fetching the asset returned HTTP 200 with JavaScript content; removing the configured CSP made the checklist render. Adding the asset origin or `unsafe-inline` did not restore execution.

## Repro

Historical procedure, not rerun here: install the affected Debian build (application version 2.61.0) in GNOME, launch the bootstrap window with its configured CSP, and compare its behavior with CSP temporarily removed. Inspect the enforced policy and whether the script has a nonce.

## Cause

The issue's fix analysis identifies Tauri's nonce injection as targeting HTTP script sources while the bootstrap used the asset protocol. Its rewritten `script-src` contained nonces or hashes, making `unsafe-inline` ineffective; the relative script was not automatically tagged and, on the measured Linux setup, its asset origin did not satisfy 'self'. A trial external script carrying the token still did not run.

## Workaround

The reported fix inlined the bootstrap script with `nonce="__TAURI_SCRIPT_NONCE__"` while retaining the policy. The issue reports that the checklist then rendered in the Linux session. Verify the built webview under the actual enforced policy rather than only inspecting source files.


---


# a TypeScript emitted CLI can lose its executable bit and fail through an npm bin link

Applies: macos
Seen on: macos not-observed · commit reports a zsh failure without identifying the host OS or recording a run

## Symptom

The commit reports a global npm bin symlink resolving to a non-executable emitted CLI and zsh reporting `permission denied`. The emitted entry in that build had mode 0644.

## Repro

Not rerun here. Emit a CLI entry file with TypeScript, inspect its mode with `ls -l`, and execute a link to it from zsh. The issue requires the emitted target to lack execute permission; do not assume every compiler or build setup emits identical permissions.

## Cause

A POSIX shell follows the npm bin link to the target, which must be executable. In this build the post-build script restored the shebang but did not restore the executable bit.

## Workaround

After emitting the CLI, ensure the actual entry file has a valid interpreter line and `chmod 755` on the intended entry. Verify the packaged file and invoke the installed bin link.


---


# A Node single executable cannot start on a clean Ubuntu guest without libatomic

Applies: linux · distro ubuntu · arch x64
Seen on: linux not-observed · commit reports a clean Ubuntu guest launch failure but does not identify the failed launch as a missing-library failure

## Symptom

OBSERVED: the commit reports that the show-me-the-env native binary could not start on a clean Ubuntu guest, and also describes a separate Windows-path packaging issue. It declares `libatomic.so.1` as a prerequisite of the official Node 26 linux-x64 binary. INFERRED: a guest missing that library can fail before application startup; the cited evidence does not record a specific missing-library failure or loader output. The guest Ubuntu version is not recorded.

## Repro

Not run in this lane. On a clean Ubuntu x64 guest lacking `libatomic.so.1`, launch a single executable built using the affected Node 26.13.0 linux-x64 runtime. The original guest probe runs the executable with `--native-info`. A missing shared-library error can occur before the application starts.

## Cause

INFERRED from the declared runtime prerequisite and probe: a Node single executable still depends on the shared libraries required by its Node binary. If the dynamic loader cannot resolve `libatomic.so.1`, it cannot start Node; packaging the JavaScript does not include that OS library.

## Workaround

Declare `libatomic1` as an Ubuntu prerequisite and install it with the system package manager before launching, then retry. The cited guest probe checks missing libraries against the declared list and installs the matching package; unexpected missing libraries should remain visible as failures. Other Node builds and images may have different requirements.


---


# Ubuntu interactive Bash startup output breaks a probe expecting only command output

Applies: linux · distro ubuntu · shell bash
Seen on: linux Ubuntu 24.04 · lidge-jun/opencodex#6851

## Symptom

OBSERVED: an OpenCodex release-QA test expecting exactly two stdout lines from `bash -l -i` failed on Ubuntu before checking its PATH and CLI results. The commit attributes the extra line to the sudo hint from `/etc/bash.bashrc` for a sudo-group user without `~/.hushlogin`. The PR records Ubuntu 24.04; the Bash version was not recorded.

## Repro

Not run in this lane. On an affected Ubuntu account, capture stdout from `bash -l -i -c 'command -v ocx; ocx hello'` and assert it contains exactly the two command-result lines. The system startup hint adds output before them; availability depends on account and startup configuration.

## Cause

Interactive Bash reads system startup configuration, which may itself write to stdout. INFERRED: a caller that treats the entire stream as a machine protocol cannot distinguish such startup output from the requested command's output.

## Workaround

Give result lines distinct markers and parse those lines while checking the shell and command exit statuses. The cited fix also adds an end marker and requires one marked result of each kind, so additional non-empty CLI output lines fail the comparison; command substitution drops trailing blank lines. Keep markers unique to the protocol; use a noninteractive shell if interactive startup behavior is not required.
