---
id: mechanism-spawn-inaccessible-cwd
type: Mechanism
label: "spawn inaccessible cwd"
---

## Definition

INFERRED: process creation must establish the requested working directory before executing the command; failure of that step can surface through the same spawn error channel as a missing executable. A deleted inherited directory can also make cwd resolution fail.
