---
title: "os.homedir() escapes a Windows test sandbox when HOME disagrees with USERPROFILE"
description: "A test puts its temporary home under a sandbox and asserts every service state path begins with that directory. The assertion passes on POSIX but fails on a Windows runner: one state path points into the runner's…"
fp: {"id":"homedir-escapes-test-sandbox","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["ci","script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"},{"id":"runtime-bun","label":"bun"},{"id":"runtime-rust","label":"rust"}],"invokes":[],"failsAs":[{"id":"error-assertion-mismatch","label":"assertion mismatch"}],"mechanisms":[{"id":"mechanism-homedir-uses-userprofile","label":"homedir uses userprofile"}],"fixes":[{"id":"workaround-pin-test-userprofile","label":"pin test userprofile"}],"unsafe":[{"id":"workaround-weaken-assertion","label":"weaken assertion"}],"refs":[{"url":"https://github.com/lidge-jun/opencodex/actions/runs/35816970127","label":"github.com/lidge-jun/opencodex/actions/runs/35816970127"},{"url":"https://github.com/lidge-jun/opencodex/pull/5634","label":"lidge-jun/opencodex#5634"},{"url":"https://github.com/goat-si/goat/pull/4150","label":"goat-si/goat#4150"},{"url":"https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md#L7","label":"goat-si/goat: docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md"},{"url":"https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md#L81","label":"goat-si/goat: docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md"}],"summary":"A test puts its temporary home under a sandbox and asserts every service state path begins with that directory. The assertion passes on POSIX but fails on a Windows runner: one state path points into the runner's…","fixAnchor":"workaround","src":"cases/windows/env-paths/homedir-escapes-test-sandbox.md","related":[{"id":"killed-child-null-signal","category":"exit-codes","title":"a killed Bun child reports no signal on Windows, so a SIGKILL assertion fails","os":["windows"]},{"id":"ntfs-atime-disabled-by-default","category":"env-paths","title":"A test that proves 'the file was read' by watching atime move cannot see the read on Windows: NTFS last-access updates are disabled by default","os":["windows"]},{"id":"test-path-finds-distro-tool","category":"ci-agents","title":"a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux","os":["linux"]},{"id":"windows-fast-pid-reuse","category":"ci-agents","title":"an exited child's PID can be reused before a Windows recovery test probes it","os":["windows"]},{"id":"bigint-file-identity-on-windows","category":"env-paths","title":"Bun's numeric Windows file IDs can round together and pass a replacement check","os":["windows"]}]}
---

## Symptom

A test puts its temporary home under a sandbox and asserts every service state
path begins with that directory. The assertion passes on POSIX but fails on a
Windows runner: one state path points into the runner's effective user home
instead of the test's temporary home.

## Repro

```ts
import { homedir } from "node:os";
import { join } from "node:path";

process.env.HOME = "C:\\sandbox\\requested-home";
process.env.USERPROFILE = "C:\\sandbox\\home";
console.log(homedir());
// Windows: C:\sandbox\home, not C:\sandbox\requested-home

const statePath = join(homedir(), ".opencodex", "service.json");
statePath.startsWith(process.env.HOME); // false
```

## Cause

On Windows, `os.homedir()` reads `USERPROFILE`, not `HOME`. The test configured
its own temporary home through `HOME`, but a legacy service-state path called
`os.homedir()` and therefore resolved under the runner's user profile. The
service path was outside the test's per-test sandbox, so the original
`startsWith(tempHome)` assertion correctly failed. Pinning `USERPROFILE` to that
test's temporary home makes the path and assertion agree.

OpenCodex's `tests/service/service-claim.test.ts` exposed this on
`windows-latest` in run 35816970127. PR #5634 sets `USERPROFILE` to the test's
temp home on win32, keeps the original raw `startsWith` assertion unchanged,
and restores the variable in `finally`.

## Workaround

For a Windows test that calls code using `os.homedir()`, set `USERPROFILE` to
that test's own temporary home and restore its previous value in `finally`:

```ts
const previous = process.env.USERPROFILE;
try {
  if (process.platform === "win32") process.env.USERPROFILE = tempHome;
  // Keep the original assertion: every state path starts with tempHome.
  await exerciseServiceClaim();
} finally {
  if (process.platform === "win32") {
    if (previous === undefined) delete process.env.USERPROFILE;
    else process.env.USERPROFILE = previous;
  }
}
```

Keep this override local to the test. Do not pin `USERPROFILE` in a shared
`createTempHome` helper when another suite relies on the shared sandbox.

Unsafe fixes:

- Widen the assertion to accept a shared sandbox such as `HOME/.opencodex`.
  That allows paths outside this test's own temporary home and weakens isolation.
- Canonicalize both paths merely to make the shared-sandbox variant pass. It
  preserves the widened boundary and therefore has the same isolation defect.
- Skip the Windows assertion or replace it with a suffix/basename check; either
  hides a path escaping the test's sandbox.

## A scheduled-task process has no HOME at all (GOAT 2, 2026-12-07)

A test sandbox is one way `HOME` and `USERPROFILE` disagree. A process started by
Task Scheduler is another, and there `HOME` is missing entirely. OBSERVED: on PC1
(Windows 11) GOAT 2's host, running as the scheduled task `\GOAT 2\goat2-host`, had
no `HOME` in its environment, and on Devin's clean Windows Server 2022 `HOME` did not
exist in a scheduled task's environment either. You never see this from a terminal,
because shells and Git Bash usually set `HOME`.

Code that reads `HOME` and falls back to the working folder then keeps its state
wherever the task happened to start. In GOAT 2 the shared `.codex` folder and Claude
Code's `~/` settings path resolved under the host's working folder this way (source
finding). PR #4150 falls back to `USERPROFILE` when `HOME` is unset.

On Windows, read `USERPROFILE` or the Known Folder API, and treat `HOME` as an
optional override.

## Sources

- [github.com/lidge-jun/opencodex/actions/runs/35816970127](https://github.com/lidge-jun/opencodex/actions/runs/35816970127)
- [lidge-jun/opencodex#5634](https://github.com/lidge-jun/opencodex/pull/5634)
- [goat-si/goat#4150](https://github.com/goat-si/goat/pull/4150)
- [goat-si/goat: docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md](https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md#L7)
- [goat-si/goat: docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md](https://github.com/goat-si/goat/blob/3f4a5f0ed4fb2cd41ddba0afa567f61732ebddf4/docs/design/devlog/2026-12-07-windows-provider-runtime-detection.md#L81)
