---
title: "Signal zero can count a zombie as a running process"
description: "OBSERVED in Ubuntu under WSL with Node 26.13.0: a killed grandchild was still a zombie in 2 of 40 runs, causing a tree-cleanup test to report it alive because signal zero succeeded."
fp: {"id":"zombie-signal-zero-process-alive","category":"processes","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux ubuntu env=wsl version-unrecorded · LilMGenius/show-me-the-env@1c88e22fd32df78e980cc2bafdd798c55a77b244"],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-zombie-signal-zero","label":"zombie signal zero"}],"fixes":[{"id":"workaround-check-process-state","label":"check process state"}],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/show-me-the-env/commit/1c88e22fd32df78e980cc2bafdd798c55a77b244","label":"LilMGenius/show-me-the-env@1c88e22fd3"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/1c88e22fd32df78e980cc2bafdd798c55a77b244/test/runtime.test.mjs#L117-L127","label":"LilMGenius/show-me-the-env: test/runtime.test.mjs"},{"url":"https://github.com/goat-si/goat/issues/617","label":"goat-si/goat#617"}],"summary":"OBSERVED in Ubuntu under WSL with Node 26.13.0: a killed grandchild was still a zombie in 2 of 40 runs, causing a tree-cleanup test to report it alive because signal zero succeeded.","fixAnchor":"workaround","src":"cases/linux/processes/zombie-signal-zero-process-alive.md","related":[]}
---

## Symptom

OBSERVED in Ubuntu under WSL with Node 26.13.0: a killed grandchild was still a zombie in 2 of 40 runs, causing a tree-cleanup test to report it alive because signal zero succeeded.

## Repro

The cited test starts a detached grandchild, kills the tree at the deadline, and checks its PID using `process.kill(pid, 0)`. A delayed reaper can leave state `Z` at the check. This reproduction was not rerun here.

## Cause

A zombie has exited but retains a process-table entry until reaped; a successful existence probe does not mean it is executing. INFERRED: process state and PID identity must be interpreted together because PID reuse can race the check.

## Workaround

On Linux read `/proc/<pid>/stat` and treat state `Z` as no longer executing when that is the question. Reap owned children with wait; account for process disappearance, PID reuse and inaccessible state separately.

## Sources

- [LilMGenius/show-me-the-env@1c88e22fd3](https://github.com/LilMGenius/show-me-the-env/commit/1c88e22fd32df78e980cc2bafdd798c55a77b244)
- [LilMGenius/show-me-the-env: test/runtime.test.mjs](https://github.com/LilMGenius/show-me-the-env/blob/1c88e22fd32df78e980cc2bafdd798c55a77b244/test/runtime.test.mjs#L117-L127)
- [goat-si/goat#617](https://github.com/goat-si/goat/issues/617)
