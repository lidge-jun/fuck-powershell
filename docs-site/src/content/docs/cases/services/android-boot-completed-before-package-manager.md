---
title: "sys.boot_completed=1 can come before the package manager answers, so the first install or pm query right after boot times out"
description: "A CI job boots an emulator, waits for getprop sys.bootcompleted to print 1, and its first package query or install fails. cellhasher-scripts#11 (API 34 x8664 emulator, swiftshader):"
fp: {"id":"android-boot-completed-before-package-manager","category":"services","os":["android"],"versions":null,"applies":{"env":["emulator"]},"appliesSummary":"android · env emulator","verifiedOn":["android 14 x64 emulator · desquerteur/cellhasher-scripts#11"],"failure":"hard-error","context":["ci","agent"],"source":"third-party","repro":"historical","affects":[{"id":"env-android","label":"android"}],"invokes":[{"id":"command-adb","label":"adb"}],"failsAs":[{"id":"error-process-timeout","label":"process timeout"}],"mechanisms":[{"id":"mechanism-boot-completed-before-services-ready","label":"boot completed before services ready"}],"fixes":[{"id":"workaround-wait-for-package-manager","label":"wait for package manager"}],"unsafe":[],"refs":[{"url":"https://github.com/desquerteur/cellhasher-scripts/issues/11","label":"desquerteur/cellhasher-scripts#11"},{"url":"https://github.com/desquerteur/cellhasher-scripts/commit/a9479f1048318cb3add5885b0aa2403054b7c8e0","label":"desquerteur/cellhasher-scripts@a9479f1048"},{"url":"https://github.com/ReactiveCircus/android-emulator-runner/blob/6fe36e1748a38538d9ac329ba34c412fef4c2526/src/emulator-manager.ts","label":"ReactiveCircus/android-emulator-runner: src/emulator-manager.ts"}],"summary":"A CI job boots an emulator, waits for getprop sys.bootcompleted to print 1, and its first package query or install fails. cellhasher-scripts#11 (API 34 x8664 emulator, swiftshader):","fixAnchor":"workaround","src":"cases/android/services/android-boot-completed-before-package-manager.md","related":[{"id":"powershell-cold-module-autoload-timeout","category":"ci-agents","title":"A cold PowerShell module discovery can exhaust an ACL inspection timeout","os":["windows"]},{"id":"scheduled-task-default-below-normal-priority","category":"ci-agents","title":"A scheduled service can miss health deadlines at the default priority","os":["windows"]},{"id":"orphan-child-inherited-pipe-holds-eof","category":"streams","title":"An orphan child can keep a runner waiting for pipe EOF","os":["macos"]},{"id":"bun-spawnsync-timeout-hang","category":"processes","title":"Bun spawnSync can spin beyond its own timeout","os":["macos","linux"]},{"id":"macos-lsof-removable-volume-stall","category":"env-paths","title":"macOS lsof can stall during removable volume activity","os":["macos"]}]}
---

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

## Sources

- [desquerteur/cellhasher-scripts#11](https://github.com/desquerteur/cellhasher-scripts/issues/11)
- [desquerteur/cellhasher-scripts@a9479f1048](https://github.com/desquerteur/cellhasher-scripts/commit/a9479f1048318cb3add5885b0aa2403054b7c8e0)
- [ReactiveCircus/android-emulator-runner: src/emulator-manager.ts](https://github.com/ReactiveCircus/android-emulator-runner/blob/6fe36e1748a38538d9ac329ba34c412fef4c2526/src/emulator-manager.ts)
