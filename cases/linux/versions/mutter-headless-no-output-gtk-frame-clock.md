---
id: mutter-headless-no-output-gtk-frame-clock
title: "A monitorless xrdp session can stop GTK window painting"
category: versions
os: [linux]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded X11 · goat-si/goat#1668"
refs:
  - https://github.com/goat-si/goat/issues/1668
  - https://github.com/goat-si/goat/pull/1913
  - https://github.com/goat-si/goat/commit/0c954ba896f037421d9e4b2b4b528b7a0601be59
  - https://github.com/goat-si/goat/blob/0c954ba896f037421d9e4b2b4b528b7a0601be59/apps/server/src/cua/linuxHelper/x11WindowCapture.ts#L559-L574
ontology:
  affects: [env-linux]
  caused_by: [mechanism-mutter-frame-clock-not-painting]
  mitigated_by: [workaround-connect-virtual-display]
  manifests_as: [error-window-redraw-timeout]
---

# A monitorless xrdp session can stop GTK window painting

## Symptom

OBSERVED in a GNOME 46 X11 xrdp session without a connected client or xrandr output: a redraw-gated capture refused GTK3 and GTK4 windows, three times each, after about 500 ms. AT-SPI text changed, but a raw XDamage test saw only initial creation damage for the GTK window; xclock produced updates.

## Repro

Historical procedure, not rerun here: start GNOME on an xrdp X11 session with no connected client, check `xrandr` for no outputs, type into a GTK window, and monitor XDamage while requesting a redraw. Compare with a session using xrdp Xvnc with a connected virtual output.

## Cause

The report infers that without an output Mutter does not paint frames and GTK waits for compositor frame-drawn replies. The measurements establish missing GTK damage, but do not separately prove every step in that mechanism. Whether every physical monitor being disconnected has the same effect remains open. A later change also notes that synthetic Expose alone need not produce full drawing under GNOME, even apart from this particular setup.

## Workaround

Provide a display output: after switching the reported session to xrdp Xvnc with `VNC-0` connected, the same capture probe returned PNGs three out of three times for each GTK window. Avoid assuming that an accessibility tree proves a current painted frame.
