---
title: "a scheduled task whose action names a versioned folder must be rewritten on every update, and a standard-token updater cannot rewrite a task registered elevated"
description: "An updater downloads and verifies the new release, stages it, tries to point the service's scheduled task at the new version, and then rolls back. The only signal is that Task Scheduler \"returned exit 1\". The old…"
fp: {"id":"versioned-task-action-standard-token","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[{"id":"command-schtasks","label":"schtasks"}],"failsAs":[{"id":"error-access-denied","label":"access denied"}],"mechanisms":[{"id":"mechanism-task-dacl-elevated-registration","label":"task dacl elevated registration"}],"fixes":[{"id":"workaround-stable-task-action","label":"stable task action"},{"id":"workaround-task-sddl-for-owner","label":"task sddl for owner"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/4158","label":"goat-si/goat#4158"},{"url":"https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/docs/design/devlog/2026-12-07-windows-nightly-followup.md#L20","label":"goat-si/goat: docs/design/devlog/2026-12-07-windows-nightly-followup.md"},{"url":"https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/docs/design/devlog/2026-12-07-windows-nightly-followup.md#L26","label":"goat-si/goat: docs/design/devlog/2026-12-07-windows-nightly-followup.md"},{"url":"https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/docs/backlog/P1.md#L9-L11","label":"goat-si/goat: docs/backlog/P1.md"},{"url":"https://github.com/goat-si/goat/blob/f93e4bf68e82188b99b0587a10981b5e363a19ed/crates/goat2-host-service/src/service/windows.rs#L442-L452","label":"goat-si/goat: crates/goat2-host-service/src/service/windows.rs"},{"url":"https://learn.microsoft.com/en-us/windows/win32/taskschd/taskfolder-registertaskdefinition","label":"learn.microsoft.com/en-us/windows/win32/taskschd/taskfolder-registertaskdefinition"},{"url":"https://learn.microsoft.com/en-us/windows/win32/taskschd/security-contexts-for-running-tasks","label":"learn.microsoft.com/en-us/windows/win32/taskschd/security-contexts-for-running-tasks"}],"summary":"An updater downloads and verifies the new release, stages it, tries to point the service's scheduled task at the new version, and then rolls back. The only signal is that Task Scheduler \"returned exit 1\". The old…","fixAnchor":"workaround","src":"cases/windows/env-paths/versioned-task-action-standard-token.md","related":[{"id":"umask-private-file-group-writable","category":"permissions","title":"a permissive umask can leave private files group writable","os":["linux","macos"]},{"id":"read-sharing-violation-during-replace","category":"env-paths","title":"A reader can be denied while a Windows file is being replaced","os":["windows"]},{"id":"rust-append-handle-cannot-truncate","category":"env-paths","title":"A Rust append handle cannot truncate a file on Windows","os":["windows"]},{"id":"windows-unix-socket-lstat-eacces","category":"env-paths","title":"A working Windows Unix socket can be listed while lstat denies access","os":["windows"]},{"id":"schtasks-unscoped-logon-trigger","category":"ci-agents","title":"an unscoped logon trigger can make standard-user task registration fail","os":["windows"]}]}
---

## Symptom

An updater downloads and verifies the new release, stages it, tries to point the
service's scheduled task at the new version, and then rolls back. The only signal is
that Task Scheduler "returned exit 1". The old version restarts and keeps running,
and the update looks broken.

OBSERVED on PC1 (Windows 11, build 26200), GOAT 2 nightly `20261207.2` to `.3`:

- The service runs as the scheduled task `\GOAT 2\goat2-host`, whose action is
  `...\goat2-host\versions\20261207.2\goat2-host.exe`.
- The official updater verified the signed archive for `.3`, failed to replace the
  task action (Task Scheduler exit 1) and rolled back to `.2`. A second registration
  attempt refused the existing `.2` action as "foreign or changed" (GOAT's own
  ownership check).
- The task's DACL grants the signed-in user read access (`0x120089`). Administrators
  and SYSTEM have write access. The session was not elevated.
- An administrator ran the same official updater elevated, and it succeeded: task
  Running, its action and the live executable in the `20261207.3` folder.

## Repro

1. From an elevated prompt, register a task for your own user whose action is
   `C:\app\versions\1\server.exe`.
2. From a normal prompt as the same user, read it: `schtasks /Query /TN <name> /XML`
   works.
3. Change its action to `C:\app\versions\2\server.exe` the way your updater does
   (re-register the XML or change the action). It fails, and the updater sees only a
   nonzero exit.

Steps 1 and 3 match what happened on PC1. That the refusal is ERROR_ACCESS_DENIED is
INFERRED from the read-only ACE and from the elevated run succeeding; PC1's raw
error text was not captured.

## Cause

A registered task is a securable object, and its DACL decides who may change it.
This one, registered from an elevated context, gave the user `0x120089`, which is
FILE_GENERIC_READ (read data, read EA, read attributes, READ_CONTROL, SYNCHRONIZE),
and gave write access only to Administrators and SYSTEM. A background updater runs
with the user's filtered token, which can run and query the task but cannot change
it.

The versioned action path turns this permission detail into a failure on every
release. Because the action names `versions\<version>\`, each update has to modify
the task, so the first routine update hits the read-only ACE. An elevated installer
followed by an unelevated background updater is the normal combination, which makes
this the default outcome rather than an edge case.

## Workaround

- Give the task an action path that never changes: a small launcher or a fixed copy
  of the server that the updater replaces by rename. A routine update then replaces
  files and leaves the task definition alone. Rewrite the task only when its
  definition itself changes, which happens rarely and is a good point to ask for
  elevation.
- When a standard-token process must be able to change the task, register it with an
  explicit security descriptor that grants the owning user write access (the `sddl`
  argument of `ITaskFolder::RegisterTaskDefinition`). Decide this at install time
  rather than discovering it during the first update.
- Before staging an update, check whether the current token can write the task, and
  stop with a clear "needs elevation" message instead of staging, failing and rolling
  back. GOAT's rollback restored `.2` correctly; keep that path even after the fix.

PR #4158 (merged) recorded this failure as a P1 backlog entry. As of 2026-12-07 no fix
for the task action has landed, so this case records the failure and the direction,
not a landed patch.

## Sources

- [goat-si/goat#4158](https://github.com/goat-si/goat/pull/4158)
- [goat-si/goat: docs/design/devlog/2026-12-07-windows-nightly-followup.md](https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/docs/design/devlog/2026-12-07-windows-nightly-followup.md#L20)
- [goat-si/goat: docs/design/devlog/2026-12-07-windows-nightly-followup.md](https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/docs/design/devlog/2026-12-07-windows-nightly-followup.md#L26)
- [goat-si/goat: docs/backlog/P1.md](https://github.com/goat-si/goat/blob/e10fda6b05cd5d76d538269ce6b3c349b5f94e50/docs/backlog/P1.md#L9-L11)
- [goat-si/goat: crates/goat2-host-service/src/service/windows.rs](https://github.com/goat-si/goat/blob/f93e4bf68e82188b99b0587a10981b5e363a19ed/crates/goat2-host-service/src/service/windows.rs#L442-L452)
- [learn.microsoft.com/en-us/windows/win32/taskschd/taskfolder-registertaskdefinition](https://learn.microsoft.com/en-us/windows/win32/taskschd/taskfolder-registertaskdefinition)
- [learn.microsoft.com/en-us/windows/win32/taskschd/security-contexts-for-running-tasks](https://learn.microsoft.com/en-us/windows/win32/taskschd/security-contexts-for-running-tasks)
