---
title: "A hidden console can fail to initialize under restrictive process limits"
description: "OBSERVED: the GOAT commit reports that its sandboxed console cell died before its first protocol frame with STATUSDLLINITFAILED (0xC0000142) when launched with CREATENOWINDOW. The commit attributes this to conhost being…"
fp: {"id":"create-no-window-conhost-job-limit","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"},{"id":"runtime-rust","label":"rust"}],"invokes":[],"failsAs":[{"id":"error-dll-init-failed","label":"dll init failed"}],"mechanisms":[{"id":"mechanism-hidden-console-job-process-limit","label":"hidden console job process limit"}],"fixes":[{"id":"workaround-detached-process","label":"detached process"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/60a931ea284f645def3c16bd588ca257e67ecf88","label":"goat-si/goat@60a931ea28"},{"url":"https://github.com/goat-si/goat/blob/60a931ea284f645def3c16bd588ca257e67ecf88/crates/goat2-host-screen/src/screen/win_sandbox.rs#L727-L745","label":"goat-si/goat: crates/goat2-host-screen/src/screen/win_sandbox.rs"},{"url":"https://github.com/goat-si/goat/blob/60a931ea284f645def3c16bd588ca257e67ecf88/crates/goat2-host-screen/src/screen/win_sandbox.rs#L1049-L1096","label":"goat-si/goat: crates/goat2-host-screen/src/screen/win_sandbox.rs"},{"url":"https://learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags","label":"learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags"}],"summary":"OBSERVED: the GOAT commit reports that its sandboxed console cell died before its first protocol frame with STATUSDLLINITFAILED (0xC0000142) when launched with CREATENOWINDOW. The commit attributes this to conhost being…","fixAnchor":"workaround","src":"cases/windows/ci-agents/create-no-window-conhost-job-limit.md","related":[]}
---

## Symptom

OBSERVED: the GOAT commit reports that its sandboxed console cell died before its first protocol frame with `STATUS_DLL_INIT_FAILED` (`0xC0000142`) when launched with `CREATE_NO_WINDOW`. The commit attributes this to conhost being refused under a one-process job limit and a no-child-process policy. It does not identify the Windows build or isolate which restriction was decisive.

## Repro

A proposed standalone Win32 experiment, not the recorded GOAT run: using C# P/Invoke or a Rust Win32 program, create an anonymous job with `JOB_OBJECT_LIMIT_ACTIVE_PROCESS` and `ActiveProcessLimit = 1`, no breakaway permission, and launch a console-subsystem test executable with `CREATE_SUSPENDED | CREATE_NO_WINDOW | EXTENDED_STARTUPINFO_PRESENT`. Set `PROC_THREAD_ATTRIBUTE_CHILD_PROCESS_POLICY` to `PROCESS_CREATION_CHILD_PROCESS_RESTRICTED`, give it inheritable stdin and stdout pipes via `STARTF_USESTDHANDLES`, assign it to the job before resuming, and wait for its exit. Have the test executable write a marker to stdout as its first action. Record the exit code and marker. Run a control with a fresh job and `DETACHED_PROCESS` in place of `CREATE_NO_WINDOW`; keep all other settings identical. Check all Win32 return values and close process, thread, pipe and job handles. Existing parent-job restrictions and Windows version may affect the result.

This sketch omits GOAT's other sandbox restrictions; it has not established that these two restrictions alone reproduce the failure.

## Cause

The source attributes the failure to the hidden console still needing `conhost.exe`, which its job and child-process limits disallow. That is the commit's diagnosis, not an independently isolated causal measurement. `CREATE_NO_WINDOW` hides a console; it does not mean the process has no console. This differs from a detached process causing visible console windows in its descendants.

## Workaround

For a console executable that can operate without a console, GOAT switches to `DETACHED_PROCESS` and supplies its standard handles through pipes, retaining the sandbox restrictions. Verify the program actually runs without a console and check its output or a readiness signal. Descendant console programs may allocate visible consoles unless separately handled; some programs themselves behave differently when detached.

## Verification note

No Windows reproduction was run for this draft; the experiment and the isolated roles of the restrictions remain unverified. The version field is a corpus convention; the report does not specify a PowerShell version.

## Sources

- [goat-si/goat@60a931ea28](https://github.com/goat-si/goat/commit/60a931ea284f645def3c16bd588ca257e67ecf88)
- [goat-si/goat: crates/goat2-host-screen/src/screen/win_sandbox.rs](https://github.com/goat-si/goat/blob/60a931ea284f645def3c16bd588ca257e67ecf88/crates/goat2-host-screen/src/screen/win_sandbox.rs#L727-L745)
- [goat-si/goat: crates/goat2-host-screen/src/screen/win_sandbox.rs](https://github.com/goat-si/goat/blob/60a931ea284f645def3c16bd588ca257e67ecf88/crates/goat2-host-screen/src/screen/win_sandbox.rs#L1049-L1096)
- [learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags](https://learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags)
