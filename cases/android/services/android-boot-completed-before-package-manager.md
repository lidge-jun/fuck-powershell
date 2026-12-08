---
id: android-boot-completed-before-package-manager
title: "sys.boot_completed=1 can come before the package manager answers, so the first install or pm query right after boot times out"
category: services
os: [android]
applies:
  env: [emulator]
failure: hard-error
context: [ci, agent]
source: third-party
repro: historical
verified_on:
  - "android 14 x64 emulator · desquerteur/cellhasher-scripts#11"
refs:
  - https://github.com/desquerteur/cellhasher-scripts/issues/11
  - https://github.com/desquerteur/cellhasher-scripts/commit/a9479f1048318cb3add5885b0aa2403054b7c8e0
  - https://github.com/ReactiveCircus/android-emulator-runner/blob/6fe36e1748a38538d9ac329ba34c412fef4c2526/src/emulator-manager.ts
ontology:
  affects: [env-android]
  invokes: [command-adb]
  manifests_as: [error-process-timeout]
  caused_by: [mechanism-boot-completed-before-services-ready]
  mitigated_by: [workaround-wait-for-package-manager]
---

# sys.boot_completed=1 can come before the package manager answers, so the first install or pm query right after boot times out

## Symptom

A CI job boots an emulator, waits for `getprop sys.boot_completed` to print 1, and its first
package query or install fails. cellhasher-scripts#11 (API 34 x86_64 emulator, swiftshader):

```
FAILED: Command '[..., 'shell', 'pm list packages com.termux']' timed out after 30 seconds
```

## Repro

Reported in cellhasher-scripts#11 (not run here: no Android SDK on this machine). On a slow or
software-rendered emulator, poll `sys.boot_completed` until 1, then immediately run
`adb shell pm list packages` with a short timeout. It is a race: fast hosts usually pass.

## Cause

`sys.boot_completed` reports that boot reached its completion point, not that every system
service is responsive. On a loaded or just-booted device the package manager can still be
slow to answer the first requests. A boot wait that checks only the property, a common
pattern (android-emulator-runner's `emulator-manager.ts` polls exactly that property), leaves
this window open for the steps that follow.

## Workaround

After `sys.boot_completed` is 1, wait for the service you need to answer: poll
`adb shell pm path android` until it prints a `package:` line (the fix in a9479f1 waits up to
300 s, 60 s per probe), then install. Give the first package operation a longer timeout or one
retry on a timeout only, and log which wait expired.
