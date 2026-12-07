---
title: "A reader can be denied while a Windows file is being replaced"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "read sharing violation during replace"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#mandatory-file-locking">mandatory-file-locking</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, win32 api</span></div><div class="row"><span class="k">Fails as</span><span class="v">ACCESS DENIED</span></div><div class="row"><span class="k">Mechanism</span><span class="v">mandatory file locking</span></div></div>

## Symptom

A reader opening a state file can fail briefly even when the application uses replacement to publish updates. OBSERVED: the later GOAT Windows test source reports a hosted-runner probe in which a write-capable handle opened without sharing caused Go's read open to return `ERROR_SHARING_VIOLATION`; a delete-pending target returned `ERROR_ACCESS_DENIED`. Its tests simulate those states and retry the read. The delete-pending test does not perform a concurrent replace; it marks the old file for deletion, closes its last handle after the refused read, and creates a new file at the path.

The earlier test expected a read-only exclusive handle to refuse Go's read; the later runner probe says that particular setup did not do so there. The write-capable handle below follows the later setup.

## Repro

INFERRED standalone sketch on Windows PowerShell; it works in a new temporary folder:

```powershell
$dir = New-Item -ItemType Directory -Path (Join-Path $env:TEMP ("fpx-share-" + [guid]::NewGuid().ToString("N")))
$f = Join-Path $dir 'state.txt'
[IO.File]::WriteAllText($f, 'old')
$h = [IO.File]::Open($f, 'Open', 'ReadWrite', 'None')
try {
    try { [IO.File]::ReadAllText($f) }
    catch { $_.Exception.Message }
} finally { $h.Dispose() }
[IO.File]::ReadAllText($f)
Remove-Item -LiteralPath $dir -Recurse
```

The first read is expected to fail due to incompatible sharing; after the handle closes, the second should read `old`. This isolates sharing denial, not an actual replacement. The cited GOAT test separately simulates the delete-pending window.

## Cause

Windows checks the desired access and sharing modes of open handles. An incompatible existing handle can refuse a new read open. A file marked for deletion but still held open is another state that the cited runner probe reports as denying a read. INFERRED: a reader that assumes a replacement always leaves an immediately readable old or new pathname can encounter these transient states. A read-only destination attribute is a separate cause of a failed writer replacement.

## Workaround

Where concurrent updates are expected, retry known transient read-open failures with bounded backoff, then return the original error if the budget expires. Keep missing-file behavior explicit and preserve permanent permission errors; `ERROR_ACCESS_DENIED` alone does not establish that a failure is transient. The GOAT implementation excludes missing files from retries and bounds the sum of waits.

## Verification note

No Windows reproduction was run in this drafting lane. The standalone PowerShell sketch is inferred; the cited source reports a hosted Windows runner probe and includes tests that simulate the two handle states.

## Refs

- <https://github.com/goat-si/goat/commit/8aa49eb41521fb274aa8a80a00603e20325ac5bf>
- <https://github.com/goat-si/goat/blob/8aa49eb41521fb274aa8a80a00603e20325ac5bf/apps/pen/internal/state/readretry_windows_test.go#L62-L103>
- <https://github.com/goat-si/goat/commit/baf9e23893ef2ecf7673c60783a757500991994e>
- <https://github.com/goat-si/goat/blob/baf9e23893ef2ecf7673c60783a757500991994e/apps/pen/internal/state/readretry_windows_test.go#L64-L67>
- <https://github.com/goat-si/goat/blob/baf9e23893ef2ecf7673c60783a757500991994e/apps/pen/internal/state/readretry_windows_test.go#L86-L152>
- <https://github.com/goat-si/goat/blob/baf9e23893ef2ecf7673c60783a757500991994e/apps/pen/internal/state/retry.go#L14-L46>
- <https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-createfilew>
