
# sys.boot_completed=1 can come before the package manager answers, so the first install or pm query right after boot times out

Applies: android · env emulator
Seen on: android 14 x64 emulator · desquerteur/cellhasher-scripts#11

## Symptom

A CI job boots an emulator, waits for `getprop sys.boot_completed` to print 1, and its first
package query or install fails. cellhasher-scripts#11 (API 34 x86_64 emulator, swiftshader):

```
FAILED: Command '[..., 'shell', 'pm list packages com.termux']' timed out after 30 seconds
```

## Repro

Reported in cellhasher-scripts#11 (not run here: no Android SDK on this machine). On a slow or
software-rendered emulator, poll `sys.boot_completed` until 1, then immediately run
`adb shell pm list packages` with a short timeout. It is a race: fast hosts usually pass.

## Cause

`sys.boot_completed` reports that boot reached its completion point, not that every system
service is responsive. On a loaded or just-booted device the package manager can still be
slow to answer the first requests. A boot wait that checks only the property, a common
pattern (android-emulator-runner's `emulator-manager.ts` polls exactly that property), leaves
this window open for the steps that follow.

## Workaround

After `sys.boot_completed` is 1, wait for the service you need to answer: poll
`adb shell pm path android` until it prints a `package:` line (the fix in a9479f1 waits up to
300 s, 60 s per probe), then install. Give the first package operation a longer timeout or one
retry on a timeout only, and log which wait expired.


---


# a keyguard check misses a screen that is off when the lock screen is set to None; check wakefulness too

Applies: android
Seen on: android not-observed · AOSP KeyguardViewMediator.java and PowerManagerService.java at android-14.0.0_r1

## Symptom

An agent decides whether a device is ready by checking the lock screen: "keyguard not showing"
means go ahead. On a test device whose screen lock is set to None, the screen goes off after
the timeout, the keyguard check still says "unlocked", and taps and screenshots go to a dark,
non-interactive device (taps do nothing, captures are black).

## Repro

From AOSP source and the platform reference (not run here: no Android device on this machine).
On a device with Screen lock = None, let the screen time out, then:

```
adb shell dumpsys power | grep mWakefulness=   # mWakefulness=Asleep (or Dozing)
```

while a keyguard-based check (KeyguardManager.isKeyguardLocked, or the keyguard state your tool
reads from dumpsys) reports no lock screen.

## Cause

The keyguard and the screen are separate states. `isKeyguardLocked` describes "a logical state
of the UI, regardless of whether the screen happens to be on"; on a device with a lock screen,
it starts showing as the screen turns off, which is why a keyguard check usually also catches
screen-off. With the lock screen disabled, SystemUI does not show it: `doKeyguardLocked`
returns early with "not showing because lockscreen is off" unless the SIM is PIN-locked, or
absent or permanently disabled while the device requires a SIM, or the caller forces the
keyguard (`!lockedOrMissing && !forceShow`, KeyguardViewMediator.java, lines 2188-2208 at
android-14.0.0_r1). Whether the device can take input is the power state:
`PowerManager.isInteractive` is false "when it is dozing or asleep", and `dumpsys power`
prints it as `mWakefulness=` (PowerManagerService.java, lines 4540-4541) with the values
Asleep, Awake, Dreaming and Dozing (PowerManagerInternal.java, lines 35-68).

## Workaround

Check both: wakefulness (`dumpsys power`, `mWakefulness=Awake`, or `isInteractive()` from
instrumentation) and the keyguard. Wake with `input keyevent KEYCODE_WAKEUP`, which "has no
effect if the device is already awake", rather than `KEYCODE_POWER`, which turns an awake
screen off. On test devices, raise the screen timeout or enable Stay awake in Developer options
instead of relying on the lock-screen state.


---


# a second RemoteServiceDiscovery connection over macOS remoted's own device tunnel evicts remoted, leaving Xcode and devicectl blind

Applies: ios >=26.2 · env physical
Seen on: ios 27.2 physical · doronz88/pymobiledevice3#1995

## Symptom

On macOS, a host-side tool that opens its own RemoteServiceDiscovery (RSD) connection to a
USB-attached iOS device through `remoted`'s tunnel fails intermittently with
`ConnectionResetError` (`ConnectionRefusedError` on iOS 27.2), and `remoted`'s log shows
"Device connection interrupted". After a few rounds `remoted` stops redialing and Xcode and
`devicectl` show the device with incomplete information until `remoted` restarts
(pymobiledevice3#1995).

## Repro

Historical, from pymobiledevice3#1995 (merged 2026-09-30); no physical device was used here.
The PR's author tested an iPhone 11 on iOS 27.2 with macOS 27 while `remoted` held a CoreDevice
tunnel, making a lockdown call every second for 6 s:

| transport / handshake UUID | sessions | remoted interruptions |
|---|---|---|
| separate userspace tunnel, host id | 6/6 OK | 0 |
| separate userspace tunnel, remoted's UUID | 3/3 OK | 0 |
| remoted's native tunnel, remoted's UUID | resets; remoted stopped redialing | repeated |
| remoted's native tunnel, host id | 2/3 OK | repeated |

The PR also reproduced the original report: `remote start-tunnel` (as root, which chose the
native tunnel) followed by `remote rsd-info` failed with `ConnectionResetError` on the first run.
iOS 26.2 as the first affected version comes from the reporter's matrix; 26.2-27.0 were not
tested in the PR.

## Cause

Per the PR: from iOS 26.2 the device keeps one RSD connection per peer UUID, so a handshake with
`remoted`'s UUID evicts `remoted`, which redials and evicts the client. On `remoted`'s own
(native) tunnel the device keeps a single RSD connection whatever the UUID, so changing the UUID
does not help there: any second connection on that tunnel evicts `remoted`.

## Workaround

Do not open RSD connections over `remoted`'s native tunnel. Give your tool its own userspace
tunnel (pymobiledevice3 made that the default on macOS in this PR; the native tunnel remains its
no-root fallback for iOS 17.0-17.3, which the userspace tunnel cannot serve) and identify with a
stable UUID of your own. Funnelling your consumers through one process does not avoid the
conflict if that process still uses the native tunnel: it opens its own RSD connection, and the
PR's author found no way to use that tunnel without one. If `devicectl` shows a half-known device
after such a run, restart `remoted` rather than retrying the client.


---


# launchctl bootout can race a subsequent bootstrap

Applies: macos
Seen on: macos version-unrecorded · lidge-ai/ima2-gen@ded86618a9

## Symptom

OBSERVED during a live service restart: bootout followed immediately by bootstrap produced “Bootstrap failed: 5: Input/output error” and left the job unregistered. The macOS version was not recorded.

## Repro

For a disposable GUI-domain agent, boot out its label and immediately bootstrap its plist. Timing matters; the cited run observed failure, but this draft did not rerun it.

## Cause

INFERRED by the source: the old registration can still be draining after bootout returns, so immediate registration can conflict with it. Exit 5 alone is ambiguous: a disabled job can produce the same error.

## Workaround

Poll the correct domain until the old registration disappears, then bootstrap and verify registration. Bound polling and retries, surface failure, and inspect the disabled state rather than assuming every exit 5 is this race.


---


# A failed launchctl domain query does not prove a job is absent

Applies: macos
Seen on: macos 26 · lidge-jun/opencodex@1b98b686be

## Symptom

OBSERVED on the recorded host with a disposable label: launchctl print returned 113 for a missing job in an existing domain and 112 for a missing domain. A probe that treats all nonzero statuses as absence can misclassify an unavailable domain.

## Repro

Compare launchctl print gui/$(id -u)/<missing-label> with a query for a nonexistent GUI domain, recording each exit code. The cited measurements used a throwaway label; this draft did not rerun them.

## Cause

A service query requires a reachable bootstrap domain. A domain lookup error does not answer whether a job exists in another domain. The recorded codes are observations on that host, not a universal status-code guarantee.

## Workaround

Query relevant GUI and user domains and preserve unknown for inaccessible domains or unexpected errors; only infer absence when the available evidence supports it. Avoid destructive repair on an unknown result.


---


# Restarting a launchd job can keep an old plist definition

Applies: macos
Seen on: macos not-observed · source review describes the cached definition

## Symptom

INFERRED from the source review: changing only a plist environment value and using kickstart -k can restart the job while leaving launchd's loaded environment unchanged. The commit describes the failure; it does not record a live reproduction.

## Repro

Not run: bootstrap a disposable agent, change only an environment variable in its plist, run launchctl kickstart -k for its label and compare the new process environment with the edited plist.

## Cause

INFERRED: kickstart restarts the manager's registered definition rather than rereading the edited plist. Comparing only executable arguments would miss an environment-only change.

## Workaround

For changed plist bytes, boot out the registration and bootstrap the updated plist in the correct domain. Wait for the old registration to drain and verify the new service; preserve a rollback path.


---


# A LaunchAgent can stop before its own request finishes cleanup

Applies: macos · arch arm64
Seen on: macos arm64 version-unrecorded · lidge-jun/opencodex#4023

## Symptom

OBSERVED on macOS Apple Silicon: stopping a launchd-managed proxy through its own dashboard stopped the service but left routing configuration pointing at the now-unavailable proxy. Its log later reported an unclean shutdown. The issue reports no successful restore message for the stop.

## Repro

Not rerun here: install a disposable LaunchAgent whose request handler invokes `launchctl unload` on its own job before restoring a test setting. Trigger that handler and inspect the setting after the process stops. The cited report reproduces this using a proxy dashboard; the minimal variant is illustrative.

## Cause

INFERRED from the reported source ordering: the handler synchronously unloads the job that owns it, and launchd can terminate that process before the handler reaches its subsequent teardown. The report observes incomplete cleanup but does not directly trace the terminating signal.

## Workaround

Complete and verify essential cleanup before stopping the job, or delegate the complete operation to a separately managed process that survives the unload. The issue proposes these approaches; it does not report a verified fix.


---


# A service can retain an executable path removed by an upgrade

Applies: linux · init systemd
Seen on: linux not-observed · PR reports no live systemd host was exercised

## Symptom

INFERRED from a reported stale systemd unit: if a version manager removes the directory holding the unit’s executable, the service cannot start; a restart policy can produce a loop. The issue reports an installed unit with versioned paths, but no log of a failed restart. The fix PR says no live systemd host was exercised.

## Repro

Not run here: install a disposable user unit whose executable is under a version-specific directory, then upgrade with a manager that removes that directory and restart the unit. Inspect its status and journal.

## Cause

INFERRED: a unit persists the executable path chosen at installation. Removing that version directory leaves the unit pointing at a missing file. Restart-on-failure can repeatedly attempt the same missing command.

## Workaround

Use an absolute, trusted stable launcher or shim that survives upgrades, keeping the lexical shim path rather than resolving it into the versioned target. Verify the launcher's ownership and availability. Existing units need repair or regeneration, followed by daemon-reload and a restart; a missing shim also needs repair. Without a stable launcher, the cited fix retains the versioned paths and the problem can recur.


---


# systemctl --user from cloud-init or a remote exec cannot reach the user manager, even with linger on

Applies: linux · init systemd
Seen on: linux version-unrecorded · goat-si/goat@57cdbbc236; linux Debian 13 · lidge-jun/opencodex#2114; linux version-unrecorded · lidge-jun/opencodex#1939

## Symptom

An installer run from cloud-init, a cloud console's command runner or a non-login remote exec
calls `systemctl --user` to install or remove a per-user service. It fails with "Failed to connect
to bus", or the installer decides systemd is unavailable and silently runs without its service, so
nothing comes back after a reboot and uninstall cannot remove the unit. OBSERVED with GOAT's Pen
installer (version not recorded); the same commands work from an SSH login.

## Repro

```sh
loginctl enable-linger "$USER"        # the user manager now runs without a login
env -u XDG_RUNTIME_DIR systemctl --user show-environment
# Failed to connect to bus (the rest of the message varies by systemd version)
XDG_RUNTIME_DIR=/run/user/$(id -u) systemctl --user show-environment   # works
```

## Cause

`systemctl --user` finds the per-user manager through the user bus at `$XDG_RUNTIME_DIR/bus`.
pam_systemd sets `XDG_RUNTIME_DIR` for login sessions only; a command runner outside a session has
none, so systemctl cannot connect even though linger keeps the manager and `/run/user/<uid>` alive.

## Workaround

- When `XDG_RUNTIME_DIR` is unset and `/run/user/<uid>/bus` exists for the current uid, set
  `XDG_RUNTIME_DIR=/run/user/<uid>` before calling `systemctl --user`. Keep an existing value.
- This does not start a user manager: without linger (`loginctl enable-linger`) or a login
  session there is no bus to reach, and the installer should say so instead of continuing without
  its service.


---


# A detached child dies when its systemd service stops

Applies: linux · init systemd
Seen on: linux Ubuntu 24.04.4 systemd 255 · lidge-jun/opencodex#5750

## Symptom

A background update worker dies when it stops its parent service, leaving the old package and service offline. OBSERVED in the OpenCodex update incident.

## Repro

Start a detached worker from a systemd user service and have it stop that same service. This illustrative reproduction was not run here.

## Cause

INFERRED: process detachment changes session relationships but does not move the child out of the service cgroup. With the default control-group kill mode systemd kills the remaining members when stopping the unit.

## Workaround

Where a user manager is reachable, start the worker in a separate transient scope with `systemd-run --user --scope`, and test that the scope can be created. The cited implementation falls back to a plain detached spawn if the probe fails; under a service that stops itself, that fallback can still leave the worker vulnerable.


---


# Changing HOME in a client does not relocate the running systemd user manager

Applies: linux · init systemd
Seen on: linux version-unrecorded · lidge-jun/opencodex@eca432d6a8

## Symptom

OBSERVED on a disposable Linux systemd host: an installer wrote its unit under a fake HOME, then `systemctl --user enable` reported that the unit file did not exist. Using the real account home succeeded.

## Repro

In a disposable account with an active user manager, set HOME to a temporary directory in the installer, write a unit under `$HOME/.config/systemd/user`, and try `systemctl --user enable name.service`. Illustrative; not rerun here.

## Cause

INFERRED: The already-running user manager resolves its unit search paths using its own environment, not the HOME of a later systemctl client. Changing the client environment does not reconfigure that manager.

## Workaround

Use the manager’s configured unit search path; the source used the real account home. A separately configured manager may be another option. Tests touching the real account must use a disposable host and guard against existing registrations.
