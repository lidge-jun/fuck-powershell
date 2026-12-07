---
title: "a killed Bun child reports no signal on Windows, so a SIGKILL assertion fails"
description: "exit-codes landmine — hard-error (both)"
sidebar:
  label: "killed child null signal"
---

<p class="case-eyebrow">exit codes · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#windows-child-termination-metadata">windows-child-termination-metadata</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, bun</span></div><div class="row"><span class="k">Fails as</span><span class="v">ASSERTION MISMATCH</span></div><div class="row"><span class="k">Mechanism</span><span class="v">windows child termination metadata</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">platform termination assertions</span></span></div></div>

## Symptom

A crash-recovery test kills its Bun child at a selected point and expects
`child.signalCode` to be `SIGKILL`. The Windows branch instead needs to check for
`null` and a nonzero exit code. A portable test cannot use the POSIX assertion
unchanged.

OBSERVED in the OpenCodex commit: the author says the Windows report is "a null
signal and a nonzero exit code". The changed test asserts those values on Windows,
and asserts `SIGKILL` elsewhere. The fixture writes a point marker and registers
an exit-handler sentinel; the test checks that only the marker was written.
These are commit claims and test assertions, not a captured Windows test run.

## Repro

With Bun installed, save this as `kill-test.js` and run `bun kill-test.js` from
PowerShell. The child writes its marker synchronously before killing itself.

```js
const childSource = `
  const { writeSync } = require("node:fs");
  process.on("exit", () => writeSync(1, "orderly exit"));
  writeSync(1, "point");
  process.kill(process.pid, "SIGKILL");
  throw new Error("kill returned");
`;
const child = Bun.spawn([process.execPath, "-e", childSource], {
  stdout: "pipe", stderr: "inherit",
});
const [code, output] = await Promise.all([
  child.exited, new Response(child.stdout).text(),
]);
console.log({ code, signal: child.signalCode, output });
if (output !== "point") throw new Error("child did not die at the point");
if (process.platform === "win32") {
  if (child.signalCode !== null || code === 0) throw new Error("unexpected termination metadata");
} else if (child.signalCode !== "SIGKILL") {
  throw new Error("expected SIGKILL");
}
```

The project's test expects the Windows result to have a null signal and nonzero
code; on POSIX it expects `SIGKILL`. The exact nonzero code is not specified.

## Cause

The commit describes the Windows kill as `TerminateProcess`, not POSIX signal
delivery. INFERRED: a result that exposes a Windows exit code cannot be assumed
to carry the POSIX signal identity expected by the same Bun test on POSIX. This
claim is scoped to the operation and runtime tested here, not every Windows
process API or every termination mode.

## Workaround

Check the platform-specific termination metadata and also prove the child reached
the intended point without running its orderly-exit handler. A nonzero code alone
could come from an ordinary error exit; it does not establish abrupt termination.
Use a synchronous marker and sentinel as in the fixture, and ensure the parent's
stdout pipe remains open while collecting them.

## Verification note

The cited commit records the expected behavior and test changes, but does not
itself record a Windows or CI execution result. The standalone reproduction above
is reconstructed from the fixture and has not been run on Windows in this lane;
Bun and PowerShell versions are not specified by the evidence.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/3f5530ba86a14eb8f9ff6fde953ae6cf6d27ffa3>
- <https://github.com/lidge-jun/opencodex/blob/3f5530ba86a14eb8f9ff6fde953ae6cf6d27ffa3/tests/clients/link-ws-activity-holds.test.ts#L165-L181>
- <https://github.com/lidge-jun/opencodex/blob/3f5530ba86a14eb8f9ff6fde953ae6cf6d27ffa3/tests/fixtures/link-ws-holds-crash.ts#L9-L19>
