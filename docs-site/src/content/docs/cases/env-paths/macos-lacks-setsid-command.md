---
title: "A macOS restart script can fail when the setsid utility is missing"
description: "A restart script can stop a service and then fail to relaunch when setsid is absent from PATH. OBSERVED as a test failure in a controlled missing-command test; the source identifies macOS as lacking the utility, but…"
fp: {"id":"macos-lacks-setsid-command","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos not-observed · controlled missing-PATH test; OS version not recorded"],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-command-not-found","label":"command not found"}],"mechanisms":[{"id":"mechanism-setsid-utility-unavailable","label":"setsid utility unavailable"}],"fixes":[{"id":"workaround-check-setsid","label":"check setsid"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/005c0dc5373d8a97226a09a2393eed5bba60a176","label":"lidge-jun/opencodex@005c0dc537"},{"url":"https://github.com/lidge-jun/opencodex/blob/005c0dc5373d8a97226a09a2393eed5bba60a176/scripts/ocx-restart.sh#L18-L27","label":"lidge-jun/opencodex: scripts/ocx-restart.sh"},{"url":"https://github.com/lidge-jun/opencodex/blob/005c0dc5373d8a97226a09a2393eed5bba60a176/devlog/_plan/260827_ocx_restart_macos_portability/000_plan.md#L62-L65","label":"lidge-jun/opencodex: devlog/_plan/260827_ocx_restart_macos_portability/000_plan.md"}],"summary":"A restart script can stop a service and then fail to relaunch when setsid is absent from PATH. OBSERVED as a test failure in a controlled missing-command test; the source identifies macOS as lacking the utility, but…","fixAnchor":"workaround","src":"cases/macos/env-paths/macos-lacks-setsid-command.md","related":[]}
---

## Symptom

A restart script can stop a service and then fail to relaunch when `setsid` is absent from PATH. OBSERVED as a test failure in a controlled missing-command test; the source identifies macOS as lacking the utility, but does not record an observed macOS version.

## Repro

Run a script that unconditionally invokes `setsid` with a PATH containing its other prerequisites but no `setsid`; the command cannot be found. The cited project test used a controlled PATH; it was not rerun here.

## Cause

INFERRED: the `setsid` executable is a separate utility, distinct from the operating system's session API, and cannot be assumed present on macOS or every PATH.

## Workaround

Check `command -v setsid` before using it. The cited script falls back to `nohup`, redirected standard streams, backgrounding and shell disown; that fallback does not create a new session and is not equivalent process-group isolation.

## Sources

- [lidge-jun/opencodex@005c0dc537](https://github.com/lidge-jun/opencodex/commit/005c0dc5373d8a97226a09a2393eed5bba60a176)
- [lidge-jun/opencodex: scripts/ocx-restart.sh](https://github.com/lidge-jun/opencodex/blob/005c0dc5373d8a97226a09a2393eed5bba60a176/scripts/ocx-restart.sh#L18-L27)
- [lidge-jun/opencodex: devlog/_plan/260827_ocx_restart_macos_portability/000_plan.md](https://github.com/lidge-jun/opencodex/blob/005c0dc5373d8a97226a09a2393eed5bba60a176/devlog/_plan/260827_ocx_restart_macos_portability/000_plan.md#L62-L65)
