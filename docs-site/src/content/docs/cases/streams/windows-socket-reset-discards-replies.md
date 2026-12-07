---
title: "Closing a Windows Unix socket with unread input can discard replies"
description: "streams landmine — hard-error (both)"
sidebar:
  label: "windows socket reset discards replies"
---

<p class="case-eyebrow">streams · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#windows-unix-socket-unread-reset">windows-unix-socket-unread-reset</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">ASSERTION MISMATCH</span></div><div class="row"><span class="k">Mechanism</span><span class="v">windows unix socket unread reset</span></div></div>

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

## Refs

- <https://github.com/goat-si/goat/commit/f4b65935a9543eb9f1cb91b0175075d5931a4ef2>
- <https://github.com/goat-si/goat/blob/f4b65935a9543eb9f1cb91b0175075d5931a4ef2/apps/pen/internal/daemon/holder.go#L180-L205>
- <https://github.com/goat-si/goat/blob/f4b65935a9543eb9f1cb91b0175075d5931a4ef2/apps/pen/internal/daemon/clientops_test.go#L39-L45>
