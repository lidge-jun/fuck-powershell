---
title: "A deleted running test binary cannot be relaunched by its old pathname"
description: "OBSERVED on Linux: a running test binary was deleted during its run, and launching the path returned by currentexe() failed with NotFound. The commit reports 24/24 passing runs with deletion after switching the child…"
fp: {"id":"linux-proc-self-exe-survives-unlink","category":"processes","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded · goat-si/goat@a41dc9cf5db65220bb9ccc668f740303d35f1642"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-proc-exe-unlinked","label":"proc exe unlinked"}],"fixes":[{"id":"workaround-proc-self-exe","label":"proc self exe"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/a41dc9cf5db65220bb9ccc668f740303d35f1642","label":"goat-si/goat@a41dc9cf5d"},{"url":"https://github.com/goat-si/goat/blob/a41dc9cf5db65220bb9ccc668f740303d35f1642/crates/goat2-host/src/lib.rs#L10-L20","label":"goat-si/goat: crates/goat2-host/src/lib.rs"}],"summary":"OBSERVED on Linux: a running test binary was deleted during its run, and launching the path returned by currentexe() failed with NotFound. The commit reports 24/24 passing runs with deletion after switching the child…","fixAnchor":"workaround","src":"cases/linux/processes/linux-proc-self-exe-survives-unlink.md","related":[{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"spawn-inaccessible-cwd","category":"processes","title":"A missing working directory can make an installed executable fail to spawn","os":["macos","linux"]},{"id":"xdg-open-missing-headless","category":"env-paths","title":"A missing xdg-open emits an asynchronous spawn error","os":["linux"]},{"id":"test-budget-sized-from-local-timing","category":"ci-agents","title":"A per-test timeout sized from a 450 ms local run kills a three-child test that takes 8-19 s on windows-latest, then the leftover children obscure the message","os":["windows"]}]}
---

## Symptom

OBSERVED on Linux: a running test binary was deleted during its run, and launching the path returned by `current_exe()` failed with NotFound. The commit reports 24/24 passing runs with deletion after switching the child launch to `/proc/self/exe`.

## Repro

The historical test starts a test binary, unlinks its executable while it is running, then has it spawn a copy of itself using `std::env::current_exe()`. That path no longer exists. Repeat using `/proc/self/exe` from the running process. This reproduction was not run in this drafting session.

## Cause

The directory entry is gone, even though the running process still has its executable open. On Linux, procfs exposes that running executable at `/proc/self/exe`. The old pathname and the procfs link are different ways of locating it.

## Workaround

Use `/proc/self/exe` for this Linux self-relaunch when procfs is mounted and accessible. Other platforms need their own strategy; this does not preserve arbitrary files deleted from disk.

## Sources

- [goat-si/goat@a41dc9cf5d](https://github.com/goat-si/goat/commit/a41dc9cf5db65220bb9ccc668f740303d35f1642)
- [goat-si/goat: crates/goat2-host/src/lib.rs](https://github.com/goat-si/goat/blob/a41dc9cf5db65220bb9ccc668f740303d35f1642/crates/goat2-host/src/lib.rs#L10-L20)
