---
title: "Discovering X sockets can pair a Wayland session with another desktop"
description: "OBSERVED in a separate GNOME 46 headless Wayland session: a server with WAYLANDDISPLAY set and DISPLAY unset reported XWayland readiness and captured a window from the signed-in person's Xorg session. The only live X…"
fp: {"id":"linux-display-discovery-crosses-session","category":"env-paths","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded · goat-si/goat#1581"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-display-discovery-cross-session","label":"display discovery cross session"}],"fixes":[{"id":"workaround-bind-desktop-session","label":"bind desktop session"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/1581","label":"goat-si/goat#1581"},{"url":"https://github.com/goat-si/goat/issues/1358","label":"goat-si/goat#1358"},{"url":"https://github.com/goat-si/goat/pull/1584","label":"goat-si/goat#1584"},{"url":"https://github.com/goat-si/goat/commit/3399703d07b3ed02f100d9905f6b8fa3b77baeda","label":"goat-si/goat@3399703d07"},{"url":"https://github.com/goat-si/goat/blob/3399703d07b3ed02f100d9905f6b8fa3b77baeda/apps/server/src/cua/CuaDisplayCapability.ts#L485-L503","label":"goat-si/goat: apps/server/src/cua/CuaDisplayCapability.ts"}],"summary":"OBSERVED in a separate GNOME 46 headless Wayland session: a server with WAYLANDDISPLAY set and DISPLAY unset reported XWayland readiness and captured a window from the signed-in person's Xorg session. The only live X…","fixAnchor":"workaround","src":"cases/linux/env-paths/linux-display-discovery-crosses-session.md","related":[]}
---

## Symptom

OBSERVED in a separate GNOME 46 headless Wayland session: a server with `WAYLAND_DISPLAY` set and `DISPLAY` unset reported XWayland readiness and captured a window from the signed-in person's Xorg session. The only live X socket belonged to that other session.

## Repro

Not rerun here. Use isolated test sessions, never a person's desktop: supply an explicit Wayland session with no `DISPLAY`, and simulate another session's reachable X socket. A discovery routine that tries all X sockets can select the unrelated display and report the two as one session.

## Cause

A host-wide X socket enumeration establishes that a display exists and can be authenticated, not that it belongs to the named Wayland compositor. The affected discovery code joined these independent facts. A related incident with a named Xvfb display returned windows from another display; its precise cause was not proven.

## Workaround

Honor an explicit `DISPLAY` alone, or when a Wayland session is named without `DISPLAY`, do not discover an arbitrary X socket. Bind the session bus to that session as well, and reject windows that cannot be verified against the intended display. The cited fix implements the display-selection rule; it does not establish that every possible downstream misrouting is eliminated.

## Sources

- [goat-si/goat#1581](https://github.com/goat-si/goat/issues/1581)
- [goat-si/goat#1358](https://github.com/goat-si/goat/issues/1358)
- [goat-si/goat#1584](https://github.com/goat-si/goat/pull/1584)
- [goat-si/goat@3399703d07](https://github.com/goat-si/goat/commit/3399703d07b3ed02f100d9905f6b8fa3b77baeda)
- [goat-si/goat: apps/server/src/cua/CuaDisplayCapability.ts](https://github.com/goat-si/goat/blob/3399703d07b3ed02f100d9905f6b8fa3b77baeda/apps/server/src/cua/CuaDisplayCapability.ts#L485-L503)
