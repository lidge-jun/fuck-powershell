---
id: mechanism-tcc-path-identity
type: Mechanism
label: "tcc path identity"
---

## Definition

A TCC grant for a command-line program is its path plus its code-signing designated requirement. A new build at the same path keeps the grant; a running program is judged at its current path, so renaming its folder is a new identity, and deleting the file makes every request an immediate deny.
