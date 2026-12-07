---
id: zombie-signal-zero-process-alive
title: "Signal zero can count a zombie as a running process"
category: processes
os: [linux]
failure: silent
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "linux ubuntu env=wsl version-unrecorded · LilMGenius/show-me-the-env@1c88e22fd32df78e980cc2bafdd798c55a77b244"
refs:
  - https://github.com/LilMGenius/show-me-the-env/commit/1c88e22fd32df78e980cc2bafdd798c55a77b244
  - https://github.com/LilMGenius/show-me-the-env/blob/1c88e22fd32df78e980cc2bafdd798c55a77b244/test/runtime.test.mjs#L117-L127
  - https://github.com/goat-si/goat/issues/617
ontology:
  affects: [env-linux]
  caused_by: [mechanism-zombie-signal-zero]
  mitigated_by: [workaround-check-process-state]
---

# Signal zero can count a zombie as a running process

## Symptom

OBSERVED in Ubuntu under WSL with Node 26.13.0: a killed grandchild was still a zombie in 2 of 40 runs, causing a tree-cleanup test to report it alive because signal zero succeeded.

## Repro

The cited test starts a detached grandchild, kills the tree at the deadline, and checks its PID using `process.kill(pid, 0)`. A delayed reaper can leave state `Z` at the check. This reproduction was not rerun here.

## Cause

A zombie has exited but retains a process-table entry until reaped; a successful existence probe does not mean it is executing. INFERRED: process state and PID identity must be interpreted together because PID reuse can race the check.

## Workaround

On Linux read `/proc/<pid>/stat` and treat state `Z` as no longer executing when that is the question. Reap owned children with wait; account for process disappearance, PID reuse and inaccessible state separately.
