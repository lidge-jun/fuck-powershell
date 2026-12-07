---
title: "A WSH launcher can lack its optional VBScript engine"
description: "OBSERVED in the project's Windows troubleshooting documentation: \"Some Windows images omit the optional VBScript component.\" Its installer selects a JScript launcher on those images; the documentation says that launcher…"
fp: {"id":"optional-vbscript-wsh-launcher","category":"versions","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[{"id":"error-wsh-engine-unavailable","label":"wsh engine unavailable"}],"mechanisms":[{"id":"mechanism-optional-vbscript-engine","label":"optional vbscript engine"}],"fixes":[{"id":"workaround-functional-interpreter-probe","label":"functional interpreter probe"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/b6fd05c6703096de763eb7f9206bf194c5821cb7","label":"lidge-jun/opencodex@b6fd05c670"},{"url":"https://github.com/lidge-jun/opencodex/blob/b6fd05c6703096de763eb7f9206bf194c5821cb7/docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md#L36-L39","label":"lidge-jun/opencodex: docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md"},{"url":"https://github.com/lidge-jun/opencodex/blob/b6fd05c6703096de763eb7f9206bf194c5821cb7/src/service/windows-scheduler-launcher.ts#L6-L20","label":"lidge-jun/opencodex: src/service/windows-scheduler-launcher.ts"}],"summary":"OBSERVED in the project's Windows troubleshooting documentation: \"Some Windows images omit the optional VBScript component.\" Its installer selects a JScript launcher on those images; the documentation says that launcher…","fixAnchor":"workaround","src":"cases/windows/versions/optional-vbscript-wsh-launcher.md","related":[]}
---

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

## Sources

- [lidge-jun/opencodex@b6fd05c670](https://github.com/lidge-jun/opencodex/commit/b6fd05c6703096de763eb7f9206bf194c5821cb7)
- [lidge-jun/opencodex: docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md](https://github.com/lidge-jun/opencodex/blob/b6fd05c6703096de763eb7f9206bf194c5821cb7/docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md#L36-L39)
- [lidge-jun/opencodex: src/service/windows-scheduler-launcher.ts](https://github.com/lidge-jun/opencodex/blob/b6fd05c6703096de763eb7f9206bf194c5821cb7/src/service/windows-scheduler-launcher.ts#L6-L20)
