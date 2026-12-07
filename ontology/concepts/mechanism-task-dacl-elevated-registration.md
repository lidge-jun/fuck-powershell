---
id: mechanism-task-dacl-elevated-registration
type: Mechanism
label: "task dacl elevated registration"
---

## Definition

A scheduled task registered from an elevated context can carry a security descriptor that gives the signed-in user read access only (0x120089). A standard-token process can run and query the task but cannot change its action.
