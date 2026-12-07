---
title: "A '.' entry on PATH lets the repo you just opened execute its own npm"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "PATH dot hijacks bare NPM"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#pathext-resolution">pathext-resolution</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">node, cmd, windows, win32 api</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">pathext resolution</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">skip relative path entries</span></span></div></div>

## Symptom

A tool spawns `npm` on Windows. In most directories it runs the real npm. In
one particular cloned repo, it runs... something else. Nothing errored; the
attacker-controlled `npm.cmd` in the repo root simply won.

## Repro

```
PATH=.;C:\Program Files\nodejs\
cd C:\cloned\evil-repo    # contains npm.cmd
npm --version              # executes .\npm.cmd — the repo's file
```

## Cause

cmd.exe (and resolution that mimics it) walks every PATH entry in order,
including relative entries like `.`. A leading dot entry makes the CURRENT
DIRECTORY the highest-priority tool source — so opening a repository is
equivalent to prepending that repository to PATH.

## Workaround

- When resolving commands for spawn, skip relative PATH entries and the exact
  cwd (but not legitimate home-subtree entries like %AppData%\npm — the
  referenced fix threads that needle).
- Defense in depth: resolve to absolute paths once, then spawn the absolute path.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/79f923dc5d3751054a0ca59838289409b2520622>
- <https://github.com/lidge-jun/opencodex/commit/0cb977666e5cd138b1ac13bc5dd9abc0315bf0f4>
