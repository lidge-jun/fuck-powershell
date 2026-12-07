---
title: "a killed Bun child reports no signal on Windows, so a SIGKILL assertion fails"
description: "A crash-recovery test kills its Bun child at a selected point and expects child.signalCode to be SIGKILL. The Windows branch instead needs to check for null and a nonzero exit code. A portable test cannot use the POSIX…"
fp: {"id":"killed-child-null-signal","category":"exit-codes","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-bun","label":"bun"}],"invokes":[],"failsAs":[{"id":"error-assertion-mismatch","label":"assertion mismatch"}],"mechanisms":[{"id":"mechanism-windows-child-termination-metadata","label":"windows child termination metadata"}],"fixes":[{"id":"workaround-platform-termination-assertions","label":"platform termination assertions"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/3f5530ba86a14eb8f9ff6fde953ae6cf6d27ffa3","label":"lidge-jun/opencodex@3f5530ba86"},{"url":"https://github.com/lidge-jun/opencodex/blob/3f5530ba86a14eb8f9ff6fde953ae6cf6d27ffa3/tests/clients/link-ws-activity-holds.test.ts#L165-L181","label":"lidge-jun/opencodex: tests/clients/link-ws-activity-holds.test.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/3f5530ba86a14eb8f9ff6fde953ae6cf6d27ffa3/tests/fixtures/link-ws-holds-crash.ts#L9-L19","label":"lidge-jun/opencodex: tests/fixtures/link-ws-holds-crash.ts"}],"summary":"A crash-recovery test kills its Bun child at a selected point and expects child.signalCode to be SIGKILL. The Windows branch instead needs to check for null and a nonzero exit code. A portable test cannot use the POSIX…","fixAnchor":"workaround","src":"cases/windows/exit-codes/killed-child-null-signal.md","related":[{"id":"ntfs-atime-disabled-by-default","category":"env-paths","title":"A test that proves 'the file was read' by watching atime move cannot see the read on Windows: NTFS last-access updates are disabled by default","os":["windows"]},{"id":"test-path-finds-distro-tool","category":"ci-agents","title":"a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux","os":["linux"]},{"id":"windows-fast-pid-reuse","category":"ci-agents","title":"an exited child's PID can be reused before a Windows recovery test probes it","os":["windows"]},{"id":"bigint-file-identity-on-windows","category":"env-paths","title":"Bun's numeric Windows file IDs can round together and pass a replacement check","os":["windows"]},{"id":"windows-socket-reset-discards-replies","category":"streams","title":"Closing a Windows Unix socket with unread input can discard replies","os":["windows"]}]}
---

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

## Sources

- [lidge-jun/opencodex@3f5530ba86](https://github.com/lidge-jun/opencodex/commit/3f5530ba86a14eb8f9ff6fde953ae6cf6d27ffa3)
- [lidge-jun/opencodex: tests/clients/link-ws-activity-holds.test.ts](https://github.com/lidge-jun/opencodex/blob/3f5530ba86a14eb8f9ff6fde953ae6cf6d27ffa3/tests/clients/link-ws-activity-holds.test.ts#L165-L181)
- [lidge-jun/opencodex: tests/fixtures/link-ws-holds-crash.ts](https://github.com/lidge-jun/opencodex/blob/3f5530ba86a14eb8f9ff6fde953ae6cf6d27ffa3/tests/fixtures/link-ws-holds-crash.ts#L9-L19)
