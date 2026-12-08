
# a Windows ancestor watcher can reconcile forever when its own save changes a child directory

## Symptom

An observer watches parents of a target to detect ancestor replacement. Its
reconciliation writes metadata inside an ancestor. A change notification for
that ancestor can cause another reconciliation and another metadata save,
creating a feedback loop without any new change to the target.

OBSERVED in the source: OpenCodex describes the Windows ancestor directory
entry as reporting "change" when a child is added or removed, and says the
observer's own save would re-arm reconciliation forever. The added test checks
that repeated same-identity ancestor changes are ignored and structural renames
still reconcile; another test creates and removes unrelated children. These are
source and test statements, not a measured loop count or a recorded CI failure.

## Repro

INFERRED standalone probe, using Node on Windows. Save as `probe.cjs` and run
`node probe.cjs`. It watches the parent, then creates and removes a file inside
the child; each reported child `change` schedules the next create or delete.
The cap and timeout stop the probe even if the loop continues. A local filesystem
and watcher implementation that reports these parent events are needed.

```js
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ancestor-watch-'));
const child = path.join(root, 'child');
const file = path.join(child, 'state');
fs.mkdirSync(child);
let writes = 0;
let pending = false;
const watcher = fs.watch(root, (event, name) => {
  console.log('parent event:', event, String(name));
  if (event !== 'change' || String(name).toLowerCase() !== 'child' || pending || writes >= 10) return;
  pending = true;
  setTimeout(() => {
    pending = false;
    if (++writes % 2) fs.unlinkSync(file);
    else fs.writeFileSync(file, 'state');
    console.log('reconcile writes:', writes);
  }, 100);
});
fs.writeFileSync(file, 'initial');
setTimeout(() => { watcher.close(); console.log('probe stopped; files at', root); }, 5000);
```

Multiple `reconcile writes` after the single initial write would demonstrate the
feedback. No events or an early stop does not disprove it: notification delivery,
coalescing and filesystem behavior vary. The temporary directory remains for
inspection and can be removed afterwards.

## Cause

The watcher is installed on the parent of an ancestor, with the ancestor name
as a filter. The project's source says Windows reports a `change` on that entry
when its child list changes. Treating that notification as proof of ancestor
replacement conflates a directory metadata tick with a structural change. If
reconciliation itself adds or removes a child, it can feed its own watcher.
The feedback is INFERRED from the source's described event path; the standalone
probe above has not been run on Windows here.

## Workaround

Classify direct targets separately from ancestor-only entries. The OpenCodex
fix records ancestor directory identity at installation; on an ancestor `change`
it ignores the event only if the entry is still the same real directory. It
reconciles structural events and unverifiable or changed identities, and keeps
all events on direct targets. Missing names fail closed. It also accounts for
case-insensitive names and 8.3 aliases; use the filesystem's actual naming and
identity semantics when adapting this approach. If an entire directory listing
is a target, do not suppress its child-list changes as ancestor noise.

## Verification note

The commit's comments and added tests describe the Windows behavior and the
fix, but do not record a pre-fix Windows run or a standalone probe result. The
repro is a hypothesis to verify on the intended Windows filesystem and runtime.


---


# the Android Gradle plugin refuses to build when ANDROID_HOME and the deprecated ANDROID_SDK_ROOT point at different SDKs

Applies: android · env ci
Seen on: android version-unrecorded ci · gluonhq/substrate#1237

## Symptom

A build that sets `ANDROID_HOME` to its own SDK fails on a hosted runner:

```
> Several environment variables and/or system properties contain different paths to the SDK.
  Please correct and use only one way to inject the SDK location.
  ANDROID_HOME: /home/runner/.gluon/substrate/Android
  ANDROID_SDK_ROOT: /usr/local/lib/android/sdk
  It is recommended to use ANDROID_HOME as other methods are deprecated
```

(gluonhq/substrate#1237, GitHub Actions ubuntu-22.04.)

## Repro

Reported in substrate#1237 (not run here: no Android SDK on this machine). Set `ANDROID_HOME`
and `ANDROID_SDK_ROOT` to two different directories and run any Gradle task that resolves the
SDK.

## Cause

Android's environment-variable reference: `ANDROID_SDK_ROOT` "is deprecated. If you continue to
use it, Android Studio and the Android Gradle plugin will check that the old and new variables
are consistent." The hosted runner in substrate#1237 presets `ANDROID_SDK_ROOT` to its bundled
SDK, so a job that points only `ANDROID_HOME` elsewhere creates the mismatch.

## Workaround

Set `ANDROID_HOME` and either unset `ANDROID_SDK_ROOT` or set it to the same path in the same
step. Avoid a third source (`sdk.dir` in `local.properties`) that disagrees with them.


---


# A persisted APFS device number can change after reboot

Applies: macos
Seen on: macos 27 arm64 · lidge-jun/opencodex#7041

## Symptom

OBSERVED on macOS 27 Apple Silicon with APFS: after reboot, an unchanged launcher was treated as foreign and repair was refused. Its saved device was 16777233, current device 16777232, with inode 154244100 unchanged.

## Repro

Install the private launcher, record its `stat` device and inode, reboot, and compare the saved identity with a fresh `stat`; the reported repair then refused the launcher. Not rerun here. A changed device number is not guaranteed on every reboot.

## Cause

The program persisted `st_dev` and `st_ino` as ownership identity. The observed APFS device number changed across the reboot even though owner, contents and inode matched.

## Workaround

The fix compares the persisted inode without requiring the saved device to match, retaining device plus inode for same-inspection checks. It also retains path, owner, permission and content validation. Inode alone is not a durable ownership proof; tests simulated device drift rather than rebooting.


---


# a minimal AppContainer environment can omit LOCALAPPDATA

## Symptom

OBSERVED: the commit reports that after profile registration CreateProcessW failed with ERROR_ENVVAR_NOT_FOUND (203) with a minimal environment. It attributes the failure to missing LOCALAPPDATA.

## Repro

INFERRED recipe, not run: on Windows with Rust and Windows API bindings, register a unique AppContainer profile and launch an executable with CreateProcessW, EXTENDED_STARTUPINFO_PRESENT, the profile SID in PROC_THREAD_ATTRIBUTE_SECURITY_CAPABILITIES, and a replacement Unicode environment containing only SystemRoot. Record GetLastError. Repeat with LOCALAPPDATA set to the container folder from GetAppContainerFolderPath; use a sorted, double-NUL-terminated block and CREATE_UNICODE_ENVIRONMENT. Close handles and delete the profile.

## Cause

An explicitly supplied environment replaces inheritance. The source attributes error 203 in this particular AppContainer configuration to the missing variable; it does not establish that every Windows launch needs LOCALAPPDATA.

## Workaround

Include LOCALAPPDATA in the replacement environment for this launch. The project uses the container folder and sets TEMP and TMP to a private subdirectory; test folder access and the complete launch configuration.

## Verification note

No Windows reproduction was run. The commit reports the failure; the standalone comparison is unverified. Windows and PowerShell versions were not recorded.


---


# A stale apt index can make a package install fetch a removed version

Applies: linux · distro ubuntu
Seen on: linux Ubuntu 24.04 · LilMGenius/show-me-the-env@5a635392a4

## Symptom

OBSERVED on an Ubuntu 24.04 guest: apt attempted to fetch tmux 3.4-1ubuntu0.1 from a stale index, but the mirror had replaced it, so installation returned 404.

## Repro

On an apt-based system with a stale package index, run `apt-get install tmux` after the mirror has removed the indexed package version. This is a historical condition, not rerun here.

## Cause

INFERRED: The locally cached package index names the version and archive path to fetch; the remote repository can change independently.

## Workaround

Run `apt-get update` successfully before `apt-get install`, and surface errors from either step. A current index does not remedy a broken repository or network.


---


# rmSync hits EPERM right after a clean server.stop() because a fire-and-forget icacls.exe still holds the directory

## Symptom

A test suite that starts a server, stops it with `await server.stop(true)`, and then removes its
scratch home fails in the teardown, not in the test:

```
error: EPERM: operation not permitted, rm 'D:\a\opencodex\opencodex\tests\.tmp-codex-accounts-test'
error: EBUSY: resource busy or locked, rm 'C:\Users\RUNNER~1\AppData\Local\Temp\ocx-api-usage-esM6Go'
```

Four Windows CI shards went red on every branch, including the released `main`, for three days.
Linux and macOS stayed green on the same commits. Individual test bodies passed; the
`afterEach` hook failed, and when the hook shared one fixed directory across cases, the first
failure poisoned every later case in the file (49 of 49 errors in one file, 377 in another were
hooks, not assertions).

## Repro

```js
// child.mjs — any child that touches the directory and outlives its parent's "done"
import { spawn } from "node:child_process";
import { mkdirSync, rmSync } from "node:fs";

mkdirSync("scratch", { recursive: true });
// icacls holds the directory handle for the duration of the ACL rewrite
spawn("icacls.exe", ["scratch", "/inheritance:r", "/grant:r", "*S-1-5-32-544:(OI)(CI)F"], { stdio: "ignore" });
// "shutdown" that forgot about the child
rmSync("scratch", { recursive: true, force: true });
// → EPERM on Windows; silently fine on Linux/macOS
```

```powershell
PS> node child.mjs
node:fs:...  Error: EPERM: operation not permitted, rm 'scratch'
```

## Cause

Two Windows facts combine:

1. File locking is mandatory. A handle opened without `FILE_SHARE_DELETE` — which is what every
   ordinary process, including `icacls.exe`, holds while it works on a directory — makes the
   kernel refuse `unlink` (`EPERM`) and `rename` (`EBUSY`) until the handle closes. POSIX only
   removes the name; the data lives until the last descriptor goes away, so the same code never
   notices there.
2. Nothing ties a child's lifetime to its parent's notion of "finished". A `spawn` whose promise
   is dropped keeps running. `server.stop()` awaited listeners, background jobs and lifecycle
   hooks — everything the server started on purpose — but not the ACL flight a config read
   kicked off as an optimisation (`hardenConfigDir()` → `hardenSecretDirAsync()`, unawaited,
   introduced to stop the event loop from blocking on a slow `icacls`).

The regression was invisible on the machines developers use, and the CI signal was gated behind
`workflow_dispatch`, so it was attributed to "the hosted runner" for three days. It was the
product: the same suites had passed on the same `windows-latest` image before the async change.

## Workaround

The shutdown contract has to own every child the process started. Scope the flight to the
directory it works on and await it where you await everything else:

```ts
// paths.ts
const flights = new Map<string, Promise<void>>();
export async function flushConfigDirHardening(dir: string): Promise<void> {
  const flight = flights.get(dir);
  if (flight) await flight;
}

// server.ts
const configDir = getConfigDir();            // capture BEFORE the flight starts
server.stop = async () => {
  await closeListeners();
  await backgroundLifecycle.release();
  await flushConfigDirHardening(configDir);  // now rm after stop() is safe
};
```

Prove it with a test that holds the child on a promise and asserts `stop()` stays pending until
the promise resolves; drive it red once by commenting the await out.

Retrying `rmSync` on `EPERM`/`EBUSY` (50 × 50 ms) is a legitimate belt-and-braces for antivirus
and search-indexer handles, and this repo keeps one for fixtures. It is an unsafe *primary* fix
here: it hides the unowned child, the retry budget is a guess, and in production the same
child would still be holding a directory the uninstaller or a home move is about to touch.

---

This is the "who owns the child" half of the file-lifetime story. `unlink-while-open-ebusy`
is the "who owns the file" half; `kill-hits-one-pid-or-the-whole-tree` is what happens when the
parent leaves without either.



---


# your atomic write fails intermittently on Windows because antivirus opened the file you are replacing, milliseconds ago

## Symptom

The write-temp-then-rename pattern — the standard way to publish a file without
a torn read — throws on Windows for no reason you can reproduce:

```
Error: EPERM: operation not permitted, rename 'config.toml.tmp' -> 'config.toml'
```

Once a week. On one machine. Never on yours. Retrying by hand always works, which
is the tell.

The cost is not the failed write; it is that the file was not published while
your program believes the operation completed or failed cleanly. A journal entry
goes missing, a manifest keeps a stale value, a restore has nothing to restore.

## Repro

Deterministically, by holding the destination the way a scanner does:

```powershell
PS> "old" | Set-Content dest.txt
PS> "new" | Set-Content dest.txt.tmp
PS> $h = [IO.File]::Open("$PWD\dest.txt", 'Open', 'Read', 'None')   # no share mode
PS> node -e "require('fs').renameSync('dest.txt.tmp','dest.txt')"
Error: EPERM: operation not permitted, rename ...
PS> $h.Close()      # now it succeeds
```

In production nobody opens it explicitly. Defender, a backup agent, the search
indexer, or a cloud-sync client takes that handle for a few milliseconds after
you write the temp file, which is exactly when you rename.

## Cause

POSIX `rename(2)` is atomic and unconditional: it does not care who has the
destination open, because unlink semantics let the old inode live on for existing
holders.

Windows has no such escape. A handle on the destination opened without
`FILE_SHARE_DELETE` blocks the replace, and the failure surfaces as `EPERM`,
`EBUSY`, or `EACCES` depending on which layer refused. All three mean the same
thing here: someone else has it, briefly.

"Briefly" is the important word. These holds are transient by nature — a scanner
reads and closes — so the operation that failed will succeed a moment later. That
is what separates this from a genuine permission problem, and it is why a single
attempt is the wrong shape for a durable publish on Windows.

## Workaround

Retry the rename a bounded number of times, only on the transient codes, only on
Windows:

```js
const TRANSIENT = new Set(["EPERM", "EBUSY", "EACCES"]);

function renameAtomic(from, to) {
  const attempts = process.platform === "win32" ? 3 : 1;
  for (let i = 0; i < attempts; i++) {
    try { return renameSync(from, to); }
    catch (err) {
      const last = i === attempts - 1;
      if (last || !TRANSIENT.has(err.code)) throw err;
      sleepSync(25 * (i + 1));    // 25ms, then 50ms
    }
  }
}
```

Keep the bound small and honest. Two retries covers a scanner; a longer loop
turns a real permission error into a hang, and it stops being a fix and starts
being a guess.

Apply it at EVERY durable publish, not just the one that failed first. The
failure is a property of the platform, not of that call site, so a codebase with
one hardened writer and eight bare `renameSync` calls has one hardened writer and
eight latent bugs.

Be careful with directory moves. They have failure modes a file replace does not
have (a handle open anywhere inside the tree, the destination already existing),
and a retry only helps when the hold is transient. Two directory publishes do
retry: GOAT's Windows Git Bash runtime install reported `mv: cannot move
.staging-XXXX ... Permission denied` while publishing an extracted directory,
which its authors attribute to antivirus holding the new executable; the script
retries the move with a bound and first checks that the old destination is gone,
so `mv` cannot nest the staging folder inside it (goat 40a1384). OpenCodex
retries a staging-directory rename on EPERM and checks after each refusal whether
a competitor already published the destination (opencodex 49a0231; its test
injects EPERM rather than observing a scanner). Classify the error first, keep
the retry budget finite, and do not expect a retry to fix a permanent hold.

---

`unlink-while-open-ebusy` is the same mandatory-locking mechanism from the delete
side, where the holder is usually your own orphaned child. Here the holder is
someone else's process, it lets go on its own, and the fix is patience rather
than cleanup.


---


# Bun's numeric Windows file IDs can round together and pass a replacement check

## Symptom

A TOCTOU guard checks that a file still has the same identity between a
pre-open check and opening SQLite. On Bun 1.4.0 for Windows, the replacement
test failed intermittently: a different regular file at the path passed the
identity comparison.

The affected test was
`codex-log-guard-maintenance-coderabbit`:
`rejects a regular-file replacement between the pre-open check and SQLite open`
(windows-latest job 107059048170).

## Repro

Read a file's `dev` and `ino` with ordinary numeric stats, replace the file at
the same path, then compare the second numeric `dev` and `ino` to the first.
On Bun 1.4.0/Windows, distinct 64-bit file IDs can round to the same JavaScript
number, so the comparison can report an identity match. The CI replacement test
observed this intermittently.

## Cause

Ordinary Bun 1.4.0 stats expose Windows `dev` and `ino` as JavaScript numbers.
JavaScript numbers cannot exactly represent every 64-bit integer, so distinct
Windows file IDs can round to the same value and make an identity comparison
pass for a replacement.

NTFS tunneling can also preserve a name's creation time after that name is
deleted and recreated. `birthtime` therefore does not provide a reliable
replacement identity either.

PR #5656 switches the guard to `lstatSync(path, { bigint: true })` and fails
closed if `dev` or `ino` is missing, null, or zero.

## Workaround

Read identity fields as `bigint` and reject unknown identity values before
opening the file:

```ts
const info = lstatSync(path, { bigint: true });
if (info.dev == null || info.ino == null || info.dev === 0n || info.ino === 0n) {
  throw new Error("unknown file identity");
}
```

Do not substitute `birthtime` as identity. NTFS tunneling can retain that time
when a name is recreated, so the replacement may appear to be the original.


---


# Bun can replace an empty child PATH with the parent PATH

Applies: macos
Seen on: macos version-unrecorded · lidge-jun/opencodex@68137e2000

## Symptom

OBSERVED: a child printed the parent's nonempty PATH despite its Bun 1.3.14 parent setting `process.env.PATH = ""`. The 1.4.0 canary passed the empty value instead. Tests then failed because their shell scripts depended on `dirname` and `cat`.

## Repro

Set `process.env.PATH = ""` in a Bun process and spawn `/bin/sh` to print its PATH; compare Bun 1.3.14 with 1.4.0-canary.1. Not rerun here; ensure the launching parent initially has a nonempty PATH.

## Cause

Bun 1.3.14 substituted the inherited PATH for the explicitly empty value in this observation; the canary propagated the value. Do not assume empty PATH isolates executable lookup on the affected runtime.

## Workaround

Use an explicit controlled nonempty PATH and verify it in the child. The tests used `/usr/bin:/bin` to keep required utilities while excluding their target executable; adapt that list to the host.


---


# A Bun child keeps a Windows listener alive after the parent stops

## Symptom

A replacement server cannot bind the old listener port even after its Bun parent has exited. OBSERVED: issue #733 reports a Windows 11 incident where the tray remained alive, the dead proxy's port still showed LISTENING, and stopping the tray released it immediately. The reporter reproduced this with Bun 1.3.14 and 1.4.0-canary.1; these are reported observations, not a claim about all Bun versions.

## Repro

In a new temporary directory on Windows with an affected Bun version, save as `listener.ts` and run `bun listener.ts`:

```typescript
import { spawn } from "node:child_process";
const server = Bun.serve({ hostname: "127.0.0.1", port: 0, fetch: () => new Response("ok") });
const child = spawn(process.execPath, ["-e", "setTimeout(() => {}, 30000)"],
  { detached: true, stdio: "ignore", windowsHide: true });
child.unref();
console.log(`port=${server.port} child=${child.pid}`);
await server.stop(true);
process.exit(0);
```

After the parent exits, try binding the printed port, for example with `bun -e "Bun.serve({hostname:'127.0.0.1',port:PORT,fetch:()=>new Response('ok')})"` after replacing PORT with the printed number. On the reported versions the bind fails while the child is alive; retry after its 30-second timer ends. As a control remove the spawn and unref lines, change the log line to `` console.log(`port=${server.port}`) ``, and repeat. The child exits on its own; stop any successfully bound test server and remove the temporary directory.

## Cause

The issue attributes the remaining listener to an inheritable socket handle passed along the Bun child process lineage. INFERRED: closing the parent's handle does not release the underlying listener while a descendant retains another handle. This is distinct from a handle-free TCP TIME_WAIT row and from a child that should have been killed but accidentally survived: the tray is intended to outlive the server. The report's `netstat` attribution to the dead binder PID is not proof that PID is still alive.

## Workaround

Prevent the unrelated long-lived child from inheriting the listener; check handle inheritance in the runtime and launch path. PR #752 uses a short PowerShell `ProcessStartInfo` broker with `UseShellExecute=true` for its tray host, and its Windows test checks that the port rebinds while that host remains alive. This is a project-specific mitigation, not a guarantee for every shell or policy environment. Alternatively close the listener before spawning a child if application sequencing permits, and verify rebinding.

## Verification note

The issue and PR report Windows runs; this draft's standalone repro was not run on Windows. The PR remains a draft and its exact runtime scope requires independent verification.


---


# A deleted Bun environment variable can still read as present on Windows

## Symptom

OBSERVED: OpenCodex's commit reports that Windows CI run 37229867142 using Bun 1.4.0 removed a proxy key from `Object.keys(process.env)` but direct property reads still returned its value. A proxy guard consequently remained enabled. The test comment states: “a deleted variable stops enumerating but property reads still return it”.

## Repro

This minimal sketch was not run independently; the CI observation used a proxy variable inherited by a child. On the affected Windows runtime, run from PowerShell:

```powershell
$env:FPX_DEMO = 'example'
@'
delete process.env.FPX_DEMO;
console.log(Object.keys(process.env).includes('FPX_DEMO'), process.env.FPX_DEMO);
'@ | Set-Content -Encoding ascii fpx-env-demo.js
bun fpx-env-demo.js
```

Compare enumeration with direct access; avoid using actual proxy credentials. Behavior on other Bun versions is not established by this report.

## Cause

The report establishes a disagreement between enumeration and direct reads after deletion. INFERRED: checking enumeration alone cannot establish that a guard using direct access will see the variable as absent. The internal runtime cause is not established.

## Workaround

Where an empty string is semantically equivalent to absence, assign an empty value and check that the consumer sees it. Otherwise launch with a deliberately prepared environment and verify the consumer's actual lookup. Account separately for case-insensitive Windows environment names.

## Verification note

The behavior was observed in the cited Windows CI run with Bun 1.4.0 and is reported in the commit; the PowerShell sketch above has not been run independently, and other Bun versions are untested.


---


# Numeric exclusive-create flags can fail to create a file in Bun on Windows

## Symptom

OBSERVED: the commit reports `ENOENT` on private config temporary writes with numeric `O_WRONLY | O_CREAT | O_EXCL` under Bun on Windows. The commit does not identify the affected Bun version.

## Repro

On an affected Bun for Windows, use `fs.openSync` on a nonexistent temporary path with `fs.constants.O_WRONLY | fs.constants.O_CREAT | fs.constants.O_EXCL`; compare a separate nonexistent path using the string flag `wx`. Close any returned descriptor and clean up. This standalone reproduction is inferred, and the affected Bun version needs confirmation.

## Cause

The commit attributes the failure to Bun translating the numeric flag combination without the creation bit. The affected version and internal implementation are not established in this lane.

## Workaround

Use `openSync(path, "wx", 0o600)` for exclusive creation; independently apply Windows ACL protections where needed. The extra truncation flag cannot truncate an already existing entry when exclusive creation rejects it.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# the caller picks the interpreter and never reads your shebang, so a bash script handed to node dies as a SyntaxError in a language it was never written in

Applies: windows · macos
Seen on: macos 26.6.2 arm64 · first-party probe 2026-12-07

## Symptom

A `SyntaxError` in a file whose first line is `#!/bin/bash`. The interpreter
points into a shell script as though it were JavaScript or Python, and the caret
lands on a perfectly ordinary shell statement.

```
C:\...\hook.py:2
exit 0
     ^
SyntaxError: Unexpected number
```

## Repro

Save two bash lines as `hook.py` and hand the file to node:

```
#!/bin/bash
exit 0
```
```
node hook.py   -> SyntaxError: Unexpected number, exit 1
```

Measured on Node 24. The shebang line survives, because `#` happens to start a
comment in several languages. The second line is where the impersonation ends.

## Cause

`#!` is a Unix kernel convention. Nothing in the Windows dispatch path implements
it, and it is worth separating the three paths rather than blurring them into
"Windows ignores shebangs":

1. **An explicit interpreter.** `node x`, `python x`, `bash x`. The caller has
   already chosen; the file's contents are never consulted. This is the measured
   case and by far the most common in agent and plugin tooling, where a config
   entry says `python3 <script>` and nobody re-checks what the script is.
2. **File association / ShellExecute.** A suffix is mapped to a program. Also
   contents-blind, and it is the mechanism behind double-clicking.
3. **PATHEXT.** Governs which extensions an *extensionless* PATH lookup will try.
   A different question again, and the one covered by `pathext-bare-name-enoent`.

Windows is not shebang-free in general — `py.exe`, Git Bash and WSL all honour
`#!`. But none of them is in the chain when a tool spawns `python <file>`. So a
file can be simultaneously a valid bash script and, to everything that actually
runs it, Python.

In practice this happens when a plugin ships a `.py` that is really bash, or when
an upstream update overwrites the real script and leaves the filename behind.

The association path does whatever the extension's verb says, which can be "open in an editor". OpenCodex's Windows probe tried to start an extensionless Git Bash shim backup, `codex.opencodex-real`; its authors report that the start fell through to the cmd/ShellExecute document-association path and opened the file in the user's editor (VS Code) on every `codex` launch. The fix only probes `.cmd`, `.bat`, `.exe` and `.com` candidates (commit afb011f).

## Workaround

Dispatch on the interpreter the file **declares**, not the one its name or its
caller implies: read the shebang yourself and spawn that, or record the interpreter
in a descriptor next to the file so the decision is data rather than a guess.

The second half matters if you are writing a repair. When you need a file that is
an inert no-op under an interpreter you cannot predict, the obvious body is wrong:

```sh
#!/bin/bash
exit 0        # SyntaxError under node (measured) and under python
```

```sh
#!/bin/sh
              # exits 0 under node (measured), and under bash and python
```

A lone `#!/bin/sh` line and nothing else is read as a comment by all three, so it
exits 0 whoever runs it. Scope that to those three: it says nothing about
PowerShell or cmd.exe, where `#` is not a comment introducer in the same way.

win-hooks arrived at the same body the hard way — its first repair used the bash
shebang plus `exit 0`, and the repaired hook kept failing with the very message it
had been repaired for.

## Verification note

The python half of both results above is attributed rather than measured: this
host has no real CPython, only the Microsoft Store alias, which is its own case
(`windowsapps-python3-stub-needs-probe`). The node half is measured.

## Contrast

`ps-file-extension-dispatch` is the same family with the opposite outcome:
`powershell -File` **refuses** a script that is not named `.ps1` instead of running
it wrongly. One dispatcher checks the suffix and declines; the others do not check
anything and proceed. Knowing which kind you are talking to is the whole skill.


## macOS observation (2026-12-07)

OBSERVED: The explicit Node interpreter selects JavaScript despite the bash shebang on macOS as well. On macOS 26.6.2 arm64 with Node v26.14.0, the following isolated probe returned `exit: 1; syntax error: true`:

```sh
node -e 'const fs=require("fs"),os=require("os"),p=require("path"),cp=require("child_process");const d=fs.mkdtempSync(p.join(os.tmpdir(),"fpm audit "));const f=p.join(d,"hook.py");fs.writeFileSync(f,"#!/bin/bash\nexit 0\n");const r=cp.spawnSync(process.execPath,[f],{encoding:"utf8"});console.log("exit:",r.status);console.log("syntax error:",r.stderr.includes("SyntaxError"));fs.rmSync(d,{recursive:true,force:true})'
```


---


# Rust's fs::canonicalize returns a verbatim path on Windows, and Task Scheduler, git and PowerShell each treat it as a different path

## Symptom

One call, `std::fs::canonicalize`, produced three unrelated-looking failures in GOAT 2:

1. **Every Windows service update failed** with "installed executable path is not
   canonical; refusing update". The check compared the canonical executable path
   (`\\?\C:\Users\me\AppData\Local\goat2-host\versions\v\goat2-host.exe`) with the
   `<Command>` in the task's XML (`C:\Users\me\...`), and the two never matched
   (OBSERVED; fixed in PR #4129).
2. **git refused paths that exist.** `git clone --bare \\?\C:\...\seed \\?\C:\...\sample.git`
   failed with "could not open '...sample.git/HEAD' for writing" (goat-si/goat Actions
   run 47471360984, windows-latest), and the host's background fetch failed
   `git --git-dir \\?\C:\...\.git count-objects` with "not a git repository" (run
   47519485741). As a working directory the verbatim path works: the same clone test
   passes when git is started inside it (run 47472462463).
3. **A terminal opened in a project showed**
   `PS Microsoft.PowerShell.Core\FileSystem::\\?\C:\Users\me\repo>` as its prompt,
   because the canonical path had been passed to the shell as its working directory
   (owner report on PC1; PR #4158 now passes the plain form at the terminal
   boundary).

## Repro

```rust
let p = std::fs::canonicalize(r"C:\Users\me\repo")?;
println!("{}", p.display());                        // \\?\C:\Users\me\repo
assert_eq!(p, std::path::Path::new(r"C:\Users\me\repo"));   // fails
std::process::Command::new("git")
    .arg("--git-dir").arg(p.join(".git")).arg("count-objects")
    .status()?;                                     // "not a git repository"
```

Node does not hit this: `path.resolve` is lexical and returns `C:\...`, which is why
GOAT 1 (Node) never produced verbatim paths.

## Cause

Rust documents it: "On Windows, this converts the path to use extended length path
syntax". The `\\?\` prefix tells Win32 to skip its normalization (Microsoft's naming
a file page), which is why `canonicalize` uses it: the result is exact and may exceed
MAX_PATH.

Most other software stores and expects the plain form. Task Scheduler keeps whatever
string it was given, and installers and people write `C:\...`. Rust compares paths by
component, and a verbatim disk prefix is a different prefix from a plain disk prefix,
so `\\?\C:\a` and `C:\a` are unequal even though they name one file. Git for Windows
does not accept a verbatim path as an argument (OBSERVED in the runs above).
PowerShell's FileSystem provider shows a provider-qualified path when it cannot
express its location as a drive path (INFERRED from the prompt).

## Workaround

Convert to the plain form at every boundary, and only when the conversion is exact:

- Drop `\\?\` (or turn `\\?\UNC\server\share` into `\\server\share`) only when the
  plain form names the same file: a drive or UNC root, at most 258 UTF-16 units, and
  no component that Win32 would rewrite (`.` or `..`, a trailing dot or space, a
  reserved name such as `NUL` or `COM1`, a forbidden character). Leave everything
  else, including `\\?\Volume{...}` and long paths, verbatim. The `dunce` crate
  implements this rule, and GOAT's `verbatim::plain_path` follows it.
- Compare paths after simplifying both sides. When reading a value that older builds
  stored, accept both spellings: GOAT's updater now accepts a verbatim or plain
  `<Command>` in an existing task and writes the plain form (PR #4129).
- Give external programs (git arguments, a shell's working directory, a task
  definition) the plain form, and keep the verbatim form only inside your own process
  where long paths matter.

A blind string replace of the prefix is unsafe: for the inputs listed above, the plain
form names a different file or none.


---


# a minimal Windows child environment can prevent a Bun producer from starting

## Symptom

OBSERVED: OpenCodex's commit reports that its Windows CI producer child closed
without a protocol line, and the parent reported `harness_failure` and
`inconclusive`. The child had a replacement environment with only three
application variables. The same commit reports that a subsequent Windows shard
containing the affected tests went green after several fixes, including adding
Windows variables to that environment. It does not isolate which variable fixed it.

## Repro

On Windows with Bun installed, save this as `probe.js` and run `bun run probe.js`.
It compares the entry-point output and exit status with and without the variables
the project forwarded. Run it on the same Bun version and machine as a failing
child; this probe has not itself been verified on Windows.

```js
const { spawnSync } = require("node:child_process");
const minimal = { TZ: "UTC", NO_COLOR: "1" };
const forwarded = { ...minimal };
for (const key of ["SystemRoot", "windir", "TEMP", "TMP"]) {
  if (process.env[key]) forwarded[key] = process.env[key];
}
for (const [name, env] of [["minimal", minimal], ["forwarded", forwarded]]) {
  const result = spawnSync(process.execPath, ["-e", "console.log('entry reached')"],
    { env, encoding: "utf8" });
  console.log(name, { status: result.status, error: result.error?.message,
    stdout: result.stdout, stderr: result.stderr });
}
```

## Cause

The explicit `env` passed to the producer spawn replaces the ordinary inherited
child environment. The commit author's diagnosis is that without `SystemRoot`,
the Windows loader cannot resolve system DLLs required by that Bun executable;
the source forwards `SystemRoot`, `windir`, `TEMP`, and `TMP` from the parent.
INFERRED: a minimal replacement environment can remove state required by a
particular Windows child. The commit does not independently demonstrate that
`SystemRoot` alone was responsible, or establish that every executable fails
without it.

## Workaround

For a deliberately restricted Windows child environment, explicitly forward the
OS bootstrap variables the child needs from the parent, with case-insensitive
lookup if the environment has been copied into a case-sensitive map. OpenCodex
forwarded `SystemRoot`, `windir`, `TEMP`, and `TMP`. Keep application credentials
and configuration outside the allowlist when isolation requires it; test the
actual executable and its dependencies in Windows CI.

## Verification note

The incident and shard result are reported in the cited commit; the standalone
probe and the claimed loader mechanism were not independently verified here.
The shard contained other fixes, so its result alone does not establish a
single-variable cause. No particular Bun or Windows version was recorded there.


---


# cmd.exe refuses a UNC working directory, so every .cmd shim breaks when your terminal is opened inside a WSL or network path

## Symptom

An install or a build fails before it does anything, with a warning about the
current directory rather than about your command:

```
'\\wsl.localhost\Ubuntu\home\me\project'
CMD.EXE was started with the above path as the current directory.
UNC paths are not supported.  Defaulting to Windows directory.
```

Then whatever followed runs in `C:\Windows` and cannot find your project. The
realistic trigger is not a network share — it is opening a terminal inside a WSL
directory, or launching a task from an editor whose workspace lives there.

What makes it confusing is that the command itself is fine. `npm`, `yarn`, and
`corepack` are all `.cmd` shims, so any of them hops through cmd.exe and inherits
the refusal, while the same command run from `C:\` works perfectly.

## Repro

```
C:\> pushd \\wsl.localhost\Ubuntu\home\me
C:\> cmd /c npm --version
'\\wsl.localhost\Ubuntu\home\me'
CMD.EXE was started with the above path as the current directory.
UNC paths are not supported.  Defaulting to Windows directory.
```

PowerShell has no such limitation and will happily sit in that directory, which is
why the failure appears only for the subset of tools that shell out through
cmd.exe.

## Cause

cmd.exe cannot hold a UNC path as its current directory. The limitation is
historical — the current directory is a drive-relative concept in its model, and a
UNC path has no drive — and it has never been lifted. When cmd.exe starts in one,
it prints the warning and silently relocates to the Windows directory rather than
failing outright.

That silent relocation is the whole problem. The process keeps going with a
working directory nobody chose, so downstream failures are about missing files
rather than about the directory, and the warning that explains it scrolls past
above the real error.

POSIX has no equivalent: a network mount is an ordinary path, and a shell can
chdir into it like anywhere else. So code that shells out through a `.cmd` shim
picks this up on Windows only, and only for users whose project lives on a UNC
path — which increasingly means anyone working in WSL from a Windows terminal.

## Workaround

Run the shim from a local directory and pass absolute paths:

```powershell
Push-Location -LiteralPath $env:TEMP     # any drive-backed directory
try   { & $CommandPath @Arguments }      # shim now starts on a real drive
finally { Pop-Location }
```

The arguments still name the UNC location, which is fine — cmd.exe objects to
being IN one, not to being handed one.

The other durable answer is to map the UNC path to a drive letter with
`net use` or `pushd` (which does it automatically and cleans up on `popd`), so
the working directory is drive-backed for everything downstream.

Do not silence the warning without fixing the directory. The relocation happens
either way, and the message is the only clue about why your build cannot see its
own files.

---

`wsl-unc-rejects-nt-acl` is the other half of the WSL UNC story: there a security
operation has nothing to act on. Here the path is refused as a working directory
by one specific shell, and everything that hops through that shell inherits it.


---


# A test that chdir()s into a temp dir and deletes it cannot exist on Windows: the process's own cwd is locked

## Symptom

A regression test for "the CLI survives being launched from a deleted directory" passes on macOS
and Linux and fails on Windows in its SETUP, before the assertion:

```
error: EBUSY: resource busy or locked, rm 'C:\Users\user\AppData\Local\Temp\ocx-unlinked-cwd-3epkdD'
      at removeTreeWithRetry (tests/helpers/remove-tree.ts:28:83)
(fail) cli wiring > interactiveGuardOk safely evaluates without throwing when cwd is unlinked [2611.94ms]
```

The 2.6 s is the retry helper spending its whole 50 × 50 ms budget on an operation that can never
succeed, then rethrowing.

## Repro

```ts
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "cwd-lock-"));
process.chdir(dir);
rmSync(dir, { recursive: true, force: true });   // POSIX: fine. Windows: EBUSY, every time.
console.log(process.cwd());                       // POSIX prints the dead path; never reached on Windows
```

## Cause

POSIX unlinks a NAME. A process standing in a directory keeps a valid handle to the inode
after the name is gone, so `rmdir` succeeds and `getcwd()` starts failing with ENOENT — which is
exactly the state the test wants to exercise.

Windows holds the current directory as an open handle without `FILE_SHARE_DELETE` for as long
as it IS the current directory. Deleting it is refused with `ERROR_SHARING_VIOLATION`
(`EBUSY`) until some process `chdir`s elsewhere. There is no "directory exists but has no
name" state to enter, so the precondition is unreachable, not merely slow.

This is a different failure class from an unowned child holding a handle
(`async-child-holds-dir-after-stop`): the holder here is the test process itself, and no amount
of waiting or reaping changes that.

## Workaround

Skip the case on Windows, with the platform fact in the predicate's comment so it reads as a
boundary rather than a muted failure:

```ts
// Windows locks a process's cwd: it cannot be unlinked, so the state under test
// cannot exist there. The cwd-healing code path is covered separately.
test.skipIf(process.platform === "win32")("... when cwd is unlinked", () => { /* unchanged */ });
```

Two tempting alternatives are wrong:

- **`chdir` back to the original directory before deleting.** The delete now succeeds and
  the test runs `interactiveGuardOk()` from a perfectly valid cwd, asserting nothing.
- **Inventing a Windows-reachable "bad cwd"** (a revoked ACL, a dropped drive mapping). That
  exercises a different failure mode dressed up to keep the checkmark green.

A skip is honest here because there is no coverage to lose: the platform cannot enter the
state. If Windows coverage of the guard's throw branch is wanted, it belongs in a separate test
that injects the throw directly.


---


# Debian can provide AT-SPI without the gdbus command

Applies: linux
Seen on: linux debian 13 · goat-si/goat#2247

## Symptom

OBSERVED on Debian 13: an accessibility helper reported that AT-SPI did not answer and suggested installing at-spi2-core, although AT-SPI was installed and answering. The helper could not start `gdbus`, which it used for its focus probe.

## Repro

Not rerun here. On a minimal Debian 13 system with `at-spi2-core` installed but `libglib2.0-bin` absent, check `command -v gdbus` and run an accessibility helper that shells out to gdbus. The reported smoke test failed readiness while a separate AT-SPI client listed the app.

## Cause

The AT-SPI service and the `gdbus` command are separately packaged. An application that invokes the command needs both; conflating an executable spawn failure with a bus failure gives a misleading diagnosis.

## Workaround

Install `libglib2.0-bin` on Debian and report a missing executable separately from a failed bus call. In the report, installing that package alone changed the smoke test from failure to passing readiness and interaction checks.


---


# every Windows dispatcher accepts your .sh and exits 0 without running it, because Git for Windows registered the extension and gave it nothing to do

## Symptom

A config, a hook, a task or an npm script points at `something.sh`. It never runs.
There is no error. The exit code is 0. Whatever launched it records success, and any
check that asserts "the step completed" passes.

If you instead spawn the file directly from a runtime you get `EFTYPE` — an exec
format error, not `ENOENT` — which sends you looking for a corrupt file rather than a
missing interpreter.

## Repro

One script, six ways to start it. Measured on Windows 11 with Git for Windows installed:

```
hook.sh contains:  #!/bin/bash
                   echo MARKER_OK

CreateProcess direct (spawn)   code=null  err=EFTYPE
cmd /c hook.sh                 code=0     out=""      <- ran nothing, said success
cmd /c call hook.sh            code=0     out=""
cmd /c start /wait hook.sh     code=0     out=""
powershell  & hook.sh          code=0     out=""
bash hook.sh                   code=0     out="MARKER_OK"
```

And the two registry facts behind it:

```
assoc .sh   ->  .sh=sh_auto_file
echo %PATHEXT%  ->  .COM;.EXE;.BAT;.CMD;.VBS;.VBE;.JS;.JSE;.WSF;.WSH;.MSC;.CPL
```

Only the last row does the thing you asked for.

## Cause

Two facts stack into silence.

`.sh` is **not an executable type**. It is not a PE image, it is not `.bat` or
`.cmd`, and it is not in `PATHEXT`. `CreateProcess` therefore refuses it outright,
which is the `EFTYPE`. Nothing in the Windows loader reads a shebang.

But `.sh` **is associated** — Git for Windows registers it as `sh_auto_file`. So the
shell-level dispatchers do not refuse it. They resolve the association, find it has no
executing verb, do nothing, and return success. An association that exists but does
nothing is worse than no association at all, because "no association" produces an error
someone can read.

The result is that the loud path and the silent path disagree, and the one your
automation is more likely to take is the silent one.


## Workaround

Name the interpreter and pass the script as an argument. Never hand a `.sh` to a
Windows dispatcher and hope:

```
bash "C:/path/to/hook.sh"          # not: hook.sh
"%WH_BASH%" "%~dp0hook.sh"         # from a .cmd, with an absolute interpreter
```

Resolve that `bash` to an absolute path rather than trusting the bare name — see
`bash-on-path-may-be-wsl` for what the bare name can resolve to on a stock machine.

If you are generating dispatch for other people's scripts, the robust shape is to
record the interpreter next to the script rather than inferring it from the suffix,
which is `caller-picks-interpreter-not-shebang`.

## Why registering an association is the unsafe fix

The tempting repair is to point `.sh` at an interpreter through `assoc`/`ftype`, or to
have your tool prepend `bash` to any command containing `.sh`. Both look like they
work and both are traps: the first is a machine-wide change your software has no
business making and that behaves differently on every user's box, and the second
double-dispatches when the command already names an interpreter, so
`bash script.sh` becomes `bash bash script.sh`. win-hooks hit exactly that and works
around it by keeping its hook names extensionless.

## Why this is not the other two extension cases

`pathext-bare-name-enoent` is about a name with **no** extension: PATHEXT is consulted,
finds nothing, and you get `ENOENT`. Here the name has an extension, so PATHEXT is
never consulted at all.

`caller-picks-interpreter-not-shebang` is about an interpreter that was **already
chosen** and runs the file in the wrong language, failing loudly with a SyntaxError.
Here nobody chose an interpreter and nothing ran.

Same family, three different outcomes: loud refusal, loud mis-execution, and silence.



---


# dynamic import of an absolute path works on POSIX and throws ERR_UNSUPPORTED_ESM_URL_SCHEME on Windows, because C: reads as a protocol

## Symptom

Code that loads a module computed at runtime — a plugin, a generated file, a test
fixture — runs everywhere and dies only on Windows:

```
TypeError [ERR_UNSUPPORTED_ESM_URL_SCHEME]: Only URLs with a scheme in:
file, data, and node are supported by the default ESM loader.
On Windows, absolute paths must be valid file:// URLs.
Received protocol 'd:'
```

The message is unusually good — it tells you the fix — but it arrives at runtime,
in whatever code path builds the specifier, which is often a rarely exercised one.

## Repro

```js
import { resolve } from "node:path";
const file = resolve("plugin.mjs");
await import(file);
```

```
PS> node load.mjs
TypeError [ERR_UNSUPPORTED_ESM_URL_SCHEME]: ... Received protocol 'd:'
```

```
$ node load.mjs      # macOS / Linux — loads fine
```

## Cause

`import()` takes a URL, not a path. It accepts a bare relative specifier, and it
accepts a `file:` URL. An absolute POSIX path happens to work as a third case
because `/home/u/x.mjs` parses as a root-relative URL.

An absolute Windows path does not get that coincidence. `D:\work\x.mjs` parses as
a URL whose scheme is `d:`, and the ESM loader supports `file:`, `data:`, and
`node:` only. The drive letter, the thing that makes the path absolute, is exactly
what makes it an unsupported protocol.

Two adjacent traps in the same family:

- `require()` accepts absolute paths on both platforms, so code converted from
  CommonJS to ESM acquires this bug at the moment of conversion.
- A cache-busting query string (`${file}?v=${Date.now()}`) makes the specifier
  even more URL-shaped without fixing the scheme, so it fails identically.

## Workaround

Convert with the function built for it:

```js
import { pathToFileURL } from "node:url";
await import(pathToFileURL(file).href);
```

`pathToFileURL` also percent-encodes characters that are legal in a path and
special in a URL — `#`, `?`, and spaces — which manual `"file://" + path` string
building silently gets wrong. Never hand-build the URL; the three-slash form,
the drive letter, and the encoding all have to be right at once.

If you keep a cache-buster, append it to the `href`, after the conversion.

---

`esm-is-main-file-url` is this trap's mirror image: there, code builds a URL from
a path by concatenation and the comparison silently fails. Here, code passes a
path where a URL is required and the loader refuses loudly. Same underlying
confusion, opposite failure mode.


---


# ELECTRON_RUN_AS_NODE inherited from an Electron backend makes Electron apps started below it run as Node and exit without a window

Applies: macos · linux
Seen on: macos 27.0 arm64 · first-party probe 2026-12-07; macos 27 arm64 · pingdotgg/t3code#26966; linux version-unrecorded · pingdotgg/t3code#16456

## Symptom

An Electron app started from an agent's shell tool, or from anything else running under an
Electron app's Node-mode backend, never opens if its `runAsNode` fuse is on (the default).
Started bare it exits 0 at once with no output; started with an app or Chromium flag it dies with
Node's error:

```
<app binary>: bad option: --remote-debugging-port=9222      (exit 9)
```

OBSERVED in T3 Code (Nightly) on macOS 27 (pingdotgg/t3code#26966): a Claude agent's Bash tool
printed `ELECTRON_RUN_AS_NODE=1`, and `/Applications/Slack.app/Contents/MacOS/Slack
--remote-debugging-port=9222` started from that shell ran as plain Node and exited, so agents
that drive desktop apps over CDP could not start them. pingdotgg/t3code#16456 shows the same
variable in provider sessions of the Linux AppImage build. GOAT 2's desktop README carries the
first-party version: launching the app from a GOAT thread needs `env -u ELECTRON_RUN_AS_NODE`,
because GOAT exports the variable to its threads.

## Repro

First-party probe, macOS 27.0 arm64, VS Code Insiders (Electron 42.7.1). Check the fuse first,
without executing the app. Run the probe only if this prints `on in every slice` (a universal
binary carries one fuse wire per architecture): with the fuse off the binary
ignores the variable, and every line below launches the GUI app instead.

```sh
python3 - "/Applications/Visual Studio Code - Insiders.app" <<'EOF'   # reads the fuse wire; executes nothing
import sys
d = open(sys.argv[1] + "/Contents/Frameworks/Electron Framework.framework/Electron Framework", "rb").read()
S = b"dL7pKGdnNz796PbbjQWNKmHXBZaB9tsX"   # the sentinel @electron/fuses looks for; one per architecture slice
states, i = [], d.find(S)
while i >= 0:
    v, n = d[i + 32], d[i + 33]                  # wire version, wire length, then one byte per fuse
    w = d[i + 34 : i + 34 + n]
    states.append(chr(w[0]) if v == 1 and n > 0 and len(w) == n else "?")
    i = d.find(S, i + 1)
ok = states and all(s == "1" for s in states)
print("runAsNode fuse:", "on in every slice" if ok else "NOT on in every slice " + repr(states) + "; do not run the probe")
EOF
```

With the fuse on, every line runs the binary in Node mode, so no window opens:

```sh
B="/Applications/Visual Studio Code - Insiders.app/Contents/MacOS/Code - Insiders"
ELECTRON_RUN_AS_NODE=1 "$B" </dev/null; echo "exit=$?"
#   exit=0, no window, no output: Node read an empty script from stdin
ELECTRON_RUN_AS_NODE=1 "$B" --remote-debugging-port=9222 </dev/null; echo "exit=$?"
#   <app binary>: bad option: --remote-debugging-port=9222, exit=9
ELECTRON_RUN_AS_NODE=1 "$B" -e 'console.log(process.versions.electron, String(process.type))'
#   42.7.1 undefined: Electron's runtime, but no browser process
```

Check a shell for the leak without printing its environment:

```sh
if [ -n "${ELECTRON_RUN_AS_NODE+x}" ]; then echo set; else echo unset; fi
```

## Cause

`ELECTRON_RUN_AS_NODE` is an ordinary environment variable that every Electron binary reads at
startup: "Starts the process as a normal Node.js process." Desktop apps that run a backend on
their own binary set it on that child (T3 Code's `DesktopBackendConfiguration`, GOAT's
backend). Unless that child deletes it again, it is inherited by everything spawned below it:
provider sessions, agent shell tools, terminals that do not scrub it. The next Electron app
launched from there starts in Node mode. With no arguments Node reads a script from stdin and
exits 0; with app or Chromium flags Node rejects them as bad options.

Apps built with the `runAsNode` fuse off ignore the variable and start normally; on the probe Mac
the Claude, Grok Bot and Obsidian apps had it off and the other 11 Electron apps had it on. So the
failure looks app-specific, and a launch that works for one app proves nothing for the next.

## Workaround

- In a backend that needs Node mode, delete `ELECTRON_RUN_AS_NODE` from its own environment at
  startup, before it spawns sessions, shells or tools (GOAT 2's forge helper does this at
  `main.ts:9`), and set it explicitly only on the children that must run as Node
  (`electron-execpath-child-launches-gui-app`).
- From an affected shell: `env -u ELECTRON_RUN_AS_NODE <app> ...`, or `unset ELECTRON_RUN_AS_NODE`
  first (the workaround in t3code#26966 and GOAT 2's README).
- When shipping an Electron app that never needs Node mode, turn the `runAsNode` fuse off. Electron
  recommends it as a security mitigation, and it makes the app immune to this leak. Its own
  `child_process.fork()` then throws, so move such children to `utilityProcess`.


---


# $env:USERDOMAIN is not your identity

## Symptom

An ACL/permissions script builds a principal as `"$env:USERDOMAIN\$env:USERNAME"`
and passes it to `icacls`. It works on the dev machine, then fails on a renamed
computer, a Microsoft-account login, or an AzureAD-joined machine: icacls cannot
resolve the principal, the grant fails, and if the code fails closed, the whole
feature dies.

## Repro

```powershell
# On a workgroup (non-domain) machine:
$env:USERDOMAIN          # -> COMPUTERNAME, not a domain
# Microsoft-account login: local profile name != account name
icacls secret.txt /grant "$env:USERDOMAIN\$env:USERNAME:(R)"
# -> "No mapping between account names and security IDs was done."
```

## Cause

`USERDOMAIN` is always set — on a workgroup machine it silently holds the computer
name, so `domain ? "domain\user" : user` fallbacks never fire. Both variables are
also plain environment values, writable by whatever launched the process, which
makes them attacker-influenceable in a permissions path.

## Workaround

Use the SID, which is what the token actually carries and which icacls accepts
directly:

```powershell
$sid = [System.Security.Principal.WindowsIdentity]::GetCurrent().User.Value
icacls secret.txt /grant "*${sid}:(R)"
```

The referenced production fix replaced the env-derived principal with the current
token's SID for exactly the failure modes above.

## GOAT 2 occurrence (2026-12-07)

GOAT 2's host made its private staging folders (client tokens, keys) owner-only with
`icacls <dir> /inheritance:r /grant:r %USERDOMAIN%\%USERNAME%:(OI)(CI)F`. Where that
name maps to no SID (a renamed account, some Microsoft or Entra accounts, a
scheduled-task environment), staging failed. Because the grant ran after the
inheritance was removed, a failed grant could also leave the folder with no entry at
all (`icacls-inheritance-r-empty-dacl`).

PR #4167 (merged as `15171dec31`) drops both the environment lookup and `icacls`. It
writes the owner-only descriptor in one `SetSecurityInfo` call (the token's SID as
owner, a protected DACL, one OI|CI full-access entry) and reads it back before
trusting it. NOT RUN: the PR's PC1 check with `USERDOMAIN=NO-SUCH-DOMAIN` (fail
before, pass after) is still listed as pending in its public record.


---


# Spreading {...env, PATH} leaves the old Path sitting next to it

## Symptom

JS code overrides PATH for a child process: `{...process.env, PATH: shimDir}`.
On Windows the child sometimes resolves tools from the ORIGINAL path anyway —
the shim directory is ignored, intermittently, depending on which library reads
the env.

## Repro

```js
// Windows: process.env has key "Path" (registry casing)
const env = { ...process.env, PATH: "C:\\shims" };
// env now has BOTH "Path" (inherited) and "PATH" (yours).
// Consumers reading env.Path, or iterating keys first-match, use the old list.
```

## Cause

Windows environment variable NAMES are case-insensitive, but JS objects are
case-sensitive. The inherited key is usually `Path`; adding `PATH` creates a
duplicate rather than replacing it. Which one wins depends on the consumer —
CreateProcess dedupes one way, Node libraries another.

## Workaround

- Find the existing key case-insensitively and overwrite THAT key:
  `const k = Object.keys(env).find(x => x.toUpperCase()==="PATH") ?? "PATH"`.
- Never introduce a second casing into a copied env (the referenced fix's
  lookup() does exactly this).

## 2026-09-23 first-party CI occurrence

In OpenCodex's `tests/server/proxy-env.test.ts`, a table assigned `ALL_PROXY`
and `all_proxy` to different proxy URLs, including a SOCKS-only expectation.
Windows treats the names as one variable, so the later assignment replaced the
earlier one and the SOCKS proxy was absent. CI run 35816090505 exposed it on
`windows-latest`; PR #5634 makes the Windows assertion match the collapsed
environment instead of skipping the test.

## 2026-12-07 first-party Rust occurrence (GOAT 2)

The same trap without JavaScript. GOAT 2 keeps a child's environment in a
`BTreeMap<String, String>`, and when a provider CLI fails to start it checks whether
the binary exists in order to classify the failure. That check read
`env.get("PATH").unwrap_or("/usr/bin:/bin")`: a case-sensitive key on a map whose key
was spelled `Path`. On PC1 the check therefore searched `/usr/bin:/bin`, and spawn
failures were classified against a POSIX PATH. PATHEXT was read the same way.

How Windows spells it (OBSERVED on Devin's clean Windows Server 2022): `Path` in the
process environment, in HKCU (REG_EXPAND_SZ), in HKLM (REG_SZ) and in a scheduled
task's environment. PATHEXT exists only in HKLM.

`std::env::var("PATH")` is case-insensitive on Windows because it asks the OS. The
trap appears once the environment is copied into your own map. PR #4150 looks the
name up exactly, then, on Windows, as the first key equal to it ignoring ASCII case.


---


# Appending to $env:Path and saving to User PATH copies Machine PATH in

## Symptom

After an installer "adds one directory to PATH", the user's User PATH suddenly
contains the entire system PATH — duplicated. Future Machine PATH changes get
shadowed by the stale copy, and the PATH grows every time the pattern runs.

## Repro

```powershell
# The innocent-looking pattern:
[Environment]::SetEnvironmentVariable('Path', $env:Path + ';C:\tools', 'User')
# $env:Path is the MERGED Machine+User view — you just wrote all of it into User.
```

## Cause

`$env:Path` is the process-level merge of Machine and User PATH. Using it as
the base for a User-scope write permanently copies every Machine entry into the
User value. The corruption is silent and compounds across installers.

## Workaround

```powershell
$userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
if ($userPath -notlike "*C:\tools*") {
  [Environment]::SetEnvironmentVariable('Path', "$userPath;C:\tools", 'User')
}
```

Read the specific scope, append only the missing entry. The referenced fix
replaced the merged-view guidance with exactly this scope-read pattern.


---


# the is-main guard built by concatenating file:// with argv[1] can never be true on Windows, so your CLI exits 0 doing nothing

Applies: windows · macos
Seen on: macos 26.6.2 arm64 · first-party probe 2026-12-07

## Symptom

A dual-purpose ESM module — importable as a library, runnable as a CLI — runs on
Windows, prints nothing, and exits 0. No error, no stack, no usage text. It works
on macOS and Linux.

The guard looks correct and is the shape half the ecosystem copied out of CommonJS
`require.main === module`:

```js
const isDirect = process.argv[1] !== undefined
  && import.meta.url === `file://${process.argv[1]}`;
if (isDirect) main(process.argv.slice(2));
```

On Windows that comparison is false for every possible invocation. `main()` is
never called, so the process falls off the end of the module and exits cleanly.
Exit code 0 is the worst part: every wrapper, CI step, and installer treats it as
success.

## Repro

```js
// whoami.mjs
console.log("meta:", import.meta.url);
console.log("argv:", process.argv[1]);
console.log("equal:", import.meta.url === `file://${process.argv[1]}`);
```

```
PS> node whoami.mjs
meta: file:///D:/work/whoami.mjs
argv: D:\work\whoami.mjs
equal: False
```

```
$ node whoami.mjs        # macOS / Linux
meta: file:///home/u/whoami.mjs
argv: /home/u/whoami.mjs
equal: true
```

The POSIX case works by coincidence: an absolute POSIX path starts with `/`, so
`"file://" + "/home/u/x.mjs"` accidentally produces the correct three-slash URL.

## Cause

`import.meta.url` is a real `file:` URL. A Windows one is
`file:///D:/work/whoami.mjs`: three slashes, a drive letter, forward slashes, and
percent-encoding for anything non-ASCII. `process.argv[1]` is a plain Win32 path,
`D:\work\whoami.mjs`. Concatenation produces `file://D:\work\whoami.mjs`, which
differs in the slash count, the separator direction, and the encoding — three
independent reasons the strings cannot match.

A space in the path breaks it a fourth way (`%20` in the URL, a literal space in
argv), and on a case-differing drive letter a fifth.

The adjacent trap, which bites on every OS: even a correctly built URL compares
unequal when the script is reached through a symlink, because `import.meta.url`
reports the realpath while `argv[1]` preserves the link. That is how npm global
bins and plugin caches invoke things, so a guard can pass your local test and skip
`main()` for every installed user.

## Workaround

Compare resolved paths, not strings, and resolve both sides:

```js
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

const isDirect = (() => {
  try {
    if (process.argv[1] === undefined) return false;
    const self = realpathSync(fileURLToPath(import.meta.url));
    let invoked = process.argv[1];
    try { invoked = realpathSync(invoked); } catch { /* keep unresolved */ }
    return self === invoked;
  } catch { return false; }
})();
```

`fileURLToPath` handles the drive letter, the slashes, and the percent-decoding.
The `realpathSync` pair handles the symlink. On Node 20.11+ and Bun, `import.meta.main`
does all of this for you and is the right answer when you can require that version.

Never reach for `import.meta.url.endsWith(basename)` as the quick fix: it fires for
any file with the same name anywhere on the machine.

---

Worth its own entry because the failure is silent and exit-0. The corpus's other
path traps are about *finding* things — `node-path-host-delimiter` is the PATH-list
separator, `pathext-bare-name-enoent` is extension resolution. This one is about
*identity*: two spellings of the same file that Windows makes unequal.

## macOS observation (2026-12-07)

OBSERVED: On macOS a space in the script path makes the concatenated file URL differ because import.meta.url percent-encodes it; plain POSIX paths without special characters can still match. On macOS 26.6.2 arm64 with Node v26.14.0, the following isolated probe returned `guard: false exit: 0`:

```sh
node -e 'const fs=require("fs"),os=require("os"),p=require("path"),cp=require("child_process");const d=fs.mkdtempSync(p.join(os.tmpdir(),"fpm audit "));const f=p.join(d,"main.mjs");fs.writeFileSync(f,"console.log(import.meta.url === `file://${process.argv[1]}`)\n");const r=cp.spawnSync(process.execPath,[f],{encoding:"utf8"});console.log("guard:",r.stdout.trim(),"exit:",r.status);fs.rmSync(d,{recursive:true,force:true})'
```


---


# Explorer can open the wrong folder when a Windows path contains forward slashes

## Symptom

A launcher passes a valid-looking drive path such as `C:/repo` to Explorer and a
folder opens, but it is not the requested folder. A reveal operation using
`/select` may likewise need a Windows-style path.

OBSERVED in source, not as a recorded live run: GOAT's folder-launch comment says
“Explorer reads `/` as a switch” and “silently opens a default folder instead of
the target.” Its reveal test comments that Explorer's `/select` requires Windows
separators. The tests inspect launch arguments; they do not establish a real
Explorer outcome.

## Repro

Historical comparison to try on Windows, not run for this draft. Everything lives in a new temporary folder:

```powershell
$d = New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-explorer-" + [guid]::NewGuid().ToString("N")))
$f = Join-Path $d 'sample.txt'
Set-Content -LiteralPath $f -Value 'test'
& explorer.exe ($d.FullName.Replace('\', '/'))
& explorer.exe $d.FullName
& explorer.exe ('/select,' + $f.Replace('\', '/'))
& explorer.exe ('/select,' + $f)
```

Inspect the windows manually, then remove the folder with `Remove-Item -LiteralPath $d -Recurse`. The source evidence does not establish the exact result of this particular command on every Windows version.

## Cause

INFERRED from the source comment: Explorer's command-line interpretation of `/`
as switch syntax conflicts with forward slashes embedded in a path argument.
The `/select` source comment identifies the same separator boundary for reveal;
the exact parsing of that form has not been independently verified here.

## Workaround

At the Explorer invocation boundary, convert forward slashes in the Windows
filesystem path to backslashes before building the folder or `/select` argument.
GOAT does this with `target.replaceAll("/", "\\")`; retain the `/select` switch
itself. Apply the conversion to the path, not arbitrary command-line options.

## Verification note

No Windows reproduction was run in this round. The source comments describe the
failure and intended fix; the argument tests mock the Explorer launch. Both the
sample commands and the precise parser explanation remain to be verified on Windows.


---


# ext4 can reuse a deleted file inode immediately

Applies: linux
Seen on: linux version-unrecorded · lidge-jun/opencodex@1f83564a828acdbc4e246a87db8dc872cd742501

## Symptom

OBSERVED: a Linux CI test failed because its inode-based guard assumed a replacement would have a different inode. A recorded ext4 probe reused the inode in 100 of 100 unlink and recreate cycles; ctime differed in those trials. The source infers that the prior memo could credit the replacement with the original file’s hardening.

## Repro

On an ext4 filesystem, repeatedly stat a file, unlink it, create a new file at the same path, and compare device and inode numbers. Reuse depends on filesystem allocation; this sketch was not run here.

## Cause

Once an unlinked inode is free, the filesystem may reuse its number. INFERRED: a cached `dev:ino` pair cannot establish that a later pathname names the original file.

## Workaround

The cited memo adds nanosecond ctime and repeats hardening on changes or unverifiable identity. This was effective in the recorded trials, but timestamps and inode numbers are not a universal proof against replacement; hold an open descriptor or use a stronger synchronization protocol when identity is security-critical.


---


# Creating a Windows file symlink can require a privilege or Developer Mode

## Symptom

OBSERVED: the commit says four fixture cases failed before their assertions because creating a file symlink needs Developer Mode or administrative privilege on that host. The test probes `EPERM` and skips explicitly.

## Repro

On Windows under a standard account without Developer Mode or symbolic-link privilege, in an empty temporary directory, run Node `require('node:fs').symlinkSync('target.txt', 'link.txt', 'file')`. On an account allowed to create links, the same call can succeed. This standalone reproduction has not been independently run here.

## Cause

Windows restricts symbolic-link creation based on privilege and configuration; support cannot be inferred merely from the filesystem.

## Workaround

Probe the capability and report or handle denial explicitly. Enable the relevant capability when appropriate; do not treat a skipped link test as a successful test of link behavior.

GOAT's profile preparation copies user rule files on Windows; its source comments that links need elevation. It refreshes those copies on launch and preserves files the profile owns or has edited. Copying is an option when live link semantics are not required; this source does not record an actual privilege failure.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# building a file URL with a URL library percent-encodes the backslashes, so the database that exists cannot be opened

## Symptom

A connection string built from a real path fails on Windows and only on Windows.
SQLite says the file is missing; the file is right there.

```
unable to open database file
```

Printing the DSN shows why, once you look closely:

```
file:C%3A%5CUsers%5Cme%5Cstate.sqlite?mode=ro
```

Every separator is `%5C` and the drive colon is `%3A`. The URL is well-formed and
points nowhere.

## Repro

```go
u := url.URL{Scheme: "file", Path: `C:\Users\me\state.sqlite`}
u.String()   // file:C:%5CUsers%5Cme%5Cstate.sqlite
```

And the POSIX input that hides it, because it needs no conversion:

```go
u := url.URL{Scheme: "file", Path: "/home/me/state.sqlite"}
u.String()   // file:///home/me/state.sqlite
```

Which library you use decides whether you meet this at all. Checked on Node
v24.17.0:

```js
const u = new URL("file:");
u.pathname = "C:\\Users\\me\\state.sqlite";
u.href;   // "file:///C:/Users/me/state.sqlite" — WHATWG converts it for you
```

That is not a reason to relax. It means the same logic is correct in one language
and broken in another, so a port, a rewrite, or a second service in a different
stack acquires the bug silently.

## Cause

A backslash is an ordinary character in a URL path, not a separator, so a
general-purpose URL type percent-encodes it as data. Go's `net/url` does exactly
that, and it is right to: it was handed a string that was never a URL path.

The WHATWG URL standard carves out an exception — for special schemes, `file:`
among them, a backslash is treated as a forward slash — which is why browser-shaped
implementations like Node's `URL` quietly do the right thing. Go's `net/url`,
Python's `urllib.parse.urlunparse`, and most DSN builders follow the RFC rather
than that living standard, so they do not.

Two things have to happen for a Windows path to become a valid file URL, and a
generic builder does neither:

1. Separators must be converted to forward slashes BEFORE the value reaches the
   URL type, or they are encoded as data.
2. A drive-absolute path needs a leading slash, because `file:` plus `C:/...`
   yields two slashes where the form wants three. `file:///C:/...` is correct.

## Workaround

Use the purpose-built conversion when your runtime has one — Node's
`pathToFileURL` and Python's `pathlib.Path.as_uri()` both produce the correct
form, including percent-encoding characters that are legal in a path and special
in a URL:

```js
const { pathToFileURL } = require("node:url");
pathToFileURL("C:\\Users\\me\\state.sqlite").href;
// "file:///C:/Users/me/state.sqlite"
```

When the target is a DSN rather than a plain URL — a SQLite connection string with
query parameters, say — normalize first and build second:

```go
normalized := strings.ReplaceAll(path, `\`, "/")
if len(normalized) >= 2 && normalized[1] == ':' {
    normalized = "/" + normalized          // file:///C:/...
}
u := url.URL{Scheme: "file", Path: normalized}
```

Then assert on the result in a test: a DSN containing `%5C` is always wrong, and
that one check catches every future call site — including the one someone adds
next year in a different language.

---

`dynamic-import-needs-file-url` is the loud version of the same confusion, where
a loader refuses a path outright because the drive letter reads as a protocol.
This is the quiet version, and a different mechanism underneath: nothing is
refused, the conversion succeeds, and the separators simply become data.


---


# new URL(...).pathname of a file: URL is '/D:/a/...' on Windows, so bun and node cannot open the script you just resolved

## Symptom

A test that spawns a sibling CLI script exits 1 on Windows only, and the assertion that catches
it says nothing useful:

```
(fail) dev version bump rule > the CLI rewrites only the version line
error: expect(received).toBe(expected)
Expected: 0
Received: 1
```

Worse, the case that expected a nonzero exit for malformed input stayed green: it read the
load failure as a correct rejection. Three real cases red, one false green, no message.

## Repro

```js
// tests/x.test.ts
const CLI = new URL("../scripts/tool.ts", import.meta.url).pathname;
console.log(CLI);
Bun.spawnSync(["bun", CLI]).exitCode;   // 1 on Windows
```

```powershell
PS> bun test x.test.ts
/D:/a/repo/scripts/tool.ts
```

`node` behaves the same: `error: Cannot find module '/D:/a/repo/scripts/tool.ts'`.

## Cause

A `file:` URL on Windows is `file:///D:/a/repo/scripts/tool.ts`. The URL's `pathname` is
everything after the authority, so it starts with a slash and the drive letter is just the
first path segment: `/D:/a/repo/...`. That is a valid URL path and an invalid Windows path.
On POSIX the two representations coincide, which is why the shortcut survives every other
platform.

`import.meta.url`, `import.meta.resolve`, and `new URL(specifier, base)` all produce URLs;
they are not paths. Only `fileURLToPath` performs the conversion, and it also decodes
percent-escapes (`%20`) that `pathname` would leave in place.

## Workaround

```ts
import { fileURLToPath } from "node:url";
const CLI = fileURLToPath(new URL("../scripts/tool.ts", import.meta.url));
Bun.spawnSync([process.execPath, CLI, ...args]);
```

Two habits close the false-green gap too: include the child's stderr in the assertion message
so an exit code comes with its reason, and assert the specific rejection text in negative
cases rather than "any nonzero exit".

Sibling cases: `file-url-encodes-backslash` (the reverse conversion), `esm-is-main-file-url`
and `dynamic-import-needs-file-url` (where a path must become a URL).

## Repeated occurrence: quota-reset child probes

OpenCodex's post-merge Windows run 33941712300 repeated this in two new tests:
`quota-reset-seen-store.test.ts` generated a dynamic import from `.pathname`
(empty stdout, expected `true`), while `quota-reset-observation.test.ts` passed
`.pathname` as the child script argument (exit 1). Neither assertion exposed
the child's stderr. The final passing Windows verification is separate from
that baseline; PR #3610 carries the correction and its verification status.

The two consumers require different representations: preserve `new URL(...).href`
for `import()`, but use `fileURLToPath` for the spawn script argument. Do not
repair both by stripping the leading slash or by turning the import URL into a
drive-prefixed specifier. Use `process.execPath` and consume stdout, stderr, and
the exit promise together; assert exit zero before interpreting stdout.


---


# fsyncSync on a handle opened with 'r' throws EPERM on Windows, so a durable write that reopens read-only to flush fails only there

## Symptom

A write-then-flush routine that is correct on Linux and macOS dies on Windows at the flush:

```
error: EPERM: operation not permitted, fsync
    at fsyncRegularFile (src/lib/service-secrets.ts:70)
    at writeTokenBackup (src/lib/service-secrets.ts:81)
```

The file is fully written. Nothing is locked. The same code has run for months on POSIX
runners. Every caller of the routine — token backup, replace, restore, and a child process
that calls it on startup — fails identically, which reads like a permissions problem on the
directory until you look at the flags.

## Repro

```js
import { closeSync, fsyncSync, openSync, writeFileSync } from "node:fs";
writeFileSync("probe", "x");
const fd = openSync("probe", "r");
fsyncSync(fd);      // Linux/macOS: fine. Windows: EPERM
closeSync(fd);
```

```powershell
PS> node repro.mjs
node:fs:...  Error: EPERM: operation not permitted, fsync
```

Open with `"r+"` and the same call succeeds.

## Cause

`fsync` on Windows is `FlushFileBuffers`, and `FlushFileBuffers` requires a handle with
`GENERIC_WRITE` access. A handle opened for reading only does not have it, so the kernel
refuses with `ERROR_ACCESS_DENIED`, which libuv maps to `EPERM`.

POSIX `fsync(2)` has no such rule: any descriptor for the file will do, because the flush is
about the file's dirty pages, not the descriptor's mode. That asymmetry is why "open read-only,
fsync, close" is a common idiom in code that separates the write from the durability step —
the write helper closes its own descriptor, and a later step reopens the path just to flush.

## Workaround

Open the flush handle with write access:

```ts
function fsyncRegularFile(path: string): void {
  const fd = openSync(path, "r+");   // not "r"
  try { fsyncSync(fd); } finally { closeSync(fd); }
}
```

`"r+"` fails if the file does not exist, which is the right behaviour for a flush of something
you just wrote. If the file may be read-only on disk, `O_RDWR` will fail too; in that case
flush through the descriptor the write used before closing it, which is also cheaper.

Pin it with a test that spies on `openSync` and asserts no `"r"` reaches the flush path; the
contract is invisible on POSIX otherwise. Directory handles are a separate story — Windows
cannot fsync them at all, and that path should be best-effort.

## Rust: syncing the folder after a rename (GOAT 2, 2026-12-07)

This is the directory half of the case, in Rust. POSIX atomic writers end with
`File::open(dir)?.sync_all()` so that the rename itself is durable. On Windows that
statement returns ERROR_ACCESS_DENIED (os error 5) after the rename has already
landed, so the caller reports a failed write that actually succeeded. `sync_all` is
`FlushFileBuffers`, which needs a handle with GENERIC_WRITE, and `File::open` asks
for read access only.

GOAT 2's phone pairing store (`phones::write_atomic`) and UI receipts
(`persist_ui_locked`) did this; 24 other folder syncs in the tree were already
Unix-only or best-effort. A source audit against this corpus found them
(goat-si/goat #4159). PR #4163 (merged as `6910655fb7`) runs the folder sync on Unix
only and adds a ratchet (`windows-readonly-sync`, max 0) that rejects a new unguarded
`File::open(..).sync_all()` outside `cfg(unix)`. On Linux the ratchet failed first (2
hits, `phones.rs:1343` and `remote_dispatch.rs:1355`) and passed after the fix. The GOAT lane reported that this PC1 run failed before the fix and passed after it; that result is not yet in the PR's public record.

```rust
#[cfg(unix)]
std::fs::File::open(dir)?.sync_all()?;      // POSIX: make the rename durable
// Windows: skip it, or make it best-effort and ignore the result
```



---


# Replacing PATH while keeping MSYSTEM can break Git subprocesses

## Symptom

OBSERVED: the test comment reports Git 2.55.0.windows.5 died with 0xC0000005 and no output starting git-receive-pack after PATH was replaced while MSYSTEM remained inherited.

## Repro

From Git Bash, run Node with a temporary local Git repository and local bare remote. Spawn Git for a push with an environment that retains MSYSTEM but replaces PATH with only the Git executable directory and Node directory, excluding Git usr/bin and mingw64/bin. Compare a run with MSYSTEM removed. This minimal sketch is unverified and depends on Git version and installation layout.

## Cause

The commit attributes the failure to Git not adding its shell directories when MSYSTEM is already set. The precise causal chain has not been independently checked.

## Workaround

When constructing a reduced environment, clear MSYSTEM or preserve the matching Git Bash directories. Test the actual push on the supported Git installation.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# A freshly copied Git index can miss a same-tick same-size edit

Applies: linux
Seen on: linux not-observed · racy-index failure inferred from code review; goat-si/goat@b18adb24c6

## Symptom

INFERRED from the commit’s code review: a snapshot could retain old content despite a same-tick same-size edit. The reported Linux fail-before suite covers multiple changes and does not identify this failure.

## Repro

Not run here: create and index a file, change it to equal-length content in the same filesystem timestamp tick, copy the index without preserving mtime, and run `git add -A` with `GIT_INDEX_FILE` set to the copy. Compare the staged blob against the working file. Timing and filesystem resolution matter.

## Cause

INFERRED from the code comment: Git uses the index mtime to identify potentially racy entries requiring content checks. A fresh copy can make an entry look safely older, so the unchanged stat data is trusted.

## Workaround

The implementation copies the index while preserving its original modification time, making Git recheck racy entries.


---


# Git can check out a symbolic link as a plain file containing its target

## Symptom

OBSERVED: the audit source says Git with `core.symlinks=false` checks out a link as a plain file holding its target path. No incident or captured failure is recorded.

## Repro

In a disposable Git repository containing a committed symbolic link `link.txt` to `target.txt`, clone it with `git -c core.symlinks=false clone <source> <clone>` and inspect `link.txt`: its bytes are the stored link text. A repository containing a link can be prepared on a system with link support. This standalone reproduction has not been run here.

## Cause

With core.symlinks disabled, Git preserves the link text as a regular file rather than creating a working-tree symbolic link.

## Workaround

Enable Git symlink support and re-check out only when platform capabilities and policy allow it. If interpreting a known link stub, validate the target and containment rather than treating arbitrary file contents as a trusted path.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.


---


# Git for Windows can reject NUL as the global config file

## Symptom

OBSERVED: the commit records Git for Windows 2.56 returning `fatal: unable to access 'NUL': Invalid argument` with `GIT_CONFIG_GLOBAL=NUL`, breaking fixture setup.

## Repro

In a disposable PowerShell session with Git for Windows 2.56, run `$env:GIT_CONFIG_GLOBAL='NUL'; git config --global --list`, then set it to `/dev/null` and repeat. Restore the original environment value afterward. This independent sketch has not been executed in this lane.

## Cause

The commit reports that Git for Windows rejects the Windows device spelling in this config-path use while its compatibility layer maps `/dev/null` to its null device; it does not identify the exact rejection implementation.

## Workaround

For this Git configuration override use `/dev/null` on the tested Git for Windows version, and check command success. A nonexistent file is not always equivalent to an empty global config.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# Git worktree removal on Windows can follow or leave directory junctions

## Symptom

OBSERVED: GOAT's later change states that Git for Windows before 2.54 follows junctions during worktree removal and deletes their targets, while later versions leave junctions and their parent folders behind. Its regression test checks that an external sentinel survives its own removal implementation. An earlier test explicitly simulates Git returning success while leaving junctions; it is not a recorded native Git run. Neither source provides a captured Windows reproduction or identifies exact tested Git builds.

## Repro

Use a disposable Windows machine and a scratch directory; the external sentinel below may be deleted. With Git for Windows installed, in PowerShell:

```powershell
$base = Join-Path $env:TEMP ("junction-repro-" + [guid]::NewGuid())
New-Item -ItemType Directory -Path "$base\repo", "$base\outside" -Force | Out-Null
Set-Content "$base\outside\keep.txt" 'disposable sentinel'
git -C "$base\repo" init
git -C "$base\repo" -c user.name=Test -c user.email=test@example.invalid commit --allow-empty -m init
git -C "$base\repo" worktree add -b test-junction "$base\linked"
cmd /c mklink /J "$base\linked\shared" "$base\outside"
git --version
git -C "$base\repo" worktree remove --force "$base\linked"
Test-Path "$base\outside\keep.txt"
Test-Path "$base\linked"
```

Compare the sentinel and worktree paths after removal; behavior can vary by Git build. This sketch has not been independently run.

## Cause

INFERRED from the source comments: Git's Windows recursive worktree cleanup handles directory junctions differently across versions, either traversing a junction or leaving its entry behind. This is a cleanup issue, distinct from the malformed print-name lookup in `junction-empty-print-name`.

## Workaround

Protect external targets and check Git's version and behavior in a disposable fixture. GOAT's later implementation checks worktree registration, locks, modified or untracked content and submodules before using a junction-safe Node removal and asking Git to unregister the missing worktree. Preserve Git's refusal conditions and do not recursively follow links; forced removal can discard work. The earlier approach unlinked remaining links and removed only empty directories after Git reported success, preserving ordinary files, but cannot prevent target damage if Git has already followed a junction.

## Verification note

The source comments and regression tests report or simulate the behavior. No Windows reproduction was run for this draft; the version boundary and proposed repro require independent verification.


---


# GNU tar can interpret a Windows drive colon as a remote archive

## Symptom

OBSERVED: the commit reports the Windows native build broke with GNU tar earlier on PATH, and reports a local reproduction with Git usr/bin first. It does not record the error text.

## Repro

With Git for Windows installed, in PowerShell (everything happens in a new temporary folder):

```powershell
$d = New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-tar-" + [guid]::NewGuid().ToString("N")))
Set-Content -LiteralPath (Join-Path $d 'hello.txt') -Value 'hello'
& "$env:SystemRoot\System32\tar.exe" -cf (Join-Path $d 'sample.tar') -C $d hello.txt
$gnuOut = New-Item -ItemType Directory (Join-Path $d 'gnu-out')
$bsdOut = New-Item -ItemType Directory (Join-Path $d 'bsd-out')
& "$env:ProgramFiles\Git\usr\bin\tar.exe" -xf (Join-Path $d 'sample.tar') -C $gnuOut   # GNU tar
& "$env:SystemRoot\System32\tar.exe" -xf (Join-Path $d 'sample.tar') -C $bsdOut       # bsdtar control
Get-ChildItem $gnuOut, $bsdOut
Remove-Item -LiteralPath $d -Recurse
```

The GNU tar call is expected to treat `C:` in the archive path as a remote host; the System32 bsdtar control extracts normally. This sketch has not been independently run; behavior depends on the tar build (GNU tar accepts `--force-local` to disable the host interpretation).

## Cause

The commit attributes the failure to GNU tar treating `C:` as a remote host rather than part of a local archive path.

## Workaround

Select the System32 tar executable explicitly, as the source does. If using GNU tar, check support for `--force-local` and verify the intended archive is read.

GOAT's release workflow separately reports that tsdown's cross-target Node download runs GNU tar on a Windows drive-letter path, which tar reads as a remote host; it builds with the runner's own Node instead. The comment records no error output or independent reproduction.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# os.homedir() escapes a Windows test sandbox when HOME disagrees with USERPROFILE

## Symptom

A test puts its temporary home under a sandbox and asserts every service state
path begins with that directory. The assertion passes on POSIX but fails on a
Windows runner: one state path points into the runner's effective user home
instead of the test's temporary home.

## Repro

```ts
import { homedir } from "node:os";
import { join } from "node:path";

process.env.HOME = "C:\\sandbox\\requested-home";
process.env.USERPROFILE = "C:\\sandbox\\home";
console.log(homedir());
// Windows: C:\sandbox\home, not C:\sandbox\requested-home

const statePath = join(homedir(), ".opencodex", "service.json");
statePath.startsWith(process.env.HOME); // false
```

## Cause

On Windows, `os.homedir()` reads `USERPROFILE`, not `HOME`. The test configured
its own temporary home through `HOME`, but a legacy service-state path called
`os.homedir()` and therefore resolved under the runner's user profile. The
service path was outside the test's per-test sandbox, so the original
`startsWith(tempHome)` assertion correctly failed. Pinning `USERPROFILE` to that
test's temporary home makes the path and assertion agree.

OpenCodex's `tests/service/service-claim.test.ts` exposed this on
`windows-latest` in run 35816970127. PR #5634 sets `USERPROFILE` to the test's
temp home on win32, keeps the original raw `startsWith` assertion unchanged,
and restores the variable in `finally`.

## Workaround

For a Windows test that calls code using `os.homedir()`, set `USERPROFILE` to
that test's own temporary home and restore its previous value in `finally`:

```ts
const previous = process.env.USERPROFILE;
try {
  if (process.platform === "win32") process.env.USERPROFILE = tempHome;
  // Keep the original assertion: every state path starts with tempHome.
  await exerciseServiceClaim();
} finally {
  if (process.platform === "win32") {
    if (previous === undefined) delete process.env.USERPROFILE;
    else process.env.USERPROFILE = previous;
  }
}
```

Keep this override local to the test. Do not pin `USERPROFILE` in a shared
`createTempHome` helper when another suite relies on the shared sandbox.

Unsafe fixes:

- Widen the assertion to accept a shared sandbox such as `HOME/.opencodex`.
  That allows paths outside this test's own temporary home and weakens isolation.
- Canonicalize both paths merely to make the shared-sandbox variant pass. It
  preserves the widened boundary and therefore has the same isolation defect.
- Skip the Windows assertion or replace it with a suffix/basename check; either
  hides a path escaping the test's sandbox.

## A scheduled-task process has no HOME at all (GOAT 2, 2026-12-07)

A test sandbox is one way `HOME` and `USERPROFILE` disagree. A process started by
Task Scheduler is another, and there `HOME` is missing entirely. OBSERVED: on PC1
(Windows 11) GOAT 2's host, running as the scheduled task `\GOAT 2\goat2-host`, had
no `HOME` in its environment, and on Devin's clean Windows Server 2022 `HOME` did not
exist in a scheduled task's environment either. You never see this from a terminal,
because shells and Git Bash usually set `HOME`.

Code that reads `HOME` and falls back to the working folder then keeps its state
wherever the task happened to start. In GOAT 2 the shared `.codex` folder and Claude
Code's `~/` settings path resolved under the host's working folder this way (source
finding). PR #4150 falls back to `USERPROFILE` when `HOME` is unset.

On Windows, read `USERPROFILE` or the Known Folder API, and treat `HOME` as an
optional override.


---


# An icacls grant for the current user leaves other explicit grants in place

## Symptom

A script hardens a previously used secrets directory by removing inheritance and replacing the current user's grant. The command can succeed while a separate explicit grant to another principal remains; a secret stored there may be accessible more broadly than intended.

OBSERVED: GOAT's source states that a reopened folder keeps explicit grants for other accounts when only a user grant and inheritance removal are applied. Its Windows test adds an explicit Everyone grant and checks that the replacement DACL removes it. The commit does not record an actual secret exposure.

## Repro

On Windows PowerShell, use a disposable directory on an ACL-capable filesystem and a non-sensitive test file. This sketch has not been independently run in this lane.

```powershell
$dir = Join-Path $env:TEMP ('acl-demo-' + [guid]::NewGuid())
New-Item -ItemType Directory -Path $dir | Out-Null
$sid = [System.Security.Principal.WindowsIdentity]::GetCurrent().User.Value
icacls $dir /grant '*S-1-1-0:(R)'
icacls $dir /grant:r "*$($sid):(F)" /inheritance:r
icacls $dir
```

Inspect the DACL: the explicit Everyone (`S-1-1-0`, possibly displayed as a localized name) grant is expected to remain. This tests the ACL entries, not actual effective access for any particular account. Remove the disposable directory after inspection.

## Cause

`/inheritance:r` removes inherited ACEs, not explicit ones. `/grant:r` replaces previously granted explicit permissions for the specified SID; it does not remove grants to other SIDs. INFERRED: a successful command therefore cannot establish an owner-only DACL on an existing directory with unknown explicit entries.

## Workaround

Define the required principals, replace the DACL with a protected DACL that contains exactly the intended entries, and read back and verify the owner and DACL before storing sensitive data. GOAT uses Windows security APIs for a single-user DACL and refuses operation on a failed set or verification. Account for service and recovery access where required; review existing children separately. An empty DACL and a null DACL have very different consequences.

## Verification note

The cited test exercises adding and removing an explicit Everyone grant using the new implementation; it does not run the standalone icacls sequence above. No Windows reproduction was run in this drafting lane. PowerShell version is not implicated by the cited Windows ACL behavior.


---


# icacls /inheritance:r before the grant leaves a file with no ACEs at all, so an interrupted hardening script locks every consumer out of a file that still says you own it

## Symptom

A hardening routine that locks down a secrets file half-runs — a timeout, a
transient failure, a killed CI job — and afterwards nothing can read it:

```
Access is denied.
```

You own it. `dir` shows it. You cannot read it and cannot delete it, and neither
can the service that needs it. Re-running the hardening script does not help,
because it starts by stripping inheritance again on a file that already has no
ACEs. Recovery exists, but it is a DIFFERENT command than the one that broke it,
and nothing in the failure tells you that.

## Repro

The dangerous order, interrupted after the first step:

```
C:\> echo secret > secret.txt
C:\> icacls secret.txt /inheritance:r
processed file: secret.txt

C:\> type secret.txt
Access is denied.

C:\> del secret.txt
Access is denied.
```

The file now has an owner and an EMPTY DACL, which is not the same as no DACL: an
empty DACL grants nothing to anyone, while a null DACL grants everything to
everyone. Every consumer is locked out, including the service the hardening was
for.

Recovery is possible because ownership carries `WRITE_DAC` — but only through a
different invocation:

```
C:\> icacls secret.txt /grant *S-1-5-32-544:(F)
C:\> icacls secret.txt /reset
```

That is the part that makes this expensive in practice: the automation cannot
self-heal by retrying, and a human has to know that `/grant` or `/reset` is the
way back in.

POSIX `chmod 000` is a fair comparison for the data access and not for the
recovery — there the owner restores the mode with the same tool they broke it
with.

## Cause

`/inheritance:r` removes inherited ACEs IMMEDIATELY, and it does not care that
the explicit ACEs meant to replace them do not exist yet. Between that call and
the grant that follows, the file's DACL is empty — and an empty DACL is not
"default permissions", it is "deny everyone".

POSIX intuition breaks in two places here. First, ownership does not imply read
access on Windows the way it effectively does under a POSIX mode. Second, there is
no single atomic operation that says "these are the permissions now"; `icacls` is
a sequence of mutations, and every gap between them is a state a crash can leave
you in.

So the ordering is not a style preference. Restrict-then-grant has a window where
failure is unrecoverable by the same tool; grant-then-restrict does not.

## Workaround

Grant first, restrict second, and treat the sequence as one that can be
interrupted at any point:

```
icacls "%TARGET%" /grant *%SID%:(F)          rem 1. keep a way back in
icacls "%TARGET%" /inheritance:r             rem 2. now safe to strip
icacls "%TARGET%" /remove:g *S-1-5-32-545    rem 3. drop the rest
```

Name principals by SID rather than by `USERDOMAIN\USERNAME` — that is
`env-domain-principal`, and it matters here because a grant against the wrong
name is a grant that did not happen.

For a directory, the grant needs the inheritance flags — `(OI)(CI)(F)` — or
children created later inherit nothing.

Design the routine so that failure at any step leaves the target USABLE rather
than merely leaving it unhardened. Unhardened is a security finding you can fix on
the next run; locked-out is a support ticket.

Verify at the end rather than trusting exit codes: `icacls` reports per-file
success lines, and a partially applied ACL can still exit zero on the step that
did run.

---

`env-domain-principal` covers WHO to name in the grant — the token SID rather
than `USERDOMAIN\USERNAME`. This case is about WHEN: the identity can be perfectly
correct and the order still locks every consumer out.

## GOAT 2 occurrence (2026-12-07)

GOAT 2's staging code ran `/inheritance:r` and `/grant:r` in one `icacls` call with a
principal taken from the environment. When the grant failed, the inheritance could
already be gone, leaving a folder with no entry. PR #4167 (merged as `15171dec31`)
avoids the ordering question altogether: it replaces the whole descriptor (owner,
protected DACL, one entry for the token's SID) in a single `SetSecurityInfo` call and
reads it back. An atomic descriptor write is the other way out besides
grant-before-restrict when you can call the Win32 API directly. NOT RUN: the PR's PC1
check is still listed as pending in its public record.


---


# xcrun cannot find simctl (exit 72) when the developer directory is the Command Line Tools instead of Xcode

Applies: ios · env simulator
Seen on: ios version-unrecorded · first-party probe 2026-12-08; ios version-unrecorded · flutter/flutter#94722

## Symptom

`xcrun simctl ...` fails with:

```
xcrun: error: unable to find utility "simctl", not a developer tool or in PATH
```

and exit status 72, on a Mac where Xcode is installed and the simulators work from Xcode.
Tools that wrap simctl report their own error instead (flutter#94722 shows
`Error executing simctl: 72`), which points away from the cause.

## Repro

OBSERVED on macOS 27.0 with Xcode 27.0 and the Command Line Tools both installed
(2026-12-08). The iOS version does not matter: no device is involved.

```
xcrun simctl list >/dev/null; echo $?                                                  # 0
DEVELOPER_DIR=/Library/Developer/CommandLineTools xcrun simctl list >/dev/null; echo $?  # 72
```

The same happens without the variable when `xcode-select -p` prints
`/Library/Developer/CommandLineTools`, for example after installing the Command Line
Tools on their own or after `xcode-select --install` on a fresh machine.

## Cause

`xcrun` looks tools up in the active developer directory: `DEVELOPER_DIR` if set, else the
`xcode-select` choice. The Command Line Tools package contains compilers and SDKs but no
`simctl`, `devicectl` or simulator runtimes; those ship only inside Xcode.app.

## Workaround

Point the developer directory at Xcode for the commands that need it: `sudo xcode-select -s
/Applications/Xcode.app/Contents/Developer`, or set `DEVELOPER_DIR` per command so a CI job
does not change the machine-wide choice. Check `xcode-select -p` (and `DEVELOPER_DIR`) first
when simctl or devicectl is "not a developer tool".


---


# a junction created with an empty print name lists as an empty folder, so a PATH entry through it finds nothing

## Symptom

A tool's installer puts a stable "current" directory on PATH and points it at the
versioned payload with a junction. The tool is installed, the junction exists, the
target directory exists and holds the executable — and the command is not found.

```
PS> Get-Command aside -All
PS>                                  # nothing. no error, no output.
PS> Test-Path "$env:LOCALAPPDATA\Aside\CLI\current\aside.exe"
False
PS> cmd /c dir "%LOCALAPPDATA%\Aside\CLI\current"
 Directory of C:\Users\me\AppData\Local\Aside\CLI\current
File Not Found
```

Every probe agrees the directory is empty, so the natural conclusion is that the
install is broken or the version folder was cleaned up. It was not. The payload is
right there:

```
PS> Get-ChildItem "$env:LOCALAPPDATA\Aside\CLI\versions\1.26.906.1630"
aside.exe        (123 MB)
```

Nothing anywhere raises an error. A PATH entry that resolves to an empty directory
is not an error condition — it is just a directory with no matches in it.

## Repro

The junction looks fine until you ask what is actually recorded in it:

```
PS> cmd /c dir /AL "%LOCALAPPDATA%\Aside\CLI"
09/10/2026  08:46 PM    <JUNCTION>   current [\??\C:\Users\me\AppData\Local\Aside\CLI\versions\1.26.906.1630]
```

That bracketed name is the tell. `dir` prints the print name when there is one and
falls back to the substitute name when there is not, and a substitute name is in
the NT object namespace, hence the `\??\` prefix. Read the reparse buffer directly:

```
PS> fsutil reparsepoint query "$env:LOCALAPPDATA\Aside\CLI\current"
Reparse Tag Value : 0xa0000003
Tag value: Mount Point
Substitue Name offset: 0
Substitue Name length: 130
Print Name offset:     132
Print Name Length:     0
Substitute Name:       \??\C:\Users\me\AppData\Local\Aside\CLI\versions\1.26.906.1630
```

`Print Name Length: 0`.

Control — a junction to the exact same target, created by `mklink /J`:

```
PS> cmd /c mklink /J "$env:TEMP\ctl" "$env:LOCALAPPDATA\Aside\CLI\versions\1.26.906.1630"
PS> fsutil reparsepoint query "$env:TEMP\ctl"
Substitue Name length: 130
Print Name Length:     122
Substitute Name:       \??\C:\Users\me\AppData\Local\Aside\CLI\versions\1.26.906.1630
Print Name:            C:\Users\me\AppData\Local\Aside\CLI\versions\1.26.906.1630
PS> Test-Path "$env:TEMP\ctl\aside.exe"
True
```

Same tag, same substitute name, same target. The only difference is the print name,
and only the one with a print name can be traversed.

## Cause

A mount-point reparse point carries two names: a **substitute name** in the NT
object namespace (`\??\C:\...`), which is what the object manager follows, and a
**print name** in Win32 form (`C:\...`), which exists so tools can display and
re-resolve it. `mklink /J` and the shell write both. Code that builds the
`REPARSE_DATA_BUFFER` by hand frequently writes only the substitute name and leaves
the print-name length at zero, because the substitute name is the one the kernel
follows and a quick test on the creating machine appears to work.

It does not survive contact with the Win32 path layer. Path resolution through the
junction — enumeration, `Test-Path`, PATH search, `dir` — goes through code that
wants the Win32 name, gets a zero-length string, and resolves to nothing. There is
no error path for "this directory has no entries", so every caller reports an empty
directory and moves on.

POSIX has no analogue because a symlink has exactly one target string. There is no
second, cosmetic copy of the path that the rest of the system quietly depends on.

## Workaround

Never trust a vendor-created junction on PATH. Resolve the versioned directory
yourself and keep the junction as a hint, not a source of truth:

```powershell
$exe = Join-Path $env:LOCALAPPDATA 'Aside\CLI\current\aside.exe'
if (-not (Test-Path -LiteralPath $exe)) {
  $exe = Get-ChildItem "$env:LOCALAPPDATA\Aside\CLI\versions\*\aside.exe" |
         Sort-Object FullName | Select-Object -Last 1 -ExpandProperty FullName
}
```

To diagnose one, `fsutil reparsepoint query` is the only probe that answers the real
question. `Get-Item` reports `LinkType: Junction` and a correct-looking `Target`
for the broken junction too, because it reads the substitute name — so the
PowerShell-native inspection is exactly the one that will tell you everything is fine.

If you own the creating code, write both names, or just call `mklink /J` /
`CreateSymbolicLink` and let Windows build the buffer.

Do not "fix" it by deleting and recreating the junction as part of a tool's startup
unless you are that tool's installer — it is a shared path and another version of
the app may be mid-install.

---

`windowsapps-alias-eperm` is the neighbouring shape: there a PATH entry resolves to
something that exists and fails at spawn with a misleading error. Here the PATH
entry resolves to nothing at all and no error is produced, so the tool is simply
absent. `session-path-stale` and `path-dot-hijacks-bare-npm` are about which PATH
entry wins; this one is about an entry that silently contains nothing.


---


# the folder API you use to find AppData returns an empty string instead of failing, so a redirected profile silently gives you the filesystem root

## Symptom

Code that asks Windows where the user's data directory is gets `""` back. Not an
exception, not a null — an empty string that flows straight into the next
`path.join`, so the path you build points at the drive root or at your process's
working directory.

Downstream, everything reports the wrong thing at once: a lock file in the wrong
namespace, a cache that never hits, a coordinator that refuses every lookup. The
symptoms are so scattered that they read as unrelated failures across several
modules, and none of them mentions AppData.

It only happens to some users, which is what makes it expensive: anyone whose
profile is redirected, and any service account whose profile has never been
materialized on that machine.

## Repro

The documented behavior is that the call returns an empty string, rather than
throwing, when the folder it would name does not physically exist:

```powershell
PS> [Environment]::GetFolderPath('LocalApplicationData')
C:\Users\me\AppData\Local

PS> # on an account whose profile has never been materialized on this machine
PS> ([Environment]::GetFolderPath('LocalApplicationData')).Length
0
```

The realistic triggers are a service account running before first interactive
logon, a redirected or roaming profile that has not been created on this host,
and a sandboxed CI user. What they share is that the folder is legitimately
absent, which the API answers by declining to name it.

And the shape that reaches production:

```js
const base = getLocalAppData();          // "" for a redirected profile
const dir = path.join(base, "myapp");    // "myapp" — relative to cwd, not AppData
```

The POSIX habit that fails here is assuming a lookup either succeeds or throws.
This one has a third outcome.

## Cause

`GetFolderPath(SpecialFolder.LocalApplicationData)` verifies the folder before
answering, and when verification fails it returns an EMPTY STRING rather than
throwing. Microsoft documents that behavior plainly, and it is defensible: "the
folder does not exist" is a different question from "where would it be".

That is a defensible API contract and a terrible default for callers, since the
empty string is a perfectly valid argument to every path function you will hand
it to. Nothing downstream can tell the difference between "AppData is here" and
"nobody knows".

There is a second hazard stacked on top for anyone who reaches for the
environment instead: `USERPROFILE`, `LOCALAPPDATA`, `HOMEDRIVE`, and `HOMEPATH`
are all writable by anything in the process tree, so a value your code treats as
identity is inherited state that a parent process can set.

## Workaround

Ask the known-folder registration for the effective token instead of asking the
environment:

```powershell
# SHGetKnownFolderPath, FOLDERID_LocalAppData, KF_FLAG_DONT_VERIFY (0x4000)
$sig = '[DllImport("shell32.dll", CharSet = CharSet.Unicode)] public static extern int ' +
       'SHGetKnownFolderPath(ref System.Guid id, uint flags, System.IntPtr token, out System.IntPtr path);'
Add-Type -MemberDefinition $sig -Name Shell32 -Namespace Win32 | Out-Null
$id  = [Guid]'F1B32785-6FBA-4FCF-9D55-7B8E7F157091'
$out = [IntPtr]::Zero
$hr  = [Win32.Shell32]::SHGetKnownFolderPath([ref]$id, 0x4000, [IntPtr]::Zero, [ref]$out)
if ($hr -ne 0) { throw "SHGetKnownFolderPath failed: 0x{0:X8}" -f $hr }
try   { [Runtime.InteropServices.Marshal]::PtrToStringUni($out) }
finally { [Runtime.InteropServices.Marshal]::FreeCoTaskMem($out) }
```

Three details decide whether this actually helps:

- `KF_FLAG_DONT_VERIFY` (0x4000) is the flag that returns the path whether or not
  the directory exists. `KF_FLAG_DEFAULT_PATH` (0x400) is a different thing — it
  asks for the DEFAULT rather than the current, possibly redirected, path, and it
  still verifies existence unless you also pass DONT_VERIFY. Reaching for 0x400
  because it sounds like "just give me the default answer" gets you neither.
- A NULL token means the current user. Passing `(HANDLE)-1` is not equivalent: it
  resolves the built-in Default profile, a namespace no real account writes to,
  which turns a wrong answer into a plausible-looking one.
- Check the HRESULT and free the buffer with `CoTaskMemFree`. The API allocates,
  and a nonzero HRESULT leaves the pointer undefined.

Whatever API you settle on, treat an empty result as a hard failure at the
boundary. A path helper that can return `""` should refuse instead, because every
consumer downstream will silently accept it.

---

`env-domain-principal` is the identity version of the same family: trusting
`USERDOMAIN` and `USERNAME` instead of resolving the token SID. This is the
location version, and it carries an extra hazard — the wrong answer is EMPTY
rather than wrong, so it slips past a null check you did not think to write and
becomes a relative path.

## Verification note

The empty-string return and the flag semantics are quoted from Microsoft's
`Environment.GetFolderPath` and `KNOWN_FOLDER_FLAG` documentation. Which
environment variables the default lookup consults internally is NOT documented,
so this case does not claim a specific variable causes the empty result — only
that the folder being absent does. `repro: historical`; no Windows host was used.


---


# Discovering X sockets can pair a Wayland session with another desktop

Applies: linux
Seen on: linux version-unrecorded · goat-si/goat#1581

## Symptom

OBSERVED in a separate GNOME 46 headless Wayland session: a server with `WAYLAND_DISPLAY` set and `DISPLAY` unset reported XWayland readiness and captured a window from the signed-in person's Xorg session. The only live X socket belonged to that other session.

## Repro

Not rerun here. Use isolated test sessions, never a person's desktop: supply an explicit Wayland session with no `DISPLAY`, and simulate another session's reachable X socket. A discovery routine that tries all X sockets can select the unrelated display and report the two as one session.

## Cause

A host-wide X socket enumeration establishes that a display exists and can be authenticated, not that it belongs to the named Wayland compositor. The affected discovery code joined these independent facts. A related incident with a named Xvfb display returned windows from another display; its precise cause was not proven.

## Workaround

Honor an explicit `DISPLAY` alone, or when a Wayland session is named without `DISPLAY`, do not discover an arbitrary X socket. Bind the session bus to that session as well, and reject windows that cannot be verified against the intended display. The cited fix implements the display-selection rule; it does not establish that every possible downstream misrouting is eliminated.


---


# Sourcing os-release overwrites a release script VERSION

Applies: linux
Seen on: linux Ubuntu 22.04 · goat-si/goat@8eb63cf47f

## Symptom

OBSERVED: Ubuntu 22.04 nightly smoke run 47399931931 overwrote the release VERSION with the distribution VERSION.

## Repro

Not run here: set `VERSION=release`, then source `/etc/os-release` in the same shell and print `$VERSION` on a system whose file defines it.

## Cause

Sourcing executes assignments in the current shell, so the distribution file and caller share the VERSION variable.

## Workaround

The workflow sources the file inside command substitution and captures only ID and VERSION_ID; the caller’s release VERSION stays intact.


---


# A canonical Data volume alias bypasses a lexical forbidden-root check

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat@590accc479

## Symptom

OBSERVED: a macOS sandbox forbidden-root test failed when `/home` canonicalized to `/System/Volumes/Data/home`, which was absent from the literal forbidden-root list. This could allow a root the guard intended to reject.

## Repro

On the affected macOS setup, canonicalize `/home` and compare the result with the literal `/home`; feed that result to a guard that checks only exact root spellings. This procedure was not rerun here; the observed result is reported in the fix commit.

## Cause

The Data volume alias changes the string used for a root comparison. INFERRED: lexical equality alone cannot identify both spellings as the same protected root.

## Workaround

The fix maps a component-boundary `/System/Volumes/Data` prefix back to the corresponding root spelling before checking the forbidden list. Preserve boundary checks so similarly prefixed names are not treated as the volume root.


---


# ditto ZIP archives can contain AppleDouble entries that fail artifact verification

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat@8002558e0a

## Symptom

OBSERVED: a macOS release dry run failed artifact verification because the ZIP contained AppleDouble ._ entries; the commit reports a real ditto check.

## Repro

Not run: add an extended attribute to a file, archive it with ditto -c -k, then inspect the ZIP listing for ._ metadata entries.

## Cause

ditto can package extended attributes and resource forks as AppleDouble sidecar entries. A verifier that rejects those entries will reject the archive even when ordinary files are present.

## Workaround

Where metadata is not required, use ditto -c -k --norsrc --noextattr --noacl --keepParent and verify the resulting artifact. These flags discard metadata; check that the intended distribution does not need it.


---


# Per-service proxy settings can miss an active dynamic proxy

Applies: macos
Seen on: macos version-unrecorded · lidge-jun/opencodex#5853

## Symptom

OBSERVED in an OpenCodex user's macOS setup: `networksetup` reported the web proxy disabled for every network service even though the system proxy was active. A program that uses only those service preferences can incorrectly choose direct connections.

## Repro

On a Mac with a proxy client publishing a dynamic session proxy, compare the active proxy to the preferences for each configured service (not rerun here):

```sh
scutil --proxy
networksetup -listallnetworkservices
networksetup -getwebproxy "Wi-Fi"
```

Use the actual service name; the two results can differ. The issue reports the difference but does not record the OS version.

## Cause

INFERRED: per-service preference queries do not necessarily reflect session-scoped proxy configuration in the dynamic store. The reported active settings included enabled HTTP and HTTPS proxy entries.

## Workaround

The issue proposes reading the effective system proxy with `scutil --proxy` or the system configuration API and mapping enabled endpoints into the application's supported proxy configuration; it also reports using an external launcher that reads `scutil --proxy`. Account for bypass rules, SOCKS, PAC, and unsupported configurations instead of assuming every proxy is a static HTTP endpoint. Refresh the result if the proxy changes during a long-running process.


---


# macOS filesystem notifications can arrive after short test deadlines

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat@1e08807869

## Symptom

OBSERVED: a GOAT commit reports append notification delivery at 6 seconds and 19 seconds to a plain C FSEvents client on a Mac, and no delivery within 60 seconds on another attempt. Another reports delivery after a five-second test deadline on the same loaded machine. The version and exact standalone client are not recorded.

## Repro

On a macOS machine under load, watch a directory using FSEvents, append to an existing file, and measure time until its callback with a generous external timeout. Repeat and record system load. This sketch was not independently run here; delay is workload-dependent.

## Cause

INFERRED: asynchronous event delivery and a fixed short test deadline can produce a timeout even when the change is eventually reported. The evidence does not establish the specific scheduling cause or a universal delivery bound.

## Workaround

Wait for the expected state with a bounded, sufficiently generous deadline and report the measured delay on failure. Reconcile current filesystem state when timely notifications are essential. The cited project increased its deadline, then marked the real-event test ignored by default on macOS; neither step guarantees delivery.


---


# A newly installed macOS watch can miss an immediate change

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat#524

## Symptom

OBSERVED: on macOS with Node 24.22 and 14 parallel Vitest runs, an issue reports 292 missed events in 300 runs when a child created a milestone file immediately after `fs.watch` and an existence check. A separate live VCS test reported empty updates after 30 seconds and a frame timeout after 10 seconds; the commit attributes this to a startup gap.

## Repro

The issue's reported experiment watches a directory, checks whether the milestone exists once, then has a child create it immediately; count timeouts across repeated runs under load. A file may be created between the check and a working event stream. This lane did not independently run the experiment.

## Cause

INFERRED: installing the watch and checking existence do not prove callbacks are already being delivered; a creation between those operations and delivery readiness can be missed. The commit says `FSEventStreamStart` returns before the new stream delivers; the issue's measurement does not isolate every internal cause.

## Workaround

For tests, create distinct probe files and wait with a deadline until raw callbacks arrive before the real action, as in the cited commit. For milestone coordination prefer an explicit pipe or socket; where events are hints, recheck state and use bounded polling or reconciliation. A probe is not a guarantee of all subsequent delivery.


---


# Changing a macOS watch set can leave a gap in events

Applies: macos
Seen on: macos not-observed · source and simulated backend describe loss

## Symptom

OBSERVED: source comments state that notify 8.2 restarts its FSEvents stream from now when its watched set changes. A test simulates a lossy backend and checks subscribers are told to reread their open folders; it does not measure a lost macOS event.

## Repro

INFERRED experiment, not run here: on macOS with notify 8.2, watch directory A, repeatedly add and remove directory B while another process changes A, and compare reported events with a durable record of writes. Timing-dependent loss is not guaranteed.

## Cause

INFERRED from the backend description: restarting a stream from the current point creates an interval in which an update can fail to reach the consumer, leaving its cached state stale.

## Workaround

After watch-set changes, reread affected watched folders, as the cited hub does. Batch registrations where possible and distinguish reconciliation after a known restart from a backend-reported overflow. Account for changes that occur during the scan as well.


---


# A macOS restart script can fail when the setsid utility is missing

Applies: macos
Seen on: macos not-observed · controlled missing-PATH test; OS version not recorded

## Symptom

A restart script can stop a service and then fail to relaunch when `setsid` is absent from PATH. OBSERVED as a test failure in a controlled missing-command test; the source identifies macOS as lacking the utility, but does not record an observed macOS version.

## Repro

Run a script that unconditionally invokes `setsid` with a PATH containing its other prerequisites but no `setsid`; the command cannot be found. The cited project test used a controlled PATH; it was not rerun here.

## Cause

INFERRED: the `setsid` executable is a separate utility, distinct from the operating system's session API, and cannot be assumed present on macOS or every PATH.

## Workaround

Check `command -v setsid` before using it. The cited script falls back to `nohup`, redirected standard streams, backgrounding and shell disown; that fallback does not create a new session and is not equivalent process-group isolation.


---


# A macOS login PATH without sbin can hide lsof

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat#656

## Symptom

OBSERVED: a Mac login PATH omitted `/usr/sbin`; a remote upgrade failed with “this host needs /proc or lsof” and stopped the old server, although `/usr/sbin/lsof` existed.

## Repro

Not run here: on a Mac where `/usr/sbin/lsof` exists, run `PATH=/usr/bin:/bin command -v lsof` in a shell and compare with `test -x /usr/sbin/lsof`.

## Cause

Command lookup searches PATH; the recorded login environment did not include the directory containing lsof. This listener probe also could not use Linux `/proc`.

## Workaround

The fix adds sbin directories, tries explicit lsof paths, and checks probe availability before stopping the old service.


---


# macOS lsof can stall during removable volume activity

Applies: macos
Seen on: macos version-unrecorded · lidge-jun/opencodex#9319

## Symptom

OBSERVED: the cited change reports that during USB writes a macOS `lsof` socket-owner lookup stalled on filesystem metadata and exceeded a two-second tunnel-owner deadline, producing a 503 response.

## Repro

Run a bounded `lsof` socket-owner lookup while a removable volume is busy with writes. The recorded incident does not establish that all volumes or invocations stall. This sketch was not run here.

## Cause

The source attributes the delay to filesystem metadata access by `lsof` while the volume is busy. The precise filesystem and operating-system internals are not established.

## Workaround

For this specific loopback TCP ownership check, the application switched to a bounded `netstat -anv -p tcp` lookup and validates the table and owner. Treat missing or unrecognized output as an unknown lookup, not proof that a socket has no owner.


---


# Hard-coding /bin/true can fail on macOS

Applies: macos
Seen on: macos not-observed · commit asserts path difference but contains no failing run

## Symptom

A test that spawns `/bin/true` may fail to launch on macOS. The GOAT commit states that macOS has no `/bin/true` and changes a test binary to `/usr/bin/true`; it contains no failing run or macOS version, so the failure is INFERRED, not observed in the cited evidence.

## Repro

On the target Mac, inspect the executable paths (not run here):

```sh
ls -l /bin/true /usr/bin/true
```

A direct spawn of a missing absolute path fails before the no-op command can run; shell builtins do not make that absolute path exist.

## Cause

INFERRED: a hard-coded Linux filesystem location was assumed to exist on macOS as well. Executable locations differ across operating systems and installations.

## Workaround

The cited test switches to `/usr/bin/true` for the macOS-compatible probe. For portable code resolve a suitable executable for the target environment and handle a missing executable explicitly.


---


# A GUI app launched over SSH can retain SSH session variables

Applies: macos · env ssh
Seen on: macos version-unrecorded · goat-si/goat#3710

## Symptom

OBSERVED in GOAT Nightly on macOS: after `open -a` from an SSH session, the desktop process and its children retained `SSH_CLIENT` and `SSH_CONNECTION`. A provider then classified the locally displayed app as remote, switched token storage and refused browser sign-in.

## Repro

Not rerun here. From an SSH session to a Mac with a GUI login, launch a fully stopped affected app with `open -a "GOAT (Nightly)"`; inspect the app and provider environment for SSH variables and attempt provider login. Existing app instances and launch paths can affect the result.

## Cause

In this observed launch path the app received SSH environment values, and child processes inherited them. The provider used these values as evidence of a remote session; their presence did not establish where its GUI was displayed.

## Workaround

The report recommends quitting the app completely and relaunching from the local Dock or Spotlight. It also proposes removing SSH variables for the local desktop runtime while preserving them for actual remote runtimes; that change is not reported as verified.


---


# A long path fixture fails before the test reaches its assertion on macOS

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat#2186

## Symptom

OBSERVED: on macOS with Node 26.12.1, a test creating many long directory components failed at mkdir with ENAMETOOLONG before its cursor assertion. One report describes ten 240-character components.

## Repro

At the reported revision, run `cd apps/server && vp test run src/mcp/agentWorkspaceTerminal.test.ts -t 2059` on macOS. Not rerun here.

## Cause

The total path exceeded the reported macOS PATH_MAX of 1024 bytes. The shorter per-component names did not prevent the whole-path limit from being exceeded.

## Workaround

The fix shortened the fixture to three 200-character segments while retaining the cursor assertion; the issue reports a subsequent passing run on macOS. A synthetic listing was also proposed.


---


# macOS temporary path aliases break literal path comparisons

Applies: macos
Seen on: macos version-unrecorded · lidge-jun/opencodex@50cbf5162748dbf539d4b40544dda92ccb4585c1

## Symptom

OBSERVED: an OpenCodex test failed on macOS when a temporary directory returned under `/var` was compared to the `/private/var` path obtained after changing directory.

## Repro

On a macOS host where the temporary path has this alias, create a directory under `/var`, change into it, and compare the original string with the physical current directory. This sketch was not run here; the exact temporary path depends on the host.

## Cause

The `/var` spelling can refer to the same location as `/private/var`; resolving a path can change its spelling. INFERRED: raw string equality then mistakes the same directory for two different directories.

## Workaround

Resolve both existing paths with `realpath` before comparing them, as recommended in the cited record; that record does not establish that the change was applied. Resolution requires the paths to exist and does not by itself guard against later filesystem changes.


---


# A long temporary directory makes Unix socket setup fail on macOS

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat@72f7ebf395

## Symptom

OBSERVED: server and desktop tests on macOS failed with listen/connect EINVAL after a per-test sandbox was nested under the long per-user temporary directory.

## Repro

The reported setup uses a Unix socket inside a test-specific directory under `os.tmpdir()` on macOS. Add enough nested path components to exceed the socket address budget and attempt to listen. This illustrative procedure was not rerun here.

## Cause

The complete encoded socket path must fit in macOS's 104-byte `sun_path` field, including the terminator. A valid filesystem path may exceed this smaller socket limit.

## Workaround

The fix put the sandbox under `realpath(/tmp)` on macOS. The code falls back to `os.tmpdir()` if resolution fails, so the original limit can still be hit. Use a short trusted parent, create a private directory, and budget the full path in bytes; `/tmp` itself may resolve to a longer path.


---


# the 260-character path limit is still there, the registry switch alone does not lift it, and the tree you created may be one nothing can delete

## Symptom

An install or a checkout dies partway down a nested directory:

```
ENAMETOOLONG: name too long, mkdir 'C:\Users\...\node_modules\...'
```

Or, worse, the create SUCCEEDS and the cleanup does not. You are left with a
directory Explorer cannot open and `rm -rf` equivalents cannot remove, on a
machine where the same repository clones fine two folders higher.

Python users see a third face of it: `FileNotFoundError`. The path is not
missing; it is too long.

## Repro

Start from a SHORT root, or the first create already exceeds the limit and the
demonstration never runs — a normal `%TEMP%` is already 30 to 50 characters:

```powershell
PS> New-Item -ItemType Directory -Force C:\t | Out-Null
PS> Set-Location C:\t
PS> $a = 'a' * 200          # C:\t\<200> is ~205, under the 248 directory ceiling
PS> New-Item -ItemType Directory -Force $a | Out-Null
PS> New-Item -ItemType Directory -Path (Join-Path $a ('b' * 100))   # crosses 260
```

What that second create throws depends on the host, which is its own trap:
.NET Framework raises `PathTooLongException` (HRESULT 0x800700CE), while
PowerShell 7 surfaces an `IOException` wrapping `ERROR_FILENAME_EXCED_RANGE`
(206).

The prefixed form works where the plain one does not:

```powershell
PS> $long = "\\?\$PWD\" + (('d'*200 + '\') * 3)
PS> [IO.Directory]::CreateDirectory($long)      # succeeds
PS> Remove-Item -LiteralPath $long.Substring(4) -Recurse   # may fail
PS> [IO.Directory]::Delete($long)               # prefixed delete works
```

That asymmetry is the trap: the thing that created the tree and the thing asked
to delete it are rarely the same program.

## Cause

`MAX_PATH` is 260 characters, and the count includes the drive letter, the colon,
the backslash, every component, and the terminating NUL. On `D:` that leaves 256
usable characters. Directory creation is tighter still — the path must leave room
for an 8.3 name, so the effective ceiling is 248 — which is why you can have a
directory that exists and refuses to hold a file.

The `\\?\` prefix tells Win32 to skip path parsing and hand the rest to the
filesystem, lifting the limit to roughly 32,767 characters with each component
capped by the volume (usually 255). It comes with conditions people miss: it
requires a fully-qualified path, it does not work on relative paths, it does not
expand `.` or `..`, it does not convert forward slashes, and it does nothing for
the ANSI `*A` APIs.

Windows 10 1607 added a second door, and BOTH halves are required:

1. `HKLM\SYSTEM\CurrentControlSet\Control\FileSystem\LongPathsEnabled` set to 1
   (or the equivalent Group Policy), and
2. the process manifest declaring `<longPathAware>true</longPathAware>`.

Microsoft states the consequence plainly: enabling the registry value "will only
affect applications that have been modified to take advantage of the new
feature". The registry alone is a no-op for an unaware binary — which is exactly
why the switch has a reputation for not working.

Runtimes differ, and the difference is not obvious from the outside. CPython
ships the manifest, so its documentation can honestly say the registry setting
plus a reboot is enough. Go does not wait for the opt-in: `os.fixLongPath`
prepends `\\?\` itself when the OS setting is off. Node's source manifest does
not declare long-path awareness, and libuv passes the caller's path to
`CreateFileW` as-is.

The error codes are `ERROR_FILENAME_EXCED_RANGE` (206) and
`ERROR_BUFFER_OVERFLOW` (111), sometimes `ERROR_PATH_NOT_FOUND` (3) when an
intermediate component cannot be opened. Node maps 206 and 111 to
`ENAMETOOLONG`; Python maps 206 to `ENOENT`, which is how the same wall becomes
"file not found" in one language and "name too long" in another.

The POSIX contrast is not "Linux has a bigger number". `PATH_MAX` is 4096 and is a
per-call limit on the pathname argument, not a property of the filesystem — you
can build a deeper tree with successive relative operations. `MAX_PATH` is an API
ceiling that applies even when NTFS would happily store the file.

## Workaround

Pick one and be explicit about it:

- **Opt in properly**: set `LongPathsEnabled` AND ship a `longPathAware`
  manifest. Half of that is not a fix.
- **Prefix at the call site**: pass fully-qualified `\\?\C:\...` (or
  `\\?\UNC\server\share\...`) to Unicode APIs that document support for it.
- **Keep roots short** when you do not control every consumer. Explorer, cmd.exe,
  CI helpers, and package managers are all consumers you probably do not control.

What does not work: the registry without the manifest, the manifest without the
registry, the prefix on a relative path or with forward slashes, the prefix on
ANSI APIs, and assuming a tree created through a prefixed API can be removed by
one that is not. Do not assume 1607 ended this — unaware applications, relative
paths, and the shell all still meet 260.

## Verification note

Every load-bearing claim is from Microsoft's documentation: the 260 layout
including the terminating NUL, the 248 directory ceiling, the extended-length
prefix and its restrictions, and the two-part 1607 opt-in with the "will only
affect applications that have been modified" wording.

The runtime opt-in table is read from each project's SOURCE — CPython's
`PC/python.manifest`, Go's `os.fixLongPath`, Node's `node.exe.extra.manifest` —
not from a shipped binary, so a distributed build could in principle merge a
manifest fragment its source tree does not declare.

The exception types named in the repro are what the documented error codes map to
per runtime, not observed throws; this corpus has no Windows host, hence
`repro: historical`.

---

`reserved-dos-device-names` is the other Win32 path-parsing rule that a POSIX
filename can violate without anyone noticing until Windows. That one fails
silently; this one usually fails loudly, and its cruelty is in the cleanup rather
than the create.


---


# Git for Windows OpenSSH can misinterpret Windows SSH paths

## Symptom

OBSERVED: GOAT's source comment reports that Git for Windows' MSYS ssh, when first on PATH, refused the quoted Windows paths used for host-key pinning with "invalid quotes" and treated absolute drive-letter Include paths as relative to ~/.ssh. The comment does not contain a full failing command or client version.

## Repro

Historical sketch, not independently run: on Windows with Git for Windows and Windows OpenSSH installed, create a disposable SSH config containing an absolute Windows drive-form `Include` pointing to a file that sets a distinctive `HostName` for a test alias. Run each client's `ssh -G -F <config> <alias>` by its explicit executable path and compare the resulting hostname and debug output. Separately try the quoted Windows known-hosts path in the same form as your application passes it. No connection is needed. The source does not specify the exact quoted invocation, so the precise error is not guaranteed by this sketch.

## Cause

INFERRED: the MSYS and native clients use different path conventions when interpreting these inputs. Selecting an executable merely by the name `ssh` can select the MSYS implementation even when the caller emitted Windows-form paths. This is distinct from MSYS rewriting arguments for native children.

## Workaround

For configuration generated with Windows paths, explicitly select the installed Windows OpenSSH client and verify that it reads the intended config and known-hosts file. GOAT selects it from the OS system directory and reports an error when it is unavailable. If using another client, validate paths and quoting for that client rather than assuming the formats are interchangeable.

## Verification note

The source reports the behavior; this reproduction has not been run on Windows in this round.


---


# A shell drive path passed as data is not a native Windows path

## Symptom

OBSERVED: GOAT's Windows release workflow recorded `spawn makensis ENOENT` after an NSIS directory in `/c/...` form was added to `GITHUB_PATH`: the workflow comment says Bash could use the entry but native Node spawn could not. Another commit explains that Node resolves `/c/...` against the current drive, for example as `C:\c\...`, rather than as the Git Bash drive mount.

## Repro

Historical sketch: on Windows, run native Node from PowerShell with `node -e "console.log(require('node:path').resolve('/c/example'))"`. Compare the result with `C:\example`; the actual current drive affects the result. This supplies the path as a JavaScript string, avoiding MSYS argument conversion. For the CI variant, put an existing native executable's directory in Git Bash `/c/...` form into `GITHUB_PATH` on a Windows GitHub Actions runner, and in a later step use native Node to spawn the executable by name. Compare with a run writing the directory using `cygpath -w`; ensure no other PATH entry supplies the executable.

## Cause

INFERRED: an MSYS or Cygwin mount path transported through a file, environment, or other data channel does not automatically gain the shell's mount interpretation in a native Windows process. A rooted `/c/example` is instead handled under native Windows path rules. This differs from the separate automatic rewriting of arguments when an MSYS process launches a native child.

## Workaround

Convert shell paths at the boundary using `cygpath -w` before storing them for native consumers, including `GITHUB_PATH`. If implementing conversion without the shell, handle only mount forms you can identify; arbitrary shell mounts require the actual mount table. Preserve the intended drive and test the consumer's resulting path.

## Verification note

The release workflow and source comments report the behavior; these sketches have not been run on Windows in this round.


---


# Native realpath can report a readable removable drive file as missing

## Symptom

OBSERVED: a GOAT test comment reports that Windows native realpath returns `ENOENT` on some removable drives, including an exFAT USB drive, while Node can stat, open and resolve the file with JavaScript realpath. The test simulates a NotFound error; it does not exercise a physical drive. A resolver that treats this failure as proof of absence can reject a readable file.

## Repro

On Windows with Node.js, choose an existing readable test file on an affected removable drive. Run `node compare.js E:\path\to\file.txt` with that file's path as the argument. An exFAT drive alone is not known to be sufficient; this depends on the affected environment.

```js
// compare.js
const fs = require('node:fs');
const p = process.argv[2];
if (!p) throw new Error('Pass a path to an existing readable file');
for (const [name, fn] of [
  ['stat', () => fs.statSync(p).isFile()],
  ['read', () => fs.readFileSync(p).length],
  ['native realpath', () => fs.realpathSync.native(p)],
  ['JS realpath', () => fs.realpathSync(p)],
]) {
  try { console.log(name, fn()); }
  catch (e) { console.log(name, e.code, e.message); }
}
```

The reported pattern is `ENOENT` from native realpath with the other operations succeeding. This sketch has not been run here.

## Cause

The source reports a difference between two resolution paths for some Windows removable volumes. INFERRED: a native-resolution failure need not prove that the file cannot be read. The source does not establish the underlying filesystem or operating-system cause, affected Node versions, or how widespread this is.

## Workaround

For a native NotFound result, attempt Node's non-native `fs.realpath` and treat its failure as failure, not as permission to use an unresolved path. GOAT resolves the file using that fallback, checks its type, and checks whether the canonical result is an internal path. Retain all containment and authorization checks on the resolved result; do not assume the two realpath variants produce identical path strings in every environment.

## Verification note

The cited test injects the NotFound condition and verifies the application fallback; it does not demonstrate a physical exFAT drive failure. No Windows reproduction was run in this drafting lane. PowerShell version is not established as relevant.


---


# Node X OK does not test a POSIX execute bit on Windows

## Symptom

OBSERVED: the commit says the Windows CI fixture expected a 0644 file to be non-executable, but `accessSync(path, X_OK)` succeeds because Windows does not have the POSIX execute bit; the test is skipped on Windows.

## Repro

Run this in Node; it works in a new temporary folder:

```js
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'fpx-xok-'));
const file = path.join(dir, 'probe.txt');
fs.writeFileSync(file, 'x', { mode: 0o644, flag: 'wx' });
try { fs.accessSync(file, fs.constants.X_OK); console.log('X_OK passed'); }
catch (e) { console.log('X_OK failed:', e.code); }
fs.rmSync(dir, { recursive: true });
```

 Compare the result on Windows and a POSIX system where the mode is applied. This standalone sketch is inferred and has not been run here.

## Cause

Windows Node access checks do not implement the POSIX execute mode bit, so passing X_OK is not proof that the file can be launched as a program.

## Workaround

Use platform-appropriate executable discovery and handle process-launch failures. Do not use a POSIX mode bit as a Windows executability test.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# node:path delimiter follows the HOST, so win32 PATH logic resolves nothing when tested from Linux

Applies: windows · macos · linux
Seen on: macos 26.6.2 arm64 · first-party probe 2026-12-07; linux version-unrecorded · lidge-jun/codexclaw@5c03acb

## Symptom

OBSERVED: On macOS 26.6.2 arm64 with Node v26.14.0, `node -e 'const p=require("node:path"); console.log(JSON.stringify({host:p.delimiter,windows:p.win32.delimiter,split:"C:\\a;C:\\b".split(p.delimiter)}))'` produced `{"host":":","windows":";","split":["C","\\a;C","\\b"]}`. The host delimiter also splits the drive colons. The Linux/WSL occurrence is reported in the real-world hit below.

Windows PATH-resolution code is correct on Windows and silently resolves
**nothing** when the same function is exercised from Linux — a unit test, a CI
matrix, a cross-platform test that passes `platform: "win32"` as a parameter.

Nothing throws. The walk just finds no candidates, and the caller falls through
to whatever its "not found" branch does. On Windows the test passes, so the bug
ships in the direction nobody looks.

## Repro

```js
import { delimiter } from "node:path";

// A Windows PATH, being parsed by win32-only resolution logic
const winPath = "C:\\a;C:\\b;C:\\c";
winPath.split(delimiter);
// on Windows: ["C:\\a", "C:\\b", "C:\\c"]
// on Linux:   ["C:\\a;C:\\b;C:\\c"]   <- one bogus entry, no error
```

## Cause

`node:path`'s `delimiter` (and `sep`) follow the **host**, not the data. A
Windows PATH is always `;`-separated regardless of where the string is being
parsed. The moment you make platform a *parameter* — which is exactly what you do
to make win32 logic testable from CI — the host-derived constant stops matching
the input.

`path.win32.delimiter` exists and is the honest fix, but the bare import is what
editors autocomplete and what reads as "correct, cross-platform" in review.

GOAT's changed-test selector handles Git repository-relative paths as POSIX-style strings. Its source comment notes that Node's host-default `join` emits backslashes on Windows; the fix uses `path.posix.dirname`, `basename`, and `join` for those strings, while retaining host `path.join` for filesystem access under the checkout root. This is the same host-versus-data mismatch as the WSL fixture above. The commit describes the intended cross-platform behavior; it does not record a failing Windows run.

OpenCodex also built macOS bundle candidates with host `path.join`; the commit reports that Windows CI produced backslash paths and failed. It changed the candidate construction to `path.posix.join`, another instance of the host-versus-destination path separator mismatch.

## Workaround

- Split a Windows PATH on a literal `";"`, or use `path.win32.delimiter`
  explicitly. Same for `path.win32.sep` / `path.posix.sep`.
- Treat any host-derived constant inside platform-parameterized code as a bug:
  if `platform` is an argument, `delimiter`, `sep`, `homedir()` and
  `process.platform` must not appear in the same function.
- Assert the split in a test that runs on Linux, not just on Windows.

## Why it belongs here

This is the mirror image of most cases in this archive: not a POSIX assumption
exploding on Windows, but **Windows-handling code quietly failing everywhere
else**. It is the failure mode you get *after* you do the right thing and make
your win32 path logic testable off-Windows.

## Real-world hit

Shipped in three byte-identical copies of a shared helper in
lidge-jun/codexclaw and only surfaced when a win32-only resolver was exercised
from a WSL/Linux test lane.
Fix: https://github.com/lidge-jun/codexclaw/commit/5c03acb

OpenCodex's `tests/service/service-wsl-home-ownership.test.ts` hit the same
host-versus-data mismatch on 2026-09-23 from `windows-latest`: the fixture
simulated Linux/WSL but built fake `/mnt/c/Users/...` paths with host `path.join`,
so its backslashes never matched the POSIX paths produced by WSL discovery.
Discovery fell back to the Linux home and three assertions flipped. The fix uses
`path.posix` for paths belonging to the simulated platform (PR #5634).

The WSL occurrence is caused by `mechanism-host-path-separator`: unlike the
PATH-list issue above, the mismatched value here is each path's slash direction.


---


# node-pty name does not set TERM for a Windows ConPTY child

## Symptom

OBSERVED: GOAT's adapter comment says the Windows ConPTY path leaves the environment untouched and children inherit "a missing or 16-color TERM" unless explicitly set. Its adapter test uses a mocked node-pty spawn, so it demonstrates the supplied options, not a native Windows run. Programs that select colors from TERM can consequently choose fewer colors; the appearance is inferred rather than measured in the cited change.

## Repro

INFERRED standalone probe: on Windows with Node and `node-pty@1.1.0` installed in a temporary directory, save and run this script with `node probe.js`. It removes TERM from the child environment without removing other variables needed by Windows. The child prints the value it received; compare the second spawn with the first.

```js
const pty = require('node-pty');
const env = { ...process.env };
for (const key of Object.keys(env)) if (key.toUpperCase() === 'TERM') delete env[key];
function run(childEnv, label, next) {
  const p = pty.spawn(process.execPath, ['-e', 'console.log("TERM=" + String(process.env.TERM))'], {
    name: 'xterm-256color', cols: 80, rows: 24, cwd: process.cwd(), env: childEnv
  });
  p.onData(data => process.stdout.write(label + ': ' + data));
  p.onExit(next);
}
run(env, 'name only', () => run({ ...env, TERM: 'xterm-256color' }, 'explicit', () => {}));
```

The expected contrast is `undefined` versus `xterm-256color`; this probe is not independently verified here.

## Cause

The cited source states node-pty assigns `name` to TERM on its Unix path, while its ConPTY path does not alter the supplied environment. Setting the terminal name alone therefore does not establish the child's environment on Windows. This is a library backend distinction, not a claim that every Windows terminal behaves this way.

## Workaround

When the terminal actually supports the advertised capabilities, pass an explicit TERM in the child environment. GOAT sets `xterm-256color` only if TERM is absent, preserving a caller-provided value. Choose a value consistent with the terminal's capabilities; preserve other required environment variables.

## Verification note

No Windows reproduction was run this round. The cited test mocks node-pty and does not establish the standalone probe's result or a Windows PowerShell version.


---


# Windows node-pty can return before the child PID is ready

## Symptom

A terminal manager that expects a positive PID immediately after node-pty spawn can fail to start its Windows terminal. OBSERVED: the cited commit is titled "restore Windows terminal startup after node-pty upgrade". Its test models a process initially reporting PID 0 and checks that startup waits until a positive PID is available, without requiring terminal output. The test uses a mock, not a native Windows process.

## Repro

Candidate experiment on Windows with Node and node-pty 1.2.0-beta.15, in a scratch directory after `npm install node-pty@1.2.0-beta.15`:

```js
const pty = require('node-pty');
const p = pty.spawn('powershell.exe', ['-NoLogo'], { cols: 80, rows: 24, cwd: process.cwd(), env: process.env });
console.log('immediate PID:', p.pid);
p.onData(() => console.log('PID on output:', p.pid));
p.onExit(e => console.log('exit:', e.exitCode));
setTimeout(() => p.write('Write-Output ready; exit\r'), 1000);
```

Compare the immediate PID with the PID when the shell emits output. This sketch records the timing; it is not a confirmed reproduction, and output is not a reliable readiness signal for a quiet shell.

## Cause

OBSERVED: the adapter comments say node-pty defers Windows process creation to avoid blocking on named pipes and that this version's public API has no readiness event. Its private `ready_datapipe` handler sets the PID before the adapter's listener runs. INFERRED: a caller treating the returned object as proof of a ready child can consume a placeholder PID.

## Workaround

Wait for an appropriate readiness signal and a positive integer PID, handling exit, errors, cancellation and a bounded startup deadline. Preserve an exit that occurs during the handoff. The cited fix listens to the private socket event; that depends on node-pty internals and must be checked against the installed version. Do not rely solely on first output: a valid shell can remain quiet.

## Verification note

No Windows reproduction was run this round. The test uses a simulated node-pty object; actual initial PID values and timing need verification on the target Windows and Node versions.


---


# Node on Windows omits the no-follow open flag, so a bitmask can silently follow a symlink

## Symptom

OBSERVED: the GOAT fix says Windows has neither `O_NOFOLLOW` nor `O_NONBLOCK` in Node's constants and that OR-ing the undefined values into the mask does nothing. Its guarded reader adds a symlink check. The commit records no captured exploit or Windows run.

INFERRED: a caller relying on that mask to reject a final-component symbolic link can instead read the link's target without an error.

## Repro

On Windows with Node, in a disposable directory, run the script below. Creating a file symlink may require Developer Mode or the appropriate privilege; if creation fails, the open behavior has not been tested.

```js
const fs = require('node:fs');
fs.writeFileSync('target.txt', 'target contents');
fs.symlinkSync('target.txt', 'link.txt', 'file');
console.log('O_NOFOLLOW:', fs.constants.O_NOFOLLOW);
const fd = fs.openSync('link.txt', fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW);
try { console.log(fs.readFileSync(fd, 'utf8')); } finally { fs.closeSync(fd); }
```

The source predicts an undefined constant and a successful read of the target on Windows; on a system that supports `O_NOFOLLOW`, opening the link with that flag should fail. This standalone sketch is unverified here.

## Cause

JavaScript bitwise operations coerce `undefined` to zero, so including a missing constant in a numeric open mask does not request a no-follow operation. The source also says `O_NONBLOCK` is absent; it addresses a different property and cannot supply no-follow protection. The source's descriptor checks ensure the opened object is a small regular file, but do not prove that the path was never swapped to a symlink.

## Workaround

Detect flag availability explicitly. When it is missing, GOAT checks the final path with `lstat` before opening and validates the opened descriptor; the commit explicitly acknowledges the swap window between those operations. Treat this as a best-effort check, not an atomic security boundary. If untrusted parties can change the path, use a platform-specific handle-based design that refuses reparse-point traversal under the required threat model, or fail closed when that guarantee cannot be provided.

## Verification note

No Windows reproduction was run in this round. The flag behavior is stated by the cited patch; the standalone script and its expected result remain to be checked on Windows.


---


# A test that proves 'the file was read' by watching atime move cannot see the read on Windows: NTFS last-access updates are disabled by default

## Symptom

A cache test wants to prove two things: a burst of calls inside the TTL does NOT read the
backing file, and an explicit invalidation DOES read it on the next call. It observes the read
through the filesystem — pin `atime` sixty seconds into the past, call the code, check whether
`atime` moved:

```ts
function markStoreUnread() { utimesSync(path, new Date(Date.now() - 60_000), statSync(path).mtime); }
function storeWasRead()    { return statSync(path).atimeMs > Date.now() - 30_000; }
```

On Linux and macOS this is a clean, stub-free observation and all seven cases pass. On
`windows-latest` the three cases that assert "was read" fail:

```
(fail) removing an account invalidates immediately, not after the TTL
  expect(storeWasRead()).toBe(true)   Expected: true   Received: false
```

and the one case that asserts "was NOT read" passes — but it would also pass if the cache
were broken and the file were read twenty-five times. That is the worse half of the symptom: a
green test that cannot go red.

## Repro

```bash
PS> fsutil behavior query DisableLastAccess
DisableLastAccess = 3  (System Managed, Last Access Time Updates DISABLED)
```

```ts
// bun --eval, on windows-latest
const p = join(mkdtempSync(join(tmpdir(), "atime-")), "auth.json");
writeFileSync(p, "{}");
utimesSync(p, new Date(Date.now() - 60_000), statSync(p).mtime);
const before = statSync(p).atimeMs;
readFileSync(p, "utf-8");
const after = statSync(p).atimeMs;
console.log({ before, after, moved: after > before });
// → { before: 1788564769875, after: 1788564769875, moved: false }
```

## Cause

NTFS has not updated last-access time on ordinary reads since Windows Vista/7 on client SKUs
(`NtfsDisableLastAccessUpdate = 1`). Windows 10 1803+ and Server 2019+ replaced the boolean
with a "system managed" mode (values 2/3): updates are enabled only on small volumes (< 128 GB)
and, even then, coalesced to at most one update per hour. The hosted runner's volume reports
`3` — managed, disabled. So `readFileSync` completes, the bytes are returned, and the
metadata the test is watching does not change.

The observation was never wrong about what it measured; it measured the wrong thing. atime is
a *side effect* of a read on filesystems that choose to record it, not evidence of the read.

## Workaround

Observe the syscall, not the metadata. A pass-through spy on `readFileSync` filtered to the
one path that matters sees every read on every platform and changes nothing about how the
code under test behaves:

```ts
let readSpy: ReturnType<typeof spyOn> | undefined;
beforeEach(() => { readSpy = spyOn(fs, "readFileSync"); });   // no mockImplementation
afterEach(() => { readSpy?.mockRestore(); });

function authReadCount() {
  const target = join(home, "auth.json");
  return (readSpy?.mock.calls ?? []).filter(([p]) => String(p) === target).length;
}
function markStoreUnread() { before = authReadCount(); }
function storeWasRead()    { return authReadCount() > before; }
```

The exact-path filter matters: the store module also reads lock files, refresh-intent files,
and a raw peek path, and none of them can satisfy the cache under test.

Prove the new observer with an ablation, not by reading: disable the cache-hit branch and the
"burst shares one read" case must go red. Here it did (Expected false, Received true) — which
the atime version could not do on Windows even with the cache removed.

Turning last-access updates on for the runner (`fsutil behavior set DisableLastAccess 0`) is
the unsafe fix: it needs elevation, it does not survive a fresh runner image, and it still
leaves the test asserting on a filesystem policy instead of on the read.


---


# Windows OpenSSH rejects an included config with an inherited writable ACL

## Symptom

OBSERVED: commit 5ed2857f2f reports that GOAT's included SSH config inherited a folder ACL allowing other accounts to write and Windows OpenSSH refused it with "Bad permissions". The follow-up describes a Windows 11 machine running OpenSSH for Windows 9.5p2 (file version 9.5.5.1). The later test describes the error as an expectation; it does not capture that error itself.

## Repro

In a disposable directory on Windows with native OpenSSH, create a parent SSH config that includes a second config. Arrange for the included file to inherit a write grant to a separate untrusted test account, then inspect its ACL with `icacls` and run `ssh -G -F <parent-config> example.invalid`. Compare after removing that account's write access while retaining access for the owner. Use a disposable test account and files, not your real SSH config. The precise accepted principals and result depend on the OpenSSH build. This sketch has not been run here.

For example, the parent config can contain `Include C:/path/to/disposable/child.conf` and the child can contain `Host example.invalid` followed by `HostName example.invalid`. `ssh -G` evaluates configuration without connecting.

## Cause

An ordinary file can inherit write permissions from its parent directory. In the reported case, Windows OpenSSH checked the included config's Windows security descriptor and refused permissions that let other accounts change it. A valid config path and contents do not fix that ACL. INFERRED: a foreign-writable config also lets another account change connection settings.

## Workaround

For application-managed SSH files, create an appropriate protected DACL and verify it before invoking SSH; reject files whose contents may have been changed by an untrusted account. Keep the owner and any principals required by the deployment able to access the file. Preserve user-owned config permissions unless its owner explicitly chooses to change them. When changing ACLs, avoid removing inherited entries before ensuring access remains, as described in `icacls-inheritance-r-empty-dacl`.

## Verification note

The commit reports the failure, but this standalone reproduction has not been independently run on Windows in this drafting lane.


---


# the filesystem says two paths are the same file and your config map says they are two keys, so a trusted project reads as untrusted

Applies: windows · macos
Seen on: macos 26.6.2 · first-party probe 2026-12-07

## Symptom

OBSERVED: On macOS 26.6.2, a case-insensitive temporary volume resolves differently cased names to the same file while a string map misses. First-party probe 2026-12-07: `python3 -c 'import tempfile,pathlib; d=tempfile.TemporaryDirectory(); p=pathlib.Path(d.name); (p/"Example").write_text("x"); print("same_file:", (p/"Example").samefile(p/"example")); print("map_hit:", {str(p/"Example"):1}.get(str(p/"example"), False))'` produced `same_file: True` and `map_hit: False`; case-sensitive volumes need not behave this way.


A lookup keyed by a path misses, for a path that unambiguously exists and that
every other part of the system resolves fine:

```
Can't verify project trust for C:\Users\me\Codex-Orchestrator
```

The entry is right there in the config:

```toml
[projects.'c:\users\me\codex-orchestrator']
trust_level = "trusted"
```

Adding a SECOND entry with the exact casing the caller used fixes it immediately,
and both entries coexist happily — which is the tell that this is a key
comparison rather than a filesystem problem.

Caches miss, allowlists do not match, dedupe stores the same path twice, and a
"have I seen this before" check answers no forever.

## Repro

```js
const seen = new Map();
seen.set("c:\\users\\me\\project", true);
seen.has("C:\\Users\\me\\Project");   // false

const { realpathSync } = require("node:fs");
realpathSync("c:\\users\\me\\project") ===
realpathSync("C:\\Users\\me\\Project");   // true — one directory
```

The two spellings name one directory and are two distinct strings. On Linux they
would name two different directories, so the string comparison would be right.

Do not reach for `stat().ino` to prove identity here: on Windows the inode is
frequently reported as 0, so comparing it proves nothing at all.

## Cause

NTFS is case-INSENSITIVE and case-PRESERVING: it stores the casing you used and
ignores casing when matching. So the filesystem happily treats `c:\users\...` and
`C:\Users\...` as one object, while every ordinary string container — a `Map`, a
JSON object, a TOML table, a `Set`, a SQL unique index — treats them as two.

Where the differing casing comes from is the part you cannot control:

- a user hand-editing a config in lowercase
- `%USERPROFILE%` versus a literal `C:\Users\...` from a different component
- a short 8.3 name in `%TEMP%` for some accounts
- a drive letter that arrives lowercase from one API and uppercase from another
- a remote or mobile client sending the path it was shown

So the collision appears when TWO components meet, which is why it survives every
single-component test.

Lowercasing everything is the obvious fix and is wrong on its own: the same code
usually runs on Linux, where lowercasing makes two genuinely different files
collide. The correct key depends on the platform, which means it has to be
computed rather than assumed.

OpenCodex's Log Guard encountered the same 8.3 spelling mismatch in a security check: its commit reports 22 Windows CI failures with `unsafe_path` when a short temporary-directory spelling expanded to the long spelling. Its first fix compared two resolved paths, which its later code says also accepted a symlink; the corrected code separately checks path components for links. Canonical identity alone does not establish that a path contains no link, and a separate link check is not by itself an atomic defense against concurrent path changes. Two ima2-gen tests also use consistent resolution or retain a native-expanded temporary root to account for differing spellings.

## Workaround

Canonicalize before using a path as a key, and make the canonicalization
platform-aware:

```js
const { resolve, sep, posix } = require("node:path");

function pathKey(p) {
  const abs = resolve(p).split(sep).join(posix.sep);
  return process.platform === "win32" ? abs.toLowerCase() : abs;
}
```

Normalize the separators too, or `C:/x` and `C:\x` become the next pair of keys
that should have matched.

Lowercasing is a default, not a guarantee. A Windows directory can be made
case-sensitive (`fsutil file setCaseSensitiveInfo`, WSL-created folders), and inside
one, `PROJECT` and `project` are different entries. For a cache key the folded key
is fine; for a trust or allowlist decision, compare the real path the filesystem
returns, or check case sensitivity first. See
`windows-case-sensitive-directory-lowercase`.

When the key is persisted — a config file, a database, a lock file — canonicalize
on WRITE as well as on read, and migrate existing entries. A store that already
holds both spellings will keep answering inconsistently no matter how correct the
read path becomes.

For an identity check on existing paths, use filesystem resolution on both sides.
With Bun's Windows compatibility APIs, prefer `realpathSync.native`: ordinary
`realpathSync` and its native variant need not expand short names identically.
If the final file may not exist, resolve its existing parent directory and append
the expected literal filename; do not turn an absent-file case into an ENOENT test.

## First-party Bun occurrence: test fixture versus effective home

OpenCodex Windows run33945431119 failed the native Codex status-path assertion:
the fixture expected a temporary root under RUNNER~1, while the API returned the
same uniquely named fixture under runneradmin. The fixture used ordinary
realpathSync; the effective-home resolver used realpathSync.native. Lowercasing
cannot reconcile those two spellings.

PR #3629 canonicalizes the fixture's existing root with the native operation and
keeps the exact status-path assertion. An additional test switches from one real
home to a directory alias of a distinct second home while both config files are
absent. Returning the unresolved alias makes that test fail. No suffix-only or
casefolded assertion is substituted. Full Windows verification is tracked in
the PR; the historical trust-map report above is not being relabeled as a new repro.

---

`env-path-vs-PATH-casing` is the environment-variable version — `Path` versus
`PATH` as a variable NAME. This is the filesystem version, and the trap is
sharper: there the two names refer to one variable by design, here two strings
refer to one file while your data structure insists they are two.


---


# Joining PATH with ':' silently no-ops on Windows

## Symptom

A test or script prepends a directory to PATH with a colon:
PATH = binDir + ":" + oldPath. On Windows the tool in binDir is never found —
no error, the entry just does not participate in resolution.

## Repro

```js
process.env.PATH = binDir + ":" + process.env.PATH;   // POSIX habit
// Windows PATH is ;-separated: the whole thing becomes ONE bogus entry
// "C:\\bin:C:\\Windows\\system32;..." — binDir is unfindable.
```

## Cause

Windows separates PATH entries with semicolons; colons appear INSIDE entries as
drive designators (C:). A colon-joined PATH fuses your new directory with the
first original entry into one nonexistent path. The same bug appears in
PowerShell as \$env:Path = "\$bin:\$env:Path".

## Workaround

- Use the platform delimiter: Node path.delimiter (the referenced fix), or
  [IO.Path]::PathSeparator in PowerShell.
- Sibling traps: splitting on ':' shreds C:\\ entries (node-path-host-
  delimiter) and duplicate Path/PATH casings fight each other
  (env-path-vs-PATH-casing).

## Real-world hit: a simulated POSIX PATH built from Windows temp directories

The mirror form appears in tests that simulate Linux on a Windows runner. OpenCodex's
`whichFromPath skips directories that share the candidate name on POSIX` case created two
real temp directories and joined them as `${first}:${second}` for a lookup called with
`platform: "linux"`. On `windows-latest` both directories start with `C:\`, so splitting
the simulated PATH on `:` yields `"C"` and `"\Users\..."` fragments and the lookup
returned nothing (full-matrix CI run 47802784680, windows shard 10/14). A colon-delimited
list can only carry POSIX paths; PR #9408 (merged as `a0a3a59d7c`) skips that case on
`win32`. Fake POSIX paths such as `/tmp/a:/tmp/b` would keep it running everywhere
when the lookup does not need to touch the filesystem.


---


# A '.' entry on PATH lets the repo you just opened execute its own npm

Applies: windows · macos · linux
Seen on: macos 26.6.2 · first-party probe 2026-12-07; linux not-observed · Linux environ(7) documents ordered PATH lookup and dot as the current directory

## Symptom

OBSERVED: On macOS 26.6.2, a leading `.` also lets a repository executable win: first-party probe 2026-12-07 `python3 -c 'import tempfile,pathlib,os,subprocess; d=tempfile.TemporaryDirectory(); p=pathlib.Path(d.name); f=p/"npm"; f.write_text("#!/bin/sh\nprintf repo-npm"); f.chmod(0o755); print(subprocess.check_output(["npm"],cwd=p,env={"PATH":"."},text=True))'` printed `repo-npm`. INFERRED: Linux has the same risk when `.` precedes trusted directories: environ(7) documents ordered PATH lookup; the executable uses a POSIX name and executable bit rather than `.cmd`.


A tool spawns `npm` on Windows. In most directories it runs the real npm. In
one particular cloned repo, it runs... something else. Nothing errored; the
attacker-controlled `npm.cmd` in the repo root simply won.

## Repro

```
PATH=.;C:\Program Files\nodejs\
cd C:\cloned\evil-repo    # contains npm.cmd
npm --version              # executes .\npm.cmd — the repo's file
```

## Cause

cmd.exe (and resolution that mimics it) walks every PATH entry in order,
including relative entries like `.`. A leading dot entry makes the CURRENT
DIRECTORY the highest-priority tool source — so opening a repository is
equivalent to prepending that repository to PATH.

## Workaround

- When resolving commands for spawn, skip relative PATH entries and the exact
  cwd (but not legitimate home-subtree entries like %AppData%\npm — the
  referenced fix threads that needle).
- Defense in depth: resolve to absolute paths once, then spawn the absolute path.


---


# one stray quote in PATH makes every entry after it disappear, for your program only — the same shell still finds them

## Symptom

Your program cannot find a tool that is unambiguously installed and on PATH:

```
Error: failed to run git clone ...: program not found
```

From the same shell, in the same session:

```
PS> where.exe git
C:\Users\me\AppData\Local\hermes\git\cmd\git.exe
PS> git --version
git version 2.54.0.windows.1
```

So the tool is there, the shell finds it, and your process says it does not
exist. Every diagnostic you reach for agrees with the shell and against your
program, which is why this burns an afternoon.

## Repro

```rust
// PATH = C:\Program Files\PowerShell\7";C:\tools\git\cmd;C:\Windows\System32
std::env::split_paths(&std::env::var_os("PATH").unwrap()).count();
// the stray quote opens a span that never closes, so everything after it
// collapses into ONE entry naming a directory that does not exist
```

```powershell
PS> where.exe git
C:\tools\git\cmd\git.exe        # the shell has no trouble
```

The stray `"` after `7` is the whole bug. It is trivially easy to produce: a
quoted PATH entry with a typo, an installer that appends without checking, or a
hand-edited environment variable.

## Cause

Windows PATH entries may be QUOTED, because the separator is `;` and a directory
name may legally contain one. So a correct PATH parser has to be quote-aware:
inside quotes, a semicolon is data rather than a separator.

That is exactly what makes an unmatched quote catastrophic. The parser opens a
quoted span at the stray `"` and never finds its closer, so every remaining
semicolon is swallowed as part of one enormous, nonexistent directory name. Rust's
`std::env::split_paths` behaves this way, and it is behaving correctly.

Whether you are affected depends entirely on which splitter you use, and the
differences are larger than "quote-aware or not":

- `std::env::split_paths` honors a quote ANYWHERE in an entry, so a stray one
  mid-entry opens a span that swallows every later separator. This is the case
  that bites.
- libuv, which is what Node uses to resolve a command, treats an entry as quoted
  only when it STARTS with a quote. A mid-entry quote does not open a span there,
  so Node keeps finding the later entries.
- Naive `split(';')` never opens a span at all.
- `where.exe` and PowerShell's own resolution are unaffected.

Three parsers, three behaviors, one PATH. That is the part worth carrying away:
"is this PATH valid" has no single answer, so a diagnostic run through a
different runtime than the failing program can confirm the wrong thing.

So the failure is not "PATH is broken". It is "PATH is broken for the correct
parsers only", which inverts the usual debugging instinct: the tools you trust to
check are the ones that cannot see the problem.

## Workaround

Fix the PATH — but you usually cannot, because it is the user's machine. So make
the failure legible instead:

```rust
let raw = std::env::var_os("PATH").unwrap_or_default();
let quotes = raw.to_string_lossy().matches('"').count();
if quotes % 2 != 0 {
    eprintln!("PATH contains an unmatched quote; entries after it are unreadable");
}
```

An odd number of quote characters in PATH is always a bug in the PATH, and
checking for it costs one line. Reporting THAT instead of "program not found"
turns a multi-hour hunt into a one-line fix for the user.

If you must be tolerant, fall back to naive semicolon splitting when the
quote-aware parse yields an entry containing `;` — that entry is fictional by
construction.

## Verification note

The `std::env::split_paths` behavior is read from the Rust standard library
source, and the failure was reported against a Rust binary on Windows
(openai/codex#38421) with `where.exe` succeeding in the same shell. The
contrasting libuv behavior is read from its process source. Neither was executed
in this loop, hence `repro: historical`.

---

`node-path-host-delimiter` is about the SEPARATOR being wrong (`:` versus `;`).
This is one level deeper: the separator is right, the parse is right, and one
character of user data makes the stricter parser produce a fictional answer while
the looser ones carry on.


---


# An extensionless shim on PATH is invisible to Windows spawn — ENOENT with the file right there

## Symptom

A test fixture (or dotfiles setup) drops an extensionless shebang script named
`codex` into a PATH directory — the POSIX way. Windows spawn returns ENOENT.
The file exists, is on PATH, and chmod 755 "succeeded" (a no-op on NTFS).

## Repro

```js
// binDir/codex  (#!/bin/sh script, no extension), binDir on PATH:
spawnSync("codex");        // ENOENT — never a candidate
```

## Cause

CreateProcess/PATHEXT resolution only tries the extensions in PATHEXT
(.COM;.EXE;.BAT;.CMD;...). An extensionless file is not in the candidate set at
all — there is no execute bit to save it, because NTFS ignores POSIX modes.
Distinct from npm-ps1-not-comspec (a WRONG shim wins) and pathext-exe-beats-cmd
(rank order): here NOTHING PATHEXT-legal exists, so resolution finds nothing.

## Workaround

- Ship .cmd (or .exe) alongside any extensionless POSIX shim when Windows is a
  target; fixtures must create platform-appropriate shims.
- Diagnosis rule: "ENOENT but the file is right there on PATH" on Windows =
  check the extension against PATHEXT first.

## The mirror image: a resolver that tries the bare name first (GOAT 2, 2026-12-07)

npm puts an extensionless sh script next to every `.cmd` shim
(`npm-global-install-is-only-shims`). A hand-written resolver that tries the bare name
before PATHEXT's extensions finds that script and hands it to CreateProcess, which
cannot run it. GOAT 2's device toolchain resolved `npm` to npm's sh script this way,
and could also take `.\node.exe` from a relative `.` PATH entry (source audit). PR #4165
(merged as `90fe4a41e4`) changes the Windows lookup to absolute PATH entries only,
with PATHEXT's extensions in order and never the bare name.

The opposite mistake is reading an unset or empty PATHEXT as "no extensions", which
finds nothing. Windows' default is `.COM;.EXE;.BAT;.CMD`, and the resolvers added in
PR #4150 fall back to it.

A presence probe has the same blind spot. GOAT's `executable_exists` at `3f4a5f0`
still tries the empty extension first, so for a failure classifier it reports the sh
shim as present even though Windows cannot start it (INFERRED from source). Whether a
file is on PATH and whether Windows can start it are different questions; resolvers
and probes should answer the second.

## An absolute path does not help either (OpenCodex, 2026-12-07)

Skipping PATH lookup does not rescue the fixture. OpenCodex's `quota dispatch probes an
agy-acp adapter` test wrote an extensionless `#!<node>` script, ran `chmod 0o755`, and
passed its absolute path through `OPENCODEX_AGY_BIN`. CreateProcess still needs a
PE image or a PATHEXT-dispatched script, and spawning without a shell does not read the
shebang, so the version probe failed. The product code turned that into "adapter
unavailable", and the test saw only `customWindows` as `undefined`, with no spawn error in
the assertion (full-matrix CI run 47802784680, windows shard 14/14). PR #9408 (merged as
`a0a3a59d7c`) runs that real-process case on POSIX only; Windows child handling stays
covered by injected-platform tests. When a probe maps every spawn failure to
"unavailable", log or assert the underlying spawn error so this shows up as a launch
failure rather than a missing value.


---


# A sibling .exe silently beats your .cmd shim — PATHEXT rank order

## Symptom

A wrapper that rewrites `tool.cmd` works for months. Then an updater drops
`tool.exe` in the SAME directory and every invocation silently bypasses the
wrapper — no error, just the unwrapped binary running.

## Repro

```powershell
$env:PATHEXT   # .COM;.EXE;.BAT;.CMD;...  ← .EXE outranks .CMD
# dir with both tool.exe and tool.cmd → "tool" resolves to tool.exe, always.
```

## Cause

PATHEXT is an ordered list. Extensionless resolution tries `.COM`, then
`.EXE`, then `.BAT`/`.CMD` — within the same PATH entry. A shim strategy that
only owns the `.cmd` name is one updater run away from being invisible.

## Workaround

- Shim ALL launchable siblings (or rename/refresh the `.exe` too, as the
  referenced fix does).
- Detection: after installing a shim, resolve the bare name again and verify it
  lands on your shim.


---


# A Windows proxy setting can name different servers for HTTP and HTTPS

## Symptom

INFERRED: A program that translates a Windows static system proxy into proxy environment variables may route HTTP requests through the HTTPS destination's proxy, or apply a proxy to a scheme that had no entry. Whether requests fail depends on the network and client.

OBSERVED in the OpenCodex commit: the old parser chose `https` before `http` and the calling code assigned that one URL to both environment variables. The new tests specify separate endpoints and expect each destination scheme to retain its own proxy. They use an injected registry reader; the commit does not record a live Windows network failure.

## Repro

With Node installed on Windows, run this standalone example with `node proxy-example.js`. It models the old selection and compares it with the expected mapping; it makes no network request and changes no settings.

```js
const value = 'http=proxy-a:8080;https=proxy-b:8443';
const entries = Object.fromEntries(value.split(';').map(s => s.split('=')));
const selected = entries.https || entries.http;
console.log('collapsed:', { HTTP_PROXY: selected, HTTPS_PROXY: selected });
console.log('scoped:', { HTTP_PROXY: entries.http, HTTPS_PROXY: entries.https });
```

The collapsed mapping uses `proxy-b:8443` for both; the scoped mapping retains `proxy-a:8080` for HTTP. To inspect an existing user's Windows value without changing it, run `reg query "HKCU\Software\Microsoft\Windows\CurrentVersion\Internet Settings" /v ProxyServer` in PowerShell. The value may be absent or use a different form; an enabled static proxy is needed for this translation to apply.

## Cause

The source describes `ProxyServer` as either one bare endpoint or a semicolon-separated list of destination-scheme assignments. Reducing that list to a single endpoint throws away the scheme association before populating HTTP_PROXY and HTTPS_PROXY. The endpoint URL's own `http://` protocol describes how to contact the proxy, not the destination scheme represented by the registry key.

## Workaround

Parse the assignments separately and set each corresponding variable only when its entry exists; a bare endpoint applies to both. Normalize and validate endpoints, preserve explicit proxy environment settings according to the application's precedence policy, and handle SOCKS-only settings separately. PAC/WPAD, bypass lists, and live changes require separate handling; this static mapping does not reproduce them. Consumers must support the chosen environment variables.

## Verification note

Historical: the cited test exercises an injected value and expected mapping, not a documented live Windows proxy or network run. The standalone example illustrates the data loss; it has not been verified on a Windows host for this draft.


---


# A reader can be denied while a Windows file is being replaced

## Symptom

A reader opening a state file can fail briefly even when the application uses replacement to publish updates. OBSERVED: the later GOAT Windows test source reports a hosted-runner probe in which a write-capable handle opened without sharing caused Go's read open to return `ERROR_SHARING_VIOLATION`; a delete-pending target returned `ERROR_ACCESS_DENIED`. Its tests simulate those states and retry the read. The delete-pending test does not perform a concurrent replace; it marks the old file for deletion, closes its last handle after the refused read, and creates a new file at the path.

The earlier test expected a read-only exclusive handle to refuse Go's read; the later runner probe says that particular setup did not do so there. The write-capable handle below follows the later setup.

## Repro

INFERRED standalone sketch on Windows PowerShell; it works in a new temporary folder:

```powershell
$dir = New-Item -ItemType Directory -Path (Join-Path $env:TEMP ("fpx-share-" + [guid]::NewGuid().ToString("N")))
$f = Join-Path $dir 'state.txt'
[IO.File]::WriteAllText($f, 'old')
$h = [IO.File]::Open($f, 'Open', 'ReadWrite', 'None')
try {
    try { [IO.File]::ReadAllText($f) }
    catch { $_.Exception.Message }
} finally { $h.Dispose() }
[IO.File]::ReadAllText($f)
Remove-Item -LiteralPath $dir -Recurse
```

The first read is expected to fail due to incompatible sharing; after the handle closes, the second should read `old`. This isolates sharing denial, not an actual replacement. The cited GOAT test separately simulates the delete-pending window.

## Cause

Windows checks the desired access and sharing modes of open handles. An incompatible existing handle can refuse a new read open. A file marked for deletion but still held open is another state that the cited runner probe reports as denying a read. INFERRED: a reader that assumes a replacement always leaves an immediately readable old or new pathname can encounter these transient states. A read-only destination attribute is a separate cause of a failed writer replacement.

## Workaround

Where concurrent updates are expected, retry known transient read-open failures with bounded backoff, then return the original error if the budget expires. Keep missing-file behavior explicit and preserve permanent permission errors; `ERROR_ACCESS_DENIED` alone does not establish that a failure is transient. The GOAT implementation excludes missing files from retries and bounds the sum of waits.

## Verification note

No Windows reproduction was run in this drafting lane. The standalone PowerShell sketch is inferred; the cited source reports a hosted Windows runner probe and includes tests that simulate the two handle states.


---


# A read-only destination can block an atomic replacement on Windows

## Symptom

OBSERVED: the source reports `catalog sync skipped: EPERM ...` while replacing a Windows catalog with a read-only attribute. It describes the diagnosis and retry in the implementation.

## Repro

In a disposable Windows directory create a destination and a sibling temporary file. Set the destination attribute with `attrib +R destination.txt`; attempt `require('node:fs').renameSync('temp.txt','destination.txt')` from Node. Clear the attribute with `attrib -R destination.txt` and retry. This standalone sketch is inferred, not independently verified in this lane.

## Cause

The destination read-only file attribute can prevent replacement on Windows, independently of an open-handle sharing conflict.

## Workaround

For a destination the application owns, inspect the attribute after a permission refusal, clear it deliberately if the application policy permits, then retry once. Preserve unrelated errors and avoid changing unrelated files.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# Recursive mkdir of an existing Windows drive root can fail with EPERM

## Symptom

OBSERVED: the GOAT fix says cloning into a new folder directly under a drive root no longer fails, and its code comment states that recursive mkdir of a Windows drive root fails with `EPERM`. Its added test substitutes a mock filesystem and checks that the root is not passed to `makeDirectory`; it is not a Windows reproduction of the error.

## Repro

On Windows with Node, run this from a local drive. The argument is the root of the current working directory, not a new directory to create:

```js
const fs = require('node:fs');
const path = require('node:path');
const root = path.parse(process.cwd()).root;
console.log({ root });
try { fs.mkdirSync(root, { recursive: true }); console.log('succeeded'); }
catch (error) { console.log(error.code, error.message); }
```

The historical report predicts `EPERM`; test on the Node and Windows versions of interest. For comparison, try an existing ordinary temporary directory with `recursive: true`. Do not run the drive-root probe against a network share and assume the same result.

## Cause

INFERRED: the root is a special case for the Windows recursive directory-creation path, so assuming that recursive mkdir accepts every existing directory is unsafe. The cited patch identifies the condition and error but does not establish the lower-level Windows call or explain why it returns that error.

## Workaround

GOAT checks whether the destination parent already exists and calls recursive mkdir only when it does not. Handle probe and creation errors explicitly and account for changes between the existence check and use; an existence check alone does not guarantee the path is a directory or remain stable.

## Verification note

No Windows reproduction was run in this round. The source comment reports the error and the new test uses a mock; the standalone Node sketch and version-dependent behavior remain to be checked.


---


# A port probe cannot reserve a later bind

Applies: macos
Seen on: macos version-unrecorded · lidge-jun/opencodex@dc3f7600ba6d9475aac6b5d8370adf8fec22f023

## Symptom

OBSERVED: two macOS CI tests failed with EADDRINUSE at the server bind after probing and closing available ports. The CI log did not identify the occupier.

## Repro

Not run: bind a temporary socket to port 0, read its assigned port, close it, and delay before binding a server to that port while other processes allocate ports.


```python
import socket
probe = socket.socket()
probe.bind(('127.0.0.1', 0))
port = probe.getsockname()[1]
probe.close()  # another binder may take port here
server = socket.socket()
server.bind(('0.0.0.0', port))
```

## Cause

INFERRED: a closed probe does not hold the port; another bind may win. The probe also checked loopback while the server bound a wildcard address, so its address scope differed. The evidence does not establish which caused the failures.

## Workaround

Bind the real listeners directly to port 0 and use their assigned ports, retaining each socket until done; the test fixture applies this to both listeners.


---


# writing to nul.txt succeeds and creates nothing, because a handful of MS-DOS device names are still reserved in every directory

## Symptom

A file write reports success and the file is not there. No exception, no error
code, nothing in the directory listing:

```
C:\> echo hello > nul.txt
C:\> dir nul.txt
File Not Found
```

The realistic version is not someone typing `nul.txt`. It is an extractor
unpacking an archive that contains `aux`, a generator naming a file from a data
field that happens to be `con`, or a test fixture named after a case id. Those
work on Linux and macOS, so they reach Windows already committed.

## Repro

```
C:\> echo hello > NUL.txt
C:\> echo hello > NUL.tar.gz
C:\> mkdir sub && echo hello > sub\NUL.txt
C:\> dir /b
sub
```

Microsoft's own documented example, with the superscript form:

```
C:\> echo test > COM¹
```

That "fails to create a file" — the docs say so in those words, and the
superscript digits are the sentence that makes the reservation explicitly apply
in every directory rather than only at the root.

On Linux and macOS all of these are ordinary filenames.

## Cause

`CON`, `PRN`, `AUX`, `NUL`, `COM1`-`COM9`, `LPT1`-`LPT9` and the ISO-8859-1
superscript forms (`COM¹`, `COM²`, `COM³`, and the `LPT` equivalents) are MS-DOS
device aliases that Win32 still honors. Path parsing recognizes a legacy device
name as its own path type and rewrites it into the NT device namespace before any
directory is applied, so `C:\anywhere\NUL.txt` resolves to the Null device rather
than to a file in that folder.

Three details do most of the damage:

- **An extension does not help.** Microsoft documents `NUL.txt` and
  `NUL.tar.gz` as both equivalent to `NUL`.
- **`CreateFile` opens devices as well as files**, so the call SUCCEEDS. That is
  why there is no error to catch: your bytes went to the Null device, and a
  write to `CON` goes to the console instead.
- **The list is exact and short.** `COM10`, `COM0`, `CON1`, and `console.txt` are
  not reserved. `CON.txt` is. Serial ports past 9 need the `\\.\COM56` form
  precisely because they are not in the legacy set.

When a reserved-name call fails rather than succeeds, the runtime error adds a
second layer of confusion. Following the published mapping tables, Win32
`ERROR_INVALID_NAME` (123) reaches Node as `ENOENT` and Python as `EINVAL`, so
the same wall would carry two different names depending on your language. Which
Win32 code a given reserved name actually returns, for a given open disposition,
is not something this corpus has executed — see the verification note.

Windows 11 did not repeal this. What changed there is narrower: .NET's
`Path.GetFullPath` no longer rewrites a path that BEGINS with a legacy device
name. The reserved-name list itself is current documentation.

## Workaround

Reject or mangle the closed set at the Windows boundary, matching on the stem
rather than the whole filename:

```js
const RESERVED = /^(con|prn|aux|nul|com[1-9¹²³]|lpt[1-9¹²³])(\.|$)/i;
if (RESERVED.test(basename)) throw new Error(`reserved device name: ${basename}`);
```

Put that check in generators, archive extractors, and fixture naming — the three
places that produce filenames nobody typed.

What does not work: adding an extension, moving it into a subdirectory, or
trusting an existence check afterwards. `Test-Path` and `fs.existsSync` can be
answering for the device rather than for a file.

The `\\?\` extended-length prefix disables the path parsing that performs the
device rewrite, which is the documented mechanism — but it applies only to
fully-qualified Unicode paths on APIs that accept it, and Explorer is not
guaranteed to understand what you create that way. Treat it as a targeted escape
hatch, not an application-wide setting.

## Verification note

Quoted from Microsoft's file-naming documentation: the reserved list including
the superscript forms, the "reserved in every directory" statement, the
`NUL.txt` and `NUL.tar.gz` equivalence, and `echo test > COM¹` failing to create
a file.

NOT executed, and therefore stated as inference rather than observation: the
exact Win32 error a given reserved-name open returns and how each runtime maps
it; whether a `\\?\`-prefixed `nul.txt` create produces a real file (the docs
say the prefix disables the parsing that performs the device rewrite, which is
not the same sentence); and whether reading `con.txt` blocks on console input.
This corpus has no Windows host, hence `repro: historical`.

---

`test-path-trailing-whitespace` is the other case where Win32 path parsing
silently rewrites what you asked for. There a trailing space is stripped; here a
whole name is redirected to a device.


---


# a long Run registry command can leave an autostart app silent at sign-in

## Symptom

OBSERVED: OpenCodex's fix commit reports that a user with a long Windows profile
and npm prefix had a tray autostart command over 260 characters; the tray
"silently never launched after sign-in". Its registry entry held a full
PowerShell invocation and several paths. The commit reports the incident, not a
recording of a controlled Windows logon test.

## Repro

INFERRED diagnostic experiment, using a disposable Windows account: in
PowerShell create two uniquely named HKCU Run entries. The short control and the
long entry each write a separate marker after sign-in. The long command pads an
encoded script with a comment; its executable and file paths remain short.

```powershell
$key = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
$names = 'FPXRunShortProbe', 'FPXRunLongProbe'
foreach ($m in 'fpx-run-short.txt', 'fpx-run-long.txt') {
    if (Test-Path (Join-Path $env:TEMP $m)) { throw "Marker already exists: $m" }
}
foreach ($name in $names) {
    if ((Get-Item $key).GetValueNames() -contains $name) {
        throw "Probe value already exists: $name"
    }
}
$short = 'powershell.exe -NoProfile -Command "Set-Content -Path (Join-Path $env:TEMP fpx-run-short.txt) -Value ok"'
$script = 'Set-Content -Path (Join-Path $env:TEMP fpx-run-long.txt) -Value ok' + "`n#" + ('x' * 250)
$encoded = [Convert]::ToBase64String([Text.Encoding]::Unicode.GetBytes($script))
$long = 'powershell.exe -NoProfile -EncodedCommand ' + $encoded
$short.Length; $long.Length
New-ItemProperty -Path $key -Name $names[0] -Value $short -PropertyType String | Out-Null
New-ItemProperty -Path $key -Name $names[1] -Value $long -PropertyType String | Out-Null
```

Sign out and back in to the same account. Check `fpx-run-short.txt` and
`fpx-run-long.txt` in `$env:TEMP`; a short marker without a long marker is
consistent with the reported failure but does not rule out other startup causes.
The script refuses to start if a probe value or marker already exists, so the cleanup below only removes what the probe created:

```powershell
$key = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
Remove-ItemProperty -Path $key -Name FPXRunShortProbe,FPXRunLongProbe
Remove-Item (Join-Path $env:TEMP 'fpx-run-short.txt'), (Join-Path $env:TEMP 'fpx-run-long.txt') -ErrorAction SilentlyContinue
```

## Cause

Microsoft documents a maximum of 260 characters for the command line in a Run
or RunOnce registry value. This limit concerns the complete startup command,
not the length of one filesystem path and not the separate CreateProcess command
line limit. INFERRED: a command assembled from individually valid paths can
exceed the Run limit while its registry value is still present; registration
alone does not establish that the program ran.

## Workaround

Keep the registered command short and put the longer invocation in an owned
launcher at a short path. OpenCodex writes a VBS launcher containing its full
PowerShell command and registers a shorter `wscript.exe` invocation; it checks
the resulting Run command length and refuses installation if it exceeds 260.
A short launcher path still matters: the wrapper itself can be too long. Protect
the launcher from untrusted replacement and check actual application liveness
separately from registry registration.

## Verification note

The commit reports the Windows sign-in symptom. Its regression test only checks
constructed command strings: the old form exceeds 260 and the new form is at
most 260. It does not perform a Windows sign-in. The standalone experiment above
has not been run here, and its outcome and exact boundary behavior need Windows
verification. The limit is attributed to Microsoft's Run-key documentation.


---


# A Rust append handle cannot truncate a file on Windows

## Symptom

A logger can append to its file but fails when it tries to shorten it to recover a torn record or roll back a partial write. GOAT's source comment says Windows `append(true)` omits `FILE_WRITE_DATA` and `set_len` fails with `ERROR_ACCESS_DENIED` during these operations. The comment is source evidence for the behavior; it does not establish an independently observed incident or a specific Windows version.

## Repro

INFERRED standalone sketch, using Rust on Windows. Run in a scratch directory; it overwrites `append-probe.txt`:

```rust
use std::{fs::{self, OpenOptions}, io};

fn main() -> io::Result<()> {
    let path = "append-probe.txt";
    fs::write(path, b"partial record")?;
    let append = OpenOptions::new().read(true).append(true).open(path)?;
    println!("append handle set_len: {:?}", append.set_len(0));
    drop(append);
    let write = OpenOptions::new().read(true).write(true).open(path)?;
    println!("write handle set_len: {:?}", write.set_len(0));
    Ok(())
}
```

The expected contrast is an access-denied error for the append handle and success for the write handle, subject to filesystem permissions. This sketch has not been run on Windows in this lane.

## Cause

GOAT's checked-in comment attributes the failure to the append handle lacking `FILE_WRITE_DATA`. Windows `SetEndOfFile`, used for changing the end of a file, requires that access right. Having append permission does not by itself grant permission to change existing file length.

## Workaround

If the program must truncate as well as append, open the file with write access and seek to the end before each append. GOAT serializes writers under a lock before doing so. All cooperating writers must use the same lock: a separate seek and write does not preserve atomic append semantics in the presence of concurrent writers. Keep read access if recovery needs to inspect the tail.

## Verification note

No Windows reproduction was run in this drafting lane. The cited commit's source comment describes the failure; the standalone sketch and expected control remain to be verified on Windows.


---


# Redirecting a test home does not redirect the Windows user registry

## Symptom

A test redirects its home and temporary folders, yet a user-scope PATH update persists in the actual user's registry. Removing the disposable home leaves the PATH entry behind.

OBSERVED: the source comment for show-me-the-env records that a sandboxed load put its fake home's `.local\bin` first on the real user PATH. An earlier commit reports a test inserted another directory into the real PATH twice and removed it each time. The later regression tests stub the registry writer.

## Repro

On Windows with Node, compare the same registry value before and after redirecting the child process's home. This reads the registry without modifying it:

```js
const { execFileSync } = require('node:child_process');
const os = require('node:os');
const query = env => execFileSync('reg.exe', ['query', 'HKCU\\Environment'], { env, encoding: 'utf8' });
const before = query(process.env);
const fake = { ...process.env, HOME: 'C:\\sandbox-home', USERPROFILE: 'C:\\sandbox-home' };
const after = query(fake);
console.log('same HKCU environment:', before === after);
console.log('process token home:', os.userInfo().homedir);
```

INFERRED: absent concurrent registry changes, the two queries return the same account's environment; changing these variables alone does not select a different registry hive. An actual user-scope write under that fake environment would still target that account.

## Cause

The process environment controls path lookups such as Node's `os.homedir()`, whereas `HKEY_CURRENT_USER` refers to the current user's registry mapping. A guard comparing a redirected home with `os.homedir()` can therefore mistake the fake home for the real one while the registry remains real. This differs from a HOME and USERPROFILE disagreement and from copying the merged process PATH into User PATH.

## Workaround

Inject or mock registry reads and writes in tests, including failure tests, and assert that no real write was attempted. Treat home-variable overrides as path redirection rather than registry isolation. For production safeguards, compare the intended target with independently established user identity and reject foreign-home or temporary-path writes; the cited fix uses `os.userInfo().homedir` and guards before invoking the writer.

## Verification note

The reported PATH changes are from the cited commit and source comment; the shown read-only reproduction is derived from the mechanism and was not run on Windows for this draft. The source tests use a stub, not a live registry write. `both` is the corpus PowerShell-version field, not a claim of testing either shell version.


---


# A desktop launch can miss PATH changes made only in a login shell

Applies: linux · init systemd
Seen on: linux Ubuntu 24.04 · LilMGenius/show-me-the-env@af97e42a7b

## Symptom

OBSERVED on Ubuntu 24.04: a login-shell PATH change made the terminal probe find the intended command while a desktop launch still missed it. The desktop probe passed after the user manager environment was configured.

## Repro

Add a directory containing a command to a login shell startup file, then compare `command -v` in a fresh login shell with a desktop process launched by the user manager. Illustrative; not rerun here.

## Cause

INFERRED: In the tested launch path the desktop process inherits the user manager’s environment; a subsequent shell-only PATH change does not update that manager. Other desktop session launch paths can have different environment sources.

## Workaround

Configure the systemd user environment with an appropriate environment.d file and reload or restart the relevant user session as needed. File precedence matters: the source measured a later system file overriding an earlier filename.


---


# Installed a tool, still 'not found' — your session's PATH is a snapshot

## Symptom

An installer runs `winget install node` (or similar), the install succeeds, and
the very next line — `node --version` — fails with "not recognized". The user
opens a NEW terminal and it works. Agents retry the install in a loop.

## Repro

```powershell
winget install OpenJS.NodeJS ; node --version
# 'node' is not recognized as the name of a cmdlet...
# New terminal: node --version → works.
```

## Cause

Installers write PATH to the REGISTRY (Machine/User scope). `$env:Path` is a
process-creation snapshot of that merge — it never refreshes itself. Everything
the current session spawns inherits the stale copy, so the just-installed tool
is invisible until a new process re-reads the registry.

## Workaround

```powershell
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' +
            [Environment]::GetEnvironmentVariable('Path','User')
```

Re-merge from the registry after any install step (the referenced installer does
exactly this between winget and the first node call). Scope-read before writing,
per envpath-pollutes-user — the two traps are mirror images.


---


# SQLite no-follow can reject a macOS system path containing /var

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat@7816410784

## Symptom

OBSERVED: the commit reports gateway database opens failing on macOS when the path contained `/var`, a symlink to `/private/var`, and SQLite was opened with `SQLITE_OPEN_NOFOLLOW`. It records no exact error text or OS version.

## Repro

INFERRED sketch, not run here: create a disposable directory accessible under `/var` on macOS and open a new database within it using SQLite's `SQLITE_OPEN_READWRITE | SQLITE_OPEN_CREATE | SQLITE_OPEN_NOFOLLOW`. Compare with its canonical parent under `/private/var`, keeping the final filename unchanged.

## Cause

The source says the SQLite flag refuses a symlink anywhere in the supplied path. INFERRED: a trusted system directory alias can therefore trigger the same no-follow rejection intended to guard an unsafe final database path.

## Workaround

Resolve a trusted parent directory before joining the database filename, and retain checks on the final database and its sidecars, as in the patch. Canonicalization and separate checks do not by themselves prevent a concurrent path swap; use stronger anchored operations when the threat model requires them.


---


# Read-only SQLite WAL access can fail when shared memory is absent

Applies: macos
Seen on: macos 26 · lidge-jun/opencodex#4943

## Symptom

OBSERVED: on macOS 26, an idle WAL-mode Codex database without `-wal` or `-shm` returned `SQLITE_CANTOPEN` (14) on a `mode=ro` query; the application reported a generic preflight refusal. The same issue reports that a live read-write connection allowed the sync to complete.

## Repro

The report's reproduction closes the application cleanly, verifies the idle database has no sidecars, then compares a read-only query such as `sqlite3 "file:$HOME/.codex/state_5.sqlite?mode=ro" "SELECT COUNT(*) FROM threads"` with an immutable read. This lane did not run it. Do not delete WAL files from a real database: they can contain committed data.

## Cause

INFERRED from the report: the read-only connection could not initialize or access the WAL shared-memory state in that environment. A catch-all then converted the SQLite failure into a generic application error. Other permission and SQLite configurations can behave differently.

## Workaround

When permitted, keep a read-write connection open so SQLite can create required sidecars, or report the underlying error for diagnosis. The later fix guarded the first read as well as the open, allowing a targeted immutable fallback only on the classified open failure when both sidecars are absent. Use an immutable read only when the database is truly immutable for the connection lifetime, since ignoring concurrent changes can yield stale or inconsistent results; checking sidecars alone does not prevent a writer starting concurrently.


---


# A symlinked SQLite database backup can omit the live WAL

Applies: macos · linux
Seen on: macos not-observed · commit does not identify test OS; linux not-observed · commit does not identify test OS

## Symptom

OBSERVED: the commit reports that a pre-update backup looked for WAL and SHM next to a database symlink and omitted committed writes, which were then lost on rollback. A regression test exercises an unclosed WAL and a failed trial. The source does not identify the OS on which the failure was observed.

## Repro

INFERRED sketch, not independently run here: create a database through a symlink to a file in another directory, enable WAL, disable autocheckpoint, commit a row and keep the connection open. Compare the sidecars beside the link and target; copy only the link-path sidecars and inspect a restored copy. Use disposable data and coordinated database snapshots.

## Cause

The patch states that SQLite puts the sidecars beside the resolved database target. INFERRED: appending `-wal` to the symlink spelling can therefore select a nonexistent or unrelated file and omit uncheckpointed commits.

## Workaround

Use SQLite's backup facilities or coordinate a consistent snapshot with database access. The cited launcher resolves the actual target before copying sidecars and checks backup space using those paths. Resolving a name alone does not guarantee a consistent concurrent snapshot.


---


# a new file under a symlinked parent can bypass a literal path guard

Applies: macos · linux
Seen on: macos not-observed · source does not identify the test host; linux not-observed · source does not identify the test host

## Symptom

OBSERVED in a reviewer reproduction with OS unrecorded: a first write through a symlinked directory created a protected file despite a guard on the literal path. Applicability to macOS and Linux is inferred from POSIX symlink behavior.

## Repro

Create a symlink from an allowed directory to a protected directory, then attempt a first write to a nonexistent file through that symlink. A guard comparing only the literal destination can approve it. This sketch was not run here.

## Cause

A missing leaf cannot itself be resolved by ordinary `realpath`, but the operating system follows symlinked parent components when creating the file. INFERRED: leaving the nonexistent target literal makes a guard miss the destination directory.

## Workaround

Resolve the existing parent and apply the guard to that directory before the write, as in the cited fix. If an adversary can change the path concurrently, this check alone is subject to a race; use directory handles and appropriate no-follow controls for a security boundary.


---


# A Linux desktop package can install resources away from its executable

Applies: linux
Seen on: linux ubuntu 26.04.1 x64 · lidge-jun/opencodex#6720

## Symptom

OBSERVED on Ubuntu 26.04.1: a desktop application attached to a separately started server and displayed a JSON fallback saying its GUI build was missing. The Debian package did contain the GUI under `/usr/lib/OpenCodex/gui/dist`; the executable was under `/usr/bin`.

## Repro

Install the affected package and start its server outside the desktop shell, without the GUI directory environment override. Request `/`: the issue records `dashboard.available: false`, while `dpkg -L` shows the installed `gui/dist/index.html` under `/usr/lib/OpenCodex`. Not rerun here.

## Cause

The standalone server searched for `gui/dist` beside its executable, while Tauri's Linux package placed resources under the product's `/usr/lib` directory. The desktop shell supplied the resource directory to its own sidecar, but other starters did not.

## Workaround

Use the Tauri resource directory or discover the package-specific resource path for all starters. The issue reports that setting the GUI directory explicitly also worked; PR 6722 adds package-layout candidates. The exact path varies by package and prefix.


---


# the port is still busy after your server exited, because Windows keeps TCP state the dead socket left behind and SO_REUSEADDR does not clear it

## Symptom

Your server exits cleanly and the next start cannot bind:

```
Error: listen EADDRINUSE: address already in use 127.0.0.1:8080
```

No process holds the port. `tasklist` shows nothing, you killed the tree, the
handles are closed. Waiting a minute or two fixes it, which is the tell — and so
is the fact that a restart loop in CI fails while a human retrying by hand
succeeds.

You reach for `SO_REUSEADDR`, because that is what fixes this on Linux. Your
runtime will not let you — and that refusal is deliberate.

## Repro

Stop a server that had a live client connection, then immediately look at what is
left:

```
C:\> netstat -ano -p tcp | findstr :8080
  TCP    127.0.0.1:8080     127.0.0.1:52144    TIME_WAIT       0
```

PID `0`: no process owns it. The row is kernel-side connection state, and a new
bind on the same local endpoint is refused while it exists.

## Cause

A closed socket does not immediately free its endpoint. The kernel keeps a
Transmission Control Block for it — `TIME_WAIT` after an active close, plus other
lingering states — so late packets from the old connection cannot reach a new
one. That much is standard TCP and happens everywhere.

What differs is the escape hatch, and the difference is worse than "it does not
work". Windows `SO_REUSEADDR` DOES let you bind over a `TIME_WAIT` — and it also
lets you bind over a port another process is actively listening on, hijacking it.
The two behaviors are the same option. That is why runtimes refuse to set it for
you: libuv's Windows implementation says so directly in its bind path, because
enabling it to solve your restart problem would let any process steal any
listener.

The adjacent option is not a workaround either. `SO_EXCLUSIVEADDRUSE` exists to
prevent that hijacking, and it makes the `TIME_WAIT` case strictly worse: a bind
fails even for endpoints only lingering state occupies.

So the honest summary is that Windows gives you a choice between a security hole
and your current problem, and your runtime already chose for you.

GOAT's Windows host code explicitly guards
against overlapping binds by setting `SO_EXCLUSIVEADDRUSE` on its loopback socket
before binding. It first probes the IPv4 wildcard and closes that probe; the probe
and final bind are separate operations and can race. This is a design response to
the Winsock behavior described in the source, not a recorded Windows reproduction
of a hijack. Its cited two-server incident occurred on macOS, not Windows. Exclusive
binding protects the endpoint while held, with the retained-TCP-state tradeoff
already described in this case.

## Workaround

Delete the leftover state explicitly. Win32 exposes it through `SetTcpEntry` with
the row's state set to `MIB_TCP_STATE_DELETE_TCB` (12), which tears down the TCB
for a specific four-tuple:

```go
// iphlpapi.dll SetTcpEntry, MIB_TCPROW{State: 12, LocalAddr, LocalPort, RemoteAddr, RemotePort}
row := mibTCPRow{State: 12, LocalAddr: local, LocalPort: lp, RemoteAddr: remote, RemotePort: rp}
setTCPEntryProc.Call(uintptr(unsafe.Pointer(&row)))
```

Two limits worth knowing before you build on it. It needs administrator rights,
and the structure is IPv4-only — there is no IPv6 equivalent that safely
represents the row, so a dual-stack listener can only ever have half its leftovers
cleared this way.

Because of those limits, the durable answer is usually to stop needing the exact
port on the next start: bind port 0 and publish the assigned port, or use a small
candidate range with fallback. That turns a hard failure into a startup detail.

`SO_LINGER` with a zero timeout avoids creating the state in the first place, by
sending an RST instead of a clean close — but it is a decision the CLOSING side
makes before closing, not something you can apply to a port already stuck, and it
discards unsent data.

If you enumerate rows to find what to delete, read them structurally rather than
by scraping `netstat` output — that text is localized, and matching English state
words is its own trap.

---

`unlink-while-open-ebusy` is the file-handle version of "the resource outlives
the process". This is the socket version, and it is worse in one specific way:
there is no handle to close and no process to kill, so every technique that fixes
the file case does nothing here.


---


# Test-Path says True for a path with trailing whitespace that Node cannot open

## Symptom

A path passes validation in PowerShell and then does not exist for the tool you
hand it to. Same string, same machine, same moment.

```
PowerShell Test-Path:   True
PowerShell Get-Content: data
node existsSync:        false
```

Because PowerShell *reads the file successfully*, the validation step you added
to catch bad paths is the thing that certifies the broken one.

## Repro

A path carrying trailing whitespace, the way real data does — read from a
manifest, a CSV column, a tool's stdout:

```powershell
[IO.File]::WriteAllText("$env:TEMP\real.txt", "data")
[IO.File]::WriteAllText("$env:TEMP\list.txt", "$env:TEMP\real.txt ")   # note the space

$p = Get-Content "$env:TEMP\list.txt"
$p.Length                      # 43
[int][char]$p[-1]              # 32   <- a real space, still attached

Test-Path $p                   # True
Get-Content $p                 # data

node -e "console.log(require('fs').existsSync(process.argv[1]))" $p
# false
```

A trailing dot behaves the same way:

```powershell
Test-Path "$env:TEMP\real.txt."   # True
```

## Cause

Win32 path normalization strips trailing spaces and dots before the filesystem
call, so `"file.txt "` and `"file.txt."` both resolve to `file.txt`. PowerShell's
providers go through that normalization; `Test-Path` and `Get-Content` therefore
succeed.

Runtimes that pass the string closer to the raw API — Node's `fs`, and many
cross-platform toolchains that treat the path as an opaque byte string — do not
get that courtesy, and correctly report that no such file exists.

So the disagreement is not a bug in either one. It is two different definitions
of what the path *is*, and PowerShell's definition is the more forgiving one,
which is exactly why it hides the problem instead of surfacing it.

## Why this shape happens constantly

The trailing character almost never comes from a human typing it. It arrives from:

- a manifest or config line with an accidental space before the newline
- a CSV column that was padded
- a tool's stdout captured without trimming
- a here-string or template where the path sits before a line break

In every one of those, PowerShell validates it, and the failure lands in the
consumer — often a different process, a different language, and a stack trace
that says the file does not exist while you are staring at proof that it does.

## Workaround

```powershell
$p = (Get-Content "$env:TEMP\list.txt").Trim()
node -e "console.log(require('fs').existsSync(process.argv[1]))" $p
# true
```

Trim every path that came from data rather than from a literal, at the boundary
where it enters your script. And do not trust `Test-Path` as a cross-tool
contract — it answers for PowerShell's normalization rules, not for the consumer's.

When a path must survive a handoff, normalize it explicitly:

```powershell
$p = [IO.Path]::GetFullPath($p.Trim())
```

---

Nothing in the archive covers path normalization differences. The nearest
neighbours (`session-path-stale`, `envpath-pollutes-user`) are about `PATH`
the environment variable, not about a filesystem path validating in one runtime
and vanishing in the next.

## Environment

`$PSVersionTable`: `5.1.26100.7705`, Edition `Desktop`, Windows 11, Node 22.14.


---


# npm update fails with EBUSY because your server exited hours ago but its child process still holds the file

## Symptom

A routine operation on a directory fails, and the error blames the filesystem for
something you did not do:

```
npm error code EBUSY
npm error syscall rename
npm error EBUSY: resource busy or locked
```

Deleting a build directory, replacing a binary, updating a global package,
cleaning a temp folder — all of them hit it. Rebooting fixes it, which tells you
it is a lock and tells you nothing about whose.

The usual culprit is a process you believe is dead. You pressed Ctrl+C on the
parent; the parent exited; a child it spawned is still running and still has the
file open.

## Repro

```powershell
PS> $f = [IO.File]::Open("$PWD\held.txt", 'Create', 'Write', 'None')
PS> Remove-Item held.txt
Remove-Item : The process cannot access the file 'held.txt' because it is being used by another process.
PS> $f.Close()          # now it deletes
```

On Linux or macOS the same sequence succeeds: the directory entry disappears
immediately and the bytes stay alive for the holder until it closes.

To find the holder:

```powershell
PS> Get-Process | Where-Object { $_.Modules.FileName -like "*held*" }
# or, for handles rather than modules, Sysinternals handle.exe -a held.txt
```

## Cause

POSIX unlink removes a name, not a file. The inode survives until the last
descriptor closes, so a running process never blocks a delete or a rename.

Windows file locking is MANDATORY, not advisory. A handle opened without
`FILE_SHARE_DELETE` — which is the default in every high-level runtime API,
including Node's `fs.open` and .NET's `File.Open` — makes the OS refuse deletes
and renames for as long as that handle lives. The refusal comes back as `EBUSY`
for a rename and `EPERM` for an unlink, neither of which names the holder.

Two things make it worse than a plain "close your files" problem:

1. A signal handler that calls `process.exit()` synchronously does not give
   sockets, database handles, or child processes time to close. The parent
   vanishes; the handles do not.
2. Windows has no process groups in the POSIX sense, so killing a parent does not
   kill what it spawned. `Ctrl+C` reaches the console group; a detached child does
   not get it, and an orphaned grandchild never does.

That second point is why the lock outlives everything you can see in a task list
you skim.

## Workaround

Make shutdown release handles before the process leaves, and kill the whole tree:

```js
const GRACE_MS = 3000;
for (const sig of ["SIGINT", "SIGTERM", ...(isWin ? ["SIGBREAK"] : ["SIGHUP"])]) {
  process.on(sig, async () => {
    const force = setTimeout(() => process.exit(0), GRACE_MS).unref?.();
    await server.close();          // drain connections
    await db.close();              // release the sqlite handle
    killProcessTree(child.pid);    // taskkill /PID <pid> /T /F on Windows
    process.exit(0);
  });
}
```

`SIGBREAK` matters: Ctrl+Break is a distinct signal on Windows, and a handler
registered only for `SIGINT` leaves the server orphaned when a user presses it.

When you must delete a path that something may hold, retry with backoff rather
than failing on the first `EBUSY` — antivirus and the search indexer take
transient handles on files you just wrote, and those clear on their own within a
second or two.

---

This is the file-lifetime half of the Windows process model.
`startup-artifact-is-not-a-process` is the liveness half: no supervisor owns your
process. Here, no unlink semantics free your file.

## 2026-09-23 first-party CI occurrence

OpenCodex's `tests/claude-integration/claude-native-affinity.test.ts` routed
through a policy path that opened a process-lifetime SQLite index
(`routing-history.sqlite`) under the temporary home. The fixture released its
other lease but left the index open; Windows refused to remove the home with
`EBUSY`. The same failure appeared on two CI runs, so this was a leaked handle
rather than a transient antivirus lock. The fix closes the index and clears its
cache in `afterEach` before cleanup (OpenCodex PR #5634).


---


# a Windows loopback connect can time out or be denied even when a startup probe expects connection refused

## Symptom

OBSERVED in OpenCodex's troubleshooting documentation: on some Windows hosts a
connection to an unused `127.0.0.1:10100` can time out. Older releases then
reported “Proxy ownership is unverified” or “Shared-client owner could not be
verified.” The documentation also gives `connect EACCES ::1:10100` as an example
when IPv6 loopback traffic is filtered. It does not establish that this IPv6 port
was vacant for that particular error.

## Repro

On a Windows host exhibiting the reported behavior, with Node installed, choose a
port independently confirmed to have no listener on the tested address. Save this
as `probe.js` in a new empty temporary folder and run `node probe.js 127.0.0.1 10100`, substituting that port. Use
`::1` to investigate the separately reported IPv6 access-denied case.

```js
const net = require('node:net');
const host = process.argv[2];
const port = Number(process.argv[3]);
const socket = net.createConnection({ host, port });
socket.setTimeout(3000, () => { console.log('connect timed out'); socket.destroy(); });
socket.on('connect', () => { console.log('connected'); socket.destroy(); });
socket.on('error', e => console.log(e.code, e.syscall, e.message));
```

A normal refusal may appear instead. This is a diagnostic sketch, not a known
reliable trigger; the source does not identify the configuration required for the
timeout or the exact filtering setup for EACCES.

## Cause

INFERRED: a timeout or denied connection leaves listener presence unresolved;
neither proves that the port is busy or vacant. The source attributes the EACCES
example to filtered IPv6 loopback traffic, but does not identify a filter or
establish the underlying cause of the timeout. No universal Windows socket behavior
or PowerShell-version dependence is established.

## Workaround

Keep timeout and connect-phase EACCES as unknown, not as refusal or proof of a
listener. Inspect endpoint ownership and local filtering; only proceed when separate
ownership evidence supports the decision. OpenCodex uses bounded bind checks on the
literal loopback address and the same-family wildcard, and retains its ownership
checks; a failed or inconclusive check remains unknown. Its source notes that a
specific bind alone can coexist with an earlier wildcard listener. Bind checks are
momentary and subject to races, so retain an ownership fence through publication and
handle a subsequent bind failure. Consider both IPv4 and IPv6 when applicable.

## Verification note

Historical: the documentation reports the symptoms but does not provide a host
configuration or raw capture. The linked tests inject timeouts and EACCES and mock
bind results; they verify application classification, not a live Windows network
failure. The diagnostic sketch has not been run on an affected host.


---


# a scheduled task whose action names a versioned folder must be rewritten on every update, and a standard-token updater cannot rewrite a task registered elevated

## Symptom

An updater downloads and verifies the new release, stages it, tries to point the
service's scheduled task at the new version, and then rolls back. The only signal is
that Task Scheduler "returned exit 1". The old version restarts and keeps running,
and the update looks broken.

OBSERVED on PC1 (Windows 11, build 26200), GOAT 2 nightly `20261207.2` to `.3`:

- The service runs as the scheduled task `\GOAT 2\goat2-host`, whose action is
  `...\goat2-host\versions\20261207.2\goat2-host.exe`.
- The official updater verified the signed archive for `.3`, failed to replace the
  task action (Task Scheduler exit 1) and rolled back to `.2`. A second registration
  attempt refused the existing `.2` action as "foreign or changed" (GOAT's own
  ownership check).
- The task's DACL grants the signed-in user read access (`0x120089`). Administrators
  and SYSTEM have write access. The session was not elevated.
- An administrator ran the same official updater elevated, and it succeeded: task
  Running, its action and the live executable in the `20261207.3` folder.

## Repro

1. From an elevated prompt, register a task for your own user whose action is
   `C:\app\versions\1\server.exe`.
2. From a normal prompt as the same user, read it: `schtasks /Query /TN <name> /XML`
   works.
3. Change its action to `C:\app\versions\2\server.exe` the way your updater does
   (re-register the XML or change the action). It fails, and the updater sees only a
   nonzero exit.

Steps 1 and 3 match what happened on PC1. That the refusal is ERROR_ACCESS_DENIED is
INFERRED from the read-only ACE and from the elevated run succeeding; PC1's raw
error text was not captured.

## Cause

A registered task is a securable object, and its DACL decides who may change it.
This one, registered from an elevated context, gave the user `0x120089`, which is
FILE_GENERIC_READ (read data, read EA, read attributes, READ_CONTROL, SYNCHRONIZE),
and gave write access only to Administrators and SYSTEM. A background updater runs
with the user's filtered token, which can run and query the task but cannot change
it.

The versioned action path turns this permission detail into a failure on every
release. Because the action names `versions\<version>\`, each update has to modify
the task, so the first routine update hits the read-only ACE. An elevated installer
followed by an unelevated background updater is the normal combination, which makes
this the default outcome rather than an edge case.

## Workaround

- Give the task an action path that never changes: a small launcher or a fixed copy
  of the server that the updater replaces by rename. A routine update then replaces
  files and leaves the task definition alone. Rewrite the task only when its
  definition itself changes, which happens rarely and is a good point to ask for
  elevation.
- When a standard-token process must be able to change the task, register it with an
  explicit security descriptor that grants the owning user write access (the `sddl`
  argument of `ITaskFolder::RegisterTaskDefinition`). Decide this at install time
  rather than discovering it during the first update.
- Before staging an update, check whether the current token can write the task, and
  stop with a clear "needs elevation" message instead of staging, failing and rolling
  back. GOAT's rollback restored `.2` correctly; keep that path even after the fix.

PR #4158 (merged) recorded this failure as a P1 backlog entry. As of 2026-12-07 no fix
for the task action has landed, so this case records the failure and the direction,
not a landed patch.


---


# Lowercasing Windows paths can merge distinct case-sensitive directories

## Symptom

OBSERVED: the commit states that lowercasing before containment could allow a case-sensitive sibling such as `PROJECT` to pass as the project directory. It does not record an exploited access.

## Repro

In a disposable NTFS directory, enable per-directory case sensitivity with `fsutil file setCaseSensitiveInfo <directory> enable` where permitted, create distinct children `project` and `PROJECT`, and compare their full names after JavaScript `toLowerCase()`. They collapse to the same string. This standalone sketch has not been run here.

## Cause

Windows supports case-sensitive directories, so folding every Windows path to lowercase can erase a distinction that the filesystem preserves.

## Workaround

Use a case-preserving canonical path and component boundaries when enforcing containment. Treat filesystem identity and concurrent path replacement as separate concerns.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.


---


# A Windows directory watch can keep reporting removals after the directory disappears

## Symptom

OBSERVED: GOAT's commit says removing a worktree on Windows could spin its server until it hung. Its watch code says Windows can keep reporting removals after the watched directory is gone. The accompanying test uses a simulated watcher and injects a removal; it verifies closure but does not itself demonstrate repeated Windows notifications.

## Repro

INFERRED probe: save the following as `watch.cjs` and run `node watch.cjs` on Windows with Node. The probe watches a fresh directory, removes it, counts notifications and closes after five seconds. Event delivery depends on runtime and filesystem; this probe may not reproduce the reported repetition.

```js
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'watch-probe-'));
let count = 0;
const watcher = fs.watch(dir, (event, name) => {
  console.log(++count, event, name, 'exists:', fs.existsSync(dir));
});
watcher.on('error', error => console.log('watch error:', error.message));
setTimeout(() => fs.rmSync(dir, { recursive: true, force: true }), 500);
setTimeout(() => { watcher.close(); console.log('events:', count); }, 5500);
```

## Cause

The source reports that the watcher can continue emitting removal events after its directory disappears. INFERRED: a consumer that continues processing these notifications without ending the watch can repeatedly do unnecessary work. This is distinct from a watcher triggering itself by changing an existing ancestor's child list.

## Workaround

On a removal notification, check whether the watched directory itself still exists; if it is gone, close the watch and update the dependent state. Do not close merely because an ordinary child such as `HEAD.lock` was removed. Account for races if the same path can be recreated.

## Verification note

The commit and test supply the reported incident and simulated behavior. The standalone Node probe has not been run on Windows; repetition is not guaranteed for every filesystem or watcher.


---


# A Windows link target containing dot dot can resolve differently from POSIX

## Symptom

OBSERVED: the commit reports measured Windows behavior: "Windows normalizes .. lexically across junctions/reparse points and even past missing components". The change adds separate host-specific resolution. It does not identify an end-user error.

## Repro

Build a disposable tree with `a/catalog.json` containing `A` and `b/subdir` plus `b/catalog.json` containing `B`. Create `a/bridge` as a directory junction to `b/subdir` on Windows (a directory symlink on POSIX), then create `a/link.json` as a file symlink with the literal relative target `bridge/../catalog.json`. Read `a/link.json` using Node `readFileSync`. The cited test expects `A` on Windows and `B` on POSIX. Creating a file symlink on Windows may require Developer Mode or privilege; this standalone sketch has not been run in this lane.

## Cause

Windows and POSIX can apply dot-dot normalization at different points relative to reparse-point traversal; a lexical simulation of POSIX traversal may select another parent.

## Workaround

Use the platform filesystem traversal semantics for the actual operation. Preserve uncertainty on failed reads and revalidate path evidence when security depends on it.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.


---


# a Windows excluded TCP port can reject a bind even when no listener appears to own it

## Symptom

OBSERVED in GOAT's browser test configuration: its source says Windows reserves
blocks for Hyper-V and WinNAT, and that binding within one fails with `EACCES`,
causing the test server startup to fail. A separate commit reports that a
Hyper-V excluded port made its Tailscale HTTPS startup retry indefinitely. These
are source and commit reports, not a reproduced error log.

## Repro

On a Windows machine with Node, inspect the relevant ranges and choose a TCP port
inside a listed IPv4 range that has no ordinary listener:

```powershell
netsh int ipv4 show excludedportrange protocol=tcp
netsh int ipv6 show excludedportrange protocol=tcp
node -e "const s=require('node:net').createServer(); s.on('error',e=>console.log(e.code,e.syscall,e.message)); s.listen(Number(process.argv[1]),'127.0.0.1',()=>{console.log('bound');s.close()})" 61000
```

Replace `61000` with the chosen port. Host configuration and the particular
reservation matter; an excluded range does not guarantee this sketch reproduces
`EACCES` for every host, address or reservation. A successful bind is a valid
result and does not establish that another endpoint or family is available.

## Cause

INFERRED from the source reports: a Windows TCP exclusion can make a port
unavailable independently of an ordinary listening process. A process list alone
therefore cannot establish that a candidate is bindable. This is different from
retained connection state after a listener exits and from a connect-phase timeout
or access denial. The reports do not establish that every bind `EACCES` is caused
by a reservation.

## Workaround

Inspect both IPv4 and IPv6 exclusion lists as relevant, choose another candidate,
and actually bind the intended address and family. Prefer binding port `0` and
publishing the assigned port when a fixed port is unnecessary. Keep the resulting
socket open: closing a probe before the real server binds leaves a race. A port
outside the listed ranges can still be occupied or unavailable for other reasons;
handle bind errors explicitly.

## Verification note

Historical: the linked source comment and commit describe the failure, while the
new tests for excluded ranges use fixtures. No Windows reproduction of this
standalone sketch was run in this drafting round.


---


# A question mark in a generated directory name is rejected by Windows

## Symptom

A fixture or generated path containing `?` can be created on POSIX but fails when the same ordinary path is created through Windows APIs. The OpenCodex fix changes its URI-character fixture from `weird#name?with%percent` to `weird#name+with%percent` before `mkdirSync`.

OBSERVED in the commit: the fixture comment says `?` is illegal on NTFS, and the test was changed to use characters valid across its CI platforms. The commit does not record an error message or a particular Windows run.

## Repro

With Node on Windows, run in a disposable working directory:

```powershell
node -e "require('node:fs').mkdirSync('name?part')"
```

INFERRED from the documented Windows naming rules: the ordinary directory creation fails; the same name is allowed on typical POSIX filesystems. Runtime error text and code may vary.

## Cause

Windows reserves `?` and other characters in ordinary file and directory components; `?` has a wildcard role in Windows naming conventions. This is a character restriction, separate from reserved device stems such as `NUL`.

## Workaround

Choose portable fixture names, or encode arbitrary data into a reversible representation using characters valid in Windows path components. Also handle reserved device names and collisions separately. OpenCodex replaced the question mark with `+` for its test.

## Verification note

The cited diff and Microsoft's naming rules support the restriction. The reproduction was not run on Windows for this draft; the source records a fixture change, not an individual failure trace. `both` describes the corpus PowerShell-version field, not tested PowerShell versions.


---


# Windows OpenSSH can read a different SSH home from the one a wrapper prepares

## Symptom

OBSERVED: GOAT's review found that its preflight used `HOME` before `USERPROFILE`, while Windows OpenSSH used the account profile. The review states that when they differ, GOAT checks and writes one tree while SSH reads another. The record identifies a potential missed check, not a captured failed connection or exploit.

## Repro

On Windows with the native OpenSSH client, run in PowerShell. This compares diagnostic paths without writing to the real SSH configuration. Use a disposable directory and a host name that need not exist; `-G` prints configuration without connecting.

```powershell
$oldHome = $env:HOME; $oldProfile = $env:USERPROFILE
try {
  $env:HOME = Join-Path $env:TEMP 'ssh-home-override'
  $env:USERPROFILE = Join-Path $env:TEMP 'ssh-profile-override'
  New-Item -ItemType Directory -Force $env:HOME, $env:USERPROFILE | Out-Null
  ssh -G -v example.invalid 2>&1 | Select-String 'config|knownhosts'
  "Wrapper HOME: $env:HOME"
} finally { $env:HOME = $oldHome; $env:USERPROFILE = $oldProfile }
```

Compare the client diagnostics and effective known-hosts paths with the wrapper's chosen directory. Output and availability of diagnostics depend on the OpenSSH build. This sketch has not been run in this lane.

## Cause

The cited GOAT source states that the Windows OpenSSH implementation it inspected gets the token user's SID and looks up `ProfileImagePath` under the Windows ProfileList registry key, instead of reading `HOME` or `USERPROFILE`. GOAT changed its SSH-specific path lookup to match, and refuses to start SSH if it cannot resolve the profile. The source notes that OpenSSH itself falls back to the Windows folder if the registry value is absent.

INFERRED: changing environment variables for a test sandbox alone cannot reliably redirect this native client's default SSH paths; a wrapper using those overrides can prepare or validate the wrong files. Other SSH distributions and versions may differ.

## Workaround

Resolve the account profile in the same way as the OpenSSH build being invoked, and fail clearly if the profile cannot be resolved. Alternatively pass explicit configuration and known-hosts paths with appropriate SSH options, ensuring every relevant path is covered. Do not assume a `HOME` or `USERPROFILE` override redirects the native client.

## Verification note

The cited review and source describe the mismatch; this standalone reproduction has not been independently run on Windows in this drafting lane.


---


# A POSIX mode on a secret file does not make its Windows ACL private

## Symptom

OBSERVED: the source says "Windows ignores POSIX mode 0600" and hardens the directory and file before writing secret bytes. It does not record an exposure.

## Repro

In a disposable directory with a deliberately inherited grant to a test principal, create a file with Node `fs.openSync(path, 'w', 0o600)` and inspect its permissions with `icacls`. Compare the DACL with the inherited grant. Use a non-sensitive file and controlled test principals. This standalone sketch has not been run here.

## Cause

Windows access is governed by the security descriptor and inherited DACL; the POSIX group and other bits in a Node creation mode do not encode a private Windows ACL.

## Workaround

Create and verify an appropriate protected DACL for the directory and file before writing secrets, preserving the principals required by the deployment. Fail closed if hardening fails.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.


---


# A rooted Windows path can still depend on the current drive

## Symptom

OBSERVED: the change says "Windows rooted paths without a drive still depend on the process's current drive" and rejects them. It records no concrete wrong-file incident.

## Repro

Run in Node (the win32 parser is available on any host):
```js
const p = require('node:path').win32;
console.log(p.isAbsolute('\\config'));
console.log(p.resolve('C:\\work', '\\config'));
console.log(p.resolve('D:\\work', '\\config'));
```
The parser regards the rooted form as absolute while each resolved result uses the supplied drive. This is an inferred standalone reproduction.

## Cause

A single leading separator roots a path on the current drive but does not identify the drive. The term absolute in the parser does not guarantee a fully qualified path.

## Workaround

Require an explicit drive root or a complete UNC server and share for a stable Windows path. Reject drive-relative forms too; validate with the target platform rules.

Rust exposes a related validation trap for this same drive-dependent path: on Windows `Path::new(r"\config").has_root()` is true but `is_absolute()` is false, while Node's win32 parser calls it absolute. GOAT's source comments describe this distinction and its Windows-only test expects resolution to the current drive root; they do not record a live wrong-file incident. For inputs that must stay relative, reject both `RootDir` and `Prefix` components (as well as parent traversal where applicable), rather than relying only on `is_absolute()`. This differs from requiring a fully qualified drive or UNC path for a stable absolute input.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.


---


# Setting TMPDIR alone may not redirect Windows temporary files

## Symptom

OBSERVED: GOAT's commit changes its per-thread environment to set `TEMP` and `TMP` as well as `TMPDIR`; its source says Windows tools read `TEMP` and `TMP`. The commit does not include a captured standalone failure. INFERRED: a child that selects the Windows temp directory can write outside the intended scratch directory when only `TMPDIR` is redirected.

## Repro

On Windows with Node installed, save as `temp-probe.cjs` and run `node temp-probe.cjs`. It starts separate processes so each reads its own environment. It prints the requested and selected paths; compare the first and second child results.

```js
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'temp-probe-'));
try {
  for (const [label, extra] of [
    ['TMPDIR only', { TMPDIR: dir }],
    ['all three', { TMPDIR: dir, TEMP: dir, TMP: dir }],
  ]) {
    const child = spawnSync(process.execPath,
      ['-e', "console.log(require('node:os').tmpdir())"],
      { env: { ...process.env, ...extra }, encoding: 'utf8' });
    if (child.error || child.status !== 0) throw child.error || new Error(child.stderr);
    console.log(label, 'requested:', dir, 'selected:', child.stdout.trim());
  }
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
```

## Cause

Node documents platform-specific selection in `os.tmpdir()`: on Windows it checks `TEMP` and `TMP`, while on non-Windows systems it checks `TMPDIR` among other variables. Different applications can implement their own selection rules; setting a POSIX variable does not guarantee they honor it on Windows.

## Workaround

When redirecting a child process's scratch space, create the destination and set `TMPDIR`, `TEMP`, and `TMP` in that child's environment. Check each relevant runtime's behavior, and preserve the original system temp path separately when another service depends on it. Temp isolation does not also isolate home or known-folder lookup.

## Verification note

The source records the environment change and its author's rationale; no Windows execution of the standalone probe was performed for this case. The behavior described for Node follows the linked API documentation.


---


# A working Windows Unix socket can be listed while lstat denies access

## Symptom

OBSERVED: the project measured on Windows 11 with Bun 1.3.14: socket requests returned 200, `lstat` returned `EACCES`, `existsSync` returned false, and `readdirSync` listed the name. An ordinary file in the directory could be statted.

## Repro

On Windows with Bun, create an empty temporary directory, bind `Bun.serve({ unix: socketPath, fetch: () => new Response('ok') })` to a short path in it, then compare `readdirSync(dir)`, `lstatSync(socketPath)` and `existsSync(socketPath)` from `node:fs`; stop the server afterward. The project report is a measured result; this independent sketch has not been run here.

## Cause

The source identifies the socket entry as an AF_UNIX reparse point; the observed metadata failure is specific to the reported host and runtime combination.

## Workaround

Handle the metadata failure explicitly, and use directory listing as additional evidence. EACCES alone does not prove an entry is a socket or safe to remove; secure and validate the containing directory and ownership.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# a WindowsApps alias on PATH spawns EPERM while passing every readability and reparse-point probe

## Symptom

A tool installed from the Microsoft Store (or any app that ships an execution
alias) is on PATH, and spawning it fails with `EPERM` — not `ENOENT`. cmd.exe
says "Access is denied." Running the same name interactively works fine.

`EPERM` sends you hunting for a permissions or antivirus problem. There isn't one.

## Repro

```js
// PATH contains C:\Program Files\WindowsApps\...\codex.exe
const { spawnSync } = require("node:child_process");
const p = "C:\\Program Files\\WindowsApps\\OpenAI.Codex_.../codex.exe";

require("node:fs").accessSync(p, require("node:fs").constants.R_OK); // OK
require("node:fs").accessSync(p, require("node:fs").constants.X_OK); // OK
require("node:fs").lstatSync(p).isSymbolicLink();                    // false

spawnSync(p, ["--version"]).error.code;                              // EPERM
```

Measured on Windows 11 with the Codex desktop app installed. The file is
**readable**, passes **X_OK**, is **not a reparse point**, and reports a real size
(297 MB) — and `CreateProcess` still refuses it.

## Cause

Store-packaged apps expose an *app execution alias*. The shell knows how to
activate the package behind it; a direct `CreateProcess` does not, and the
refusal surfaces as `EPERM`.

The nasty part is the detection story. Every heuristic that sounds right fails:

| Probe | Result | Useful? |
|---|---|---|
| `existsSync` | true | no |
| `access(R_OK)` | passes | no |
| `access(X_OK)` | passes | no |
| `lstat().isSymbolicLink()` | false | no |
| size looks like a stub | 297 MB | no |

The advice you find online — "skip unreadable reparse points" — does not catch
this binary at all. The only reliable discriminator is the `WindowsApps` **path
segment itself**.

## Workaround

Filter the PATH walk by whole path segment, and keep a shell hop as the fallback,
since the shell *can* start the alias:

```js
const isStoreAlias = (p) => /(^|[\\/])WindowsApps([\\/]|$)/i.test(p);
```

Match it as a whole segment so a directory named `MyWindowsAppsBackup` is not
swept up. Ladder that worked: explicit override env var, then a PATH/PATHEXT walk
that skips WindowsApps, then a caret-escaped `cmd.exe` hop.

## Real-world hit

lidge-jun/codexclaw#33 — a trust-registration command died here on every run, and
because the failure was in a *verification* step the tool rolled back a write that
had actually succeeded.
Fix: https://github.com/lidge-jun/codexclaw/commit/071eb40


---


# where.exe finds python3 and running it offers to install Python: the alias that satisfies every presence check is not an interpreter, and the path test that catches it also rejects the real thing

## Symptom

A tool that calls `python3` fails, and every check you run says Python is
installed. `where python3` prints a path. The file is there. Running it prints a
*sentence*:

```
Python was not found; run without arguments to install from the Microsoft Store,
or disable this shortcut from Settings > Apps > Advanced app settings >
App execution aliases.
```

That is not an error message from your program. It is an advertisement, and your
program received exit code 9009.

## Repro

Measured on Windows 11 with the Store aliases enabled:

```
> where python3
C:\Users\you\AppData\Local\Microsoft\WindowsApps\python3.exe
> where python
C:\Users\you\AppData\Local\Microsoft\WindowsApps\python.exe

> python3 -c ""
exit 9009, the Store message above
> python -c ""
exit 9009, identical
```

Two things there break the workaround you were about to write.

The exit code is **9009**, a normal failed process — not `ENOENT`, not `EPERM`.
Anything that classifies interpreter availability by spawn error sees a program
that started and failed, which is the same shape as a real Python with a bad flag.

And on this machine **both names** are stubs, so the usual "if `python3` is
missing, fall back to `python`" resolves to a second alias and fails identically.

Worth adding: the dispatcher matters too. The cmd.exe that runs a hook need not
resolve the same interpreter as the interactive shell you tested in by hand, so
"it works when I type it" does not transfer.

## Cause

An App Execution Alias is a real file at a real path whose entire purpose is to
advertise a Store package. Name-based identity is the trap: the bare name resolves,
so every presence check passes — `where`, `exists`, a PATH walk, an `access` probe
— and only execution reveals there is no interpreter behind it.

Do not file this under the same mechanism as `windowsapps-alias-eperm`. That case
is a packaged binary `CreateProcess` **refuses**; this one starts, prints, and
exits. Same directory, opposite behaviour, and the difference is exactly what makes
the next section necessary.

## Workaround

Resolve functionally, once, and keep the answer:

```js
// first candidate whose ABSOLUTE path actually executes a trivial program
const resolvePython = () =>
  ['python3', 'python', 'py']
    .flatMap(absoluteCandidates)
    .find(exe => spawnSync(exe, ['-c', ''], { windowsHide: true }).status === 0)
    ?? null;
```

Bake the absolute path that passed into whatever you emit. Resolving at setup time
rather than per invocation also keeps a hot path from paying an interpreter start
on every call.

If nothing passes, there is no Python. Say so and disable the work, rather than
emitting a command that will fail identically forever.

## Why the WindowsApps filter is the unsafe fix, and why the corpus says both

Skipping anything under a `WindowsApps` path segment does catch this stub. It also
rejects a legitimate Microsoft Store Python, which lives in exactly the same
directory.

This is the precise point where this case and `windowsapps-alias-eperm` disagree,
and the disagreement is real rather than a contradiction:

| question | right test |
|---|---|
| will `CreateProcess` refuse this binary? | the `WindowsApps` path segment — it is the only discriminator that works, and that case measured every alternative failing |
| is this a working interpreter? | run it — the probe is available and decisive, and the path tells you nothing |

So the graph lists the same workaround as a mitigation of one case and an unsafe
fix for the other. That is not an inconsistency to clean up; it is the finding.
Pick the test that matches the question you are actually asking.



---


# WSL drive mounts can use a custom automount root

## Symptom

OBSERVED: the cited test classifies `/custom/c` as Windows interop under a custom root and `/mnt/c` as not matching it; it uses simulated inputs rather than a live WSL run.

## Repro

In a disposable WSL distro, set `[automount]` and `root = /custom` in `/etc/wsl.conf`, restart WSL, and inspect the actual drive mount. A program hardcoding `/mnt/c` will miss a C drive mounted at `/custom/c`. Configuration and a WSL restart are required.

## Cause

The root is configurable, so the default path is not a platform invariant. Mounts may also be disabled or manually arranged.

## Workaround

Read the WSL automount configuration and inspect actual mounts, or use `wslpath` for supported conversions; do not classify every Windows path solely by a hardcoded `/mnt` prefix.

OBSERVED: GOAT's source describes a distro with `[automount] enabled=false` where an archive cannot be reached through a drive mount, and its test simulates a failed `wslpath` conversion before streaming the archive into the distro. A separate mocked test expects `wslpath -w` to translate a mounted Linux path to a Windows drive path instead of always constructing a distro UNC path. INFERRED: callers must account for the actual mount configuration and check both conversion results and file accessibility; a translated string alone does not establish that a drive is mounted. When the host file is not accessible through a mount, copying its bytes to a distro-local path is one option.

## Verification note

The cited evidence does not establish an observed failure on Windows or Windows CI. The standalone reproduction is a mechanism sketch and has not been run on Windows in this lane.


---


# WSL can find Windows launchers through inherited PATH entries

## Symptom

OBSERVED: the source adds a diagnostic refusing to shim a Windows launcher from WSL because a WSL shim would break Windows invocations. This is a preventive diagnostic, not a recorded production failure.

## Repro

With WSL Windows PATH interop enabled, add a directory containing a recognizable executable to Windows PATH, open a new WSL session, and use `command -v` for that executable. Compare the result with a Linux installation. Inherited entries are typically appended, so PATH order and actual files matter.

## Cause

The shared Windows filesystem exposes the same launcher to both environments. INFERRED: a tool that discovers and rewrites that file with Linux-only paths can damage Windows invocations.

## Workaround

Identify the actual launcher and its filesystem before modifying it. Install or select a Linux-side tool in WSL, or perform Windows-side changes from Windows; WSL configuration can also disable PATH appending.

## Verification note

The cited evidence does not establish an observed failure on Windows or Windows CI. The standalone reproduction is a mechanism sketch and has not been run on Windows in this lane.


---


# WSL inherits the Windows launcher's working directory

## Symptom

OBSERVED: a GOAT source comment says that WSL otherwise inherits the Windows-mounted desktop working directory; the change adds `--cd ~` to the launcher arguments. The cited change does not record an actual failure or output from Windows.

INFERRED: a program launched this way that assumes its current directory is the Linux home can look for relative files in the Windows-mounted directory instead.

## Repro

On Windows with WSL installed and a distro with the launching Windows directory accessible through a drive mount, run in PowerShell:

```powershell
Set-Location $env:USERPROFILE
wsl.exe --exec pwd
wsl.exe --cd '~' --exec pwd
```

Compare the two paths. The first is expected to refer to the launch directory in the distro; the second requests the Linux user's home. The result depends on the distro and mount configuration; the paths can coincide in some setups.

## Cause

The launcher carries the caller's working directory across the Windows-to-WSL boundary when possible. A caller that needs a particular guest directory must choose it explicitly rather than assume the guest starts in its home.

## Workaround

Pass `--cd '~'` to `wsl.exe` when the Linux user's home is intended, as in the cited change. Pass an appropriate explicit directory when launching in a project instead.

## Verification note

The source comment and argument change are historical evidence, not a recorded Windows reproduction. The commands above have not been run on Windows in this lane.


---


# your ACL hardening fails on a WSL path because a wsl.localhost UNC root has no NTFS security descriptor to harden

## Symptom

A routine that locks down directories — a sandbox setting deny-write roots, an
installer securing a config directory — fails only for users who work inside WSL:

```
\\wsl.localhost\Ubuntu\home\me\project: Access is denied.
```

The path exists. Explorer opens it. `dir` lists it. Elevation does not help, and
neither does taking ownership, because there is nothing there to own.

## Repro

```
C:\> dir \\wsl.localhost\Ubuntu\home\me
 Directory of \\wsl.localhost\Ubuntu\home\me
 ... lists normally ...

C:\> icacls \\wsl.localhost\Ubuntu\home\me
 ... the security operation does not apply to this provider ...
```

The path reads and lists like any other, and the security call is the one that
refuses. Four spellings reach the same store — `\\wsl.localhost\`, the older
`\\wsl$\`, and both under the extended-length `\\?\UNC\` prefix — which is why
a skip list has to cover all four.

## Cause

`\\wsl.localhost\...` is a UNC path served by the WSL 9P filesystem provider, not
by NTFS. Its backing store is a Linux filesystem with POSIX mode bits and no
Windows security descriptors, so there is no DACL for `icacls` or
`SetNamedSecurityInfo` to read or write. The refusal is the provider correctly
reporting that the operation does not apply.

The general rule this instance teaches: on Windows, "it is a path" does not imply
"it supports the filesystem operations you know". A UNC path may be served by a
provider with entirely different semantics — WSL's 9P, a WebDAV mount, a network
redirector — and the ones that matter here fail on security operations rather
than on reads.

POSIX has no equivalent trap because a mount either supports an operation or
returns a clear `ENOTSUP`, and permission bits exist everywhere. Here the error
is `Access is denied`, which reads as a permissions problem and sends you toward
elevation — the one thing that cannot possibly help.

## Verification note

The originating commit (openai/codex `8a2bc6d9`) unit-tests the prefix matching;
it does not contain a captured `icacls` transcript, and none was produced in this
loop. What is documented independently is the architecture: WSL2 serves
`\\wsl.localhost` and `\\wsl$` through a 9P redirector backed by a Linux
filesystem, which has POSIX mode bits and no Windows security descriptors. The
exact error text a given ACL call returns, and whether WSL1's VolFs behaves
identically, are NOT established here — WSL1 uses a different provider. Hence
`repro: historical`.

## Workaround

Detect the roots that cannot carry ACLs and skip them rather than failing:

```rust
fn is_acl_unsupported_root(path: &Path) -> bool {
    let key = canonical_path_key(path);   // lowercased, forward slashes
    key.starts_with("//wsl.localhost/")
        || key.starts_with("//wsl$/")
        || key.starts_with("//?/unc/wsl.localhost/")
        || key.starts_with("//?/unc/wsl$/")
}
```

Canonicalize before matching — all four prefixes are the same root, and casing
varies — and treat the skip as a REPORTED outcome rather than a silent one. A
directory you meant to harden and could not is a security fact the caller should
see, even though failing the whole run would be worse.

Do not attempt to substitute POSIX permissions through WSL. The Windows-side
process cannot set them meaningfully, and a `chmod` through interop introduces a
dependency on a running distribution.

---

`icacls-inheritance-r-empty-dacl` is about getting the ACL sequence wrong on a
filesystem that has ACLs. This is the case where the filesystem has none at all,
and the tell is that elevation changes nothing.


---


# A Windows environment variable may not reach a WSL process

## Symptom

OBSERVED: The source says environment variables needed by its WSL backend will not cross `wsl.exe` without `WSLENV`. The commit adds telemetry variables to a forwarding list; a test checks the generated environment and `WSLENV` entries, not a live WSL launch.

INFERRED: A Linux program launched by Windows can use its defaults because a custom Windows-side configuration variable is missing, despite that variable being set in the launching PowerShell session.

## Repro

With WSL installed and a working default distro, run in PowerShell. The chosen test name must not also be set by Linux startup configuration:

```powershell
$oldList = $env:WSLENV
$oldValue = $env:FPX_CASE_DEMO
try {
    $env:FPX_CASE_DEMO = 'sample'
    $entries = @($oldList -split ':' | Where-Object { $_ -and ($_ -split '/')[0] -ne 'FPX_CASE_DEMO' })
    $env:WSLENV = $entries -join ':'
    wsl.exe -- sh -c 'printenv FPX_CASE_DEMO || echo missing'
    $env:WSLENV = (@($entries) + 'FPX_CASE_DEMO') -join ':'
    wsl.exe -- sh -c 'printenv FPX_CASE_DEMO || echo missing'
} finally {
    $env:WSLENV = $oldList
    $env:FPX_CASE_DEMO = $oldValue
}
```

INFERRED: The first invocation prints `missing` and the second prints `sample`. This tests an ordinary custom variable; WSL also handles some environment and path state specially.

## Cause

Windows-to-WSL interop does not automatically copy every Windows environment variable into Linux. `WSLENV` names the variables to share and can specify direction or value translation. Its own presence on Windows is therefore not evidence that a process is running in WSL.

## Workaround

Preserve existing `WSLENV` entries and append the needed variable names before launching `wsl.exe`. Use unflagged entries for ordinary values; use the documented path, list, and direction flags only when their conversions are intended. Verify at the receiving process, especially when a variable has a pre-existing entry with flags.

## Verification note

No Windows or WSL reproduction was run in this lane. The source and simulated configuration test establish the intended fix; the standalone commands and results are inferred.


---


# WSLENV is shared with the Windows side by design, so the env var everyone reaches for to detect WSL cannot detect it

## Symptom

Code that branches on "am I in WSL" takes the WSL branch on a native Windows
machine. Everything downstream is then wrong in a quiet way: paths get translated
that should not be, a POSIX tool is preferred over its Windows build, an installer
refuses to run because it thinks it is in the wrong environment.

Nothing errors. The detection function returns a confident, wrong answer.

## Repro

`WSLENV` is the variable you configure to pass other variables across the
boundary, so on a machine where anyone has set it up, it is readable from the
Windows side:

```powershell
PS> setx WSLENV "MYTOOL_HOME/p"      # ordinary interop setup, done once
PS> $env:WSLENV                       # in a new native-Windows shell
MYTOOL_HOME/p
```

And the common check is now true in the environment it was written to exclude:

```js
const isWsl = Boolean(process.env.WSLENV);   // true, on native Windows
```

The variable is not present on every Windows box — it appears once interop is
configured. That is exactly what makes it a bad test: it is absent on the clean
machine you develop on and present on the user's, so the branch flips based on
setup you never see.

## Cause

`WSLENV` is not a WSL marker. It is the interop CONFIGURATION variable: it lists
which environment variables are translated when crossing between Windows and
Linux, and in which format. Microsoft documents it as shared between the two
environments, which is the whole point — it has to be readable from the Windows
side to do its job there.

Two other habits fail for related reasons. `/proc/version` containing "microsoft"
is a genuine Linux-side marker but is unreadable from a win32 process, so code
that tries it first and falls through to an env check inherits the env check's
bug. And `WSL_DISTRO_NAME` and `WSL_INTEROP` are real Linux-side markers, but any
process that inherits an environment across the boundary can carry them.

## Workaround

Let the runtime's own platform decide first, and only consult WSL markers when it
says Linux:

```js
function platformKind() {
  if (process.platform === "win32") return "windows-native";  // no WSL branch, ever
  if (process.platform !== "linux") return process.platform;
  const wsl = process.env.WSL_DISTRO_NAME || process.env.WSL_INTEROP
    || readFileSafe("/proc/version").toLowerCase().includes("microsoft");
  return wsl ? "wsl" : "linux";
}
```

`process.platform` cannot lie about which kernel is running the process, which
makes it the only trustworthy first gate. Keep `WSLENV` out of the decision
entirely; it tells you interop is configured, not where you are.

A related trap worth handling in the same function: a Windows Node launched from
inside WSL reports `win32` and gets a UNC working directory
(`\\\\wsl.localhost\\...`), so key that case on the cwd rather than on the
environment.

---

`env-domain-principal` is the other case where an environment variable is treated
as identity. This one is narrower and nastier: the variable is genuinely set by
the system, genuinely related to WSL, and still the wrong thing to test.


---


# An inherited XDG_CONFIG_HOME can bypass a test HOME

Applies: linux
Seen on: linux not-observed · fixture change only; LilMGenius/paperthin@50704c42d2

## Symptom

A test with a temporary HOME can read configuration from the runner’s original XDG_CONFIG_HOME instead. The fixture change removes that variable; a specific failed run is not recorded.

## Repro

Set `HOME` to a temporary directory while leaving `XDG_CONFIG_HOME` set to a different directory; run an XDG-aware application and inspect which config it reads. Illustrative; not run here.

## Cause

INFERRED: XDG-aware applications use the configured XDG_CONFIG_HOME in preference to the default under HOME; replacing HOME alone leaves that override intact.

## Workaround

Unset XDG_CONFIG_HOME for a fixture expecting the default, or set it explicitly to a directory inside the fixture. Preserve the variable in production when its override is intentional.


---


# A missing xdg-open emits an asynchronous spawn error

Applies: linux · session headless
Seen on: linux not-observed · commit describes the failure; lidge-jun/opencodex@ff6916abcd

## Symptom

A headless Linux installation may lack xdg-open; a Node child-process error without a listener can terminate the calling process during browser launch. The commit identifies this failure mode; no individual failure log is recorded.

## Repro

With xdg-open absent from PATH, spawn it with Node without an `error` listener. Illustrative; not run here.

## Cause

INFERRED from the implementation: executable lookup fails with ENOENT and Node delivers that failure as an asynchronous child error event.

## Workaround

The fix attaches an error listener to prevent the unhandled error from terminating the process. A caller can also offer the URL for manual opening; installing xdg-utils may supply the command, but does not guarantee a working graphical session.
