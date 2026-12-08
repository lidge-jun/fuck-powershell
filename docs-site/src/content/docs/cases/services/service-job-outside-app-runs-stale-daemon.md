---
title: "A launchd agent or systemd user unit that runs a binary outside the app keeps the old build after the app updates"
description: "A desktop app updates and works, but slower and heavier than its release notes promise. Nothing fails and nothing is logged."
fp: {"id":"service-job-outside-app-runs-stale-daemon","category":"services","os":["macos","linux"],"versions":null,"applies":{"init":[{"name":"systemd","range":null}]},"appliesSummary":"macos · linux · init systemd","verifiedOn":["macos version-unrecorded · first-party probe 2026-12-08","linux not-observed · systemd user units store the ExecStart path the same way; not reproduced"],"failure":"silent","context":["agent","interactive"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"},{"id":"env-linux","label":"linux"}],"invokes":[{"id":"command-launchctl","label":"launchctl"},{"id":"command-systemctl","label":"systemctl"}],"failsAs":[],"mechanisms":[{"id":"mechanism-service-job-pins-external-binary","label":"service job pins external binary"},{"id":"mechanism-unversioned-daemon-status","label":"unversioned daemon status"}],"fixes":[{"id":"workaround-retarget-service-and-version-status","label":"retarget service and version status"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/4338","label":"goat-si/goat#4338"},{"url":"https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html","label":"developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html"},{"url":"https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html","label":"www.freedesktop.org/software/systemd/man/latest/systemd.service.html"}],"summary":"A desktop app updates and works, but slower and heavier than its release notes promise. Nothing fails and nothing is logged.","fixAnchor":"workaround","src":"cases/cross-platform/services/service-job-outside-app-runs-stale-daemon.md","related":[]}
---

## Symptom

A desktop app updates and works, but slower and heavier than its release notes promise. Nothing
fails and nothing is logged.

OBSERVED on macOS (first-party, 2026-12-08; version not recorded): the app talks to a companion
daemon that runs as a launchd user agent. The agent's `ProgramArguments` pointed at a copy of the
daemon in `~/.local/bin`, outside the app bundle. Updates replaced the bundled daemon, and the
agent kept running the old one. The new app opened streams through a control operation the old
daemon did not have. It read the "unknown operation" answer as "older daemon" and fell back to its
compatibility path, one helper process per stream: 44 helper processes and about 1 GB of memory.
The daemon's status reply carried no version, so the app could neither tell that the daemon was
stale nor say so.

The same shape applies to a systemd user unit whose `ExecStart` points outside the app's install
directory. That side is INFERRED and was not reproduced.

## Repro

Not reproduced as a script. To check an installed app, compare the program the job actually runs
with the one the app ships, and count the fallback helpers. These print the program path and
version only, never the job's arguments or environment:

```sh
# macOS: the program launchd runs for the agent
launchctl print "gui/$(id -u)/<label>" | awk '/^\tprogram = /{ sub(/^\tprogram = /, ""); print }'
# Linux: the path the user unit executes: only the leading path= field; prints nothing on any other format
systemctl --user show -p ExecStart <unit> | sed -nE 's/^ExecStart=\{ path=([^ ;]+) ;.*/\1/p'
# compare versions, if the daemon reports one
"<program from above>" --version
"<the app's bundled daemon>" --version
# count the per-stream fallback helpers by name
pgrep -x <helper-name> | wc -l
```

A program path outside the app, a version older than the bundled one, or a helper count that
grows with the number of streams points at this case.

## Cause

A launchd job or systemd unit stores the absolute program path chosen when it was installed. An
app update replaces the bundle, not `~/.local/bin`, and does not rewrite or restart a job that
points elsewhere; `KeepAlive` or `Restart=` keeps the old process running. Even rewriting the
plist is not enough while the old definition stays loaded (see
`launchd-caches-loaded-plist`).

The client then detected features by trying them. "Unknown operation" from an old daemon looked
the same as any other reason to fall back, and the status reply had no version, so the slow path
was taken quietly on every stream.

## Workaround

- Point the job at the binary inside the app bundle, or at a stable launcher the updater rewrites,
  and re-target it on update: `launchctl bootout` and `bootstrap` the new plist on macOS,
  `systemctl --user daemon-reload` and `restart` on Linux.
- Carry the daemon's version (and its feature list) in its status reply. When the client finds a
  daemon older than the one it ships, it restarts it from the bundled binary, and repairs the job
  definition first if that still points at the stale copy.
- When the client falls back anyway, it surfaces a one-time diagnostic naming the daemon's path and
  version, so a slow path is visible instead of silent.
- Detect with the commands above: the job's program path and the daemon's version against the
  app's bundled one.

## Sources

- [goat-si/goat#4338](https://github.com/goat-si/goat/pull/4338)
- [developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html](https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html)
- [www.freedesktop.org/software/systemd/man/latest/systemd.service.html](https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html)
