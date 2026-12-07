---
id: unix-version-manager-shim-exec-recursion
title: "A saved version-manager launcher can resolve back to its wrapper"
category: processes
os: [macos]
failure: silent
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos 26.5.2 arm64 · lidge-jun/opencodex#1439"
refs:
  - https://github.com/lidge-jun/opencodex/issues/1439
  - https://github.com/lidge-jun/opencodex/pull/1441
ontology:
  affects: [env-macos]
  caused_by: [mechanism-shim-path-recursion]
  mitigated_by: [workaround-guard-shim-recursion]
---

# A saved version-manager launcher can resolve back to its wrapper

## Symptom

OBSERVED on macOS 26.5.2: a `codex --help` process repeatedly executed a wrapper and a saved mise launcher without reaching the real program. It retained one PID for almost four days while accumulating CPU time.

## Repro

With a PATH launcher that executes `mise exec -- codex "$@"`, and no distinct concrete `codex` in the active mise toolset, rename that launcher to a backup and replace its old path with a wrapper that executes the backup. Invoking the wrapper cycles through command-name resolution back to itself. The reported run was observed; this recipe was not rerun here and can spin indefinitely.

## Cause

The saved launcher dynamically resolves the same command name through PATH. After wrapping, resolution can find the new wrapper; repeated `exec` replaces the process image while retaining the PID.

## Workaround

Resolve a distinct concrete target where possible. The issue reports a fix that combines a bounded behavioral probe, rollback, and runtime recursion guards. Ensure a failed installation preserves the original launcher.
