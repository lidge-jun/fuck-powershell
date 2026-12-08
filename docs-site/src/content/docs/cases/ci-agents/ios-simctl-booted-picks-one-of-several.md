---
title: "with two simulators booted, simctl's \\\"booted\\\" device is whichever one simctl picks, not the one your script booted"
description: "A script boots an iPhone simulator and then installs, launches, screenshots or sets environment through xcrun simctl <subcommand> booted .... Everything exits 0, but the work lands on a different simulator that another…"
fp: {"id":"ios-simctl-booted-picks-one-of-several","category":"ci-agents","os":["ios"],"versions":null,"applies":{"env":["simulator"]},"appliesSummary":"ios · env simulator","verifiedOn":["ios 26.0 arm64 simulator · first-party probe 2026-12-08"],"failure":"silent","context":["agent","ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-ios","label":"ios"}],"invokes":[{"id":"command-simctl","label":"simctl"}],"failsAs":[],"mechanisms":[{"id":"mechanism-simctl-booted-alias-picks-any","label":"simctl booted alias picks any"}],"fixes":[{"id":"workaround-pin-simulator-udid","label":"pin simulator udid"}],"unsafe":[],"refs":[{"url":"https://github.com/SmartTechBrewery/rover/issues/214","label":"SmartTechBrewery/rover#214"},{"url":"https://github.com/bazelbuild/rules_apple/pull/3026","label":"bazelbuild/rules_apple#3026"}],"summary":"A script boots an iPhone simulator and then installs, launches, screenshots or sets environment through xcrun simctl <subcommand> booted .... Everything exits 0, but the work lands on a different simulator that another…","fixAnchor":"workaround","src":"cases/ios/ci-agents/ios-simctl-booted-picks-one-of-several.md","related":[]}
---

## Symptom

A script boots an iPhone simulator and then installs, launches, screenshots or sets
environment through `xcrun simctl <subcommand> booted ...`. Everything exits 0, but the
work lands on a different simulator that another job, a developer, or an earlier step left
running. Nothing in the output says which device was used.

## Repro

OBSERVED on Xcode 27.0, macOS 27.0, iOS 26.0 simulator runtime (2026-12-08). Boot an
iPhone simulator, then an iPad simulator, then ask "booted" who it is:

```
xcrun simctl boot <iphone-udid>
xcrun simctl boot <ipad-udid>
xcrun simctl getenv booted SIMULATOR_DEVICE_NAME   # four calls in a row
iPad Pro 13-inch (M5)
```

All four calls answered with the iPad, the device booted second, even though the script's
"own" simulator was the iPhone. `xcrun simctl io booted screenshot` wrote an iPad-sized
(2064x2752) image in the same run.

## Cause

`booted` is an alias, not a handle. `xcrun simctl help` says so: "If multiple devices are
booted when the 'booted' device is selected, simctl will choose one of them." Which one is
not specified, so the result depends on what else is running on the host.

## Workaround

Capture the UDID when you create or boot the simulator and pass it to every later
command (`xcrun simctl list devices -j` gives it). Treat `booted` as a convenience for an
interactive shell only. On a shared CI host, give each concurrent job its own simulator
(rules_apple#3026 moved to a per-job pool for this reason) instead of one shared name.

## Sources

- [SmartTechBrewery/rover#214](https://github.com/SmartTechBrewery/rover/issues/214)
- [bazelbuild/rules_apple#3026](https://github.com/bazelbuild/rules_apple/pull/3026)
