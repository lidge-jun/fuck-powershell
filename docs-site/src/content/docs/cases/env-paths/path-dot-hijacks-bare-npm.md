---
title: "A '.' entry on PATH lets the repo you just opened execute its own npm"
description: "OBSERVED: On macOS 26.6.2, a leading . also lets a repository executable win: first-party probe 2026-12-07 python3 -c 'import tempfile,pathlib,os,subprocess; d=tempfile.TemporaryDirectory(); p=pathlib.Path(d.name);…"
fp: {"id":"path-dot-hijacks-bare-npm","category":"env-paths","os":["windows","macos","linux"],"versions":"both","applies":{},"appliesSummary":"windows · macos · linux","verifiedOn":["macos 26.6.2 · first-party probe 2026-12-07","linux not-observed · Linux environ(7) documents ordered PATH lookup and dot as the current directory"],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-cmd","label":"cmd"},{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[{"id":"command-npm","label":"npm"}],"failsAs":[],"mechanisms":[{"id":"mechanism-pathext-resolution","label":"pathext resolution"}],"fixes":[{"id":"workaround-skip-relative-path-entries","label":"skip relative path entries"},{"id":"workaround-absolute-spawn","label":"absolute spawn"}],"unsafe":[],"refs":[{"url":"https://man7.org/linux/man-pages/man7/environ.7.html","label":"man7.org/linux/man-pages/man7/environ.7.html"},{"url":"https://github.com/lidge-jun/opencodex/commit/79f923dc5d3751054a0ca59838289409b2520622","label":"lidge-jun/opencodex@79f923dc5d"},{"url":"https://github.com/lidge-jun/opencodex/commit/0cb977666e5cd138b1ac13bc5dd9abc0315bf0f4","label":"lidge-jun/opencodex@0cb977666e"}],"summary":"OBSERVED: On macOS 26.6.2, a leading . also lets a repository executable win: first-party probe 2026-12-07 python3 -c 'import tempfile,pathlib,os,subprocess; d=tempfile.TemporaryDirectory(); p=pathlib.Path(d.name);…","fixAnchor":"workaround","src":"cases/cross-platform/env-paths/path-dot-hijacks-bare-npm.md","related":[{"id":"pathext-exe-beats-cmd","category":"env-paths","title":"A sibling .exe silently beats your .cmd shim — PATHEXT rank order","os":["windows"]},{"id":"pathext-bare-name-enoent","category":"env-paths","title":"An extensionless shim on PATH is invisible to Windows spawn — ENOENT with the file right there","os":["windows"]},{"id":"spawn-npm-enoent-einval","category":"aliases","title":"bare npm is ENOENT and npm.cmd is EINVAL - the same tool, two different lies","os":["windows"]},{"id":"get-command-where-disagree","category":"aliases","title":"Get-Command and where.exe disagree about which npm exists, and both hand you an unrunnable path","os":["windows"]},{"id":"npm-ps1-not-comspec","category":"aliases","title":"npm's .ps1 shim wins the PATH race and nothing can run it","os":["windows"]}]}
---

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

## Sources

- [man7.org/linux/man-pages/man7/environ.7.html](https://man7.org/linux/man-pages/man7/environ.7.html)
- [lidge-jun/opencodex@79f923dc5d](https://github.com/lidge-jun/opencodex/commit/79f923dc5d3751054a0ca59838289409b2520622)
- [lidge-jun/opencodex@0cb977666e](https://github.com/lidge-jun/opencodex/commit/0cb977666e5cd138b1ac13bc5dd9abc0315bf0f4)
