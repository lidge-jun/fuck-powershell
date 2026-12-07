---
title: "Replacing PATH while keeping MSYSTEM can break Git subprocesses"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "git bash msystem PATH mismatch"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#msystem-path-mismatch">msystem-path-mismatch</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">GIT PROCESS CRASH</span></div><div class="row"><span class="k">Mechanism</span><span class="v">msystem path mismatch</span></div></div>

## Symptom

OBSERVED: the test comment reports Git 2.55.0.windows.5 died with 0xC0000005 and no output starting git-receive-pack after PATH was replaced while MSYSTEM remained inherited.

## Repro

From Git Bash, run Node with a temporary local Git repository and local bare remote. Spawn Git for a push with an environment that retains MSYSTEM but replaces PATH with only the Git executable directory and Node directory, excluding Git usr/bin and mingw64/bin. Compare a run with MSYSTEM removed. This minimal sketch is unverified and depends on Git version and installation layout.

## Cause

The commit attributes the failure to Git not adding its shell directories when MSYSTEM is already set. The precise causal chain has not been independently checked.

## Workaround

When constructing a reduced environment, clear MSYSTEM or preserve the matching Git Bash directories. Test the actual push on the supported Git installation.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Refs

- <https://github.com/LilMGenius/show-me-the-env/commit/ede422f01fa736ca06dc81fb6bf23a20e5249f76>
- <https://github.com/LilMGenius/show-me-the-env/blob/ede422f01fa736ca06dc81fb6bf23a20e5249f76/test/snapshot.test.mjs#L33-L41>
