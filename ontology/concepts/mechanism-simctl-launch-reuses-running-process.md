---
id: mechanism-simctl-launch-reuses-running-process
type: Mechanism
label: "simctl launch reuses a running app process"
---

## Definition

simctl launch on an app that is already running foregrounds the existing process and reports its pid, ignoring new argv and SIMCTL_CHILD_ environment unless --terminate-running-process is passed.
