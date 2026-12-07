---
title: "A '.' entry on PATH lets the repo you just opened execute its own npm"
description: "env-paths landmine — silent (windows · macos · linux)"
sidebar:
  label: "PATH dot hijacks bare NPM"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-os">windows</span><span class="badge badge-os">macos</span><span class="badge badge-os">linux</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#pathext-resolution">pathext-resolution</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">windows · macos · linux</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 26.6.2 · first-party probe 2026-12-07<br>linux not-observed · Linux environ(7) documents ordered PATH lookup and dot as the current directory</span></div><div class="row"><span class="k">Affects</span><span class="v">node, cmd, windows, win32 api</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">pathext resolution</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">skip relative path entries</span></span></div></div>

## Symptom

OBSERVED: On macOS 26.6.2, a leading `.` also lets a repository executable win: first-party probe 2026-12-07 `python3 -c 'import tempfile,pathlib,os,subprocess; d=tempfile.TemporaryDirectory(); p=pathlib.Path(d.name); f=p/"npm"; f.write_text("#!/bin/sh\nprintf repo-npm"); f.chmod(0o755); print(subprocess.check_output(["npm"],cwd=p,env={"PATH":"."},text=True))'` printed `repo-npm`. INFERRED: Linux has the same risk when `.` precedes trusted directories: environ(7) documents ordered PATH lookup; the executable uses a POSIX name and executable bit rather than `.cmd`.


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

- <https://man7.org/linux/man-pages/man7/environ.7.html>
- <https://github.com/lidge-jun/opencodex/commit/79f923dc5d3751054a0ca59838289409b2520622>
- <https://github.com/lidge-jun/opencodex/commit/0cb977666e5cd138b1ac13bc5dd9abc0315bf0f4>
