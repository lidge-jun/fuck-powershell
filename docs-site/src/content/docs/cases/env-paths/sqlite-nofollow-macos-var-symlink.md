---
title: "SQLite no-follow can reject a macOS system path containing /var"
description: "OBSERVED: the commit reports gateway database opens failing on macOS when the path contained /var, a symlink to /private/var, and SQLite was opened with SQLITEOPENNOFOLLOW. It records no exact error text or OS version."
fp: {"id":"sqlite-nofollow-macos-var-symlink","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat@7816410784"],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-sqlite-open","label":"sqlite open"}],"mechanisms":[{"id":"mechanism-sqlite-nofollow-parent","label":"sqlite nofollow parent"}],"fixes":[{"id":"workaround-sqlite-resolve-trusted-parent","label":"sqlite resolve trusted parent"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/781641078494d7fefb2ecd54d08c36f8a0d83c65","label":"goat-si/goat@7816410784"},{"url":"https://github.com/goat-si/goat/blob/781641078494d7fefb2ecd54d08c36f8a0d83c65/crates/goat2-host/src/gateway/store.rs#L540-L572","label":"goat-si/goat: crates/goat2-host/src/gateway/store.rs"},{"url":"https://github.com/goat-si/goat/blob/781641078494d7fefb2ecd54d08c36f8a0d83c65/crates/goat2-host/src/gateway/store.rs#L597-L601","label":"goat-si/goat: crates/goat2-host/src/gateway/store.rs"}],"summary":"OBSERVED: the commit reports gateway database opens failing on macOS when the path contained /var, a symlink to /private/var, and SQLite was opened with SQLITEOPENNOFOLLOW. It records no exact error text or OS version.","fixAnchor":"workaround","src":"cases/macos/env-paths/sqlite-nofollow-macos-var-symlink.md","related":[]}
---

## Symptom

OBSERVED: the commit reports gateway database opens failing on macOS when the path contained `/var`, a symlink to `/private/var`, and SQLite was opened with `SQLITE_OPEN_NOFOLLOW`. It records no exact error text or OS version.

## Repro

INFERRED sketch, not run here: create a disposable directory accessible under `/var` on macOS and open a new database within it using SQLite's `SQLITE_OPEN_READWRITE | SQLITE_OPEN_CREATE | SQLITE_OPEN_NOFOLLOW`. Compare with its canonical parent under `/private/var`, keeping the final filename unchanged.

## Cause

The source says the SQLite flag refuses a symlink anywhere in the supplied path. INFERRED: a trusted system directory alias can therefore trigger the same no-follow rejection intended to guard an unsafe final database path.

## Workaround

Resolve a trusted parent directory before joining the database filename, and retain checks on the final database and its sidecars, as in the patch. Canonicalization and separate checks do not by themselves prevent a concurrent path swap; use stronger anchored operations when the threat model requires them.

## Sources

- [goat-si/goat@7816410784](https://github.com/goat-si/goat/commit/781641078494d7fefb2ecd54d08c36f8a0d83c65)
- [goat-si/goat: crates/goat2-host/src/gateway/store.rs](https://github.com/goat-si/goat/blob/781641078494d7fefb2ecd54d08c36f8a0d83c65/crates/goat2-host/src/gateway/store.rs#L540-L572)
- [goat-si/goat: crates/goat2-host/src/gateway/store.rs](https://github.com/goat-si/goat/blob/781641078494d7fefb2ecd54d08c36f8a0d83c65/crates/goat2-host/src/gateway/store.rs#L597-L601)
