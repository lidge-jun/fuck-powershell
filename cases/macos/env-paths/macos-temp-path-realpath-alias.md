---
id: macos-temp-path-realpath-alias
title: "macOS temporary path aliases break literal path comparisons"
category: env-paths
os: [macos]
failure: misleading-error
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · lidge-jun/opencodex@50cbf5162748dbf539d4b40544dda92ccb4585c1"
refs:
  - https://github.com/lidge-jun/opencodex/commit/50cbf5162748dbf539d4b40544dda92ccb4585c1
  - https://github.com/lidge-jun/opencodex/blob/50cbf5162748dbf539d4b40544dda92ccb4585c1/devlog/_plan/260731_pr_landing_round/000_plan.md#L15-L17
  - https://github.com/goat-si/goat/commit/2a27e153559bc400cf5d1799eee68083c129b3ad
  - https://github.com/goat-si/goat/commit/598f9dfd1f2781248c9dad79bd56998fb6d4cbef
  - https://github.com/goat-si/goat/commit/5a1b245e4e9aa3556f0c4f199f9ba9d9ad230685
  - https://github.com/goat-si/goat/commit/d91c04d8000f0fbeb18209627d2a70b551c09a0f
  - https://github.com/goat-si/goat/issues/3380
ontology:
  affects: [env-macos]
  manifests_as: [error-assertion-mismatch]
  caused_by: [mechanism-posix-path-alias]
  mitigated_by: [workaround-realpath-both-sides]
---

# macOS temporary path aliases break literal path comparisons

## Symptom

OBSERVED: an OpenCodex test failed on macOS when a temporary directory returned under `/var` was compared to the `/private/var` path obtained after changing directory.

## Repro

On a macOS host where the temporary path has this alias, create a directory under `/var`, change into it, and compare the original string with the physical current directory. This sketch was not run here; the exact temporary path depends on the host.

## Cause

The `/var` spelling can refer to the same location as `/private/var`; resolving a path can change its spelling. INFERRED: raw string equality then mistakes the same directory for two different directories.

## Workaround

Resolve both existing paths with `realpath` before comparing them, as recommended in the cited record; that record does not establish that the change was applied. Resolution requires the paths to exist and does not by itself guard against later filesystem changes.
