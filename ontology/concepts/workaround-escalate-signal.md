---
id: workaround-escalate-signal
type: Workaround
label: "escalate termination after a grace period"
---

## Definition

Observe a supervised child after SIGTERM and, if it remains owned and running, escalate to SIGKILL after a bounded grace period.
