---
id: macos-window-hide-fade-screen-capture
title: "A fading macOS panel can remain in a capture immediately after hiding"
category: versions
os: [macos]
failure: silent
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos 26 · goat-si/goat@7b81d4602a"
refs:
  - https://github.com/goat-si/goat/pull/1373
  - https://github.com/goat-si/goat/commit/7b81d4602acdb7fa821522d91919c04dfd0d73e0
  - https://github.com/goat-si/goat/blob/7b81d4602acdb7fa821522d91919c04dfd0d73e0/apps/desktop/native/computer-use-helper/Overlay.swift#L72-L88
  - https://github.com/goat-si/goat/blob/7b81d4602acdb7fa821522d91919c04dfd0d73e0/apps/desktop/native/computer-use-helper/Overlay.swift#L153-L170
ontology:
  affects: [env-macos]
  caused_by: [mechanism-window-hide-fade-capture]
  mitigated_by: [workaround-disable-panel-fade]
---

# A fading macOS panel can remain in a capture immediately after hiding

## Symptom

OBSERVED in the source's macOS 26 measurement: a fading overlay panel still appeared in `screencapture` images taken immediately after hiding it. A logical hide alone is not a reliable indication that the visual transition has finished.

## Repro

Historical procedure, not rerun here: show an animated AppKit panel, hide it, then take a `screencapture` immediately and inspect the captured image for the panel. The source used a standalone host and captured after the hide acknowledgment; the host source was not included.

## Cause

INFERRED: the hide animation remains visible during the interval between the hide request and the completed window-server update. Capture can sample that interval.

## Workaround

The implementation sets `panel.animationBehavior = .none`, orders the panel out, flushes the Core Animation transaction and acknowledges on the next main-loop turn before proceeding. In the standalone host, 17 of 20 captures after the acknowledgment still showed the default fade; with animation disabled, 20 of 20 matched a capture taken one second later. If an acknowledgment can time out, callers must account for that separately.
