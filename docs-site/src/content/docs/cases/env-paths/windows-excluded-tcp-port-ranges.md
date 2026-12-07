---
title: "a Windows excluded TCP port can reject a bind even when no listener appears to own it"
description: "OBSERVED in GOAT's browser test configuration: its source says Windows reserves blocks for Hyper-V and WinNAT, and that binding within one fails with EACCES, causing the test server startup to fail. A separate commit…"
fp: {"id":"windows-excluded-tcp-port-ranges","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","agent","ci"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[{"id":"error-excluded-port-bind-eacces","label":"excluded port bind eacces"}],"mechanisms":[{"id":"mechanism-windows-excluded-tcp-port-ranges","label":"windows excluded tcp port ranges"}],"fixes":[{"id":"workaround-choose-bindable-tcp-port","label":"choose bindable tcp port"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/6a4d24db3457dfc9bb74dfaf4932b9ef061c860d","label":"goat-si/goat@6a4d24db34"},{"url":"https://github.com/goat-si/goat/blob/6a4d24db3457dfc9bb74dfaf4932b9ef061c860d/apps/web/vite.config.ts#L106-L128","label":"goat-si/goat: apps/web/vite.config.ts"},{"url":"https://github.com/goat-si/goat/commit/12d329ea9b82beae30e188cc7f4f207415ad3eb1","label":"goat-si/goat@12d329ea9b"},{"url":"https://github.com/goat-si/goat/blob/12d329ea9b82beae30e188cc7f4f207415ad3eb1/packages/tailscale/src/windowsExcludedPorts.ts#L47-L64","label":"goat-si/goat: packages/tailscale/src/windowsExcludedPorts.ts"},{"url":"https://github.com/goat-si/goat/blob/12d329ea9b82beae30e188cc7f4f207415ad3eb1/packages/tailscale/src/windowsExcludedPorts.ts#L81-L95","label":"goat-si/goat: packages/tailscale/src/windowsExcludedPorts.ts"},{"url":"https://github.com/goat-si/goat/blob/12d329ea9b82beae30e188cc7f4f207415ad3eb1/docs/user/remote-access.md#L183-L189","label":"goat-si/goat: docs/user/remote-access.md"}],"summary":"OBSERVED in GOAT's browser test configuration: its source says Windows reserves blocks for Hyper-V and WinNAT, and that binding within one fails with EACCES, causing the test server startup to fail. A separate commit…","fixAnchor":"workaround","src":"cases/windows/env-paths/windows-excluded-tcp-port-ranges.md","related":[]}
---

## Symptom

OBSERVED in GOAT's browser test configuration: its source says Windows reserves
blocks for Hyper-V and WinNAT, and that binding within one fails with `EACCES`,
causing the test server startup to fail. A separate commit reports that a
Hyper-V excluded port made its Tailscale HTTPS startup retry indefinitely. These
are source and commit reports, not a reproduced error log.

## Repro

On a Windows machine with Node, inspect the relevant ranges and choose a TCP port
inside a listed IPv4 range that has no ordinary listener:

```powershell
netsh int ipv4 show excludedportrange protocol=tcp
netsh int ipv6 show excludedportrange protocol=tcp
node -e "const s=require('node:net').createServer(); s.on('error',e=>console.log(e.code,e.syscall,e.message)); s.listen(Number(process.argv[1]),'127.0.0.1',()=>{console.log('bound');s.close()})" 61000
```

Replace `61000` with the chosen port. Host configuration and the particular
reservation matter; an excluded range does not guarantee this sketch reproduces
`EACCES` for every host, address or reservation. A successful bind is a valid
result and does not establish that another endpoint or family is available.

## Cause

INFERRED from the source reports: a Windows TCP exclusion can make a port
unavailable independently of an ordinary listening process. A process list alone
therefore cannot establish that a candidate is bindable. This is different from
retained connection state after a listener exits and from a connect-phase timeout
or access denial. The reports do not establish that every bind `EACCES` is caused
by a reservation.

## Workaround

Inspect both IPv4 and IPv6 exclusion lists as relevant, choose another candidate,
and actually bind the intended address and family. Prefer binding port `0` and
publishing the assigned port when a fixed port is unnecessary. Keep the resulting
socket open: closing a probe before the real server binds leaves a race. A port
outside the listed ranges can still be occupied or unavailable for other reasons;
handle bind errors explicitly.

## Verification note

Historical: the linked source comment and commit describe the failure, while the
new tests for excluded ranges use fixtures. No Windows reproduction of this
standalone sketch was run in this drafting round.

## Sources

- [goat-si/goat@6a4d24db34](https://github.com/goat-si/goat/commit/6a4d24db3457dfc9bb74dfaf4932b9ef061c860d)
- [goat-si/goat: apps/web/vite.config.ts](https://github.com/goat-si/goat/blob/6a4d24db3457dfc9bb74dfaf4932b9ef061c860d/apps/web/vite.config.ts#L106-L128)
- [goat-si/goat@12d329ea9b](https://github.com/goat-si/goat/commit/12d329ea9b82beae30e188cc7f4f207415ad3eb1)
- [goat-si/goat: packages/tailscale/src/windowsExcludedPorts.ts](https://github.com/goat-si/goat/blob/12d329ea9b82beae30e188cc7f4f207415ad3eb1/packages/tailscale/src/windowsExcludedPorts.ts#L47-L64)
- [goat-si/goat: packages/tailscale/src/windowsExcludedPorts.ts](https://github.com/goat-si/goat/blob/12d329ea9b82beae30e188cc7f4f207415ad3eb1/packages/tailscale/src/windowsExcludedPorts.ts#L81-L95)
- [goat-si/goat: docs/user/remote-access.md](https://github.com/goat-si/goat/blob/12d329ea9b82beae30e188cc7f4f207415ad3eb1/docs/user/remote-access.md#L183-L189)
