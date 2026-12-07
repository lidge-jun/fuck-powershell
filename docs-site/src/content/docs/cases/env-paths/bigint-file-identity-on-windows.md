---
title: "Bun's numeric Windows file IDs can round together and pass a replacement check"
description: "A TOCTOU guard checks that a file still has the same identity between a pre-open check and opening SQLite. On Bun 1.4.0 for Windows, the replacement test failed intermittently: a different regular file at the path…"
fp: {"id":"bigint-file-identity-on-windows","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["ci","script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"runtime-bun","label":"bun"},{"id":"env-windows","label":"windows"},{"id":"env-actions-runner","label":"actions runner"}],"invokes":[],"failsAs":[{"id":"error-assertion-mismatch","label":"assertion mismatch"}],"mechanisms":[{"id":"mechanism-win32-file-id-number-rounding","label":"win32 file id number rounding"}],"fixes":[{"id":"workaround-bigint-file-identity","label":"bigint file identity"}],"unsafe":[{"id":"workaround-use-birthtime-file-identity","label":"use birthtime file identity"}],"refs":[{"url":"https://github.com/lidge-jun/opencodex/pull/5656","label":"lidge-jun/opencodex#5656"},{"url":"https://github.com/lidge-jun/opencodex/commit/4a5b0c697ad07c98d99285efe41b179beba35c2a","label":"lidge-jun/opencodex@4a5b0c697a"},{"url":"https://github.com/lidge-jun/opencodex/commit/ade27f4ebdf30466878eee3234ee15d57e4b39a6","label":"lidge-jun/opencodex@ade27f4ebd"}],"summary":"A TOCTOU guard checks that a file still has the same identity between a pre-open check and opening SQLite. On Bun 1.4.0 for Windows, the replacement test failed intermittently: a different regular file at the path…","fixAnchor":"workaround","src":"cases/windows/env-paths/bigint-file-identity-on-windows.md","related":[{"id":"killed-child-null-signal","category":"exit-codes","title":"a killed Bun child reports no signal on Windows, so a SIGKILL assertion fails","os":["windows"]},{"id":"ntfs-atime-disabled-by-default","category":"env-paths","title":"A test that proves 'the file was read' by watching atime move cannot see the read on Windows: NTFS last-access updates are disabled by default","os":["windows"]},{"id":"test-path-finds-distro-tool","category":"ci-agents","title":"a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux","os":["linux"]},{"id":"windows-fast-pid-reuse","category":"ci-agents","title":"an exited child's PID can be reused before a Windows recovery test probes it","os":["windows"]},{"id":"windows-socket-reset-discards-replies","category":"streams","title":"Closing a Windows Unix socket with unread input can discard replies","os":["windows"]}]}
---

## Symptom

A TOCTOU guard checks that a file still has the same identity between a
pre-open check and opening SQLite. On Bun 1.4.0 for Windows, the replacement
test failed intermittently: a different regular file at the path passed the
identity comparison.

The affected test was
`codex-log-guard-maintenance-coderabbit`:
`rejects a regular-file replacement between the pre-open check and SQLite open`
(windows-latest job 107059048170).

## Repro

Read a file's `dev` and `ino` with ordinary numeric stats, replace the file at
the same path, then compare the second numeric `dev` and `ino` to the first.
On Bun 1.4.0/Windows, distinct 64-bit file IDs can round to the same JavaScript
number, so the comparison can report an identity match. The CI replacement test
observed this intermittently.

## Cause

Ordinary Bun 1.4.0 stats expose Windows `dev` and `ino` as JavaScript numbers.
JavaScript numbers cannot exactly represent every 64-bit integer, so distinct
Windows file IDs can round to the same value and make an identity comparison
pass for a replacement.

NTFS tunneling can also preserve a name's creation time after that name is
deleted and recreated. `birthtime` therefore does not provide a reliable
replacement identity either.

PR #5656 switches the guard to `lstatSync(path, { bigint: true })` and fails
closed if `dev` or `ino` is missing, null, or zero.

## Workaround

Read identity fields as `bigint` and reject unknown identity values before
opening the file:

```ts
const info = lstatSync(path, { bigint: true });
if (info.dev == null || info.ino == null || info.dev === 0n || info.ino === 0n) {
  throw new Error("unknown file identity");
}
```

Do not substitute `birthtime` as identity. NTFS tunneling can retain that time
when a name is recreated, so the replacement may appear to be the original.

## Sources

- [lidge-jun/opencodex#5656](https://github.com/lidge-jun/opencodex/pull/5656)
- [lidge-jun/opencodex@4a5b0c697a](https://github.com/lidge-jun/opencodex/commit/4a5b0c697ad07c98d99285efe41b179beba35c2a)
- [lidge-jun/opencodex@ade27f4ebd](https://github.com/lidge-jun/opencodex/commit/ade27f4ebdf30466878eee3234ee15d57e4b39a6)
