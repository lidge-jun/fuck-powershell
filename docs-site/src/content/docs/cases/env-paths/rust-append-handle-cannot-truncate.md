---
title: "A Rust append handle cannot truncate a file on Windows"
description: "A logger can append to its file but fails when it tries to shorten it to recover a torn record or roll back a partial write. GOAT's source comment says Windows append(true) omits FILEWRITEDATA and setlen fails with…"
fp: {"id":"rust-append-handle-cannot-truncate","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"},{"id":"runtime-rust","label":"rust"}],"invokes":[],"failsAs":[{"id":"error-access-denied","label":"access denied"}],"mechanisms":[{"id":"mechanism-append-handle-no-truncate-access","label":"append handle no truncate access"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/4150381f75c1e379f85339681ffa891b25602f5e","label":"goat-si/goat@4150381f75"},{"url":"https://github.com/goat-si/goat/blob/4150381f75c1e379f85339681ffa891b25602f5e/crates/goat2-host/src/cua/audit_log.rs#L346-L365","label":"goat-si/goat: crates/goat2-host/src/cua/audit_log.rs"},{"url":"https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-setendoffile","label":"learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-setendoffile"}],"summary":"A logger can append to its file but fails when it tries to shorten it to recover a torn record or roll back a partial write. GOAT's source comment says Windows append(true) omits FILEWRITEDATA and setlen fails with…","fixAnchor":"workaround","src":"cases/windows/env-paths/rust-append-handle-cannot-truncate.md","related":[{"id":"umask-private-file-group-writable","category":"permissions","title":"a permissive umask can leave private files group writable","os":["linux","macos"]},{"id":"read-sharing-violation-during-replace","category":"env-paths","title":"A reader can be denied while a Windows file is being replaced","os":["windows"]},{"id":"versioned-task-action-standard-token","category":"env-paths","title":"a scheduled task whose action names a versioned folder must be rewritten on every update, and a standard-token updater cannot rewrite a task registered elevated","os":["windows"]},{"id":"windows-unix-socket-lstat-eacces","category":"env-paths","title":"A working Windows Unix socket can be listed while lstat denies access","os":["windows"]},{"id":"schtasks-unscoped-logon-trigger","category":"ci-agents","title":"an unscoped logon trigger can make standard-user task registration fail","os":["windows"]}]}
---

## Symptom

A logger can append to its file but fails when it tries to shorten it to recover a torn record or roll back a partial write. GOAT's source comment says Windows `append(true)` omits `FILE_WRITE_DATA` and `set_len` fails with `ERROR_ACCESS_DENIED` during these operations. The comment is source evidence for the behavior; it does not establish an independently observed incident or a specific Windows version.

## Repro

INFERRED standalone sketch, using Rust on Windows. Run in a scratch directory; it overwrites `append-probe.txt`:

```rust
use std::{fs::{self, OpenOptions}, io};

fn main() -> io::Result<()> {
    let path = "append-probe.txt";
    fs::write(path, b"partial record")?;
    let append = OpenOptions::new().read(true).append(true).open(path)?;
    println!("append handle set_len: {:?}", append.set_len(0));
    drop(append);
    let write = OpenOptions::new().read(true).write(true).open(path)?;
    println!("write handle set_len: {:?}", write.set_len(0));
    Ok(())
}
```

The expected contrast is an access-denied error for the append handle and success for the write handle, subject to filesystem permissions. This sketch has not been run on Windows in this lane.

## Cause

GOAT's checked-in comment attributes the failure to the append handle lacking `FILE_WRITE_DATA`. Windows `SetEndOfFile`, used for changing the end of a file, requires that access right. Having append permission does not by itself grant permission to change existing file length.

## Workaround

If the program must truncate as well as append, open the file with write access and seek to the end before each append. GOAT serializes writers under a lock before doing so. All cooperating writers must use the same lock: a separate seek and write does not preserve atomic append semantics in the presence of concurrent writers. Keep read access if recovery needs to inspect the tail.

## Verification note

No Windows reproduction was run in this drafting lane. The cited commit's source comment describes the failure; the standalone sketch and expected control remain to be verified on Windows.

## Sources

- [goat-si/goat@4150381f75](https://github.com/goat-si/goat/commit/4150381f75c1e379f85339681ffa891b25602f5e)
- [goat-si/goat: crates/goat2-host/src/cua/audit_log.rs](https://github.com/goat-si/goat/blob/4150381f75c1e379f85339681ffa891b25602f5e/crates/goat2-host/src/cua/audit_log.rs#L346-L365)
- [learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-setendoffile](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-setendoffile)
