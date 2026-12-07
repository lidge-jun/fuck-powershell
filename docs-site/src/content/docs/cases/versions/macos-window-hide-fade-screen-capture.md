---
title: "A fading macOS panel can remain in a capture immediately after hiding"
description: "OBSERVED in the source's macOS 26 measurement: a fading overlay panel still appeared in screencapture images taken immediately after hiding it. A logical hide alone is not a reliable indication that the visual…"
fp: {"id":"macos-window-hide-fade-screen-capture","category":"versions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos 26 · goat-si/goat@7b81d4602a"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-window-hide-fade-capture","label":"window hide fade capture"}],"fixes":[{"id":"workaround-disable-panel-fade","label":"disable panel fade"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/1373","label":"goat-si/goat#1373"},{"url":"https://github.com/goat-si/goat/commit/7b81d4602acdb7fa821522d91919c04dfd0d73e0","label":"goat-si/goat@7b81d4602a"},{"url":"https://github.com/goat-si/goat/blob/7b81d4602acdb7fa821522d91919c04dfd0d73e0/apps/desktop/native/computer-use-helper/Overlay.swift#L72-L88","label":"goat-si/goat: apps/desktop/native/computer-use-helper/Overlay.swift"},{"url":"https://github.com/goat-si/goat/blob/7b81d4602acdb7fa821522d91919c04dfd0d73e0/apps/desktop/native/computer-use-helper/Overlay.swift#L153-L170","label":"goat-si/goat: apps/desktop/native/computer-use-helper/Overlay.swift"}],"summary":"OBSERVED in the source's macOS 26 measurement: a fading overlay panel still appeared in screencapture images taken immediately after hiding it. A logical hide alone is not a reliable indication that the visual…","fixAnchor":"workaround","src":"cases/macos/versions/macos-window-hide-fade-screen-capture.md","related":[]}
---

## Symptom

OBSERVED in the source's macOS 26 measurement: a fading overlay panel still appeared in `screencapture` images taken immediately after hiding it. A logical hide alone is not a reliable indication that the visual transition has finished.

## Repro

Historical procedure, not rerun here: show an animated AppKit panel, hide it, then take a `screencapture` immediately and inspect the captured image for the panel. The source used a standalone host and captured after the hide acknowledgment; the host source was not included.

## Cause

INFERRED: the hide animation remains visible during the interval between the hide request and the completed window-server update. Capture can sample that interval.

## Workaround

The implementation sets `panel.animationBehavior = .none`, orders the panel out, flushes the Core Animation transaction and acknowledges on the next main-loop turn before proceeding. In the standalone host, 17 of 20 captures after the acknowledgment still showed the default fade; with animation disabled, 20 of 20 matched a capture taken one second later. If an acknowledgment can time out, callers must account for that separately.

## Sources

- [goat-si/goat#1373](https://github.com/goat-si/goat/pull/1373)
- [goat-si/goat@7b81d4602a](https://github.com/goat-si/goat/commit/7b81d4602acdb7fa821522d91919c04dfd0d73e0)
- [goat-si/goat: apps/desktop/native/computer-use-helper/Overlay.swift](https://github.com/goat-si/goat/blob/7b81d4602acdb7fa821522d91919c04dfd0d73e0/apps/desktop/native/computer-use-helper/Overlay.swift#L72-L88)
- [goat-si/goat: apps/desktop/native/computer-use-helper/Overlay.swift](https://github.com/goat-si/goat/blob/7b81d4602acdb7fa821522d91919c04dfd0d73e0/apps/desktop/native/computer-use-helper/Overlay.swift#L153-L170)
