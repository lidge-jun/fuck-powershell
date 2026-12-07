---
title: "A stale apt index can make a package install fetch a removed version"
description: "env-paths landmine — hard-error (linux · distro ubuntu)"
sidebar:
  label: "apt package index stale or missing"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#stale-apt-index">stale-apt-index</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux · distro ubuntu</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux Ubuntu 24.04 · LilMGenius/show-me-the-env@5a635392a4</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">APT DOWNLOAD 404</span></div><div class="row"><span class="k">Mechanism</span><span class="v">stale apt index</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">update apt index</span></span></div></div>

## Symptom

OBSERVED on an Ubuntu 24.04 guest: apt attempted to fetch tmux 3.4-1ubuntu0.1 from a stale index, but the mirror had replaced it, so installation returned 404.

## Repro

On an apt-based system with a stale package index, run `apt-get install tmux` after the mirror has removed the indexed package version. This is a historical condition, not rerun here.

## Cause

INFERRED: The locally cached package index names the version and archive path to fetch; the remote repository can change independently.

## Workaround

Run `apt-get update` successfully before `apt-get install`, and surface errors from either step. A current index does not remedy a broken repository or network.

## Refs

- <https://github.com/LilMGenius/show-me-the-env/commit/5a635392a4b0a74fd0772d6fdb4ee459ff77719e>
- <https://github.com/LilMGenius/show-me-the-env/blob/5a635392a4b0a74fd0772d6fdb4ee459ff77719e/src/managers.mjs#L24-L29>
