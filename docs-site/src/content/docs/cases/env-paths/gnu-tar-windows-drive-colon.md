---
title: "GNU tar can interpret a Windows drive colon as a remote archive"
description: "OBSERVED: the commit reports the Windows native build broke with GNU tar earlier on PATH, and reports a local reproduction with Git usr/bin first. It does not record the error text."
fp: {"id":"gnu-tar-windows-drive-colon","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[{"id":"error-tar-extraction-failed","label":"tar extraction failed"}],"mechanisms":[{"id":"mechanism-tar-drive-colon","label":"tar drive colon"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/show-me-the-env/commit/951567206e9b4378e529b914d98c5ce1db8cca7d","label":"LilMGenius/show-me-the-env@951567206e"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/951567206e9b4378e529b914d98c5ce1db8cca7d/scripts/build-native.mjs#L23-L26","label":"LilMGenius/show-me-the-env: scripts/build-native.mjs"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/951567206e9b4378e529b914d98c5ce1db8cca7d/scripts/build-native.mjs#L94-L100","label":"LilMGenius/show-me-the-env: scripts/build-native.mjs"},{"url":"https://github.com/goat-si/goat/commit/eb8f6f42a5cad1a5d0bc51eaa16cff13a9c69f45","label":"goat-si/goat@eb8f6f42a5"},{"url":"https://github.com/goat-si/goat/blob/eb8f6f42a5cad1a5d0bc51eaa16cff13a9c69f45/.github/workflows/release.yml#L745-L749","label":"goat-si/goat: .github/workflows/release.yml"}],"summary":"OBSERVED: the commit reports the Windows native build broke with GNU tar earlier on PATH, and reports a local reproduction with Git usr/bin first. It does not record the error text.","fixAnchor":"workaround","src":"cases/windows/env-paths/gnu-tar-windows-drive-colon.md","related":[]}
---

## Symptom

OBSERVED: the commit reports the Windows native build broke with GNU tar earlier on PATH, and reports a local reproduction with Git usr/bin first. It does not record the error text.

## Repro

With Git for Windows installed, in PowerShell (everything happens in a new temporary folder):

```powershell
$d = New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-tar-" + [guid]::NewGuid().ToString("N")))
Set-Content -LiteralPath (Join-Path $d 'hello.txt') -Value 'hello'
& "$env:SystemRoot\System32\tar.exe" -cf (Join-Path $d 'sample.tar') -C $d hello.txt
$gnuOut = New-Item -ItemType Directory (Join-Path $d 'gnu-out')
$bsdOut = New-Item -ItemType Directory (Join-Path $d 'bsd-out')
& "$env:ProgramFiles\Git\usr\bin\tar.exe" -xf (Join-Path $d 'sample.tar') -C $gnuOut   # GNU tar
& "$env:SystemRoot\System32\tar.exe" -xf (Join-Path $d 'sample.tar') -C $bsdOut       # bsdtar control
Get-ChildItem $gnuOut, $bsdOut
Remove-Item -LiteralPath $d -Recurse
```

The GNU tar call is expected to treat `C:` in the archive path as a remote host; the System32 bsdtar control extracts normally. This sketch has not been independently run; behavior depends on the tar build (GNU tar accepts `--force-local` to disable the host interpretation).

## Cause

The commit attributes the failure to GNU tar treating `C:` as a remote host rather than part of a local archive path.

## Workaround

Select the System32 tar executable explicitly, as the source does. If using GNU tar, check support for `--force-local` and verify the intended archive is read.

GOAT's release workflow separately reports that tsdown's cross-target Node download runs GNU tar on a Windows drive-letter path, which tar reads as a remote host; it builds with the runner's own Node instead. The comment records no error output or independent reproduction.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Sources

- [LilMGenius/show-me-the-env@951567206e](https://github.com/LilMGenius/show-me-the-env/commit/951567206e9b4378e529b914d98c5ce1db8cca7d)
- [LilMGenius/show-me-the-env: scripts/build-native.mjs](https://github.com/LilMGenius/show-me-the-env/blob/951567206e9b4378e529b914d98c5ce1db8cca7d/scripts/build-native.mjs#L23-L26)
- [LilMGenius/show-me-the-env: scripts/build-native.mjs](https://github.com/LilMGenius/show-me-the-env/blob/951567206e9b4378e529b914d98c5ce1db8cca7d/scripts/build-native.mjs#L94-L100)
- [goat-si/goat@eb8f6f42a5](https://github.com/goat-si/goat/commit/eb8f6f42a5cad1a5d0bc51eaa16cff13a9c69f45)
- [goat-si/goat: .github/workflows/release.yml](https://github.com/goat-si/goat/blob/eb8f6f42a5cad1a5d0bc51eaa16cff13a9c69f45/.github/workflows/release.yml#L745-L749)
