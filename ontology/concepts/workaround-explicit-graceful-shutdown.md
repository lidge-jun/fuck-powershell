---
id: workaround-explicit-graceful-shutdown
type: Workaround
label: "explicit graceful shutdown"
---

## Definition

Request cleanup through a shared shutdown routine or application-level control channel, wait for the target to finish and exit, and use forceful termination only after a bounded deadline.
