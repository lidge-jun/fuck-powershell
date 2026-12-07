---
title: "A WSH launcher can lack its optional VBScript engine"
description: "versions landmine — hard-error (both)"
sidebar:
  label: "optional vbscript wsh launcher"
---

<p class="case-eyebrow">versions · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#optional-vbscript-engine">optional-vbscript-engine</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">WSH ENGINE UNAVAILABLE</span></div><div class="row"><span class="k">Mechanism</span><span class="v">optional vbscript engine</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">functional interpreter probe</span></span></div></div>

## Symptom

OBSERVED in the project's Windows troubleshooting documentation: "Some Windows images omit the optional VBScript component." Its installer selects a JScript launcher on those images; the documentation says that launcher requires Windows Script Host and JScript. The commit records no specific error text or real-host failure transcript.

## Repro

On a Windows installation where the optional VBScript component is absent and WSH is available, create and run two scripts:

```powershell
$dir = New-Item -ItemType Directory -Path (Join-Path $env:TEMP ("fpx-wsh-" + [guid]::NewGuid().ToString("N")))
[IO.File]::WriteAllText("$dir\check.vbs", 'WScript.Quit 0')
[IO.File]::WriteAllText("$dir\check.js", 'WScript.Quit(0);')
cscript.exe //nologo "$dir\check.vbs"
$LASTEXITCODE
cscript.exe //nologo "$dir\check.js"
$LASTEXITCODE
Remove-Item -LiteralPath $dir -Recurse
```

The first requires the VBScript engine; the second requires JScript. Compare results on the affected image with an image that has VBScript installed. An unavailable or policy-disabled WSH or JScript invalidates the control.

## Cause

INFERRED: the host executable and its language engines are separate dependencies. A launcher that assumes VBScript exists cannot execute its VBS body on an installation without that component, even if WSH is present. Exact errors and exit codes are not established by the cited commit.

## Workaround

Check that the selected script engine is available and permitted. Where JScript and WSH are available, provide a JScript launcher; otherwise install the optional component or report the missing dependency. The cited implementation selects JScript if its `vbscript.dll` file probe reports ENOENT, and propagates other probe errors rather than treating them as absence. A file presence check alone does not prove an engine is registered or usable.

## Verification note

The source describes the image condition and includes simulated tests, not a standalone observed Windows failure. This reproduction is a historical sketch, untested here.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/b6fd05c6703096de763eb7f9206bf194c5821cb7>
- <https://github.com/lidge-jun/opencodex/blob/b6fd05c6703096de763eb7f9206bf194c5821cb7/docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md#L36-L39>
- <https://github.com/lidge-jun/opencodex/blob/b6fd05c6703096de763eb7f9206bf194c5821cb7/src/service/windows-scheduler-launcher.ts#L6-L20>
