---
id: workaround-sqlite-raise-busy-timeout-after-begin
type: Workaround
label: "Raise busy_timeout after BEGIN IMMEDIATE"
---

## Definition

Acquire with busy_timeout 0 so a competing writer fails at once, then raise busy_timeout before writing and COMMIT so in-flight readers can drain.
