---
title: "GNU tar can interpret a Windows drive colon as a remote archive"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "gnu tar windows drive colon"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#tar-drive-colon">tar-drive-colon</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">TAR EXTRACTION FAILED</span></div><div class="row"><span class="k">Mechanism</span><span class="v">tar drive colon</span></div></div>

## Symptom

OBSERVED: the commit reports the Windows native build broke with GNU tar earlier on PATH, and reports a local reproduction with Git usr/bin first. It does not record the error text.

## Repro

With Git for Windows installed, select its GNU tar explicitly and run `tar -xf C:\temp\sample.tar -C C:\temp\out` against an existing archive and directory. Compare Windows System32 tar. This sketch has not been independently run; behavior depends on the tar build.

## Cause

The commit attributes the failure to GNU tar treating `C:` as a remote host rather than part of a local archive path.

## Workaround

Select the System32 tar executable explicitly, as the source does. If using GNU tar, check support for `--force-local` and verify the intended archive is read.

GOAT's release workflow separately reports that tsdown's cross-target Node download runs GNU tar on a Windows drive-letter path, which tar reads as a remote host; it builds with the runner's own Node instead. The comment records no error output or independent reproduction.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Refs

- <https://github.com/LilMGenius/show-me-the-env/commit/951567206e9b4378e529b914d98c5ce1db8cca7d>
- <https://github.com/LilMGenius/show-me-the-env/blob/951567206e9b4378e529b914d98c5ce1db8cca7d/scripts/build-native.mjs#L23-L26>
- <https://github.com/LilMGenius/show-me-the-env/blob/951567206e9b4378e529b914d98c5ce1db8cca7d/scripts/build-native.mjs#L94-L100>
- <https://github.com/goat-si/goat/commit/eb8f6f42a5cad1a5d0bc51eaa16cff13a9c69f45>
- <https://github.com/goat-si/goat/blob/eb8f6f42a5cad1a5d0bc51eaa16cff13a9c69f45/.github/workflows/release.yml#L745-L749>
