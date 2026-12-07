---
title: "A Linux desktop package can install resources away from its executable"
description: "OBSERVED on Ubuntu 26.04.1: a desktop application attached to a separately started server and displayed a JSON fallback saying its GUI build was missing. The Debian package did contain the GUI under…"
fp: {"id":"tauri-package-resource-path","category":"env-paths","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux ubuntu 26.04.1 x64 · lidge-jun/opencodex#6720"],"failure":"misleading-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-module-not-found","label":"module not found"}],"mechanisms":[{"id":"mechanism-package-resource-layout","label":"package resource layout"}],"fixes":[{"id":"workaround-bundle-resource-lookup","label":"bundle resource lookup"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/6720","label":"lidge-jun/opencodex#6720"},{"url":"https://github.com/lidge-jun/opencodex/pull/6722","label":"lidge-jun/opencodex#6722"}],"summary":"OBSERVED on Ubuntu 26.04.1: a desktop application attached to a separately started server and displayed a JSON fallback saying its GUI build was missing. The Debian package did contain the GUI under…","fixAnchor":"workaround","src":"cases/linux/env-paths/tauri-package-resource-path.md","related":[{"id":"config-string-eats-windows-path","category":"parsing","title":"the strict parser is the one that saves you: a Windows path in a loose config string loses every separator and fails much later under a filename nobody wrote","os":["windows"]}]}
---

## Symptom

OBSERVED on Ubuntu 26.04.1: a desktop application attached to a separately started server and displayed a JSON fallback saying its GUI build was missing. The Debian package did contain the GUI under `/usr/lib/OpenCodex/gui/dist`; the executable was under `/usr/bin`.

## Repro

Install the affected package and start its server outside the desktop shell, without the GUI directory environment override. Request `/`: the issue records `dashboard.available: false`, while `dpkg -L` shows the installed `gui/dist/index.html` under `/usr/lib/OpenCodex`. Not rerun here.

## Cause

The standalone server searched for `gui/dist` beside its executable, while Tauri's Linux package placed resources under the product's `/usr/lib` directory. The desktop shell supplied the resource directory to its own sidecar, but other starters did not.

## Workaround

Use the Tauri resource directory or discover the package-specific resource path for all starters. The issue reports that setting the GUI directory explicitly also worked; PR 6722 adds package-layout candidates. The exact path varies by package and prefix.

## Sources

- [lidge-jun/opencodex#6720](https://github.com/lidge-jun/opencodex/issues/6720)
- [lidge-jun/opencodex#6722](https://github.com/lidge-jun/opencodex/pull/6722)
