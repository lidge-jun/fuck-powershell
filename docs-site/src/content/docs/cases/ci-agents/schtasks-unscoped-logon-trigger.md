---
title: "an unscoped logon trigger can make standard-user task registration fail"
description: "OBSERVED: OpenCodex's commit a2979979 reports a fresh non-elevated service install failed with Access is denied. Its task principal used InteractiveToken and LeastPrivilege, but its logon trigger omitted UserId. Its…"
fp: {"id":"schtasks-unscoped-logon-trigger","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["interactive","script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[{"id":"command-schtasks","label":"schtasks"}],"failsAs":[{"id":"error-access-denied","label":"access denied"}],"mechanisms":[{"id":"mechanism-unscoped-logon-trigger","label":"unscoped logon trigger"}],"fixes":[{"id":"workaround-scope-logon-trigger","label":"scope logon trigger"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/a2979979b17c0de4ba1c85bbc7dd702c9c9a7757","label":"lidge-jun/opencodex@a2979979b1"},{"url":"https://github.com/lidge-jun/opencodex/commit/5d1c6bd0b4a1b0f27dee64ad65cee21ea586c215","label":"lidge-jun/opencodex@5d1c6bd0b4"},{"url":"https://github.com/lidge-jun/opencodex/blob/a2979979b17c0de4ba1c85bbc7dd702c9c9a7757/src/service.ts#L2303-L2324","label":"lidge-jun/opencodex: src/service.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/5d1c6bd0b4a1b0f27dee64ad65cee21ea586c215/src/service/windows-taskxml.ts#L210-L228","label":"lidge-jun/opencodex: src/service/windows-taskxml.ts"},{"url":"https://learn.microsoft.com/en-us/windows/win32/taskschd/logontrigger-userid","label":"learn.microsoft.com/en-us/windows/win32/taskschd/logontrigger-userid"}],"summary":"OBSERVED: OpenCodex's commit a2979979 reports a fresh non-elevated service install failed with Access is denied. Its task principal used InteractiveToken and LeastPrivilege, but its logon trigger omitted UserId. Its…","fixAnchor":"workaround","src":"cases/windows/ci-agents/schtasks-unscoped-logon-trigger.md","related":[{"id":"umask-private-file-group-writable","category":"permissions","title":"a permissive umask can leave private files group writable","os":["linux","macos"]},{"id":"read-sharing-violation-during-replace","category":"env-paths","title":"A reader can be denied while a Windows file is being replaced","os":["windows"]},{"id":"rust-append-handle-cannot-truncate","category":"env-paths","title":"A Rust append handle cannot truncate a file on Windows","os":["windows"]},{"id":"versioned-task-action-standard-token","category":"env-paths","title":"a scheduled task whose action names a versioned folder must be rewritten on every update, and a standard-token updater cannot rewrite a task registered elevated","os":["windows"]},{"id":"windows-unix-socket-lstat-eacces","category":"env-paths","title":"A working Windows Unix socket can be listed while lstat denies access","os":["windows"]}]}
---

## Symptom

OBSERVED: OpenCodex's commit a2979979 reports a fresh non-elevated service install failed with `Access is denied`. Its task principal used `InteractiveToken` and `LeastPrivilege`, but its logon trigger omitted `UserId`. Its earlier diagnostic incorrectly recommended elevation.

## Repro

The original failure is recorded in the commit; the following reduced comparison is INFERRED from the task definition and was not independently run. From a non-elevated Windows PowerShell prompt, save this XML as a UTF-16LE file with a BOM, substituting your account SID for `USER_SID`:

```xml
<?xml version="1.0" encoding="UTF-16"?>
<Task version="1.4" xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task">
  <Triggers><LogonTrigger><Enabled>true</Enabled></LogonTrigger></Triggers>
  <Principals><Principal id="Author"><UserId>USER_SID</UserId><LogonType>InteractiveToken</LogonType><RunLevel>LeastPrivilege</RunLevel></Principal></Principals>
  <Settings><Enabled>true</Enabled></Settings>
  <Actions Context="Author"><Exec><Command>cmd.exe</Command><Arguments>/c exit</Arguments></Exec></Actions>
</Task>
```

Register it with `schtasks /create /tn fpx-logon-test /xml task.xml`. Compare with a second registration using a distinct task name `fpx-logon-scoped` after inserting `<UserId>USER_SID</UserId>` inside `LogonTrigger`. The behavior depends on the account and local policy; delete any task successfully registered with `schtasks /delete /tn <task-name> /f`.

## Cause

The trigger and principal have separate scopes. An omitted trigger UserId requests events for any user's logon; a non-elevated account may lack permission to register that broader trigger even though the action itself is configured to run as that account with least privilege.

## Workaround

Put the installing user's SID in the `LogonTrigger` as well as the principal. OpenCodex resolves that SID and emits it in the trigger. If a scoped registration still fails, inspect task ownership and local policy rather than assuming this specific cause.

## Verification note

The commit records the original Windows failure; the source-contract tests inspect generated XML and do not demonstrate a live registration. The reduced comparison above has not been run.

## Sources

- [lidge-jun/opencodex@a2979979b1](https://github.com/lidge-jun/opencodex/commit/a2979979b17c0de4ba1c85bbc7dd702c9c9a7757)
- [lidge-jun/opencodex@5d1c6bd0b4](https://github.com/lidge-jun/opencodex/commit/5d1c6bd0b4a1b0f27dee64ad65cee21ea586c215)
- [lidge-jun/opencodex: src/service.ts](https://github.com/lidge-jun/opencodex/blob/a2979979b17c0de4ba1c85bbc7dd702c9c9a7757/src/service.ts#L2303-L2324)
- [lidge-jun/opencodex: src/service/windows-taskxml.ts](https://github.com/lidge-jun/opencodex/blob/5d1c6bd0b4a1b0f27dee64ad65cee21ea586c215/src/service/windows-taskxml.ts#L210-L228)
- [learn.microsoft.com/en-us/windows/win32/taskschd/logontrigger-userid](https://learn.microsoft.com/en-us/windows/win32/taskschd/logontrigger-userid)
