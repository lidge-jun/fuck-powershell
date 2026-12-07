---
title: "a Windows loopback connect can time out or be denied even when a startup probe expects connection refused"
description: "OBSERVED in OpenCodex's troubleshooting documentation: on some Windows hosts a connection to an unused 127.0.0.1:10100 can time out. Older releases then reported “Proxy ownership is unverified” or “Shared-client owner…"
fp: {"id":"unused-loopback-connect-times-out","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[{"id":"error-loopback-connect-inconclusive","label":"loopback connect inconclusive"}],"mechanisms":[{"id":"mechanism-loopback-connect-inconclusive","label":"loopback connect inconclusive"}],"fixes":[{"id":"workaround-loopback-vacancy-check","label":"loopback vacancy check"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/fc0816c29ac2d9ed8229b55c62c1e758402084b0","label":"lidge-jun/opencodex@fc0816c29a"},{"url":"https://github.com/lidge-jun/opencodex/blob/fc0816c29ac2d9ed8229b55c62c1e758402084b0/docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md#L6-L14","label":"lidge-jun/opencodex: docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md"},{"url":"https://github.com/lidge-jun/opencodex/blob/fc0816c29ac2d9ed8229b55c62c1e758402084b0/src/server/proxy-liveness.ts#L592-L609","label":"lidge-jun/opencodex: src/server/proxy-liveness.ts"},{"url":"https://github.com/lidge-jun/opencodex/commit/7750922d83db4e9147592cfbcb7c61bf7bea7ec1","label":"lidge-jun/opencodex@7750922d83"},{"url":"https://github.com/lidge-jun/opencodex/blob/7750922d83db4e9147592cfbcb7c61bf7bea7ec1/docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md#L6-L18","label":"lidge-jun/opencodex: docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md"},{"url":"https://github.com/lidge-jun/opencodex/commit/e04474b83ae9355a38df5f97c5033087476558a1","label":"lidge-jun/opencodex@e04474b83a"},{"url":"https://github.com/lidge-jun/opencodex/blob/e04474b83ae9355a38df5f97c5033087476558a1/tests/server/proxy-liveness-recovery.test.ts#L216-L239","label":"lidge-jun/opencodex: tests/server/proxy-liveness-recovery.test.ts"}],"summary":"OBSERVED in OpenCodex's troubleshooting documentation: on some Windows hosts a connection to an unused 127.0.0.1:10100 can time out. Older releases then reported “Proxy ownership is unverified” or “Shared-client owner…","fixAnchor":"workaround","src":"cases/windows/env-paths/unused-loopback-connect-times-out.md","related":[]}
---

## Symptom

OBSERVED in OpenCodex's troubleshooting documentation: on some Windows hosts a
connection to an unused `127.0.0.1:10100` can time out. Older releases then
reported “Proxy ownership is unverified” or “Shared-client owner could not be
verified.” The documentation also gives `connect EACCES ::1:10100` as an example
when IPv6 loopback traffic is filtered. It does not establish that this IPv6 port
was vacant for that particular error.

## Repro

On a Windows host exhibiting the reported behavior, with Node installed, choose a
port independently confirmed to have no listener on the tested address. Save this
as `probe.js` in a new empty temporary folder and run `node probe.js 127.0.0.1 10100`, substituting that port. Use
`::1` to investigate the separately reported IPv6 access-denied case.

```js
const net = require('node:net');
const host = process.argv[2];
const port = Number(process.argv[3]);
const socket = net.createConnection({ host, port });
socket.setTimeout(3000, () => { console.log('connect timed out'); socket.destroy(); });
socket.on('connect', () => { console.log('connected'); socket.destroy(); });
socket.on('error', e => console.log(e.code, e.syscall, e.message));
```

A normal refusal may appear instead. This is a diagnostic sketch, not a known
reliable trigger; the source does not identify the configuration required for the
timeout or the exact filtering setup for EACCES.

## Cause

INFERRED: a timeout or denied connection leaves listener presence unresolved;
neither proves that the port is busy or vacant. The source attributes the EACCES
example to filtered IPv6 loopback traffic, but does not identify a filter or
establish the underlying cause of the timeout. No universal Windows socket behavior
or PowerShell-version dependence is established.

## Workaround

Keep timeout and connect-phase EACCES as unknown, not as refusal or proof of a
listener. Inspect endpoint ownership and local filtering; only proceed when separate
ownership evidence supports the decision. OpenCodex uses bounded bind checks on the
literal loopback address and the same-family wildcard, and retains its ownership
checks; a failed or inconclusive check remains unknown. Its source notes that a
specific bind alone can coexist with an earlier wildcard listener. Bind checks are
momentary and subject to races, so retain an ownership fence through publication and
handle a subsequent bind failure. Consider both IPv4 and IPv6 when applicable.

## Verification note

Historical: the documentation reports the symptoms but does not provide a host
configuration or raw capture. The linked tests inject timeouts and EACCES and mock
bind results; they verify application classification, not a live Windows network
failure. The diagnostic sketch has not been run on an affected host.

## Sources

- [lidge-jun/opencodex@fc0816c29a](https://github.com/lidge-jun/opencodex/commit/fc0816c29ac2d9ed8229b55c62c1e758402084b0)
- [lidge-jun/opencodex: docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md](https://github.com/lidge-jun/opencodex/blob/fc0816c29ac2d9ed8229b55c62c1e758402084b0/docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md#L6-L14)
- [lidge-jun/opencodex: src/server/proxy-liveness.ts](https://github.com/lidge-jun/opencodex/blob/fc0816c29ac2d9ed8229b55c62c1e758402084b0/src/server/proxy-liveness.ts#L592-L609)
- [lidge-jun/opencodex@7750922d83](https://github.com/lidge-jun/opencodex/commit/7750922d83db4e9147592cfbcb7c61bf7bea7ec1)
- [lidge-jun/opencodex: docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md](https://github.com/lidge-jun/opencodex/blob/7750922d83db4e9147592cfbcb7c61bf7bea7ec1/docs-site/src/content/docs/troubleshooting/windows-loopback-startup.md#L6-L18)
- [lidge-jun/opencodex@e04474b83a](https://github.com/lidge-jun/opencodex/commit/e04474b83ae9355a38df5f97c5033087476558a1)
- [lidge-jun/opencodex: tests/server/proxy-liveness-recovery.test.ts](https://github.com/lidge-jun/opencodex/blob/e04474b83ae9355a38df5f97c5033087476558a1/tests/server/proxy-liveness-recovery.test.ts#L216-L239)
