---
title: "Unpainted X11 composite pixmaps can contain pixels from other windows"
description: "OBSERVED in a private Xvfb probe: capture of an unpainted redirected window with background None returned pixels from another window. In the 24-bit and 32-bit cases, 47,900 of 50,400 pixels were foreign;…"
fp: {"id":"x11-composite-unpainted-pixmap-foreign-pixels","category":"permissions","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded · goat-si/goat#1381"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-x11-composite-inherited-pixels","label":"x11 composite inherited pixels"}],"fixes":[{"id":"workaround-require-window-redraw","label":"require window redraw"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/1381","label":"goat-si/goat#1381"}],"summary":"OBSERVED in a private Xvfb probe: capture of an unpainted redirected window with background None returned pixels from another window. In the 24-bit and 32-bit cases, 47,900 of 50,400 pixels were foreign;…","fixAnchor":"workaround","src":"cases/linux/permissions/x11-composite-unpainted-pixmap-foreign-pixels.md","related":[]}
---

## Symptom

OBSERVED in a private Xvfb probe: capture of an unpainted redirected window with background `None` returned pixels from another window. In the 24-bit and 32-bit cases, 47,900 of 50,400 pixels were foreign; opaque-background controls returned none.

## Repro

Not rerun here. In an isolated Xvfb server, draw a recognizable parent image, create and redirect an unpainted child with background `None`, then inspect the Composite backing pixmap. Compare its pixels with the parent. The original report includes additional shaped-window controls.

## Cause

The report traces Xorg Composite allocation to copying the parent drawable into the backing pixmap. If an area has never been painted, that area can retain inherited pixels. Ownership checks on current windows do not establish the origin of every pixel.

## Workaround

Require evidence of a complete target redraw before releasing a capture, and refuse when the evidence is incomplete. Damage tracking is one possible approach, but the report also documents a redirect-transition race where Damage cannot distinguish a compositor transition from application drawing. Treat that residual risk explicitly; a redraw check alone is not an unconditional guarantee.

## Sources

- [goat-si/goat#1381](https://github.com/goat-si/goat/issues/1381)
