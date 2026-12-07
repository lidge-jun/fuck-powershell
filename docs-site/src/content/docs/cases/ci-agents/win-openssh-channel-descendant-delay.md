---
title: "A surviving watchdog child can delay Windows OpenSSH channel completion"
description: "An SSH command has finished its useful work but its client waits for a short-lived watchdog descendant. OBSERVED: GOAT's commit reports \"wrapped echo 2.6 s against 0.6 s\" on a Windows host, attributing the extra wait to…"
fp: {"id":"win-openssh-channel-descendant-delay","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-openssh-session-job-lifetime","label":"openssh session job lifetime"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/a423d359aec02f94d50dfa25c2eead9201f5feaa","label":"goat-si/goat@a423d359ae"},{"url":"https://github.com/goat-si/goat/blob/a423d359aec02f94d50dfa25c2eead9201f5feaa/packages/ssh/src/remoteDeadline.ts#L83-L110","label":"goat-si/goat: packages/ssh/src/remoteDeadline.ts"},{"url":"https://github.com/goat-si/goat/blob/a423d359aec02f94d50dfa25c2eead9201f5feaa/packages/ssh/src/remoteDeadline.ts#L128-L163","label":"goat-si/goat: packages/ssh/src/remoteDeadline.ts"}],"summary":"An SSH command has finished its useful work but its client waits for a short-lived watchdog descendant. OBSERVED: GOAT's commit reports \"wrapped echo 2.6 s against 0.6 s\" on a Windows host, attributing the extra wait to…","fixAnchor":"workaround","src":"cases/windows/ci-agents/win-openssh-channel-descendant-delay.md","related":[{"id":"openssh-session-job-kills-background","category":"ci-agents","title":"A background server started over Windows OpenSSH may not survive the session","os":["windows"]}]}
---

## Symptom

An SSH command has finished its useful work but its client waits for a short-lived watchdog descendant. **OBSERVED:** GOAT's commit reports "wrapped echo 2.6 s against 0.6 s" on a Windows host, attributing the extra wait to a sleep tick that outlived the watchdog. The watchdog's streams were redirected to `/dev/null` in the cited implementation.

## Repro

**INFERRED probe:** Configure Windows OpenSSH with Git Bash as its login shell and connect from a client with SSH access. Compare elapsed times of the following two remote scripts, supplied through `ssh host 'bash -s'` on standard input:

```bash
# control
printf 'done\n'
```

```bash
# watchdog-like orphaned tick
(sleep 5 & wait) >/dev/null 2>&1 </dev/null &
watchdog=$!
sleep 1
kill "$watchdog"
printf 'done\n'
```

Measure time until the client exits, and compare with the control. Check the descendant separately if possible. The one-second sleep lets the tick start but does not prove timing on every host; the probe is not a verbatim copy of GOAT's wrapper.

## Cause

**OBSERVED:** GOAT attributes the delay to Windows OpenSSH keeping the session channel open while the sleep descendant lives, despite redirected streams. **INFERRED:** ending the watchdog alone does not end the tick, and the session's process-lifetime accounting may delay channel closure. The source does not isolate the exact Windows/OpenSSH implementation or establish that every descendant always delays every channel.

## Workaround

Avoid leaving a separate sleep process behind when stopping the watchdog. GOAT uses Bash `read -t` on a private FIFO with an elapsed-time deadline, so the wait runs inside the watchdog; it falls back to a sleep tick when setup or shell support fails. Alternatively ensure a known child is terminated and reaped without signalling a recycled PID. Validate deadline behavior and cleanup on the actual shell.

## Verification note

No Windows reproduction was run this round. The reported timings are project measurements, not an independent run; shell and OpenSSH versions were not recorded in the commit. Git Bash is an additional mainstream runtime required for this probe.

## Sources

- [goat-si/goat@a423d359ae](https://github.com/goat-si/goat/commit/a423d359aec02f94d50dfa25c2eead9201f5feaa)
- [goat-si/goat: packages/ssh/src/remoteDeadline.ts](https://github.com/goat-si/goat/blob/a423d359aec02f94d50dfa25c2eead9201f5feaa/packages/ssh/src/remoteDeadline.ts#L83-L110)
- [goat-si/goat: packages/ssh/src/remoteDeadline.ts](https://github.com/goat-si/goat/blob/a423d359aec02f94d50dfa25c2eead9201f5feaa/packages/ssh/src/remoteDeadline.ts#L128-L163)
