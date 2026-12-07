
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
