---
title: "Creating a Windows file symlink can require a privilege or Developer Mode"
description: "OBSERVED: the commit says four fixture cases failed before their assertions because creating a file symlink needs Developer Mode or administrative privilege on that host. The test probes EPERM and skips explicitly."
fp: {"id":"file-symlink-needs-privilege","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[{"id":"error-eperm","label":"eperm"}],"mechanisms":[{"id":"mechanism-file-symlink-needs-privilege","label":"file symlink needs privilege"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/a6de95a679b5b515bf9ed294ae812001730ac450","label":"lidge-jun/opencodex@a6de95a679"},{"url":"https://github.com/lidge-jun/opencodex/blob/a6de95a679b5b515bf9ed294ae812001730ac450/tests/responses-state.test.ts#L58-L78","label":"lidge-jun/opencodex: tests/responses-state.test.ts"},{"url":"https://github.com/goat-si/goat/commit/086348793ea0ea8f6c79bfd349642a8f6a16c671","label":"goat-si/goat@086348793e"},{"url":"https://github.com/goat-si/goat/blob/086348793ea0ea8f6c79bfd349642a8f6a16c671/crates/goat2-engine-acp/src/agents/antigravity_user_files.rs#L147-L150","label":"goat-si/goat: crates/goat2-engine-acp/src/agents/antigravity_user_files.rs"},{"url":"https://github.com/lidge-jun/opencodex/commit/c3882214f48fb99a53ed10644ef3756ac688f893","label":"lidge-jun/opencodex@c3882214f4"},{"url":"https://github.com/lidge-jun/opencodex/commit/cac1192506a4d2e3a1aafe0a7764ab8d65789abc","label":"lidge-jun/opencodex@cac1192506"},{"url":"https://github.com/lidge-jun/opencodex/commit/51857c9f0363d87b0a12360ffc03091517325e06","label":"lidge-jun/opencodex@51857c9f03"}],"summary":"OBSERVED: the commit says four fixture cases failed before their assertions because creating a file symlink needs Developer Mode or administrative privilege on that host. The test probes EPERM and skips explicitly.","fixAnchor":"workaround","src":"cases/windows/env-paths/file-symlink-needs-privilege.md","related":[{"id":"tcc-orphan-becomes-responsible-process","category":"processes","title":"a macOS child whose parent exits loses the parent's privacy grants and prompts or is denied on its own","os":["macos"]},{"id":"tcc-grant-follows-binary-path","category":"permissions","title":"a macOS privacy grant belongs to the binary's path, so an update that renames the folder prompts again and blocks","os":["macos"]},{"id":"readonly-destination-blocks-atomic-replace","category":"env-paths","title":"A read-only destination can block an atomic replacement on Windows","os":["windows"]},{"id":"windowsapps-alias-eperm","category":"env-paths","title":"a WindowsApps alias on PATH spawns EPERM while passing every readability and reparse-point probe","os":["windows"]},{"id":"fsync-readonly-handle-eperm","category":"env-paths","title":"fsyncSync on a handle opened with 'r' throws EPERM on Windows, so a durable write that reopens read-only to flush fails only there","os":["windows"]}]}
---

## Symptom

OBSERVED: the commit says four fixture cases failed before their assertions because creating a file symlink needs Developer Mode or administrative privilege on that host. The test probes `EPERM` and skips explicitly.

## Repro

On Windows under a standard account without Developer Mode or symbolic-link privilege, in an empty temporary directory, run Node `require('node:fs').symlinkSync('target.txt', 'link.txt', 'file')`. On an account allowed to create links, the same call can succeed. This standalone reproduction has not been independently run here.

## Cause

Windows restricts symbolic-link creation based on privilege and configuration; support cannot be inferred merely from the filesystem.

## Workaround

Probe the capability and report or handle denial explicitly. Enable the relevant capability when appropriate; do not treat a skipped link test as a successful test of link behavior.

GOAT's profile preparation copies user rule files on Windows; its source comments that links need elevation. It refreshes those copies on launch and preserves files the profile owns or has edited. Copying is an option when live link semantics are not required; this source does not record an actual privilege failure.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Sources

- [lidge-jun/opencodex@a6de95a679](https://github.com/lidge-jun/opencodex/commit/a6de95a679b5b515bf9ed294ae812001730ac450)
- [lidge-jun/opencodex: tests/responses-state.test.ts](https://github.com/lidge-jun/opencodex/blob/a6de95a679b5b515bf9ed294ae812001730ac450/tests/responses-state.test.ts#L58-L78)
- [goat-si/goat@086348793e](https://github.com/goat-si/goat/commit/086348793ea0ea8f6c79bfd349642a8f6a16c671)
- [goat-si/goat: crates/goat2-engine-acp/src/agents/antigravity_user_files.rs](https://github.com/goat-si/goat/blob/086348793ea0ea8f6c79bfd349642a8f6a16c671/crates/goat2-engine-acp/src/agents/antigravity_user_files.rs#L147-L150)
- [lidge-jun/opencodex@c3882214f4](https://github.com/lidge-jun/opencodex/commit/c3882214f48fb99a53ed10644ef3756ac688f893)
- [lidge-jun/opencodex@cac1192506](https://github.com/lidge-jun/opencodex/commit/cac1192506a4d2e3a1aafe0a7764ab8d65789abc)
- [lidge-jun/opencodex@51857c9f03](https://github.com/lidge-jun/opencodex/commit/51857c9f0363d87b0a12360ffc03091517325e06)
