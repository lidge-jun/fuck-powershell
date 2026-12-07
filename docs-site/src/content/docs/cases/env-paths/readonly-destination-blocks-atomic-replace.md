---
title: "A read-only destination can block an atomic replacement on Windows"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "readonly destination blocks atomic replace"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#readonly-destination-blocks-atomic-replace">readonly-destination-blocks-atomic-replace</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">EPERM</span></div><div class="row"><span class="k">Mechanism</span><span class="v">readonly destination blocks atomic replace</span></div></div>

## Symptom

OBSERVED: the source reports `catalog sync skipped: EPERM ...` while replacing a Windows catalog with a read-only attribute. It describes the diagnosis and retry in the implementation.

## Repro

In a disposable Windows directory create a destination and a sibling temporary file. Set the destination attribute with `attrib +R destination.txt`; attempt `require('node:fs').renameSync('temp.txt','destination.txt')` from Node. Clear the attribute with `attrib -R destination.txt` and retry. This standalone sketch is inferred, not independently verified in this lane.

## Cause

The destination read-only file attribute can prevent replacement on Windows, independently of an open-handle sharing conflict.

## Workaround

For a destination the application owns, inspect the attribute after a permission refusal, clear it deliberately if the application policy permits, then retry once. Preserve unrelated errors and avoid changing unrelated files.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/a72c52220a49d1a9a9ca37b75ae5c3e7419e6ce2>
- <https://github.com/lidge-jun/opencodex/blob/a72c52220a49d1a9a9ca37b75ae5c3e7419e6ce2/src/lib/codex-catalog-read-only.ts#L1-L19>
