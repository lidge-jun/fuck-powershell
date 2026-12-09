---
id: mechanism-scheduled-task-job-owns-descendants
type: Mechanism
label: "a scheduled task's job owns its descendants"
---

## Definition

Task Scheduler runs a task instance in a job. A descendant that stays in that job keeps the instance reported as Running after the first process exits, so the descendant cannot start the same task again under IgnoreNew, and stopping the task ends it.
