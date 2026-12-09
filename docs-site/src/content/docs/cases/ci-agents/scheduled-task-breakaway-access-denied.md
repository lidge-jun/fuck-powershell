---
title: "CREATE_BREAKAWAY_FROM_JOB fails with access denied under Task Scheduler, and dropping it keeps the task running"
description: "A service that runs as a Windows Scheduled Task starts a detached helper (here a self-updater that must outlive the service's stop and restart) with CreateProcessW and CREATENEWPROCESSGROUP | CREATEBREAKAWAYFROMJOB…"
fp: {"id":"scheduled-task-breakaway-access-denied","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"},{"id":"runtime-rust","label":"rust"}],"invokes":[{"id":"command-schtasks","label":"schtasks"}],"failsAs":[{"id":"error-access-denied","label":"access denied"}],"mechanisms":[{"id":"mechanism-job-breakaway-not-permitted","label":"job breakaway not permitted"},{"id":"mechanism-scheduled-task-job-owns-descendants","label":"scheduled task job owns descendants"}],"fixes":[{"id":"workaround-transient-scheduled-task","label":"transient scheduled task"},{"id":"workaround-breakaway-with-fallback","label":"breakaway with fallback"}],"unsafe":[{"id":"workaround-drop-breakaway-flag","label":"drop breakaway flag"}],"refs":[{"url":"https://github.com/goat-si/goat/pull/4508","label":"goat-si/goat#4508"},{"url":"https://github.com/goat-si/goat/blob/8f8320db332186ee8f703e2cbb0595c3fc2102c2/crates/goat2-host-service/src/service/auto_update.rs#L1235-L1243","label":"goat-si/goat: crates/goat2-host-service/src/service/auto_update.rs"},{"url":"https://github.com/goat-si/goat/blob/8f8320db332186ee8f703e2cbb0595c3fc2102c2/crates/goat2-host-service/src/update.rs#L2174-L2182","label":"goat-si/goat: crates/goat2-host-service/src/update.rs"},{"url":"https://learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags","label":"learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags"},{"url":"https://learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-jobobject_basic_limit_information","label":"learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-jobobject_basic_limit_information"},{"url":"https://learn.microsoft.com/en-us/windows/win32/taskschd/tasksettings-multipleinstances","label":"learn.microsoft.com/en-us/windows/win32/taskschd/tasksettings-multipleinstances"},{"url":"https://github.com/PowerShell/PowerShell/issues/1748","label":"PowerShell/PowerShell#1748"}],"summary":"A service that runs as a Windows Scheduled Task starts a detached helper (here a self-updater that must outlive the service's stop and restart) with CreateProcessW and CREATENEWPROCESSGROUP | CREATEBREAKAWAYFROMJOB…","fixAnchor":"workaround","src":"cases/windows/ci-agents/scheduled-task-breakaway-access-denied.md","related":[{"id":"systemd-user-namespace-root-overflow-uid","category":"permissions","title":"A hardened user service can see host root as an overflow UID","os":["linux"]},{"id":"umask-private-file-group-writable","category":"permissions","title":"a permissive umask can leave private files group writable","os":["linux","macos"]},{"id":"read-sharing-violation-during-replace","category":"env-paths","title":"A reader can be denied while a Windows file is being replaced","os":["windows"]},{"id":"rust-append-handle-cannot-truncate","category":"env-paths","title":"A Rust append handle cannot truncate a file on Windows","os":["windows"]},{"id":"versioned-task-action-standard-token","category":"env-paths","title":"a scheduled task whose action names a versioned folder must be rewritten on every update, and a standard-token updater cannot rewrite a task registered elevated","os":["windows"]}]}
---

## Symptom

A service that runs as a Windows Scheduled Task starts a detached helper (here a self-updater that must outlive the service's stop and restart) with `CreateProcessW` and `CREATE_NEW_PROCESS_GROUP | CREATE_BREAKAWAY_FROM_JOB` (`0x0100_0000`). The call fails before the child exists:

```
could not start the server update: Access is denied. (os error 5)
could not start the server update: 액세스가 거부되었습니다. (os error 5)
```

**OBSERVED:** the cited source sets the flag unconditionally on Windows for both the detached updater and the server it restarts; under the service's Scheduled Task the spawn failed with `ERROR_ACCESS_DENIED` (5), shown in the system language.

The second trap follows the obvious fix. Without the breakaway flag `CreateProcessW` succeeds, but the helper stays in the service task's job. **REPORTED:** Task Scheduler then still lists the task as running (`GetRunningTasks`, `schtasks /query /v` status `Running`) after the service process has exited, so the helper's own `schtasks /run` of that task is ignored under `MultipleInstancesPolicy=IgnoreNew` (the default), or the helper is ended together with the task when the task is stopped.

## Repro

**Proposed probe, not run for this record.** Save as `probe.ps1` in a new folder. It reports whether it runs in a job, then starts `cmd /c exit 0` with and without breakaway:

```powershell
param([string]$Log)
Add-Type -TypeDefinition @'
using System; using System.Runtime.InteropServices; using System.Text;
public static class Fpx {
  [StructLayout(LayoutKind.Sequential, CharSet = CharSet.Unicode)]
  public struct SI { public int cb; public string r, d, t; public int x, y, xs, ys, xc, yc, fill, flags;
    public short sw, cb2; public IntPtr r2, i, o, e; }
  [StructLayout(LayoutKind.Sequential)] public struct PI { public IntPtr hp, ht; public int pid, tid; }
  [DllImport("kernel32.dll", SetLastError = true, CharSet = CharSet.Unicode)]
  static extern bool CreateProcessW(string app, StringBuilder cmd, IntPtr pa, IntPtr ta, bool inherit,
    uint flags, IntPtr env, string cwd, ref SI si, out PI pi);
  [DllImport("kernel32.dll")] static extern bool CloseHandle(IntPtr h);
  [DllImport("kernel32.dll")] public static extern bool IsProcessInJob(IntPtr p, IntPtr j, out bool r);
  [DllImport("kernel32.dll")] public static extern IntPtr GetCurrentProcess();
  public static string Try(uint flags) {
    var si = new SI(); si.cb = Marshal.SizeOf(si); PI pi;
    var cmd = new StringBuilder(Environment.SystemDirectory + "\cmd.exe /c exit 0");
    if (!CreateProcessW(null, cmd, IntPtr.Zero, IntPtr.Zero, false, flags, IntPtr.Zero, null, ref si, out pi))
      return "error " + Marshal.GetLastWin32Error();
    CloseHandle(pi.hp); CloseHandle(pi.ht); return "started";
  }
}
'@
$inJob = $false; [void][Fpx]::IsProcessInJob([Fpx]::GetCurrentProcess(), [IntPtr]::Zero, [ref]$inJob)
$base = [uint32](0x08000000 -bor 0x00000200)   # CREATE_NO_WINDOW | CREATE_NEW_PROCESS_GROUP
"in job: $inJob" | Set-Content $Log
"breakaway: " + [Fpx]::Try($base -bor [uint32]0x01000000) | Add-Content $Log
"no breakaway: " + [Fpx]::Try($base) | Add-Content $Log
```

Run it once as a Scheduled Task and read the log:

```powershell
$d = New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-breakaway-" + [guid]::NewGuid().ToString("N")))
# copy probe.ps1 into $d first
$name = "FpxBreakaway-" + [guid]::NewGuid().ToString("N")
$arg = '-NoProfile -ExecutionPolicy Bypass -File "{0}probe.ps1" -Log "{0}out.txt"' -f $d
Register-ScheduledTask -TaskName $name -Action (New-ScheduledTaskAction -Execute powershell.exe -Argument $arg) | Out-Null
try { Start-ScheduledTask -TaskName $name; Start-Sleep -Seconds 15; Get-Content (Join-Path $d out.txt) }
finally { Unregister-ScheduledTask -TaskName $name -Confirm:$false; Remove-Item -Recurse -Force $d }
```

Expected on an affected host: `in job: True`, `breakaway: error 5`, `no breakaway: started`. A console control may also report a job (Windows Terminal, OpenSSH and CI runners wrap their children in jobs); the first line says which case applies. Error 5 from `Register-ScheduledTask` is a task permission problem and says nothing about breakaway.

## Cause

Microsoft documents that `CREATE_BREAKAWAY_FROM_JOB` from a process in a job requires that job to set `JOB_OBJECT_LIMIT_BREAKAWAY_OK`; otherwise `CreateProcess` fails with `ERROR_ACCESS_DENIED`. `JOB_OBJECT_LIMIT_SILENT_BREAKAWAY_OK` makes children leave the job without the flag. **OBSERVED in the incident:** the job Task Scheduler puts a task instance in grants neither, so the flag that is meant to free the child is the reason it is never created. The child does not inherit a partial result: no process, no PID, only the error.

**INFERRED from the reported behavior:** Task Scheduler tracks an instance by its job, so a descendant left in that job keeps the instance alive after the original process exits, and ending the instance ends the descendant. The same job semantics make detached Node children die with OpenSSH sessions (`openssh-session-job-kills-background`).

## Workaround

- **A service under Task Scheduler that must restart itself:** start the helper through a transient one-shot Scheduled Task, the Windows counterpart of `systemd-run --user --collect`. Register a uniquely named task for the same account whose action is the helper, start it, and delete the registration when the helper has finished (as its last step, or with a trigger `EndBoundary` plus `DeleteExpiredTaskAfter`). Task Scheduler starts that instance in its own job, outside the service task's job, so the service task can stop, show `Ready`, and be started again by the helper. Check the registration and start results and pass arguments by file or a quoted action string; creating the task needs the right to register tasks for that account.
- **A process in someone else's job that does not have to stop a Scheduled Task** (Windows Terminal, OpenSSH, Electron, CI runners): try `CREATE_NEW_PROCESS_GROUP | CREATE_BREAKAWAY_FROM_JOB`; on `ERROR_ACCESS_DENIED` (5) only, retry with `CREATE_NEW_PROCESS_GROUP` alone. The fallback child stays in the job and lives only as long as the job allows; log which path was taken.
- **Do not just drop the flag** in a Scheduled Task service: the spawn succeeds and the restart silently stops working, the second trap above.

## Verification note

The failing spawn and the error text come from a first-party incident; the cited source lines are the unconditional flag at the time. The PowerShell probe above was not run for this record, and the task-stays-running behavior after dropping the flag is the incident's report, not a separate measurement here. Windows version and the task's settings (principal, `MultipleInstancesPolicy`) can change the second half.

## Sources

- [goat-si/goat#4508](https://github.com/goat-si/goat/pull/4508)
- [goat-si/goat: crates/goat2-host-service/src/service/auto_update.rs](https://github.com/goat-si/goat/blob/8f8320db332186ee8f703e2cbb0595c3fc2102c2/crates/goat2-host-service/src/service/auto_update.rs#L1235-L1243)
- [goat-si/goat: crates/goat2-host-service/src/update.rs](https://github.com/goat-si/goat/blob/8f8320db332186ee8f703e2cbb0595c3fc2102c2/crates/goat2-host-service/src/update.rs#L2174-L2182)
- [learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags](https://learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags)
- [learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-jobobject_basic_limit_information](https://learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-jobobject_basic_limit_information)
- [learn.microsoft.com/en-us/windows/win32/taskschd/tasksettings-multipleinstances](https://learn.microsoft.com/en-us/windows/win32/taskschd/tasksettings-multipleinstances)
- [PowerShell/PowerShell#1748](https://github.com/PowerShell/PowerShell/issues/1748)
