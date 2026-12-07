---
id: mechanism-winget-update-not-applicable
type: Mechanism
label: "winget update not applicable status"
---

## Definition

winget install can return a nonzero update-not-applicable status when a package is already installed and no newer version applies, although the caller's presence goal may already be met.
