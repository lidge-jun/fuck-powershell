---
title: "GTK4 accessibility objects can lack the AT-SPI Collection interface"
description: "OBSERVED with GTK 4.6.9 on Ubuntu 22.04.5 in private Xvfb: Collection.GetMatches returned UnknownMethod, and GetInterfaces showed no Collection interface. A focus probe that required it could not determine focus and…"
fp: {"id":"gtk4-atspi-collection-unavailable","category":"versions","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux ubuntu 22.04.5 · goat-si/goat#1442"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-atspi-unknown-method","label":"atspi unknown method"}],"mechanisms":[{"id":"mechanism-gtk4-no-atspi-collection","label":"gtk4 no atspi collection"}],"fixes":[{"id":"workaround-walk-atspi-tree","label":"walk atspi tree"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/1442","label":"goat-si/goat#1442"},{"url":"https://github.com/goat-si/goat/issues/1607","label":"goat-si/goat#1607"},{"url":"https://github.com/goat-si/goat/pull/1621","label":"goat-si/goat#1621"},{"url":"https://github.com/goat-si/goat/commit/fddf4fc2f172172cf0153e513229c88a0b1fe4ea","label":"goat-si/goat@fddf4fc2f1"},{"url":"https://github.com/goat-si/goat/blob/fddf4fc2f172172cf0153e513229c88a0b1fe4ea/apps/server/src/cua/linuxHelper/atspiFocus.ts#L233-L246","label":"goat-si/goat: apps/server/src/cua/linuxHelper/atspiFocus.ts"}],"summary":"OBSERVED with GTK 4.6.9 on Ubuntu 22.04.5 in private Xvfb: Collection.GetMatches returned UnknownMethod, and GetInterfaces showed no Collection interface. A focus probe that required it could not determine focus and…","fixAnchor":"workaround","src":"cases/linux/versions/gtk4-atspi-collection-unavailable.md","related":[]}
---

## Symptom

OBSERVED with GTK 4.6.9 on Ubuntu 22.04.5 in private Xvfb: `Collection.GetMatches` returned `UnknownMethod`, and `GetInterfaces` showed no Collection interface. A focus probe that required it could not determine focus and paused observation as private.

## Repro

Not rerun here. In an isolated Xvfb and AT-SPI session, launch a GTK4 app, locate its accessible window and call `org.a11y.atspi.Collection.GetMatches` on that object. The report records `UnknownMethod` for a real GTK4 fixture; GTK3 on the same display was readable by the original probe.

## Cause

Some GTK4 accessible objects do not expose Collection. An AT-SPI client cannot assume every toolkit implements that optional interface.

## Workaround

Check `GetInterfaces` after the missing-method error and walk accessible children, reading state and role with a bounded budget. Treat incomplete or changing scans as unknown. The issue reports a live GTK4 test in which the fallback identified public and password focus; the implementation notes that focus changes during traversal still require care. A password field created and focused after its parent was walked can be missed until the next probe; focus changes after the last read also wait for the next probe.

## Sources

- [goat-si/goat#1442](https://github.com/goat-si/goat/issues/1442)
- [goat-si/goat#1607](https://github.com/goat-si/goat/issues/1607)
- [goat-si/goat#1621](https://github.com/goat-si/goat/pull/1621)
- [goat-si/goat@fddf4fc2f1](https://github.com/goat-si/goat/commit/fddf4fc2f172172cf0153e513229c88a0b1fe4ea)
- [goat-si/goat: apps/server/src/cua/linuxHelper/atspiFocus.ts](https://github.com/goat-si/goat/blob/fddf4fc2f172172cf0153e513229c88a0b1fe4ea/apps/server/src/cua/linuxHelper/atspiFocus.ts#L233-L246)
