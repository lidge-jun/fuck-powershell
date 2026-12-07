---
id: workaround-task-sddl-for-owner
type: Workaround
label: "task sddl for owner"
---

## Definition

Register the task with an explicit security descriptor (the sddl argument of RegisterTaskDefinition) that grants the owning user write access, when a standard-token updater must be able to change it.
