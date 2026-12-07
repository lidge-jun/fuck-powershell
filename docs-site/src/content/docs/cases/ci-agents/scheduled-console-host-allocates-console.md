---
title: "a logon scheduled task that starts a console program gets a console window, and the manifest fix works only on Windows 11 24H2 and later"
description: "ci-agents landmine — silent (both)"
sidebar:
  label: "scheduled console host allocates console"
---

<p class="case-eyebrow">ci agents · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#console-allocation">console-allocation</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, win32 api, rust</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">console allocation</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">console allocation policy detached</span></span></div></div>

## Symptom

A background server is installed as a per-user scheduled task: logon trigger, runs
as the signed-in user in that user's session (`LogonType` InteractiveToken), action
pointing straight at the server's exe. The server is an ordinary console program, as
Rust, Go and Node binaries are by default. At logon a console window opens for it.
If the user closes that window, the server goes down with it, because closing a
console ends the processes attached to it.

GOAT 2 runs its host this way (`\GOAT 2\goat2-host`). The owner reported visible
terminal windows at startup; that report did not separate the host's own console
from the child windows in `detached-child-console-windows`. What was measured after
the fix (OBSERVED, Windows 11): a legacy registration started the patched host, kept
the same host PID for three minutes and opened zero new terminal windows, and the
Windows SDK manifest tool confirmed the console policy embedded in the built binary.
NOT RUN: observation on Windows before 24H2.

## Repro

Built from the mechanism; GOAT registers its task from XML, not with these cmdlets.

```powershell
$a = New-ScheduledTaskAction -Execute "C:\tools\server.exe"     # console-subsystem exe
$t = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
$p = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive
Register-ScheduledTask -TaskName demo-console-host -Action $a -Trigger $t -Principal $p
Start-ScheduledTask -TaskName demo-console-host
# a console window opens for server.exe in the user's session
```

## Cause

Task Scheduler starts the action in the user's session the way Explorer would. A
console-subsystem image whose creator passes no console gets a new console at process
creation, before its `main` runs ("Creation of a Console"), so nothing the program
does later can prevent the window from appearing at least briefly.

Windows 11 24H2 (build 26100) added a manifest setting, `consoleAllocationPolicy`
`detached`, under which Windows gives a console program no console unless it asks for
one. Older Windows ignores the setting, so a binary carrying it still gets a console
there.

## Workaround

1. Embed the policy in the exe's manifest (GOAT: `crates/goat2-host/windows.manifest`):

   ```xml
   <consoleAllocationPolicy xmlns="http://schemas.microsoft.com/SMI/2024/WindowsSettings">detached</consoleAllocationPolicy>
   ```

2. For Windows before 24H2, detach early: if `GetConsoleProcessList` shows the
   process alone on its console, call `FreeConsole` and point the standard handles at
   `NUL` (GOAT: `service_console.rs`). The window still appears until that code runs;
   GOAT records this remaining flash as a P1 backlog item (INFERRED, not observed).
3. The complete fix for older Windows is a GUI-subsystem launcher as the task's
   action. It starts the console server with `CREATE_NO_WINDOW`, waits for it and
   returns its exit code, so no console is ever allocated for the entry point.

Account for the launcher's PID. Task Scheduler reports the launcher, not the server,
as the running task's process, so anything that authenticates the server by that PID
must follow it. GOAT tried `conhost.exe --headless` as a wrapper: the scheduler
reported the wrapper's PID, which broke the host's stop, update and rollback checks,
and an editor-shim experiment through the wrapper lost a quoted filename (OBSERVED).
GOAT kept the direct action and the manifest for now.

## Refs

- <https://github.com/goat-si/goat/pull/4136>
- <https://github.com/goat-si/goat/blob/972a418983501777d2542dde67693be28822f189/crates/goat2-host/windows.manifest#L5>
- <https://github.com/goat-si/goat/blob/972a418983501777d2542dde67693be28822f189/crates/goat2-host/src/service_console.rs#L1-L31>
- <https://github.com/goat-si/goat/blob/972a418983501777d2542dde67693be28822f189/docs/backlog/P1.md#L9-L13>
- <https://github.com/goat-si/goat/blob/972a418983501777d2542dde67693be28822f189/docs/design/devlog/2026-12-07-windows-background-consoles.md#L20-L31>
- <https://learn.microsoft.com/en-us/windows/console/console-allocation-policy>
- <https://learn.microsoft.com/en-us/windows/console/creation-of-a-console>
- <https://learn.microsoft.com/en-us/windows/win32/taskschd/principal-logontype>
