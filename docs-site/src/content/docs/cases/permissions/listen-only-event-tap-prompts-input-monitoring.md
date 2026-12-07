---
title: "a listen-only, pointer-only CGEvent tap still triggers the macOS Input Monitoring prompt"
description: "At first run, macOS asks \"<app> would like to receive keystrokes from any application.\" (Input Monitoring), although the app only watches the mouse and never asked for keyboard access. OBSERVED on a fresh macOS 26.6.2…"
fp: {"id":"listen-only-event-tap-prompts-input-monitoring","category":"permissions","os":["macos"],"versions":null,"applies":{"session":["gui"]},"appliesSummary":"macos · session gui","verifiedOn":["macos 27.0 · goat-si/goat#4154"],"failure":"misleading-error","context":["agent","interactive"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-input-monitoring-prompt","label":"input monitoring prompt"}],"mechanisms":[{"id":"mechanism-listen-event-tap-tcc","label":"listen event tap tcc"}],"fixes":[{"id":"workaround-preflight-listen-access","label":"preflight listen access"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/4154","label":"goat-si/goat#4154"},{"url":"https://github.com/goat-si/goat/commit/63e705c130edfe0fc8efac42aa96e2e38c80174f","label":"goat-si/goat@63e705c130"},{"url":"https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L17","label":"goat-si/goat: docs/design/macos-first-run-update.md"},{"url":"https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L22-L42","label":"goat-si/goat: docs/design/macos-first-run-update.md"},{"url":"https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/apps/desktop/native/computer-use-helper/HumanInput.swift#L66-L67","label":"goat-si/goat: apps/desktop/native/computer-use-helper/HumanInput.swift"},{"url":"https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/apps/desktop/native/computer-use-helper/HumanInput.swift#L140","label":"goat-si/goat: apps/desktop/native/computer-use-helper/HumanInput.swift"},{"url":"https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/apps/desktop/native/computer-use-helper/HumanInput.swift#L155-L156","label":"goat-si/goat: apps/desktop/native/computer-use-helper/HumanInput.swift"},{"url":"https://developer.apple.com/documentation/coregraphics/cgpreflightlisteneventaccess()","label":"developer.apple.com/documentation/coregraphics/cgpreflightlisteneventaccess()"}],"summary":"At first run, macOS asks \"<app> would like to receive keystrokes from any application.\" (Input Monitoring), although the app only watches the mouse and never asked for keyboard access. OBSERVED on a fresh macOS 26.6.2…","fixAnchor":"workaround","src":"cases/macos/permissions/listen-only-event-tap-prompts-input-monitoring.md","related":[]}
---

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

## Sources

- [goat-si/goat#4154](https://github.com/goat-si/goat/pull/4154)
- [goat-si/goat@63e705c130](https://github.com/goat-si/goat/commit/63e705c130edfe0fc8efac42aa96e2e38c80174f)
- [goat-si/goat: docs/design/macos-first-run-update.md](https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L17)
- [goat-si/goat: docs/design/macos-first-run-update.md](https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/docs/design/macos-first-run-update.md#L22-L42)
- [goat-si/goat: apps/desktop/native/computer-use-helper/HumanInput.swift](https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/apps/desktop/native/computer-use-helper/HumanInput.swift#L66-L67)
- [goat-si/goat: apps/desktop/native/computer-use-helper/HumanInput.swift](https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/apps/desktop/native/computer-use-helper/HumanInput.swift#L140)
- [goat-si/goat: apps/desktop/native/computer-use-helper/HumanInput.swift](https://github.com/goat-si/goat/blob/63e705c130edfe0fc8efac42aa96e2e38c80174f/apps/desktop/native/computer-use-helper/HumanInput.swift#L155-L156)
- [developer.apple.com/documentation/coregraphics/cgpreflightlisteneventaccess()](https://developer.apple.com/documentation/coregraphics/cgpreflightlisteneventaccess())
