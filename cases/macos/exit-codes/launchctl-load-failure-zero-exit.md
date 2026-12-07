---
id: launchctl-load-failure-zero-exit
title: "launchctl load can report a failure while exiting zero"
category: exit-codes
os: [macos]
failure: silent
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos 27.0 · lidge-jun/opencodex@ad5cb62137"
refs:
  - https://github.com/lidge-jun/opencodex/commit/ad5cb62137480f34f21c383e7759c8046b232e05
  - https://github.com/lidge-jun/opencodex/blob/ad5cb62137480f34f21c383e7759c8046b232e05/devlog/_plan/260802_gui_update_service_recovery/010_launchctl_load_verification.md#L6-L17
  - https://github.com/lidge-jun/opencodex/issues/4236
ontology:
  affects: [env-macos]
  invokes: [command-launchctl]
  caused_by: [mechanism-launchctl-zero-on-load-failure]
  mitigated_by: [workaround-verify-launchd-state]
---

# launchctl load can report a failure while exiting zero

## Symptom

OBSERVED on macOS 27.0 with an already registered OpenCodex job: launchctl load -w wrote “Load failed: 5: Input/output error” to stderr but returned zero. A caller checking only exit status reported success although the old job remained loaded.

## Repro

With an already registered disposable agent, run launchctl load -w /path/to/agent.plist, then inspect stderr and the exit status. The cited run observed the mismatch; this draft did not rerun it.

## Cause

The legacy command can emit a diagnostic without a nonzero status. A success test based only on the exit code therefore misses the unsuccessful load.

## Workaround

Capture stderr even when the exit status is zero and verify the expected job and command with launchctl print in the correct domain. An already loaded current job may be a benign no-op, so distinguish it from a stale job.
