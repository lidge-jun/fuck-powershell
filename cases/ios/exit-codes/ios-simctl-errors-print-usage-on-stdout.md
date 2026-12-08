---
id: ios-simctl-errors-print-usage-on-stdout
title: "simctl writes its usage text to stdout on a bad subcommand, and its exit codes are not a stable vocabulary"
category: exit-codes
os: [ios]
applies:
  env: [simulator]
failure: misleading-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "ios 26.0 simulator · first-party probe 2026-12-08"
refs:
  - https://github.com/SmartTechBrewery/rover/issues/214
ontology:
  affects: [env-ios]
  invokes: [command-simctl]
  manifests_as: [error-invalid-json]
  caused_by: [mechanism-simctl-usage-to-stdout]
  mitigated_by: [workaround-check-exit-status-before-parsing]
---

# simctl writes its usage text to stdout on a bad subcommand, and its exit codes are not a stable vocabulary

## Symptom

A wrapper runs `xcrun simctl <something> ... -j` (or any subcommand whose stdout it parses)
and gets a JSON parse error or a "device list" made of help lines. The real problem was a
misspelled or unsupported subcommand, which simctl reported on stdout.

## Repro

OBSERVED on Xcode 27.0 with the iOS 26.0 simulator runtime (2026-12-08):

```
xcrun simctl nosuchcmd >out.txt 2>err.txt; echo $?   # 1
wc -c out.txt err.txt                                # 2969 bytes of usage on stdout, 35 on stderr
xcrun simctl getenv booted HOME; echo $?             # "No devices are booted."  148
xcrun simctl launch 00000000-0000-0000-0000-000000000000 com.apple.Preferences; echo $?
                                                     # "Invalid device: ..."     148
```

rover#214 measured the same spread on macOS 26.6.2 / Xcode 26.4.1: 148 for an invalid
device, 1 with usage on stdout for an unrecognised subcommand, 3 for a terminate that found
nothing.

## Cause

simctl prints its full usage to stdout when it cannot resolve the subcommand, and returns
numeric codes that differ per subcommand and failure; they are not documented as an
interface. A caller that decides success by "stdout parsed" or by one specific code misreads
the failure.

## Workaround

Check the exit status before reading stdout, treat any non-zero status as a failure, and
keep both streams for the error message. Do not branch on particular simctl exit numbers.
Prefer `-j`/`--json` output where a subcommand offers it, and parse it only after a zero exit.
