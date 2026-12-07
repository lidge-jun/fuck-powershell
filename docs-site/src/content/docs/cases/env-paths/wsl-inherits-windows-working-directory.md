---
title: "WSL inherits the Windows launcher's working directory"
description: "OBSERVED: a GOAT source comment says that WSL otherwise inherits the Windows-mounted desktop working directory; the change adds --cd ~ to the launcher arguments. The cited change does not record an actual failure or…"
fp: {"id":"wsl-inherits-windows-working-directory","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["interactive","script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-wsl-inherited-working-directory","label":"wsl inherited working directory"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/6ce5f3145e640758aab2486a0795ce6a5feddd49","label":"goat-si/goat@6ce5f3145e"},{"url":"https://github.com/goat-si/goat/blob/6ce5f3145e640758aab2486a0795ce6a5feddd49/apps/desktop/src/backend/DesktopBackendConfiguration.ts#L765-L786","label":"goat-si/goat: apps/desktop/src/backend/DesktopBackendConfiguration.ts"},{"url":"https://learn.microsoft.com/en-us/windows/wsl/basic-commands","label":"learn.microsoft.com/en-us/windows/wsl/basic-commands"}],"summary":"OBSERVED: a GOAT source comment says that WSL otherwise inherits the Windows-mounted desktop working directory; the change adds --cd ~ to the launcher arguments. The cited change does not record an actual failure or…","fixAnchor":"workaround","src":"cases/windows/env-paths/wsl-inherits-windows-working-directory.md","related":[]}
---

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

## Sources

- [goat-si/goat@6ce5f3145e](https://github.com/goat-si/goat/commit/6ce5f3145e640758aab2486a0795ce6a5feddd49)
- [goat-si/goat: apps/desktop/src/backend/DesktopBackendConfiguration.ts](https://github.com/goat-si/goat/blob/6ce5f3145e640758aab2486a0795ce6a5feddd49/apps/desktop/src/backend/DesktopBackendConfiguration.ts#L765-L786)
- [learn.microsoft.com/en-us/windows/wsl/basic-commands](https://learn.microsoft.com/en-us/windows/wsl/basic-commands)
