---
id: mechanism-systemd-user-bus-runtime-dir
type: Mechanism
label: "systemd user bus runtime dir"
---

## Definition

systemctl --user finds the per-user manager through XDG_RUNTIME_DIR (/run/user/<uid>/bus). A command runner outside a login session (cloud-init, remote exec) has no XDG_RUNTIME_DIR, so systemctl --user fails even when linger keeps the manager running.
