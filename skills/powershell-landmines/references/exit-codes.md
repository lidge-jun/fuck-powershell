
# adb shell returns 0 even when the remote command fails on pre-7 devices, with an old adb, or with -x

Applies: android
Seen on: android not-observed · AOSP adb/commandline.cpp at android-cts-7.0_r18

## Symptom

`adb shell false; echo $?` prints 0. A CI step that runs `adb shell some-check` and trusts the
exit status passes while the check failed on the device.

## Repro

From AOSP source (not run here: no Android SDK or device on this machine). Any of the three
conditions in Cause is enough:

```
adb shell false; echo $?      # 0 against Android 6 or older, or from an adb client without the shell protocol
adb shell -x false; echo $?   # 0 on any device: -x turns the shell protocol off
```

## Cause

`RemoteShell()` in adb's commandline.cpp: "On success returns the remote exit code if
|use_shell_protocol| is true, 0 otherwise." The shell protocol (separate stdout/stderr and the
remote exit code) is used only when both the adb client and the device's adbd support it,
which on the device side means Android 7.0 or later; `-x` turns it off on purpose ("disable
remote exit codes and stdout/stderr separation").

## Workaround

Do not trust `adb shell`'s status when the device or the adb binary might be old. Print the
remote status yourself and parse it: `adb shell 'cmd; echo "__rc=$?"'`, then read the last
line. Keep platform-tools current and do not pass `-x` where you need the status.


---


# Bun on Windows can report a truncated sc.exe exit status

## Symptom

OBSERVED: issue 216 reports that on Windows 11 with Bun 1.3.14, querying a nonexistent service returned `e.status = 36` to `execFileSync`, while sc.exe printed error 1060. On a Portuguese host the output used `FALHA`, so an English-only `FAILED 1060` check also failed. The application consequently treated the service state as unknown and blocked installation. PR 219's tests inject status 36 and localized strings; they do not launch sc.exe.

## Repro

On Windows, create a new temporary folder and save the following as `probe.cjs`. With Bun 1.3.14, run `bun probe.cjs`; choose a service name confirmed absent. Compare the reported `status` with the code in the captured output. Repeat with Node as a control. No service is created or modified.

```js
const { execFileSync } = require('node:child_process');
const { join } = require('node:path');
const sc = join(process.env.SystemRoot, 'System32', 'sc.exe');
try {
  execFileSync(sc, ['query', 'fpx_nonexistent_probe_932741'], { encoding: 'utf8' });
  console.log('service exists; choose another name');
} catch (e) {
  console.log('status:', e.status);
  console.log('stdout:', e.stdout);
  console.log('stderr:', e.stderr);
}
```

## Cause

OBSERVED: the report attributes 1060 becoming 36 to eight-bit truncation, and the fix retains the full-status check while examining both output streams. INFERRED: 36 equals 1060 modulo 256, consistent with lost high bits; this single reported result does not prove all Windows exit statuses or Bun versions behave this way. Unlike `$?` versus `$LASTEXITCODE`, the suspect value is already the runtime's child status.

## Workaround

For this sc.exe query, inspect both captured output streams for a standalone `1060` as the fix does, alongside a full status of 1060. Avoid using the wrapper error message, which can contain unrelated numbers, or treating bare status 36 as proof of absence: other failures can share that value. Treat ambiguous results as unknown. Output formats and localization still require validation on target hosts.

## Verification note

No Windows reproduction was run for this draft. Issue 216 includes a reported standalone transcript; the committed tests simulate the status and output. The proposed control and scope beyond the reported Bun version remain unverified here. PowerShell version was not identified; the issue concerns Bun's child-process interface.


---


# cmd reports a missing command as exit 9009 instead of a spawn error

## Symptom

A program checking for an external CLI handles direct spawn's ENOENT, yet its Windows shell invocation reaches the normal exit handler instead. A missing command can surface as cmd's exit 9009 and an error message, so the caller may report a generic failed command instead of an unavailable CLI.

OBSERVED in the GOAT change: the Windows classifier checks `code === 9009` or stderr matching `is not recognized as an internal or external command`, and the provider check converts that result into an ENOENT-shaped error. The commit title says it detects a missing command when checking provider CLIs; it does not include a captured Windows run.

## Repro

On Windows with Node installed, run in PowerShell. The deliberately nonexistent name must not be on PATH.

```powershell
node -e 'const {spawnSync}=require("node:child_process"); const n="fpx_missing_command_76219"; for (const shell of [false,true]) { const r=spawnSync(n,[],{shell,encoding:"utf8"}); console.log({shell, error:r.error?.code, status:r.status, stderr:r.stderr}); }'
```

INFERRED: direct spawn reports an ENOENT error; the shell launch starts cmd and reports status 9009 with a command-not-recognized message. The wording depends on Windows language. This standalone example has not been run on Windows.

## Cause

The direct process creation fails when the executable cannot be located. With `shell: true`, the process created is the shell; cmd then attempts command resolution and exits with a status and stderr. The caller must inspect the completed shell process, not only the spawn error.

A 9009 status alone is not proof that the intended executable was absent: a launched program can itself return that code, and the related WindowsApps Python stub does so. Shell scripts can also fail on a nested command. Preserve stderr and context rather than discarding the original failure.

## Workaround

Where possible, resolve and directly execute a trusted native executable and handle its spawn error. If a shell is necessary, treat 9009 or a recognizable diagnostic as evidence to investigate, retaining the raw status and stderr; confirm the target with an appropriate resolution or functional probe before declaring it missing. GOAT's classifier uses the broader heuristic; its ENOENT-shaped result is a translation, not a native spawn error.

## Verification note

NOT RUN: Windows reproduction. The commit shows the classifier and integration, not an observed standalone execution. The repro and outcome are inferred from the mechanism.


---


# Detached Windows PowerShell can exit successfully without running its command

## Symptom

OBSERVED: the commit reports that Windows PowerShell started with Node's `detached: true` exited 0 without running its command; browser and Explorer reveal launches consequently failed. The source records the same diagnosis. The report does not give a Windows build, PowerShell patch version, or a minimal failing command.

## Repro

Run it from a new empty temporary folder, so nothing existing can be overwritten:

```powershell
$ErrorActionPreference = 'Stop'
Set-Location (New-Item -ItemType Directory (Join-Path $env:TEMP ('fpx-' + [guid]::NewGuid().ToString('N'))))
```

This is a proposed comparison using Node on Windows, not the original incident. Save it as `compare.js` and run `node compare.js` from an interactive console. It uses a fresh temporary directory for each run and waits for the child before checking its marker.

```js
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

async function run(detached) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ps-detach-'));
  const marker = path.join(dir, 'marker.txt');
  const escaped = marker.replace(/'/g, "''");
  const command = `[IO.File]::WriteAllText('${escaped}', 'ran')`;
  const encoded = Buffer.from(command, 'utf16le').toString('base64');
  const exe = path.join(process.env.SystemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
  try {
    const child = spawn(exe, ['-NoProfile', '-NonInteractive', '-EncodedCommand', encoded],
      { detached, stdio: 'ignore' });
    const result = await new Promise((resolve, reject) => {
      child.once('error', reject);
      child.once('close', (code, signal) => resolve({ code, signal }));
    });
    console.log({ detached, ...result, marker: fs.existsSync(marker) });
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
(async () => { await run(true); await run(false); })().catch(console.error);
```

The reported pattern would be exit 0 with no marker in the detached run and a marker in the attached control. A different result does not refute the incident: its exact environment and command are not specified.

## Cause

Node's detached Windows launch creates a process independent of the parent's console. The commit associates this launch mode with PowerShell's failure to execute, but does not establish the internal reason. Do not infer that every detached PowerShell command or every Windows version behaves this way.

## Workaround

The fix starts native Windows PowerShell attached with ignored stdio and unrefs the child, so the launcher need not wait. If reliable completion matters, wait for an explicit result or marker and check the exit status; `unref()` alone does not establish success. Console visibility depends on the parent's launch context and should be tested separately.

## Verification note

No Windows reproduction was run for this draft. The commit says Windows PowerShell but does not record its exact version; `5.1` identifies the Windows PowerShell family used in the proposed comparison.


---


# $? lies about native commands; check $LASTEXITCODE

## Symptom

A pipeline keeps going after a native command failed. CI stays green while the
build inside it broke. Nothing threw, nothing stopped — the failure was simply
never observed.

## Repro

```powershell
git clone https://example.invalid/nope.git
if ($?) { "looks fine" }        # may print despite the failure in some shapes
"exit was: $LASTEXITCODE"       # 128 — the only honest signal
deploy-something                 # runs anyway
```

## Cause

PowerShell's error machinery (`$?`, try/catch, `$ErrorActionPreference`) is built
around cmdlets and ErrorRecords. Native commands communicate failure through exit
codes, which PowerShell before 7.4's `PSNativeCommandUseErrorActionPreference`
ignores by default. Even PowerShell's own tooling had this class of bug: the .NET
global tool wrapper failed to propagate the native return code until PR #10461
fixed it.

## Workaround

- After every native command that matters: `if ($LASTEXITCODE -ne 0) { throw ... }`.
- PowerShell 7.4+: set `$PSNativeCommandUseErrorActionPreference = $true`.
- In CI steps, prefer explicit exit-code checks over trusting the step to fail.


---


# explorer.exe returns 1 on success — your spawn wrapper calls it failure

## Symptom

"Reveal in folder" works — Explorer opens with the file selected — but the app
logs an error every time, because execFileSync threw on a non-zero exit code.

## Repro

```js
execFileSync("explorer.exe", ["/select,", "C:\\file.txt"]);
// throws: exit code 1 — yet the window opened correctly
```

## Cause

explorer.exe exits 1 even on success (it hands off to the running shell process
and returns immediately). Exit-code-based success detection is structurally
wrong for this binary.

## Workaround

- Spawn detached, ignore the exit code, treat "spawn succeeded" as success
  (the referenced fire-and-forget fix).
- Generalize: for Windows shell-handoff binaries (explorer, start), never
  encode success as exit 0.


---


# if (nativecmd) branches on whether it PRINTED, so a silent success is falsy and a noisy failure is truthy

## Symptom

You write the thing every other shell taught you:

```powershell
if (mytool --check) { "ok" } else { "failed" }
```

It answers confidently and it is **backwards**. A tool that succeeded silently
reports failure; a tool that failed loudly reports success.

## Repro

```powershell
if (node -e "process.exit(0)") { "truthy" } else { "falsy" }
# falsy      <- succeeded, reported as failure

if (node -e "process.exit(1)") { "truthy" } else { "falsy" }
# falsy      <- failed; right answer, wrong reason

if (node -e "console.log('x'); process.exit(1)") { "truthy" } else { "falsy" }
# truthy     <- FAILED, reported as success
```

Full truth table, with `$LASTEXITCODE` shown for contrast:

| tool behaviour | exit | `if (...)` says | correct? |
|---|---|---|---|
| silent, succeeds | 0 | falsy | **no** |
| silent, fails | 1 | falsy | by accident |
| prints output, fails | 1 | **truthy** | **no** |
| prints output, succeeds | 0 | truthy | by accident |

The condition tracks **whether the command printed anything**, not whether it
worked.

## Cause

A native command in a PowerShell expression evaluates to its captured *output*,
not its exit status. The `if` then applies normal truthiness to that value: an
empty result is false, a non-empty string or array is true. Exit codes never
enter the expression.

This is worse than a missing feature, because the failure correlates with
verbosity. Quiet, well-behaved tools — the ones that print nothing on success —
are precisely the ones this always gets wrong.

### A related surprise in the same area

The captured value's **type changes with the number of output lines**:

```powershell
$o = node -e "console.log('one')"
$o.GetType().Name           # String

$o = node -e "console.log('a'); console.log('b')"
$o.GetType().Name           # Object[]
$o.Length                   # 2
```

So `$o -eq "expected"`, `$o.Trim()` and `$o.Length` all mean different things
depending on how much the tool decided to say. A one-line log message turns a
working comparison into an array membership test.

## Workaround

```powershell
node -e "process.exit(1)"
if ($LASTEXITCODE -eq 0) { "ok" } else { "failed with $LASTEXITCODE" }
# failed with 1
```

Run the command as a **statement**, then branch on `$LASTEXITCODE` on the next
line. Never put a native command inside `if (...)`, `while (...)`, `-and` or
`-or`. When you need the output too, capture it separately and force an array
with `@(...)` so the type stops depending on line count.

---

`exit-code-vs-dollar-q` covers `$?` lying about native commands and prescribes
`$LASTEXITCODE`. This case is the shape people actually write — the native
command placed *directly* in the condition — where `$?` is never consulted at
all and the branch is decided by output volume. The output-type-changes-with-
line-count behaviour is not recorded anywhere in the archive either.

## Environment

`$PSVersionTable`: `5.1.26100.7705`, Edition `Desktop`, Windows 11, Node 22.14.


---


# simctl writes its usage text to stdout on a bad subcommand, and its exit codes are not a stable vocabulary

Applies: ios · env simulator
Seen on: ios 26.0 simulator · first-party probe 2026-12-08

## Symptom

A wrapper runs `xcrun simctl <something> ... -j` (or any subcommand whose stdout it parses)
and gets a JSON parse error or a "device list" made of help lines. The real problem was a
misspelled or unsupported subcommand, which simctl reported on stdout.

## Repro

OBSERVED on Xcode 27.0 with the iOS 26.0 simulator runtime (2026-12-08):

```
xcrun simctl nosuchcmd >out.txt 2>err.txt; echo $?   # 1
wc -c out.txt err.txt                                # 2969 bytes of usage on stdout, 35 on stderr
xcrun simctl getenv booted HOME; echo $?             # "No devices are booted."  148
xcrun simctl launch 00000000-0000-0000-0000-000000000000 com.apple.Preferences; echo $?
                                                     # "Invalid device: ..."     148
```

rover#214 measured the same spread on macOS 26.6.2 / Xcode 26.4.1: 148 for an invalid
device, 1 with usage on stdout for an unrecognised subcommand, 3 for a terminate that found
nothing.

## Cause

simctl prints its full usage to stdout when it cannot resolve the subcommand, and returns
numeric codes that differ per subcommand and failure; they are not documented as an
interface. A caller that decides success by "stdout parsed" or by one specific code misreads
the failure.

## Workaround

Check the exit status before reading stdout, treat any non-zero status as a failure, and
keep both streams for the error message. Do not branch on particular simctl exit numbers.
Prefer `-j`/`--json` output where a subcommand offers it, and parse it only after a zero exit.


---


# exit 1 inside irm | iex kills the user's terminal

## Symptom

A user runs the documented one-liner `irm https://example.com/install.ps1 | iex`.
The installer hits an error path with `exit 1` — and the user's ENTIRE
interactive PowerShell session closes. No error message survives; the window is
just gone.

## Repro

```powershell
# In an interactive session:
"exit 1" | iex        # your terminal closes.
# vs
powershell -File failing.ps1   # child exits 1; your session survives.
```

## Cause

`iex` runs the script text in the CURRENT session, so `exit` terminates the
caller's host — the interactive terminal for the copy-paste install flow. The
same script under `-File` gets its own process, where `exit N` is the correct
way to return a code. One script, two execution models, opposite semantics.

## Workaround

- Fail with `throw` (catchable, survivable under `iex`) instead of `exit`.
  Under `-File`, an uncaught throw still yields a non-zero exit code.
- The referenced fix replaced every error-path `exit 1` with a `throw` in a
  `Stop-Install` helper, keeping both distribution modes correct — and pinned
  it with a throw-vs-exit contract test suite.


---


# killing a child leaves its grandchildren running, and the fix for that kills the process asking for it

## Symptom

Two failures that look unrelated and are the same missing abstraction.

**Orphans.** A timeout fires, you call `child.kill()`, the timeout handler reports
success — and the shell that child spawned is still running, still holding a port,
still writing to a file you are about to delete. Every process listing shows the
direct child gone.

**Suicide.** You switch to `taskkill /T` to fix that, and now a restart command
run from inside the tree kills ITSELF partway through. The service goes down, the
line that was supposed to start it again never executes, and nothing recovers
because the thing that would have recovered it is dead.

## Repro

Orphans:

```js
const child = spawn("cmd.exe", ["/c", "node long-running-child.js"]);
setTimeout(() => child.kill(), 1000);
// cmd.exe dies; node long-running-child.js keeps running
```

Suicide:

```
C:\> taskkill /PID <gateway-pid> /T /F
SUCCESS: ...
C:\> schtasks /Run /TN gateway      <- never reached: this shell was in the tree
```

On POSIX neither happens, because `kill(-pgid, SIGTERM)` addresses a group you
opted into and your own process is not in it unless you put it there.

## Cause

Windows has no POSIX process group. `ChildProcess.kill()` maps to
`TerminateProcess` on one PID, and `TerminateProcess` does not touch descendants,
so anything your child spawned is orphaned and reparented to nothing in
particular.

`taskkill /T` walks the parent-PID chain instead — which is the only readily
available tree operation, and it is the WRONG shape for the job. It does not know
about a group you chose; it kills whatever happens to descend from the target at
that instant. An agent's exec process is typically a descendant of the very
service being restarted, so "restart the gateway" resolves to "kill the gateway
and also me".

So the two failures are one gap: there is no cheap way to say "this set of
processes" on Windows, and both available primitives answer a different question
than the one you asked.

## Workaround

Use a Job Object, which is the actual Windows equivalent of a process group:

```
CreateJobObject -> AssignProcessToJobObject(child)
  with JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE
-> closing the handle kills exactly the members, and nothing else
```

Membership is explicit, so it cannot sweep up a caller that merely happens to be
downstream. In Node this needs a native addon or a helper process; several
packages wrap it.

When `taskkill /T` is what you have, break the ancestry before you use it. Spawn
the target with `DETACHED_PROCESS` or via a scheduled task so it is not your
descendant, and run the restart from outside the tree — a scheduled task, a
service control call, or a small helper the tree does not contain.

Whatever you choose, verify termination rather than trusting the call: check that
the PIDs are gone and that the port is free before reporting success. Both
failures above reported success.

## ConPTY: closing the pseudoconsole is not a tree kill either

A terminal host has a third primitive that looks like a group kill:
`ClosePseudoConsole`. Its documentation says it sends `CTRL_CLOSE_EVENT` to each
client "still connected", and only those. A child that got its own console or none
is not connected, so it keeps running after the terminal tab is gone.

Verified on Windows 11 build 26200 (2026-12-08): a pseudoconsole ran
`cmd.exe /d /c probe2.cmd`, which started four `ping` children, then
`ClosePseudoConsole` was called while the output pipe was still being drained.

| child | after `ClosePseudoConsole` | after closing a kill-on-close job |
|---|---|---|
| `ping` run directly, attached to the pseudoconsole | ended | (already ended) |
| `start "" /min ping ...` (new console) | still running | ended |
| `Start-Process ping -WindowStyle Hidden` from PowerShell | still running | ended |
| Node `spawn("ping", ..., { detached: true })` | still running | ended |

The job column is a second run in which the root `cmd.exe` was created with
`CREATE_SUSPENDED` inside the pseudoconsole, assigned to a job whose
`JOBOBJECT_EXTENDED_LIMIT_INFORMATION` sets `JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE`,
then resumed. Closing the pseudoconsole again ended only the attached `ping`;
closing the job handle ended the other three, including Node's detached child.
So the fix is the same Job Object as above, applied to the pseudoconsole's root
process before it runs, and `ClosePseudoConsole` is only the console half of
the teardown.

On Windows 11 24H2 (build 26100) and later, `ClosePseudoConsole` returns
immediately. The same page says earlier versions wait for the pseudoconsole to
exit, and can wait forever if the output pipe is neither closed nor drained, so
call it from a thread other than the one reading output.

---

`unlink-while-open-ebusy` is what the orphan does to you afterwards — a surviving
grandchild holds a file and your cleanup fails with EBUSY.
`startup-artifact-is-not-a-process` is the reporting half: no supervisor is
tracking any of this, so the state you display is whatever you inferred.

## First-party occurrence: GOAT 2's Pen children (2026-12-07)

OBSERVED on PC1 (Windows 11), nightly `20261207.2`: 23 Pen processes from that
release and one from `.1`. Live inspection classified 21 children of the running host
as Pen pipe clients, and after a restart the count rose from 13 to 21 within nine
minutes. The supervisor ended only the direct child, which is the orphan half of
this case. A Windows regression test reproduced it: with the ready pipe dropped, the
child outlived its owner and the wait ended in `WAIT_TIMEOUT`.

PR #4158 (merged as `e10fda6b05`) applies the Job Object fix. Three details are worth
copying:

- **Assign before the child runs.** The first version assigned the job after spawn,
  and review found that the child could execute, and start children of its own,
  before assignment. The child is now created with `CREATE_SUSPENDED |
  CREATE_NO_WINDOW`, assigned to a non-inheritable kill-on-close job, its suspended
  thread verified, and only then resumed. On any failure the job and the child are
  dropped together.
- **One interval remains.** If the owner is killed between `CreateProcess` and the
  assignment, a suspended process is left behind. Creating the process directly
  inside the job (`PROC_THREAD_ATTRIBUTE_JOB_LIST`) would close that gap; GOAT tracks
  it as a P2 follow-up.
- **Choose breakaway on purpose.** Processes that must outlive their owner, such as
  GOAT's updater, keep `CREATE_BREAKAWAY_FROM_JOB` and a new process group (PR #4136).
  Breakaway works only when the enclosing job allows it
  (`JOB_OBJECT_LIMIT_BREAKAWAY_OK`). Node's `detached: true` does not request
  breakaway at all, so a detached Node child of a process inside a kill-on-close job
  still dies with that job.

The audit that found this (goat-si/goat #4159, WA-3) found the same gap in GOAT's
provider and package-installer children, where Stop and timeouts end only the direct
child. As of 2026-12-07 that fix had not landed.


---


# a killed Bun child reports no signal on Windows, so a SIGKILL assertion fails

## Symptom

A crash-recovery test kills its Bun child at a selected point and expects
`child.signalCode` to be `SIGKILL`. The Windows branch instead needs to check for
`null` and a nonzero exit code. A portable test cannot use the POSIX assertion
unchanged.

OBSERVED in the OpenCodex commit: the author says the Windows report is "a null
signal and a nonzero exit code". The changed test asserts those values on Windows,
and asserts `SIGKILL` elsewhere. The fixture writes a point marker and registers
an exit-handler sentinel; the test checks that only the marker was written.
These are commit claims and test assertions, not a captured Windows test run.

## Repro

With Bun installed, save this as `kill-test.js` and run `bun kill-test.js` from
PowerShell. The child writes its marker synchronously before killing itself.

```js
const childSource = `
  const { writeSync } = require("node:fs");
  process.on("exit", () => writeSync(1, "orderly exit"));
  writeSync(1, "point");
  process.kill(process.pid, "SIGKILL");
  throw new Error("kill returned");
`;
const child = Bun.spawn([process.execPath, "-e", childSource], {
  stdout: "pipe", stderr: "inherit",
});
const [code, output] = await Promise.all([
  child.exited, new Response(child.stdout).text(),
]);
console.log({ code, signal: child.signalCode, output });
if (output !== "point") throw new Error("child did not die at the point");
if (process.platform === "win32") {
  if (child.signalCode !== null || code === 0) throw new Error("unexpected termination metadata");
} else if (child.signalCode !== "SIGKILL") {
  throw new Error("expected SIGKILL");
}
```

The project's test expects the Windows result to have a null signal and nonzero
code; on POSIX it expects `SIGKILL`. The exact nonzero code is not specified.

## Cause

The commit describes the Windows kill as `TerminateProcess`, not POSIX signal
delivery. INFERRED: a result that exposes a Windows exit code cannot be assumed
to carry the POSIX signal identity expected by the same Bun test on POSIX. This
claim is scoped to the operation and runtime tested here, not every Windows
process API or every termination mode.

## Workaround

Check the platform-specific termination metadata and also prove the child reached
the intended point without running its orderly-exit handler. A nonzero code alone
could come from an ordinary error exit; it does not establish abrupt termination.
Use a synchronous marker and sentinel as in the fixture, and ensure the parent's
stdout pipe remains open while collecting them.

## Verification note

The cited commit records the expected behavior and test changes, but does not
itself record a Windows or CI execution result. The standalone reproduction above
is reconstructed from the fixture and has not been run on Windows in this lane;
Bun and PowerShell versions are not specified by the evidence.


---


# launchctl load can report a failure while exiting zero

Applies: macos
Seen on: macos 27.0 · lidge-jun/opencodex@ad5cb62137

## Symptom

OBSERVED on macOS 27.0 with an already registered OpenCodex job: launchctl load -w wrote “Load failed: 5: Input/output error” to stderr but returned zero. A caller checking only exit status reported success although the old job remained loaded.

## Repro

With an already registered disposable agent, run launchctl load -w /path/to/agent.plist, then inspect stderr and the exit status. The cited run observed the mismatch; this draft did not rerun it.

## Cause

The legacy command can emit a diagnostic without a nonzero status. A success test based only on the exit code therefore misses the unsuccessful load.

## Workaround

Capture stderr even when the exit status is zero and verify the expected job and command with launchctl print in the correct domain. An already loaded current job may be a benign no-op, so distinguish it from a stale job.


---


# lsof can warn about a FUSE portal and still succeed

Applies: linux
Seen on: linux version-unrecorded · goat-si/goat@2758a8a6f7

## Symptom

OBSERVED on a Linux host: `lsof` warned that it could not stat another user's `fuse.portal` mount and that output might be incomplete, yet returned exit 0. A caller treating any stderr as a failed scan refused worktree removal.

## Repro

Not run here; it requires a host with a similarly inaccessible portal mount:

```sh
lsof -n -u "$(id -u)" -F pn > /tmp/lsof-output
status=$?
printf 'lsof exit status: %s\n' "$status"
```

Inspect stderr separately and verify which mount was inaccessible. A warning about the target's own files can matter.

## Cause

`lsof` emits diagnostics on stderr even when its selected user scan returns success. The warning's scope and the command's exit status carry different information; stderr being nonempty alone does not classify the scan.

## Workaround

The cited caller uses `-w` to suppress warnings and classifies exit status and output for its user-scoped scan. Apply this only when unrelated portal warnings are understood; do not treat every successful status as proof that all relevant mounts were inspected, or hide other failures.


---


# a failed node-pty ConPTY connection can corrupt the host heap during cleanup

## Symptom

OBSERVED in GOAT's first commit message: after a ConPTY connection failed, the server child died with `STATUS_HEAP_CORRUPTION (0xC0000374)` and the desktop reported a transport error. The reported trigger was an attempted direct launch of a Claude `.cmd` shim. This is a node-pty Windows backend bug, not evidence that every failed spawn corrupts the heap.

## Repro

INFERRED standalone probe, not run: on Windows, install Node and `node-pty@1.2.0-beta.15` in a temporary directory, write `@echo off` to `probe.cmd`, then save and run the following as `probe.js`. The PTY runs in a disposable Node child so a native crash does not terminate the observing process.

```js
const { spawnSync } = require('node:child_process');
const path = require('node:path');
const program = `
  const pty = require('node-pty');
  const p = pty.spawn(process.argv[1], [], {name:'xterm', cols:80, rows:24, cwd:process.cwd(), env:process.env});
  p.onData(s => process.stdout.write(s));
  p.onExit(e => console.log('pty exit', e));
  setTimeout(() => p.kill(), 2000);
`;
const r = spawnSync(process.execPath, ['-e', program, path.resolve('probe.cmd')], {encoding:'utf8', timeout:10000});
console.log({status:r.status, signal:r.signal, error:r.error?.message, stdout:r.stdout, stderr:r.stderr});
```

The exact trigger and outcome depend on node-pty and Windows configuration; this sketch has not established a standalone crash. A `.cmd` launched directly is the attempted failed-connect path, not a claim that this example reproduces GOAT's complete setup.

## Cause

The first patch says native kill after failed connect corrupts the Windows heap. The follow-up commit attributes the problem to closing the same pseudoconsole twice. Its regression test drives the JavaScript agent with a fake native implementation whose close is deliberately idempotent; it does not itself exercise native ConPTY or prove a Windows crash.

## Workaround

GOAT upgraded from node-pty `1.2.0-beta.15` to `1.2.0-beta.18`, citing idempotent native cleanup. Validate the selected version on the target Windows environment. The earlier workaround skipped native cleanup following a failed connect; the follow-up says that leaves the pseudoconsole open, so it is not a complete fix. Handle launch errors and use a suitable executable or correctly dispatched shell when launching a command shim.

## Verification note

No Windows reproduction or Windows CI was run this round. The follow-up commit also explicitly reports its native Windows reproduction and Windows CI as not run; the recorded crash is from the earlier commit's account.


---


# perl's alarm deadline reports the kill as 3584 under Cygwin perl, so a 128+signal check never matches

## Symptom

You use the portable POSIX deadline idiom, because `timeout` is not dependable on
Windows and `perl` is usually around:

```
perl -e 'alarm shift; exec @ARGV' 300 mytool run
```

Then you branch on the documented signal convention:

```
if [ $? -eq 142 ]; then echo "deadline fired"; fi     # 128 + SIGALRM(14)
```

The deadline fires correctly — the child really is killed on time — and the branch
never runs. The run is reported as an ordinary failure with an exit code nobody
recognises, so a timeout gets triaged as a crash.

## Repro

On Windows, `perl` is almost always Git for Windows' Cygwin build:

```
PS> (Get-Command perl).Source
C:\Program Files\Git\usr\bin\perl.exe
PS> perl -v
This is perl 5, version 42, subversion 2 (v5.42.2) built for x86_64-cygwin-thread-multi
```

```
PS> perl -e "alarm shift; exec @ARGV" 2 ping -n 10 127.0.0.1 *> $null
PS> $LASTEXITCODE
3584
```

3584 is `14 << 8` — SIGALRM in the high byte of a `wait()` status word, not the
shell-level `128 + signal` encoding.

Control, same idiom on macOS with the base-system perl:

```
$ perl -e 'alarm shift; exec @ARGV' 2 sleep 30; echo $?
142
```

Same command, same perl idiom, same signal — two different numbers.

## Cause

`128 + signal` is a **shell** convention. A POSIX shell decodes the raw status word
from `wait()` and re-encodes a signal death as `128 + n` before handing it to `$?`.
The raw word itself puts the exit code in the high byte and the signal in the low
byte; `14 << 8` is what you get when that word is surfaced without the shell's
translation.

On Windows there is no process that performs it. A Win32 process has a single
32-bit exit code and no signal concept, so the Cygwin layer hands its emulated
status straight through, and PowerShell's `$LASTEXITCODE` reports it verbatim.
Inside Git Bash the value is translated as expected; the moment the same one-liner
is driven from PowerShell, cmd, or a CI runner that is not a POSIX shell, it is not.

That is the trap: the idiom is portable, the process really is killed on schedule,
and only the number that tells you *why* it died changes.

## Workaround

Use the native deadline, which never encodes an exit status as a signal:

```powershell
$p = Start-Process -FilePath $exe -ArgumentList $args -NoNewWindow -PassThru
if (-not $p.WaitForExit($ms)) { $p.Kill($true); exit 142 }
exit $p.ExitCode
```

Choosing 142 yourself keeps one deadline sentinel across platforms, which is the
part the perl idiom was bought for.

If you must keep the perl spelling for a script that runs on both, do not compare
to a literal. Accept either encoding:

```
code=$?
if [ $code -eq 142 ] || [ $code -eq 3584 ]; then echo "deadline fired"; fi
```

Do not switch the comparison to "non-zero means timeout" to paper over it — a
genuine failure inside the deadline is also non-zero, and conflating the two is how
a timeout-retry loop starts retrying real errors forever.

---

`exit-code-vs-dollar-q` and `if-nativecmd-truthiness` cover reading the wrong
success signal. This one is about reading the right variable and getting a number
from a different encoding. `explorer-exits-one` is the other "this exit code does
not mean what the manual says" case.


---


# An early pipeline reader can make a successful probe fail under pipefail

Applies: linux
Seen on: linux ubuntu 22.04 x64 · goat-si/goat@94455fd596

## Symptom

OBSERVED: a release smoke test running Ubuntu 22.04 on x64 reported exit 141 twice from `ldd --version | head -n 1`; the commit reports 199 failures in 200 trials of the old form on another host. The first line can be printed even while the pipeline fails.

## Repro

```bash
# Timing and output size affect whether it fails; not run for this draft.
set -o pipefail
ldd --version | head -n 1
```

## Cause

If `head` closes its end before the producer finishes writing, the producer can receive SIGPIPE. With pipefail the producer's nonzero status makes the whole pipeline fail, even though the reader got its line.

## Workaround

The release workflow uses `ldd --version | sed -n 1p`, which prints the first line while consuming the rest. For finite output this avoids an early close; do not use it for an unbounded producer. For file search, `find ... -print -quit` avoids a separate early reader.


---


# your CLI prints the right answer and then crashes with 0xC0000409, because process.exit ran while a socket was still closing

## Symptom

The command works. The output is correct and complete. Then the process dies with
an exit code that means "the runtime detected corruption":

```
PS> mytool status
server: healthy
PS> $LASTEXITCODE
-1073740791          # 0xC0000409, STATUS_STACK_BUFFER_OVERRUN
```

Which sends you looking for memory corruption in your own code, where there is
none. CI turns red on a command whose output the same job just asserted was right.

On macOS and Linux the identical code exits 0.

## Repro

Any short-lived Node program that makes an HTTP request and then exits promptly:

```js
const r = await fetch("http://127.0.0.1:8080/api/health");
console.log((await r.json()).status);
process.exit(0);        // <- the crash
```

It is intermittent by nature — it needs the exit to land inside the window while
a handle is closing — so it shows up as a flaky Windows CI job long before anyone
reproduces it on purpose.

## Cause

`process.exit()` tears the runtime down immediately, without waiting for libuv to
finish closing handles. If a handle is in `UV_HANDLE_CLOSING` at that moment,
libuv trips an internal assertion, and Windows reports an aborted runtime as
`0xC0000409` — the fastfail code, whose documented meaning is stack buffer
overrun. The exit code describes the abort mechanism, not your bug.

`fetch` makes this easy to hit because undici keeps connections alive by default:
the socket is still open when your program is logically done, so an immediate exit
lands squarely in the closing window. `AbortSignal.timeout()` adds a second
handle with the same property — the timer outlives the request it was guarding
unless you clear it.

POSIX platforms tear down without the assertion, so the same race produces a clean
exit and nobody notices the code was wrong.

## Workaround

Set the code and let the loop drain:

```js
process.exitCode = 1;   // not process.exit(1)
return;                 // unwind normally; Node exits when handles are done
```

Then remove the handles that keep the loop alive rather than killing the loop:

```js
// close keep-alive sockets on a short-lived client
await fetch(url, { headers: { connection: "close" } });

// clear a timeout guard once the await resolves
const t = setTimeout(() => ctrl.abort(), 600);
try { await fetch(url, { signal: ctrl.signal }); } finally { clearTimeout(t); }
```

If you have a deep call stack and need to bail out, throw a sentinel and catch it
at the top level rather than calling `exit` from the middle.

The one case that still needs `process.exit()` is a deliberately stuck process,
and there the right shape is a bounded `unref`'d timer that fires only after the
graceful path has had its chance.

---

The corpus's other exit-code cases are about a status being lost, faked, or
misread. This one is about the exit itself being unsafe: the call you use to
report success is what makes the process report corruption.


---


# A handled $LASTEXITCODE still fails your CI step

Applies: windows · macos · linux · shell pwsh · env ci
Seen on: macos not-observed · GitHub documents the pwsh runner wrapper for all platforms; linux not-observed · GitHub documents the pwsh runner wrapper for all platforms

## Symptom

A `shell: pwsh` GitHub Actions step runs a native command whose non-zero exit is
EXPECTED (e.g. `schtasks /query` returning 1 because the task was already
deleted — which is success for an uninstall check). The script handles the code
correctly, prints the right message... and the step still fails red.

## Repro

```yaml
- shell: pwsh
  run: |
    schtasks /query /tn "gone-task" 2>$null
    if ($LASTEXITCODE -ne 0) { Write-Host "task removed - OK" }
    # step exits 1 anyway: the last native exit code leaks into the step result
```

INFERRED: On macOS and Linux, a GitHub Actions `pwsh` step using a native command available on that platform can encounter the same handled-status failure; `schtasks` is Windows-specific. GitHub documents `pwsh` for all platforms and the runner’s appended exit-code check.

## Cause

The pwsh process exit code defaults to the LAST native command's exit code when
the script ends without an explicit `exit`. Actions' `shell: pwsh` wrapper
surfaces that as step failure — even though your logic already consumed and
handled the value. This is distinct from exit-code-vs-dollar-q ($? lying): here
you READ `$LASTEXITCODE` correctly and it still leaks.

## Workaround

- End the script (or the expected-failure branch) with an explicit `exit 0`.
- Treat every `shell: pwsh` step whose last statement is a native command as
  suspect; make the final exit explicit.


---


# Start-Process never sets LASTEXITCODE, so a failed process inherits the previous command's success

## Symptom

A CI gate passes on a process that failed.

## Repro

```powershell
node -e "process.exit(0)"                                        # something earlier succeeded
Start-Process -FilePath node -ArgumentList "-e","process.exit(1)" -Wait -NoNewWindow
if ($LASTEXITCODE -eq 0) { "CI GATE PASSED" } else { "failed" }
# CI GATE PASSED
```

The child exited 1. The gate checked `$LASTEXITCODE` correctly. It still passed.

## Cause

`Start-Process` is not a native command invocation — it is a cmdlet that asks
Windows to start a process. It **does not touch `$LASTEXITCODE` at all**.

That is the whole trap: the variable is not set to 0, it is *left alone*, so it
still holds whatever the last real native command put there.

```powershell
node -e "process.exit(3)"
"before=$LASTEXITCODE"                                            # before=3
Start-Process -FilePath node -ArgumentList "-e","process.exit(7)" -Wait -NoNewWindow
"after=$LASTEXITCODE"                                             # after=3
```

The failed process exited 7 and the variable still reads 3. Your gate is
reporting on a command that ran earlier, possibly in a different step.

On a fresh shell `$LASTEXITCODE` is simply empty:

```powershell
Start-Process -FilePath node -ArgumentList "-e","process.exit(7)" -Wait -NoNewWindow
"LASTEXITCODE=$LASTEXITCODE"      # LASTEXITCODE=      (empty, not 7, not 0)
```

And `$?` does not help either — it reports whether the *cmdlet* succeeded in
launching, which it did:

```powershell
Start-Process ... -Wait -NoNewWindow
"dollar-q=$?"                     # dollar-q=True      for a process that exited 7
```

## The output trap that comes with it

```powershell
$out = Start-Process -FilePath node -ArgumentList "-e","console.log('hello')" \
                     -Wait -NoNewWindow -PassThru
"captured=[" + $out.StandardOutput + "]"
# hello              <- printed to the console
# captured=[]        <- and captured as nothing
```

You can *see* the output, so it looks captured. `StandardOutput` is empty
because the stream was never redirected. Contrast the call operator:

```powershell
$out = & node -e "console.log('hello')"
"captured=[" + $out + "]"         # captured=[hello]
```

## Workaround

```powershell
# exit code: -PassThru and read ExitCode
$p = Start-Process -FilePath node -ArgumentList "-e","process.exit(7)" -Wait -PassThru -NoNewWindow
$p.ExitCode                       # 7

# output: redirect to a file, there is no in-memory option
$p = Start-Process -FilePath node -ArgumentList "-e","console.log('captured')" \
                   -Wait -PassThru -NoNewWindow -RedirectStandardOutput "$env:TEMP\o.txt"
Get-Content "$env:TEMP\o.txt"     # captured
```

`-Wait` alone is not enough — it waits, but tells you nothing. `-PassThru` is
what makes the result observable.

Better still: unless you specifically need a new process window, a different
user, or a detached child, do not use `Start-Process`. Call the program
directly or with `&`, where `$LASTEXITCODE` and output capture both behave.

---

Two archive cases mention `Start-Process`
(`join-semicolon-splits-startprocess`, `bun-ps-windowstyle-argv`) and both are
about how *arguments* reach it. Neither mentions `ExitCode`, `$LASTEXITCODE` or
`PassThru` — grepping those three terms across both files returns nothing.

This is a different failure: the arguments arrive fine, the process runs fine,
and the *result* is invisible.

## Environment

`$PSVersionTable`: `5.1.26100.7705`, Edition `Desktop`, Windows 11, Node 22.14.


---


# a missing Start-Process exit code can turn a failed child into apparent success

## Symptom

OBSERVED in the OpenCodex source comment: Windows PowerShell 5.1's process
`ExitCode` "can otherwise stay $null after -Wait" and `exit $null` "becomes exit 0
(false success)". The comment accompanies an elevated `Start-Process` wrapper;
the commit records no captured failing run. PowerShell's own tracker has the same symptom from other users: issue 5421 (Start-Process with -NoNewWindow or -RedirectStandard* and a separate Wait-Process never reports an exit code) and issue 20400 (exit code not populated with -NoNewWindow); the commonly reported workaround is to read $p.Handle before waiting. A missing status is distinct from a
known successful status, even if the wrapper returns zero.

## Repro

This is a diagnostic sketch, not a confirmed reproduction of the null status.
On Windows PowerShell 5.1, run:

```powershell
$p = Start-Process -FilePath "$env:ComSpec" -ArgumentList '/c exit /b 7' -Wait -PassThru
if ($null -eq $p.ExitCode) { 'missing exit status' } else { "exit status: $($p.ExitCode)" }
```

The child is instructed to exit 7. A result of 7 does not demonstrate the
reported issue; the conditions that lead to a null value are not established by
the cited commit. The original wrapper used `-Verb RunAs`, so elevation may also
matter. This sketch does not request elevation.

## Cause

INFERRED: a wrapper that forwards an absent process status as if it were a
numeric exit code can report success without confirming the child's result.
The source comment attributes the missing status to process handle lifetime,
but neither the diff nor its test establishes why it happens. The test mocks the
child and checks script text; it does not execute PowerShell or observe a null
`ExitCode`. The added handle access occurs after `-Wait`, so its effectiveness
for short-lived processes is also unverified.

## Workaround

Treat an absent `ExitCode` as an error before forwarding it:

```powershell
if ($null -eq $p.ExitCode) { throw 'Child process exit status unavailable' }
exit $p.ExitCode
```

OpenCodex also accesses `$p.Handle` after `-Wait`, but the source does not
establish that this restores the status. If the exit status is essential,
validate the complete launch and wait sequence on the target Windows version.
For launches that do not require `Start-Process`, a direct native invocation and
`$LASTEXITCODE` is another approach.

## Verification note

The cited commit contains an author comment and a mocked script-string test, not
an observed Windows failure or a demonstrated reliable trigger. Neither the
proposed handle explanation nor its effectiveness has been independently
verified here.


---


# Windows autostart has no supervisor, so a registered Startup entry reports the service as running when nothing is

## Symptom

You port a background service from launchd or systemd to Windows. `status` says
loaded, `stop` says stopped, and both are lies. The dashboard is green while the
process is dead; the stop command returns success while the process keeps running.

On the POSIX side you never wrote this bug, because you asked the supervisor and
the supervisor knew.

## Repro

A Startup-folder entry has no run-state at all:

```powershell
PS> $startup = "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\Startup"
PS> Copy-Item app.cmd $startup
PS> Test-Path "$startup\app.cmd"
True                                  # true forever, whether or not it ever ran
```

A Scheduled Task does have state, and that is the subtler half — it reports the
TASK HOST, not the thing the host launched:

```powershell
PS> schtasks /Query /TN MyApp /FO LIST /V | Select-String "Status|Last Result"
Status:            Ready
Last Result:       0
```

`Ready` means "not currently executing the action"; `Last Result: 0` means the
action it launched returned success. Your detached server started, the launcher
returned 0, and the task went back to Ready. That reads identically whether the
server is serving or died ninety seconds later.

## Cause

launchd and systemd are supervisors: they own the process, so "is it loaded" and
"is it running" are the same question and they answer it authoritatively.

Windows autostart mechanisms are not supervisors. A Startup-folder `.cmd` is a
file Explorer executes once at logon and then forgets entirely.

A Scheduled Task is closer but still not one. It tracks its own execution — the
API exposes `TASK_STATE_RUNNING` and the CLI shows Status and Last Result — and
that state is about the task instance. The moment your action detaches a server
and returns, the task is done and its state stops describing your process. So the
question "is the task registered" has an answer, "is the task running" has an
answer, and "is my daemon alive" has none.

Neither owns your process, so registration and liveness are independent facts, and
code ported from a supervisor platform reads the one it can get as the one it
wants.

The tempting fallback makes it worse. Probing your own HTTP health endpoint is
unattributable: if your process died and a foreign one bound the port, the health
check answers 200 and you report healthy about someone else's server.

## Workaround

Derive liveness from a pidfile you own and verify, and keep it separate from
registration:

```
registered = the Startup entry or Scheduled Task exists
running    = pidfile exists AND that pid is alive AND it is ours
```

"It is ours" needs a real check — the pid must still be alive and its identity
must match what you recorded (start time, launch fingerprint, or a token the
process wrote), because pids are reused. Write the pidfile from inside the
process, not from the launcher.

After starting, poll for ownership to appear rather than asserting success; the
launcher returning 0 only means the launch was requested. Report the two states
separately in your UI, since "registered but not running" is a real and
diagnosable condition on Windows in a way it is not under a supervisor.

---

The corpus's other exit-code cases are about a command's own status being lost or
faked. This one is about a status nobody is tracking at all: there is no process
supervisor to ask, so any code that assumes one invents an answer.


---


# Node SIGTERM can terminate a Windows child before its shutdown handler runs

## Symptom

A supervisor sends SIGTERM expecting the child's handler to perform cleanup, but the child exits before it runs. OBSERVED: OpenCodex commit bf4eb120 says its Windows test failed deterministically on shard 4/9 because a replacement that ignored SIGTERM exited on the first signal instead of surviving to SIGKILL escalation. The changed assertion expects SIGTERM on Windows and SIGKILL on POSIX. The ima2-gen commit ec74c67 reports its self-SIGTERM caused teardown to never run; commit 362b9ba skips the external-kill cleanup test on Windows and documents the same handler limitation.

## Repro

The following is a mechanism-based sketch, not the repository test. Save as `signal-demo.cjs` and run `node signal-demo.cjs` on Windows and on a POSIX system:

```js
const { fork } = require('node:child_process');
if (process.argv[2] === 'child') {
  process.on('SIGTERM', () => console.log('handler ran'));
  process.send('ready');
  setInterval(() => {}, 1000);
} else {
  const child = fork(__filename, ['child']);
  child.on('message', () => child.kill('SIGTERM'));
  const deadline = setTimeout(() => child.kill('SIGKILL'), 1500);
  child.on('exit', (code, signal) => { clearTimeout(deadline); console.log({code, signal}); });
}
```

On POSIX the handler can run and the later SIGKILL ends the child. On Windows the first kill forcibly ends it; the handler cannot be relied on to run.

## Cause

Node documents that on Windows the supported kill signals terminate the target forcefully. INFERRED: a protocol that requires asynchronous cleanup cannot use this operation as its graceful request. Console Ctrl+C follows a different path.

## Workaround

For an internal stop, call a shared shutdown coordinator directly, as ima2-gen does. For an external child, send an application-level shutdown request, such as an IPC message, and wait for the child to acknowledge cleanup and exit. Apply a bounded deadline and force termination only if graceful shutdown fails. Test the resulting process exit separately from cleanup completion.


---


# winget install can return a nonzero status when the package is already installed

## Symptom

An idempotent setup reports an install failure even though the desired package is
already present. OBSERVED: the commit records three runtimes on a clean Windows
guest for which `winget install` returned `0x8A15002B`. Its source identifies that
status as `UPDATE_NOT_APPLICABLE` when the package is present and nothing newer
is available. The report does not name those three runtimes or the winget version.

## Repro

The guest observation above is recorded in the commit; the test in that commit
uses a simulated winget. The following is an INFERRED reproduction. `winget install`
can upgrade or install software and accepts agreements, so run it only in a disposable
VM or guest with winget and a current package from the winget source. Choose
the exact ID of a package already installed on the machine:

```powershell
$id = 'OpenJS.NodeJS' # replace with an installed exact winget package ID
winget install --id $id --exact --source winget --accept-package-agreements --accept-source-agreements --disable-interactivity
$code = $LASTEXITCODE
'0x{0:X8}' -f ([long]$code -band 0xffffffffL)
winget list --id $id --exact --source winget --accept-source-agreements --disable-interactivity
```

The result depends on the installed version, source and package; this command
does not promise the status for every installed package. The list query provides
separate evidence of presence.

## Cause

The recorded status describes an inapplicable update, while the caller is asking
whether the desired package is present. INFERRED: a wrapper that maps every
nonzero install result to an unmet desired state conflates those two questions.
This is a winget-specific result, not a general rule that nonzero means success.

## Workaround

For an install whose goal is presence, recognize this specific status and check
the exact package and source with `winget list` before declaring the goal met.
The cited implementation accepts that status and then confirms presence; it also
checks list when export omits an installed package. Treat other errors as errors,
and if a particular version is required, verify that version separately: an
inapplicable update alone does not prove the desired version is installed.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.
