---
id: windows-unix-socket-lstat-eacces
title: "A working Windows Unix socket can be listed while lstat denies access"
category: env-paths
versions: "both"
failure: hard-error
context: [script, ci, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/a16e380afe19e1ae125e1c268785b2225c42711e
  - https://github.com/lidge-jun/opencodex/blob/a16e380afe19e1ae125e1c268785b2225c42711e/devlog/_plan/261121_fb2100_remote_link_auth/040_windows_control_socket.md#L9-L18
ontology:
  affects: [env-windows, runtime-node]
  manifests_as: [error-access-denied]
  caused_by: [mechanism-windows-unix-socket-lstat-eacces]
---

# A working Windows Unix socket can be listed while lstat denies access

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
