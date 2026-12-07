---
id: mechanism-nested-clixml-stderr
type: Mechanism
label: "nested PowerShell CLIXML on stderr"
---

## Definition

An inner Windows PowerShell process emits serialized progress to stderr, which passes through a native wrapper into an outer PowerShell error-stream parser; a parsing failure can interrupt pipe draining.
