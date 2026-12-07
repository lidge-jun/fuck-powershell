---
title: "Signal zero can count a zombie as a running process"
description: "processes landmine — silent (linux)"
sidebar:
  label: "zombie signal zero process alive"
---

<p class="case-eyebrow">processes · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#zombie-signal-zero">zombie-signal-zero</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux ubuntu env=wsl version-unrecorded · LilMGenius/show-me-the-env@1c88e22fd32df78e980cc2bafdd798c55a77b244</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">zombie signal zero</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">check process state</span></span></div></div>

## Symptom

OBSERVED in Ubuntu under WSL with Node 26.13.0: a killed grandchild was still a zombie in 2 of 40 runs, causing a tree-cleanup test to report it alive because signal zero succeeded.

## Repro

The cited test starts a detached grandchild, kills the tree at the deadline, and checks its PID using `process.kill(pid, 0)`. A delayed reaper can leave state `Z` at the check. This reproduction was not rerun here.

## Cause

A zombie has exited but retains a process-table entry until reaped; a successful existence probe does not mean it is executing. INFERRED: process state and PID identity must be interpreted together because PID reuse can race the check.

## Workaround

On Linux read `/proc/<pid>/stat` and treat state `Z` as no longer executing when that is the question. Reap owned children with wait; account for process disappearance, PID reuse and inaccessible state separately.

## Refs

- <https://github.com/LilMGenius/show-me-the-env/commit/1c88e22fd32df78e980cc2bafdd798c55a77b244>
- <https://github.com/LilMGenius/show-me-the-env/blob/1c88e22fd32df78e980cc2bafdd798c55a77b244/test/runtime.test.mjs#L117-L127>
