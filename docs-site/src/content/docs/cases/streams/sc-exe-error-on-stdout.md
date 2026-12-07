---
title: "sc.exe can report a missing service on stdout"
description: "A service probe looks only at stderr for a missing-service diagnostic and reports an unknown error even though the diagnostic is present on stdout. The OpenCodex commit reports that Windows service-lifecycle CI hit…"
fp: {"id":"sc-exe-error-on-stdout","category":"streams","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-sc-exe","label":"sc exe"}],"failsAs":[{"id":"error-service-probe-unknown","label":"service probe unknown"}],"mechanisms":[{"id":"mechanism-sc-error-stdout","label":"sc error stdout"}],"fixes":[{"id":"workaround-inspect-native-output-streams","label":"inspect native output streams"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/1e6bd6d46fcf7b6c62071f660010d4f2e625398e","label":"lidge-jun/opencodex@1e6bd6d46f"},{"url":"https://github.com/lidge-jun/opencodex/blob/1e6bd6d46fcf7b6c62071f660010d4f2e625398e/src/lib/winsw.ts#L198-L228","label":"lidge-jun/opencodex: src/lib/winsw.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/1e6bd6d46fcf7b6c62071f660010d4f2e625398e/tests/winsw.test.ts#L113-L124","label":"lidge-jun/opencodex: tests/winsw.test.ts"}],"summary":"A service probe looks only at stderr for a missing-service diagnostic and reports an unknown error even though the diagnostic is present on stdout. The OpenCodex commit reports that Windows service-lifecycle CI hit…","fixAnchor":"workaround","src":"cases/windows/streams/sc-exe-error-on-stdout.md","related":[]}
---

## Symptom

A service probe looks only at stderr for a missing-service diagnostic and reports an unknown error even though the diagnostic is present on stdout. The OpenCodex commit reports that Windows service-lifecycle CI hit this: the probe returned `error`, and the scheduler install attempted an uninstall that aborted because the service executable was missing.

**Observed:** the commit says `sc.exe can channel the OpenService FAILED 1060 line on stdout`; its test models `[SC] OpenService FAILED 1060:` in stdout. The test is a simulated error object, not a transcript of sc.exe itself.

## Repro

On Windows with Node installed, save this as `probe.cjs` and run `node probe.cjs`. The deliberately improbable name should be absent; check that it is not an existing service first.

```js
const { spawnSync } = require('node:child_process');
const result = spawnSync('sc.exe', ['query', 'fpx_missing_service_98437621'], { encoding: 'utf8' });
console.log('status:', result.status, 'spawn error:', result.error?.message);
console.log('stdout:', JSON.stringify(result.stdout));
console.log('stderr:', JSON.stringify(result.stderr));
```

**Inferred:** on a host exhibiting the reported behavior, the missing-service diagnostic appears in stdout, so an stderr-only diagnostic lookup misses it. The exact status and output depend on the host; the cited test injects status 1 and stdout text rather than recording a real command's numeric status.

## Cause

The caller assumes diagnostic meaning determines the output stream. The cited CI report shows sc.exe can put the 1060 diagnostic on stdout. The commit also says it may land on stderr depending on the host; the available evidence does not establish what causes that variation. A failure cannot be classified reliably just by looking for text in stderr.

## Workaround

Capture both streams and the process status, including launch errors. Prefer a documented numeric result or a structured service API when classifying service state; treat unexpected failures such as access denied or a missing executable as unknown, not as proof the service is absent. If text must be inspected, account for localization and inspect both captured streams. The cited fix also checks the exception message and recognizes `FAILED 1060`, but that text match is language-dependent; see `localized-cli-output-parsing`.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.

## Sources

- [lidge-jun/opencodex@1e6bd6d46f](https://github.com/lidge-jun/opencodex/commit/1e6bd6d46fcf7b6c62071f660010d4f2e625398e)
- [lidge-jun/opencodex: src/lib/winsw.ts](https://github.com/lidge-jun/opencodex/blob/1e6bd6d46fcf7b6c62071f660010d4f2e625398e/src/lib/winsw.ts#L198-L228)
- [lidge-jun/opencodex: tests/winsw.test.ts](https://github.com/lidge-jun/opencodex/blob/1e6bd6d46fcf7b6c62071f660010d4f2e625398e/tests/winsw.test.ts#L113-L124)
