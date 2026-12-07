---
title: "a Windows excluded TCP port can reject a bind even when no listener appears to own it"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "windows excluded tcp port ranges"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-context">ci</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#windows-excluded-tcp-port-ranges">windows-excluded-tcp-port-ranges</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">EXCLUDED PORT BIND EACCES</span></div><div class="row"><span class="k">Mechanism</span><span class="v">windows excluded tcp port ranges</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">choose bindable tcp port</span></span></div></div>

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

## Refs

- <https://github.com/goat-si/goat/commit/6a4d24db3457dfc9bb74dfaf4932b9ef061c860d>
- <https://github.com/goat-si/goat/blob/6a4d24db3457dfc9bb74dfaf4932b9ef061c860d/apps/web/vite.config.ts#L106-L128>
- <https://github.com/goat-si/goat/commit/12d329ea9b82beae30e188cc7f4f207415ad3eb1>
- <https://github.com/goat-si/goat/blob/12d329ea9b82beae30e188cc7f4f207415ad3eb1/packages/tailscale/src/windowsExcludedPorts.ts#L47-L64>
- <https://github.com/goat-si/goat/blob/12d329ea9b82beae30e188cc7f4f207415ad3eb1/packages/tailscale/src/windowsExcludedPorts.ts#L81-L95>
- <https://github.com/goat-si/goat/blob/12d329ea9b82beae30e188cc7f4f207415ad3eb1/docs/user/remote-access.md#L183-L189>
