---
title: "A detached descendant can escape a process-group cleanup"
description: "processes landmine — silent (linux)"
sidebar:
  label: "setsid escapes process group cleanup"
---

<p class="case-eyebrow">processes · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#detached-descendant-group">detached-descendant-group</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux ubuntu env=wsl version-unrecorded · LilMGenius/show-me-the-env@f1346a3313ed9e0d9d78c5bf7a0750766c18f40b</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">detached descendant group</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">kill process tree</span></span></div></div>

## Symptom

OBSERVED in a local CI replay: a detached grandchild outlived a deadline under load. A growing-tree test was red before the cleanup change and green in six WSL Ubuntu runs after it.

## Repro

The cited test repeatedly spawns detached descendants while a deadline fires and checks the recorded PIDs after cleanup. It was not rerun in this drafting lane.

## Cause

INFERRED: a detached child can enter a new session and process group, so signalling the original group alone does not reach it. A one-time descendant snapshot can also miss a concurrent fork.

## Workaround

Track owned descendants, discover new descendants while ending the tree, and wait for them to stop executing. The cited Linux implementation stops each member, reads its children, kills the discovered members and waits with a bounded limit; failures and permission limits can prevent complete cleanup. PID reuse also needs consideration.

## Refs

- <https://github.com/LilMGenius/show-me-the-env/commit/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b>
- <https://github.com/LilMGenius/show-me-the-env/blob/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b/test/runtime.test.mjs#L137-L167>
- <https://github.com/LilMGenius/show-me-the-env/blob/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b/src/runtime.mjs#L157-L190>
