---
title: "fsyncSync on a handle opened with 'r' throws EPERM on Windows, so a durable write that reopens read-only to flush fails only there"
description: "A write-then-flush routine that is correct on Linux and macOS dies on Windows at the flush:"
fp: {"id":"fsync-readonly-handle-eperm","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"},{"id":"runtime-bun","label":"bun"},{"id":"runtime-rust","label":"rust"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[],"failsAs":[{"id":"error-eperm","label":"eperm"}],"mechanisms":[{"id":"mechanism-flush-needs-write-access","label":"flush needs write access"}],"fixes":[{"id":"workaround-fsync-on-rdwr-handle","label":"fsync on rdwr handle"},{"id":"workaround-folder-sync-unix-only","label":"folder sync unix only"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/actions/runs/33590540220","label":"github.com/lidge-jun/opencodex/actions/runs/33590540220"},{"url":"https://github.com/lidge-jun/opencodex/blob/dev/tests/codex-transition-state-adoption.test.ts","label":"lidge-jun/opencodex: tests/codex-transition-state-adoption.test.ts"},{"url":"https://github.com/goat-si/goat/pull/4163","label":"goat-si/goat#4163"},{"url":"https://github.com/goat-si/goat/blob/6910655fb7aa181379da62ec4eb57ee8fe1359a0/crates/goat2-host-mesh/src/phones.rs#L1343-L1346","label":"goat-si/goat: crates/goat2-host-mesh/src/phones.rs"},{"url":"https://github.com/goat-si/goat/blob/6910655fb7aa181379da62ec4eb57ee8fe1359a0/crates/goat2-host-core/src/mcp/remote_dispatch.rs#L1356-L1359","label":"goat-si/goat: crates/goat2-host-core/src/mcp/remote_dispatch.rs"},{"url":"https://github.com/goat-si/goat/blob/3f3cf2e6824cd13c7ad86d451720dd2c6bdd890c/docs/design/windows-landmine-audit.md#L93","label":"goat-si/goat: docs/design/windows-landmine-audit.md"},{"url":"https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-flushfilebuffers","label":"learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-flushfilebuffers"}],"summary":"A write-then-flush routine that is correct on Linux and macOS dies on Windows at the flush:","fixAnchor":"workaround","src":"cases/windows/env-paths/fsync-readonly-handle-eperm.md","related":[{"id":"tcc-orphan-becomes-responsible-process","category":"processes","title":"a macOS child whose parent exits loses the parent's privacy grants and prompts or is denied on its own","os":["macos"]},{"id":"tcc-grant-follows-binary-path","category":"permissions","title":"a macOS privacy grant belongs to the binary's path, so an update that renames the folder prompts again and blocks","os":["macos"]},{"id":"readonly-destination-blocks-atomic-replace","category":"env-paths","title":"A read-only destination can block an atomic replacement on Windows","os":["windows"]},{"id":"windowsapps-alias-eperm","category":"env-paths","title":"a WindowsApps alias on PATH spawns EPERM while passing every readability and reparse-point probe","os":["windows"]},{"id":"file-symlink-needs-privilege","category":"env-paths","title":"Creating a Windows file symlink can require a privilege or Developer Mode","os":["windows"]}]}
---

## Symptom

A write-then-flush routine that is correct on Linux and macOS dies on Windows at the flush:

```
error: EPERM: operation not permitted, fsync
    at fsyncRegularFile (src/lib/service-secrets.ts:70)
    at writeTokenBackup (src/lib/service-secrets.ts:81)
```

The file is fully written. Nothing is locked. The same code has run for months on POSIX
runners. Every caller of the routine — token backup, replace, restore, and a child process
that calls it on startup — fails identically, which reads like a permissions problem on the
directory until you look at the flags.

## Repro

```js
import { closeSync, fsyncSync, openSync, writeFileSync } from "node:fs";
writeFileSync("probe", "x");
const fd = openSync("probe", "r");
fsyncSync(fd);      // Linux/macOS: fine. Windows: EPERM
closeSync(fd);
```

```powershell
PS> node repro.mjs
node:fs:...  Error: EPERM: operation not permitted, fsync
```

Open with `"r+"` and the same call succeeds.

## Cause

`fsync` on Windows is `FlushFileBuffers`, and `FlushFileBuffers` requires a handle with
`GENERIC_WRITE` access. A handle opened for reading only does not have it, so the kernel
refuses with `ERROR_ACCESS_DENIED`, which libuv maps to `EPERM`.

POSIX `fsync(2)` has no such rule: any descriptor for the file will do, because the flush is
about the file's dirty pages, not the descriptor's mode. That asymmetry is why "open read-only,
fsync, close" is a common idiom in code that separates the write from the durability step —
the write helper closes its own descriptor, and a later step reopens the path just to flush.

## Workaround

Open the flush handle with write access:

```ts
function fsyncRegularFile(path: string): void {
  const fd = openSync(path, "r+");   // not "r"
  try { fsyncSync(fd); } finally { closeSync(fd); }
}
```

`"r+"` fails if the file does not exist, which is the right behaviour for a flush of something
you just wrote. If the file may be read-only on disk, `O_RDWR` will fail too; in that case
flush through the descriptor the write used before closing it, which is also cheaper.

Pin it with a test that spies on `openSync` and asserts no `"r"` reaches the flush path; the
contract is invisible on POSIX otherwise. Directory handles are a separate story — Windows
cannot fsync them at all, and that path should be best-effort.

## Rust: syncing the folder after a rename (GOAT 2, 2026-12-07)

This is the directory half of the case, in Rust. POSIX atomic writers end with
`File::open(dir)?.sync_all()` so that the rename itself is durable. On Windows that
statement returns ERROR_ACCESS_DENIED (os error 5) after the rename has already
landed, so the caller reports a failed write that actually succeeded. `sync_all` is
`FlushFileBuffers`, which needs a handle with GENERIC_WRITE, and `File::open` asks
for read access only.

GOAT 2's phone pairing store (`phones::write_atomic`) and UI receipts
(`persist_ui_locked`) did this; 24 other folder syncs in the tree were already
Unix-only or best-effort. A source audit against this corpus found them
(goat-si/goat #4159). PR #4163 (merged as `6910655fb7`) runs the folder sync on Unix
only and adds a ratchet (`windows-readonly-sync`, max 0) that rejects a new unguarded
`File::open(..).sync_all()` outside `cfg(unix)`. On Linux the ratchet failed first (2
hits, `phones.rs:1343` and `remote_dispatch.rs:1355`) and passed after the fix. The GOAT lane reported that this PC1 run failed before the fix and passed after it; that result is not yet in the PR's public record.

```rust
#[cfg(unix)]
std::fs::File::open(dir)?.sync_all()?;      // POSIX: make the rename durable
// Windows: skip it, or make it best-effort and ignore the result
```

## Sources

- [github.com/lidge-jun/opencodex/actions/runs/33590540220](https://github.com/lidge-jun/opencodex/actions/runs/33590540220)
- [lidge-jun/opencodex: tests/codex-transition-state-adoption.test.ts](https://github.com/lidge-jun/opencodex/blob/dev/tests/codex-transition-state-adoption.test.ts)
- [goat-si/goat#4163](https://github.com/goat-si/goat/pull/4163)
- [goat-si/goat: crates/goat2-host-mesh/src/phones.rs](https://github.com/goat-si/goat/blob/6910655fb7aa181379da62ec4eb57ee8fe1359a0/crates/goat2-host-mesh/src/phones.rs#L1343-L1346)
- [goat-si/goat: crates/goat2-host-core/src/mcp/remote_dispatch.rs](https://github.com/goat-si/goat/blob/6910655fb7aa181379da62ec4eb57ee8fe1359a0/crates/goat2-host-core/src/mcp/remote_dispatch.rs#L1356-L1359)
- [goat-si/goat: docs/design/windows-landmine-audit.md](https://github.com/goat-si/goat/blob/3f3cf2e6824cd13c7ad86d451720dd2c6bdd890c/docs/design/windows-landmine-audit.md#L93)
- [learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-flushfilebuffers](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-flushfilebuffers)
