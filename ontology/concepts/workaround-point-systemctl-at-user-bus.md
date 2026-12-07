---
id: workaround-point-systemctl-at-user-bus
type: Workaround
label: "point systemctl at user bus"
---

## Definition

When XDG_RUNTIME_DIR is unset and /run/user/<uid>/bus exists for the current uid, set XDG_RUNTIME_DIR=/run/user/<uid> before systemctl --user. Keep an existing value; linger or a login session must already run the manager.
