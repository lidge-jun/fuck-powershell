---
id: workaround-breakaway-with-fallback
type: Workaround
label: "try breakaway, fall back on access denied"
---

## Definition

Spawn with CREATE_NEW_PROCESS_GROUP | CREATE_BREAKAWAY_FROM_JOB and, only on ERROR_ACCESS_DENIED (5), retry without CREATE_BREAKAWAY_FROM_JOB. The fallback child stays in the caller's job; use only when that lifetime is acceptable, and log which path ran.
