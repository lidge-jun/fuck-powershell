---
title: "A Rust append handle cannot truncate a file on Windows"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "rust append handle cannot truncate"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#append-handle-no-truncate-access">append-handle-no-truncate-access</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, win32 api, rust</span></div><div class="row"><span class="k">Fails as</span><span class="v">ACCESS DENIED</span></div><div class="row"><span class="k">Mechanism</span><span class="v">append handle no truncate access</span></div></div>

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

## Refs

- <https://github.com/goat-si/goat/commit/4150381f75c1e379f85339681ffa891b25602f5e>
- <https://github.com/goat-si/goat/blob/4150381f75c1e379f85339681ffa891b25602f5e/crates/goat2-host/src/cua/audit_log.rs#L346-L365>
- <https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-setendoffile>
