---
title: "a macOS child whose parent exits loses the parent's privacy grants and prompts or is denied on its own"
description: "A host process holds a privacy grant (for example Removable Volumes) and starts shells, git or other tools that read the protected folder. While the host runs, the children work. When the host stops or restarts and a…"
fp: {"id":"tcc-orphan-becomes-responsible-process","category":"processes","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 27.0 · goat-si/goat#4135"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-tcc-prompt-hang","label":"tcc prompt hang"},{"id":"error-eperm","label":"eperm"}],"mechanisms":[{"id":"mechanism-tcc-responsible-process","label":"tcc responsible process"}],"fixes":[{"id":"workaround-keep-responsible-parent-alive","label":"keep responsible parent alive"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/4135","label":"goat-si/goat#4135"},{"url":"https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L8-L25","label":"goat-si/goat: docs/design/macos-tcc-external-volumes.md"},{"url":"https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L33-L43","label":"goat-si/goat: docs/design/macos-tcc-external-volumes.md"},{"url":"https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L98-L100","label":"goat-si/goat: docs/design/macos-tcc-external-volumes.md"},{"url":"https://github.com/goat-si/goat/issues/2008","label":"goat-si/goat#2008"},{"url":"https://github.com/goat-si/goat/issues/1208","label":"goat-si/goat#1208"},{"url":"https://github.com/goat-si/goat/issues/1174","label":"goat-si/goat#1174"},{"url":"https://github.com/goat-si/goat/commit/0a3d509511019e3113f0b31e220fc1e17e828fcc","label":"goat-si/goat@0a3d509511"},{"url":"https://github.com/goat-si/goat/commit/4039d6c1169aff3bd45b5f5f9060e2a17aebfbda","label":"goat-si/goat@4039d6c116"},{"url":"https://github.com/goat-si/goat/commit/4cc688d041a39aa3832950b37199fae8ba3f1ce9","label":"goat-si/goat@4cc688d041"},{"url":"https://github.com/goat-si/goat/commit/9c49abc63c25fcde2079044568fca871fe1ad113","label":"goat-si/goat@9c49abc63c"},{"url":"https://github.com/goat-si/goat/commit/b7af720e0fc27ec4fc300e5c4b42d43c847e1220","label":"goat-si/goat@b7af720e0f"},{"url":"https://github.com/goat-si/goat/commit/c555dc73bf7345cde42cadb227d2e04be368a936","label":"goat-si/goat@c555dc73bf"},{"url":"https://github.com/goat-si/goat/commit/e7fcfc55a9e76474a17e9f14734d9eaeca97a8da","label":"goat-si/goat@e7fcfc55a9"},{"url":"https://github.com/goat-si/goat/commit/efc4416b6dd82e2f0d12fae464a99c7e234bb768","label":"goat-si/goat@efc4416b6d"}],"summary":"A host process holds a privacy grant (for example Removable Volumes) and starts shells, git or other tools that read the protected folder. While the host runs, the children work. When the host stops or restarts and a…","fixAnchor":"workaround","src":"cases/macos/processes/tcc-orphan-becomes-responsible-process.md","related":[{"id":"tcc-grant-follows-binary-path","category":"permissions","title":"a macOS privacy grant belongs to the binary's path, so an update that renames the folder prompts again and blocks","os":["macos"]},{"id":"macos-disclaimed-executable-external-volume-hang","category":"permissions","title":"A self-responsible executable on an external volume can hang before main","os":["macos"]},{"id":"readonly-destination-blocks-atomic-replace","category":"env-paths","title":"A read-only destination can block an atomic replacement on Windows","os":["windows"]},{"id":"windowsapps-alias-eperm","category":"env-paths","title":"a WindowsApps alias on PATH spawns EPERM while passing every readability and reparse-point probe","os":["windows"]},{"id":"file-symlink-needs-privilege","category":"env-paths","title":"Creating a Windows file symlink can require a privilege or Developer Mode","os":["windows"]}]}
---

## Symptom

A host process holds a privacy grant (for example Removable Volumes) and starts shells, git or
other tools that read the protected folder. While the host runs, the children work. When the
host stops or restarts and a child keeps running, that child's next access to the same folder
either fails at once (a system tool such as `/usr/bin/git`) or raises a new prompt in the child's
own name and blocks.

## Repro

Measured on macOS 27.0 with tccd's log open (`log stream --predicate 'subsystem == "com.apple.TCC"'`):

1. A granted parent starts a child that sleeps, then reads a file on the external volume.
2. Control: the parent stays alive; the read is attributed to the parent and allowed.
3. The parent exits before the read: the child is now its own responsible process. An Apple
   platform binary is denied immediately ("Platform binary prompting is Deny"); any other binary
   prompts and the read blocks.

## Cause

TCC attributes each request to the responsible process, normally the app or launchd job that
started the chain, and checks that process's grant. When the responsible process exits, a
surviving child becomes responsible for itself and is judged by its own binary, which has no
grant. Daemons that are handed to launchd, or started with responsibility disclaimed, are their
own responsible process from the start.

## Workaround

- Keep the process that holds the grant alive while its children touch protected locations,
  and stop children before (or together with) the parent.
- A child that must outlive its parent (a terminal server, a daemon) needs its own stable
  identity and its own one-time grant: start it deliberately as its own responsible process from
  a stable path (see tcc-grant-follows-binary-path).
- Treat an immediate EPERM from a system tool after a parent restart as this case, not as a
  file permission problem.

## Sources

- [goat-si/goat#4135](https://github.com/goat-si/goat/pull/4135)
- [goat-si/goat: docs/design/macos-tcc-external-volumes.md](https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L8-L25)
- [goat-si/goat: docs/design/macos-tcc-external-volumes.md](https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L33-L43)
- [goat-si/goat: docs/design/macos-tcc-external-volumes.md](https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L98-L100)
- [goat-si/goat#2008](https://github.com/goat-si/goat/issues/2008)
- [goat-si/goat#1208](https://github.com/goat-si/goat/issues/1208)
- [goat-si/goat#1174](https://github.com/goat-si/goat/issues/1174)
- [goat-si/goat@0a3d509511](https://github.com/goat-si/goat/commit/0a3d509511019e3113f0b31e220fc1e17e828fcc)
- [goat-si/goat@4039d6c116](https://github.com/goat-si/goat/commit/4039d6c1169aff3bd45b5f5f9060e2a17aebfbda)
- [goat-si/goat@4cc688d041](https://github.com/goat-si/goat/commit/4cc688d041a39aa3832950b37199fae8ba3f1ce9)
- [goat-si/goat@9c49abc63c](https://github.com/goat-si/goat/commit/9c49abc63c25fcde2079044568fca871fe1ad113)
- [goat-si/goat@b7af720e0f](https://github.com/goat-si/goat/commit/b7af720e0fc27ec4fc300e5c4b42d43c847e1220)
- [goat-si/goat@c555dc73bf](https://github.com/goat-si/goat/commit/c555dc73bf7345cde42cadb227d2e04be368a936)
- [goat-si/goat@e7fcfc55a9](https://github.com/goat-si/goat/commit/e7fcfc55a9e76474a17e9f14734d9eaeca97a8da)
- [goat-si/goat@efc4416b6d](https://github.com/goat-si/goat/commit/efc4416b6dd82e2f0d12fae464a99c7e234bb768)
