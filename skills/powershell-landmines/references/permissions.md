
# Atomic replacement can silently take ownership of another user’s file

Applies: linux
Seen on: linux Debian 12 kernel 6.18.18 · lidge-jun/opencodex#4197

## Symptom

OBSERVED on Debian 12 with a writable Docker bind mount: a successful restore replaced a configuration owned by uid 987 with one owned by uid 1000 and mode 0600. The original service then got EACCES on its next read.

## Repro

The report starts with a 0600 file owned by 987:981, runs the writer as 1000:1000 on a writable bind mount, triggers its restore, and compares `stat` and the original user's read before and after. The inode changed along with uid and gid. Not rerun here.

## Cause

The writer creates and hardens a fresh 0600 temporary inode, then renames it over the destination. The new inode retains its own ownership and mode rather than the replaced file's metadata; a directory ACL did not restore the old user's access in the reported case.

## Workaround

The linked fix refuses writes when the existing target has a different uid and reports the failure. The guard skips the check when the effective uid or target owner is unavailable; it does not cover every ACL or metadata problem, and a pre-write ownership check alone cannot eliminate races. A metadata-preserving design must apply and verify the required owner, mode and ACL before replacement.


---


# container root can lack permission to create a bind mount

Applies: linux
Seen on: linux not-observed · commit describes a container capability limitation, without a recorded failing run

## Symptom

INFERRED from the commit description: the paperthin commit describes an ubuntu-slim container runner that grants sudo but lacks the capability to mount; its test probes an actual bind mount rather than testing sudo alone.

## Repro

Not rerun here. In a Linux container without the required mount privilege, create two scratch directories and attempt `sudo mount --bind SOURCE TARGET`. An allowed mount must be unmounted afterwards. Container policies differ, so root or sudo alone does not determine the outcome.

## Cause

INFERRED: Linux checks mount privileges and namespace/container policy in addition to the process user ID. Root inside a constrained container can lack the relevant capability.

## Workaround

Probe the actual operation in disposable directories and unmount successful probes. Skip or report the unavailable operation when it fails; where mounts are required, use an appropriately configured environment controlled by the operator.


---


# an Electron app can fail to start when its Linux sandbox helper lacks its expected permissions

Applies: linux
Seen on: linux not-observed · commit reports refusal without a recorded failing run

## Symptom

The commit reports Electron refusing to start in an Ubuntu guest and adds setup for a root-owned setuid sandbox helper.

## Repro

Not rerun here. Launch the affected unpackaged Electron build in a Linux guest where its `chrome-sandbox` helper is present but lacks the expected ownership and mode. Available sandbox mechanisms and distribution policies affect the result.

## Cause

INFERRED: in this guest the setuid sandbox path required a root-owned helper with the setuid bit; copying the build without installation did not provide that setup.

## Workaround

Use the distribution's trusted Electron package installation or, where appropriate and authorized, configure the trusted helper with root ownership and mode 4755 as in the cited setup. Setuid has security consequences: use only a trusted, correctly installed helper. Other hosts may support a different sandbox mechanism.


---


# Electron's Notification.permission says granted even when the person denied notifications in macOS

Applies: macos
Seen on: macos 26.6.2 arm64 · goat-si/goat#4160

## Symptom

The person clicks Don't Allow in macOS's notification prompt, yet the app's settings page shows
"Notifications: Granted", and notifications never appear. OBSERVED on a fresh macOS 26.6.2 arm64
VM with GOAT 2's desktop app.

## Repro

In an Electron app on macOS, deny the system notification prompt (or turn the app off in System
Settings > Notifications), then evaluate in the renderer:

```js
Notification.permission   // "granted"
```

## Cause

In Electron the renderer's `Notification.permission` is answered by the session's permission
handler (granted unless the app's handler says otherwise). It never reads macOS's notification
authorization (UNUserNotificationCenter), and Electron's `systemPreferences` has no read for it
(it covers camera, microphone and screen). The same split exists on Windows and Linux builds
(INFERRED from the same code path; not observed there).

## Workaround

- Do not present `Notification.permission` as the OS answer. Show "set in your computer's
  notification settings" with a button that opens them.
- For a real status, read `UNUserNotificationCenter`'s `authorizationStatus` natively from a
  process with the app's bundle identity and pass it over IPC.


---


# a locked login keychain can stall a headless credential lookup

Applies: macos
Seen on: macos 27.0 · https://github.com/lidge-jun/opencodex/issues/8161

## Symptom

OBSERVED: an issue reports repeated locked-keychain prompts, 62 security runs and four securityd crash reports on macOS 27.0; it attributes the loop to timed-out lookups blocked on the unlock prompt. A separate investigation could not run an authenticated CLI handshake while its login keychain was locked.

## Repro

Not rerun here. With a locked login keychain and an existing generic-password item requiring unlock, run `security find-generic-password -s SERVICE -w` in a session where no one can answer the unlock prompt. Avoid printing secrets to logs.

## Cause

The issue reports that the lookup waits for the SecurityAgent prompt to be resolved. A synchronous caller can therefore stall. The source also reports that killing a pending lookup can cause securityd to abort and relock the keychain; this is an incident-specific observation, not a guaranteed outcome.

## Workaround

Unlock the keychain in an authorized interactive session. In unattended code, use an asynchronous lookup with a deadline, limit concurrent lookups and back off after timeouts; the cited reader stops waiting without killing the blocked child. Account for a child that may remain alive until the prompt is answered.


---


# a listen-only, pointer-only CGEvent tap still triggers the macOS Input Monitoring prompt

Applies: macos · session gui
Seen on: macos 27.0 · goat-si/goat#4154

## Symptom

At first run, macOS asks "<app> would like to receive keystrokes from any application." (Input
Monitoring), although the app only watches the mouse and never asked for keyboard access.
OBSERVED on a fresh macOS 26.6.2 arm64 VM when GOAT 2's computer-use helper started its first
session; the cause on that machine is INFERRED from the macOS 27.0 measurement below.

## Repro

Measured on macOS 27.0 with a scratch app of its own bundle identifier and no Input Monitoring
grant:

```swift
// Prompts: WindowServer asks tccd for kTCCServiceListenEvent, the record becomes "Denied (System Set)"
let tap = CGEvent.tapCreate(tap: .cgSessionEventTap, place: .tailAppendEventTap, options: .listenOnly,
                            eventsOfInterest: mouseMovedAndLeftDown, callback: cb, userInfo: nil)
// Does not prompt: tccd checks ListenEvent but writes no record, and real idle times come back
let idle = CGEventSource.secondsSinceLastEventType(.hidSystemState, eventType: .keyDown)
```

## Cause

Creating any event tap makes WindowServer ask tccd for Input Monitoring
(`kTCCServiceListenEvent`), whatever the mask and even with `.listenOnly`. Without a grant the
prompt agent shows the keystrokes prompt. Comments and blog posts that say a pointer-only or
listen-only tap "needs no grant" are wrong for this path. Polling the event source's idle times
is checked but does not prompt.

## Workaround

- Create the tap only after `CGPreflightListenEventAccess()` returns true; otherwise poll
  `CGEventSource.secondsSinceLastEventType` for the event kinds you need.
- Polling cannot read the event's source tag and coalesces events between polls; if your logic
  needs per-event detail, ask for Input Monitoring explicitly at a moment the person expects it.


---


# A macOS ACL display name does not prove a principal's UID

Applies: macos
Seen on: macos not-observed · parser reproduction used recorded listing; no same-named macOS account created

## Symptom

OBSERVED in a parser reproduction using a recorded ACL listing: an effective `user:0 allow write` entry was accepted as root by a plugin trust check. The security implication for a non-root account literally named `0` is INFERRED; the fix's author says no such live macOS account was created. A competing proposed fix kept trusting `user:root` and was rejected as incomplete.

## Repro

Inspect a file's ACL on macOS (not run here):

```sh
/bin/ls -lebd -- /path/to/file
```

A listing that displays `user:0` or `user:root` is not itself a UID lookup. The recorded parser reproduction and its controls are described in the linked issue and fix PR; the command alone does not reproduce the vulnerable parser.

## Cause

The listing resolves ACL identities to directory record names. INFERRED: comparing the displayed string with `0` or `root` cannot independently establish UID 0, because it is a name rather than a verified numeric identity.

## Workaround

The fix in #6019, carried in merge train #6059, removes both name-only root exceptions and rejects otherwise untrusted effective write grants; owner and current-user controls remain. If root trust is required, bind the actual ACL identity to an authoritative UID or UUID lookup rather than treating its displayed name as proof. Preserve conservative handling of unresolved identities.


---


# a Bun standalone executable can be killed by macOS code signature validation

Applies: macos
Seen on: macos version-unrecorded · lidge-jun/opencodex@7f8d5380bf

## Symptom

OBSERVED: PR #5559 records a bundled sidecar failing to launch and a crash report showing SIGKILL, Code Signature Invalid, and the CODESIGNING namespace; the signing code describes an "Invalid Page" failure.

## Repro

Not rerun here. Build a standalone executable using `bun build --compile`, prepare it as a macOS sidecar, then launch it. This is conditional on the generated signature and payload; not every build reproduces the failure.

## Cause

INFERRED: a signature that does not cover the final executable contents fails page validation. A separate standalone build script reports that Bun's ad-hoc linker signature does not always cover the embedded payload.

## Workaround

After the final executable mutation, reseal it with `codesign --force --sign - PATH` for a local ad-hoc build. The cited release process subsequently signs with Developer ID; ad-hoc signing alone is not a notarized distribution signature.


---


# A self-responsible executable on an external volume can hang before main

Applies: macos
Seen on: macos not-observed · goat-si/goat@3bcf86d82ed392d3a20734431cc43fd217e490a4 (lane summary without raw probe)

## Symptom

A December 5 macmini lane summary reports that a self-responsible bare executable on an external volume hung in dyld before `main`, while the same probe on the internal disk exited normally. The raw run and trace are unavailable; the reported removable-volume privacy check is INFERRED. The OS version was not recorded.

## Repro

The lane summary describes a probe using `posix_spawn` with `responsibility_spawnattrs_setdisclaim`, and compares a bare executable on `/Volumes/GOAT2` to the same executable on internal storage. It reports that the internal child was its own responsible process. The exact probe source and raw trace were not found; the measurement was not rerun here.

## Cause

INFERRED: the follow-up attributes the stall to a removable-volume TCC check for the self-responsible executable. The cited lane record does not provide the underlying trace, so the mechanism and comparison need independent verification.

## Workaround

The lane summary reports that the internal-disk control started successfully. Consider placing the self-responsible executable on an internal disk as a candidate workaround and separately account for privacy checks when it accesses protected folders. This control does not establish that all external-volume launches will hang.


---


# unsigned nested native addons can cause macOS notarization to reject an app

Applies: macos
Seen on: macos version-unrecorded · lidge-jun/opencodex@11782eedc3

## Symptom

OBSERVED: PR #6271 records a failed preview release notarization run because packaged native keyring addons lacked a Developer ID signature and secure timestamp.

## Repro

Not rerun here. Package a macOS app containing unsigned or ad-hoc signed native Mach-O addons under Resources and submit it for Apple notarization. The precise rejection depends on the actual bundle and signing state.

## Cause

INFERRED: signing the enclosing application does not necessarily sign native code in arbitrary resource locations. Notarization evaluates the nested executable code as well.

## Workaround

Before packaging, sign each native addon with the release Developer ID, hardened runtime and secure timestamp, then verify each signature. Sign and verify the enclosing bundle as part of the normal release pipeline.


---


# macOS kills a program as malware when its file is replaced or moved right after it was started

Applies: macos
Seen on: macos 27.0 · goat-si/goat#4135

## Symptom

An updater swaps a helper binary while something starts it. The freshly started process dies
immediately, and the system log says syspolicyd was "Terminating process due to Malware
rejection". The binary is correctly signed and notarized, so the message sends you looking for a
signing problem that does not exist.

## Repro

Measured on macOS 27.0: start a signed binary, and within about 0.3 s of the exec replace or move
its file (a rename-over of another build, or a move of its folder). The process is killed with the
malware rejection above. The same replacement a few seconds after the start does not kill it.

## Cause

On a program's first exec syspolicyd assesses the file on disk. If the file has been replaced or
moved before that check reads it, the check fails and the process is terminated as a malware
rejection. The window is short (about 0.3 s measured), so the failure shows up as a race in
updaters and in tests that rebuild a binary while it starts.

## Workaround

- Stage the new binary under a temporary name and move it into place with one rename before
  anything starts it; start programs only after the rename has returned.
- Never replace a file that another process may have just started from. For a running daemon,
  stop it, swap the file, then start it.


---


# A hardened user service can see host root as an overflow UID

Applies: linux · init systemd
Seen on: linux Ubuntu systemd 255.4 · lidge-jun/opencodex#9379

## Symptom

OBSERVED on Ubuntu with systemd 255.4: a user service with `PrivateTmp=yes` or `ProtectSystem=full` saw `/usr/bin/systemd-run` owned by UID 65534, while the host saw root ownership. A check requiring UID 0 rejected the launcher even though invoking it through a user scope succeeded.

## Repro

Not rerun here. In a disposable user unit, compare the output of `stat -c %u /usr/bin/systemd-run` and `cat /proc/self/uid_map` with and without `PrivateTmp=yes` or `ProtectSystem=full`. The report recorded UID 0 and a full map in the plain unit, versus UID 65534 and `1001 1001 1` with either protection.

## Cause

The reported filesystem isolation created a user namespace in which host UID 0 was unmapped. An unmapped owner is presented as an overflow UID, so checking the visible UID alone cannot prove host ownership.

## Workaround

The report requests a trustworthy host-ownership attestation or a secure manager-mediated launch design and does not establish a verified fix. Do not treat the overflow UID as root: multiple unmapped owners can appear identical. Keep trust checks fail-closed while arranging independent verification.


---


# a macOS privacy grant belongs to the binary's path, so an update that renames the folder prompts again and blocks

Applies: macos
Seen on: macos 27.0 · goat-si/goat#4135

## Symptom

After an update, a background helper that reads folders on an external SSD hangs: every
`open()` on that volume blocks until someone clicks Allow on a privacy prompt. With nobody at
the screen it blocks for as long as nobody comes (OBSERVED: about 100 minutes on GOAT 2's
nightly.20261207.2 update). A helper whose file was deleted by the update instead fails at once
with EPERM, and tccd logs "Failed to create Attribution Chain from message" in bursts.

## Repro

Measured on macOS 27.0 with a Developer ID signed command-line binary started as its own
responsible process, while `log stream --predicate 'subsystem == "com.apple.TCC"'` shows tccd's
"Handling access request ... binary_path=..." lines and verdicts:

1. Grant Files & Folders > Removable Volumes to the binary at path P and read a file on the
   external volume. Build another binary with the same signing identifier and team, put it at P:
   still allowed (no prompt).
2. Start the binary from P, rename its folder (P becomes Q) while it runs, then read the volume:
   tccd judges Q, has no grant for it, prompts, and `open()` blocks.
3. Start it from P, replace P in place with one rename-over of another build of the same
   identity: allowed.
4. Start it from P, delete P: `proc_pidpath` fails and every request is denied at once (EPERM),
   no prompt.

## Cause

For a command-line program TCC records a grant as its path plus its code-signing designated
requirement, not its bytes. A running program is judged at its current path, so an updater
that renames the version folder gives every running helper a new identity with no grant, and
one that deletes the old folder leaves a program TCC cannot attribute at all. For an external
disk sandboxd asks Full Disk Access first and then Removable Volumes; the prompt a person sees is
the Removable Volumes one.

## Workaround

- Run long-lived helpers from a stable path that updates do not rename or delete, and refresh
  that file with one rename-over of a build signed with the same identity. The grant survives
  (step 1 and 3).
- Do not move or delete the folder a running helper was started from; stop the helper first, or
  leave the old folder until it exits.
- When a prompt is expected, name the setting it actually asks for (Files & Folders > Removable
  Volumes or Network Volumes). Pointing people at Full Disk Access grants far more and still
  breaks at the next path change.


---


# a permissive umask can leave private files group writable

Applies: linux · macos
Seen on: linux version-unrecorded · lidge-jun/opencodex#6680; macos not-observed · file incident host not specified

## Symptom

The cited application documentation reports older private state files created with umask `002` could have mode `0664`, leading a later migration to refuse them as group writable. OBSERVED: the PR reports reproducing the refusal and recovery on a machine using a .deb package, and failures with umask `002` in test fixtures. macOS applicability is inferred.

## Repro

In a disposable directory, run `(umask 002; : > state; ls -l state)` with a shell whose default creation mode is 0666. Group write permission can appear. This sketch was not run here.

## Cause

A creation umask removes permission bits from the requested mode; it does not independently guarantee a private file. A requested 0666 mode combined with 0002 yields 0664.

## Workaround

For new private files, request mode 0600 and check existing files separately. The cited change improves the refusal message and documentation; the application advises `chmod 600` on a verified owned regular file to clear the mode refusal; ownership and symlink checks remain necessary.


---


# Host root ownership can appear unmapped inside a user namespace

Applies: linux
Seen on: linux version-unrecorded · goat-si/goat@92bc15f067

## Symptom

OBSERVED: in proof run 44062651705, server test shards had 11 and 23 failures when host root-owned ancestors appeared as uid 65534 in the bubblewrap user namespace.

## Repro

Not run here: run an ownership-checking test inside an unprivileged bubblewrap user namespace with a host-root-owned ancestor, and compare `stat` inside and outside. User namespace support and mappings determine the result.

## Cause

Host uid 0 is not mapped into this unprivileged user namespace; the kernel exposes an overflow uid for the unmapped owner. The application’s root-or-current-user ownership check therefore rejects the ancestor.

## Workaround

The change runs server tests on the host and confines only browser tests to the network namespace. Preserve the ownership check rather than treating the overflow uid as root.


---


# Unpainted X11 composite pixmaps can contain pixels from other windows

Applies: linux
Seen on: linux version-unrecorded · goat-si/goat#1381

## Symptom

OBSERVED in a private Xvfb probe: capture of an unpainted redirected window with background `None` returned pixels from another window. In the 24-bit and 32-bit cases, 47,900 of 50,400 pixels were foreign; opaque-background controls returned none.

## Repro

Not rerun here. In an isolated Xvfb server, draw a recognizable parent image, create and redirect an unpainted child with background `None`, then inspect the Composite backing pixmap. Compare its pixels with the parent. The original report includes additional shaped-window controls.

## Cause

The report traces Xorg Composite allocation to copying the parent drawable into the backing pixmap. If an area has never been painted, that area can retain inherited pixels. Ownership checks on current windows do not establish the origin of every pixel.

## Workaround

Require evidence of a complete target redraw before releasing a capture, and refuse when the evidence is incomplete. Damage tracking is one possible approach, but the report also documents a redirect-transition race where Damage cannot distinguish a compositor transition from application drawing. Treat that residual risk explicitly; a redraw check alone is not an unconditional guarantee.
