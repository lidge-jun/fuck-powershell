---
id: macos-lacks-setsid-command
title: "A macOS restart script can fail when the setsid utility is missing"
category: env-paths
os: [macos]
failure: hard-error
context: [script, agent]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · controlled missing-PATH test; OS version not recorded"
refs:
  - https://github.com/lidge-jun/opencodex/commit/005c0dc5373d8a97226a09a2393eed5bba60a176
  - https://github.com/lidge-jun/opencodex/blob/005c0dc5373d8a97226a09a2393eed5bba60a176/scripts/ocx-restart.sh#L18-L27
  - https://github.com/lidge-jun/opencodex/blob/005c0dc5373d8a97226a09a2393eed5bba60a176/devlog/_plan/260827_ocx_restart_macos_portability/000_plan.md#L62-L65
ontology:
  affects: [env-macos]
  manifests_as: [error-command-not-found]
  caused_by: [mechanism-setsid-utility-unavailable]
  mitigated_by: [workaround-check-setsid]
---

# A macOS restart script can fail when the setsid utility is missing

## Symptom

A restart script can stop a service and then fail to relaunch when `setsid` is absent from PATH. OBSERVED as a test failure in a controlled missing-command test; the source identifies macOS as lacking the utility, but does not record an observed macOS version.

## Repro

Run a script that unconditionally invokes `setsid` with a PATH containing its other prerequisites but no `setsid`; the command cannot be found. The cited project test used a controlled PATH; it was not rerun here.

## Cause

INFERRED: the `setsid` executable is a separate utility, distinct from the operating system's session API, and cannot be assumed present on macOS or every PATH.

## Workaround

Check `command -v setsid` before using it. The cited script falls back to `nohup`, redirected standard streams, backgrounding and shell disown; that fallback does not create a new session and is not equivalent process-group isolation.
