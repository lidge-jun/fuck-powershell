---
title: "killing a child leaves its grandchildren running, and the fix for that kills the process asking for it"
description: "Two failures that look unrelated and are the same missing abstraction."
fp: {"id":"kill-hits-one-pid-or-the-whole-tree","category":"exit-codes","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["agent","script","ci"],"source":"third-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"},{"id":"runtime-rust","label":"rust"}],"invokes":[{"id":"command-taskkill","label":"taskkill"}],"failsAs":[],"mechanisms":[{"id":"mechanism-no-process-group","label":"no process group"},{"id":"mechanism-closepseudoconsole-attached-only","label":"closepseudoconsole attached only"}],"fixes":[{"id":"workaround-job-object-or-scoped-tree-kill","label":"job object or scoped tree kill"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/50","label":"lidge-jun/fuck-powershell#50"},{"url":"https://github.com/openclaw/openclaw/issues/111900","label":"openclaw/openclaw#111900"},{"url":"https://github.com/openclaw/openclaw/issues/120134","label":"openclaw/openclaw#120134"},{"url":"https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill","label":"learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill"},{"url":"https://learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-jobobject_basic_limit_information","label":"learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-jobobject_basic_limit_information"},{"url":"https://github.com/goat-si/goat/pull/4158","label":"goat-si/goat#4158"},{"url":"https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/crates/goat2-engine-api/src/windows_job.rs#L1-L60","label":"goat-si/goat: crates/goat2-engine-api/src/windows_job.rs"},{"url":"https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/docs/design/devlog/2026-12-07-windows-nightly-followup.md#L16","label":"goat-si/goat: docs/design/devlog/2026-12-07-windows-nightly-followup.md"},{"url":"https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/docs/design/devlog/2026-12-07-windows-nightly-followup.md#L28","label":"goat-si/goat: docs/design/devlog/2026-12-07-windows-nightly-followup.md"},{"url":"https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/docs/design/devlog/2026-12-07-windows-nightly-followup.md#L32","label":"goat-si/goat: docs/design/devlog/2026-12-07-windows-nightly-followup.md"},{"url":"https://learn.microsoft.com/en-us/windows/win32/procthread/job-objects","label":"learn.microsoft.com/en-us/windows/win32/procthread/job-objects"},{"url":"https://learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags","label":"learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/e93c81b4d836641ecebb30f3ba400b2d9f4e8110","label":"lidge-ai/ima2-gen@e93c81b4d8"},{"url":"https://github.com/goat-si/goat/commit/22fd2015276073b82c0ad1ee1cd2f3aae4575421","label":"goat-si/goat@22fd201527"},{"url":"https://github.com/goat-si/goat/commit/b6629dcd68dd26a98250e34087c594592ea55a46","label":"goat-si/goat@b6629dcd68"},{"url":"https://github.com/lidge-jun/opencodex/commit/1da366eaef483b0f2266ca3c69a6347688c99d20","label":"lidge-jun/opencodex@1da366eaef"},{"url":"https://github.com/lidge-jun/opencodex/commit/2a2c01a7102eef506155e6daf4b372ff53fc8d08","label":"lidge-jun/opencodex@2a2c01a710"},{"url":"https://github.com/lidge-jun/opencodex/commit/48b77eecc039576d576c8becc18ac46398cdc457","label":"lidge-jun/opencodex@48b77eecc0"},{"url":"https://github.com/LilMGenius/show-me-the-env/commit/09f69dd8ec58c5de3b8085eb2574eb716db25cb7","label":"LilMGenius/show-me-the-env@09f69dd8ec"},{"url":"https://github.com/LilMGenius/show-me-the-env/commit/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b","label":"LilMGenius/show-me-the-env@f1346a3313"},{"url":"https://github.com/lidge-jun/opencodex/commit/3a5658952bcf77e1d8236695ae01b17e5d197a79","label":"lidge-jun/opencodex@3a5658952b"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/84f871f29f173b241264702576830a93af0c40ca","label":"lidge-ai/ima2-gen@84f871f29f"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/e62fd89d3f5c511055dc73b0ee14d3d98b9360dd","label":"lidge-ai/ima2-gen@e62fd89d3f"},{"url":"https://learn.microsoft.com/en-us/windows/console/closepseudoconsole","label":"learn.microsoft.com/en-us/windows/console/closepseudoconsole"},{"url":"https://learn.microsoft.com/en-us/windows/win32/api/jobapi2/nf-jobapi2-assignprocesstojobobject","label":"learn.microsoft.com/en-us/windows/win32/api/jobapi2/nf-jobapi2-assignprocesstojobobject"},{"url":"https://learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-jobobject_extended_limit_information","label":"learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-jobobject_extended_limit_information"}],"summary":"Two failures that look unrelated and are the same missing abstraction.","fixAnchor":"workaround","src":"cases/windows/exit-codes/kill-hits-one-pid-or-the-whole-tree.md","related":[{"id":"killed-run-contaminates-next-run","category":"ci-agents","title":"kill -9 on a wedged Windows test run leaves a held fixture directory; the next run reports 22 failures in a file that is green on a clean tree","os":["windows"]}]}
---

## Symptom

Two failures that look unrelated and are the same missing abstraction.

**Orphans.** A timeout fires, you call `child.kill()`, the timeout handler reports
success — and the shell that child spawned is still running, still holding a port,
still writing to a file you are about to delete. Every process listing shows the
direct child gone.

**Suicide.** You switch to `taskkill /T` to fix that, and now a restart command
run from inside the tree kills ITSELF partway through. The service goes down, the
line that was supposed to start it again never executes, and nothing recovers
because the thing that would have recovered it is dead.

## Repro

Orphans:

```js
const child = spawn("cmd.exe", ["/c", "node long-running-child.js"]);
setTimeout(() => child.kill(), 1000);
// cmd.exe dies; node long-running-child.js keeps running
```

Suicide:

```
C:\> taskkill /PID <gateway-pid> /T /F
SUCCESS: ...
C:\> schtasks /Run /TN gateway      <- never reached: this shell was in the tree
```

On POSIX neither happens, because `kill(-pgid, SIGTERM)` addresses a group you
opted into and your own process is not in it unless you put it there.

## Cause

Windows has no POSIX process group. `ChildProcess.kill()` maps to
`TerminateProcess` on one PID, and `TerminateProcess` does not touch descendants,
so anything your child spawned is orphaned and reparented to nothing in
particular.

`taskkill /T` walks the parent-PID chain instead — which is the only readily
available tree operation, and it is the WRONG shape for the job. It does not know
about a group you chose; it kills whatever happens to descend from the target at
that instant. An agent's exec process is typically a descendant of the very
service being restarted, so "restart the gateway" resolves to "kill the gateway
and also me".

So the two failures are one gap: there is no cheap way to say "this set of
processes" on Windows, and both available primitives answer a different question
than the one you asked.

## Workaround

Use a Job Object, which is the actual Windows equivalent of a process group:

```
CreateJobObject -> AssignProcessToJobObject(child)
  with JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE
-> closing the handle kills exactly the members, and nothing else
```

Membership is explicit, so it cannot sweep up a caller that merely happens to be
downstream. In Node this needs a native addon or a helper process; several
packages wrap it.

When `taskkill /T` is what you have, break the ancestry before you use it. Spawn
the target with `DETACHED_PROCESS` or via a scheduled task so it is not your
descendant, and run the restart from outside the tree — a scheduled task, a
service control call, or a small helper the tree does not contain.

Whatever you choose, verify termination rather than trusting the call: check that
the PIDs are gone and that the port is free before reporting success. Both
failures above reported success.

## ConPTY: closing the pseudoconsole is not a tree kill either

A terminal host has a third primitive that looks like a group kill:
`ClosePseudoConsole`. Its documentation says it sends `CTRL_CLOSE_EVENT` to each
client "still connected", and only those. A child that got its own console or none
is not connected, so it keeps running after the terminal tab is gone.

Verified on Windows 11 build 26200 (2026-12-08): a pseudoconsole ran
`cmd.exe /d /c probe2.cmd`, which started four `ping` children, then
`ClosePseudoConsole` was called while the output pipe was still being drained.

| child | after `ClosePseudoConsole` | after closing a kill-on-close job |
|---|---|---|
| `ping` run directly, attached to the pseudoconsole | ended | (already ended) |
| `start "" /min ping ...` (new console) | still running | ended |
| `Start-Process ping -WindowStyle Hidden` from PowerShell | still running | ended |
| Node `spawn("ping", ..., { detached: true })` | still running | ended |

The job column is a second run in which the root `cmd.exe` was created with
`CREATE_SUSPENDED` inside the pseudoconsole, assigned to a job whose
`JOBOBJECT_EXTENDED_LIMIT_INFORMATION` sets `JOB_OBJECT_LIMIT_KILL_ON_JOB_CLOSE`,
then resumed. Closing the pseudoconsole again ended only the attached `ping`;
closing the job handle ended the other three, including Node's detached child.
So the fix is the same Job Object as above, applied to the pseudoconsole's root
process before it runs, and `ClosePseudoConsole` is only the console half of
the teardown.

On Windows 11 24H2 (build 26100) and later, `ClosePseudoConsole` returns
immediately. The same page says earlier versions wait for the pseudoconsole to
exit, and can wait forever if the output pipe is neither closed nor drained, so
call it from a thread other than the one reading output.

---

`unlink-while-open-ebusy` is what the orphan does to you afterwards — a surviving
grandchild holds a file and your cleanup fails with EBUSY.
`startup-artifact-is-not-a-process` is the reporting half: no supervisor is
tracking any of this, so the state you display is whatever you inferred.

## First-party occurrence: GOAT 2's Pen children (2026-12-07)

OBSERVED on PC1 (Windows 11), nightly `20261207.2`: 23 Pen processes from that
release and one from `.1`. Live inspection classified 21 children of the running host
as Pen pipe clients, and after a restart the count rose from 13 to 21 within nine
minutes. The supervisor ended only the direct child, which is the orphan half of
this case. A Windows regression test reproduced it: with the ready pipe dropped, the
child outlived its owner and the wait ended in `WAIT_TIMEOUT`.

PR #4158 (merged as `e10fda6b05`) applies the Job Object fix. Three details are worth
copying:

- **Assign before the child runs.** The first version assigned the job after spawn,
  and review found that the child could execute, and start children of its own,
  before assignment. The child is now created with `CREATE_SUSPENDED |
  CREATE_NO_WINDOW`, assigned to a non-inheritable kill-on-close job, its suspended
  thread verified, and only then resumed. On any failure the job and the child are
  dropped together.
- **One interval remains.** If the owner is killed between `CreateProcess` and the
  assignment, a suspended process is left behind. Creating the process directly
  inside the job (`PROC_THREAD_ATTRIBUTE_JOB_LIST`) would close that gap; GOAT tracks
  it as a P2 follow-up.
- **Choose breakaway on purpose.** Processes that must outlive their owner, such as
  GOAT's updater, keep `CREATE_BREAKAWAY_FROM_JOB` and a new process group (PR #4136).
  Breakaway works only when the enclosing job allows it
  (`JOB_OBJECT_LIMIT_BREAKAWAY_OK`). Node's `detached: true` does not request
  breakaway at all, so a detached Node child of a process inside a kill-on-close job
  still dies with that job.

The audit that found this (goat-si/goat #4159, WA-3) found the same gap in GOAT's
provider and package-installer children, where Stop and timeouts end only the direct
child. As of 2026-12-07 that fix had not landed.

## Sources

- [lidge-jun/fuck-powershell#50](https://github.com/lidge-jun/fuck-powershell/issues/50)
- [openclaw/openclaw#111900](https://github.com/openclaw/openclaw/issues/111900)
- [openclaw/openclaw#120134](https://github.com/openclaw/openclaw/issues/120134)
- [learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill)
- [learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-jobobject_basic_limit_information](https://learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-jobobject_basic_limit_information)
- [goat-si/goat#4158](https://github.com/goat-si/goat/pull/4158)
- [goat-si/goat: crates/goat2-engine-api/src/windows_job.rs](https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/crates/goat2-engine-api/src/windows_job.rs#L1-L60)
- [goat-si/goat: docs/design/devlog/2026-12-07-windows-nightly-followup.md](https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/docs/design/devlog/2026-12-07-windows-nightly-followup.md#L16)
- [goat-si/goat: docs/design/devlog/2026-12-07-windows-nightly-followup.md](https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/docs/design/devlog/2026-12-07-windows-nightly-followup.md#L28)
- [goat-si/goat: docs/design/devlog/2026-12-07-windows-nightly-followup.md](https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/docs/design/devlog/2026-12-07-windows-nightly-followup.md#L32)
- [learn.microsoft.com/en-us/windows/win32/procthread/job-objects](https://learn.microsoft.com/en-us/windows/win32/procthread/job-objects)
- [learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags](https://learn.microsoft.com/en-us/windows/win32/procthread/process-creation-flags)
- [lidge-ai/ima2-gen@e93c81b4d8](https://github.com/lidge-ai/ima2-gen/commit/e93c81b4d836641ecebb30f3ba400b2d9f4e8110)
- [goat-si/goat@22fd201527](https://github.com/goat-si/goat/commit/22fd2015276073b82c0ad1ee1cd2f3aae4575421)
- [goat-si/goat@b6629dcd68](https://github.com/goat-si/goat/commit/b6629dcd68dd26a98250e34087c594592ea55a46)
- [lidge-jun/opencodex@1da366eaef](https://github.com/lidge-jun/opencodex/commit/1da366eaef483b0f2266ca3c69a6347688c99d20)
- [lidge-jun/opencodex@2a2c01a710](https://github.com/lidge-jun/opencodex/commit/2a2c01a7102eef506155e6daf4b372ff53fc8d08)
- [lidge-jun/opencodex@48b77eecc0](https://github.com/lidge-jun/opencodex/commit/48b77eecc039576d576c8becc18ac46398cdc457)
- [LilMGenius/show-me-the-env@09f69dd8ec](https://github.com/LilMGenius/show-me-the-env/commit/09f69dd8ec58c5de3b8085eb2574eb716db25cb7)
- [LilMGenius/show-me-the-env@f1346a3313](https://github.com/LilMGenius/show-me-the-env/commit/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b)
- [lidge-jun/opencodex@3a5658952b](https://github.com/lidge-jun/opencodex/commit/3a5658952bcf77e1d8236695ae01b17e5d197a79)
- [lidge-ai/ima2-gen@84f871f29f](https://github.com/lidge-ai/ima2-gen/commit/84f871f29f173b241264702576830a93af0c40ca)
- [lidge-ai/ima2-gen@e62fd89d3f](https://github.com/lidge-ai/ima2-gen/commit/e62fd89d3f5c511055dc73b0ee14d3d98b9360dd)
- [learn.microsoft.com/en-us/windows/console/closepseudoconsole](https://learn.microsoft.com/en-us/windows/console/closepseudoconsole)
- [learn.microsoft.com/en-us/windows/win32/api/jobapi2/nf-jobapi2-assignprocesstojobobject](https://learn.microsoft.com/en-us/windows/win32/api/jobapi2/nf-jobapi2-assignprocesstojobobject)
- [learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-jobobject_extended_limit_information](https://learn.microsoft.com/en-us/windows/win32/api/winnt/ns-winnt-jobobject_extended_limit_information)
