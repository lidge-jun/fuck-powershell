
# GitHub Actions on Windows defaults to PowerShell — your bash-ism dies quietly

## Symptom

A workflow step that works on ubuntu-latest fails on windows-latest with baffling
errors: `&&` chains behave oddly, `export FOO=bar` does nothing, `2>/dev/null`
throws path errors, heredocs are syntax errors. Nothing in the step changed —
only the runner OS.

## Repro

```yaml
jobs:
  win:
    runs-on: windows-latest
    steps:
      - run: export MY_VAR=1 && echo "$MY_VAR" > /dev/null
      # windows-latest default shell is pwsh:
      # 'export' is not recognized / cannot find path 'C:\dev\null'
```

## Cause

On Windows runners the default `run:` shell is `pwsh` (and `shell: powershell`
selects 5.1 — a different runtime again; see the versions category). Every POSIX
idiom in the step body is suddenly PowerShell input. Coding agents make the same
mistake in reverse: they generate bash-flavored one-liners and hand them to a
Windows host whose remote shell is PowerShell. Both referenced commits are
production fixes for this class of failure — one migrating a Windows workflow to
explicit `pwsh` + encoding-safe cmdlets, one auto-translating POSIX null-device
redirects that agents kept emitting.

## Workaround

- Declare the shell per step explicitly: `shell: bash` (Git Bash exists on
  runners) or `shell: pwsh` — never rely on the default.
- Keep Windows steps PowerShell-native; do not paste POSIX one-liners.
- For agents: detect the target shell before generating commands, and load the
  powershell-landmines skill rules (rules 1-2, 7).


---


# adb without -s fails with "more than one device/emulator" as soon as a second device or emulator is attached

Applies: android
Seen on: android version-unrecorded · whiskerrs/whisker#906

## Symptom

A tool that runs plain `adb install`, `adb shell` or `adb reverse` works on a machine with
one phone and fails on a machine with a phone and an emulator, or two emulators:

```
adb: more than one device/emulator
```

whisker#906 hit it with a phone and an emulator connected and no way to pass a serial.

## Repro

Documented in the adb guide and reported in whisker#906 (not run here: no Android SDK on this
machine). With two entries in `adb devices`, run any device command without a target.

## Cause

adb needs exactly one target. With several attached and no `-s`, `-d`, `-e`, `-t` or
`ANDROID_SERIAL`, it refuses instead of guessing (adb guide, "Send commands to a specific
device").

## Workaround

Resolve the serial once (`adb devices`, or the emulator you started) and pass `-s <serial>` to
every adb call, or set `ANDROID_SERIAL` for the process; `-s` overrides it. `-d` and `-e` only
help when there is exactly one hardware device or one emulator. When several are attached
and none was chosen, list them and ask, rather than surfacing adb's raw error.


---


# an emulator's adb serial comes from its console port, not its AVD name, so emulator-5554 can be a different AVD than the one you started

Applies: android · env emulator
Seen on: android version-unrecorded · expo/expo-device-hub#551

## Symptom

A tool starts `emulator -avd Pixel_8 -port 5556`, waits for `emulator-5556` to come online and
then drives and finally stops it with `adb -s emulator-5556 ... emu kill`. On a host where
another tool also starts emulators, the serial that came online may belong to the other
tool's AVD. expo-device-hub#551 saw two tools pick console port 5556 six seconds apart: the
hub reported its AVD as booted although it never got a working console port, and could not
stop it later. A shutdown sent to that serial would reach whichever emulator holds the port
(the issue infers this from the code; it did not observe a wrong emulator killed).

## Repro

Reported in expo-device-hub#551 (not run here: no Android SDK on this machine):

```
emulator -avd A -port 5556 &       # tool 1
emulator -avd B -port 5556 &       # tool 2, seconds later; does not get the port
adb -s emulator-5556 emu avd name  # A: the serial tool 2 waits for is tool 1's emulator
```

## Cause

adb names an emulator after its console port (`emulator-5554`; the adb guide: "adb creates a
string to uniquely identify the device by its port number"). The emulator's `-port` sets the
console port and the adb port next to it, and the default is the first free pair from 5554.
The AVD name is not part of the serial, so "this serial came online" says nothing about which
AVD answers, and a port freed by one emulator can be taken by the next.

## Workaround

Ask the emulator which AVD it is before trusting a serial: `adb -s emulator-5556 emu avd name`
(the console's `avd name` command) must equal the AVD you started, both when you adopt the
serial and immediately before `emu kill`. Keep the emulator's process handle and port from
your own launch rather than picking the "first emulator" in `adb devices`. The check and the
kill are separate calls, so a small race remains (expo-device-hub#551 notes it); on a host
shared by several launchers, give each one its own port range. Run device-side teardown
(restoring an IME, pulling files) before `emu kill`, because the serial disappears with it.


---


# a derived AppContainer SID alone can fail process creation

## Symptom

OBSERVED: the commit reports CreateProcessW with SECURITY_CAPABILITIES failed with os error 2 after deriving a SID without registering a profile. GOAT surfaced helper_unavailable or a timeout. A Windows test is described as red before profile creation.

## Repro

INFERRED recipe, not run: on Windows with Rust and Windows API bindings derive a SID for a fresh AppContainer name with DeriveAppContainerSidFromAppContainerName. Set it in SECURITY_CAPABILITIES using PROC_THREAD_ATTRIBUTE_SECURITY_CAPABILITIES, and call CreateProcessW on a Windows executable with EXTENDED_STARTUPINFO_PRESENT and an environment including SystemRoot and LOCALAPPDATA. Record the result and GetLastError. Register a fresh profile using CreateAppContainerProfile, repeat with its SID and equivalent settings, close the process handles and delete the profile.

## Cause

Deriving a SID and registering a profile are distinct operations. The project attributes error 2 to using a SID without a registered profile in its launch configuration.

## Workaround

Create a unique AppContainer profile before launching, use its SID, and delete it after child processes exit. Handle creation and cleanup errors explicitly.

## Verification note

No Windows reproduction was run. The commit reports the failure; the standalone comparison is unverified. A later commit reports a separate environment failure. Windows and PowerShell versions were not recorded.


---


# A stale Aside sync timer and socket outlive their test file in a shared Bun isolate

## Symptom

A multi-file `bun test --isolate` batch on `windows-latest` intermittently
stalls or crashes after `tests/server/local-aside-sync-capability.test.ts`
starts its third listener. One attempt reached the 480-second process timeout
(job 107037821321); the next ended with:

```
panic(main thread): Segmentation fault at address 0x18
```

The panic occurred in job 107043425787. Every file passed alone, and the
multi-file batch also passed on another run. Treat the segmentation fault as a
Bun runtime bug triggered by leaked handles; no native stack was captured to
establish a deeper crash cause.

## Repro

Run the multi-file isolated test batch containing
`tests/server/local-aside-sync-capability.test.ts` on Bun 1.4.0 and
`windows-latest`. The observed failure was intermittent: the timeout and panic
occurred on consecutive attempts, while each file passed alone and another
batch run passed. Green run 35828289232 passed both Aside tests in a multi-file
isolate process, but its shards had been rebalanced, so it was not an exact
replay of the failing batch.

## Cause

Two ownership gaps let resources outlive the test file inside the shared Bun
process:

1. An `AbortSignal.timeout()` deadline for an Aside sync stayed armed after the
   sync succeeded.
2. The direct-local HTTP request settled before its destroyed socket emitted
   `close`. The socket and a timer could therefore remain active after the test
   file had finished.

The timeout and panic are two observed batch outcomes around that leaked
resource lifetime. The panic is attributed to Bun being triggered by leaked
handles, not to an inferred native stack or a proved internal crash path.

PR #5634 clears the deadline on every exit, keeps an absolute timer that bounds
request and socket teardown, settles exactly once if `close` never arrives or
`destroy()` throws, and awaits `server.stop(true)` during teardown.

## Workaround

Make the request own its deadline and teardown. Clear the deadline on every
exit; use one absolute bound for both the request and socket shutdown; make
settlement idempotent across response, error, timeout, and close events; and
await `server.stop(true)` before the test file completes.

Unsafe workarounds:

- Raising the 480-second batch timeout lets leaked resources remain alive even
  longer and hides the ownership defect.
- Running the test file alone avoids the shared-process boundary that exposed
  the leak; it does not close the resources on success.
- Reordering files only changes when the leak is exposed.


---


# An unreferenced Bun timer can leave a Windows drain waiting until the CI job times out

## Symptom

OBSERVED: OpenCodex commit 797dec1a reports that an unreferenced timeout did not wake a pending stream read on Bun for Windows; the silent inspection drain hung CI until its 20-minute job cancellation. In another shutdown drain, commit 1ed2d704 reports tests passed but the isolate process never exited; its explanation identifies an unreferenced kill-grace timer. Commit bb4c4a4f describes a Windows suite hanging until the runner timeout in the same shell-drain path.

The sources report these incidents and their authors' diagnosis, but do not establish a Bun version or an independently isolated runtime defect. They do not establish that every unreferenced timer hangs.

## Repro

The incidents above were observed in Windows CI; this standalone sketch is INFERRED and has not been verified on the affected runtime. Save it as `drain.js` and run `bun drain.js` on Windows, then repeat with `unref()` removed. Run each under an external watchdog, since the affected outcome can hang. Record the Bun version and process exit as well as the output.

```js
const reader = new ReadableStream({ start() {} }).getReader();
const timer = setTimeout(() => {
  console.log("deadline fired");
  void reader.cancel();
}, 1000);
timer.unref(); // remove for the control
console.log("waiting for silent stream");
await reader.read();
console.log("drain ended");
```

The referenced control should fire the deadline and settle the read. An unreferenced timer does not itself keep the event loop alive, so early process exit is also possible; the exact handle and test-isolate state behind the reported hang is not captured in this sketch. Failure to reproduce it does not disprove the CI incident.

## Cause

INFERRED from the commit messages and changes: the drain relies on a timeout as its completion path while waiting for a child close or a silent stream. The authors report that in their Bun/Windows shutdown state the unreferenced timer did not run, leaving the pending drain unresolved. An awaited promise alone is not a reliable timer reference. The commits do not trace the underlying event-loop implementation or establish whether this behavior occurs on other platforms.

## Workaround

Keep a deadline referenced when an active operation depends on it, and clear it when the operation finishes early. OpenCodex removed `unref` from both its kill-grace and post-cancel inspection timers; the former clears the timer when the shell closes and the latter cancels the reader when the deadline fires. Keep the deadline bounded so it cannot hold a healthy process open indefinitely. This addresses a completion timer that did not fire, whereas `test-budget-sized-from-local-timing` concerns a deadline that was too short for slow hosted work.

## Verification note

The hangs were observed in OpenCodex's Windows CI and are reported in the cited commits; no pre-fix CI log is linked here, and the standalone sketch has not been run on Windows. Bun versions are not recorded in the commits.


---


# VAR=value cmd is not cmd.exe syntax — npm scripts break on Windows

## Symptom

A package.json script like `"test": "NODE_ENV=test node run.js"` works for
every contributor — until the first Windows contributor runs it:
'NODE_ENV' is not recognized as an internal or external command.

## Repro

```
# cmd.exe (npm's default script shell on Windows):
NODE_ENV=test node run.js
# 'NODE_ENV' is not recognized as an internal or external command
```

## Cause

VAR=value cmd is POSIX per-command environment syntax. cmd.exe has no such
form — it tries to execute the literal token NODE_ENV=test as a program. npm
runs scripts through cmd.exe on Windows, so the POSIX prefix silently
platform-locks the script.

## Workaround

- Route env-setting through a tiny Node wrapper (the referenced
  run-with-env.mjs pattern) or cross-env.
- Or set variables inside the Node process; keep package.json scripts
  shell-neutral.


---


# A hidden console can fail to initialize under restrictive process limits

## Symptom

OBSERVED: the GOAT commit reports that its sandboxed console cell died before its first protocol frame with `STATUS_DLL_INIT_FAILED` (`0xC0000142`) when launched with `CREATE_NO_WINDOW`. The commit attributes this to conhost being refused under a one-process job limit and a no-child-process policy. It does not identify the Windows build or isolate which restriction was decisive.

## Repro

A proposed standalone Win32 experiment, not the recorded GOAT run: using C# P/Invoke or a Rust Win32 program, create an anonymous job with `JOB_OBJECT_LIMIT_ACTIVE_PROCESS` and `ActiveProcessLimit = 1`, no breakaway permission, and launch a console-subsystem test executable with `CREATE_SUSPENDED | CREATE_NO_WINDOW | EXTENDED_STARTUPINFO_PRESENT`. Set `PROC_THREAD_ATTRIBUTE_CHILD_PROCESS_POLICY` to `PROCESS_CREATION_CHILD_PROCESS_RESTRICTED`, give it inheritable stdin and stdout pipes via `STARTF_USESTDHANDLES`, assign it to the job before resuming, and wait for its exit. Have the test executable write a marker to stdout as its first action. Record the exit code and marker. Run a control with a fresh job and `DETACHED_PROCESS` in place of `CREATE_NO_WINDOW`; keep all other settings identical. Check all Win32 return values and close process, thread, pipe and job handles. Existing parent-job restrictions and Windows version may affect the result.

This sketch omits GOAT's other sandbox restrictions; it has not established that these two restrictions alone reproduce the failure.

## Cause

The source attributes the failure to the hidden console still needing `conhost.exe`, which its job and child-process limits disallow. That is the commit's diagnosis, not an independently isolated causal measurement. `CREATE_NO_WINDOW` hides a console; it does not mean the process has no console. This differs from a detached process causing visible console windows in its descendants.

## Workaround

For a console executable that can operate without a console, GOAT switches to `DETACHED_PROCESS` and supplies its standard handles through pipes, retaining the sandbox restrictions. Verify the program actually runs without a console and check its output or a readiness signal. Descendant console programs may allocate visible consoles unless separately handled; some programs themselves behave differently when detached.

## Verification note

No Windows reproduction was run for this draft; the experiment and the isolated roles of the restrictions remain unverified. The version field is a corpus convention; the report does not specify a PowerShell version.


---


# A slow Windows process launch can stall the Node event loop

## Symptom

OBSERVED in the source: the author states that Windows process creation runs on the calling thread and that antivirus or a busy disk can hold it for seconds. The integration test checks that a child launched through the worker has no `ProcessWrap` on the server thread. It does not measure a stall or establish that Windows was used for the test, whose platform is injected.

## Repro

Run it from a new empty temporary folder, so nothing existing can be overwritten:

```powershell
$ErrorActionPreference = 'Stop'
Set-Location (New-Item -ItemType Directory (Join-Path $env:TEMP ('fpx-' + [guid]::NewGuid().ToString('N'))))
```

This is a diagnostic sketch, not a guaranteed reproduction. On Windows with Node, save the following as `spawn-timing.js` and run `node spawn-timing.js`:

```js
const { spawn } = require('node:child_process');
let last = performance.now();
const timer = setInterval(() => {
  const now = performance.now();
  console.log('timer gap ms', Math.round(now - last));
  last = now;
}, 100);
let count = 0;
function launch() {
  const start = performance.now();
  const child = spawn(process.execPath, ['-e', ''], { stdio: 'ignore' });
  console.log('spawn return ms', Math.round(performance.now() - start));
  child.on('error', console.error);
  if (++count < 30) setTimeout(launch, 50);
  else setTimeout(() => clearInterval(timer), 500);
}
launch();
```

Compare timer gaps and spawn return times on the affected system with a worker-thread implementation. A long gap by itself does not identify the cause; the slow launch conditions may not occur during this run.

## Cause

INFERRED from the source comment and the worker-based change: asynchronous child lifetime and output do not imply that the process creation call returns immediately. If a call on the event-loop thread is slow, callbacks on that thread wait until it returns. Other platforms can also stall process launch; the cited change does not establish that this is Windows-exclusive or that antivirus caused any particular incident.

## Workaround

Move process creation to a Node worker thread and relay child lifecycle, streams, errors and termination to the main thread. Bound worker capacity and handle shutdown and spawn errors explicitly. GOAT's implementation also serializes Windows worker spawns to address inheritable-handle races; moving the call alone does not settle those lifecycle and concurrency details.

## Verification note

No Windows reproduction or timing was run in this drafting round. The cited source asserts the mechanism; the test checks handle ownership, not responsiveness under a slow CreateProcess call.


---


# a detached background process has no console, so every console program it starts opens its own empty Windows Terminal window

## Symptom

A desktop app starts its background server, and from then on empty Windows Terminal
windows keep appearing: a handful at startup, then more every 10 to 30 seconds. They
are blank or transparent, and no log mentions them. Closing them changes nothing,
because new ones follow. Their rhythm matches the server's background polling (git
status, CLI version checks), not anything the user did.

What GOAT 2 saw (OBSERVED):

- PC1 (Windows 11, build 26200): the owner reported 8 to 10 empty Terminal windows at
  startup and more as polling ran.
- A Windows 11 scratch host on the unpatched build (`48779df28a`): over project
  creation, git status, provider refresh, thread creation, an embedded terminal and
  three idle minutes, a desktop-wide sampler counted 22 newly visible top-level
  terminal windows. The same workload on the patched build counted 0.
- Devin's clean Windows Server 2022 (build 20348) ran the patched build hidden for
  120 seconds, polling every ~125 ms with screenshots at 30 and 90 seconds, and saw
  no console or Terminal window. That run started no provider CLI.

## Repro

Built from the mechanism below. The measured runs above used GOAT's Rust server,
not this script.

```js
// launcher.js: the "desktop app" starts its server detached
const { spawn } = require("node:child_process");
spawn(process.execPath, ["server.js"], {
  detached: true,      // DETACHED_PROCESS | CREATE_NEW_PROCESS_GROUP
  windowsHide: true,   // CREATE_NO_WINDOW, ignored next to DETACHED_PROCESS
  stdio: "ignore",
}).unref();

// server.js: the server polls git like any IDE backend
const { execFile } = require("node:child_process");
setInterval(() => execFile("git", ["status"]), 10_000);   // no windowsHide
```

With Windows Terminal as the default terminal application, each `git status` opens
a new empty Terminal window. Add `windowsHide: true` to the `execFile` call and the
windows stop.

## Cause

Three documented behaviors line up.

1. In libuv, Node's `detached: true` becomes `DETACHED_PROCESS | CREATE_NEW_PROCESS_GROUP`,
   and `windowsHide: true` adds `CREATE_NO_WINDOW` only when no stdio handle is
   inherited (`src/win/process.c`). Microsoft's process creation flags page says
   `CREATE_NO_WINDOW` "is ignored if ... it is used with either CREATE_NEW_CONSOLE or
   DETACHED_PROCESS". The detached child therefore has no console at all, hidden or
   otherwise.
2. A console program (git.exe, cmd.exe, powershell.exe, most CLIs) started by a
   process without a console, and without `CREATE_NO_WINDOW` or `DETACHED_PROCESS`,
   gets a new console of its own ("Creation of a Console").
3. On Windows 11 the default terminal application can be Windows Terminal, which then
   shows each new console as a Terminal window. The child's output goes to pipes, so
   the window stays empty.

The detached process is invisible, but it has no console to pass on, so every console
child it starts allocates a new one. A child started with `CREATE_NO_WINDOW` instead
gets a console without a window, and its own console children inherit that hidden
console (the `NoConsoleWindow` comment in GOAT's `spawn_guard.rs`). The fix therefore
belongs on the children.

INFERRED: with the classic console host as the default terminal, the same children
would show conhost windows. GOAT observed only Terminal windows.

## Workaround

Start every console child of a process that has no console with `CREATE_NO_WINDOW`:

```rust
const CREATE_NO_WINDOW: u32 = 0x0800_0000;
#[cfg(windows)]
std::os::windows::process::CommandExt::creation_flags(&mut cmd, CREATE_NO_WINDOW | extra);
```

`creation_flags` replaces any flags set before, so a site that also needs
`CREATE_NEW_PROCESS_GROUP` or `CREATE_BREAKAWAY_FROM_JOB` must pass them in the same
call. GOAT 2 wraps this in a `NoConsoleWindow` trait for `std` and `tokio` commands
(PR #4136) and adds a source ratchet (`windows-visible-child`, 0 allowed) so that a
new bare `Command::new` cannot bring the windows back.

In Node, pass `windowsHide: true` to every spawn and exec in the background process
and keep stdio piped or ignored, because libuv drops `CREATE_NO_WINDOW` when any
stdio handle is inherited.

If you control how the background process itself starts, do not detach it to hide
it. `detached: false` with `windowsHide: true` gives it a hidden console that its
console children inherit; a GUI-subsystem launcher is the other route. Both are
INFERRED from the flag semantics: GOAT 2 kept the detached start
(`hostSupervisor.ts`) and fixed every child instead.

`DETACHED_PROCESS` hides only the first process, and every console program below it
gets a window of its own.

---

`windowstyle-hidden-vs-windowshide` is the single-flash version of this mechanism:
one console program started from a GUI parent. Here the parent hides itself
correctly, and the windows come from its children.


---


# Execution policy blocks your downloaded installer

## Symptom

A user downloads `install.ps1` and runs it. Windows PowerShell refuses:
"running scripts is disabled on this system" (PSSecurityException,
UnauthorizedAccess). The same content pasted into the terminal runs fine —
confusing everyone.

## Repro

```powershell
# Default Windows PowerShell policy is Restricted (client SKUs):
powershell -File .\install.ps1
# File ... cannot be loaded because running scripts is disabled on this system.
```

## Cause

Execution policy gates SCRIPT FILES, not commands: `-File` and `.ps1` dispatch
are blocked under Restricted/AllSigned (and unsigned downloads under
RemoteSigned via Mark-of-the-Web), while in-memory text execution is not. That
asymmetry is why installer one-liners are `irm URL | iex` — piping text into
the session bypasses file policy. It is a distribution constraint, not slop.

## Workaround

- Distribute the documented entrypoint as `irm <url> | iex` (and then follow
  irm-iex-kills-host: the script must `throw`, never `exit`).
- For local runs, `powershell -ExecutionPolicy Bypass -File install.ps1`
  scopes the override to one process — do not change machine policy.
- CI runners set Bypass for `shell: powershell/pwsh` already; this trap bites
  end-user machines, not Actions.


---


# with two simulators booted, simctl's "booted" device is whichever one simctl picks, not the one your script booted

Applies: ios · env simulator
Seen on: ios 26.0 arm64 simulator · first-party probe 2026-12-08

## Symptom

A script boots an iPhone simulator and then installs, launches, screenshots or sets
environment through `xcrun simctl <subcommand> booted ...`. Everything exits 0, but the
work lands on a different simulator that another job, a developer, or an earlier step left
running. Nothing in the output says which device was used.

## Repro

OBSERVED on Xcode 27.0, macOS 27.0, iOS 26.0 simulator runtime (2026-12-08). Boot an
iPhone simulator, then an iPad simulator, then ask "booted" who it is:

```
xcrun simctl boot <iphone-udid>
xcrun simctl boot <ipad-udid>
xcrun simctl getenv booted SIMULATOR_DEVICE_NAME   # four calls in a row
iPad Pro 13-inch (M5)
```

All four calls answered with the iPad, the device booted second, even though the script's
"own" simulator was the iPhone. `xcrun simctl io booted screenshot` wrote an iPad-sized
(2064x2752) image in the same run.

## Cause

`booted` is an alias, not a handle. `xcrun simctl help` says so: "If multiple devices are
booted when the 'booted' device is selected, simctl will choose one of them." Which one is
not specified, so the result depends on what else is running on the host.

## Workaround

Capture the UDID when you create or boot the simulator and pass it to every later
command (`xcrun simctl list devices -j` gives it). Treat `booted` as a convenience for an
interactive shell only. On a shared CI host, give each concurrent job its own simulator
(rules_apple#3026 moved to a per-job pool for this reason) instead of one shared name.


---


# kill -9 on a wedged Windows test run leaves a held fixture directory; the next run reports 22 failures in a file that is green on a clean tree

## Symptom

A full-suite shard on a self-hosted Windows box wedges; you `kill -9` it and move on. The
NEXT run — different runtime, different branch, nothing in common with the killed one except
the machine — fails 22 of 22 cases in `tests/oauth-store-multi.test.ts`, all from the
`beforeEach`:

```
error: EPERM: operation not permitted, rm 'C:\ocxwin\repo\tests\.tmp-oauth-store-multi-test'
      at removeTreeWithRetry (tests/helpers/remove-tree.ts:28:83)
      at tests/oauth-store-multi.test.ts:44          (beforeEach)
(fail) multi-account auth store > legacy single-credential auth.json ... [5274.25ms]
```

Every case takes ~5.2 s — the retry helper's full 50 × 50 ms budget. The symptom matches an
existing corpus case (`async-child-holds-dir-after-stop`: a fire-and-forget `icacls.exe` holds
the directory) precisely enough that it was diagnosed as that, planned as an 18-file migration,
and passed three audit rounds before anyone ran the falsification probe.

## Repro

```bash
# 1. start a long suite run on the box
bun test --isolate tests --shard=3/4 &
# 2. wait until a fixture directory exists under tests/.tmp-*, then kill the run hard
kill -9 <bun pid>
# 3. run any file that uses that fixture path
bun test --isolate tests/oauth-store-multi.test.ts     # → 22 fail, EPERM in beforeEach
# 4. remove the debris by hand and rerun
rm -rf tests/.tmp-oauth-store-multi-test
bun test --isolate tests/oauth-store-multi.test.ts     # → 22 pass, 1.4 s
```

Recreating the debris WITHOUT a killed run behind it also passes, so the directory itself is
not the problem; something the killed run left alive was holding it.

## Cause

`kill -9` on the parent Bun process does not kill what it spawned (`kill-hits-one-pid-or-the-whole-tree`).
Whatever survived kept a handle on the fixture directory, and Windows' mandatory locking then
refused every later delete until that holder went away. The exact holder was never identified
because the directory was deleted before a handle-owner snapshot was taken — and Windows closes
a process's handles at exit, so "the dead process still holds it" is NOT a valid explanation
even though it is the intuitive one.

What made this expensive was not the lock but the diagnosis. The failure had the exact shape
of a documented mechanism, so it was classified instead of measured: the `icacls` code path was
verified REACHABLE and that was taken as proof it was REACHED. A preload that stubbed both
`icacls` runners and logged every invocation showed 22 failures and zero invocations — the
mechanism never ran.

## Workaround

Before any measurement a conclusion will depend on:

```bash
cd <checkout>
ls -d tests/.tmp-* 2>/dev/null        # fixture debris from a previous run? remove it
ps | grep bun                         # survivors from a killed run? kill them first
```

When a held-directory failure appears, take the handle-owner snapshot BEFORE deleting anything
(`handle.exe <path>`, `openfiles /query`, or Resource Monitor); once the directory is gone the
question cannot be answered.

And when a symptom matches a corpus case exactly: write the falsification condition into the
plan before implementing, and run it first. Here that was "stub the runner and count
invocations" — one two-minute probe against roughly three hours of planning built on the wrong
answer. A corpus match is a hypothesis with a good prior, not a diagnosis.


---


# Node watch messages can collide with Windows node-pty helper IPC

## Symptom

OBSERVED: the cited commit is titled "prevent Windows PTY helper crashes in watch mode". Its patch for node-pty 1.2.0-beta.15 says Node watch mode sends messages through helper IPC. It does not record a stack trace, Node version, or a standalone triggering workload.

## Repro

Candidate experiment on Windows: install node-pty 1.2.0-beta.15 in a scratch Node project, start a script that creates a PowerShell PTY using `node --watch`, and exercise the application's Windows console process-list queries. Compare with the same script run without `--watch`, recording helper messages and errors. The patch identifies both the output worker and the forked console-list helper; the exact workload that triggers the crash is not established by this commit, so this is an investigation sketch rather than a confirmed reproducer.

## Cause

OBSERVED: the patch says watch mode reports dependencies through worker messages and sends its own messages over the helper's IPC channel. It changes the Windows ConPTY output worker and console-list fork to omit `WATCH_REPORT_DEPENDENCIES` from their environment and use empty `execArgv`, and checks that `consoleProcessList` is an array before accepting a response. INFERRED: the helper protocol and watch reporting can be confused when they share a channel; the diff alone does not identify which message caused a particular crash.

## Workaround

For affected versions, isolate protocol helpers from inherited watch configuration and validate message shape before acting. The cited project patches both helper creation sites; `execArgv: []` also removes other inherited Node flags, so check whether those flags are required. Test the version in use before applying a version-specific patch.

## Verification note

No Windows reproduction was run this round. The commit describes the failure and mitigation but does not establish a minimal standalone reproducer or the affected Node versions.


---


# your npm script is a bash one-liner everywhere and a literal filename on Windows, so the release silently ships without its Windows artifact

## Symptom

A `package.json` script that has worked for years fails only on the Windows leg of
a release matrix, and the error names a file nobody wrote:

```
PYTHON: cannot open file D:\a\proj\proj\=$(bash ../scripts/pick-python.sh)
```

The path is your command substitution, verbatim, treated as a filename. Because
the macOS and Linux legs still pass, the release itself reports success and only
the Windows artifact goes missing — sometimes for several versions before anyone
notices.

## Repro

```json
{ "scripts": { "build": "node $(node -p \"'app.js'\")" } }
```

```
PS> npm run build
Error: Cannot find module 'D:\proj\$(node'
```

```
$ npm run build     # macOS / Linux — runs app.js
```

The substitution is neither expanded nor rejected: its literal text becomes an
argument. That is what makes the real-world version confusing, because the
complaint comes from whatever program received the text:

```
PYTHON: cannot open file D:\a\proj\proj\electron\=$(bash ../scripts/pick-python.sh)
```

There `PYTHON="$(bash ...)"` was meant as an environment prefix. Nothing expanded,
so `PYTHON` resolved through PATHEXT to `python.exe` and the remainder of the line
arrived as a filename to open.

## Cause

npm does not run scripts in a shell of your choosing. On POSIX it uses `/bin/sh`;
on Windows it uses cmd.exe. POSIX shell features you use without thinking are
simply absent there:

- `$(...)` command substitution — not expanded, passed through as text.
- single quotes as a quoting mechanism — cmd.exe treats them as literal characters.
- `VAR=value cmd` inline environment prefixes — that one has its own case,
  `cmd-posix-env-prefix`. It compounds with this one: a prefix whose value is a
  substitution fails on both counts at once, which is exactly the release-lane
  failure above.

Which interpreter you get is npm's `script-shell` config, and its Windows default
is cmd.exe specifically — not `%ComSpec%`. Repointing ComSpec at PowerShell does
not change `npm run`; only `script-shell` does. Node's own `shell: true` is the
one that follows ComSpec, which is a different trap in the same neighborhood.

What makes this a release-killer rather than an annoyance is where it lands. The
failing script is usually a per-platform `dist:win` entry that only executes on
the Windows runner, so it cannot fail during local development or in a pull
request that builds one OS.

## Workaround

Move logic out of the script string and into a file the runtime can execute
directly:

```json
{ "scripts": { "build": "node scripts/build.mjs" } }
```

Compute environment variables inside that program rather than prefixing them in
the script line. When a script genuinely must be shell, name the shell explicitly
(`"build": "bash scripts/build.sh"`) and accept the Git-Bash dependency, or set
`script-shell` in `.npmrc` — but note that changes it for every script and every
contributor.

A contract test that walks `scripts` and rejects `$(`, `&&` chains with inline
env, and single-quoted arguments costs ten lines and catches the next one at PR
time instead of release time.

---

`cmd-posix-env-prefix` covers the inline `VAR=value` prefix specifically.
`actions-default-shell` covers the CI runner's default shell. This case is the
package-manager layer between them: the script string you wrote is handed to a
different interpreter based on the host, and `npm run` never says so.


---


# A background server started over Windows OpenSSH may not survive the session

## Symptom

A server launched in an SSH session can disappear when the session ends, despite a detached spawn. **OBSERVED:** GOAT's source says "neither `nohup` nor a detached Node spawn outlives the session" and its commit says the Windows server was started outside the SSH job via WMI. The source gives no exit log, version, or independent measurement.

## Repro

**INFERRED probe:** On a Windows OpenSSH server with Node installed, create a new folder for the probe on the server, writable by the SSH account (for example `$d = New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-sshjob-" + [guid]::NewGuid().ToString("N")))`), and save this as `launch.js` in it. It writes one PID file per run, named after the launcher's own PID:

```js
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const child = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'],
  { detached: true, stdio: 'ignore' });
fs.writeFileSync(path.join(__dirname, 'child-' + process.pid + '.pid'), String(child.pid), { flag: 'wx' });
child.unref();
```

From a separate client run `ssh host 'node "C:/path/to/folder/launch.js"'` with the folder written in forward slashes and quoted for the server's shell (disconnect if the session stays open), then run `node "<folder>\launch.js"` once locally on the server for comparison. Reconnect and check every PID file: `Get-ChildItem <folder> -Filter child-*.pid | ForEach-Object { Get-Process -Id (Get-Content $_) -ErrorAction SilentlyContinue }`. Stop each surviving test child with `Stop-Process -Id <pid>` after confirming its command line is the probe's `node -e`, then delete the folder. Session policy, server version, timing, and SSH shell can change the outcome.

## Cause

**OBSERVED:** the source attributes the lifetime to a Windows OpenSSH session job and says `Win32_Process.Create` creates the process outside it. **INFERRED:** detaching a Node child does not necessarily remove it from job membership; lifetime must be checked independently of whether it inherited standard streams. The evidence does not establish exactly when every OpenSSH version closes its job or kills members.

## Workaround

For a persistent service, use a separately managed service or scheduled task with appropriate permissions and explicit ownership. GOAT uses WMI `Win32_Process.Create` on the remote host, checks its return value, and discovers the child's PID. Validate its identity and lifetime, control its access and output, and account for WMI permissions and command-line quoting; this is not a universal guarantee for every job policy.

## Verification note

No Windows reproduction was run this round. The source comment is a project report, not a captured failure transcript. The proposed Node probe and its exact behavior remain unverified; the incident does not specify PowerShell or OpenSSH versions.


---


# A cold PowerShell module discovery can exhaust an ACL inspection timeout

## Symptom

OBSERVED: the OpenCodex source comment reports that its pairing CLI timed out at
30 seconds on hosted Windows runners. It attributes the delay to Windows
PowerShell 5.1 resolving `Get-Acl` with a fresh or redirected `LOCALAPPDATA`,
which it says caused a module analysis cache rebuild and scan of module paths.
The comment is the report; it is not a recorded timing trace isolating discovery.
The test added in the same commit checks script contents, not execution time.

## Repro

On Windows with Node installed, save this as `probe.js` and run `node probe.js`.
It uses a fresh temporary `LOCALAPPDATA` for both new Windows PowerShell 5.1
processes and times the ACL command. Run on a machine with a populated
`PSModulePath`; cold discovery cost depends on the machine and modules. A timeout
or a faster second run is not guaranteed, and the reported 30-second incident
used the application's workload rather than this probe.

```js
const { spawnSync } = require('node:child_process');
const { mkdtempSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const local = mkdtempSync(join(tmpdir(), 'ps-acl-cache-'));
const exe = join(process.env.SystemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
try {
  for (const run of ['first', 'second']) {
    const start = Date.now();
    const result = spawnSync(exe, ['-NoProfile', '-NonInteractive', '-Command',
      'Get-Acl -LiteralPath $env:SystemRoot | Out-Null'],
      { env: { ...process.env, LOCALAPPDATA: local }, timeout: 30000, encoding: 'utf8' });
    console.log(run, Date.now() - start, 'ms', 'status:', result.status,
      'error:', result.error?.message, 'stderr:', result.stderr);
  }
} finally { rmSync(local, { recursive: true, force: true }); }
```

The elapsed time includes process startup and the ACL operation; compare it with
an instrumented control before attributing a slow run to discovery. The probe
does not establish that a particular cache was rebuilt.

## Cause

INFERRED from the incident report: an otherwise ordinary ACL read can incur
module command discovery before doing its useful work, and a fixed process
budget includes that delay. Redirecting a profile cache and a large or slow
module inventory can make first-use behavior differ from a warm invocation.
The commit does not provide a trace proving how much time was spent in cache
rebuilding, so neither a universal 30-second cost nor a guaranteed cold/warm
ratio follows from it.

## Workaround

For this specific ACL inspection on Windows PowerShell 5.1, the change reads
owner, group and access sections directly using .NET instead of resolving
`Get-Acl`:

```powershell
$sections = [System.Security.AccessControl.AccessControlSections]'Owner,Group,Access'
$acl = [System.Security.AccessControl.DirectorySecurity]::new($env:SystemRoot, $sections)
$acl.GetSecurityDescriptorBinaryForm()
```

Use `FileSecurity` for a file and `DirectorySecurity` for a directory, and
preserve the application's ACL policy and error handling. Where cmdlets are
needed, measure cold execution on the target runner and allow a realistic
bounded deadline; distinguish the inner process deadline from an outer test
timeout.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# PowerShell Direct launches a GUI outside the signed-in desktop

## Symptom

OBSERVED: the commit message for show-me-the-env's Windows measurement says PowerShell Direct had no window station and WebView2 refused to create the Tauri window with `0x80070578`. The code moved the measurement to an interactive scheduled task. The commit does not report the guest Windows build or a successful post-fix measurement.

## Repro

The reported failure used a Tauri/WebView2 application. The following stock-Windows experiment illustrates the session boundary; it was not the reported run. It requires a Hyper-V host, a running Windows guest with PowerShell Direct available, and a user signed in at the guest console. Use that same guest user for the credential.

On the host, in Windows PowerShell:

```powershell
$credential = Get-Credential  # guest account already signed in at the console
$s = New-PSSession -VMName 'GuestName' -Credential $credential
Invoke-Command -Session $s -ScriptBlock {
    $p = Start-Process notepad.exe -PassThru
    "Direct process id=$($p.Id), session=$($p.SessionId)"
}
# Inspect the guest's signed-in desktop: the Direct-launched window is not there.
```

On the guest's signed-in desktop, open PowerShell and run:

```powershell
$p = Start-Process notepad.exe -PassThru
"Desktop process id=$($p.Id), session=$($p.SessionId)"
```

Compare the session IDs and visibility. Close the guest desktop Notepad normally; stop the Direct-launched process using its recorded PID in the remote session, then `Remove-PSSession $s` on the host. This visibility experiment does not reproduce WebView2's error code.

## Cause

INFERRED from the commit's account: PowerShell Direct executes in a separate remote logon context, not the already signed-in user's desktop. A GUI started by that session cannot be assumed to appear on the console user's desktop; a GUI framework requiring that interactive environment may fail. This is distinct from a console window being allocated or hidden.

## Workaround

Arrange for the GUI workload to run as the already signed-in guest user in an interactive Task Scheduler session. The source creates an interactive task with `schtasks /Create ... /IT`, starts it, waits for a separately written exit file and reads the log. `/IT` requires the task's configured user to be logged on; creating and starting a task alone do not prove that the GUI workload succeeded. Use a unique task name, collect its result, and remove the task after the run. A noninteractive automation environment without a signed-in user needs a different supported GUI-test setup.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# a logon scheduled task that starts a console program gets a console window, and the manifest fix works only on Windows 11 24H2 and later

## Symptom

A background server is installed as a per-user scheduled task: logon trigger, runs
as the signed-in user in that user's session (`LogonType` InteractiveToken), action
pointing straight at the server's exe. The server is an ordinary console program, as
Rust, Go and Node binaries are by default. At logon a console window opens for it.
If the user closes that window, the server goes down with it, because closing a
console ends the processes attached to it.

GOAT 2 runs its host this way (`\GOAT 2\goat2-host`). The owner reported visible
terminal windows at startup; that report did not separate the host's own console
from the child windows in `detached-child-console-windows`. What was measured after
the fix (OBSERVED, Windows 11): a legacy registration started the patched host, kept
the same host PID for three minutes and opened zero new terminal windows, and the
Windows SDK manifest tool confirmed the console policy embedded in the built binary.
NOT RUN: observation on Windows before 24H2.

## Repro

Built from the mechanism; GOAT registers its task from XML, not with these cmdlets.

```powershell
$a = New-ScheduledTaskAction -Execute "C:\tools\server.exe"     # console-subsystem exe
$t = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
$p = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive
Register-ScheduledTask -TaskName demo-console-host -Action $a -Trigger $t -Principal $p
Start-ScheduledTask -TaskName demo-console-host
# a console window opens for server.exe in the user's session
```

## Cause

Task Scheduler starts the action in the user's session the way Explorer would. A
console-subsystem image whose creator passes no console gets a new console at process
creation, before its `main` runs ("Creation of a Console"), so nothing the program
does later can prevent the window from appearing at least briefly.

Windows 11 24H2 (build 26100) added a manifest setting, `consoleAllocationPolicy`
`detached`, under which Windows gives a console program no console unless it asks for
one. Older Windows ignores the setting, so a binary carrying it still gets a console
there.

## Workaround

1. Embed the policy in the exe's manifest (GOAT: `crates/goat2-host/windows.manifest`):

   ```xml
   <consoleAllocationPolicy xmlns="http://schemas.microsoft.com/SMI/2024/WindowsSettings">detached</consoleAllocationPolicy>
   ```

2. For Windows before 24H2, detach early: if `GetConsoleProcessList` shows the
   process alone on its console, call `FreeConsole` and point the standard handles at
   `NUL` (GOAT: `service_console.rs`). The window still appears until that code runs;
   GOAT records this remaining flash as a P1 backlog item (INFERRED, not observed).
3. The complete fix for older Windows is a GUI-subsystem launcher as the task's
   action. It starts the console server with `CREATE_NO_WINDOW`, waits for it and
   returns its exit code, so no console is ever allocated for the entry point.

Account for the launcher's PID. Task Scheduler reports the launcher, not the server,
as the running task's process, so anything that authenticates the server by that PID
must follow it. GOAT tried `conhost.exe --headless` as a wrapper: the scheduler
reported the wrapper's PID, which broke the host's stop, update and rollback checks,
and an editor-shim experiment through the wrapper lost a quoted filename (OBSERVED).
GOAT kept the direct action and the manifest for now.


---


# A scheduled task stays queued when the machine is on battery power

## Symptom

An unattended task is registered and a start is requested, but no output appears.
The task remains Queued instead of running. This can happen inside a VM even when
the guest has no physical battery.

OBSERVED: the show-me-the-env commit `4b47416042` says its migration runner
never started and stayed queued when Hyper-V passed the unplugged host laptop's
battery state to the guest. Commit `bc9beaafb2` reports a fresh guest restore on
an unplugged host: a default task stayed Queued, while the same task with battery
start allowed ran; rebooting and logging on again did not fix the default task.
These are commit reports, not an independent reproduction for this draft.

## Repro

On a Windows laptop with a battery, unplug AC. In an interactive PowerShell
session, register a temporary task with default settings and request a start:

```powershell
$name = 'BatteryDemo-' + [guid]::NewGuid().ToString('N')
$out = Join-Path $env:TEMP ($name + '.txt')
$a = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument "-NoProfile -Command Set-Content -LiteralPath '$out' -Value ran"
Register-ScheduledTask -TaskName $name -Action $a -Settings (New-ScheduledTaskSettingsSet)
Start-ScheduledTask -TaskName $name
Get-ScheduledTask -TaskName $name | Select-Object State
Test-Path $out
# Compare: replace the settings with those in Workaround, then start again.
# Clean up after the comparison:
# Unregister-ScheduledTask -TaskName $name -Confirm:$false
# Remove-Item -LiteralPath $out -ErrorAction SilentlyContinue
```

The stock-cmdlet sketch is derived from the reported guest experiment; it was not
run independently here. Check battery state and task conditions if the result
differs. The queued state is an observation from the cited guest experiment,
not a promise about every configuration.

## Cause

Task Scheduler's default battery condition disallows starting on batteries. A
separate condition can stop an already running task when the machine switches to
battery. A successful request to start is therefore not proof the action ran.
The cited guest saw the host's battery state; the host's power source mattered to
the scheduled task in the guest.

INFERRED: an automation harness that waits for an output file can appear hung
without an error from its action, because that action has not started.

The ima2-gen service template explicitly disables both battery restrictions and
sets `ExecutionTimeLimit` to `PT0S`. Its comment says the default 72-hour limit
would terminate the server. That is a distinct time-limit setting; the commit
shows preventive configuration, not an observed 72-hour termination.

## Workaround

When running on battery is appropriate, explicitly configure both start and
continuation conditions and apply the settings to the task:

```powershell
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries
Set-ScheduledTask -TaskName $name -Settings $settings
Start-ScheduledTask -TaskName $name
Get-ScheduledTask -TaskName $name | Select-Object State
```

For XML registration, the cited service sets `DisallowStartIfOnBatteries` and
`StopIfGoingOnBatteries` to `false`. Choose the execution time limit separately
for long-running workloads. Verify task state and output rather than treating the
start request as proof of execution.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# CREATE_BREAKAWAY_FROM_JOB fails with access denied under Task Scheduler, and dropping it keeps the task running

## Symptom

A service that runs as a Windows Scheduled Task starts a detached helper (here a self-updater that must outlive the service's stop and restart) with `CreateProcessW` and `CREATE_NEW_PROCESS_GROUP | CREATE_BREAKAWAY_FROM_JOB` (`0x0100_0000`). The call fails before the child exists:

```
could not start the server update: Access is denied. (os error 5)
could not start the server update: 액세스가 거부되었습니다. (os error 5)
```

**OBSERVED:** the cited source sets the flag unconditionally on Windows for both the detached updater and the server it restarts; under the service's Scheduled Task the spawn failed with `ERROR_ACCESS_DENIED` (5), shown in the system language.

The second trap follows the obvious fix. Without the breakaway flag `CreateProcessW` succeeds, but the helper stays in the service task's job. **REPORTED:** Task Scheduler then still lists the task as running (`GetRunningTasks`, `schtasks /query /v` status `Running`) after the service process has exited, so the helper's own `schtasks /run` of that task is ignored under `MultipleInstancesPolicy=IgnoreNew` (the default), or the helper is ended together with the task when the task is stopped.

## Repro

**Proposed probe, not run for this record.** Save as `probe.ps1` in a new folder. It reports whether it runs in a job, then starts `cmd /c exit 0` with and without breakaway:

```powershell
param([string]$Log)
Add-Type -TypeDefinition @'
using System; using System.Runtime.InteropServices; using System.Text;
public static class Fpx {
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
  public struct SI { public int cb; public string r, d, t; public int x, y, xs, ys, xc, yc, fill, flags;
    public short sw, cb2; public IntPtr r2, i, o, e; }
  [StructLayout(LayoutKind.Sequential)] public struct PI { public IntPtr hp, ht; public int pid, tid; }
  [DllImport("kernel32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
  static extern bool CreateProcessW(string app, StringBuilder cmd, IntPtr pa, IntPtr ta, bool inherit,
    uint flags, IntPtr env, string cwd, ref SI si, out PI pi);
  [DllImport("kernel32.dll")] static extern bool CloseHandle(IntPtr h);
  [DllImport("kernel32.dll")] public static extern bool IsProcessInJob(IntPtr p, IntPtr j, out bool r);
  [DllImport("kernel32.dll")] public static extern IntPtr GetCurrentProcess();
  public static string Try(uint flags) {
    var si = new SI(); si.cb = Marshal.SizeOf(si); PI pi;
    var cmd = new StringBuilder(Environment.SystemDirectory + "\cmd.exe /c exit 0");
    if (!CreateProcessW(null, cmd, IntPtr.Zero, IntPtr.Zero, false, flags, IntPtr.Zero, null, ref si, out pi))
      return "error " + Marshal.GetLastWin32Error();
    CloseHandle(pi.hp); CloseHandle(pi.ht); return "started";
  }
}
'@
$inJob = $false; [void][Fpx]::IsProcessInJob([Fpx]::GetCurrentProcess(), [IntPtr]::Zero, [ref]$inJob)
$base = [uint32](0x08000000 -bor 0x00000200)   # CREATE_NO_WINDOW | CREATE_NEW_PROCESS_GROUP
"in job: $inJob" | Set-Content $Log
"breakaway: " + [Fpx]::Try($base -bor [uint32]0x01000000) | Add-Content $Log
"no breakaway: " + [Fpx]::Try($base) | Add-Content $Log
```

Run it once as a Scheduled Task and read the log:

```powershell
$d = New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-breakaway-" + [guid]::NewGuid().ToString("N")))
# copy probe.ps1 into $d first
$name = "FpxBreakaway-" + [guid]::NewGuid().ToString("N")
$arg = '-NoProfile -ExecutionPolicy Bypass -File "{0}probe.ps1" -Log "{0}out.txt"' -f $d
Register-ScheduledTask -TaskName $name -Action (New-ScheduledTaskAction -Execute powershell.exe -Argument $arg) | Out-Null
try { Start-ScheduledTask -TaskName $name; Start-Sleep -Seconds 15; Get-Content (Join-Path $d out.txt) }
finally { Unregister-ScheduledTask -TaskName $name -Confirm:$false; Remove-Item -Recurse -Force $d }
```

Expected on an affected host: `in job: True`, `breakaway: error 5`, `no breakaway: started`. A console control may also report a job (Windows Terminal, OpenSSH and CI runners wrap their children in jobs); the first line says which case applies. Error 5 from `Register-ScheduledTask` is a task permission problem and says nothing about breakaway.

## Cause

Microsoft documents that `CREATE_BREAKAWAY_FROM_JOB` from a process in a job requires that job to set `JOB_OBJECT_LIMIT_BREAKAWAY_OK`; otherwise `CreateProcess` fails with `ERROR_ACCESS_DENIED`. `JOB_OBJECT_LIMIT_SILENT_BREAKAWAY_OK` makes children leave the job without the flag. **OBSERVED in the incident:** the job Task Scheduler puts a task instance in grants neither, so the flag that is meant to free the child is the reason it is never created. The child does not inherit a partial result: no process, no PID, only the error.

**INFERRED from the reported behavior:** Task Scheduler tracks an instance by its job, so a descendant left in that job keeps the instance alive after the original process exits, and ending the instance ends the descendant. The same job semantics make detached Node children die with OpenSSH sessions (`openssh-session-job-kills-background`).

## Workaround

- **A service under Task Scheduler that must restart itself:** start the helper through a transient one-shot Scheduled Task, the Windows counterpart of `systemd-run --user --collect`. Register a uniquely named task for the same account whose action is the helper, start it, and delete the registration when the helper has finished (as its last step, or with a trigger `EndBoundary` plus `DeleteExpiredTaskAfter`). Task Scheduler starts that instance in its own job, outside the service task's job, so the service task can stop, show `Ready`, and be started again by the helper. Check the registration and start results and pass arguments by file or a quoted action string; creating the task needs the right to register tasks for that account.
- **A process in someone else's job that does not have to stop a Scheduled Task** (Windows Terminal, OpenSSH, Electron, CI runners): try `CREATE_NEW_PROCESS_GROUP | CREATE_BREAKAWAY_FROM_JOB`; on `ERROR_ACCESS_DENIED` (5) only, retry with `CREATE_NEW_PROCESS_GROUP` alone. The fallback child stays in the job and lives only as long as the job allows; log which path was taken.
- **Do not just drop the flag** in a Scheduled Task service: the spawn succeeds and the restart silently stops working, the second trap above.

## Verification note

The failing spawn and the error text come from a first-party incident; the cited source lines are the unconditional flag at the time. The PowerShell probe above was not run for this record, and the task-stays-running behavior after dropping the flag is the incident's report, not a separate measurement here. Windows version and the task's settings (principal, `MultipleInstancesPolicy`) can change the second half.


---


# A scheduled service can miss health deadlines at the default priority

## Symptom

A scheduled service stays alive but a health check times out during CPU contention, making the service appear offline. OBSERVED: issue #3634 reports 43 timeouts among 2,631 loopback probes at a 700 ms deadline while the process identity stayed unchanged. Its task used priority 7 and the Bun process ran BelowNormal. This is a load-dependent report, not a guarantee of failure.

## Repro

On Windows, inspect the settings of an existing task you own without changing it:

```powershell
Get-ScheduledTask -TaskName 'your-task-name' | Select-Object -ExpandProperty Settings | Select-Object Priority
```

A value of 7 maps to BelowNormal; an omitted XML priority also defaults to 7. The issue describes a disposable controlled experiment with two identical Bun HTTP servers, one Normal and one BelowNormal, pinned to the same core while a normal-priority CPU load ran. Poll both with the same 700 ms deadline, then swap their priorities and repeat. The report observed timeouts following BelowNormal in both runs; exact results depend on workload and host. Run helpers only from a new temporary directory and allow them to exit; avoid changing an existing service or persistent task for this comparison.

## Cause

Task Scheduler's documented default priority is 7; 4 maps to Normal. The affected project explicitly wrote 7 as well, so its observed incident does not by itself demonstrate omission. INFERRED: under contention, BelowNormal service work may get insufficient CPU time to meet a short health deadline, even though the process has not exited. Battery start conditions are a separate task setting.

## Workaround

For a latency-sensitive task, choose a suitable explicit priority, such as `<Priority>4</Priority>` in its task XML, and update the registered definition through the application's supported management path. Confirm the actual registered setting and resulting process priority. Do not assume changing a template updates an already registered task. Normal priority improves competition with ordinary work but does not guarantee a deadline; tune the health check and workload as appropriate. PR #3638 proposes migrating affected registrations and preserving already Normal or High settings.

## Verification note

The issue and draft PR report Windows observations and tests; this case and its repro were not independently run on Windows. The controlled experiment isolates process priorities, while the reported native scheduler smoke checked the explicit Normal setting rather than an omitted one.


---


# a newly created scheduled task can appear absent to an immediate standard-token check

## Symptom

OBSERVED as reported by the OpenCodex commit: an elevated `schtasks /create` finished, but a one-shot non-elevated verification read the task as "not installed" and rolled it back before it would have appeared. The source describes a delay of a few hundred milliseconds. The commit does not establish that every machine exhibits this delay.

## Repro

Historical reconstruction, not independently run. On Windows, run this from a standard-token PowerShell session, accept the elevation prompt, then examine the query results. It creates and deletes a uniquely named test task; cleanup also prompts for elevation.

```powershell
$name = 'FpxProbe-' + [guid]::NewGuid().ToString('N')
$create = "schtasks.exe /create /tn $name /tr notepad.exe /sc onlogon /f"
try {
  Start-Process powershell.exe -Verb RunAs -Wait -ArgumentList '-NoProfile', '-Command', $create
  1..5 | ForEach-Object {
    schtasks.exe /query /tn $name
    Write-Host "query exit: $LASTEXITCODE"
    Start-Sleep -Milliseconds 150
  }
} finally {
  Start-Process powershell.exe -Verb RunAs -Wait -ArgumentList '-NoProfile', '-Command', "schtasks.exe /delete /tn $name /f"
}
```

A create failure, access restriction or a task that stays absent is not evidence of a transient view. This timing-sensitive sketch can miss the race even on an affected machine.

## Cause

The commit attributes the misleading check to a non-elevated Scheduler view lagging elevated creation or full registration. INFERRED: treating one immediate negative query as proof of failed creation can cause unnecessary rollback. The source does not establish the Scheduler's internal cause. This differs from `versioned-task-action-standard-token`, where the standard token lacks permission to rewrite an elevated task.

## Workaround

Recheck absence or incomplete registration over a bounded interval, and report a persistent failure. The project uses delays of 50, 150, 300 and 600 ms and retains ownership checks before rollback; it does not retry known conflicts or missing assets into success. Check access and actual creation errors separately rather than assuming every negative query is transient.

## Verification note

The commit describes the incident and the source states the delay, but the cited test injects a sequence of fake verification results. This draft has not been independently reproduced on Windows; the timing and cause remain historical claims.


---


# an unscoped logon trigger can make standard-user task registration fail

## Symptom

OBSERVED: OpenCodex's commit a2979979 reports a fresh non-elevated service install failed with `Access is denied`. Its task principal used `InteractiveToken` and `LeastPrivilege`, but its logon trigger omitted `UserId`. Its earlier diagnostic incorrectly recommended elevation.

## Repro

The original failure is recorded in the commit; the following reduced comparison is INFERRED from the task definition and was not independently run. From a non-elevated Windows PowerShell prompt, save this XML as a UTF-16LE file with a BOM, substituting your account SID for `USER_SID`:

```xml
<?xml version="1.0" encoding="UTF-16"?>
<Task version="1.4" xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task">
  <Triggers><LogonTrigger><Enabled>true</Enabled></LogonTrigger></Triggers>
  <Principals><Principal id="Author"><UserId>USER_SID</UserId><LogonType>InteractiveToken</LogonType><RunLevel>LeastPrivilege</RunLevel></Principal></Principals>
  <Settings><Enabled>true</Enabled></Settings>
  <Actions Context="Author"><Exec><Command>cmd.exe</Command><Arguments>/c exit</Arguments></Exec></Actions>
</Task>
```

Register it with `schtasks /create /tn fpx-logon-test /xml task.xml`. Compare with a second registration using a distinct task name `fpx-logon-scoped` after inserting `<UserId>USER_SID</UserId>` inside `LogonTrigger`. The behavior depends on the account and local policy; delete any task successfully registered with `schtasks /delete /tn <task-name> /f`.

## Cause

The trigger and principal have separate scopes. An omitted trigger UserId requests events for any user's logon; a non-elevated account may lack permission to register that broader trigger even though the action itself is configured to run as that account with least privilege.

## Workaround

Put the installing user's SID in the `LogonTrigger` as well as the principal. OpenCodex resolves that SID and emits it in the trigger. If a scoped registration still fails, inspect task ownership and local policy rather than assuming this specific cause.

## Verification note

The commit records the original Windows failure; the source-contract tests inspect generated XML and do not demonstrate a live registration. The reduced comparison above has not been run.



---


# A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message

## Symptom

One case in a file of six times out on the hosted Windows shard. Three things print, and only
the first is the real story:

```
killed 2 dangling processes
(fail) startup and CLI sync-cache cannot write models_cache while another process owns K [15536.76ms]
  ^ this test timed out after 15000ms.

# Unhandled error between tests
ENOENT: no such file or directory, open '...\ocx-retained-cache-3FtvI4\lock-release'
      at tests/codex-retained-root-serialization.test.ts:215:12     ← the finally
```

Raise that one case's budget and the failure MOVES to the next case in the file
(20 s budget, ran 20.14 s), now with a third artefact: an unhandled
`sync exited before provider barrier (143)` — the killed child's exit surfacing through a
promise nobody was awaiting any more. Locally the whole file runs in 3.5 s and every case is
green, so nothing reproduces on a developer machine.

## Repro

```ts
// Any test that boots real children on a shared hosted runner.
test("three children", async () => {
  const holder = Bun.spawn([process.execPath, "--eval", holdLockScript]);      // boot #1
  await waitForMarker(holder);                                                  // 8-11 s on windows-latest
  const probe = Bun.spawn([process.execPath, "--eval", importServerScript]);   // boot #2
  await probe.exited;
  Bun.spawnSync([process.execPath, "run", "src/cli/index.ts", "sync-cache"]);  // boot #3
  // ...assertions...
}, 15_000);   // ← chosen because it ran in 448 ms on the author's laptop
```

Measured on the same `windows-latest` job class across three consecutive runs, the SAME first
case took 15.5 s (timeout), 18.7 s, and 8.5 s. A 2× spread on identical work is normal there.

## Cause

Three independent things stack:

1. **The budget measured the wrong machine.** A `bun --eval` child that imports a large module
   graph boots in ~150 ms locally and 8-11 s on a windows-latest runner that is also running
   three sibling Bun pools. Sizing to the local number is the classic error; the repository's
   own `test-budget.ts` names it and it still happened.
2. **Timeouts leave children behind.** Bun's per-test timeout aborts the test body but does not
   reap what the body spawned. "killed N dangling processes" is Bun cleaning up at the end,
   after `afterEach` has already run — which is what produces the next artefact.
3. **Teardown ran against the wrong world.** `afterEach` removed the sandbox root while the
   timed-out test's `finally` was still queued; the `finally` then wrote a release marker into
   a directory that no longer existed (ENOENT). And a `Promise.race` whose losing branch was a
   rejecting `child.exited.then(...)` stayed pending after the barrier won, so the later kill
   rejected it with nobody awaiting — an "unhandled error between tests".

Together they turn one slow boot into three error messages, none of which say "the budget is
too small for this runner".

## Workaround

Fix the class, not the case, and make teardown own the children.

```ts
// 1. Budget from the repository's named constant, not a number.
//    SPAWN_BUDGET_MS is documented as "real child process" and is the same category
//    for every case in this file — budgeting only the one that failed moved the failure.
}, SPAWN_BUDGET_MS);

// 2. Register every spawn on the fixture and reap BEFORE deleting its root.
async function teardownSandbox(s: Sandbox) {
  for (const m of s.releaseMarkers) { try { writeFileSync(m, "release"); } catch {} }
  for (const c of s.children) if (c.exitCode === null) c.kill();
  await Promise.all([...s.children].map(c => c.exited));   // then, and only then, rmSync
}
afterEach(async () => { for (const s of sandboxes.splice(0)) { await teardownSandbox(s); removeTreeWithRetry(s.root); } });

// 3. Detach the losing race branch so a later kill cannot become an unhandled rejection.
const exitedEarly = child.exited.then(async code => { throw new Error(`exited before barrier (${code})`); });
exitedEarly.catch(() => undefined);          // attach NOW, not in a finally
await Promise.race([barrier, exitedEarly]);
```

Before raising any budget, run the ablation the budget file demands: disable the behaviour the
test guards and confirm the case goes red. Here a one-token change (`BEGIN IMMEDIATE` →
`BEGIN` in the lock) turned `expect(existsSync(cachePath)).toBe(false)` red, so the wait was
intrinsic and the case was not vacuous.

Verify the teardown half with a probe, not by reading: insert a 5 s sleep after the barrier
under a 3 s budget. The original reports the timeout PLUS the unhandled 143; the fixed version
reports the timeout alone. Two intermediate attempts (resolve-to-Error; `catch` in a
`finally`) still failed that probe — the handler must be attached before the race, because a
rejection that fires between the race settling and a later `catch` is already unhandled.

Raising only the one failing case is the unsafe fix: on a runner with 2× variance the next
case is simply the next one over the line, and each round costs a 25-minute CI cycle.

## Counterexample: expensive setup is not an intrinsic wait

The quota-reset claim-ceiling test in Windows run 33941712300 took 99.26 seconds
against a 60-second budget. Its loop attempted 2,000 claims, but the assertion
was about a map cap of 1,024, not about a thousand successful durable writes.
Precisely 1,024 successful insertions persist during that setup; later
furthest-deadline newcomers are evicted before persistence. The writer performs
synchronous atomic persistence and Windows ACL work. Do not call this measured
fsync overhead without a trace identifying fsync.

PR #3610 seeds 1,023 valid live records, then performs real insertions that reach
and exceed the cap. It checks exact count, eviction victim, persisted contents,
rehydration, and rejection of a furthest-deadline newcomer. Only two production
writes remain. Removing insertion pruning makes this fixture fail with 1,025
instead of 1,024; restoring it passes. No cap, timeout, durability, or ACL policy
is weakened. Seed ordinary setup, but still cross the behavior's boundary through
the public operation, and prove the test fails when that behavior is removed.

## An outer budget cannot repair a shorter readiness deadline

OpenCodex's native-profile startup fixture documented10–18second Windows child
boots but used a15-second generic deadline while waiting for the real port.
Twelve fresh process scenarios also shared one120-second test. Run33945431119
failed readiness before that aggregate test budget was exhausted.

A controlled local fault delayed port publication16seconds. The old waiter
failed at15.0seconds with the child still running; cleanup observed a healthy
exit0 and port publication at16.2seconds. Using the existing intrinsic spawn
budget passed the same fault and all admission/convergence assertions. This is
a test-harness boundary proof, not a claim that an unexplained Windows kernel
stall was reproduced locally.

PR #3629 makes each scenario an independently budgeted test, retains the whole
scenario matrix, drains both child streams immediately, detects early exit,
and retains primary plus cleanup errors. A forced early failure is reported
in0.26seconds instead of masquerading as a45-second readiness timeout. A forced
shutdown stall is killed/joined within its10-second cleanup bound; the combined
readiness/cleanup fault retains both errors. Disabling the actual native-main
gate still turns the pre-recovery request into200 and fails the assertion.

Use operation-specific bounds, preserve their ordering, and measure the stage
that expired. Never assume that a generous outer test timeout can compensate
for an inner deadline that rejects a healthy child first.


---


# a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux

Applies: linux
Seen on: linux version-unrecorded · goat-si/goat#4168

## Symptom

Tests that prove "a tool outside PATH is found in an install folder" pass on macOS and fail on a
Linux machine: the code under test found the real `gh` before the fake one. OBSERVED in GOAT 2's
post-merge Linux run of #4148 (two forge tests failed on the Linux host "lidge"; the distro version
is not recorded).

## Repro

```rust
// meant to model launchd's PATH, which has no gh
env.insert("PATH", "/usr/bin:/bin:/usr/sbin:/sbin");
// on Ubuntu/Debian with the gh package installed, /usr/bin/gh exists: discovery stops there
```

## Cause

A PATH copied from a service manager is a realistic production value, not an empty one. On many
Linux machines the distro package installs the very tool under test into `/usr/bin`, so the test's
"tool is not on PATH" premise is false there. The same risk exists on any OS whose system folders
hold the tool (INFERRED for macOS and Windows; observed on Linux).

## Workaround

- Give the code under test a PATH that holds no real tools, e.g. a nonexistent folder.
- Let the fake set its own PATH for the system tools it needs (`PATH=/usr/bin:/bin:$PATH` at the
  top of a shell fake), so an empty PATH for the code under test does not break the fake.


---


# A surviving watchdog child can delay Windows OpenSSH channel completion

## Symptom

An SSH command has finished its useful work but its client waits for a short-lived watchdog descendant. **OBSERVED:** GOAT's commit reports "wrapped echo 2.6 s against 0.6 s" on a Windows host, attributing the extra wait to a sleep tick that outlived the watchdog. The watchdog's streams were redirected to `/dev/null` in the cited implementation.

## Repro

**INFERRED probe:** Configure Windows OpenSSH with Git Bash as its login shell and connect from a client with SSH access. Compare elapsed times of the following two remote scripts, supplied through `ssh host 'bash -s'` on standard input:

```bash
# control
printf 'done\n'
```

```bash
# watchdog-like orphaned tick
(sleep 5 & wait) >/dev/null 2>&1 </dev/null &
watchdog=$!
sleep 1
kill "$watchdog"
printf 'done\n'
```

Measure time until the client exits, and compare with the control. Check the descendant separately if possible. The one-second sleep lets the tick start but does not prove timing on every host; the probe is not a verbatim copy of GOAT's wrapper.

## Cause

**OBSERVED:** GOAT attributes the delay to Windows OpenSSH keeping the session channel open while the sleep descendant lives, despite redirected streams. **INFERRED:** ending the watchdog alone does not end the tick, and the session's process-lifetime accounting may delay channel closure. The source does not isolate the exact Windows/OpenSSH implementation or establish that every descendant always delays every channel.

## Workaround

Avoid leaving a separate sleep process behind when stopping the watchdog. GOAT uses Bash `read -t` on a private FIFO with an elapsed-time deadline, so the wait runs inside the watchdog; it falls back to a sleep tick when setup or shell support fails. Alternatively ensure a known child is terminated and reaped without signalling a recycled PID. Validate deadline behavior and cleanup on the actual shell.

## Verification note

No Windows reproduction was run this round. The reported timings are project measurements, not an independent run; shell and OpenSSH versions were not recorded in the commit. Git Bash is an additional mainstream runtime required for this probe.


---


# an exited child's PID can be reused before a Windows recovery test probes it

## Symptom

OBSERVED: OpenCodex commit b9fb2c7366 reports that a reused exited-child PID made a recovery parent appear alive, so recovery fenced before the publication stage targeted by its failure-fence tests. Its test comment identifies hosted Windows dev batch 40824593871. The commit does not provide the raw assertion output or a reproduction rate.

## Repro

Run it from a new empty temporary folder, so nothing existing can be overwritten:

```powershell
$ErrorActionPreference = 'Stop'
Set-Location (New-Item -ItemType Directory (Join-Path $env:TEMP ('fpx-' + [guid]::NewGuid().ToString('N'))))
```

INFERRED experiment, using Node.js on Windows. Save as `pid-reuse.js` and run `node pid-reuse.js`. Each subprocess has exited before its PID is stored; a repeated value demonstrates that an earlier exited process's PID now belonged to a later process.

```js
const { spawnSync } = require('node:child_process');
const seen = new Set();
for (let i = 0; i < 10000; i++) {
  const child = spawnSync(process.execPath, ['-e', ''], { windowsHide: true });
  if (child.error) throw child.error;
  if (child.status !== 0 || !child.pid) throw new Error('child failed');
  if (seen.has(child.pid)) {
    console.log('reused PID:', child.pid, 'after', i + 1, 'launches');
    process.exit(0);
  }
  seen.add(child.pid);
}
console.log('No reuse observed in this run');
```

Reuse is nondeterministic; no repeat in this bounded run does not disprove it. This experiment demonstrates identifier reuse, not the project's recovery fence itself. PID reuse is not exclusive to Windows.

## Cause

A PID identifies a process during its lifetime; after that process exits the identifier can be assigned to another process. An earlier successful absence check cannot guarantee that a later liveness probe refers to the same process or remains absent. INFERRED: a PID-only probe may find the replacement and wrongly attribute its liveness to the original. The test's previous fixture spawned a child and retained its PID; the changed fixture probes a different candidate for `ESRCH` before running the tests.

## Workaround

For real process tracking, retain a process handle where possible; when persisting a PID across restarts, compare an independently recorded process creation time or other strong identity before acting, and handle inaccessible or ambiguous identity as unknown. A PID liveness check alone does not prove ownership.

For a test, inject or mock the liveness check when possible, or use a controlled candidate and verify absence at the point of use. The commit uses `0x7ffffffc` and checks `ESRCH` at setup; its claim that this number will never be allocated is a fixture assumption, not a documented allocation guarantee established here. A one-time absence check is still subject to a race.

## Verification note

The incident is reported by the cited commit and test comment; the standalone Node experiment and its timing have not been verified on Windows. PowerShell versions are not specified in the incident; "both" denotes that the mechanism is independent of PowerShell version.


---


# Node load averages on Windows are zero even when the host is busy

## Symptom

A cross-platform monitor reads Node's `os.loadavg()` and displays zero as if it were a measured idle load. On Windows Node returns `[0, 0, 0]` because Unix-style load averages are unavailable; the numbers do not establish that the CPU is idle.

OBSERVED in source: GOAT's event-loop monitor comments that Windows has no load average and reports 0, and omits its one-minute value when zero. A separate fleet placement change says it ranks hosts without load averages by CPU busy share instead of a fixed 0.5. The latter is a different Rust path; the diffs do not document a Windows measurement or demonstrate that zero caused an actual bad placement.

## Repro

On Windows with Node, run:

```powershell
node -e 'console.log(require("node:os").loadavg())'
```

INFERRED expected result: `[ 0, 0, 0 ]`. Run again while another workload uses CPU: the result still does not measure that workload. This example has not been run on Windows here. Node documents the Windows result at the linked API reference.

## Cause

Node exposes the Unix load-average API on Windows but returns zeros where the metric is unavailable. A consumer that interprets those zeros as real measurements loses the distinction between unavailable and idle. Unix load average describes runnable and waiting work over time; CPU busy percentage is a different quantity.

## Workaround

Mark the load average unavailable on Windows based on the platform, rather than replacing every zero on every OS: a zero can be a real value elsewhere. If placement or monitoring needs a load signal, collect CPU utilization over a defined interval and label it separately; choose thresholds for that metric instead of assuming it is equivalent to load average. GOAT's placement code uses CPU busy as a fallback, while keeping the displayed load absent.

## Verification note

NOT RUN: Windows reproduction. The source comments and code are historical evidence; no fresh Windows run or quantitative busy-host measurement was performed.


---


# A parent PID change watcher misses launcher death on Windows

## Symptom

A backend that treats a change in `process.ppid` as proof that its launcher died
can keep running after the launcher exits. The PID can still be the original PID,
so an unchanged value is not evidence the launcher is alive.

OBSERVED in the cited source: GOAT's implementation states that its backend could
continue serving and retain its ownership lock after launcher loss, preventing a
replacement launch. It says Windows keeps the original parent ID after exit and
skips this watcher on Windows. Its Windows test simulates the platform and checks
that the watcher stays disabled; it does not launch or kill a real Windows parent.

## Repro

Historical, unverified experiment using Node on Windows and, for comparison, Linux.
In a new empty folder (for example `Set-Location (New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-ppid-" + [guid]::NewGuid().ToString("N"))))`) create `child.cjs`:

```js
const fs = require('node:fs');
const initial = process.ppid;
fs.writeFileSync('ready.txt', String(initial));
setTimeout(() => {
  fs.writeFileSync('result.txt', `initial=${initial} later=${process.ppid}\n`);
}, 5000);
```

Create `parent.cjs` beside it:

```js
const fs = require('node:fs');
const { spawn } = require('node:child_process');
for (const file of ['ready.txt', 'result.txt']) {
  if (fs.existsSync(file)) fs.unlinkSync(file);
}
const child = spawn(process.execPath, ['child.cjs'], {
  detached: true, stdio: 'ignore'
});
child.unref();
const timer = setInterval(() => {
  if (fs.existsSync('ready.txt')) {
    clearInterval(timer);
    console.log('parent exiting; pid=' + process.pid);
  }
}, 50);
```

Run `node parent.cjs`, wait for it to exit, then read `result.txt` after five
seconds. INFERRED from the implementation's comment: on Windows the two IDs
remain equal even though the parent has exited; on Linux they should differ after
reparenting. The initial ID should match the printed parent PID. Run in a normal
terminal without a surrounding job configured to kill the child with its parent.

## Cause

INFERRED from the source: a watcher that compares the current parent ID with the
startup value relies on orphan reparenting changing the reported ID. Windows does
not provide that signal through the same parent-ID behavior. PID reuse also means
that a bare numeric PID is not a durable identity.

## Workaround

Use a lifetime mechanism that actually reports launcher loss, such as an inherited
process handle waited on by the child, or a dedicated IPC channel whose closure is
interpreted as loss, with an explicit protocol for intended disconnects. A Job
Object with kill-on-close is an alternative when the desired policy is to terminate
the child with its owner. The cited GOAT change disables the parent-ID watcher on
Windows; it does not implement a replacement Windows watcher.

## Verification note

No Windows reproduction was run in this round. The cited Windows test mocks the
platform and parent PID; the sample above is a proposed standalone experiment,
not an observed run. POSIX reparenting may select a subreaper rather than PID 1.
