---
id: workaround-multicall-process-name
type: Workaround
label: "multicall process name"
---

## Definition

Choose a platform-appropriate fixture: on Linux the change uses a named shell script that does not exec sleep; on macOS it uses a named symlink to sleep. Assert the child stays alive and inspect its actual process identity.
