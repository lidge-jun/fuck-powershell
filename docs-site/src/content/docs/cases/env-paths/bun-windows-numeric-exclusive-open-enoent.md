---
title: "Numeric exclusive-create flags can fail to create a file in Bun on Windows"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "bun windows numeric exclusive open ENOENT"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#bun-windows-numeric-exclusive-open-enoent">bun-windows-numeric-exclusive-open-enoent</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">ENOENT</span></div><div class="row"><span class="k">Mechanism</span><span class="v">bun windows numeric exclusive open enoent</span></div></div>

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

## Refs

- <https://github.com/lidge-jun/opencodex/commit/6188458ae3f4fd84ef57344b60cf3ceeed80aa6f>
- <https://github.com/lidge-jun/opencodex/blob/6188458ae3f4fd84ef57344b60cf3ceeed80aa6f/src/config/atomic-write.ts#L115-L126>
