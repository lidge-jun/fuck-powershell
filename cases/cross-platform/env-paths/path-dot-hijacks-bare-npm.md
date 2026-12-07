---
id: path-dot-hijacks-bare-npm
title: "A '.' entry on PATH lets the repo you just opened execute its own npm"
category: env-paths
os: [windows, macos, linux]
verified_on:
  - "macos 26.6.2 · first-party probe 2026-12-07"
  - "linux not-observed · Linux environ(7) documents ordered PATH lookup and dot as the current directory"
versions: "both"
failure: silent
context: [script, agent]
source: first-party
repro: verified
refs:
  - https://man7.org/linux/man-pages/man7/environ.7.html
  - https://github.com/lidge-jun/opencodex/commit/79f923dc5d3751054a0ca59838289409b2520622
  - https://github.com/lidge-jun/opencodex/commit/0cb977666e5cd138b1ac13bc5dd9abc0315bf0f4
ontology:
  affects: [runtime-node, shell-cmd, env-windows, env-win32-api]
  invokes: [command-npm]
  caused_by: [mechanism-pathext-resolution]
  mitigated_by: [workaround-skip-relative-path-entries, workaround-absolute-spawn]
---

# A '.' entry on PATH lets the repo you just opened execute its own npm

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
