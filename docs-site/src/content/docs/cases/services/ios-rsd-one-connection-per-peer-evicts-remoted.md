---
title: "a second RemoteServiceDiscovery connection over macOS remoted's own device tunnel evicts remoted, leaving Xcode and devicectl blind"
description: "On macOS, a host-side tool that opens its own RemoteServiceDiscovery (RSD) connection to a USB-attached iOS device through remoted's tunnel fails intermittently with ConnectionResetError (ConnectionRefusedError on iOS…"
fp: {"id":"ios-rsd-one-connection-per-peer-evicts-remoted","category":"services","os":["ios"],"versions":null,"applies":{"ios":">=26.2","env":["physical"]},"appliesSummary":"ios >=26.2 · env physical","verifiedOn":["ios 27.2 physical · doronz88/pymobiledevice3#1995"],"failure":"misleading-error","context":["agent","script"],"source":"third-party","repro":"historical","affects":[{"id":"env-ios","label":"ios"}],"invokes":[],"failsAs":[{"id":"error-econnreset","label":"econnreset"}],"mechanisms":[{"id":"mechanism-rsd-single-connection-per-peer","label":"rsd single connection per peer"}],"fixes":[{"id":"workaround-separate-userspace-rsd-tunnel","label":"separate userspace rsd tunnel"}],"unsafe":[],"refs":[{"url":"https://github.com/doronz88/pymobiledevice3/pull/1995","label":"doronz88/pymobiledevice3#1995"},{"url":"https://github.com/doronz88/pymobiledevice3/commit/7f2e767142892b62d39d4ee35d25f87a8e2245b8","label":"doronz88/pymobiledevice3@7f2e767142"}],"summary":"On macOS, a host-side tool that opens its own RemoteServiceDiscovery (RSD) connection to a USB-attached iOS device through remoted's tunnel fails intermittently with ConnectionResetError (ConnectionRefusedError on iOS…","fixAnchor":"workaround","src":"cases/ios/services/ios-rsd-one-connection-per-peer-evicts-remoted.md","related":[]}
---

## Symptom

On macOS, a host-side tool that opens its own RemoteServiceDiscovery (RSD) connection to a
USB-attached iOS device through `remoted`'s tunnel fails intermittently with
`ConnectionResetError` (`ConnectionRefusedError` on iOS 27.2), and `remoted`'s log shows
"Device connection interrupted". After a few rounds `remoted` stops redialing and Xcode and
`devicectl` show the device with incomplete information until `remoted` restarts
(pymobiledevice3#1995).

## Repro

Historical, from pymobiledevice3#1995 (merged 2026-09-30); no physical device was used here.
The PR's author tested an iPhone 11 on iOS 27.2 with macOS 27 while `remoted` held a CoreDevice
tunnel, making a lockdown call every second for 6 s:

| transport / handshake UUID | sessions | remoted interruptions |
|---|---|---|
| separate userspace tunnel, host id | 6/6 OK | 0 |
| separate userspace tunnel, remoted's UUID | 3/3 OK | 0 |
| remoted's native tunnel, remoted's UUID | resets; remoted stopped redialing | repeated |
| remoted's native tunnel, host id | 2/3 OK | repeated |

The PR also reproduced the original report: `remote start-tunnel` (as root, which chose the
native tunnel) followed by `remote rsd-info` failed with `ConnectionResetError` on the first run.
iOS 26.2 as the first affected version comes from the reporter's matrix; 26.2-27.0 were not
tested in the PR.

## Cause

Per the PR: from iOS 26.2 the device keeps one RSD connection per peer UUID, so a handshake with
`remoted`'s UUID evicts `remoted`, which redials and evicts the client. On `remoted`'s own
(native) tunnel the device keeps a single RSD connection whatever the UUID, so changing the UUID
does not help there: any second connection on that tunnel evicts `remoted`.

## Workaround

Do not open RSD connections over `remoted`'s native tunnel. Give your tool its own userspace
tunnel (pymobiledevice3 made that the default on macOS in this PR; the native tunnel remains its
no-root fallback for iOS 17.0-17.3, which the userspace tunnel cannot serve) and identify with a
stable UUID of your own. Funnelling your consumers through one process does not avoid the
conflict if that process still uses the native tunnel: it opens its own RSD connection, and the
PR's author found no way to use that tunnel without one. If `devicectl` shows a half-known device
after such a run, restart `remoted` rather than retrying the client.

## Sources

- [doronz88/pymobiledevice3#1995](https://github.com/doronz88/pymobiledevice3/pull/1995)
- [doronz88/pymobiledevice3@7f2e767142](https://github.com/doronz88/pymobiledevice3/commit/7f2e767142892b62d39d4ee35d25f87a8e2245b8)
