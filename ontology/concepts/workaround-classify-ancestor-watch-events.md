---
id: workaround-classify-ancestor-watch-events
type: Workaround
label: "classify ancestor notifications by identity and role"
---

## Definition

Distinguish direct targets from ancestor-only entries; suppress an ancestor change tick only when its recorded directory identity still matches, while retaining structural events and treating unverifiable identities conservatively.
