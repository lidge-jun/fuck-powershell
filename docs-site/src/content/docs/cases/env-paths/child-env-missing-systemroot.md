---
title: "a minimal Windows child environment can prevent a Bun producer from starting"
description: "OBSERVED: OpenCodex's commit reports that its Windows CI producer child closed without a protocol line, and the parent reported harnessfailure and inconclusive. The child had a replacement environment with only three…"
fp: {"id":"child-env-missing-systemroot","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"runtime-bun","label":"bun"},{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"}],"invokes":[],"failsAs":[{"id":"error-child-harness-failure","label":"child harness failure"}],"mechanisms":[{"id":"mechanism-child-env-missing-bootstrap","label":"child env missing bootstrap"}],"fixes":[{"id":"workaround-forward-windows-bootstrap-env","label":"forward windows bootstrap env"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/6703aba88ec861a10e09d0da13c08427aa1df253","label":"lidge-jun/opencodex@6703aba88e"},{"url":"https://github.com/lidge-jun/opencodex/blob/6703aba88ec861a10e09d0da13c08427aa1df253/src/lab/fabric/producer-isolate.ts#L42-L65","label":"lidge-jun/opencodex: src/lab/fabric/producer-isolate.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/6703aba88ec861a10e09d0da13c08427aa1df253/src/lab/fabric/producer-isolate.ts#L76-L93","label":"lidge-jun/opencodex: src/lab/fabric/producer-isolate.ts"}],"summary":"OBSERVED: OpenCodex's commit reports that its Windows CI producer child closed without a protocol line, and the parent reported harnessfailure and inconclusive. The child had a replacement environment with only three…","fixAnchor":"workaround","src":"cases/windows/env-paths/child-env-missing-systemroot.md","related":[{"id":"systemd-service-stop-kills-detached-child","category":"services","title":"A detached child dies when its systemd service stops","os":["linux"]},{"id":"macos-multithreaded-fork-libsystem-abort","category":"processes","title":"A fork from a multithreaded macOS host can kill a child before exec","os":["macos"]}]}
---

## Symptom

OBSERVED: OpenCodex's commit reports that its Windows CI producer child closed
without a protocol line, and the parent reported `harness_failure` and
`inconclusive`. The child had a replacement environment with only three
application variables. The same commit reports that a subsequent Windows shard
containing the affected tests went green after several fixes, including adding
Windows variables to that environment. It does not isolate which variable fixed it.

## Repro

On Windows with Bun installed, save this as `probe.js` and run `bun run probe.js`.
It compares the entry-point output and exit status with and without the variables
the project forwarded. Run it on the same Bun version and machine as a failing
child; this probe has not itself been verified on Windows.

```js
const { spawnSync } = require("node:child_process");
const minimal = { TZ: "UTC", NO_COLOR: "1" };
const forwarded = { ...minimal };
for (const key of ["SystemRoot", "windir", "TEMP", "TMP"]) {
  if (process.env[key]) forwarded[key] = process.env[key];
}
for (const [name, env] of [["minimal", minimal], ["forwarded", forwarded]]) {
  const result = spawnSync(process.execPath, ["-e", "console.log('entry reached')"],
    { env, encoding: "utf8" });
  console.log(name, { status: result.status, error: result.error?.message,
    stdout: result.stdout, stderr: result.stderr });
}
```

## Cause

The explicit `env` passed to the producer spawn replaces the ordinary inherited
child environment. The commit author's diagnosis is that without `SystemRoot`,
the Windows loader cannot resolve system DLLs required by that Bun executable;
the source forwards `SystemRoot`, `windir`, `TEMP`, and `TMP` from the parent.
INFERRED: a minimal replacement environment can remove state required by a
particular Windows child. The commit does not independently demonstrate that
`SystemRoot` alone was responsible, or establish that every executable fails
without it.

## Workaround

For a deliberately restricted Windows child environment, explicitly forward the
OS bootstrap variables the child needs from the parent, with case-insensitive
lookup if the environment has been copied into a case-sensitive map. OpenCodex
forwarded `SystemRoot`, `windir`, `TEMP`, and `TMP`. Keep application credentials
and configuration outside the allowlist when isolation requires it; test the
actual executable and its dependencies in Windows CI.

## Verification note

The incident and shard result are reported in the cited commit; the standalone
probe and the claimed loader mechanism were not independently verified here.
The shard contained other fixes, so its result alone does not establish a
single-variable cause. No particular Bun or Windows version was recorded there.

## Sources

- [lidge-jun/opencodex@6703aba88e](https://github.com/lidge-jun/opencodex/commit/6703aba88ec861a10e09d0da13c08427aa1df253)
- [lidge-jun/opencodex: src/lab/fabric/producer-isolate.ts](https://github.com/lidge-jun/opencodex/blob/6703aba88ec861a10e09d0da13c08427aa1df253/src/lab/fabric/producer-isolate.ts#L42-L65)
- [lidge-jun/opencodex: src/lab/fabric/producer-isolate.ts](https://github.com/lidge-jun/opencodex/blob/6703aba88ec861a10e09d0da13c08427aa1df253/src/lab/fabric/producer-isolate.ts#L76-L93)
