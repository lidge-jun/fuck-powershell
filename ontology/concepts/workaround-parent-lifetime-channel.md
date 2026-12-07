---
id: workaround-parent-lifetime-channel
type: Workaround
label: "track parent lifetime with a handle or IPC channel"
---

## Definition

Wait on a process handle for the launcher, or monitor a dedicated IPC channel and define how disconnects indicate launcher loss; use a kill-on-close job when terminating the owned child is the intended policy.
