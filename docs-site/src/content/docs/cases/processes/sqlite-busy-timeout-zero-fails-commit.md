---
title: "busy_timeout = 0 also governs COMMIT, so a fail-fast SQLite lock reports a won claim as lost after its side effects ran"
description: "A SQLite database is used as a cross-process mutex: PRAGMA busytimeout = 0; BEGIN IMMEDIATE so that a second claimant fails at once. Two processes race. The expected exit codes are [0, 1] (one winner, one loser).…"
fp: {"id":"sqlite-busy-timeout-zero-fails-commit","category":"processes","os":["macos","linux"],"versions":null,"applies":{},"appliesSummary":"macos · linux","verifiedOn":["macos 27.2 arm64 · first-party probe 2026-12-07","macos version-unrecorded · lidge-jun/opencodex#9408","linux not-observed · SQLite's unix VFS uses the same rollback-journal lock ladder; no Linux failure recorded"],"failure":"misleading-error","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"env-linux","label":"linux"},{"id":"runtime-bun","label":"bun"},{"id":"runtime-python","label":"python"}],"invokes":[],"failsAs":[{"id":"error-sqlite-busy","label":"sqlite busy"}],"mechanisms":[{"id":"mechanism-sqlite-commit-needs-exclusive","label":"sqlite commit needs exclusive"}],"fixes":[{"id":"workaround-sqlite-raise-busy-timeout-after-begin","label":"sqlite raise busy timeout after begin"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/pull/9408","label":"lidge-jun/opencodex#9408"},{"url":"https://github.com/lidge-jun/opencodex/commit/a0a3a59d7c62070f1eb87e09d3fac211bce18e78","label":"lidge-jun/opencodex@a0a3a59d7c"},{"url":"https://github.com/lidge-jun/opencodex/blob/a0a3a59d7c62070f1eb87e09d3fac211bce18e78/src/config/mutation-lock.ts","label":"lidge-jun/opencodex: src/config/mutation-lock.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/a0a3a59d7c62070f1eb87e09d3fac211bce18e78/tests/config/config-mutation-lock.test.ts","label":"lidge-jun/opencodex: tests/config/config-mutation-lock.test.ts"},{"url":"https://www.sqlite.org/lockingv3.html","label":"www.sqlite.org/lockingv3.html"},{"url":"https://www.sqlite.org/c3ref/busy_timeout.html","label":"www.sqlite.org/c3ref/busy_timeout.html"}],"summary":"A SQLite database is used as a cross-process mutex: PRAGMA busytimeout = 0; BEGIN IMMEDIATE so that a second claimant fails at once. Two processes race. The expected exit codes are [0, 1] (one winner, one loser).…","fixAnchor":"workaround","src":"cases/cross-platform/processes/sqlite-busy-timeout-zero-fails-commit.md","related":[]}
---

## Symptom

A SQLite database is used as a cross-process mutex: `PRAGMA busy_timeout = 0; BEGIN IMMEDIATE`
so that a second claimant fails at once. Two processes race. The expected exit codes are
`[0, 1]` (one winner, one loser). Occasionally both fail: `[1, 1]`. The winner's error is
`SQLITE_BUSY` / `database is locked`, raised by `COMMIT`, after the guarded work had already
run and written its files.

OBSERVED: OpenCodex's `tests/clients/link-retirement.test.ts` failed this way on a macOS shard
of full-matrix CI run 47802784680 while every Ubuntu shard passed. PR #9408 reports a scratch
harness that hit `[1, 1]` in 2 of 360 runs under parallel load before the fix and 0 of 360
after it.

## Repro

Verified 2026-12-07 on macOS 27.2 arm64 with Python's `sqlite3` (SQLite 3.53.4), default
rollback journal. A second process holds a SHARED lock for 250 ms, the way a losing
claimant's `BEGIN IMMEDIATE` probe or a plain reader does:

```python
import sqlite3, subprocess, sys, os, time
db, ready = "lock.sqlite", "ready"
reader = """
import sqlite3, sys, time
c = sqlite3.connect(sys.argv[1], isolation_level=None, timeout=0)
c.execute("BEGIN"); c.execute("SELECT count(*) FROM sqlite_master").fetchone()
open(sys.argv[2], "w").write("shared"); time.sleep(0.25); c.execute("COMMIT")
"""
def run(commit_wait_ms):
    for p in (db, ready):
        if os.path.exists(p): os.remove(p)
    w = sqlite3.connect(db, isolation_level=None, timeout=0)
    w.execute("PRAGMA busy_timeout = 0"); w.execute("BEGIN IMMEDIATE")   # fail-fast acquisition
    if commit_wait_ms: w.execute(f"PRAGMA busy_timeout = {commit_wait_ms}")
    w.execute("CREATE TABLE IF NOT EXISTS gen(v INTEGER)"); w.execute("INSERT INTO gen VALUES (0)")
    r = subprocess.Popen([sys.executable, "-c", reader, db, ready])
    while not os.path.exists(ready): time.sleep(0.005)
    try: w.execute("COMMIT"); return "COMMIT ok"
    finally: r.wait()
print(run(0))      # sqlite3.OperationalError: database is locked
print(run(2000))   # COMMIT ok
```

Output on the probe host: `busy_timeout=0` -> `COMMIT failed: database is locked`;
`busy_timeout=2000` set after `BEGIN IMMEDIATE` -> `COMMIT ok`.

## Cause

`busy_timeout` is a per-connection setting that applies to every lock the connection waits
for, not only to the one the developer had in mind. `BEGIN IMMEDIATE` takes a RESERVED lock,
which coexists with SHARED locks held by readers. In rollback-journal mode, `COMMIT` must
escalate through PENDING to EXCLUSIVE, and EXCLUSIVE cannot be granted while any other
connection still holds SHARED. With a zero timeout the escalation does not wait for those
readers to finish: `COMMIT` returns `SQLITE_BUSY` immediately.

The trap is that the readers are often the competitors themselves. A losing claimant's
`BEGIN IMMEDIATE` briefly reads the file before it is refused, so the very race the lock
is meant to arbitrate supplies the SHARED lock that sinks the winner's `COMMIT`. Because the
guarded work runs between `BEGIN` and `COMMIT`, its side effects are already applied when
the error arrives; the caller then reports failure for work that happened. A commit that
writes nothing to the database may not need EXCLUSIVE, which is why the failure appeared on
first acquisition (when a generation table is written) and only under load.

## Workaround

- Keep `busy_timeout = 0` for acquisition, then raise it once the RESERVED lock is held:
  `PRAGMA busy_timeout = 0; BEGIN IMMEDIATE`, then `PRAGMA busy_timeout = 2000` before any
  write and `COMMIT`. No other writer can enter while this connection holds RESERVED, and
  the PENDING lock taken by `COMMIT` stops new readers, so the wait is bounded by reads
  already in flight (the fix in PR #9408, `src/config/mutation-lock.ts`).
- Test the winner path with a concurrent reader that holds SHARED across the winner's
  `COMMIT` (the regression test added in the same PR), not only with two writers.
- Treat `SQLITE_BUSY` from `COMMIT` as "the transaction is still open", never as "the
  lock was lost": the guarded work may already have run.

## Sources

- [lidge-jun/opencodex#9408](https://github.com/lidge-jun/opencodex/pull/9408)
- [lidge-jun/opencodex@a0a3a59d7c](https://github.com/lidge-jun/opencodex/commit/a0a3a59d7c62070f1eb87e09d3fac211bce18e78)
- [lidge-jun/opencodex: src/config/mutation-lock.ts](https://github.com/lidge-jun/opencodex/blob/a0a3a59d7c62070f1eb87e09d3fac211bce18e78/src/config/mutation-lock.ts)
- [lidge-jun/opencodex: tests/config/config-mutation-lock.test.ts](https://github.com/lidge-jun/opencodex/blob/a0a3a59d7c62070f1eb87e09d3fac211bce18e78/tests/config/config-mutation-lock.test.ts)
- [www.sqlite.org/lockingv3.html](https://www.sqlite.org/lockingv3.html)
- [www.sqlite.org/c3ref/busy_timeout.html](https://www.sqlite.org/c3ref/busy_timeout.html)
