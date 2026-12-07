---
title: "a listen-only, pointer-only CGEvent tap still triggers the macOS Input Monitoring prompt"
description: "permissions landmine — misleading-error (macos · session gui)"
sidebar:
  label: "listen only event tap prompts input monitoring"
---

<p class="case-eyebrow">permissions · case</p>

<div class="case-badges"><span class="badge badge-os">macos</span><span class="badge badge-failure-misleading-error">misleading-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">interactive</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#listen-event-tap-tcc">listen-event-tap-tcc</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">macos · session gui</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 27.0 · goat-si/goat#4154</span></div><div class="row"><span class="k">Affects</span><span class="v">macos</span></div><div class="row"><span class="k">Fails as</span><span class="v">INPUT MONITORING PROMPT</span></div><div class="row"><span class="k">Mechanism</span><span class="v">listen event tap tcc</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">preflight listen access</span></span></div></div>

## Symptom

At first run, macOS asks "<app> would like to receive keystrokes from any application." (Input
Monitoring), although the app only watches the mouse and never asked for keyboard access.
OBSERVED on a fresh macOS 26.6.2 arm64 VM when GOAT 2's computer-use helper started its first
session; the cause on that machine is INFERRED from the macOS 27.0 measurement below.

## Repro

Measured on macOS 27.0 with a scratch app of its own bundle identifier and no Input Monitoring
grant:

```swift
// Prompts: WindowServer asks tccd for kTCCServiceListenEvent, the record becomes "Denied (System Set)"
let tap = CGEvent.tapCreate(tap: .cgSessionEventTap, place: .tailAppendEventTap, options: .listenOnly,
                            eventsOfInterest: mouseMovedAndLeftDown, callback: cb, userInfo: nil)
// Does not prompt: tccd checks ListenEvent but writes no record, and real idle times come back
let idle = CGEventSource.secondsSinceLastEventType(.hidSystemState, eventType: .keyDown)
```

## Cause

Creating any event tap makes WindowServer ask tccd for Input Monitoring
(`kTCCServiceListenEvent`), whatever the mask and even with `.listenOnly`. Without a grant the
prompt agent shows the keystrokes prompt. Comments and blog posts that say a pointer-only or
listen-only tap "needs no grant" are wrong for this path. Polling the event source's idle times
is checked but does not prompt.

## Workaround

- Create the tap only after `CGPreflightListenEventAccess()` returns true; otherwise poll
  `CGEventSource.secondsSinceLastEventType` for the event kinds you need.
- Polling cannot read the event's source tag and coalesces events between polls; if your logic
  needs per-event detail, ask for Input Monitoring explicitly at a moment the person expects it.

## Refs

- <https://github.com/goat-si/goat/pull/4154>
- <https://github.com/goat-si/goat/commit/63e705c130edfe0fc8efac42aa96e2e38c80174f>
- <https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L17>
- <https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L22-L42>
- <https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/apps/desktop/native/computer-use-helper/HumanInput.swift#L66-L67>
- <https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/apps/desktop/native/computer-use-helper/HumanInput.swift#L140>
- <https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/apps/desktop/native/computer-use-helper/HumanInput.swift#L155-L156>
- <https://developer.apple.com/documentation/coregraphics/cgpreflightlisteneventaccess()>
