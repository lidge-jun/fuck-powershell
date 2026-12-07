---
title: "PowerShell Direct launches a GUI outside the signed-in desktop"
description: "OBSERVED: the commit message for show-me-the-env's Windows measurement says PowerShell Direct had no window station and WebView2 refused to create the Tauri window with 0x80070578. The code moved the measurement to an…"
fp: {"id":"powershell-direct-no-interactive-desktop","category":"ci-agents","os":["windows"],"versions":"5.1","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[{"id":"command-powershell","label":"powershell"},{"id":"command-schtasks","label":"schtasks"}],"failsAs":[{"id":"error-invalid-window-handle","label":"invalid window handle"}],"mechanisms":[{"id":"mechanism-remote-session-separate-desktop","label":"remote session separate desktop"}],"fixes":[{"id":"workaround-interactive-scheduled-task","label":"interactive scheduled task"}],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/show-me-the-env/commit/02db325ad1fbe1a631a4933b923360d3a83ef3b5","label":"LilMGenius/show-me-the-env@02db325ad1"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/02db325ad1fbe1a631a4933b923360d3a83ef3b5/test/cases/architecture-evidence.mjs#L90-L108","label":"LilMGenius/show-me-the-env: test/cases/architecture-evidence.mjs"},{"url":"https://learn.microsoft.com/en-us/windows/win32/taskschd/principal-logontype","label":"learn.microsoft.com/en-us/windows/win32/taskschd/principal-logontype"}],"summary":"OBSERVED: the commit message for show-me-the-env's Windows measurement says PowerShell Direct had no window station and WebView2 refused to create the Tauri window with 0x80070578. The code moved the measurement to an…","fixAnchor":"workaround","src":"cases/windows/ci-agents/powershell-direct-no-interactive-desktop.md","related":[]}
---

## Symptom

OBSERVED: the commit message for show-me-the-env's Windows measurement says PowerShell Direct had no window station and WebView2 refused to create the Tauri window with `0x80070578`. The code moved the measurement to an interactive scheduled task. The commit does not report the guest Windows build or a successful post-fix measurement.

## Repro

The reported failure used a Tauri/WebView2 application. The following stock-Windows experiment illustrates the session boundary; it was not the reported run. It requires a Hyper-V host, a running Windows guest with PowerShell Direct available, and a user signed in at the guest console. Use that same guest user for the credential.

On the host, in Windows PowerShell:

```powershell
$credential = Get-Credential  # guest account already signed in at the console
$s = New-PSSession -VMName 'GuestName' -Credential $credential
Invoke-Command -Session $s -ScriptBlock {
    $p = Start-Process notepad.exe -PassThru
    "Direct process id=$($p.Id), session=$($p.SessionId)"
}
# Inspect the guest's signed-in desktop: the Direct-launched window is not there.
```

On the guest's signed-in desktop, open PowerShell and run:

```powershell
$p = Start-Process notepad.exe -PassThru
"Desktop process id=$($p.Id), session=$($p.SessionId)"
```

Compare the session IDs and visibility. Close the guest desktop Notepad normally; stop the Direct-launched process using its recorded PID in the remote session, then `Remove-PSSession $s` on the host. This visibility experiment does not reproduce WebView2's error code.

## Cause

INFERRED from the commit's account: PowerShell Direct executes in a separate remote logon context, not the already signed-in user's desktop. A GUI started by that session cannot be assumed to appear on the console user's desktop; a GUI framework requiring that interactive environment may fail. This is distinct from a console window being allocated or hidden.

## Workaround

Arrange for the GUI workload to run as the already signed-in guest user in an interactive Task Scheduler session. The source creates an interactive task with `schtasks /Create ... /IT`, starts it, waits for a separately written exit file and reads the log. `/IT` requires the task's configured user to be logged on; creating and starting a task alone do not prove that the GUI workload succeeded. Use a unique task name, collect its result, and remove the task after the run. A noninteractive automation environment without a signed-in user needs a different supported GUI-test setup.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Sources

- [LilMGenius/show-me-the-env@02db325ad1](https://github.com/LilMGenius/show-me-the-env/commit/02db325ad1fbe1a631a4933b923360d3a83ef3b5)
- [LilMGenius/show-me-the-env: test/cases/architecture-evidence.mjs](https://github.com/LilMGenius/show-me-the-env/blob/02db325ad1fbe1a631a4933b923360d3a83ef3b5/test/cases/architecture-evidence.mjs#L90-L108)
- [learn.microsoft.com/en-us/windows/win32/taskschd/principal-logontype](https://learn.microsoft.com/en-us/windows/win32/taskschd/principal-logontype)
