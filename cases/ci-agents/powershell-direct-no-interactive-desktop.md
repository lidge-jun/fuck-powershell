---
id: powershell-direct-no-interactive-desktop
title: "PowerShell Direct launches a GUI outside the signed-in desktop"
category: ci-agents
versions: "5.1"
failure: hard-error
context: [script, ci, agent]
source: first-party
repro: historical
refs:
  - https://github.com/LilMGenius/show-me-the-env/commit/02db325ad1fbe1a631a4933b923360d3a83ef3b5
  - https://github.com/LilMGenius/show-me-the-env/blob/02db325ad1fbe1a631a4933b923360d3a83ef3b5/test/cases/architecture-evidence.mjs#L90-L108
  - https://learn.microsoft.com/en-us/windows/win32/taskschd/principal-logontype
ontology:
  affects: [env-windows, shell-powershell-51, env-win32-api]
  invokes: [command-powershell, command-schtasks]
  manifests_as: [error-invalid-window-handle]
  caused_by: [mechanism-remote-session-separate-desktop]
  mitigated_by: [workaround-interactive-scheduled-task]
  related_to: [case:scheduled-console-host-allocates-console, case:windowstyle-hidden-vs-windowshide]
---

# PowerShell Direct launches a GUI outside the signed-in desktop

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
