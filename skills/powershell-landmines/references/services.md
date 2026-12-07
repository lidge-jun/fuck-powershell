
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
Seen on: linux version-unrecorded · goat-si/goat@57cdbbc236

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
