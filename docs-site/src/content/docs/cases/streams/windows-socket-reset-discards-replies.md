---
title: "Closing a Windows Unix socket with unread input can discard replies"
description: "OBSERVED: the commit reports that TestAnOpLineOf4096BytesIsReadAndALongerOneEndsTheRegistration lost its one answer on goat-test-pen-windows. The daemon closed the registration after writing while input remained unread.…"
fp: {"id":"windows-socket-reset-discards-replies","category":"streams","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[{"id":"error-assertion-mismatch","label":"assertion mismatch"}],"mechanisms":[{"id":"mechanism-windows-unix-socket-unread-reset","label":"windows unix socket unread reset"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/f4b65935a9543eb9f1cb91b0175075d5931a4ef2","label":"goat-si/goat@f4b65935a9"},{"url":"https://github.com/goat-si/goat/blob/f4b65935a9543eb9f1cb91b0175075d5931a4ef2/apps/pen/internal/daemon/holder.go#L180-L205","label":"goat-si/goat: apps/pen/internal/daemon/holder.go"},{"url":"https://github.com/goat-si/goat/blob/f4b65935a9543eb9f1cb91b0175075d5931a4ef2/apps/pen/internal/daemon/clientops_test.go#L39-L45","label":"goat-si/goat: apps/pen/internal/daemon/clientops_test.go"}],"summary":"OBSERVED: the commit reports that TestAnOpLineOf4096BytesIsReadAndALongerOneEndsTheRegistration lost its one answer on goat-test-pen-windows. The daemon closed the registration after writing while input remained unread.…","fixAnchor":"workaround","src":"cases/windows/streams/windows-socket-reset-discards-replies.md","related":[{"id":"killed-child-null-signal","category":"exit-codes","title":"a killed Bun child reports no signal on Windows, so a SIGKILL assertion fails","os":["windows"]},{"id":"ntfs-atime-disabled-by-default","category":"env-paths","title":"A test that proves 'the file was read' by watching atime move cannot see the read on Windows: NTFS last-access updates are disabled by default","os":["windows"]},{"id":"test-path-finds-distro-tool","category":"ci-agents","title":"a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux","os":["linux"]},{"id":"windows-fast-pid-reuse","category":"ci-agents","title":"an exited child's PID can be reused before a Windows recovery test probes it","os":["windows"]},{"id":"bigint-file-identity-on-windows","category":"env-paths","title":"Bun's numeric Windows file IDs can round together and pass a replacement check","os":["windows"]}]}
---

## Symptom

OBSERVED: the commit reports that `TestAnOpLineOf4096BytesIsReadAndALongerOneEndsTheRegistration` lost its one answer on `goat-test-pen-windows`. The daemon closed the registration after writing while input remained unread. The commit reports that Linux delivered the answer before a connection reset in the old behavior.

## Repro

On Windows with Go, connect two endpoints through `net.Listen("unix", path)` and `net.Dial("unix", path)`. Have the client send more request bytes than the server consumes; after reading only part, the server writes a response and closes with remaining input unread. Have the client read the response and record any error. Repeat and compare with a server that calls `CloseWrite`, drains input with a deadline and byte limit, then closes. Timing matters; this independent sketch has not been verified to reproduce the loss. Clean up the listener and connections.

## Cause

OBSERVED: the implementation says closing with unread input resets the connection and that on Windows the reset can discard lines the peer has not yet read. INFERRED: the reset can race delivery of a reply; the evidence concerns this AF_UNIX connection and does not establish the same result for other transports or all Windows versions.

## Workaround

When the protocol permits, send the final reply, half-close the write side, drain remaining inbound data, and then close. Bound the drain by time and bytes, and handle failed half-close or deadlines: the bound avoids waiting indefinitely but cannot guarantee delivery when exceeded.

## Verification note

No Windows reproduction was run for this draft. The cited commit reports the observed test failure; the standalone sketch, precise trigger, and cross-transport behavior remain unverified.

## Sources

- [goat-si/goat@f4b65935a9](https://github.com/goat-si/goat/commit/f4b65935a9543eb9f1cb91b0175075d5931a4ef2)
- [goat-si/goat: apps/pen/internal/daemon/holder.go](https://github.com/goat-si/goat/blob/f4b65935a9543eb9f1cb91b0175075d5931a4ef2/apps/pen/internal/daemon/holder.go#L180-L205)
- [goat-si/goat: apps/pen/internal/daemon/clientops_test.go](https://github.com/goat-si/goat/blob/f4b65935a9543eb9f1cb91b0175075d5931a4ef2/apps/pen/internal/daemon/clientops_test.go#L39-L45)
