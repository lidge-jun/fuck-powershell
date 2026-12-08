---
title: "a second RemoteServiceDiscovery client on the same device evicts macOS remoted's connection, leaving Xcode and devicectl blind"
description: "A host-side tool that opens its own RemoteServiceDiscovery (RSD) connection to a USB-attached iOS device on macOS fails intermittently with ConnectionResetError (or ConnectionRefusedError on iOS 27.2). Afterwards Xcode…"
fp: {"id":"ios-rsd-one-connection-per-peer-evicts-remoted","category":"services","os":["ios"],"versions":null,"applies":{"ios":">=26.2","env":["physical"]},"appliesSummary":"ios >=26.2 · env physical","verifiedOn":["ios 27.2 physical · doronz88/pymobiledevice3#1995"],"failure":"misleading-error","context":["agent","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-ios","label":"ios"}],"invokes":[],"failsAs":[{"id":"error-econnreset","label":"econnreset"}],"mechanisms":[{"id":"mechanism-rsd-single-connection-per-peer","label":"rsd single connection per peer"}],"fixes":[{"id":"workaround-single-rsd-client","label":"single rsd client"}],"unsafe":[],"refs":[{"url":"https://github.com/doronz88/pymobiledevice3/pull/1995","label":"doronz88/pymobiledevice3#1995"},{"url":"https://github.com/doronz88/pymobiledevice3/commit/7f2e767142892b62d39d4ee35d25f87a8e2245b8","label":"doronz88/pymobiledevice3@7f2e767142"}],"summary":"A host-side tool that opens its own RemoteServiceDiscovery (RSD) connection to a USB-attached iOS device on macOS fails intermittently with ConnectionResetError (or ConnectionRefusedError on iOS 27.2). Afterwards Xcode…","fixAnchor":"workaround","src":"cases/ios/services/ios-rsd-one-connection-per-peer-evicts-remoted.md","related":[]}
---

## Symptom

A host-side tool that opens its own RemoteServiceDiscovery (RSD) connection to a USB-attached
iOS device on macOS fails intermittently with `ConnectionResetError` (or
`ConnectionRefusedError` on iOS 27.2). Afterwards Xcode and `devicectl` may show the device
with incomplete information until `remoted` restarts (pymobiledevice3#1995).

## Repro

Historical, from pymobiledevice3#1995 (merged 2026-09-30); no physical device was used here.
On macOS with an iOS 26.2+ device attached, run a client that performs its own RSD handshake
while Xcode's `remoted` is connected; watch `remoted`'s log for "Device connection
interrupted" and the client for connection resets roughly every redial.

## Cause

Per the PR's investigation: from iOS 26.2 the device keeps one RSD connection per peer UUID,
so a client that reuses `remoted`'s UUID evicts `remoted`, which redials and evicts the client.
On `remoted`'s own tunnel the device keeps a single RSD connection whatever the UUID, so any
second client evicts `remoted`; after a few rounds `remoted` stops redialing.

## Workaround

Let one process own the device's RSD connection and route every consumer (viewer, test
runner, control script) through it, instead of starting a second daemon or client per task.
If you write the client, identify with a stable UUID of your own (the PR uses a
deterministic host id) and do not reuse `remoted`'s. If `devicectl` shows a half-known
device after such a run, restart `remoted` rather than retrying the client.

## Sources

- [doronz88/pymobiledevice3#1995](https://github.com/doronz88/pymobiledevice3/pull/1995)
- [doronz88/pymobiledevice3@7f2e767142](https://github.com/doronz88/pymobiledevice3/commit/7f2e767142892b62d39d4ee35d25f87a8e2245b8)
