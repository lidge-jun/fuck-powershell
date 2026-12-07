---
title: "systemctl --user from cloud-init or a remote exec cannot reach the user manager, even with linger on"
description: "An installer run from cloud-init, a cloud console's command runner or a non-login remote exec calls systemctl --user to install or remove a per-user service. It fails with \"Failed to connect to bus\", or the installer…"
fp: {"id":"systemctl-user-needs-runtime-dir","category":"services","os":["linux"],"versions":null,"applies":{"init":[{"name":"systemd","range":null}]},"appliesSummary":"linux · init systemd","verifiedOn":["linux version-unrecorded · goat-si/goat@57cdbbc236"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-linux","label":"linux"}],"invokes":[{"id":"command-systemctl","label":"systemctl"}],"failsAs":[{"id":"error-failed-to-connect-to-bus","label":"failed to connect to bus"}],"mechanisms":[{"id":"mechanism-systemd-user-bus-runtime-dir","label":"systemd user bus runtime dir"}],"fixes":[{"id":"workaround-point-systemctl-at-user-bus","label":"point systemctl at user bus"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/57cdbbc23611b164a4447d57da949c4d84d7b298","label":"goat-si/goat@57cdbbc236"},{"url":"https://github.com/goat-si/goat/blob/57cdbbc23611b164a4447d57da949c4d84d7b298/apps/pen/internal/cli/service.go#L86-L100","label":"goat-si/goat: apps/pen/internal/cli/service.go"},{"url":"https://www.freedesktop.org/software/systemd/man/latest/pam_systemd.html","label":"www.freedesktop.org/software/systemd/man/latest/pam_systemd.html"},{"url":"https://www.freedesktop.org/software/systemd/man/latest/loginctl.html","label":"www.freedesktop.org/software/systemd/man/latest/loginctl.html"}],"summary":"An installer run from cloud-init, a cloud console's command runner or a non-login remote exec calls systemctl --user to install or remove a per-user service. It fails with \"Failed to connect to bus\", or the installer…","fixAnchor":"workaround","src":"cases/linux/services/systemctl-user-needs-runtime-dir.md","related":[]}
---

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

## Sources

- [goat-si/goat@57cdbbc236](https://github.com/goat-si/goat/commit/57cdbbc23611b164a4447d57da949c4d84d7b298)
- [goat-si/goat: apps/pen/internal/cli/service.go](https://github.com/goat-si/goat/blob/57cdbbc23611b164a4447d57da949c4d84d7b298/apps/pen/internal/cli/service.go#L86-L100)
- [www.freedesktop.org/software/systemd/man/latest/pam_systemd.html](https://www.freedesktop.org/software/systemd/man/latest/pam_systemd.html)
- [www.freedesktop.org/software/systemd/man/latest/loginctl.html](https://www.freedesktop.org/software/systemd/man/latest/loginctl.html)
