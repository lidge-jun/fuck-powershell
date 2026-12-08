---
id: mechanism-unversioned-daemon-status
type: Mechanism
label: "Daemon status reply carries no version"
---

## Definition

A daemon whose status reply has no version or feature list leaves its client to infer age from unknown-operation errors, so a stale daemon becomes a silent fallback instead of a diagnosable mismatch.
