---
title: "Numeric exclusive-create flags can fail to create a file in Bun on Windows"
description: "OBSERVED: the commit reports ENOENT on private config temporary writes with numeric OWRONLY | OCREAT | OEXCL under Bun on Windows. The commit does not identify the affected Bun version."
fp: {"id":"bun-windows-numeric-exclusive-open-enoent","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-bun-windows-numeric-exclusive-open-enoent","label":"bun windows numeric exclusive open enoent"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/6188458ae3f4fd84ef57344b60cf3ceeed80aa6f","label":"lidge-jun/opencodex@6188458ae3"},{"url":"https://github.com/lidge-jun/opencodex/blob/6188458ae3f4fd84ef57344b60cf3ceeed80aa6f/src/config/atomic-write.ts#L115-L126","label":"lidge-jun/opencodex: src/config/atomic-write.ts"}],"summary":"OBSERVED: the commit reports ENOENT on private config temporary writes with numeric OWRONLY | OCREAT | OEXCL under Bun on Windows. The commit does not identify the affected Bun version.","fixAnchor":"workaround","src":"cases/windows/env-paths/bun-windows-numeric-exclusive-open-enoent.md","related":[{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"spawn-inaccessible-cwd","category":"processes","title":"A missing working directory can make an installed executable fail to spawn","os":["macos","linux"]},{"id":"xdg-open-missing-headless","category":"env-paths","title":"A missing xdg-open emits an asynchronous spawn error","os":["linux"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]}]}
---

## Symptom

OBSERVED: the commit reports `ENOENT` on private config temporary writes with numeric `O_WRONLY | O_CREAT | O_EXCL` under Bun on Windows. The commit does not identify the affected Bun version.

## Repro

On an affected Bun for Windows, use `fs.openSync` on a nonexistent temporary path with `fs.constants.O_WRONLY | fs.constants.O_CREAT | fs.constants.O_EXCL`; compare a separate nonexistent path using the string flag `wx`. Close any returned descriptor and clean up. This standalone reproduction is inferred, and the affected Bun version needs confirmation.

## Cause

The commit attributes the failure to Bun translating the numeric flag combination without the creation bit. The affected version and internal implementation are not established in this lane.

## Workaround

Use `openSync(path, "wx", 0o600)` for exclusive creation; independently apply Windows ACL protections where needed. The extra truncation flag cannot truncate an already existing entry when exclusive creation rejects it.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Sources

- [lidge-jun/opencodex@6188458ae3](https://github.com/lidge-jun/opencodex/commit/6188458ae3f4fd84ef57344b60cf3ceeed80aa6f)
- [lidge-jun/opencodex: src/config/atomic-write.ts](https://github.com/lidge-jun/opencodex/blob/6188458ae3f4fd84ef57344b60cf3ceeed80aa6f/src/config/atomic-write.ts#L115-L126)
