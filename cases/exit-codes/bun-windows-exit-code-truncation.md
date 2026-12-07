---
id: bun-windows-exit-code-truncation
title: "Bun on Windows can report a truncated sc.exe exit status"
category: exit-codes
versions: "both"
failure: misleading-error
context: [script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/6a4e9ce1136c9e8f802c6391e01c1885a13205a4
  - https://github.com/lidge-jun/opencodex/commit/58f70090d6cde4dd30af8f6deca8da87e3e68c40
  - https://github.com/lidge-jun/opencodex/blob/58f70090d6cde4dd30af8f6deca8da87e3e68c40/src/lib/winsw.ts#L209-L236
  - https://github.com/lidge-jun/opencodex/blob/58f70090d6cde4dd30af8f6deca8da87e3e68c40/tests/winsw.test.ts#L137-L155
  - https://github.com/lidge-jun/opencodex/issues/216
  - https://github.com/lidge-jun/opencodex/pull/219
ontology:
  affects: [runtime-bun, env-windows]
  invokes: [command-sc-exe]
  manifests_as: [error-exit-code-leak]
  caused_by: [mechanism-bun-windows-exit-code-truncation]
  related_to: [case:exit-code-vs-dollar-q, case:localized-cli-output-parsing, case:perl-alarm-raw-wait-status]
---

# Bun on Windows can report a truncated sc.exe exit status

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
