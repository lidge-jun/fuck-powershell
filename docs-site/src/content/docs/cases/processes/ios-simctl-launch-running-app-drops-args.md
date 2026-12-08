---
title: "simctl launch on an app that is already running exits 0 with the old pid and drops the new arguments and SIMCTL_CHILD_ environment"
description: "A test passes a launch argument or environment variable to switch the app into a mode (xcrun simctl launch booted com.example.app -UITestMode YES, or SIMCTLCHILDAPIURL=...). simctl prints com.example.app: <pid> and…"
fp: {"id":"ios-simctl-launch-running-app-drops-args","category":"processes","os":["ios"],"versions":null,"applies":{"env":["simulator"]},"appliesSummary":"ios · env simulator","verifiedOn":["ios 26.0 arm64 simulator · first-party probe 2026-12-08"],"failure":"silent","context":["agent","ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-ios","label":"ios"}],"invokes":[{"id":"command-simctl","label":"simctl"}],"failsAs":[],"mechanisms":[{"id":"mechanism-simctl-launch-reuses-running-process","label":"simctl launch reuses running process"}],"fixes":[{"id":"workaround-simctl-terminate-running-process","label":"simctl terminate running process"}],"unsafe":[],"refs":[{"url":"https://github.com/callstack/agent-device/issues/5259","label":"callstack/agent-device#5259"},{"url":"https://github.com/callstack/agent-device/pull/5324","label":"callstack/agent-device#5324"}],"summary":"A test passes a launch argument or environment variable to switch the app into a mode (xcrun simctl launch booted com.example.app -UITestMode YES, or SIMCTLCHILDAPIURL=...). simctl prints com.example.app: <pid> and…","fixAnchor":"workaround","src":"cases/ios/processes/ios-simctl-launch-running-app-drops-args.md","related":[]}
---

## Symptom

A test passes a launch argument or environment variable to switch the app into a mode
(`xcrun simctl launch booted com.example.app -UITestMode YES`, or
`SIMCTL_CHILD_API_URL=...`). simctl prints `com.example.app: <pid>` and exits 0, but the app
behaves as before: it was already running, and it kept the arguments it started with.
agent-device#5259 hit this with a Debug app that reads a flag at startup.

## Repro

OBSERVED on Xcode 27.0 with the iOS 26.0 simulator runtime (2026-12-08), using the built-in
Settings app; simulator apps are host processes, so `ps` reads their argv and environment:

```
SIMCTL_CHILD_FPPROBE=first  xcrun simctl launch $UDID com.apple.Preferences -FPArg first
                                    # com.apple.Preferences: 22051
SIMCTL_CHILD_FPPROBE=second xcrun simctl launch $UDID com.apple.Preferences -FPArg second
                                    # com.apple.Preferences: 22051, exit 0
ps -o command= -p 22051             # ... Preferences -FPArg first
ps -E -o command= -p 22051          # ... FPPROBE=first
SIMCTL_CHILD_FPPROBE=third  xcrun simctl launch --terminate-running-process $UDID com.apple.Preferences -FPArg third
                                    # com.apple.Preferences: 22107; argv -FPArg third, FPPROBE=third
```

## Cause

`simctl launch` on an app that is already running brings the existing process forward and
reports its pid instead of starting a new one, so argv and `SIMCTL_CHILD_` variables, which only
apply when a process is created, are ignored without a warning. Replacing the process is
opt-in: `--terminate-running-process` ("Terminate any running copy of the application").
agent-device#5324 fixed its launcher by passing that flag whenever launch arguments are given.

## Workaround

Pass `--terminate-running-process` whenever the launch carries arguments or environment, or
`simctl terminate` the app first. Compare the printed pid with the previous one if you need to
know whether a new process started.

## Sources

- [callstack/agent-device#5259](https://github.com/callstack/agent-device/issues/5259)
- [callstack/agent-device#5324](https://github.com/callstack/agent-device/pull/5324)
