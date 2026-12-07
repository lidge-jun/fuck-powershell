---
id: workaround-guard-shim-recursion
type: Workaround
label: "guard shim recursion"
---

## Definition

Detect wrapper re-entry and validate dynamic launchers with bounded execution, restoring the prior launcher if the installation creates a cycle.
