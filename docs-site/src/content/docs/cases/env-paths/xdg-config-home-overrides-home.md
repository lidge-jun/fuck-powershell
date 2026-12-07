---
title: "An inherited XDG_CONFIG_HOME can bypass a test HOME"
description: "A test with a temporary HOME can read configuration from the runner’s original XDGCONFIGHOME instead. The fixture change removes that variable; a specific failed run is not recorded."
fp: {"id":"xdg-config-home-overrides-home","category":"env-paths","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux not-observed · fixture change only; LilMGenius/paperthin@50704c42d2"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-xdg-config-home","label":"xdg config home"}],"fixes":[{"id":"workaround-isolate-xdg-config-home","label":"isolate xdg config home"}],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/paperthin/commit/50704c42d2ca1a9a6d46b8d27d16b939abc7ec62","label":"LilMGenius/paperthin@50704c42d2"},{"url":"https://github.com/LilMGenius/paperthin/blob/50704c42d2ca1a9a6d46b8d27d16b939abc7ec62/skills/breadth/re0-upgrade/scripts/upgrade.test.mjs#L14-L18","label":"LilMGenius/paperthin: skills/breadth/re0-upgrade/scripts/upgrade.test.mjs"}],"summary":"A test with a temporary HOME can read configuration from the runner’s original XDGCONFIGHOME instead. The fixture change removes that variable; a specific failed run is not recorded.","fixAnchor":"workaround","src":"cases/linux/env-paths/xdg-config-home-overrides-home.md","related":[]}
---

## Symptom

A test with a temporary HOME can read configuration from the runner’s original XDG_CONFIG_HOME instead. The fixture change removes that variable; a specific failed run is not recorded.

## Repro

Set `HOME` to a temporary directory while leaving `XDG_CONFIG_HOME` set to a different directory; run an XDG-aware application and inspect which config it reads. Illustrative; not run here.

## Cause

INFERRED: XDG-aware applications use the configured XDG_CONFIG_HOME in preference to the default under HOME; replacing HOME alone leaves that override intact.

## Workaround

Unset XDG_CONFIG_HOME for a fixture expecting the default, or set it explicitly to a directory inside the fixture. Preserve the variable in production when its override is intentional.

## Sources

- [LilMGenius/paperthin@50704c42d2](https://github.com/LilMGenius/paperthin/commit/50704c42d2ca1a9a6d46b8d27d16b939abc7ec62)
- [LilMGenius/paperthin: skills/breadth/re0-upgrade/scripts/upgrade.test.mjs](https://github.com/LilMGenius/paperthin/blob/50704c42d2ca1a9a6d46b8d27d16b939abc7ec62/skills/breadth/re0-upgrade/scripts/upgrade.test.mjs#L14-L18)
