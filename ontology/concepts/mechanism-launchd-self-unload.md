---
id: mechanism-launchd-self-unload
type: Mechanism
label: "A launchd job unloads itself"
---

## Definition

A process handling a request can be terminated when it unloads the launchd job that owns it, before later cleanup runs.
