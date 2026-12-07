---
title: "A missing working directory can make an installed executable fail to spawn"
description: "OBSERVED on Linux: an installed executable failed to spawn with EACCES when its inherited working directory was /root and inaccessible to the process user. The diagnosis incorrectly reported the executable as missing.…"
fp: {"id":"spawn-inaccessible-cwd","category":"processes","os":["macos","linux"],"versions":null,"applies":{},"appliesSummary":"macos · linux","verifiedOn":["macos not-observed · platform of incident unrecorded","linux version-unrecorded · goat-si/goat#2408"],"failure":"misleading-error","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-spawn-inaccessible-cwd","label":"spawn inaccessible cwd"}],"fixes":[{"id":"workaround-spawn-inaccessible-cwd","label":"spawn inaccessible cwd"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/0a5a20914dab89582732e224ad5c4ba14851fd0d","label":"goat-si/goat@0a5a20914d"},{"url":"https://github.com/goat-si/goat/blob/0a5a20914dab89582732e224ad5c4ba14851fd0d/apps/server/src/cli/serverWorkingDirectory.ts#L8-L40","label":"goat-si/goat: apps/server/src/cli/serverWorkingDirectory.ts"},{"url":"https://github.com/goat-si/goat/pull/2408","label":"goat-si/goat#2408"}],"summary":"OBSERVED on Linux: an installed executable failed to spawn with EACCES when its inherited working directory was /root and inaccessible to the process user. The diagnosis incorrectly reported the executable as missing.…","fixAnchor":"workaround","src":"cases/cross-platform/processes/spawn-inaccessible-cwd.md","related":[{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"linux-proc-self-exe-survives-unlink","category":"processes","title":"A deleted running test binary cannot be relaunched by its old pathname","os":["linux"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"xdg-open-missing-headless","category":"env-paths","title":"A missing xdg-open emits an asynchronous spawn error","os":["linux"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]}]}
---

## Symptom

OBSERVED on Linux: an installed executable failed to spawn with EACCES when its inherited working directory was /root and inaccessible to the process user. The diagnosis incorrectly reported the executable as missing. The change also covers deleted working directories.

## Repro

Not run: configure a subprocess with a nonexistent cwd and launch an existing executable, such as /bin/echo. Compare with a launch using an accessible cwd.

## Cause

INFERRED: process creation must establish the requested working directory before executing the command; failure of that step can surface through the same spawn error channel as a missing executable. A deleted inherited directory can also make cwd resolution fail.

## Workaround

Check the working directory separately from executable lookup. Choose an accessible home directory or root for background launches, and report the actual failing path. Changing cwd can alter relative path semantics.

## Sources

- [goat-si/goat@0a5a20914d](https://github.com/goat-si/goat/commit/0a5a20914dab89582732e224ad5c4ba14851fd0d)
- [goat-si/goat: apps/server/src/cli/serverWorkingDirectory.ts](https://github.com/goat-si/goat/blob/0a5a20914dab89582732e224ad5c4ba14851fd0d/apps/server/src/cli/serverWorkingDirectory.ts#L8-L40)
- [goat-si/goat#2408](https://github.com/goat-si/goat/pull/2408)
