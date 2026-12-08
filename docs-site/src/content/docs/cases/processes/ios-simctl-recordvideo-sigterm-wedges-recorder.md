---
title: "stopping simctl io recordVideo with SIGTERM or SIGKILL leaves a 0-byte movie and blocks every later recording on that simulator until it reboots"
description: "A test harness records the simulator with xcrun simctl io <udid> recordVideo run.mov and stops it with child.kill() (Node's default signal is SIGTERM), pkill, or a timeout that sends SIGKILL. run.mov is 0 bytes and does…"
fp: {"id":"ios-simctl-recordvideo-sigterm-wedges-recorder","category":"processes","os":["ios"],"versions":null,"applies":{"env":["simulator"]},"appliesSummary":"ios · env simulator","verifiedOn":["ios 26.0 arm64 simulator · first-party probe 2026-12-08"],"failure":"misleading-error","context":["agent","ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-ios","label":"ios"}],"invokes":[{"id":"command-simctl","label":"simctl"}],"failsAs":[{"id":"error-host-recording-in-progress","label":"host recording in progress"}],"mechanisms":[{"id":"mechanism-simctl-recorder-finalizes-on-sigint","label":"simctl recorder finalizes on sigint"}],"fixes":[{"id":"workaround-sigint-and-wait-recorder","label":"sigint and wait recorder"}],"unsafe":[],"refs":[{"url":"https://github.com/Ogard-Labs/octant/pull/1383","label":"Ogard-Labs/octant#1383"},{"url":"https://github.com/auto-mobile-oss/auto-mobile/issues/12294","label":"auto-mobile-oss/auto-mobile#12294"},{"url":"https://nodejs.org/api/child_process.html#subprocesskillsignal","label":"nodejs.org/api/child_process.html#subprocesskillsignal"}],"summary":"A test harness records the simulator with xcrun simctl io <udid> recordVideo run.mov and stops it with child.kill() (Node's default signal is SIGTERM), pkill, or a timeout that sends SIGKILL. run.mov is 0 bytes and does…","fixAnchor":"workaround","src":"cases/ios/processes/ios-simctl-recordvideo-sigterm-wedges-recorder.md","related":[]}
---

## Symptom

A test harness records the simulator with `xcrun simctl io <udid> recordVideo run.mov` and
stops it with `child.kill()` (Node's default signal is SIGTERM), `pkill`, or a timeout that
sends SIGKILL. `run.mov` is 0 bytes and does not open. The next recording on the same
simulator fails at once:

```
Error starting video recorder: Error Domain=NSPOSIXErrorDomain Code=16 "Resource busy"
UserInfo={NSLocalizedFailureReason=Host recording is already in progress}.
```

and keeps failing for later runs, so one bad stop breaks recording for every following test
on that simulator. octant#1383 and auto-mobile#12294 hit the same pair of symptoms.

## Repro

OBSERVED on Xcode 27.0 with the iOS 26.0 simulator runtime (2026-12-08), one booted simulator:

```
xcrun simctl io $UDID recordVideo a.mov & P=$!; sleep 4; kill -TERM $P; wait $P; echo $?
                                       # 143; a.mov is 0 bytes, ffprobe: "moov atom not found"
                                       # (kill -9: 137, same file)
xcrun simctl io $UDID recordVideo b.mov; echo $?
                                       # 16, "Host recording is already in progress"; still 16 after 20 s
xcrun simctl shutdown $UDID; xcrun simctl boot $UDID
xcrun simctl io $UDID recordVideo c.mov & P=$!; sleep 4; kill -INT $P; wait $P; echo $?
                                       # 0, "Wrote video to: ...c.mov", a playable movie
```

## Cause

simctl's help for `io recordVideo` defines one way to stop: "Send SIGINT (Control + C) to stop
recording. simctl exits once the in-flight frames are processed and the video file is
finalized." In the probe above, SIGTERM and SIGKILL both ended the simctl process before the
movie was finalized, and the recording it had set up on the simulator side was not released,
so the simulator kept refusing a new host recording until it was shut down (other signals
were not tested). Many process APIs default to SIGTERM (Node's `subprocess.kill()`, `kill`,
`pkill`), and timeouts often escalate to SIGKILL.

## Workaround

Stop the recorder with SIGINT to the pid you started (not a `pkill` pattern that can hit
another recording) and wait for it to exit; do not sleep a fixed time and read the file. Wait
for "Recording started" on stderr before relying on the recording. Escalate to SIGTERM or
SIGKILL only after a bounded wait, and then treat the movie as lost and the simulator as
needing `simctl shutdown` + `simctl boot` before the next recording. A new recording that
exits 16 with "Host recording is already in progress" can also mean another recorder is still
running legitimately, so first look for a live `simctl io ... recordVideo` process for that
simulator and coordinate with its owner; reboot only when no recorder process is left (an
orphaned recording) and you own the simulator, because a reboot ends everything running on it.

## Sources

- [Ogard-Labs/octant#1383](https://github.com/Ogard-Labs/octant/pull/1383)
- [auto-mobile-oss/auto-mobile#12294](https://github.com/auto-mobile-oss/auto-mobile/issues/12294)
- [nodejs.org/api/child_process.html#subprocesskillsignal](https://nodejs.org/api/child_process.html#subprocesskillsignal)
