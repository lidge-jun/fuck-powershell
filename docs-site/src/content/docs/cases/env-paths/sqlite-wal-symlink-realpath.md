---
title: "A symlinked SQLite database backup can omit the live WAL"
description: "OBSERVED: the commit reports that a pre-update backup looked for WAL and SHM next to a database symlink and omitted committed writes, which were then lost on rollback. A regression test exercises an unclosed WAL and a…"
fp: {"id":"sqlite-wal-symlink-realpath","category":"env-paths","os":["macos","linux"],"versions":null,"applies":{},"appliesSummary":"macos · linux","verifiedOn":["macos not-observed · commit does not identify test OS","linux not-observed · commit does not identify test OS"],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"},{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-sqlite-symlink-sidecars","label":"sqlite symlink sidecars"}],"fixes":[{"id":"workaround-sqlite-backup-realpath","label":"sqlite backup realpath"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/36854f1447b6dfe2e623972ce40c3d0c9c9b7afe","label":"goat-si/goat@36854f1447"},{"url":"https://github.com/goat-si/goat/blob/36854f1447b6dfe2e623972ce40c3d0c9c9b7afe/apps/server/src/serviceLauncherDatabase.ts#L164-L176","label":"goat-si/goat: apps/server/src/serviceLauncherDatabase.ts"},{"url":"https://github.com/goat-si/goat/blob/36854f1447b6dfe2e623972ce40c3d0c9c9b7afe/apps/server/src/serviceLauncher.linkedDatabase.test.ts#L115-L127","label":"goat-si/goat: apps/server/src/serviceLauncher.linkedDatabase.test.ts"}],"summary":"OBSERVED: the commit reports that a pre-update backup looked for WAL and SHM next to a database symlink and omitted committed writes, which were then lost on rollback. A regression test exercises an unclosed WAL and a…","fixAnchor":"workaround","src":"cases/cross-platform/env-paths/sqlite-wal-symlink-realpath.md","related":[]}
---

## Symptom

OBSERVED: the commit reports that a pre-update backup looked for WAL and SHM next to a database symlink and omitted committed writes, which were then lost on rollback. A regression test exercises an unclosed WAL and a failed trial. The source does not identify the OS on which the failure was observed.

## Repro

INFERRED sketch, not independently run here: create a database through a symlink to a file in another directory, enable WAL, disable autocheckpoint, commit a row and keep the connection open. Compare the sidecars beside the link and target; copy only the link-path sidecars and inspect a restored copy. Use disposable data and coordinated database snapshots.

## Cause

The patch states that SQLite puts the sidecars beside the resolved database target. INFERRED: appending `-wal` to the symlink spelling can therefore select a nonexistent or unrelated file and omit uncheckpointed commits.

## Workaround

Use SQLite's backup facilities or coordinate a consistent snapshot with database access. The cited launcher resolves the actual target before copying sidecars and checks backup space using those paths. Resolving a name alone does not guarantee a consistent concurrent snapshot.

## Sources

- [goat-si/goat@36854f1447](https://github.com/goat-si/goat/commit/36854f1447b6dfe2e623972ce40c3d0c9c9b7afe)
- [goat-si/goat: apps/server/src/serviceLauncherDatabase.ts](https://github.com/goat-si/goat/blob/36854f1447b6dfe2e623972ce40c3d0c9c9b7afe/apps/server/src/serviceLauncherDatabase.ts#L164-L176)
- [goat-si/goat: apps/server/src/serviceLauncher.linkedDatabase.test.ts](https://github.com/goat-si/goat/blob/36854f1447b6dfe2e623972ce40c3d0c9c9b7afe/apps/server/src/serviceLauncher.linkedDatabase.test.ts#L115-L127)
