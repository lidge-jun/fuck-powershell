---
id: workaround-ref-drain-timer
type: Workaround
label: "keep the drain deadline referenced"
---

## Definition

Keep the bounded timer that completes an awaited drain referenced, and clear it when the drain completes early.
