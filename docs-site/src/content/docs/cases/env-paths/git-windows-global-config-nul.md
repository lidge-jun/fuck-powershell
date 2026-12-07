---
title: "Git for Windows can reject NUL as the global config file"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "git windows global config nul"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#git-windows-global-config-nul">git-windows-global-config-nul</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">EINVAL</span></div><div class="row"><span class="k">Mechanism</span><span class="v">git windows global config nul</span></div></div>

## Symptom

OBSERVED: the commit records Git for Windows 2.56 returning `fatal: unable to access 'NUL': Invalid argument` with `GIT_CONFIG_GLOBAL=NUL`, breaking fixture setup.

## Repro

In a disposable PowerShell session with Git for Windows 2.56, run `$env:GIT_CONFIG_GLOBAL='NUL'; git config --global --list`, then set it to `/dev/null` and repeat. Restore the original environment value afterward. This independent sketch has not been executed in this lane.

## Cause

The commit reports that Git for Windows rejects the Windows device spelling in this config-path use while its compatibility layer maps `/dev/null` to its null device; it does not identify the exact rejection implementation.

## Workaround

For this Git configuration override use `/dev/null` on the tested Git for Windows version, and check command success. A nonexistent file is not always equivalent to an empty global config.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/9a15cf2d8d5e48891d10830f68981a34be156a4b>
- <https://github.com/lidge-jun/opencodex/blob/9a15cf2d8d5e48891d10830f68981a34be156a4b/tests/helpers/git-fixture.ts#L14-L22>
