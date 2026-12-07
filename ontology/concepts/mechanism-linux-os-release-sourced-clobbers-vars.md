---
id: mechanism-linux-os-release-sourced-clobbers-vars
type: Mechanism
label: "Sourcing os-release overwrites a release script VERSION"
---

## Definition

Sourcing executes assignments in the current shell, so the distribution file and caller share the VERSION variable.
