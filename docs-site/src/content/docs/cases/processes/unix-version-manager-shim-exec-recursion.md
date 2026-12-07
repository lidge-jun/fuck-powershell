---
title: "A saved version-manager launcher can resolve back to its wrapper"
description: "OBSERVED on macOS 26.5.2: a codex --help process repeatedly executed a wrapper and a saved mise launcher without reaching the real program. It retained one PID for almost four days while accumulating CPU time."
fp: {"id":"unix-version-manager-shim-exec-recursion","category":"processes","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 26.5.2 arm64 · lidge-jun/opencodex#1439"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-shim-path-recursion","label":"shim path recursion"}],"fixes":[{"id":"workaround-guard-shim-recursion","label":"guard shim recursion"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/1439","label":"lidge-jun/opencodex#1439"},{"url":"https://github.com/lidge-jun/opencodex/pull/1441","label":"lidge-jun/opencodex#1441"}],"summary":"OBSERVED on macOS 26.5.2: a codex --help process repeatedly executed a wrapper and a saved mise launcher without reaching the real program. It retained one PID for almost four days while accumulating CPU time.","fixAnchor":"workaround","src":"cases/macos/processes/unix-version-manager-shim-exec-recursion.md","related":[]}
---

## Symptom

OBSERVED on macOS 26.5.2: a `codex --help` process repeatedly executed a wrapper and a saved mise launcher without reaching the real program. It retained one PID for almost four days while accumulating CPU time.

## Repro

With a PATH launcher that executes `mise exec -- codex "$@"`, and no distinct concrete `codex` in the active mise toolset, rename that launcher to a backup and replace its old path with a wrapper that executes the backup. Invoking the wrapper cycles through command-name resolution back to itself. The reported run was observed; this recipe was not rerun here and can spin indefinitely.

## Cause

The saved launcher dynamically resolves the same command name through PATH. After wrapping, resolution can find the new wrapper; repeated `exec` replaces the process image while retaining the PID.

## Workaround

Resolve a distinct concrete target where possible. The issue reports a fix that combines a bounded behavioral probe, rollback, and runtime recursion guards. Ensure a failed installation preserves the original launcher.

## Sources

- [lidge-jun/opencodex#1439](https://github.com/lidge-jun/opencodex/issues/1439)
- [lidge-jun/opencodex#1441](https://github.com/lidge-jun/opencodex/pull/1441)
