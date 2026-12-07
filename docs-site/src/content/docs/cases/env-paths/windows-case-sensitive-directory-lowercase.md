---
title: "Lowercasing Windows paths can merge distinct case-sensitive directories"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "windows case sensitive directory lowercase"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#case-sensitive-windows-directory">case-sensitive-windows-directory</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">case sensitive windows directory</span></div></div>

## Symptom

OBSERVED: the commit states that lowercasing before containment could allow a case-sensitive sibling such as `PROJECT` to pass as the project directory. It does not record an exploited access.

## Repro

In a disposable NTFS directory, enable per-directory case sensitivity with `fsutil file setCaseSensitiveInfo <directory> enable` where permitted, create distinct children `project` and `PROJECT`, and compare their full names after JavaScript `toLowerCase()`. They collapse to the same string. This standalone sketch has not been run here.

## Cause

Windows supports case-sensitive directories, so folding every Windows path to lowercase can erase a distinction that the filesystem preserves.

## Workaround

Use a case-preserving canonical path and component boundaries when enforcing containment. Treat filesystem identity and concurrent path replacement as separate concerns.

## Verification note

The cited change records the behavior or a test design; this standalone reproduction has not been independently run on Windows in this drafting lane.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/faf946e8bf27ebe3f673f6e22a1f191772d21495>
- <https://github.com/lidge-jun/opencodex/blob/faf946e8bf27ebe3f673f6e22a1f191772d21495/src/adapters/command-code-project-context.ts#L140-L149>
