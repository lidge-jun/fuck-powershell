---
title: "A locked GNOME X11 session can return stale window pixels"
description: "OBSERVED on GNOME 46 X11: after the screen locked, repeated captures showed Count: 3 while AT-SPI showed Count: 60 and rising. A separate capture path refused three times with a redraw timeout. After unlocking, it…"
fp: {"id":"mutter-locked-session-stale-window-pixels","category":"versions","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded X11 · goat-si/goat#1677"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-mutter-frame-clock-not-painting","label":"mutter frame clock not painting"}],"fixes":[{"id":"workaround-refuse-unfresh-window-capture","label":"refuse unfresh window capture"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/1677","label":"goat-si/goat#1677"},{"url":"https://github.com/goat-si/goat/pull/1683","label":"goat-si/goat#1683"},{"url":"https://github.com/goat-si/goat/pull/1913","label":"goat-si/goat#1913"}],"summary":"OBSERVED on GNOME 46 X11: after the screen locked, repeated captures showed Count: 3 while AT-SPI showed Count: 60 and rising. A separate capture path refused three times with a redraw timeout. After unlocking, it…","fixAnchor":"workaround","src":"cases/linux/versions/mutter-locked-session-stale-window-pixels.md","related":[{"id":"mutter-headless-no-output-gtk-frame-clock","category":"versions","title":"A monitorless xrdp session can stop GTK window painting","os":["linux"]}]}
---

## Symptom

OBSERVED on GNOME 46 X11: after the screen locked, repeated captures showed `Count: 3` while AT-SPI showed `Count: 60` and rising. A separate capture path refused three times with a redraw timeout. After unlocking, it succeeded and its pixels matched AT-SPI.

## Repro

Historical procedure, not rerun here: run a GTK window whose label changes periodically, let the GNOME X11 session lock, then compare repeated window screenshots with the label read through AT-SPI. Unlock and repeat. The reported test sampled every ten seconds for a minute.

## Cause

The issue attributes the stale pixmap to Mutter not painting covered windows while locked and the GTK frame clock waiting for the compositor. That causal mechanism is INFERRED from the observed behavior; a capture API that returns a backing pixmap without checking freshness can pass the old image off as current.

## Workaround

Refuse captures when a fresh frame cannot be established, or while the session is locked; the reported helper refused while locked and worked after unlocking. A later change relaxed that helper’s full-redraw requirement, so its successful return alone no longer establishes freshness. Do not treat a successfully returned image as proof of freshness.

## Sources

- [goat-si/goat#1677](https://github.com/goat-si/goat/issues/1677)
- [goat-si/goat#1683](https://github.com/goat-si/goat/pull/1683)
- [goat-si/goat#1913](https://github.com/goat-si/goat/pull/1913)
