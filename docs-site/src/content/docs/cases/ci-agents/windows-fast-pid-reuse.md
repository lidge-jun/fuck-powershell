---
title: "an exited child's PID can be reused before a Windows recovery test probes it"
description: "OBSERVED: OpenCodex commit b9fb2c7366 reports that a reused exited-child PID made a recovery parent appear alive, so recovery fenced before the publication stage targeted by its failure-fence tests. Its test comment…"
fp: {"id":"windows-fast-pid-reuse","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["ci","script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[{"id":"error-assertion-mismatch","label":"assertion mismatch"}],"mechanisms":[{"id":"mechanism-reused-process-identifier","label":"reused process identifier"}],"fixes":[{"id":"workaround-verify-process-identity","label":"verify process identity"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/b9fb2c7366cf9606136d243bebe81a2ceff942db","label":"lidge-jun/opencodex@b9fb2c7366"},{"url":"https://github.com/lidge-jun/opencodex/blob/b9fb2c7366cf9606136d243bebe81a2ceff942db/tests/codex-integration/codex-cli-update-windows-pending.test.ts#L15-L30","label":"lidge-jun/opencodex: tests/codex-integration/codex-cli-update-windows-pending.test.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/b9fb2c7366cf9606136d243bebe81a2ceff942db/tests/codex-integration/codex-cli-update-windows-pending.test.ts#L39-L45","label":"lidge-jun/opencodex: tests/codex-integration/codex-cli-update-windows-pending.test.ts"},{"url":"https://learn.microsoft.com/en-us/windows/win32/procthread/process-handles-and-identifiers","label":"learn.microsoft.com/en-us/windows/win32/procthread/process-handles-and-identifiers"}],"summary":"OBSERVED: OpenCodex commit b9fb2c7366 reports that a reused exited-child PID made a recovery parent appear alive, so recovery fenced before the publication stage targeted by its failure-fence tests. Its test comment…","fixAnchor":"workaround","src":"cases/windows/ci-agents/windows-fast-pid-reuse.md","related":[{"id":"pid-reuse-stale-process-identity","category":"processes","title":"A recycled PID can make a stale owner record block startup","os":["linux"]},{"id":"killed-child-null-signal","category":"exit-codes","title":"a killed Bun child reports no signal on Windows, so a SIGKILL assertion fails","os":["windows"]},{"id":"ntfs-atime-disabled-by-default","category":"env-paths","title":"A test that proves 'the file was read' by watching atime move cannot see the read on Windows: NTFS last-access updates are disabled by default","os":["windows"]},{"id":"test-path-finds-distro-tool","category":"ci-agents","title":"a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux","os":["linux"]},{"id":"bigint-file-identity-on-windows","category":"env-paths","title":"Bun's numeric Windows file IDs can round together and pass a replacement check","os":["windows"]}]}
---

## Symptom

OBSERVED: OpenCodex commit b9fb2c7366 reports that a reused exited-child PID made a recovery parent appear alive, so recovery fenced before the publication stage targeted by its failure-fence tests. Its test comment identifies hosted Windows dev batch 40824593871. The commit does not provide the raw assertion output or a reproduction rate.

## Repro

Run it from a new empty temporary folder, so nothing existing can be overwritten:

```powershell
$ErrorActionPreference = 'Stop'
Set-Location (New-Item -ItemType Directory (Join-Path $env:TEMP ('fpx-' + [guid]::NewGuid().ToString('N'))))
```

INFERRED experiment, using Node.js on Windows. Save as `pid-reuse.js` and run `node pid-reuse.js`. Each subprocess has exited before its PID is stored; a repeated value demonstrates that an earlier exited process's PID now belonged to a later process.

```js
const { spawnSync } = require('node:child_process');
const seen = new Set();
for (let i = 0; i < 10000; i++) {
  const child = spawnSync(process.execPath, ['-e', ''], { windowsHide: true });
  if (child.error) throw child.error;
  if (child.status !== 0 || !child.pid) throw new Error('child failed');
  if (seen.has(child.pid)) {
    console.log('reused PID:', child.pid, 'after', i + 1, 'launches');
    process.exit(0);
  }
  seen.add(child.pid);
}
console.log('No reuse observed in this run');
```

Reuse is nondeterministic; no repeat in this bounded run does not disprove it. This experiment demonstrates identifier reuse, not the project's recovery fence itself. PID reuse is not exclusive to Windows.

## Cause

A PID identifies a process during its lifetime; after that process exits the identifier can be assigned to another process. An earlier successful absence check cannot guarantee that a later liveness probe refers to the same process or remains absent. INFERRED: a PID-only probe may find the replacement and wrongly attribute its liveness to the original. The test's previous fixture spawned a child and retained its PID; the changed fixture probes a different candidate for `ESRCH` before running the tests.

## Workaround

For real process tracking, retain a process handle where possible; when persisting a PID across restarts, compare an independently recorded process creation time or other strong identity before acting, and handle inaccessible or ambiguous identity as unknown. A PID liveness check alone does not prove ownership.

For a test, inject or mock the liveness check when possible, or use a controlled candidate and verify absence at the point of use. The commit uses `0x7ffffffc` and checks `ESRCH` at setup; its claim that this number will never be allocated is a fixture assumption, not a documented allocation guarantee established here. A one-time absence check is still subject to a race.

## Verification note

The incident is reported by the cited commit and test comment; the standalone Node experiment and its timing have not been verified on Windows. PowerShell versions are not specified in the incident; "both" denotes that the mechanism is independent of PowerShell version.

## Sources

- [lidge-jun/opencodex@b9fb2c7366](https://github.com/lidge-jun/opencodex/commit/b9fb2c7366cf9606136d243bebe81a2ceff942db)
- [lidge-jun/opencodex: tests/codex-integration/codex-cli-update-windows-pending.test.ts](https://github.com/lidge-jun/opencodex/blob/b9fb2c7366cf9606136d243bebe81a2ceff942db/tests/codex-integration/codex-cli-update-windows-pending.test.ts#L15-L30)
- [lidge-jun/opencodex: tests/codex-integration/codex-cli-update-windows-pending.test.ts](https://github.com/lidge-jun/opencodex/blob/b9fb2c7366cf9606136d243bebe81a2ceff942db/tests/codex-integration/codex-cli-update-windows-pending.test.ts#L39-L45)
- [learn.microsoft.com/en-us/windows/win32/procthread/process-handles-and-identifiers](https://learn.microsoft.com/en-us/windows/win32/procthread/process-handles-and-identifiers)
