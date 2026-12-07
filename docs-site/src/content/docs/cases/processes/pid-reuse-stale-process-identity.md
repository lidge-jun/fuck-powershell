---
title: "A recycled PID can make a stale owner record block startup"
description: "OBSERVED on Ubuntu 24.04: a persistent owner record referred to PID 1777 after reboot, when that number belonged to a root daemon thread. Startup refused for about a day and restarted repeatedly. Restoring the stale…"
fp: {"id":"pid-reuse-stale-process-identity","category":"processes","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux ubuntu 24.04 · lidge-jun/opencodex@e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b"],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-owner-unverified","label":"owner unverified"}],"mechanisms":[{"id":"mechanism-reused-process-identifier","label":"reused process identifier"}],"fixes":[{"id":"workaround-verify-process-identity","label":"verify process identity"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b","label":"lidge-jun/opencodex@e4d4c077de"},{"url":"https://github.com/lidge-jun/opencodex/blob/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b/devlog/_plan/261204_start_owner_pid_reuse/000_plan.md#L8-L35","label":"lidge-jun/opencodex: devlog/_plan/261204_start_owner_pid_reuse/000_plan.md"}],"summary":"OBSERVED on Ubuntu 24.04: a persistent owner record referred to PID 1777 after reboot, when that number belonged to a root daemon thread. Startup refused for about a day and restarted repeatedly. Restoring the stale…","fixAnchor":"workaround","src":"cases/linux/processes/pid-reuse-stale-process-identity.md","related":[{"id":"windows-fast-pid-reuse","category":"ci-agents","title":"an exited child's PID can be reused before a Windows recovery test probes it","os":["windows"]}]}
---

## Symptom

OBSERVED on Ubuntu 24.04: a persistent owner record referred to PID 1777 after reboot, when that number belonged to a root daemon thread. Startup refused for about a day and restarted repeatedly. Restoring the stale files reproduced the refusal.

## Repro

The recorded incident can be reproduced by restoring the old process state files on the affected release after the PID has been assigned to an inaccessible process. No safe deterministic PID-reuse command is claimed here; this reproduction was not run in this drafting lane.

## Cause

INFERRED: PIDs name current processes, not durable identities. Reuse across reboot can make a stale record point to an unrelated owner; a signal probe alone cannot identify the original process.

## Workaround

Record and compare boot and creation identity in the relevant PID namespace before treating a holder as the same process. If identity cannot be established, retain the uncertainty rather than signal an unrelated process or delete its state.

## Sources

- [lidge-jun/opencodex@e4d4c077de](https://github.com/lidge-jun/opencodex/commit/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b)
- [lidge-jun/opencodex: devlog/_plan/261204_start_owner_pid_reuse/000_plan.md](https://github.com/lidge-jun/opencodex/blob/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b/devlog/_plan/261204_start_owner_pid_reuse/000_plan.md#L8-L35)
