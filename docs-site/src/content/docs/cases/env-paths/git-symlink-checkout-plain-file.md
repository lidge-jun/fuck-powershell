---
title: "Git can check out a symbolic link as a plain file containing its target"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "git symlink checkout plain file"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#git-symlink-checkout-plain-file">git-symlink-checkout-plain-file</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">git symlink checkout plain file</span></div></div>

## Symptom

OBSERVED: the audit source says Git with `core.symlinks=false` checks out a link as a plain file holding its target path. No incident or captured failure is recorded.

## Repro

In a disposable Git repository containing a committed symbolic link `link.txt` to `target.txt`, clone it with `git -c core.symlinks=false clone <source> <clone>` and inspect `link.txt`: its bytes are the stored link text. A repository containing a link can be prepared on a system with link support. This standalone reproduction has not been run here.

## Cause

With core.symlinks disabled, Git preserves the link text as a regular file rather than creating a working-tree symbolic link.

## Workaround

Enable Git symlink support and re-check out only when platform capabilities and policy allow it. If interpreting a known link stub, validate the target and containment rather than treating arbitrary file contents as a trusted path.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.

## Refs

- <https://github.com/LilMGenius/paperthin/commit/db1ffb038ff393dfd2b9bfea384ccf382c9ae1bd>
- <https://github.com/LilMGenius/paperthin/blob/db1ffb038ff393dfd2b9bfea384ccf382c9ae1bd/skills/breadth/re0-readme/scripts/audit.mjs#L583-L590>
