
# Android allows one UiAutomation connection per device, so uiautomator and a running automation server fail with "already registered"

Applies: android
Seen on: android 6.0.1 · xiaocong/uiautomator#218; android version-unrecorded · kobiton/automate#120

## Symptom

`adb shell uiautomator dump`, a UI Automator test, or an instrumentation test that calls
`getUiAutomation()` dies with:

```
java.lang.IllegalStateException: UiAutomationService android.accessibilityservice.IAccessibilityServiceClient$Stub$Proxy@...already registered!
```

while another automation process holds the device (uiautomator#218 on Android 6.0.1;
kobiton/automate#120 with a connection already registered on an idle device).

## Repro

Reported in the cited issues (not run here: no Android SDK on this machine). Start one
UiAutomation client (an automation server, or a long `uiautomator` run), then start a second
(`adb shell uiautomator dump` or `am instrument` with a UiAutomation-using test).

## Cause

The system accessibility service keeps a single UI test automation service. AOSP's
`UiAutomationManager` throws `IllegalStateException("UiAutomationService ... already
registered!")` when one is already registered. Every UiAutomation client (UiAutomator,
`uiautomator dump`, Espresso screenshot rules, `GrantPermissionRule`) needs that one slot.

## Workaround

Give the device one UiAutomation owner per session: route dumps and gestures through the
automation server you already run instead of shelling out to `uiautomator dump`, or stop that
server (and wait for its process to exit) before running instrumentation that needs
UiAutomation. Check `adb shell dumpsys accessibility` for a live `Ui Automation` connection
when the error appears with nothing obviously running.


---


# Bun spawnSync can spin beyond its own timeout

Applies: macos · linux
Seen on: macos version-unrecorded arm64 · lidge-jun/opencodex@95bee2781f; linux version-unrecorded · lidge-jun/opencodex@95bee2781f

## Symptom

OBSERVED: Bun 1.4.0 `spawnSync` hung beyond a 15-second timeout in Linux CI. A macOS arm64 fixture hung in 10 of 12 runs; the same fixture returned in 12 of 12 on Bun 1.4.3.

## Repro

Run the cited commit's `tests/ci-workflows/test-runner-spawnsync-finalizer.test.ts` with Bun 1.4.0 and then 1.4.3. Its parent process bounds the child independently. Not rerun here.

## Cause

The cited upstream diagnosis identifies finalizers decrementing a cached private event-loop poll count while `spawnSync` waits; later child exits can be missed and the call can spin after its timeout. The Linux process was observed spinning with a zombie child; the counter itself was not observed in those dumps.

## Workaround

Upgrade the test runner to Bun 1.4.3, which includes upstream fix #44581 for #34069. When a separate deadline is required, use asynchronous spawn and an independent watchdog with a bounded reap; a timer in the blocked synchronous process cannot rescue it.


---


# process.execPath in an Electron child is the app binary, so spawning it without ELECTRON_RUN_AS_NODE starts the GUI app instead of Node

Applies: macos
Seen on: macos 27 · goat-si/goat#4288; macos 27.0 arm64 · first-party probe 2026-12-07

## Symptom

OBSERVED in GOAT 2 (Nightly) `goat2-v0.1.0-nightly.20261207.4` on macOS 27 (goat-si/goat#4288): a
GOAT 2 icon appears and disappears at the end of the Dock every few seconds, idle or busy.
`lsappinfo` showed short-lived `GOAT 2 (Nightly)` instances registered as `type="Foreground"`,
living well under a second, whose parent was the app's own forge helper process.

It is not only a Dock flash. The fix lane's comment on the same issue reports that through the
helper's process port `git --version` timed out after 20 s, against 51 ms with the helper under
plain `node`: forge `git`/`gh` commands fail in the packaged app. Dev and test runs use a real
`node` binary, so no test saw any of it.

## Repro

Detection, read-only. It prints pids, the LaunchServices type, whether the LaunchServices display
name equals the app binary's own name, and the parent's executable path. It never prints argv,
environment, or the display name itself, which a child can set to any string through
`process.title`. Point `APP` at the suspect app's main binary and run it while the app spawns
children:

```sh
APP='/Applications/GOAT 2 (Nightly).app/Contents/MacOS/GOAT 2 (Nightly)'   # the app's main binary
end=$((SECONDS + 30))
while [ $SECONDS -lt $end ]; do
  lsappinfo list | awk -v exe="executable path=\"$APP\"" '
    /^ *[0-9]+\) "/ { n = $0; sub(/^ *[0-9]+\) "/, "", n); sub(/" ASN:.*/, "", n) }
    index($0, exe) { hit = 1; next }
    hit && /pid = [0-9]+/ {
      match($0, /pid = [0-9]+/); p = substr($0, RSTART + 6, RLENGTH - 6)
      t = match($0, /type="[^"]*"/) ? substr($0, RSTART, RLENGTH) : "type=?"
      print p "\t" t "\t" n; hit = 0 }' |
  while IFS="$(printf '\t')" read -r pid type name; do
    ppid=$(ps -o ppid= -p "$pid" | tr -d ' ')
    pexe=$(lsof -a -p "$ppid" -d txt -Fn 2>/dev/null | sed -n 's/^n//p' | head -1)
    if [ "$name" = "$(basename "$APP")" ]; then which=app-name; else which=other-name; fi
    echo "pid=$pid $type name=$which parent=$ppid parent_exe=$pexe"
  done
  sleep 0.1
done | sort -u
```

The parent's executable comes from its `txt` mapping in `lsof`; `ps -o comm=` is not used
because it reports the process's argv[0], which the spawner chooses.

A healthy app prints its own long-lived main pid and nothing else. An additional
`type="Foreground"` pid whose parent is one of the app's own processes is a candidate, not a
verdict. Two known explanations produce it: a GUI launch of the app binary, and a Node-mode child
that set `process.title` (`macos-electron-node-process-title-dock-icon`). Name and lifetime are
hints only: a GUI launch usually shows `name=app-name` and a titled child `other-name`, and a
single-instance GUI launch quits quickly, but a short-lived titled child or an app without a
single-instance lock breaks either hint. Confirm with independent evidence of what the child did:
whether the work it was spawned for completed, and how the spawner builds the child's command and
environment. In GOAT 2 the fix lane's timing showed the commands never ran, and the source showed
`process.execPath` spawned with `env: {}`.

The spawn shape, inside a process that itself was started as `ELECTRON_RUN_AS_NODE=1 <app binary> helper.js`:

```js
delete process.env.ELECTRON_RUN_AS_NODE;              // keep it away from git and gh
spawn("/bin/sh", ["-c", wrapper, "w", process.execPath, "--no-warnings", "-e", script], { env: {} });
// the -e script never runs; LaunchServices registers a new Foreground instance of the app
```

Not rerun here as written, because it starts a second copy of an installed app. A first-party
probe on macOS 27.0 arm64 (2026-12-07) hit the same outcome through the other door:
`ELECTRON_RUN_AS_NODE=1 /Applications/Obsidian.app/Contents/MacOS/Obsidian -e '...'` opened the
full Obsidian app (window, update check) instead of running the script, because Obsidian ships
with the `runAsNode` fuse off (fuse wire `00000001`) and ignores the variable.

## Cause

`process.execPath` is the executable of the current process. In a Node-mode child of an Electron
app that is the app's main binary (`Contents/MacOS/<App>`), not a `node` binary. That binary
behaves as Node only while `ELECTRON_RUN_AS_NODE` is set and the app's `runAsNode` fuse is on;
otherwise it starts the Electron app.

In GOAT 2 the host starts the forge helper as `ELECTRON_RUN_AS_NODE=1 <app binary>`
(`forgeHelperEnv.ts`). The helper then deletes the variable from its own environment
(`apps/forge-helper/src/main.ts:9`), so that `git` and `gh` never inherit it, and on macOS and
Linux runs every command through `/bin/sh -c <wrapper> forge-wrapper process.execPath --no-warnings
-e <script>` with `env: {}` (`apps/forge-helper/src/host/process.ts:196`). The wrapper is therefore
the GUI app. LaunchServices registers it as a Foreground app (the Dock tile), the single-instance
check makes it quit, and the Node script that should run the command never starts, so the caller
waits until its timeout. Nothing in the error says that a GUI app was launched.

Electron's own `child_process.fork()` shows what a Node-mode child needs: it sets
`ELECTRON_RUN_AS_NODE=1` on the child and, on macOS, replaces `execPath` with
`process.helperExecPath`, the Helper bundle whose Info.plist sets `LSUIElement`
(`lib/node/init.ts`). Its source comment states the failure directly: without Node mode "the child
would start another copy of the app instead". A hand-built `spawn(process.execPath, ...)` gets
neither the variable nor the Helper.

The same mechanism elsewhere: OmniRoute #7941, where a Helper-path lookup failed and fell back to
`process.execPath`, leaving a second Dock icon; OpenWiki #1013, where the MCP SDK's default
environment allowlist dropped the variable, the bridge child started as VS Code, handed off to the
running instance and exited (`MCP error -32000: Connection closed`).

Linux: not observed. The same spawn starts the Linux app binary without Node mode, and the issue
asks for the same check on Linux packaged builds.

## Workaround

- Set `ELECTRON_RUN_AS_NODE=1` on the Node-mode child only, when the parent runs inside Electron
  (`process.versions.electron` is set), and keep it out of the environment of the real command that
  child runs (`git`, `gh`, a shell). This is the fix direction in goat-si/goat#4288; OpenWiki PR
  #1016 forwards the variable to its bridge the same way.
- On macOS, spawn Node-mode children with `process.helperExecPath` (the `LSUIElement` Helper) rather
  than `process.execPath`, or use `utilityProcess.fork()` or a real `node` binary. With the
  `runAsNode` fuse off, no Electron binary can run as Node: `fork()` throws and the variable is
  ignored, so use `utilityProcess.fork()` or a real `node` binary.
- Test the packaged path. A test that runs the process port with an `execPath` that needs
  `ELECTRON_RUN_AS_NODE` fails before the fix; a dev run with real `node` cannot.
- Exporting `ELECTRON_RUN_AS_NODE=1` for the whole helper or host environment is unsafe: every child,
  including shells and agent sessions, inherits it, and an Electron app they start with the
  `runAsNode` fuse on (the default) then runs as Node
  (`electron-run-as-node-leaks-into-electron-apps`).


---


# An inherited file description can keep a flock after close

Applies: linux · macos
Seen on: linux not-observed · platform not recorded in evidence; macos version-unrecorded · lidge-jun/opencodex#6917

## Symptom

OBSERVED: the PR reports two lock-busy failures in a concurrent spawn stress test without the fix, during verification reported on macOS. The commit attributes the failure to an inherited duplicate; that causal explanation is INFERRED.

## Repro

Not run: acquire flock, fork while holding the file descriptor, close the parent descriptor, and attempt a nonblocking lock through a fresh open while the child retains its copy.


```python
import fcntl, os, time
f = open('/tmp/flock-example', 'w')
fcntl.flock(f, fcntl.LOCK_EX)
if os.fork() == 0:
    time.sleep(5)
    os._exit(0)
f.close()
g = open('/tmp/flock-example', 'w')
fcntl.flock(g, fcntl.LOCK_EX | fcntl.LOCK_NB)  # may raise BlockingIOError
```

## Cause

INFERRED: on Linux flock is associated with the open file description shared across fork; close of one duplicate does not release the lock while another remains.

## Workaround

Explicitly unlock before closing the owning guard as in the fix, and control descriptor inheritance. Unlock changes the shared lock for all duplicates, so use it only when ownership is truly ending.


---


# A forked child can keep a closed listener accepting connections

Applies: macos
Seen on: macos not-observed · source does not identify the test host OS

## Symptom

The project reports that a connect could succeed after the parent dropped its listener under load, defeating a stale-socket fixture. The cited evidence does not identify the test host OS; applicability to macOS is inferred from fork descriptor inheritance.

## Repro

Not run here. Bind and listen on a Unix socket, fork a child before closing the parent's listener, then connect before the child closes the inherited descriptor or execs. A connection can succeed even though the parent closed its copy.

## Cause

A fork copies open descriptors into the child; closing only the parent's descriptor does not close the child's copy. Close-on-exec takes effect at exec, leaving a pre-exec interval. The project identifies this interval as the cause of the test flake; the specific descriptor holder was not traced in the cited evidence.

## Workaround

For a stale-socket test, bind a socket and close it without ever calling `listen`; the project changed its fixture this way. For real listeners, account for all inherited copies and coordinate child creation and closure instead of treating parent close as proof that the listener is gone.


---


# simctl launch on an app that is already running exits 0 with the old pid and drops the new arguments and SIMCTL_CHILD_ environment

Applies: ios · env simulator
Seen on: ios 26.0 arm64 simulator · first-party probe 2026-12-08

## Symptom

A test passes a launch argument or environment variable to switch the app into a mode
(`xcrun simctl launch booted com.example.app -UITestMode YES`, or
`SIMCTL_CHILD_API_URL=...`). simctl prints `com.example.app: <pid>` and exits 0, but the app
behaves as before: it was already running, and it kept the arguments it started with.
agent-device#5259 hit this with a Debug app that reads a flag at startup.

## Repro

OBSERVED on Xcode 27.0 with the iOS 26.0 simulator runtime (2026-12-08), using the built-in
Settings app; simulator apps are host processes, so `ps` reads their argv and environment:

```
SIMCTL_CHILD_FPPROBE=first  xcrun simctl launch $UDID com.apple.Preferences -FPArg first
                                    # com.apple.Preferences: 22051
SIMCTL_CHILD_FPPROBE=second xcrun simctl launch $UDID com.apple.Preferences -FPArg second
                                    # com.apple.Preferences: 22051, exit 0
ps -o command= -p 22051             # ... Preferences -FPArg first
ps -E -o command= -p 22051          # ... FPPROBE=first
SIMCTL_CHILD_FPPROBE=third  xcrun simctl launch --terminate-running-process $UDID com.apple.Preferences -FPArg third
                                    # com.apple.Preferences: 22107; argv -FPArg third, FPPROBE=third
```

## Cause

`simctl launch` on an app that is already running brings the existing process forward and
reports its pid instead of starting a new one, so argv and `SIMCTL_CHILD_` variables, which only
apply when a process is created, are ignored without a warning. Replacing the process is
opt-in: `--terminate-running-process` ("Terminate any running copy of the application").
agent-device#5324 fixed its launcher by passing that flag whenever launch arguments are given.

## Workaround

Pass `--terminate-running-process` whenever the launch carries arguments or environment, or
`simctl terminate` the app first. Compare the printed pid with the previous one if you need to
know whether a new process started.


---


# stopping simctl io recordVideo with SIGTERM or SIGKILL leaves a 0-byte movie and blocks every later recording on that simulator until it reboots

Applies: ios · env simulator
Seen on: ios 26.0 arm64 simulator · first-party probe 2026-12-08

## Symptom

A test harness records the simulator with `xcrun simctl io <udid> recordVideo run.mov` and
stops it with `child.kill()` (Node's default signal is SIGTERM), `pkill`, or a timeout that
sends SIGKILL. `run.mov` is 0 bytes and does not open. The next recording on the same
simulator fails at once:

```
Error starting video recorder: Error Domain=NSPOSIXErrorDomain Code=16 "Resource busy"
UserInfo={NSLocalizedFailureReason=Host recording is already in progress}.
```

and keeps failing for later runs, so one bad stop breaks recording for every following test
on that simulator. octant#1383 and auto-mobile#12294 hit the same pair of symptoms.

## Repro

OBSERVED on Xcode 27.0 with the iOS 26.0 simulator runtime (2026-12-08), one booted simulator:

```
xcrun simctl io $UDID recordVideo a.mov & P=$!; sleep 4; kill -TERM $P; wait $P; echo $?
                                       # 143; a.mov is 0 bytes, ffprobe: "moov atom not found"
                                       # (kill -9: 137, same file)
xcrun simctl io $UDID recordVideo b.mov; echo $?
                                       # 16, "Host recording is already in progress"; still 16 after 20 s
xcrun simctl shutdown $UDID; xcrun simctl boot $UDID
xcrun simctl io $UDID recordVideo c.mov & P=$!; sleep 4; kill -INT $P; wait $P; echo $?
                                       # 0, "Wrote video to: ...c.mov", a playable movie
```

## Cause

simctl's help for `io recordVideo` defines one way to stop: "Send SIGINT (Control + C) to stop
recording. simctl exits once the in-flight frames are processed and the video file is
finalized." In the probe above, SIGTERM and SIGKILL both ended the simctl process before the
movie was finalized, and the recording it had set up on the simulator side was not released,
so the simulator kept refusing a new host recording until it was shut down (other signals
were not tested). Many process APIs default to SIGTERM (Node's `subprocess.kill()`, `kill`,
`pkill`), and timeouts often escalate to SIGKILL.

## Workaround

Stop the recorder with SIGINT to the pid you started (not a `pkill` pattern that can hit
another recording) and wait for it to exit; do not sleep a fixed time and read the file. Wait
for "Recording started" on stderr before relying on the recording. Escalate to SIGTERM or
SIGKILL only after a bounded wait, and then treat the movie as lost and the simulator as
needing `simctl shutdown` + `simctl boot` before the next recording. A new recording that
exits 16 with "Host recording is already in progress" can also mean another recorder is still
running legitimately, so first look for a live `simctl io ... recordVideo` process for that
simulator and coordinate with its owner; reboot only when no recorder process is left (an
orphaned recording) and you own the simulator, because a reboot ends everything running on it.


---


# A signal-zero permission error does not mean a process has exited

Applies: linux
Seen on: linux ubuntu 24.04 · lidge-jun/opencodex@e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b

## Symptom

OBSERVED on Ubuntu 24.04: signal zero to a root-owned daemon thread returned EPERM; the program could not verify a stale owner and refused startup. Treating every probe error as death can instead remove a live holder's lock.

## Repro

The incident recorded `kill(1777, 0)` returning EPERM for an existing root-owned thread. A reproduction requires an existing process the caller lacks permission to signal; it was not run in this drafting lane.

## Cause

INFERRED: signal zero checks existence and permission without delivering a signal. EPERM is a permission result, not proof of absence; ESRCH indicates no matching process in the caller's PID namespace.

## Workaround

Distinguish ESRCH from EPERM and other errors. Preserve an unknown holder unless independent creation identity and namespace evidence prove the record stale; permissions can also prevent that comparison.


---


# Host available memory can overstate a cgroup allocation budget

Applies: linux
Seen on: linux version-unrecorded · goat-si/goat@8dcff9fd71

## Symptom

OBSERVED on a Linux KVM VM: host `MemAvailable` was 12.4 GB while a cgroup working-set estimate left 4.7 GB under a 15.7 GB limit. The estimate counted active file cache as used and is not a precise allocation limit.

## Repro

Not run here. In a cgroup v2 environment compare `/proc/meminfo`'s `MemAvailable` with the applicable cgroup's `memory.max`, `memory.current`, `memory.stat` and `memory.pressure`; resolve the process membership and cgroup mount first.

## Cause

INFERRED: machine-wide memory availability does not encode each cgroup's hierarchical limit or its memory pressure. Reclaimable cache makes simple limit-minus-usage calculations estimates, not guarantees.

## Workaround

Consider all limiting ancestor cgroups as well as machine availability; expose the estimated headroom and monitor cgroup PSI. Handle unlimited `max` and missing or inaccessible controller files explicitly.


---


# A forked child can keep an executable writable and cause ETXTBSY

Applies: linux
Seen on: linux version-unrecorded · goat-si/goat@14929e6ca3

## Symptom

OBSERVED: Linux parallel tests intermittently failed to start freshly written fake executables with `ETXTBSY` (text file busy); the recorded test environment did not specify a Linux version.

## Repro

Not run here. In a multithreaded test, write an executable while another thread forks; close the parent's writer and immediately try executing the file while the forked child still holds the inherited writer before exec. The timing is intermittent.

## Cause

Linux refuses execution while the file is open for writing. The commit explains that a concurrent fork may retain the writer until its own exec; this inheritance is the inferred explanation for the observed test flakes, not a traced holder in each failure.

## Workaround

The project writes a source file and copies it to the executable path using `cp`, waiting for that process to exit before running the target. A bounded retry limited to ETXTBSY can also handle a transient conflict, but does not fix a writer held indefinitely.


---


# Freed glibc heap pages can remain resident until trimmed

Applies: linux · libc glibc
Seen on: linux kernel=6.12 glibc 2.39 · goat-si/goat@53accadd75

## Symptom

OBSERVED on Linux: after unloading a model, the probe recorded RSS of 355–469 MB until `malloc_trim(0)` reduced it to 67 MB. This is a probe measurement, not a whole-host before-and-after result.

## Repro

Not run here. The linked probe runs the real model code and reports `/proc/self/status` RSS before and after unload; compare with `PROBE_TRIM=1` as described in its documentation. The exact workload and allocator state matter.

## Cause

INFERRED: freed allocations can stay in glibc arenas for reuse instead of immediately returning all pages to the kernel. High RSS alone does not establish a live-object leak.

## Workaround

Release the large live objects first, then consider `malloc_trim(0)` at an infrequent release point on Linux glibc. It only attempts to return free memory and does not guarantee a particular RSS reduction; measure the cost and result.


---


# A deleted running test binary cannot be relaunched by its old pathname

Applies: linux
Seen on: linux version-unrecorded · goat-si/goat@a41dc9cf5db65220bb9ccc668f740303d35f1642

## Symptom

OBSERVED on Linux: a running test binary was deleted during its run, and launching the path returned by `current_exe()` failed with NotFound. The commit reports 24/24 passing runs with deletion after switching the child launch to `/proc/self/exe`.

## Repro

The historical test starts a test binary, unlinks its executable while it is running, then has it spawn a copy of itself using `std::env::current_exe()`. That path no longer exists. Repeat using `/proc/self/exe` from the running process. This reproduction was not run in this drafting session.

## Cause

The directory entry is gone, even though the running process still has its executable open. On Linux, procfs exposes that running executable at `/proc/self/exe`. The old pathname and the procfs link are different ways of locating it.

## Workaround

Use `/proc/self/exe` for this Linux self-relaunch when procfs is mounted and accessible. Other platforms need their own strategy; this does not preserve arbitrary files deleted from disk.


---


# A fixed limit on the Linux TCP table can reject valid listeners

Applies: linux
Seen on: linux version-unrecorded · lidge-jun/opencodex#8855

## Symptom

OBSERVED in a Linux container using Bun 1.4.4: with about 31,000 sockets and a 4.6 MB TCP table, the old size cap caused listener checks to refuse return leases, surfacing remote_control_unknown. A CI run showed the same error, but the PR explicitly says its cause was not established.

## Repro

Not run: fill a test network namespace with enough TCP entries to exceed the reader’s fixed buffer, then check a known loopback listener.


```sh
wc -c /proc/net/tcp /proc/net/tcp6
```

## Cause

The table includes entries other than listeners, including TIME_WAIT. INFERRED: its size grows with socket population; overflow was treated as a negative listener result.

## Workaround

Stream both IPv4 and IPv6 tables row by row with bounded per-row memory; inspect all entries so a public listener is not missed. Preserve read errors and deadlines.


---


# An IPv6 loopback listener does not accept IPv4 loopback connections

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat#3395

## Symptom

OBSERVED in an iPad simulator pairing workflow: the Vite development server listened on `[::1]`; changing the printed `localhost` URL to `127.0.0.1` produced a transport error, while retaining `localhost` succeeded. macOS and simulator versions were not recorded.

## Repro

Not run here. Start a server bound to `::1` only, then compare connections to `[::1]:<port>` and `127.0.0.1:<port>`. The second has no matching IPv4 listener. The actual reported failure appeared as a failed fetch, not a recorded socket errno.

## Cause

INFERRED: `::1` is the IPv6 loopback address; `127.0.0.1` is IPv4 loopback. An IPv6 loopback-only binding does not make an IPv4 loopback listener. Resolution of `localhost` depends on the client and host configuration.

## Workaround

Use the server's advertised `localhost` URL when the client resolves it successfully, or explicitly connect to `[::1]`. If IPv4 clients must work, configure a separate IPv4 listener and test both address families.


---


# On macOS, setting process.title in a Node-mode child of an Electron app's main binary registers it as a Foreground app with its own Dock tile

Applies: macos
Seen on: macos 27.0 arm64 · first-party probe 2026-12-07; macos 27.2 arm64 · https://github.com/deepseek-ai/deepseek-harness/discussions/12396

## Symptom

A helper that an Electron app runs as Node (`ELECTRON_RUN_AS_NODE=1` on the app's main binary)
works correctly, yet adds a generic black "exec" tile to the Dock for as long as it lives. Nothing
fails and nothing is logged; people read the row of blank icons as malware.

OBSERVED in DeepSeek Harness Desktop on macOS 27.2 (deepseek-harness discussion #12396): one tile
per live session. Each was a `chrome-devtools-mcp` server spawned with `command: process.execPath`
and `ELECTRON_RUN_AS_NODE=1`; that package sets `process.title = 'chrome-devtools-mcp'` in its
bin. `lsappinfo list` showed each child as its own app instance, `type="Foreground"`,
`flavor=[ NULL ]`, with the app's bundle ID. The Node-mode host process itself had no entry.

## Repro

First-party probe, macOS 27.0 arm64, VS Code Insiders (Electron 42.7.1, libuv 1.52.1) and Node
v26.14.0 (libuv 1.52.1). Each child sleeps 3 s; its type is read from `lsappinfo list` by pid
after 1.5 s. Every Electron row needs the app's `runAsNode` fuse on; with it off the binary
ignores `ELECTRON_RUN_AS_NODE` and launches the GUI app. Check it without executing the app and
run the probe only if this prints `on in every slice` (a universal binary carries one fuse wire per
architecture):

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

| child | LaunchServices type |
|---|---|
| main binary, `ELECTRON_RUN_AS_NODE=1`, `process.title = "x"` | `Foreground` (Dock tile) |
| main binary, `ELECTRON_RUN_AS_NODE=1`, no title | no entry |
| `Code - Insiders Helper` (`LSUIElement`), `ELECTRON_RUN_AS_NODE=1`, title set | `UIElement` (no tile) |
| real `node`, title set | `BackgroundOnly` (no tile) |
| main binary as Node, title set, `UV_PROCESS_TITLE_USE_LAUNCH_SERVICES=0` | `Foreground` |

```sh
B="/Applications/Visual Studio Code - Insiders.app/Contents/MacOS/Code - Insiders"
ELECTRON_RUN_AS_NODE=1 "$B" -e 'process.title="fp-probe"; setTimeout(()=>{},3000)' & p=$!
sleep 1.5
lsappinfo list | awk -v P="pid = $p " 'index($0,P){ match($0,/type="[^"]*"/); print substr($0,RSTART,RLENGTH) }'
wait $p
```

The loop in `electron-execpath-child-launches-gui-app` lists every Foreground instance of an app
binary with its parent, which tells this case apart from a GUI launch: here the child keeps
running and does its work.

## Cause

Assigning `process.title` calls libuv's `uv_set_process_title()`. On macOS libuv implements it by
checking the process in with LaunchServices, passing the main bundle's Info.plist
(`LSApplicationCheckIn`), and then setting the display name (`darwin-proctitle.c`). For a
process whose executable sits in an app bundle, that bundle is the app. The main bundle has no
`LSUIElement`, so the child becomes a Foreground app with its own Dock tile, named after the
title and with no icon. The Helper bundle sets `LSUIElement`, so the same call yields
`UIElement`; a real `node` outside any bundle checks in as `BackgroundOnly`.

`ELECTRON_RUN_AS_NODE` does not help, because Node mode still runs inside the app's main
executable. The title is often set by a dependency's CLI entry point, outside the app's control.

libuv PR #5370 (merged 2026-10-23) reads `UV_PROCESS_TITLE_USE_LAUNCH_SERVICES` at startup, and
`0` skips LaunchServices. No libuv release contains it yet (v1.53.0, tagged 2026-09-24, is
older), and the probe above, on libuv 1.52.1, still registered `Foreground` with it set.

## Workaround

- Run Node-mode children on `process.helperExecPath` (the `LSUIElement` Helper), as Electron's own
  `child_process.fork()` does on macOS, or through `utilityProcess.fork()`, or with a bundled real
  `node` binary. On macOS 27.0 all three kept the child out of the Dock whatever title it set.
  On macOS 27.2 an unbundled program below the app that checks in with LaunchServices registered
  under the app's identity and flashed its icon (`macos-unbundled-helper-registers-as-ancestor-app`).
  A bundled real `node` that sets a title is such a program, so that variant is INFERRED to
  flash there too; it was not tested on 27.2, so verify it with the probe before relying on it.
- Avoid relying on "do not set process.title": third-party CLIs set it themselves.
- Once the app's Node ships a libuv that includes PR #5370, `UV_PROCESS_TITLE_USE_LAUNCH_SERVICES=0`
  in the child's environment also stops the check-in. Verify with the probe above before relying on
  it.


---


# A descriptor duplication floor above the soft limit fails

Applies: macos
Seen on: macos not-observed · limit issue inferred from code and Linux validation

## Symptom

INFERRED from the source: a test that duplicates a descriptor at a fixed floor of 900 can fail with `EINVAL` when the file descriptor soft limit is 256. The source identifies this as a macOS concern; no macOS failure run is recorded in the commit. A Linux run with the 256 limit passed after the change.

## Repro

Not run here. With `RLIMIT_NOFILE` set to 256, open a descriptor and call `fcntl(fd, F_DUPFD_CLOEXEC, 900)`. Inspect the return value and errno; the requested floor lies outside the allowed range.

## Cause

INFERRED from the code and limit: `F_DUPFD_CLOEXEC` must allocate a descriptor at or above its requested minimum, but the soft limit bounds descriptor numbers. A fixed floor that reaches or exceeds that bound cannot succeed.

## Workaround

Read `RLIMIT_NOFILE` and choose a floor below the current soft limit with enough space for the intended test slots; the project uses a limit-aware floor. Handle very low limits and occupied descriptor ranges explicitly rather than assuming spare slots exist.


---


# Short host_statistics samples can repeat CPU counters and yield no utilization

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat@274ad5da73

## Symptom

OBSERVED on a Mac: host CPU tick readings 200 ms apart were often identical and a utilization field was empty, in the reported sampler failure.

## Repro

Not run: call host_statistics with HOST_CPU_LOAD_INFO twice 200 ms apart and compare tick counters; repeat under load and across calls from other processes.

## Cause

INFERRED by the change: machine-wide rate limiting returns cached host_statistics counters. With zero total tick delta, a utilization ratio is undefined.

## Workaround

Sample per-CPU PROCESSOR_CPU_LOAD_INFO with host_processor_info and sum counters, using wrapping 32-bit differences. Treat a zero delta as unavailable rather than zero load.


---


# A fork from a multithreaded macOS host can kill a child before exec

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat@a3761402c1

## Symptom

OBSERVED in the project: agents died during initialization under parallel load on macOS, with a child killed before exec. The macOS version was not recorded. The nine additional spawn sites in the audit had no observed failure.

## Repro

Not run here. Exercise many concurrent agent starts from a multithreaded Rust host using a `Command::pre_exec` hook while other threads perform user or name lookups; the recorded failure was timing dependent.

## Cause

INFERRED by the audit: it attributes the failure to Rust's `pre_exec` forcing fork plus exec while another thread is in a libSystem once-initializer; the forked child aborts in `_notify_fork_child`. This causal explanation is reported by the project rather than independently traced here.

## Workaround

Remove the pre-exec hook where the required operation can safely be moved to the parent, allowing the runtime to use `posix_spawn`. The project lowers priority after spawn; this introduces a window when the child runs at the original priority. Not all hooks, such as session or controlling-terminal setup, have equivalent parent-side replacements.


---


# A concurrent spawn can inherit a pipe before close-on-exec is set

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat@a3761402c1

## Symptom

A macOS proof reported OBSERVED descriptor inheritance in 252 of 1,500 adversarial spawns. An unrelated child may hold a pipe open or receive a socket it should not have. The OS version was not recorded.

## Repro

Not run here. In a multithreaded macOS process repeatedly create a pipe or socketpair and set `FD_CLOEXEC` separately while another thread repeatedly spawns a child that enumerates its inherited descriptors. Look for a descriptor present in the spawned program.

## Cause

The recorded implementation creates the descriptor and applies close-on-exec in a later call. INFERRED: if another thread spawns between those operations, the child can inherit the descriptor through exec. This is a creation-to-flag race, not a guarantee that every spawn leaks.

## Workaround

For the policy payload the project switched to an unlinked file created with `O_CLOEXEC`. For pipes and socketpairs its backlog proposes a process-wide protocol that serializes creation through setting the flag against every participating spawn; that broader fix was still open. A lock cannot protect against spawns that bypass it.


---


# Splitting a process command at spaces can misidentify its executable

Applies: macos
Seen on: macos 26.6.2 arm64 · lidge-jun/opencodex#6291

## Symptom

OBSERVED on macOS 26.6.2: a process inventory reported 15 Electron helpers as CLI clients. A path under `Codex Framework.framework` was cut at the space, leaving a basename that matched the CLI name. The issue concerns a diagnostic list; its destructive restart selector used a different, narrower matcher.

## Repro

Given a flattened command beginning `/Applications/Codex.app/Contents/Frameworks/Codex Framework.framework/...`, split on whitespace and take the first token. The apparent basename becomes `Codex`, not the real helper executable. The issue records both the live process list and a direct classifier check. Not rerun here.

## Cause

A space is legal inside an executable path. A flattened command string does not necessarily preserve an unambiguous boundary between the path and the arguments; splitting on whitespace invents one.

## Workaround

Use an independently obtained executable path or a process API that retains argument boundaries, and classify that identity. Do not assume shell-style quoting is present in a process listing. The report tracks a diagnostic fix in PR 6393.


---


# On macOS 27.2, an unbundled helper started under a GUI app registers in LaunchServices as that app and flashes its Dock icon

Applies: macos >=27.2 · session gui
Seen on: macos 27.2 · first-party probe 2026-12-08

## Symptom

A desktop app's icon flashes in the Dock each time a short-lived helper starts somewhere below it
in the process tree. Nothing fails and nothing is logged.

OBSERVED on macOS 27.2 (first-party, 2026-12-08): the helpers were unbundled executables such as
Playwright's `chrome-headless-shell`, started several levels below the app by a browser
automation subprocess. `lsappinfo` showed each one registered under the app's name and bundle ID.
Its type went `Foreground` and then `UIElement`, and the `Foreground` stage is the Dock tile. The
same program started from a plain terminal registered as itself, with `bundleID` NULL.

These versions are what was observed, not a documented Apple change. On macOS 26.6.2 every
variant below registered as the bare binary, and so did a local run of the probe below on
macOS 27.0 (arm64) under a host app that had checked in. macOS 27.1 was not tested, so the
case's applicability starts at 27.2, the only version seen to do this.

## Repro

Results on macOS 27.2, two launches per variant. The program is an unbundled executable that
checks in with LaunchServices, started below a running GUI app:

| how the program is started | LaunchServices identity | responsible | coalition |
|---|---|---|---|
| plain child | the app's name and bundle ID, `Foreground` > `UIElement` | inherited | same |
| environment reduced to PATH, HOME, TMPDIR | the app | inherited | same |
| without `__CFBundleIdentifier` | the app | inherited | same |
| `POSIX_SPAWN_SETSID` + `responsibility_spawnattrs_setdisclaim` | the app | self | same |
| `launchctl asuser` (execs in place, parent chain kept) | the app | inherited | same |
| child of an LSUIElement or LSBackgroundOnly bundle's executable that was not launched through LaunchServices, of the app's Electron Helper, or of the main binary run as Node | the app | inherited | same |
| double fork, so launchd is the parent | itself, bundleID NULL, `BackgroundOnly` > `UIElement` | inherited | same |
| `launchctl submit` (launchd job) | itself, bundleID NULL | self | other |
| child of a bundled LSUIElement or LSBackgroundOnly helper that checked itself in | the helper, `UIElement` or `BackgroundOnly` > `UIElement`, no `Foreground` stage | inherited (the app) | same |
| started later by a program that such a helper (LSBackgroundOnly) `execv`ed in place after checking in, also through `sh` or the main binary run as Node | the helper, `BackgroundOnly`, no `Foreground` stage | inherited (the app) | same |
| child of such a helper started with `open` | the helper | the helper | other |

The responsible column of the `launchctl asuser`, double fork and `launchctl submit` rows was read
with the probe below on macOS 27.0; the identity column is 27.2 throughout.

The probe below covers the first five rows plus the double fork and `launchctl submit`. It
starts a copy of itself that calls `NSApplicationLoad()` (which checks it in, standing in for the
real helper), then prints only the LaunchServices name, bundle ID and type, whether the child is
its own responsible process, whether it shares the probe's coalition, whether its parent is
launchd, and the child's environment variable names. It never prints arguments, values or pids.

```c
// ls-identity-probe.c: how a helper started under this process tree registers in LaunchServices.
// Prints only the LaunchServices name/bundleID/type, responsible self|inherited, coalition same|other,
// parent launchd|this tree and the child's environment variable NAMES. Never argv, values or pids.
#include <spawn.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <signal.h>
#include <unistd.h>
#include <sys/wait.h>
#include <libproc.h>
#ifndef POSIX_SPAWN_SETSID
#define POSIX_SPAWN_SETSID 0x0400
#endif
#define PROC_PIDCOALITIONINFO 20                       /* xnu bsd/sys/proc_info_private.h; not in the SDK */
struct proc_pidcoalitioninfo { uint64_t coalition_id[2]; uint64_t reserved[3]; };
extern int responsibility_spawnattrs_setdisclaim(posix_spawnattr_t *, int);    /* libquarantine */
extern pid_t responsibility_get_pid_responsible_for_pid(pid_t);
extern signed char NSApplicationLoad(void);           /* AppKit: checks the process in with LaunchServices */
extern char **environ;

static int child(const char *out) {
  NSApplicationLoad();
  FILE *f = fopen(out, "w"); if (!f) return 1;
  fprintf(f, "%d\n", getpid());
  for (char **e = environ; *e; e++) { const char *eq = strchr(*e, '='); fprintf(f, "%.*s ", eq ? (int)(eq - *e) : 0, *e); }
  fprintf(f, "\n"); fclose(f);
  sleep(4);
  return 0;
}
static uint64_t coalition(pid_t p) {
  struct proc_pidcoalitioninfo ci = {0};
  return proc_pidinfo(p, PROC_PIDCOALITIONINFO, 0, &ci, sizeof ci) == (int)sizeof ci ? ci.coalition_id[0] : 0;
}
static void ls_identity(pid_t p) {
  char cmd[160], line[512];
  snprintf(cmd, sizeof cmd, "/usr/bin/lsappinfo info -only name -only bundleid -only applicationtype %d", (int)p);
  FILE *f = popen(cmd, "r"); int any = 0;
  while (f && fgets(line, sizeof line, f)) {
    char *s;
    if ((s = strstr(line, " ASN:")) && line[0] == '"') { *s = 0; printf("  name=%s", line); any = 1; }
    if ((s = strstr(line, "bundleID="))) { if (!strncmp(s + 9, "[ NULL ]", 8)) printf(" bundleID=NULL"); else { s[strcspn(s, " \n")] = 0; printf(" %s", s); } }
    if ((s = strstr(line, "type="))) { s[strcspn(s, " \n")] = 0; printf(" %s", s); }
  }
  if (f) pclose(f);
  printf(any ? "\n" : "  not registered in LaunchServices\n");
}
static pid_t read_pid(const char *out, char *names, size_t n) {
  for (int i = 0; i < 40; i++) {                       /* up to 4 s for the child to start */
    FILE *f = fopen(out, "r"); int p = 0;
    if (f) { if (fscanf(f, "%d\n", &p) == 1 && fgets(names, (int)n, f)) { fclose(f); return p; } fclose(f); }
    usleep(100000);
  }
  return 0;
}
static void run(const char *label, const char *self, const char *out, char **env, short flags, int disclaim, const char *wrap) {
  char uid[16]; snprintf(uid, sizeof uid, "%d", (int)getuid());
  char jl[64]; snprintf(jl, sizeof jl, "fp.ls-identity-probe.%d", (int)getpid());
  char *a_plain[] = {(char *)self, "child", (char *)out, 0};
  char *a_asuser[] = {"/bin/launchctl", "asuser", uid, (char *)self, "child", (char *)out, 0};
  char *a_submit[] = {"/bin/launchctl", "submit", "-l", jl, "--", (char *)self, "child", (char *)out, 0};
  char **argv = !wrap || !strcmp(wrap, "doublefork") ? a_plain : !strcmp(wrap, "asuser") ? a_asuser : a_submit;
  unlink(out);
  posix_spawnattr_t at; posix_spawnattr_init(&at);
  if (flags) posix_spawnattr_setflags(&at, flags);
  if (disclaim) responsibility_spawnattrs_setdisclaim(&at, 1);
  pid_t sp; int rc = 0;
  if (wrap && !strcmp(wrap, "doublefork")) {         /* the middle process exits, so launchd adopts the child */
    sp = fork();
    if (sp == 0) { pid_t g; _exit(posix_spawn(&g, argv[0], 0, &at, argv, env) ? 1 : 0); }
    if (sp < 0) rc = 1;
  } else rc = posix_spawn(&sp, argv[0], 0, &at, argv, env);
  posix_spawnattr_destroy(&at);
  printf("%s\n", label);
  if (rc) { printf("  spawn failed: %s\n", strerror(rc)); return; }
  char names[8192] = "";
  pid_t p = read_pid(out, names, sizeof names);
  if (!p) { printf("  child did not report\n"); }
  else {
    usleep(1000000);                                   /* let the check-in settle */
    ls_identity(p);
    struct proc_bsdinfo bi = {0}; proc_pidinfo(p, PROC_PIDTBSDINFO, 0, &bi, sizeof bi);
    printf("  responsible=%s coalition=%s parent=%s\n", responsibility_get_pid_responsible_for_pid(p) == p ? "self" : "inherited",
           coalition(p) == coalition(getpid()) ? "same" : "other", bi.pbi_ppid == 1 ? "launchd" : "this tree");
    printf("  env names: %s\n", names);
    kill(p, SIGTERM);
  }
  if (wrap && !strcmp(wrap, "submit")) {
    char *rm[] = {"/bin/launchctl", "remove", jl, 0}; pid_t r;
    if (!posix_spawn(&r, rm[0], 0, 0, rm, environ)) waitpid(r, 0, 0);
  }
  waitpid(sp, 0, 0);
}
int main(int argc, char **argv) {
  if (argc == 3 && !strcmp(argv[1], "child")) return child(argv[2]);
  char self[PROC_PIDPATHINFO_MAXSIZE]; proc_pidpath(getpid(), self, sizeof self);
  if (argc == 2) {                                     /* host mode: bundled copy started with open */
    snprintf(self, sizeof self, "%s", argv[1]);        /* the unbundled copy to start */
    NSApplicationLoad();                               /* check the host app in first, as a real GUI app has */
  }
  char out[1024]; snprintf(out, sizeof out, "%s/fp-ls-identity-probe.%d", getenv("TMPDIR") ? getenv("TMPDIR") : "/tmp", (int)getpid());
  char p[4096], h[1024], t[1024];
  snprintf(p, sizeof p, "PATH=%s", getenv("PATH") ? getenv("PATH") : "/usr/bin:/bin");
  snprintf(h, sizeof h, "HOME=%s", getenv("HOME") ? getenv("HOME") : "/");
  snprintf(t, sizeof t, "TMPDIR=%s", getenv("TMPDIR") ? getenv("TMPDIR") : "/tmp");
  char *small[] = {p, h, t, 0};
  int n = 0; for (char **e = environ; *e; e++) n++;
  char **nobundle = calloc(n + 1, sizeof *nobundle); int k = 0;
  for (char **e = environ; *e; e++) if (strncmp(*e, "__CFBundleIdentifier=", 21)) nobundle[k++] = *e;
  printf("probe itself: responsible=%s\n", responsibility_get_pid_responsible_for_pid(getpid()) == getpid() ? "self" : "inherited");
  for (int i = 0; i < 2; i++) {
    run("plain posix_spawn", self, out, environ, 0, 0, 0);
    run("env reduced to PATH/HOME/TMPDIR", self, out, small, 0, 0, 0);
    run("POSIX_SPAWN_SETSID + disclaim", self, out, environ, POSIX_SPAWN_SETSID, 1, 0);
    run("without __CFBundleIdentifier", self, out, nobundle, 0, 0, 0);
    run("launchctl asuser", self, out, environ, 0, 0, "asuser");
    run("double fork (reparented to launchd)", self, out, environ, 0, 0, "doublefork");
    run("launchctl submit (launchd job)", self, out, environ, 0, 0, "submit");
  }
  unlink(out);
  return 0;
}
```

Build it, then run it with a running, checked-in GUI app among its ancestors. On macOS 27.0 an
app that was launched but had not checked in yet lent its identity to the first child that did,
which is why host mode checks the host in first. A shell with no app ancestor is the control.

```sh
D=~/.cache/fp-ls-identity && mkdir -p "$D/Host.app/Contents/MacOS" && cd "$D"
clang -Wall -O1 ls-identity-probe.c -framework AppKit -o ls-identity-probe   # file saved from the block above
./ls-identity-probe                                       # control: this shell's own ancestry
cp ls-identity-probe Host.app/Contents/MacOS/Host          # host mode: a minimal GUI app as the ancestor
plutil -create xml1 Host.app/Contents/Info.plist
plutil -insert CFBundleIdentifier -string dev.example.ls-identity-host Host.app/Contents/Info.plist
plutil -insert CFBundleExecutable -string Host Host.app/Contents/Info.plist
plutil -insert CFBundlePackageType -string APPL Host.app/Contents/Info.plist
codesign -s - --force Host.app
open -W -n --stdout "$D/host.txt" --stderr "$D/host-err.txt" Host.app --args "$D/ls-identity-probe"
cat host.txt
```

The probe samples the type once, after about a second, so it misses the brief `Foreground` stage.
To catch sub-second registrations while the helper starts, listen and keep only the notification
name, pid, type, bundle ID and coalition (`LSDisplayName` can carry a process title, so it is
dropped):

```sh
lsappinfo listen +all forever | perl -ne '$|=1; next unless /^Notification: (\w+)/; my $n=$1;
  my %f=(/"(pid|ApplicationType|CFBundleIdentifier|LSApplicationCoalitionIDKey)"=("[^"]*"|[^,} ]+)/g);
  print join(" ", $n, map {"$_=$f{$_}"} sort keys %f), "\n" if %f'
```

For a single pid, `lsappinfo info -only name -only bundleid -only applicationtype <pid>` prints the
identity. On macOS 27.0 `-only type` printed `type=[ NULL ]`; the key is `applicationtype`.

## Cause

INFERRED from the variants: on macOS 27.2 LaunchServices registers a check-in from an unbundled
executable under the nearest registered app process on its live parent chain. Coalition does not
decide it: the double fork keeps the coalition and changes the identity. Responsibility does not
either: `setsid` plus disclaim makes the child its own responsible process and the identity stays
the app's. The environment, including `__CFBundleIdentifier`, plays no part. An unregistered
bundle executable in between does not count, and a helper that checked itself in does.

The app's Info.plist has no `LSUIElement`, so a process registered as the app first appears as a
`Foreground` app, and that is the Dock tile. The helper then drops to `UIElement`, so a helper
that lives for a second leaves only a flash.

## Workaround

- Preferred: start the unbundled program from a small helper bundle whose Info.plist sets
  `LSUIElement` or `LSBackgroundOnly`. The helper checks itself in before it starts the program:
  `[NSApplication sharedApplication]`, then `setActivationPolicy:` with
  `NSApplicationActivationPolicyAccessory` or `NSApplicationActivationPolicyProhibited`. It stays
  a plain child of the app, so the app can still wait on it and the program's responsible process
  (its privacy grants) stays the app. The program registers under the helper's identity, without a
  `Foreground` stage.
- The helper can also check itself in and then `execv` the long-lived program that starts the
  unbundled ones (a server, an agent supervisor) in place. On 27.2 the registration stays on the pid
  after the exec, so the app keeps waiting on the same process and gets its exit code, and every
  program started below it later registers under the helper.
- Cheap alternative: double fork, so the program's parent is launchd. It registers as itself and
  (on 27.0) its responsible process stayed the app, but the app can no longer `waitpid` it; supervise it
  through a pipe that reaches EOF at exit, or a kqueue `EVFILT_PROC` watch.
- Own coalition: run the work as a launchd job (`launchctl submit`, a LaunchAgent, `SMAppService`)
  or an XPC service. It registers as itself, and it becomes its own responsible process, so it
  needs its own privacy grants. Opening the helper bundle with `open` fixes the identity the same
  way and moves responsibility the same way.
- These do not help on 27.2: reducing the environment, removing `__CFBundleIdentifier`,
  `POSIX_SPAWN_SETSID` with responsibility disclaim, `launchctl asuser`, an LSUIElement bundle's
  executable started as a plain child without checking in, and the app's Electron Helper or main
  binary run as Node.
- The app-side fix that prompted this case: GOAT 2 starts its host through a nested LSBackgroundOnly
  helper bundle whose executable checks in and then `execv`s the host in place
  ([goat-si/goat#4444](https://github.com/goat-si/goat/pull/4444), squash `902441e8ab`). On macOS
  27.2, three Playwright `chromium.launch({headless:true})` runs started directly gave 4
  registrations as the app, each with a `Foreground` stage. Started below the helper they gave 3
  registrations as the helper (`BackgroundOnly` > `UIElement`), with no `Foreground` stage. The
  responsible process stayed the app in both.
- `macos-electron-node-process-title-dock-icon` is a different path to a Dock tile: a Node-mode
  child of the app's own binary that sets `process.title`.


---


# A renamed multicall sleep executable can exit instead of keeping a test process alive

Applies: linux · macos
Seen on: linux ubuntu 26.04 · goat-si/goat@4e1da57513; macos not-observed · revised fixture passed; failure observed on Linux

## Symptom

OBSERVED on Ubuntu 26.04 with uutils 0.10.0: a test symlink named codex to /bin/sleep exited immediately with a requested utility mismatch, breaking two identity tests. The revised fixture also passed on macOS.

## Repro

Not run; on an affected uutils installation create a symlink named codex pointing to /bin/sleep and run it with argument 30. The multicall binary may reject the requested name.

## Cause

The multicall binary selects its utility from the invocation name. A symlink with an unrelated name is not necessarily a usable alias for sleep. On macOS the cited test notes that ps identifies scripts by their interpreter, so the Linux script fixture does not provide the same identity there.

## Workaround

Choose a platform-appropriate fixture: on Linux the change uses a named shell script that does not exec sleep; on macOS it uses a named symlink to sleep. Assert the child stays alive and inspect its actual process identity.


---


# A low open-file soft limit can cause EMFILE despite a higher hard limit

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat@630681fed2

## Symptom

OBSERVED: a macOS test with a soft open-file limit of 256 and an unlimited hard limit failed with `EMFILE` (OS error 24) when the limit-raising fix was reverted. Parallel fixture stores and their open handles exhausted the process limit.

## Repro

On the cited checkout, in a shell with hard limit permitting the test's 4096 descriptors, set `ulimit -Sn 256` and run `cargo test --lib ws::` for the host library. The commit reports failure with the fix reverted and 10/10 passes of the overflow test with it. This draft did not rerun the test.

## Cause

`RLIMIT_NOFILE` has a current soft limit and a hard ceiling. The process encounters the soft limit even when the hard ceiling would permit more; descriptors used by sockets and other open resources also count.

## Workaround

Close unneeded descriptors and raise the process soft limit toward the hard limit when appropriate. The cited fix caps its requested value using macOS per-process constraints, checks for errors, and never lowers the limit. Children inherit the raised limit; code using `select()` may not handle high descriptor numbers. A low hard limit requires separate administrative configuration.


---


# relaunching a macOS app with open -n brings it to the front, stealing focus from the app the person is using

Applies: macos · session gui
Seen on: macos 26.6.2 arm64 · goat-si/goat#4157

## Symptom

A background app restarts itself (an automatic update, a crash recovery) while the person works
in another app. Focus jumps to Finder when the old instance quits and then to the relaunched app,
so keystrokes land in the wrong window. OBSERVED on a fresh macOS 26.6.2 arm64 VM: focus went to
Finder at 21:51:34 and back at 21:51:37 during GOAT 2's update restart.

## Repro

```sh
# while another app is frontmost
osascript -e 'quit app "MyApp"'; open -n /Applications/MyApp.app      # MyApp comes to the front
osascript -e 'quit app "MyApp"'; open -n -g /Applications/MyApp.app   # stays in the background
```

An Electron app that opens its first window with `win.show()` + `win.focus()` activates itself
even when it was launched with `-g`.

## Cause

Two activations stack up. `open` asks LaunchServices to launch the app and activate it unless
`-g` is given, and the app's own first window activates it again when it calls `show()` and
`focus()`. Quitting the frontmost app also hands focus to Finder in between.

## Workaround

- Relaunch with `open -n -g <app>` and pass a flag (GOAT 2 uses `--args --goat2-background-relaunch`)
  that tells the new instance to show its first window with `showInactive()`.
- Restart automatically only while the person is away (system idle time), never in the middle of
  their work.
- The source did not verify the combined fix end to end on a signed build (its NOT RUN list);
  check both activations when you apply it.


---


# OpenSSH can end a ProxyCommand with SIGHUP before it flushes its final state

Applies: macos · linux
Seen on: macos not-observed · synthetic hangup test passed; incident platform unrecorded; linux not-observed · platform of OpenSSH incident unrecorded

## Symptom

OBSERVED: OpenSSH 10.5p1 ended a running proxy command with SIGHUP; the application recorded that sessions shorter than its reporting interval could lose their final usage report. A child-process hangup test passed on a Mac. The OpenSSH incident platform itself was not recorded.

## Repro

Not run: start a long-running proxy helper that buffers a final report, connect through it with ssh ProxyCommand, and close the SSH session while the helper is running. Inspect whether the report was flushed.

## Cause

OpenSSH sends SIGHUP to a still-running ProxyCommand as the session ends. Default signal termination bypasses application cleanup; merely handling SIGTERM does not handle this path.

## Workaround

Handle SIGHUP as a graceful stop and flush pending state. Respect an inherited ignored SIGHUP disposition, such as under nohup, rather than replacing it unconditionally.


---


# A recycled PID can make a stale owner record block startup

Applies: linux
Seen on: linux ubuntu 24.04 · lidge-jun/opencodex@e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b

## Symptom

OBSERVED on Ubuntu 24.04: a persistent owner record referred to PID 1777 after reboot, when that number belonged to a root daemon thread. Startup refused for about a day and restarted repeatedly. Restoring the stale files reproduced the refusal.

## Repro

The recorded incident can be reproduced by restoring the old process state files on the affected release after the PID has been assigned to an inaccessible process. No safe deterministic PID-reuse command is claimed here; this reproduction was not run in this drafting lane.

## Cause

INFERRED: PIDs name current processes, not durable identities. Reuse across reboot can make a stale record point to an unrelated owner; a signal probe alone cannot identify the original process.

## Workaround

Record and compare boot and creation identity in the relevant PID namespace before treating a holder as the same process. If identity cannot be established, retain the uncertainty rather than signal an unrelated process or delete its state.


---


# Process start time strings differ across locale and time zone

Applies: macos
Seen on: macos not-observed · regression host OS not recorded

## Symptom

OBSERVED in a regression on an unrecorded host OS: a process ownership check refused to replace its own host when the host and app used different locale and time zone settings. The commit reports that the regression failed before the fix. The macOS-specific scenario is inferred from the Finder context; a macOS run was not recorded.

## Repro

Not run here. On a system with the relevant locales installed, compare the same process under two environments:

```sh
LANG=ja_JP.UTF-8 TZ=America/New_York ps -o lstart= -o comm= -p $$
LANG=ko_KR.UTF-8 TZ=Asia/Seoul ps -o lstart= -o comm= -p $$
```

## Cause

`ps` renders `lstart` as local date text. Locale and time zone differ between a shell-launched host and an app, so comparing their text can reject the same process. The commit's regression uses these two environments.

## Workaround

Set `LC_ALL=C` and `TZ=UTC` on every `ps` invocation participating in the identity comparison. Retain independent checks for a live process and PID reuse; normalization alone is not an ownership proof.


---


# Large Rust debug async futures can overflow test thread stacks

Applies: macos · linux
Seen on: macos version-unrecorded · goat-si/goat@8b24adcd6a; linux version-unrecorded · goat-si/goat@18f0460187

## Symptom

OBSERVED: GOAT debug tests overflowed a 2 MiB test stack on macOS and a Linux debug test overflowed as well. The Linux release commit records a SIGABRT. This can appear when a command path spawns an actor, before useful test output.

## Repro

The original failures were in project-specific debug test paths, not a small standalone example. Run the relevant Rust tests in debug mode on a bounded test thread; no portable minimal reproduction was run for this draft.

## Cause

INFERRED from the fixes: a large async state machine can occupy substantial stack space while constructed or copied. The macOS fix explains that multiple `Box::pin(actor.handle(...))` call sites each retained a large temporary stack slot in a debug frame. Actual size depends on the compiler and code; boxing alone is not guaranteed to eliminate construction temporaries.

## Workaround

The macOS fix reduced the handler to one boxed call site. The Linux fixes partitioned the large handler and boxed sub-futures. Measure stack usage and rerun the affected debug tests; increasing a test thread's stack is another diagnostic, not a substitute for checking production stack constraints.


---


# A detached descendant can escape a process-group cleanup

Applies: linux
Seen on: linux ubuntu env=wsl version-unrecorded · LilMGenius/show-me-the-env@f1346a3313ed9e0d9d78c5bf7a0750766c18f40b

## Symptom

OBSERVED in a local CI replay: a detached grandchild outlived a deadline under load. A growing-tree test was red before the cleanup change and green in six WSL Ubuntu runs after it.

## Repro

The cited test repeatedly spawns detached descendants while a deadline fires and checks the recorded PIDs after cleanup. It was not rerun in this drafting lane.

## Cause

INFERRED: a detached child can enter a new session and process group, so signalling the original group alone does not reach it. A one-time descendant snapshot can also miss a concurrent fork.

## Workaround

Track owned descendants, discover new descendants while ending the tree, and wait for them to stop executing. The cited Linux implementation stops each member, reads its children, kills the discovered members and waits with a bounded limit; failures and permission limits can prevent complete cleanup. PID reuse also needs consideration.


---


# A child can remain after SIGTERM and stall cleanup

Applies: linux
Seen on: linux ubuntu version-unrecorded · lidge-jun/opencodex@618809da1d00ee9c80f7473b83db29cc1729cc55

## Symptom

OBSERVED in a report from an Ubuntu machine: the tool reported a PID still running after SIGTERM. The review identifies a child ignoring SIGTERM as a possible explanation, but does not establish why that particular PID was reported.

## Repro

Start a child that installs a SIGTERM handler which does not exit, wait for the handler to be installed, then send SIGTERM and observe that it continues; send SIGKILL and wait for exit. This demonstration was not run here.

## Cause

INFERRED: SIGTERM can be caught or ignored, so successfully sending it does not establish termination. The recorded survivor has no proven signal disposition.

## Workaround

A general mitigation, not demonstrated by the cited fix: keep ownership until exit is observed; send SIGTERM, wait a bounded grace period, then send SIGKILL to a still-owned child and reap it. Guard against PID reuse and do not assume killing one PID kills descendants.


---


# A missing working directory can make an installed executable fail to spawn

Applies: macos · linux
Seen on: macos not-observed · platform of incident unrecorded; linux version-unrecorded · goat-si/goat#2408

## Symptom

OBSERVED on Linux: an installed executable failed to spawn with EACCES when its inherited working directory was /root and inaccessible to the process user. The diagnosis incorrectly reported the executable as missing. The change also covers deleted working directories.

## Repro

Not run: configure a subprocess with a nonexistent cwd and launch an existing executable, such as /bin/echo. Compare with a launch using an accessible cwd.

## Cause

INFERRED: process creation must establish the requested working directory before executing the command; failure of that step can surface through the same spawn error channel as a missing executable. A deleted inherited directory can also make cwd resolution fail.

## Workaround

Check the working directory separately from executable lookup. Choose an accessible home directory or root for background launches, and report the actual failing path. Changing cwd can alter relative path semantics.


---


# busy_timeout = 0 also governs COMMIT, so a fail-fast SQLite lock reports a won claim as lost after its side effects ran

Applies: macos · linux
Seen on: macos 27.2 arm64 · first-party probe 2026-12-07; macos version-unrecorded · lidge-jun/opencodex#9408; linux not-observed · SQLite's unix VFS uses the same rollback-journal lock ladder; no Linux failure recorded

## Symptom

A SQLite database is used as a cross-process mutex: `PRAGMA busy_timeout = 0; BEGIN IMMEDIATE`
so that a second claimant fails at once. Two processes race. The expected exit codes are
`[0, 1]` (one winner, one loser). Occasionally both fail: `[1, 1]`. The winner's error is
`SQLITE_BUSY` / `database is locked`, raised by `COMMIT`, after the guarded work had already
run and written its files.

OBSERVED: OpenCodex's `tests/clients/link-retirement.test.ts` failed this way on a macOS shard
of full-matrix CI run 47802784680 while every Ubuntu shard passed. PR #9408 reports a scratch
harness that hit `[1, 1]` in 2 of 360 runs under parallel load before the fix and 0 of 360
after it.

## Repro

Verified 2026-12-07 on macOS 27.2 arm64 with Python's `sqlite3` (SQLite 3.53.4), default
rollback journal. A second process holds a SHARED lock for 250 ms, the way a losing
claimant's `BEGIN IMMEDIATE` probe or a plain reader does:

```python
import sqlite3, subprocess, sys, os, time
db, ready = "lock.sqlite", "ready"
reader = """
import sqlite3, sys, time
c = sqlite3.connect(sys.argv[1], isolation_level=None, timeout=0)
c.execute("BEGIN"); c.execute("SELECT count(*) FROM sqlite_master").fetchone()
open(sys.argv[2], "w").write("shared"); time.sleep(0.25); c.execute("COMMIT")
"""
def run(commit_wait_ms):
    for p in (db, ready):
        if os.path.exists(p): os.remove(p)
    w = sqlite3.connect(db, isolation_level=None, timeout=0)
    w.execute("PRAGMA busy_timeout = 0"); w.execute("BEGIN IMMEDIATE")   # fail-fast acquisition
    if commit_wait_ms: w.execute(f"PRAGMA busy_timeout = {commit_wait_ms}")
    w.execute("CREATE TABLE IF NOT EXISTS gen(v INTEGER)"); w.execute("INSERT INTO gen VALUES (0)")
    r = subprocess.Popen([sys.executable, "-c", reader, db, ready])
    while not os.path.exists(ready): time.sleep(0.005)
    try: w.execute("COMMIT"); return "COMMIT ok"
    finally: r.wait()
print(run(0))      # sqlite3.OperationalError: database is locked
print(run(2000))   # COMMIT ok
```

Output on the probe host: `busy_timeout=0` -> `COMMIT failed: database is locked`;
`busy_timeout=2000` set after `BEGIN IMMEDIATE` -> `COMMIT ok`.

## Cause

`busy_timeout` is a per-connection setting that applies to every lock the connection waits
for, not only to the one the developer had in mind. `BEGIN IMMEDIATE` takes a RESERVED lock,
which coexists with SHARED locks held by readers. In rollback-journal mode, `COMMIT` must
escalate through PENDING to EXCLUSIVE, and EXCLUSIVE cannot be granted while any other
connection still holds SHARED. With a zero timeout the escalation does not wait for those
readers to finish: `COMMIT` returns `SQLITE_BUSY` immediately.

The trap is that the readers are often the competitors themselves. A losing claimant's
`BEGIN IMMEDIATE` briefly reads the file before it is refused, so the very race the lock
is meant to arbitrate supplies the SHARED lock that sinks the winner's `COMMIT`. Because the
guarded work runs between `BEGIN` and `COMMIT`, its side effects are already applied when
the error arrives; the caller then reports failure for work that happened. A commit that
writes nothing to the database may not need EXCLUSIVE, which is why the failure appeared on
first acquisition (when a generation table is written) and only under load.

## Workaround

- Keep `busy_timeout = 0` for acquisition, then raise it once the RESERVED lock is held:
  `PRAGMA busy_timeout = 0; BEGIN IMMEDIATE`, then `PRAGMA busy_timeout = 2000` before any
  write and `COMMIT`. No other writer can enter while this connection holds RESERVED, and
  the PENDING lock taken by `COMMIT` stops new readers, so the wait is bounded by reads
  already in flight (the fix in PR #9408, `src/config/mutation-lock.ts`).
- Test the winner path with a concurrent reader that holds SHARED across the winner's
  `COMMIT` (the regression test added in the same PR), not only with two writers.
- Treat `SQLITE_BUSY` from `COMMIT` as "the transaction is still open", never as "the
  lock was lost": the guarded work may already have run.


---


# a macOS child whose parent exits loses the parent's privacy grants and prompts or is denied on its own

Applies: macos
Seen on: macos 27.0 · goat-si/goat#4135

## Symptom

A host process holds a privacy grant (for example Removable Volumes) and starts shells, git or
other tools that read the protected folder. While the host runs, the children work. When the
host stops or restarts and a child keeps running, that child's next access to the same folder
either fails at once (a system tool such as `/usr/bin/git`) or raises a new prompt in the child's
own name and blocks.

## Repro

Measured on macOS 27.0 with tccd's log open (`log stream --predicate 'subsystem == "com.apple.TCC"'`):

1. A granted parent starts a child that sleeps, then reads a file on the external volume.
2. Control: the parent stays alive; the read is attributed to the parent and allowed.
3. The parent exits before the read: the child is now its own responsible process. An Apple
   platform binary is denied immediately ("Platform binary prompting is Deny"); any other binary
   prompts and the read blocks.

## Cause

TCC attributes each request to the responsible process, normally the app or launchd job that
started the chain, and checks that process's grant. When the responsible process exits, a
surviving child becomes responsible for itself and is judged by its own binary, which has no
grant. Daemons that are handed to launchd, or started with responsibility disclaimed, are their
own responsible process from the start.

## Workaround

- Keep the process that holds the grant alive while its children touch protected locations,
  and stop children before (or together with) the parent.
- A child that must outlive its parent (a terminal server, a daemon) needs its own stable
  identity and its own one-time grant: start it deliberately as its own responsible process from
  a stable path (see tcc-grant-follows-binary-path).
- Treat an immediate EPERM from a system tool after a parent restart as this case, not as a
  file permission problem.


---


# A saved version-manager launcher can resolve back to its wrapper

Applies: macos
Seen on: macos 26.5.2 arm64 · lidge-jun/opencodex#1439

## Symptom

OBSERVED on macOS 26.5.2: a `codex --help` process repeatedly executed a wrapper and a saved mise launcher without reaching the real program. It retained one PID for almost four days while accumulating CPU time.

## Repro

With a PATH launcher that executes `mise exec -- codex "$@"`, and no distinct concrete `codex` in the active mise toolset, rename that launcher to a backup and replace its old path with a wrapper that executes the backup. Invoking the wrapper cycles through command-name resolution back to itself. The reported run was observed; this recipe was not rerun here and can spin indefinitely.

## Cause

The saved launcher dynamically resolves the same command name through PATH. After wrapping, resolution can find the new wrapper; repeated `exec` replaces the process image while retaining the PID.

## Workaround

Resolve a distinct concrete target where possible. The issue reports a fix that combines a bounded behavioral probe, rollback, and runtime recursion guards. Ensure a failed installation preserves the original launcher.


---


# Signal zero can count a zombie as a running process

Applies: linux
Seen on: linux ubuntu env=wsl version-unrecorded · LilMGenius/show-me-the-env@1c88e22fd32df78e980cc2bafdd798c55a77b244

## Symptom

OBSERVED in Ubuntu under WSL with Node 26.13.0: a killed grandchild was still a zombie in 2 of 40 runs, causing a tree-cleanup test to report it alive because signal zero succeeded.

## Repro

The cited test starts a detached grandchild, kills the tree at the deadline, and checks its PID using `process.kill(pid, 0)`. A delayed reaper can leave state `Z` at the check. This reproduction was not rerun here.

## Cause

A zombie has exited but retains a process-table entry until reaped; a successful existence probe does not mean it is executing. INFERRED: process state and PID identity must be interpreted together because PID reuse can race the check.

## Workaround

On Linux read `/proc/<pid>/stat` and treat state `Z` as no longer executing when that is the question. Reap owned children with wait; account for process disappearance, PID reuse and inaccessible state separately.
