---
title: "A monitorless xrdp session can stop GTK window painting"
description: "OBSERVED in a GNOME 46 X11 xrdp session without a connected client or xrandr output: a redraw-gated capture refused GTK3 and GTK4 windows, three times each, after about 500 ms. AT-SPI text changed, but a raw XDamage…"
fp: {"id":"mutter-headless-no-output-gtk-frame-clock","category":"versions","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded X11 · goat-si/goat#1668"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-window-redraw-timeout","label":"window redraw timeout"}],"mechanisms":[{"id":"mechanism-mutter-frame-clock-not-painting","label":"mutter frame clock not painting"}],"fixes":[{"id":"workaround-connect-virtual-display","label":"connect virtual display"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/1668","label":"goat-si/goat#1668"},{"url":"https://github.com/goat-si/goat/pull/1913","label":"goat-si/goat#1913"},{"url":"https://github.com/goat-si/goat/commit/0c954ba896f037421d9e4b2b4b528b7a0601be59","label":"goat-si/goat@0c954ba896"},{"url":"https://github.com/goat-si/goat/blob/0c954ba896f037421d9e4b2b4b528b7a0601be59/apps/server/src/cua/linuxHelper/x11WindowCapture.ts#L559-L574","label":"goat-si/goat: apps/server/src/cua/linuxHelper/x11WindowCapture.ts"}],"summary":"OBSERVED in a GNOME 46 X11 xrdp session without a connected client or xrandr output: a redraw-gated capture refused GTK3 and GTK4 windows, three times each, after about 500 ms. AT-SPI text changed, but a raw XDamage…","fixAnchor":"workaround","src":"cases/linux/versions/mutter-headless-no-output-gtk-frame-clock.md","related":[{"id":"mutter-locked-session-stale-window-pixels","category":"versions","title":"A locked GNOME X11 session can return stale window pixels","os":["linux"]}]}
---

## Symptom

OBSERVED in a GNOME 46 X11 xrdp session without a connected client or xrandr output: a redraw-gated capture refused GTK3 and GTK4 windows, three times each, after about 500 ms. AT-SPI text changed, but a raw XDamage test saw only initial creation damage for the GTK window; xclock produced updates.

## Repro

Historical procedure, not rerun here: start GNOME on an xrdp X11 session with no connected client, check `xrandr` for no outputs, type into a GTK window, and monitor XDamage while requesting a redraw. Compare with a session using xrdp Xvnc with a connected virtual output.

## Cause

The report infers that without an output Mutter does not paint frames and GTK waits for compositor frame-drawn replies. The measurements establish missing GTK damage, but do not separately prove every step in that mechanism. Whether every physical monitor being disconnected has the same effect remains open. A later change also notes that synthetic Expose alone need not produce full drawing under GNOME, even apart from this particular setup.

## Workaround

Provide a display output: after switching the reported session to xrdp Xvnc with `VNC-0` connected, the same capture probe returned PNGs three out of three times for each GTK window. Avoid assuming that an accessibility tree proves a current painted frame.

## Sources

- [goat-si/goat#1668](https://github.com/goat-si/goat/issues/1668)
- [goat-si/goat#1913](https://github.com/goat-si/goat/pull/1913)
- [goat-si/goat@0c954ba896](https://github.com/goat-si/goat/commit/0c954ba896f037421d9e4b2b4b528b7a0601be59)
- [goat-si/goat: apps/server/src/cua/linuxHelper/x11WindowCapture.ts](https://github.com/goat-si/goat/blob/0c954ba896f037421d9e4b2b4b528b7a0601be59/apps/server/src/cua/linuxHelper/x11WindowCapture.ts#L559-L574)
