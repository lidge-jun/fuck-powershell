---
title: "Read-only SQLite WAL access can fail when shared memory is absent"
description: "OBSERVED: on macOS 26, an idle WAL-mode Codex database without -wal or -shm returned SQLITECANTOPEN (14) on a mode=ro query; the application reported a generic preflight refusal. The same issue reports that a live…"
fp: {"id":"sqlite-wal-readonly-missing-shm","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 26 · lidge-jun/opencodex#4943"],"failure":"misleading-error","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-sqlite-preflight-refusal","label":"sqlite preflight refusal"}],"mechanisms":[{"id":"mechanism-sqlite-wal-missing-shm","label":"sqlite wal missing shm"}],"fixes":[{"id":"workaround-sqlite-wal-writer-sidecars","label":"sqlite wal writer sidecars"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/4943","label":"lidge-jun/opencodex#4943"},{"url":"https://github.com/lidge-jun/opencodex/issues/4904","label":"lidge-jun/opencodex#4904"},{"url":"https://github.com/lidge-jun/opencodex/commit/384253a7d651d109bbcd1965b78206eba3132145","label":"lidge-jun/opencodex@384253a7d6"}],"summary":"OBSERVED: on macOS 26, an idle WAL-mode Codex database without -wal or -shm returned SQLITECANTOPEN (14) on a mode=ro query; the application reported a generic preflight refusal. The same issue reports that a live…","fixAnchor":"workaround","src":"cases/macos/env-paths/sqlite-wal-readonly-missing-shm.md","related":[]}
---

## Symptom

OBSERVED: on macOS 26, an idle WAL-mode Codex database without `-wal` or `-shm` returned `SQLITE_CANTOPEN` (14) on a `mode=ro` query; the application reported a generic preflight refusal. The same issue reports that a live read-write connection allowed the sync to complete.

## Repro

The report's reproduction closes the application cleanly, verifies the idle database has no sidecars, then compares a read-only query such as `sqlite3 "file:$HOME/.codex/state_5.sqlite?mode=ro" "SELECT COUNT(*) FROM threads"` with an immutable read. This lane did not run it. Do not delete WAL files from a real database: they can contain committed data.

## Cause

INFERRED from the report: the read-only connection could not initialize or access the WAL shared-memory state in that environment. A catch-all then converted the SQLite failure into a generic application error. Other permission and SQLite configurations can behave differently.

## Workaround

When permitted, keep a read-write connection open so SQLite can create required sidecars, or report the underlying error for diagnosis. The later fix guarded the first read as well as the open, allowing a targeted immutable fallback only on the classified open failure when both sidecars are absent. Use an immutable read only when the database is truly immutable for the connection lifetime, since ignoring concurrent changes can yield stale or inconsistent results; checking sidecars alone does not prevent a writer starting concurrently.

## Sources

- [lidge-jun/opencodex#4943](https://github.com/lidge-jun/opencodex/issues/4943)
- [lidge-jun/opencodex#4904](https://github.com/lidge-jun/opencodex/issues/4904)
- [lidge-jun/opencodex@384253a7d6](https://github.com/lidge-jun/opencodex/commit/384253a7d651d109bbcd1965b78206eba3132145)
