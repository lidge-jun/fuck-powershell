---
id: gtk4-atspi-collection-unavailable
title: "GTK4 accessibility objects can lack the AT-SPI Collection interface"
category: versions
os: [linux]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux ubuntu 22.04.5 · goat-si/goat#1442"
refs:
  - https://github.com/goat-si/goat/issues/1442
  - https://github.com/goat-si/goat/issues/1607
  - https://github.com/goat-si/goat/pull/1621
  - https://github.com/goat-si/goat/commit/fddf4fc2f172172cf0153e513229c88a0b1fe4ea
  - https://github.com/goat-si/goat/blob/fddf4fc2f172172cf0153e513229c88a0b1fe4ea/apps/server/src/cua/linuxHelper/atspiFocus.ts#L233-L246
ontology:
  affects: [env-linux]
  manifests_as: [error-atspi-unknown-method]
  caused_by: [mechanism-gtk4-no-atspi-collection]
  mitigated_by: [workaround-walk-atspi-tree]
---

# GTK4 accessibility objects can lack the AT-SPI Collection interface

## Symptom

OBSERVED with GTK 4.6.9 on Ubuntu 22.04.5 in private Xvfb: `Collection.GetMatches` returned `UnknownMethod`, and `GetInterfaces` showed no Collection interface. A focus probe that required it could not determine focus and paused observation as private.

## Repro

Not rerun here. In an isolated Xvfb and AT-SPI session, launch a GTK4 app, locate its accessible window and call `org.a11y.atspi.Collection.GetMatches` on that object. The report records `UnknownMethod` for a real GTK4 fixture; GTK3 on the same display was readable by the original probe.

## Cause

Some GTK4 accessible objects do not expose Collection. An AT-SPI client cannot assume every toolkit implements that optional interface.

## Workaround

Check `GetInterfaces` after the missing-method error and walk accessible children, reading state and role with a bounded budget. Treat incomplete or changing scans as unknown. The issue reports a live GTK4 test in which the fallback identified public and password focus; the implementation notes that focus changes during traversal still require care. A password field created and focused after its parent was walked can be missed until the next probe; focus changes after the last read also wait for the next probe.
