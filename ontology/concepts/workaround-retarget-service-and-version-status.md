---
id: workaround-retarget-service-and-version-status
type: Workaround
label: "Re-target the job and version the status reply"
---

## Definition

Point the job at the bundled binary (or a launcher the updater rewrites) and re-target it on update, carry a version in the daemon's status reply, restart a daemon older than the bundled one, and surface a one-time diagnostic when falling back.
