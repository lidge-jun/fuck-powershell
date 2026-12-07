---
id: systemctl-user-needs-runtime-dir
title: "systemctl --user from cloud-init or a remote exec cannot reach the user manager, even with linger on"
category: services
os: [linux]
applies:
  init: [systemd]
failure: hard-error
context: [agent, script]
source: first-party
repro: historical
verified_on:
  - "linux version-unrecorded · goat-si/goat@57cdbbc236"
  - "linux Debian 13 · lidge-jun/opencodex#2114"
  - "linux version-unrecorded · lidge-jun/opencodex#1939"
refs:
  - https://github.com/goat-si/goat/commit/57cdbbc23611b164a4447d57da949c4d84d7b298
  - https://github.com/goat-si/goat/blob/57cdbbc23611b164a4447d57da949c4d84d7b298/apps/pen/internal/cli/service.go#L86-L100
  - https://www.freedesktop.org/software/systemd/man/latest/pam_systemd.html
  - https://www.freedesktop.org/software/systemd/man/latest/loginctl.html
  - https://github.com/LilMGenius/paperthin/commit/b3049749df22f091b694f5b908711af06d895e71
  - https://github.com/lidge-jun/opencodex/issues/2114
  - https://github.com/lidge-jun/opencodex/issues/1939
  - https://github.com/goat-si/goat/commit/06094dbd0bc6b2db8eac8c5ce295064c78c76e98
  - https://github.com/goat-si/goat/commit/3826754522d10d6a91b10e4d40304b1055f4fe81
  - https://github.com/goat-si/goat/commit/a126713f08804192301f4f460fc98f991e209295
  - https://github.com/lidge-jun/opencodex/commit/3fda507490e280ca2ff34c600d3f8fa7fadc48a9
  - https://github.com/lidge-jun/opencodex/commit/6b5daee0d0a7d1347a9771a4f7f224432ceeba1a
  - https://github.com/lidge-jun/opencodex/commit/9dae4c68427b039ea6e262a7d812e673f9980980
  - https://github.com/lidge-jun/opencodex/commit/b6b219c8714b4b5d925e334f108f8efdb601ac8e
ontology:
  affects: [env-linux]
  invokes: [command-systemctl]
  manifests_as: [error-failed-to-connect-to-bus]
  caused_by: [mechanism-systemd-user-bus-runtime-dir]
  mitigated_by: [workaround-point-systemctl-at-user-bus]
---

# systemctl --user from cloud-init or a remote exec cannot reach the user manager, even with linger on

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
