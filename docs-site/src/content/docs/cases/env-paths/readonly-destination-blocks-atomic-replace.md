---
title: "A read-only destination can block an atomic replacement on Windows"
description: "OBSERVED: the source reports catalog sync skipped: EPERM ... while replacing a Windows catalog with a read-only attribute. It describes the diagnosis and retry in the implementation."
fp: {"id":"readonly-destination-blocks-atomic-replace","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[{"id":"error-eperm","label":"eperm"}],"mechanisms":[{"id":"mechanism-readonly-destination-blocks-atomic-replace","label":"readonly destination blocks atomic replace"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/a72c52220a49d1a9a9ca37b75ae5c3e7419e6ce2","label":"lidge-jun/opencodex@a72c52220a"},{"url":"https://github.com/lidge-jun/opencodex/blob/a72c52220a49d1a9a9ca37b75ae5c3e7419e6ce2/src/lib/codex-catalog-read-only.ts#L1-L19","label":"lidge-jun/opencodex: src/lib/codex-catalog-read-only.ts"}],"summary":"OBSERVED: the source reports catalog sync skipped: EPERM ... while replacing a Windows catalog with a read-only attribute. It describes the diagnosis and retry in the implementation.","fixAnchor":"workaround","src":"cases/windows/env-paths/readonly-destination-blocks-atomic-replace.md","related":[{"id":"tcc-orphan-becomes-responsible-process","category":"processes","title":"a macOS child whose parent exits loses the parent's privacy grants and prompts or is denied on its own","os":["macos"]},{"id":"tcc-grant-follows-binary-path","category":"permissions","title":"a macOS privacy grant belongs to the binary's path, so an update that renames the folder prompts again and blocks","os":["macos"]},{"id":"windowsapps-alias-eperm","category":"env-paths","title":"a WindowsApps alias on PATH spawns EPERM while passing every readability and reparse-point probe","os":["windows"]},{"id":"file-symlink-needs-privilege","category":"env-paths","title":"Creating a Windows file symlink can require a privilege or Developer Mode","os":["windows"]},{"id":"fsync-readonly-handle-eperm","category":"env-paths","title":"fsyncSync on a handle opened with 'r' throws EPERM on Windows, so a durable write that reopens read-only to flush fails only there","os":["windows"]}]}
---

## Symptom

OBSERVED: the source reports `catalog sync skipped: EPERM ...` while replacing a Windows catalog with a read-only attribute. It describes the diagnosis and retry in the implementation.

## Repro

In a disposable Windows directory create a destination and a sibling temporary file. Set the destination attribute with `attrib +R destination.txt`; attempt `require('node:fs').renameSync('temp.txt','destination.txt')` from Node. Clear the attribute with `attrib -R destination.txt` and retry. This standalone sketch is inferred, not independently verified in this lane.

## Cause

The destination read-only file attribute can prevent replacement on Windows, independently of an open-handle sharing conflict.

## Workaround

For a destination the application owns, inspect the attribute after a permission refusal, clear it deliberately if the application policy permits, then retry once. Preserve unrelated errors and avoid changing unrelated files.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Sources

- [lidge-jun/opencodex@a72c52220a](https://github.com/lidge-jun/opencodex/commit/a72c52220a49d1a9a9ca37b75ae5c3e7419e6ce2)
- [lidge-jun/opencodex: src/lib/codex-catalog-read-only.ts](https://github.com/lidge-jun/opencodex/blob/a72c52220a49d1a9a9ca37b75ae5c3e7419e6ce2/src/lib/codex-catalog-read-only.ts#L1-L19)
