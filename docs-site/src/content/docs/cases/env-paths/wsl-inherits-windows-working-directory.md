---
title: "WSL inherits the Windows launcher's working directory"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "wsl inherits windows working directory"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">interactive</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#wsl-inherited-working-directory">wsl-inherited-working-directory</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">wsl inherited working directory</span></div></div>

## Symptom

OBSERVED: a GOAT source comment says that WSL otherwise inherits the Windows-mounted desktop working directory; the change adds `--cd ~` to the launcher arguments. The cited change does not record an actual failure or output from Windows.

INFERRED: a program launched this way that assumes its current directory is the Linux home can look for relative files in the Windows-mounted directory instead.

## Repro

On Windows with WSL installed and a distro with the launching Windows directory accessible through a drive mount, run in PowerShell:

```powershell
Set-Location $env:USERPROFILE
wsl.exe --exec pwd
wsl.exe --cd '~' --exec pwd
```

Compare the two paths. The first is expected to refer to the launch directory in the distro; the second requests the Linux user's home. The result depends on the distro and mount configuration; the paths can coincide in some setups.

## Cause

The launcher carries the caller's working directory across the Windows-to-WSL boundary when possible. A caller that needs a particular guest directory must choose it explicitly rather than assume the guest starts in its home.

## Workaround

Pass `--cd '~'` to `wsl.exe` when the Linux user's home is intended, as in the cited change. Pass an appropriate explicit directory when launching in a project instead.

## Verification note

The source comment and argument change are historical evidence, not a recorded Windows reproduction. The commands above have not been run on Windows in this lane.

## Refs

- <https://github.com/goat-si/goat/commit/6ce5f3145e640758aab2486a0795ce6a5feddd49>
- <https://github.com/goat-si/goat/blob/6ce5f3145e640758aab2486a0795ce6a5feddd49/apps/desktop/src/backend/DesktopBackendConfiguration.ts#L765-L786>
- <https://learn.microsoft.com/en-us/windows/wsl/basic-commands>
