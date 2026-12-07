---
id: bun-windows-numeric-exclusive-open-enoent
title: "Numeric exclusive-create flags can fail to create a file in Bun on Windows"
category: env-paths
versions: "both"
failure: hard-error
context: [script, ci, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/6188458ae3f4fd84ef57344b60cf3ceeed80aa6f
  - https://github.com/lidge-jun/opencodex/blob/6188458ae3f4fd84ef57344b60cf3ceeed80aa6f/src/config/atomic-write.ts#L115-L126
ontology:
  affects: [env-windows, runtime-node]
  manifests_as: [error-enoent]
  caused_by: [mechanism-bun-windows-numeric-exclusive-open-enoent]
---

# Numeric exclusive-create flags can fail to create a file in Bun on Windows

## Symptom

OBSERVED: the commit reports `ENOENT` on private config temporary writes with numeric `O_WRONLY | O_CREAT | O_EXCL` under Bun on Windows. The commit does not identify the affected Bun version.

## Repro

On an affected Bun for Windows, use `fs.openSync` on a nonexistent temporary path with `fs.constants.O_WRONLY | fs.constants.O_CREAT | fs.constants.O_EXCL`; compare a separate nonexistent path using the string flag `wx`. Close any returned descriptor and clean up. This standalone reproduction is inferred, and the affected Bun version needs confirmation.

## Cause

The commit attributes the failure to Bun translating the numeric flag combination without the creation bit. The affected version and internal implementation are not established in this lane.

## Workaround

Use `openSync(path, "wx", 0o600)` for exclusive creation; independently apply Windows ACL protections where needed. The extra truncation flag cannot truncate an already existing entry when exclusive creation rejects it.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.
