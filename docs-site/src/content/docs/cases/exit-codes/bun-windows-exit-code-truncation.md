---
title: "Bun on Windows can report a truncated sc.exe exit status"
description: "OBSERVED: issue 216 reports that on Windows 11 with Bun 1.3.14, querying a nonexistent service returned e.status = 36 to execFileSync, while sc.exe printed error 1060. On a Portuguese host the output used FALHA, so an…"
fp: {"id":"bun-windows-exit-code-truncation","category":"exit-codes","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"runtime-bun","label":"bun"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-sc-exe","label":"sc exe"}],"failsAs":[{"id":"error-exit-code-leak","label":"exit code leak"}],"mechanisms":[{"id":"mechanism-bun-windows-exit-code-truncation","label":"bun windows exit code truncation"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/6a4e9ce1136c9e8f802c6391e01c1885a13205a4","label":"lidge-jun/opencodex@6a4e9ce113"},{"url":"https://github.com/lidge-jun/opencodex/commit/58f70090d6cde4dd30af8f6deca8da87e3e68c40","label":"lidge-jun/opencodex@58f70090d6"},{"url":"https://github.com/lidge-jun/opencodex/blob/58f70090d6cde4dd30af8f6deca8da87e3e68c40/src/lib/winsw.ts#L209-L236","label":"lidge-jun/opencodex: src/lib/winsw.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/58f70090d6cde4dd30af8f6deca8da87e3e68c40/tests/winsw.test.ts#L137-L155","label":"lidge-jun/opencodex: tests/winsw.test.ts"},{"url":"https://github.com/lidge-jun/opencodex/issues/216","label":"lidge-jun/opencodex#216"},{"url":"https://github.com/lidge-jun/opencodex/pull/219","label":"lidge-jun/opencodex#219"}],"summary":"OBSERVED: issue 216 reports that on Windows 11 with Bun 1.3.14, querying a nonexistent service returned e.status = 36 to execFileSync, while sc.exe printed error 1060. On a Portuguese host the output used FALHA, so an…","fixAnchor":"workaround","src":"cases/windows/exit-codes/bun-windows-exit-code-truncation.md","related":[{"id":"pwsh-leaks-lastexitcode","category":"exit-codes","title":"A handled $LASTEXITCODE still fails your CI step","os":["windows","macos","linux"]},{"id":"explorer-exits-one","category":"exit-codes","title":"explorer.exe returns 1 on success — your spawn wrapper calls it failure","os":["windows"]},{"id":"file-url-pathname-drive-slash","category":"env-paths","title":"new URL(...).pathname of a file: URL is '/D:/a/...' on Windows, so bun and node cannot open the script you just resolved","os":["windows"]},{"id":"perl-alarm-raw-wait-status","category":"exit-codes","title":"perl's alarm deadline reports the kill as 3584 under Cygwin perl, so a 128+signal check never matches","os":["windows"]},{"id":"winget-already-installed-nonzero","category":"exit-codes","title":"winget install can return a nonzero status when the package is already installed","os":["windows"]}]}
---

## Symptom

OBSERVED: issue 216 reports that on Windows 11 with Bun 1.3.14, querying a nonexistent service returned `e.status = 36` to `execFileSync`, while sc.exe printed error 1060. On a Portuguese host the output used `FALHA`, so an English-only `FAILED 1060` check also failed. The application consequently treated the service state as unknown and blocked installation. PR 219's tests inject status 36 and localized strings; they do not launch sc.exe.

## Repro

On Windows, create a new temporary folder and save the following as `probe.cjs`. With Bun 1.3.14, run `bun probe.cjs`; choose a service name confirmed absent. Compare the reported `status` with the code in the captured output. Repeat with Node as a control. No service is created or modified.

```js
const { execFileSync } = require('node:child_process');
const { join } = require('node:path');
const sc = join(process.env.SystemRoot, 'System32', 'sc.exe');
try {
  execFileSync(sc, ['query', 'fpx_nonexistent_probe_932741'], { encoding: 'utf8' });
  console.log('service exists; choose another name');
} catch (e) {
  console.log('status:', e.status);
  console.log('stdout:', e.stdout);
  console.log('stderr:', e.stderr);
}
```

## Cause

OBSERVED: the report attributes 1060 becoming 36 to eight-bit truncation, and the fix retains the full-status check while examining both output streams. INFERRED: 36 equals 1060 modulo 256, consistent with lost high bits; this single reported result does not prove all Windows exit statuses or Bun versions behave this way. Unlike `$?` versus `$LASTEXITCODE`, the suspect value is already the runtime's child status.

## Workaround

For this sc.exe query, inspect both captured output streams for a standalone `1060` as the fix does, alongside a full status of 1060. Avoid using the wrapper error message, which can contain unrelated numbers, or treating bare status 36 as proof of absence: other failures can share that value. Treat ambiguous results as unknown. Output formats and localization still require validation on target hosts.

## Verification note

No Windows reproduction was run for this draft. Issue 216 includes a reported standalone transcript; the committed tests simulate the status and output. The proposed control and scope beyond the reported Bun version remain unverified here. PowerShell version was not identified; the issue concerns Bun's child-process interface.

## Sources

- [lidge-jun/opencodex@6a4e9ce113](https://github.com/lidge-jun/opencodex/commit/6a4e9ce1136c9e8f802c6391e01c1885a13205a4)
- [lidge-jun/opencodex@58f70090d6](https://github.com/lidge-jun/opencodex/commit/58f70090d6cde4dd30af8f6deca8da87e3e68c40)
- [lidge-jun/opencodex: src/lib/winsw.ts](https://github.com/lidge-jun/opencodex/blob/58f70090d6cde4dd30af8f6deca8da87e3e68c40/src/lib/winsw.ts#L209-L236)
- [lidge-jun/opencodex: tests/winsw.test.ts](https://github.com/lidge-jun/opencodex/blob/58f70090d6cde4dd30af8f6deca8da87e3e68c40/tests/winsw.test.ts#L137-L155)
- [lidge-jun/opencodex#216](https://github.com/lidge-jun/opencodex/issues/216)
- [lidge-jun/opencodex#219](https://github.com/lidge-jun/opencodex/pull/219)
