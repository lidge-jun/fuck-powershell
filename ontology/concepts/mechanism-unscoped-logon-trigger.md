---
id: mechanism-unscoped-logon-trigger
type: Mechanism
label: "unscoped logon trigger"
---

## Definition

A Task Scheduler logon trigger without a UserId applies to any user's logon; registering it can be denied to a non-elevated user even when the task's principal uses the interactive token with least privilege.
