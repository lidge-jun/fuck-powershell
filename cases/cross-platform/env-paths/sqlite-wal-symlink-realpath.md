---
id: sqlite-wal-symlink-realpath
title: "A symlinked SQLite database backup can omit the live WAL"
category: env-paths
os: [macos, linux]
failure: silent
context: [script, agent]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · commit does not identify test OS"
  - "linux not-observed · commit does not identify test OS"
refs:
  - https://github.com/goat-si/goat/commit/36854f1447b6dfe2e623972ce40c3d0c9c9b7afe
  - https://github.com/goat-si/goat/blob/36854f1447b6dfe2e623972ce40c3d0c9c9b7afe/apps/server/src/serviceLauncherDatabase.ts#L164-L176
  - https://github.com/goat-si/goat/blob/36854f1447b6dfe2e623972ce40c3d0c9c9b7afe/apps/server/src/serviceLauncher.linkedDatabase.test.ts#L115-L127
ontology:
  affects: [env-macos, env-linux]
  caused_by: [mechanism-sqlite-symlink-sidecars]
  mitigated_by: [workaround-sqlite-backup-realpath]
---

# A symlinked SQLite database backup can omit the live WAL

## Symptom

OBSERVED: the commit reports that a pre-update backup looked for WAL and SHM next to a database symlink and omitted committed writes, which were then lost on rollback. A regression test exercises an unclosed WAL and a failed trial. The source does not identify the OS on which the failure was observed.

## Repro

INFERRED sketch, not independently run here: create a database through a symlink to a file in another directory, enable WAL, disable autocheckpoint, commit a row and keep the connection open. Compare the sidecars beside the link and target; copy only the link-path sidecars and inspect a restored copy. Use disposable data and coordinated database snapshots.

## Cause

The patch states that SQLite puts the sidecars beside the resolved database target. INFERRED: appending `-wal` to the symlink spelling can therefore select a nonexistent or unrelated file and omit uncheckpointed commits.

## Workaround

Use SQLite's backup facilities or coordinate a consistent snapshot with database access. The cited launcher resolves the actual target before copying sidecars and checks backup space using those paths. Resolving a name alone does not guarantee a consistent concurrent snapshot.
