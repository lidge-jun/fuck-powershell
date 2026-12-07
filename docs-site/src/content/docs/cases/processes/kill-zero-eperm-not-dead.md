---
title: "A signal-zero permission error does not mean a process has exited"
description: "OBSERVED on Ubuntu 24.04: signal zero to a root-owned daemon thread returned EPERM; the program could not verify a stale owner and refused startup. Treating every probe error as death can instead remove a live holder's…"
fp: {"id":"kill-zero-eperm-not-dead","category":"processes","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux ubuntu 24.04 · lidge-jun/opencodex@e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b"],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-signal-permission","label":"signal permission"}],"mechanisms":[{"id":"mechanism-signal-zero-permission","label":"signal zero permission"}],"fixes":[{"id":"workaround-probe-owner-identity","label":"probe owner identity"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b","label":"lidge-jun/opencodex@e4d4c077de"},{"url":"https://github.com/lidge-jun/opencodex/blob/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b/devlog/_plan/261204_start_owner_pid_reuse/000_plan.md#L8-L35","label":"lidge-jun/opencodex: devlog/_plan/261204_start_owner_pid_reuse/000_plan.md"}],"summary":"OBSERVED on Ubuntu 24.04: signal zero to a root-owned daemon thread returned EPERM; the program could not verify a stale owner and refused startup. Treating every probe error as death can instead remove a live holder's…","fixAnchor":"workaround","src":"cases/linux/processes/kill-zero-eperm-not-dead.md","related":[]}
---

## Symptom

OBSERVED on Ubuntu 24.04: signal zero to a root-owned daemon thread returned EPERM; the program could not verify a stale owner and refused startup. Treating every probe error as death can instead remove a live holder's lock.

## Repro

The incident recorded `kill(1777, 0)` returning EPERM for an existing root-owned thread. A reproduction requires an existing process the caller lacks permission to signal; it was not run in this drafting lane.

## Cause

INFERRED: signal zero checks existence and permission without delivering a signal. EPERM is a permission result, not proof of absence; ESRCH indicates no matching process in the caller's PID namespace.

## Workaround

Distinguish ESRCH from EPERM and other errors. Preserve an unknown holder unless independent creation identity and namespace evidence prove the record stale; permissions can also prevent that comparison.

## Sources

- [lidge-jun/opencodex@e4d4c077de](https://github.com/lidge-jun/opencodex/commit/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b)
- [lidge-jun/opencodex: devlog/_plan/261204_start_owner_pid_reuse/000_plan.md](https://github.com/lidge-jun/opencodex/blob/e4d4c077def84b921c4dcd9f6a7a6b87b2fb262b/devlog/_plan/261204_start_owner_pid_reuse/000_plan.md#L8-L35)
