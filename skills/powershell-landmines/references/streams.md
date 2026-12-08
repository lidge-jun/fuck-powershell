
# binary output piped through adb shell can arrive corrupted, LF turned into CRLF (seen with a tar pipe on a Windows host)

Applies: android
Seen on: android 12 emulator · fastlane/fastlane#29548

## Symptom

fastlane's screengrab copies screenshots off an Android 12+ emulator with
`adb shell "tar -cC <dir> <name>" | tar -x` on a Windows host. The command succeeds, but the PNG
files will not open: the signature arrives as `89 50 4E 47 0D 0D 0A 1A` instead of
`89 50 4E 47 0D 0A 1A 0A` (fastlane#29548).

## Repro

Reported in fastlane#29548 (not run here: no Android SDK on this machine); the report covers the
tar pipe on a Windows host. Whether another setup translates depends on the adb version, the
device and the host, so treat this as a diagnostic, not a guaranteed repro: stream a known file
through `adb shell` and compare its hash with the same file fetched by `adb pull` or
`adb exec-out`.

## Cause

In the reported setup `adb shell` translated line endings in text mode, so 0x0A bytes gained a
0x0D; that is harmless for text and destructive for binary data. adb chooses between a terminal
and a raw stream per configuration, so not every host and device pair does this, which is why it
surfaces on one machine and not another. The adb guide's own screenshot example says "use
'exec-out' instead of 'shell' to get raw data".

## Workaround

Use `adb exec-out <cmd>` for anything binary (`adb exec-out screencap -p > screen.png`), or
write the file on the device and `adb pull` it. Verify the PNG signature or a hash in tests.

## Why stripping CR is unsafe

Replacing `\r\n` with `\n` afterwards also rewrites 0x0D 0x0A pairs that were really in the
data, so it repairs some images and corrupts others; it hides the bug instead of avoiding it.


---


# adb exec-out mixes the device command's stderr into the bytes on stdout and exits 0 whatever the device command returned, so a warning or usage text becomes part of the "image"

Applies: android
Seen on: android version-unrecorded · MaaAssistantArknights/MaaAssistantArknights#16927; android not-observed · AOSP adb client/commandline.cpp and daemon/shell_service.cpp at android-15.0.0_r1

## Symptom

A tool takes screenshots with `adb exec-out screencap -p > shot.png` (the usual advice, because
`adb shell` can turn LF into CRLF). It works on one phone and fails on a foldable: the file no
longer starts with the PNG signature and the decoder rejects it. MAA#16927 shows the bytes on a
Pixel Fold: three lines of `[Warning] Multiple displays were found, but no display id was
specified! ...` and then `\x89PNG`. adb exited 0, so nothing upstream noticed.

The same happens with a flag the device's screencap does not know. `screencap -j` (JPEG) only
exists from Android 16; on older releases screencap prints its usage and returns 1, and
`adb exec-out screencap -j > shot.jpg` still exits 0 with the usage text in `shot.jpg`.

## Repro

From AOSP source and the report in MAA#16927 (not run here: no Android SDK or device on this
machine):

```
adb exec-out screencap -p > shot.png; echo $?   # 0; on a multi-display device shot.png starts with "[Warning] ..."
head -c 8 shot.png | xxd                        # not 89 50 4e 47 0d 0a 1a 0a
adb exec-out screencap -j > shot.jpg; echo $?   # Android 15 and older: 0, shot.jpg holds screencap's usage text
```

## Cause

Two properties of the `exec:` service, both in adb's source at android-15.0.0_r1:

- Once the connection is made, the client's `exec-out` branch copies the socket to stdout and
  then `return 0;` (client/commandline.cpp, lines 1784-1809); only a failed connection to the
  device returns non-zero. The daemon starts `exec:` as a raw subprocess with
  `SubprocessProtocol::kNone` (daemon/services.cpp, lines 351-353), so there is no remote exit
  status to forward.
- Only the shell protocol gets a separate stderr socket ("Raw subprocess + shell protocol allows
  for splitting stderr", daemon/shell_service.cpp, lines 322-328). Without it the child's stderr
  is the same socket as its stdout, so whatever the device command writes to stderr is
  interleaved with the binary output.

screencap writes its warnings and usage to stderr: the multi-display warning when no `-d` is
given, and `usage()` plus `return 1` for an unknown option (screencap.cpp at android-15.0.0_r1,
lines 291-297; `-j` appears in the option string only at android-16.0.0_r1, line 290).

## Workaround

Treat `exec-out` output as untrusted bytes: check the magic number before decoding (`89 50 4E
47` for PNG, `FF D8 FF` for JPEG) and report the leading text as the error when it does not
match. Pass `-d <display-id>` to screencap on devices with more than one display. Do not rely
on newer screencap flags without checking the device's release first. When you need the exit
status or a clean stderr, use `adb shell` with the shell protocol (Android 7+, current
platform-tools), or write the file on the device (`screencap -p /data/local/tmp/s.png`), check
the status, then `adb pull` it.


---


# A saved Bash descriptor can keep a pipe open after an exec redirection

Applies: macos
Seen on: macos version-unrecorded · goat-si/goat#2781

## Symptom

OBSERVED in a macOS Bash 3.2 SSH deadline test: a pipe failed to close while the launched command was running, so the test waited for EOF until its 180-second timeout.

## Repro

```sh
# With fd 3 already open to a pipe writer; illustrative, not run for this draft.
exec 3>&- /bin/cat "$release" >/dev/null
```

## Cause

The PR attributes this to Bash 3.2 kept a saved copy of fd 3 in the command launched with the combined redirection and exec. That copy retained the write end, delaying EOF until the command exited.

## Workaround

Close the descriptor in a separate statement before replacing the shell: `exec 3>&-` followed by `exec /bin/cat "$release" >/dev/null`. Check all other inherited write descriptors if EOF remains delayed.


---


# Canceling an async Bun stream can crash the process

Applies: macos · linux
Seen on: macos 15.7.7 arm64 · https://github.com/oven-sh/bun/issues/32111; linux version-unrecorded arm64 · lidge-jun/opencodex@6c8dda3f87

## Symptom

OBSERVED: the upstream issue records a segmentation fault on macOS 15.7.7 arm64 with Bun 1.3.14 and a bus error on 1.4.0-canary.1. It also reports reproduction on Linux arm64 in the Bun 1.3.14 Docker image.

## Repro

Exercise cancellation of an async-pull response while the producer is active, as in upstream Bun issue #32111. Not rerun here; the cited record does not provide a minimal standalone command.

## Cause

The upstream PR diagnoses callback user-data type confusion on abort, plus a sink signal lifetime bug; its ASAN run recorded a heap-buffer-overflow. This crash is distinct from RSS retention.

## Workaround

The project gated its eager stream path and kept the existing tee path by default on Darwin. Upstream merged a fix in #32120; verify the actual Bun build and its release notes before relying on it. The documented 402-abort opt-in probe did not prove every cancellation schedule safe.


---


# A Bun tee and pull-based rewrite can stall a macOS response stream

Applies: macos · arch arm64
Seen on: macos version-unrecorded arm64 · lidge-jun/opencodex#1127

## Symptom

OBSERVED: the issue reporter recorded on macOS Darwin 25.5.0 arm64, Bun 1.3.14 and OpenCodex 2.10.2, a streamed response with client-facing repairs enabled returned upstream HTTP 200, but the client received zero SSE events within 35 seconds. This is a forwarding stall, distinct from memory retention by a slow tee branch.

## Repro

The issue reports an A/B test using the same Responses relay and configuration, with `streamMode: "eager-relay"`, snapshot repair, and missing terminal item ID repair enabled: send a streaming `/v1/responses` request on macOS. Stock v2.10.2 sent no SSE events within 35 seconds; a build with the transport gate sent events and completed. This draft did not run the provider-dependent test.

## Cause

The reported transport selection routes rewrite traffic through `ReadableStream.tee()` followed by a JavaScript pull-based rewrite. INFERRED from the A/B comparison and PR analysis: that composition stalls on the affected Darwin/Bun path. The evidence does not isolate a minimal runtime bug or establish that every tee stalls.

## Workaround

The issue reports that a transport gate allowing the single-reader eager relay with inline rewriting completed the A/B run. PR #947 proposes a bounded eager relay with inline rewriting for the affected path (the PR was closed without merging). Preserve backpressure, cancellation, and bounded buffering. The reported patched A/B run completed; the exact runtime conditions and other stream paths may differ.


---


# A slow tee branch can amplify macOS Bun streaming memory

Applies: macos
Seen on: macos version-unrecorded arm64 · lidge-jun/opencodex@4c8bc612f0

## Symptom

OBSERVED: on Bun 1.3.14 macOS arm64, a lagging tee branch peaked at 249.8 MiB external memory versus 4.1 MiB for a single reader in an isolated experiment. RSS remained high after GC; HTTP single-reader runs also retained substantial RSS.

## Repro

The recorded experiment fed 4,000 64-KiB chunks through a tee with one lagging branch and compared a single reader, three runs each. The temporary harness was not preserved at the cited path; not rerun here.

## Cause

A faster tee consumer permits chunks to accumulate for the slower branch. INFERRED: allocator or HTTP buffering contributes to retained RSS; the single-reader HTTP control shows removing tee alone does not explain all of it.

## Workaround

Bound inspection buffers and use a single reader with inline inspection where its cancellation semantics are acceptable. Measure peak external memory and RSS separately; the evidence does not establish that this alone returns RSS to the OS.


---


# An unread HTTP client may not backpressure a Bun response stream

Applies: macos
Seen on: macos version-unrecorded arm64 · lidge-jun/opencodex@d59d0c19cf

## Symptom

OBSERVED: on Bun 1.3.14 macOS arm64, a test with an unread HTTP client produced its full 4 MiB stream without observing a producer park in 67 attempts. The native response sink absorbed the data.

## Repro

Run the cited revision's `scripts/darwin-eager-abort-stress.ts` and examine its backpressure-unreachable counts. Not rerun here; its probe covers a finite 4 MiB schedule, not arbitrary stream lengths.

## Cause

In this experiment the native HTTP response sink drained the JS stream despite the unread client. A JS queue bound alone therefore did not bound the native sink's buffering.

## Workaround

Instrument actual producer parking and native memory in backpressure tests; report an unobserved park rather than treating delivered bytes as proof. Bound application queues and validate memory under realistic stream lengths; the experiment does not establish a runtime fix.


---


# Character device status does not imply a terminal

Applies: macos · linux
Seen on: macos not-observed · platform not recorded in evidence; linux not-observed · platform not recorded in evidence

## Symptom

The commit reports that redirected /dev/null was mistaken for a terminal and caused a paste prompt. The OS of the observed run is not recorded.

## Repro

Not run: compare a character-device mode check on stdin redirected from /dev/null with an isatty check on that same descriptor.


```sh
python3 -c 'import os,stat; s=os.fstat(0); print("character device:", stat.S_ISCHR(s.st_mode), "terminal:", os.isatty(0))' </dev/null
```

## Cause

INFERRED: /dev/null has character-device mode but does not implement terminal attributes. Character-device classification covers more than terminals.

## Workaround

Use isatty or a terminal-attributes ioctl on the actual input descriptor before showing an interactive prompt.


---


# > /dev/null creates a literal file (or kills CI) on Windows

## Symptom

A cross-platform script silences output with `> /dev/null 2>&1`. On Windows the
job fails outright, or a mysterious file named `dev` (or a `\dev\null` path error)
appears. Windows-only CI lanes go red while every POSIX lane stays green.

## Repro

```powershell
cmd-that-writes-stderr 2>/dev/null
# out-file : Could not find a part of the path 'C:\dev\null'
```

## Cause

`/dev/null` is a POSIX device path. PowerShell treats it as a relative file path
under the current drive; there is no `C:\dev\null`, so redirection either errors
or creates unexpected files. The robodog project hit exactly this class of bug and
shipped an auto-translation layer converting `2>nul` / `2>/dev/null` to `2>$null`
with regression tests (see ref).

## Workaround

- PowerShell-native: redirect to `$null` (`2>$null`, `*> $null`) or pipe to
  `Out-Null`.
- Cross-platform scripts: branch on platform, or use the runtime's null device
  abstraction instead of a hardcoded path.


---


# Electron GUI executable used as a CLI can have no console stdin

## Symptom

OBSERVED in the source comment for the desktop CLI launcher: Electron's Windows executable leaves stdin unset while stdout and stderr point to the parent console; "prompts see no terminal" and interactive children have nothing to read. The accompanying test checks a predicate using simulated platform and descriptor state; it does not run Electron or verify console input.

## Repro

A proposed independent check on Windows, from an interactive PowerShell console with Node and Electron installed locally. Save this as `probe.js` in a new temporary folder (for example `$d = New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-electron-" + [guid]::NewGuid().ToString("N")))`):

```js
const fs = require('node:fs');
try { fs.fstatSync(0); console.log('fd 0 open'); }
catch (e) { console.log('fd 0 unavailable:', e.code); }
console.log('stdin TTY:', process.stdin.isTTY, 'stdout TTY:', process.stdout.isTTY);
if (process.stdin.isTTY) process.stdin.once('data', d => console.log('input:', d.toString()));
```

Run `node $d\probe.js`, then save any current value with `$prev = $env:ELECTRON_RUN_AS_NODE`, set `$env:ELECTRON_RUN_AS_NODE='1'` and run `& .\node_modules\electron\dist\electron.exe $d\probe.js` from your Electron project. Compare the descriptors and enter a line when requested. Also compare a redirected-input run; behavior may depend on Electron version and launcher. Restore it afterward with `$env:ELECTRON_RUN_AS_NODE = $prev` (an empty value removes it), and the folder with `Remove-Item -LiteralPath $d -Recurse`.

## Cause

INFERRED from the launcher source: GUI-subsystem Electron in this launch configuration can have console output without a usable input descriptor. A console attached to output does not by itself prove fd 0 is valid. The source does not establish behavior for every Electron version or launch method.

## Workaround

For a known interactive desktop CLI launch, check that fd 0 is absent and stdout is a terminal before opening the Windows console input device `\\.\CONIN$`. Verify the new descriptor is a TTY, construct a readable TTY stream before consumers access stdin, and explicitly pass that descriptor to interactive children. Preserve existing piped or redirected stdin and avoid applying this to noninteractive backend or IPC paths. The linked implementation guards on a launcher marker and closes an opened descriptor if it is not a TTY.

## Verification note

No Windows reproduction was run in this drafting round. The probe and Electron version sensitivity remain unverified; the quoted symptom is a source comment, not a captured failure transcript.


---


# Nested PowerShell progress on stderr can break the caller's pipe

## Symptom

OBSERVED: commit 7d6236a368 reports a Windows PowerShell caller redirecting a Node tool's stderr, with the tool passing through an inner `powershell.exe -EncodedCommand` progress stream. On a Windows 11 guest, the caller's stderr file contained `Cannot process the XML from the Error stream` and the tool's main thread was blocked in `ntdll!ZwWriteFile` on its stderr pipe. The commit attributes the hang to the caller failing to parse serialized objects and no longer draining the pipe. The measured inner progress output was 2.4 KB; the commit does not establish a universal byte threshold.

## Repro

The incident above was observed on 2026-11-03; the standalone probe below is an **unverified reduction**, not the recorded incident or a demonstrated hang. On Windows with Node and Windows PowerShell 5.1, save this as `nested.js`:

```js
const { spawnSync } = require('node:child_process');
const script = "Write-Progress -Activity probe -Status running; 'done'";
const encoded = Buffer.from(script, 'utf16le').toString('base64');
const child = spawnSync('powershell.exe',
  ['-NoProfile', '-NonInteractive', '-EncodedCommand', encoded],
  { stdio: ['ignore', 'pipe', 'inherit'], encoding: 'utf8', timeout: 10000 });
if (child.error) throw child.error;
if (child.status !== 0) throw new Error(`inner exit: ${child.status}`);
process.stdout.write(child.stdout);
```

From Windows PowerShell 5.1 run `node nested.js 2> nested.err` and inspect `nested.err`. This probes the nested stderr boundary; it does not by itself establish that the parser stops draining or that a later write blocks. The cited regression test instead checks that the fixed wrapper does not leak `CLIXML` to its own stderr.

## Cause

The commit reports that the encoded inner PowerShell command emits progress as CLIXML on stderr. Forwarding that output through the Node process to a redirecting Windows PowerShell caller exposed serialized data to the outer caller's error-stream handling. The observed XML error and blocked write support the commit's account of a parser failure followed by an undrained, full pipe. INFERRED: the exact CLIXML framing and subsequent write volume determine whether a reduced example also triggers the hang; this has not been independently established here.

This differs from `native-stderr-errorrecord`, where ordinary native stderr is wrapped as error records, and from `out-string-multiplies-stderr`, where formatting those records expands log output.

## Workaround

Capture the inner process's stderr separately rather than forwarding its bytes into the outer PowerShell caller's stderr. The fix uses Node `execFileSync` with `stdio: ['ignore', 'pipe', 'pipe']` and a timeout, while parsing stdout separately. Preserve and surface useful diagnostics on failure; account for capture buffer limits or use asynchronous draining for large output. The regression test exercises the capture boundary, not the entire original hang.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# A child closing stdin can emit an asynchronous EPIPE

Applies: linux
Seen on: linux version-unrecorded · lidge-jun/opencodex@83cf732a53123e6d0aab8c99d240a4ef0e18b054

## Symptom

OBSERVED: a Linux test shard failed when a child exited without reading and its stdin stream emitted an unhandled EPIPE; a try/catch around the write did not catch the event.

## Repro

Not run: spawn a child that exits without reading, write a payload larger than the pipe buffer to child.stdin, and observe the stream error; timing affects reproduction.


```js
const { spawn } = require('node:child_process');
const child = spawn('true', [], { stdio: ['pipe', 'ignore', 'ignore'] });
child.stdin.on('error', err => console.error(err.code));
child.stdin.end(Buffer.alloc(4 * 1024 * 1024));
```

## Cause

INFERRED: the stream reports an in-flight broken pipe through an asynchronous error event, outside the synchronous try/catch.

## Workaround

Attach an error listener before writing. The cited executor ignores EPIPE and ERR_STREAM_DESTROYED only because child exit and stdout determine its contract; propagate unexpected errors and do not discard EPIPE if input delivery is required.


---


# Linux TCP send buffers can absorb megabytes before backpressure

Applies: linux
Seen on: linux version-unrecorded · goat-si/goat@253c503945

## Symptom

OBSERVED on a Linux loopback host: a client stopped reading, yet about 4.3 MB could queue before the application's 64 KB per-connection queue cap exerted backpressure. The commit records `tcp_wmem` up to 4 MiB on that host; this is not a universal size.

## Repro

Not run here. Connect a TCP client to a loopback server, stop reading on the client, and measure the bytes written before the server's bounded application queue fills. Socket buffers, timing and receiver windows affect the result.

## Cause

The application queue excludes bytes already accepted into the kernel TCP send buffer. Linux autotuning on the observed host allowed megabytes to accumulate before writes stalled.

## Workaround

Set `SO_SNDBUF` on the listening socket before accepting clients, and test the production binding path. The cited change requests 256 KiB; Linux doubles the value for bookkeeping, so inspect the effective value and account for performance and system limits. An application queue limit alone does not bound all per-connection memory.


---


# PS 5.1 turns native stderr into NativeCommandError

## Symptom

A native tool that merely writes progress to stderr (git, uv, npm, curl) appears to
FAIL under Windows PowerShell 5.1: red `NativeCommandError` text, or — with
`$ErrorActionPreference = 'Stop'` — the whole script terminates even though the
tool exited 0.

## Repro

```powershell
# Windows PowerShell 5.1, with strict error preference
$ErrorActionPreference = 'Stop'
uv python install 3.12 2>&1   # uv writes progress to stderr
# -> script terminates: uv's progress lines became ErrorRecord objects
```

## Cause

When 5.1 redirects a native command's stderr (`2>&1`, or captures in a variable),
each stderr line is wrapped in an `ErrorRecord` and surfaced through the error
stream. Combined with `$ErrorActionPreference='Stop'`, successful commands become
fatal errors. The hermes-agent installer hit this with uv and shipped a fix that
relaxes EAP around the native call and verifies success separately (see ref).
PowerShell 7.2+ no longer wraps native stderr this way.

## Workaround

- Do not combine `2>&1` with `Stop` preference around native commands on 5.1.
- Temporarily set `$ErrorActionPreference='Continue'` around the call, then check
  `$LASTEXITCODE`.
- The cli-jaw installer documents this exact hazard in its 5.1-safe install path.


---


# An orphan child can keep a runner waiting for pipe EOF

Applies: macos
Seen on: macos version-unrecorded · lidge-jun/opencodex@832c07d1fd97600c631d4987a2a2601163102119

## Symptom

OBSERVED: a macOS CI job timed out after 30 minutes and cleaned up one orphaned Bun process. The PR attributes the hang to an orphaned fake server holding the worker stdout pipe open; that specific causal link is INFERRED.

## Repro

Not run: start a worker with piped stdout, have it spawn a child inheriting stdout, then terminate the worker while the child remains alive. A reader waiting for EOF remains blocked until the child closes its copy.


```sh
time sh -c 'sleep 3 &' | cat
```

## Cause

INFERRED: EOF requires every writer of the pipe to close; worker exit alone does not close a descendant’s inherited descriptor.

## Workaround

The fake uses a parent-death watchdog to exit when its spawner disappears. Account for PID reuse and permissions if adapting a PID-based check.


---


# Out-String turns one stderr line into eight and injects your own script text into the log

## Symptom

A tool writes **one** line to stderr. Your saved log has **eight**, and six of
them are fragments of your own script — the command line, a row of `~~~~`
squiggles pointing at it, and `CategoryInfo` / `FullyQualifiedErrorId` rows.

Line counts in CI become meaningless, log diffs are noise, and an agent reading
the log sees its own source code echoed back as if it were program output.

## Repro

A child that writes exactly one line to each stream and exits 0:

```js
// exit.mjs
process.stdout.write("stdout-line\n");
process.stderr.write("stderr-line\n");
process.exit(Number(process.argv[2] ?? 0));
```

```powershell
node exit.mjs 0 2>&1 | Out-String -Width 200 | Set-Content run.log
(Get-Content run.log | Measure-Object -Line).Lines
# 8        <- expected 2
```

What actually lands in the log:

```
stdout-line
node : stderr-line
At line:2 char:6
+ $o = node exit.mjs 0 2>&1; ($o | Out-String) -spli ...
+      ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (stderr-line:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
```

Note the third and fourth lines: **your script's own text is now log content.**

## Cause

Under 5.1, `2>&1` wraps each native stderr line in an `ErrorRecord`. That object
is fine while it stays an object — `-match` filters it, `Select-String` finds it,
and `Set-Content` writes just the message. But `Out-String` renders it the way
the console would, and the console rendering of an `ErrorRecord` includes the
invocation context: position line, the offending source text, the squiggle
underline, and two trailing metadata rows.

So the corruption is introduced by the *formatter*, not by the redirection, which
is why it appears only in some pipelines.

A second consequence, easy to hit while debugging this: the merged stream is not
string-typed, so string methods fail on it.

```powershell
$o = node exit.mjs 0 2>&1
$o | ForEach-Object { $_.GetType().Name }   # String, ErrorRecord
$o[1].Substring(0,6)
# Method invocation failed because [System.Management.Automation.ErrorRecord]
# does not contain a method named 'Substring'.
```

## What does and does not corrupt

| pipeline | result |
|---|---|
| `... 2>&1 \| Set-Content log` | clean, 26 bytes, message only |
| `... 2>&1 \| Select-String p` | clean, matches the message |
| `... 2>&1 \| Where-Object { $_ -match p }` | works, stays `ErrorRecord` |
| `... 2>&1 \| Out-String \| Set-Content log` | **8 lines, script text injected** |

`$LASTEXITCODE` is *not* part of this problem — it propagated correctly as `3`
through `Select-String`, `Tee-Object`, `Out-String` and `Select-Object` in the
same test run. The damage is confined to rendered text.

## Workaround

```powershell
# do not render objects you intend to store or grep
node exit.mjs 0 2>&1 | Set-Content run.log

# if you must flatten, project to the message first
node exit.mjs 0 2>&1 | ForEach-Object { "$_" } | Set-Content run.log
```

Treat `Out-String` as a **display** cmdlet. The moment its output is stored,
diffed, counted or fed to another program, it is the wrong tool.

---

`native-stderr-errorrecord` covers the `ErrorRecord` wrapping itself and its
interaction with `$ErrorActionPreference = 'Stop'`. This case is about what
happens **after** you have accepted the wrapping and merely try to save or count
the output: one line becomes eight, and your own script text ends up inside the
artifact. Neither `Out-String` nor the line-inflation effect appears anywhere in
the archive today.

## Environment

`$PSVersionTable`: `5.1.26100.7705`, Edition `Desktop`, Windows 11, Node 22.14.


---


# a secret your host writes into a PTY comes back on its output, split across reads, and ConPTY and Unix echo an edited secret differently

Applies: windows · macos
Seen on: macos 27.0 arm64 · first-party probe 2026-12-08

## Symptom

A terminal host, agent harness or CI wrapper types a secret into a child's
pseudoterminal: a pasted login code, a token answered to a prompt, a password
filled for the user. The host records the PTY output as a transcript and
redacts the secret before saving it. The saved transcript still contains the
secret, or enough of it to recover by eye.

Nothing fails. The child read the secret correctly; only the log is wrong.

## Repro

Verified 2026-12-08 on Windows 11 build 26200 (Windows PowerShell 5.1) through
`CreatePseudoConsole` at 40x10 columns, and on macOS 27.0 arm64 through
Python's `pty.fork`. Each host wrote the 55-character secret
`SECRET-0123456789-ABCDEFGHIJKLMNOPQRSTUVWXYZ-9876543210` and recorded every
`read()` of the PTY output separately.

macOS (save as `probe.py`, run with `python3 probe.py`):

```python
import os, pty, select, time, json
SECRET = "SECRET-0123456789-ABCDEFGHIJKLMNOPQRSTUVWXYZ-9876543210"
def run(writes, script="printf 'code: '; read -r s; echo done"):
    pid, fd = pty.fork()
    if pid == 0:
        os.execvp("/bin/sh", ["/bin/sh", "-c", script])
    chunks = []
    def drain(t):
        end = time.time() + t
        while time.time() < end:
            if select.select([fd], [], [], 0.05)[0]:
                try:
                    b = os.read(fd, 4096)
                except OSError:
                    return
                if not b:
                    return
                chunks.append(b.decode())
    drain(1.0)
    for w in writes:
        os.write(fd, w.encode()); drain(0.2)
    drain(1.5); os.waitpid(pid, 0)
    print([json.dumps(c) for c in chunks], SECRET in "".join(chunks))
run([SECRET + "\r"])                                  # echoed whole
run(["SECRET-0123456789-ABC", "DEFGHIJKLMNOPQRSTUVWXYZ-9876543210\r"])  # split
run(["SECRET-01234X\x7f56789-ABCDEFGHIJKLMNOPQRSTUVWXYZ-9876543210\r"])  # typo + DEL
```

Results, one row per input:

| input written by the host | Windows ConPTY, `Read-Host` and `set /p` | macOS PTY, `sh` `read` |
|---|---|---|
| the secret and Enter, one write | echoed whole in one read | echoed whole in one read |
| the secret in two writes 200 ms apart | split across two reads; no single read contains it | split across two reads; no single read contains it |
| a typo, DEL, then the rest, one write | the corrected secret, whole, in one read | `SECRET-01234X\b \b56789-...`: the typo and the erase are echoed, the secret never appears contiguously |
| masked prompt (`Read-Host -AsSecureString` / `stty -echo`) | 55 asterisks | nothing |

On Windows the echo arrived as plain text, framed by console sequences the
host must expect anyway: `ESC[?9001h ESC[?1004h` at start, a clear and home,
and an OSC 0 window title carrying the child's executable path. The 55-character
echo was wider than the 40-column pseudoconsole and still arrived without
cursor movement inside it in these runs.

## Cause

A pseudoterminal is a terminal, and a terminal echoes what is typed into it.
On Unix the line discipline echoes input when `ECHO` is set, and with
`ECHOE` it echoes an erase as backspace, space, backspace (termios). On
Windows the pseudoconsole is a console host whose output stream is the
rendering of its screen: `CreatePseudoConsole` documents the output as text
interleaved with virtual terminal sequences for the caller to present, so the
console's own echo of a cooked-mode read is part of it.

So the secret takes a round trip: in through the input pipe, back out through
the output pipe, under the host's control twice and recorded once. Two details
then defeat simple redaction:

- The echo arrives in pieces that follow the input writes and the reader's
  timing, so a filter applied to each read sees only fragments.
- The echo of an edited secret differs by platform. Unix echoes the keystrokes,
  so the bytes on the wire contain the erase sequence and never the secret
  itself. ConPTY in this probe repainted the result, so the wire contained the
  corrected secret and never the keystrokes the host wrote. A redactor that
  matches the bytes it wrote misses on Windows; one that matches the final
  value misses on Unix.

Not tested: keystrokes arriving one at a time over seconds on ConPTY, which may
render intermediate states, and other consoles or line editors (PSReadLine, a
REPL with its own echo) that redraw differently.

## Workaround

- Keep the secret out of the PTY when you can: pass it through an environment
  variable, a file with tight permissions, or the stdin of a child that is not
  attached to the pseudoterminal.
- When it must be typed, prefer prompts that do not echo:
  `Read-Host -AsSecureString` on Windows, `stty -echo` or a getpass-style
  prompt on Unix. Both suppressed the secret in the probe.
- Treat the whole sensitive interaction as unrecorded: stop recording before
  you write the secret and resume only at a completion point the protocol
  defines (the child's next known prompt, an explicit marker, or its exit), and
  record a placeholder for everything in between. Do not resume on the echo of
  Enter: a non-echoing prompt may never print one, and output can arrive late.
- Pattern redaction after the fact is a last resort, and none of the simple
  forms is safe. Matching each read misses split echoes; matching the bytes you
  wrote misses ConPTY's repaint; matching the final value misses Unix's echoed
  erases, whose raw form can be arbitrarily longer than the secret. A redactor
  that has to work must model the terminal (apply erases and repaints), map
  every match back to the raw bytes it removes, and fail closed by withholding
  any segment it cannot account for.


---


# sc.exe can report a missing service on stdout

## Symptom

A service probe looks only at stderr for a missing-service diagnostic and reports an unknown error even though the diagnostic is present on stdout. The OpenCodex commit reports that Windows service-lifecycle CI hit this: the probe returned `error`, and the scheduler install attempted an uninstall that aborted because the service executable was missing.

**Observed:** the commit says `sc.exe can channel the OpenService FAILED 1060 line on stdout`; its test models `[SC] OpenService FAILED 1060:` in stdout. The test is a simulated error object, not a transcript of sc.exe itself.

## Repro

On Windows with Node installed, save this as `probe.cjs` and run `node probe.cjs`. The deliberately improbable name should be absent; check that it is not an existing service first.

```js
const { spawnSync } = require('node:child_process');
const result = spawnSync('sc.exe', ['query', 'fpx_missing_service_98437621'], { encoding: 'utf8' });
console.log('status:', result.status, 'spawn error:', result.error?.message);
console.log('stdout:', JSON.stringify(result.stdout));
console.log('stderr:', JSON.stringify(result.stderr));
```

**Inferred:** on a host exhibiting the reported behavior, the missing-service diagnostic appears in stdout, so an stderr-only diagnostic lookup misses it. The exact status and output depend on the host; the cited test injects status 1 and stdout text rather than recording a real command's numeric status.

## Cause

The caller assumes diagnostic meaning determines the output stream. The cited CI report shows sc.exe can put the 1060 diagnostic on stdout. The commit also says it may land on stderr depending on the host; the available evidence does not establish what causes that variation. A failure cannot be classified reliably just by looking for text in stderr.

## Workaround

Capture both streams and the process status, including launch errors. Prefer a documented numeric result or a structured service API when classifying service state; treat unexpected failures such as access denied or a missing executable as unknown, not as proof the service is absent. If text must be inspected, account for localization and inspect both captured streams. The cited fix also checks the exception message and recognizes `FAILED 1060`, but that text match is language-dependent; see `localized-cli-output-parsing`.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.


---


# A pending Windows Unix socket read can miss a peer close

## Symptom

OBSERVED: the project's regression test describes "a hang on goat-test-pen-windows". Its documentation reports that a pending AF_UNIX read may not return after the peer closes or half-closes. The regression test uses a fake to model a peer that misses the half-close; it does not reproduce the underlying socket behavior.

## Repro

On Windows with Go, create a local `net.Listen("unix", path)` listener and connect using `net.Dial("unix", path)`. Start a blocking read on one end before the peer calls `CloseWrite` or closes. Bound the read with a deadline and record whether it returns EOF or reaches the deadline; repeat because the timing and conditions for the reported hang are not established. Close both connections and the listener. This independent sketch is not a guaranteed reproducer.

## Cause

INFERRED from the project's account: a read already pending when the other end closes can fail to report the end of the stream. The underlying Windows or runtime cause is not established, and the report does not establish that starting a fresh read will see the close.

## Workaround

Bound individual reads and preserve partially received messages when retrying. Where the protocol knows shutdown has begun, use an independent overall deadline and report incomplete work when it expires. A retry alone cannot guarantee detection of a missed close; also handle write failures and explicit shutdown.

## Verification note

No Windows reproduction was run for this draft. The cited source reports a Windows hang and models a missed close; the minimal repro and its triggering conditions remain unverified.


---


# Windows stdout pipes do not support POSIX poll

## Symptom

OBSERVED: a GOAT source comment says Windows stdout pipes cannot be poll()ed; its implementation uses a bounded queue and a writer thread. It records no failed poll call or error string.

## Repro

INFERRED probe, not run: on Windows with Python installed run python -c "import select; print(hasattr(select, 'poll'))" and compare with a Unix Python build. A missing poll prevents that POSIX readiness implementation from running unchanged. This probes Python API availability, not the behavior of a native pipe handle.

## Cause

INFERRED: Windows pipe handles are not POSIX pollable file descriptors. Socket readiness APIs cannot be assumed to accept anonymous pipe handles.

## Workaround

Use a bounded queue feeding a dedicated writer thread and track deadlines and errors as in the cited source. A deadline does not itself cancel an in-progress blocking write; arrange explicit shutdown and resource ownership.

## Verification note

No Windows reproduction was run. The source is a platform comment, not a captured failed poll call; the illustrative Python probe was not verified. Windows and PowerShell versions were not recorded.


---


# Closing a Windows Unix socket with unread input can discard replies

## Symptom

OBSERVED: the commit reports that `TestAnOpLineOf4096BytesIsReadAndALongerOneEndsTheRegistration` lost its one answer on `goat-test-pen-windows`. The daemon closed the registration after writing while input remained unread. The commit reports that Linux delivered the answer before a connection reset in the old behavior.

## Repro

On Windows with Go, connect two endpoints through `net.Listen("unix", path)` and `net.Dial("unix", path)`. Have the client send more request bytes than the server consumes; after reading only part, the server writes a response and closes with remaining input unread. Have the client read the response and record any error. Repeat and compare with a server that calls `CloseWrite`, drains input with a deadline and byte limit, then closes. Timing matters; this independent sketch has not been verified to reproduce the loss. Clean up the listener and connections.

## Cause

OBSERVED: the implementation says closing with unread input resets the connection and that on Windows the reset can discard lines the peer has not yet read. INFERRED: the reset can race delivery of a reply; the evidence concerns this AF_UNIX connection and does not establish the same result for other transports or all Windows versions.

## Workaround

When the protocol permits, send the final reply, half-close the write side, drain remaining inbound data, and then close. Bound the drain by time and bytes, and handle failed half-close or deadlines: the bound avoids waiting indefinitely but cannot guarantee delivery when exceeded.

## Verification note

No Windows reproduction was run for this draft. The cited commit reports the observed test failure; the standalone sketch, precise trigger, and cross-transport behavior remain unverified.


---


# Write-Host output is invisible to 2>&1 | Out-String

## Symptom

A test captures "everything" with 2>&1 | Out-String — and the capture is EMPTY,
though the script clearly prints when run interactively. Assertions fail
against a blank string.

## Repro

```powershell
$out = & { Write-Host "important message" } 2>&1 | Out-String
$out.Length    # 0 — the message went to the host, not the pipeline
```

## Cause

Write-Host writes to the HOST, not the success stream. 2>&1 merges stderr only;
the message never enters the captured pipeline. In-process capture of host
output needs a different observer entirely.

## Workaround

- Script authors: Write-Output for capturable content; Write-Host only for
  human-only chrome.
- Test authors: 6>&1 merges the information stream, or wrap the run in
  Start-Transcript / Stop-Transcript (the referenced fix) to observe host
  output reliably.
