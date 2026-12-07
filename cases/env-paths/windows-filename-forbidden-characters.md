---
id: windows-filename-forbidden-characters
title: "A question mark in a generated directory name is rejected by Windows"
category: env-paths
versions: "both"
failure: hard-error
context: [ci, script]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/e246b9d10b22f268fd0b45b0a9900d4519b2bd95
  - https://github.com/lidge-jun/opencodex/blob/e246b9d10b22f268fd0b45b0a9900d4519b2bd95/tests/storage-scanner.test.ts#L169-L176
  - https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file
ontology:
  affects: [env-windows, env-win32-api, runtime-node]
  manifests_as: [error-windows-invalid-filename]
  caused_by: [mechanism-win32-forbidden-filename-characters]
  mitigated_by: [workaround-portable-filename-components]
  related_to: ["case:reserved-dos-device-names"]
---

# A question mark in a generated directory name is rejected by Windows

## Symptom

A fixture or generated path containing `?` can be created on POSIX but fails when the same ordinary path is created through Windows APIs. The OpenCodex fix changes its URI-character fixture from `weird#name?with%percent` to `weird#name+with%percent` before `mkdirSync`.

OBSERVED in the commit: the fixture comment says `?` is illegal on NTFS, and the test was changed to use characters valid across its CI platforms. The commit does not record an error message or a particular Windows run.

## Repro

With Node on Windows, run in a disposable working directory:

```powershell
node -e "require('node:fs').mkdirSync('name?part')"
```

INFERRED from the documented Windows naming rules: the ordinary directory creation fails; the same name is allowed on typical POSIX filesystems. Runtime error text and code may vary.

## Cause

Windows reserves `?` and other characters in ordinary file and directory components; `?` has a wildcard role in Windows naming conventions. This is a character restriction, separate from reserved device stems such as `NUL`.

## Workaround

Choose portable fixture names, or encode arbitrary data into a reversible representation using characters valid in Windows path components. Also handle reserved device names and collisions separately. OpenCodex replaced the question mark with `+` for its test.

## Verification note

The cited diff and Microsoft's naming rules support the restriction. The reproduction was not run on Windows for this draft; the source records a fixture change, not an individual failure trace. `both` describes the corpus PowerShell-version field, not tested PowerShell versions.
