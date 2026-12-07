---
id: mechanism-port-probe-race
type: Mechanism
label: "port probe race"
---

## Definition

Closing a probe socket before a later bind leaves the port available to competing binders.
