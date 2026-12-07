---
title: "A working Windows Unix socket can be listed while lstat denies access"
description: "OBSERVED: the project measured on Windows 11 with Bun 1.3.14: socket requests returned 200, lstat returned EACCES, existsSync returned false, and readdirSync listed the name. An ordinary file in the directory could be…"
fp: {"id":"windows-unix-socket-lstat-eacces","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[{"id":"error-access-denied","label":"access denied"}],"mechanisms":[{"id":"mechanism-windows-unix-socket-lstat-eacces","label":"windows unix socket lstat eacces"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/a16e380afe19e1ae125e1c268785b2225c42711e","label":"lidge-jun/opencodex@a16e380afe"},{"url":"https://github.com/lidge-jun/opencodex/blob/a16e380afe19e1ae125e1c268785b2225c42711e/devlog/_plan/261121_fb2100_remote_link_auth/040_windows_control_socket.md#L9-L18","label":"lidge-jun/opencodex: devlog/_plan/261121_fb2100_remote_link_auth/040_windows_control_socket.md"}],"summary":"OBSERVED: the project measured on Windows 11 with Bun 1.3.14: socket requests returned 200, lstat returned EACCES, existsSync returned false, and readdirSync listed the name. An ordinary file in the directory could be…","fixAnchor":"workaround","src":"cases/windows/env-paths/windows-unix-socket-lstat-eacces.md","related":[{"id":"umask-private-file-group-writable","category":"permissions","title":"a permissive umask can leave private files group writable","os":["linux","macos"]},{"id":"read-sharing-violation-during-replace","category":"env-paths","title":"A reader can be denied while a Windows file is being replaced","os":["windows"]},{"id":"rust-append-handle-cannot-truncate","category":"env-paths","title":"A Rust append handle cannot truncate a file on Windows","os":["windows"]},{"id":"versioned-task-action-standard-token","category":"env-paths","title":"a scheduled task whose action names a versioned folder must be rewritten on every update, and a standard-token updater cannot rewrite a task registered elevated","os":["windows"]},{"id":"schtasks-unscoped-logon-trigger","category":"ci-agents","title":"an unscoped logon trigger can make standard-user task registration fail","os":["windows"]}]}
---

## Symptom

OBSERVED: the project measured on Windows 11 with Bun 1.3.14: socket requests returned 200, `lstat` returned `EACCES`, `existsSync` returned false, and `readdirSync` listed the name. An ordinary file in the directory could be statted.

## Repro

On Windows with Bun, create an empty temporary directory, bind `Bun.serve({ unix: socketPath, fetch: () => new Response('ok') })` to a short path in it, then compare `readdirSync(dir)`, `lstatSync(socketPath)` and `existsSync(socketPath)` from `node:fs`; stop the server afterward. The project report is a measured result; this independent sketch has not been run here.

## Cause

The source identifies the socket entry as an AF_UNIX reparse point; the observed metadata failure is specific to the reported host and runtime combination.

## Workaround

Handle the metadata failure explicitly, and use directory listing as additional evidence. EACCES alone does not prove an entry is a socket or safe to remove; secure and validate the containing directory and ownership.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Sources

- [lidge-jun/opencodex@a16e380afe](https://github.com/lidge-jun/opencodex/commit/a16e380afe19e1ae125e1c268785b2225c42711e)
- [lidge-jun/opencodex: devlog/_plan/261121_fb2100_remote_link_auth/040_windows_control_socket.md](https://github.com/lidge-jun/opencodex/blob/a16e380afe19e1ae125e1c268785b2225c42711e/devlog/_plan/261121_fb2100_remote_link_auth/040_windows_control_socket.md#L9-L18)
