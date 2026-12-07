---
title: "Python isolated mode ignores the UTF-8 environment override"
description: "encoding landmine — silent (windows · macos)"
sidebar:
  label: "python isolated mode ignores UTF-8 env"
---

<p class="case-eyebrow">encoding · case</p>

<div class="case-badges"><span class="badge badge-os">windows</span><span class="badge badge-os">macos</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-context">ci</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#python-isolated-ignores-env">python-isolated-ignores-env</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">windows · macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 26.6.2 arm64 · first-party probe 2026-12-07</span></div><div class="row"><span class="k">Affects</span><span class="v">python, windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">python isolated ignores env</span></div></div>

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

## Refs

- <https://github.com/goat-si/goat/commit/88f1625225a303d850b5c8b27b0f765bf77f1092>
- <https://github.com/goat-si/goat/blob/88f1625225a303d850b5c8b27b0f765bf77f1092/packages/source-control-azure-devops/src/server/AzureDevOpsCli.ts#L385-L405>
