---
title: "A question mark in a generated directory name is rejected by Windows"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "windows filename forbidden characters"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">ci</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#win32-forbidden-filename-characters">win32-forbidden-filename-characters</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, win32 api, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">WINDOWS INVALID FILENAME</span></div><div class="row"><span class="k">Mechanism</span><span class="v">win32 forbidden filename characters</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">portable filename components</span></span></div></div>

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

## Refs

- <https://github.com/lidge-jun/opencodex/commit/e246b9d10b22f268fd0b45b0a9900d4519b2bd95>
- <https://github.com/lidge-jun/opencodex/blob/e246b9d10b22f268fd0b45b0a9900d4519b2bd95/tests/storage-scanner.test.ts#L169-L176>
- <https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file>
