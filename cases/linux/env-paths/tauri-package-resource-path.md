---
id: tauri-package-resource-path
title: "A Linux desktop package can install resources away from its executable"
category: env-paths
os: [linux]
failure: misleading-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux ubuntu 26.04.1 x64 · lidge-jun/opencodex#6720"
refs:
  - https://github.com/lidge-jun/opencodex/issues/6720
  - https://github.com/lidge-jun/opencodex/pull/6722
ontology:
  affects: [env-linux]
  manifests_as: [error-module-not-found]
  caused_by: [mechanism-package-resource-layout]
  mitigated_by: [workaround-bundle-resource-lookup]
---

# A Linux desktop package can install resources away from its executable

## Symptom

OBSERVED on Ubuntu 26.04.1: a desktop application attached to a separately started server and displayed a JSON fallback saying its GUI build was missing. The Debian package did contain the GUI under `/usr/lib/OpenCodex/gui/dist`; the executable was under `/usr/bin`.

## Repro

Install the affected package and start its server outside the desktop shell, without the GUI directory environment override. Request `/`: the issue records `dashboard.available: false`, while `dpkg -L` shows the installed `gui/dist/index.html` under `/usr/lib/OpenCodex`. Not rerun here.

## Cause

The standalone server searched for `gui/dist` beside its executable, while Tauri's Linux package placed resources under the product's `/usr/lib` directory. The desktop shell supplied the resource directory to its own sidecar, but other starters did not.

## Workaround

Use the Tauri resource directory or discover the package-specific resource path for all starters. The issue reports that setting the GUI directory explicitly also worked; PR 6722 adds package-layout candidates. The exact path varies by package and prefix.
