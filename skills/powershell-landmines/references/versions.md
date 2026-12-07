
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
