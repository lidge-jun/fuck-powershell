---
id: x11-composite-unpainted-pixmap-foreign-pixels
title: "Unpainted X11 composite pixmaps can contain pixels from other windows"
category: permissions
os: [linux]
failure: silent
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded · goat-si/goat#1381"
refs:
  - https://github.com/goat-si/goat/issues/1381
ontology:
  affects: [env-linux]
  caused_by: [mechanism-x11-composite-inherited-pixels]
  mitigated_by: [workaround-require-window-redraw]
---

# Unpainted X11 composite pixmaps can contain pixels from other windows

## Symptom

OBSERVED in a private Xvfb probe: capture of an unpainted redirected window with background `None` returned pixels from another window. In the 24-bit and 32-bit cases, 47,900 of 50,400 pixels were foreign; opaque-background controls returned none.

## Repro

Not rerun here. In an isolated Xvfb server, draw a recognizable parent image, create and redirect an unpainted child with background `None`, then inspect the Composite backing pixmap. Compare its pixels with the parent. The original report includes additional shaped-window controls.

## Cause

The report traces Xorg Composite allocation to copying the parent drawable into the backing pixmap. If an area has never been painted, that area can retain inherited pixels. Ownership checks on current windows do not establish the origin of every pixel.

## Workaround

Require evidence of a complete target redraw before releasing a capture, and refuse when the evidence is incomplete. Damage tracking is one possible approach, but the report also documents a redirect-transition race where Damage cannot distinguish a compositor transition from application drawing. Treat that residual risk explicitly; a redraw check alone is not an unconditional guarantee.
