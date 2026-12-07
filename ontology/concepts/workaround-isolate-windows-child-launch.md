---
id: workaround-isolate-windows-child-launch
type: Workaround
label: "isolate a long-lived child from listener handles"
---

## Definition

Launch a long-lived Windows child through a path that does not inherit the listener handle, and verify the port can be rebound while the child remains alive.
