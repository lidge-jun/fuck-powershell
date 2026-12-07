---
id: mechanism-bun-env-delete-stale
type: Mechanism
label: "Bun Windows deleted environment property remains readable"
---

## Definition

In the reported Bun Windows version a deleted process.env key disappears from enumeration while direct lookup still returns the old value.
