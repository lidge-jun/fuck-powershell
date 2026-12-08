---
id: mechanism-service-job-pins-external-binary
type: Mechanism
label: "Service job pins a binary outside the app"
---

## Definition

A launchd job or systemd unit stores the absolute program path chosen at install. An app update that replaces its bundle neither rewrites nor restarts a job whose path points outside the bundle, so the old daemon keeps running.
