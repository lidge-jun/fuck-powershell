---
title: "A reader can be denied while a Windows file is being replaced"
description: "A reader opening a state file can fail briefly even when the application uses replacement to publish updates. OBSERVED: the later GOAT Windows test source reports a hosted-runner probe in which a write-capable handle…"
fp: {"id":"read-sharing-violation-during-replace","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[],"failsAs":[{"id":"error-access-denied","label":"access denied"}],"mechanisms":[{"id":"mechanism-mandatory-file-locking","label":"mandatory file locking"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/8aa49eb41521fb274aa8a80a00603e20325ac5bf","label":"goat-si/goat@8aa49eb415"},{"url":"https://github.com/goat-si/goat/blob/8aa49eb41521fb274aa8a80a00603e20325ac5bf/apps/pen/internal/state/readretry_windows_test.go#L62-L103","label":"goat-si/goat: apps/pen/internal/state/readretry_windows_test.go"},{"url":"https://github.com/goat-si/goat/commit/baf9e23893ef2ecf7673c60783a757500991994e","label":"goat-si/goat@baf9e23893"},{"url":"https://github.com/goat-si/goat/blob/baf9e23893ef2ecf7673c60783a757500991994e/apps/pen/internal/state/readretry_windows_test.go#L64-L67","label":"goat-si/goat: apps/pen/internal/state/readretry_windows_test.go"},{"url":"https://github.com/goat-si/goat/blob/baf9e23893ef2ecf7673c60783a757500991994e/apps/pen/internal/state/readretry_windows_test.go#L86-L152","label":"goat-si/goat: apps/pen/internal/state/readretry_windows_test.go"},{"url":"https://github.com/goat-si/goat/blob/baf9e23893ef2ecf7673c60783a757500991994e/apps/pen/internal/state/retry.go#L14-L46","label":"goat-si/goat: apps/pen/internal/state/retry.go"},{"url":"https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-createfilew","label":"learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-createfilew"}],"summary":"A reader opening a state file can fail briefly even when the application uses replacement to publish updates. OBSERVED: the later GOAT Windows test source reports a hosted-runner probe in which a write-capable handle…","fixAnchor":"workaround","src":"cases/windows/env-paths/read-sharing-violation-during-replace.md","related":[{"id":"cwd-locked-cannot-unlink","category":"env-paths","title":"A test that chdir()s into a temp dir and deletes it cannot exist on Windows: the process's own cwd is locked","os":["windows"]},{"id":"killed-run-contaminates-next-run","category":"ci-agents","title":"kill -9 on a wedged Windows test run leaves a held fixture directory; the next run reports 22 failures in a file that is green on a clean tree","os":["windows"]},{"id":"unlink-while-open-ebusy","category":"env-paths","title":"npm update fails with EBUSY because your server exited hours ago but its child process still holds the file","os":["windows"]},{"id":"async-child-holds-dir-after-stop","category":"env-paths","title":"rmSync hits EPERM right after a clean server.stop() because a fire-and-forget icacls.exe still holds the directory","os":["windows"]},{"id":"atomic-rename-loses-to-scanner","category":"env-paths","title":"your atomic write fails intermittently on Windows because antivirus opened the file you are replacing, milliseconds ago","os":["windows"]}]}
---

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

## Sources

- [goat-si/goat@8aa49eb415](https://github.com/goat-si/goat/commit/8aa49eb41521fb274aa8a80a00603e20325ac5bf)
- [goat-si/goat: apps/pen/internal/state/readretry_windows_test.go](https://github.com/goat-si/goat/blob/8aa49eb41521fb274aa8a80a00603e20325ac5bf/apps/pen/internal/state/readretry_windows_test.go#L62-L103)
- [goat-si/goat@baf9e23893](https://github.com/goat-si/goat/commit/baf9e23893ef2ecf7673c60783a757500991994e)
- [goat-si/goat: apps/pen/internal/state/readretry_windows_test.go](https://github.com/goat-si/goat/blob/baf9e23893ef2ecf7673c60783a757500991994e/apps/pen/internal/state/readretry_windows_test.go#L64-L67)
- [goat-si/goat: apps/pen/internal/state/readretry_windows_test.go](https://github.com/goat-si/goat/blob/baf9e23893ef2ecf7673c60783a757500991994e/apps/pen/internal/state/readretry_windows_test.go#L86-L152)
- [goat-si/goat: apps/pen/internal/state/retry.go](https://github.com/goat-si/goat/blob/baf9e23893ef2ecf7673c60783a757500991994e/apps/pen/internal/state/retry.go#L14-L46)
- [learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-createfilew](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-createfilew)
