---
id: mechanism-node-pty-conpty-name-does-not-set-term
type: Mechanism
label: "node-pty ConPTY name does not set TERM"
---

## Definition

The node-pty Windows ConPTY backend does not set the child TERM variable from the name option, unlike its Unix backend.
