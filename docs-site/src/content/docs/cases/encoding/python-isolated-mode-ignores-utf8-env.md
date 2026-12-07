---
title: "Python isolated mode ignores the UTF-8 environment override"
description: "OBSERVED: The cited source comment says the Azure CLI launcher's -I implies -E, so PYTHONUTF8 and PYTHONIOENCODING are ignored, and that the ANSI code page loses text it cannot encode. The change invokes a known…"
fp: {"id":"python-isolated-mode-ignores-utf8-env","category":"encoding","os":["windows","macos"],"versions":"both","applies":{},"appliesSummary":"windows · macos","verifiedOn":["macos 26.6.2 arm64 · first-party probe 2026-12-07"],"failure":"silent","context":["script","agent","ci"],"source":"first-party","repro":"historical","affects":[{"id":"runtime-python","label":"python"},{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-python-isolated-ignores-env","label":"python isolated ignores env"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/88f1625225a303d850b5c8b27b0f765bf77f1092","label":"goat-si/goat@88f1625225"},{"url":"https://github.com/goat-si/goat/blob/88f1625225a303d850b5c8b27b0f765bf77f1092/packages/source-control-azure-devops/src/server/AzureDevOpsCli.ts#L385-L405","label":"goat-si/goat: packages/source-control-azure-devops/src/server/AzureDevOpsCli.ts"}],"summary":"OBSERVED: The cited source comment says the Azure CLI launcher's -I implies -E, so PYTHONUTF8 and PYTHONIOENCODING are ignored, and that the ANSI code page loses text it cannot encode. The change invokes a known…","fixAnchor":"workaround","src":"cases/cross-platform/encoding/python-isolated-mode-ignores-utf8-env.md","related":[]}
---

## Symptom

OBSERVED: The cited source comment says the Azure CLI launcher's `-I` implies `-E`, so `PYTHONUTF8` and `PYTHONIOENCODING` are ignored, and that the ANSI code page loses text it cannot encode. The change invokes a known installation's Python with `-X utf8`. The commit does not record a live Windows failure or exact output.

INFERRED: Setting `PYTHONUTF8=1` in the parent can appear to work for ordinary Python launches but not for a launcher using `-I`. On a Windows system whose default is not UTF-8, output may therefore use an unexpected encoding.

OBSERVED: On macOS 26.6.2 arm64, `PYTHONUTF8=1` yielded UTF-8 mode flags `1`, `0`, and `1` for ordinary, isolated, and explicitly UTF-8 isolated Python respectively; actual output encoding still depends on configuration.

## Repro

On Windows with Python 3.11–3.14 installed as `python`, and a configuration where isolated Python does not enable UTF-8 mode by default, run in PowerShell:

```powershell
$old = $env:PYTHONUTF8
try {
    $env:PYTHONUTF8 = '1'
    python -c "import sys; print(sys.flags.utf8_mode)"
    python -I -c "import sys; print(sys.flags.utf8_mode)"
    python -X utf8 -I -c "import sys; print(sys.flags.utf8_mode)"
} finally {
    $env:PYTHONUTF8 = $old
}
```

INFERRED: The expected flags are `1`, `0`, and `1`. If UTF-8 mode is already the isolated interpreter's default, the second result can also be `1`; this flag comparison then cannot demonstrate the difference.

## Cause

`-I` implies `-E`, which ignores Python-specific environment settings. This differs from the parent decoding a subprocess with its own locale, and from text mode translating line endings. Standard stream and file encoding also depend on how Python is invoked and connected; a UTF-8 child still requires a compatible reader.

## Workaround

When you control the Python invocation, pass `-X utf8` explicitly alongside `-I`, as the cited change does, and decode its output consistently. For a third-party launcher, check that its documented interface permits changing interpreter arguments; an environment setting alone is insufficient under isolation.

## Verification note

No Windows reproduction was run in this lane. The source comment and code change support the mechanism; the standalone commands and expected results are inferred and depend on the stated Python configuration.

## Sources

- [goat-si/goat@88f1625225](https://github.com/goat-si/goat/commit/88f1625225a303d850b5c8b27b0f765bf77f1092)
- [goat-si/goat: packages/source-control-azure-devops/src/server/AzureDevOpsCli.ts](https://github.com/goat-si/goat/blob/88f1625225a303d850b5c8b27b0f765bf77f1092/packages/source-control-azure-devops/src/server/AzureDevOpsCli.ts#L385-L405)
