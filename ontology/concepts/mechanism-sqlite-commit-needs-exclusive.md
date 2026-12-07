---
id: mechanism-sqlite-commit-needs-exclusive
type: Mechanism
label: "SQLite COMMIT needs EXCLUSIVE"
---

## Definition

In rollback-journal mode a writing COMMIT escalates to EXCLUSIVE and must wait for every other SHARED lock to drain; the connection's busy_timeout, including 0, governs that wait.
