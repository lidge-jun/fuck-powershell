---
title: "A Windows environment variable may not reach a WSL process"
description: "OBSERVED: The source says environment variables needed by its WSL backend will not cross wsl.exe without WSLENV. The commit adds telemetry variables to a forwarding list; a test checks the generated environment and…"
fp: {"id":"wslenv-cross-boundary-env","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent","ci"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-wslenv-selective-forwarding","label":"wslenv selective forwarding"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/2598ce7a5ab0b25e32e0b67b084a9ec23cd8144f","label":"goat-si/goat@2598ce7a5a"},{"url":"https://github.com/goat-si/goat/blob/2598ce7a5ab0b25e32e0b67b084a9ec23cd8144f/apps/desktop/src/backend/DesktopBackendConfiguration.ts#L92-L120","label":"goat-si/goat: apps/desktop/src/backend/DesktopBackendConfiguration.ts"},{"url":"https://github.com/goat-si/goat/blob/2598ce7a5ab0b25e32e0b67b084a9ec23cd8144f/apps/desktop/src/backend/DesktopBackendConfiguration.test.ts#L998-L1050","label":"goat-si/goat: apps/desktop/src/backend/DesktopBackendConfiguration.test.ts"}],"summary":"OBSERVED: The source says environment variables needed by its WSL backend will not cross wsl.exe without WSLENV. The commit adds telemetry variables to a forwarding list; a test checks the generated environment and…","fixAnchor":"workaround","src":"cases/windows/env-paths/wslenv-cross-boundary-env.md","related":[]}
---

## Symptom

OBSERVED: The source says environment variables needed by its WSL backend will not cross `wsl.exe` without `WSLENV`. The commit adds telemetry variables to a forwarding list; a test checks the generated environment and `WSLENV` entries, not a live WSL launch.

INFERRED: A Linux program launched by Windows can use its defaults because a custom Windows-side configuration variable is missing, despite that variable being set in the launching PowerShell session.

## Repro

With WSL installed and a working default distro, run in PowerShell. The chosen test name must not also be set by Linux startup configuration:

```powershell
$oldList = $env:WSLENV
$oldValue = $env:FPX_CASE_DEMO
try {
    $env:FPX_CASE_DEMO = 'sample'
    $entries = @($oldList -split ':' | Where-Object { $_ -and ($_ -split '/')[0] -ne 'FPX_CASE_DEMO' })
    $env:WSLENV = $entries -join ':'
    wsl.exe -- sh -c 'printenv FPX_CASE_DEMO || echo missing'
    $env:WSLENV = (@($entries) + 'FPX_CASE_DEMO') -join ':'
    wsl.exe -- sh -c 'printenv FPX_CASE_DEMO || echo missing'
} finally {
    $env:WSLENV = $oldList
    $env:FPX_CASE_DEMO = $oldValue
}
```

INFERRED: The first invocation prints `missing` and the second prints `sample`. This tests an ordinary custom variable; WSL also handles some environment and path state specially.

## Cause

Windows-to-WSL interop does not automatically copy every Windows environment variable into Linux. `WSLENV` names the variables to share and can specify direction or value translation. Its own presence on Windows is therefore not evidence that a process is running in WSL.

## Workaround

Preserve existing `WSLENV` entries and append the needed variable names before launching `wsl.exe`. Use unflagged entries for ordinary values; use the documented path, list, and direction flags only when their conversions are intended. Verify at the receiving process, especially when a variable has a pre-existing entry with flags.

## Verification note

No Windows or WSL reproduction was run in this lane. The source and simulated configuration test establish the intended fix; the standalone commands and results are inferred.

## Sources

- [goat-si/goat@2598ce7a5a](https://github.com/goat-si/goat/commit/2598ce7a5ab0b25e32e0b67b084a9ec23cd8144f)
- [goat-si/goat: apps/desktop/src/backend/DesktopBackendConfiguration.ts](https://github.com/goat-si/goat/blob/2598ce7a5ab0b25e32e0b67b084a9ec23cd8144f/apps/desktop/src/backend/DesktopBackendConfiguration.ts#L92-L120)
- [goat-si/goat: apps/desktop/src/backend/DesktopBackendConfiguration.test.ts](https://github.com/goat-si/goat/blob/2598ce7a5ab0b25e32e0b67b084a9ec23cd8144f/apps/desktop/src/backend/DesktopBackendConfiguration.test.ts#L998-L1050)
