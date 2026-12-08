---
id: mechanism-closepseudoconsole-attached-only
type: Mechanism
label: "ClosePseudoConsole signals only attached clients"
---

## Definition

ClosePseudoConsole sends CTRL_CLOSE_EVENT only to processes still attached to the pseudoconsole. Children that got their own console (start, Start-Process) or none (detached) keep running after the terminal closes; only a kill-on-close Job Object around the root ends them.
