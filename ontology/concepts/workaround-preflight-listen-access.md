---
id: workaround-preflight-listen-access
type: Workaround
label: "preflight listen access"
---

## Definition

Create an event tap only after CGPreflightListenEventAccess() returns true; otherwise poll CGEventSource.secondsSinceLastEventType, which needs no grant.
