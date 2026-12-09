---
id: workaround-drop-breakaway-flag
type: Workaround
label: "drop CREATE_BREAKAWAY_FROM_JOB"
---

## Definition

Remove CREATE_BREAKAWAY_FROM_JOB from a detached spawn so that CreateProcess stops failing with access denied inside a job.

## Why it's unsafe

The spawn succeeds but the child stays in the caller's job. Under Task Scheduler the task stays Running while the child lives, so a helper that restarts the task is ignored under IgnoreNew, and stopping the task ends the helper too. Use a transient one-shot task instead.
