---
id: workaround-transient-scheduled-task
type: Workaround
label: "start the helper as a transient one-shot scheduled task"
---

## Definition

Register a uniquely named one-shot task for the same account whose action is the helper, start it, and delete it when the helper ends. Task Scheduler starts it in its own job, outside the caller's task job (the Windows counterpart of systemd-run --user --collect).
