---
title: "An inherited XDG_CONFIG_HOME can bypass a test HOME"
description: "env-paths landmine — silent (linux)"
sidebar:
  label: "xdg config home overrides home"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#xdg-config-home">xdg-config-home</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux not-observed · fixture change only; LilMGenius/paperthin@50704c42d2</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">xdg config home</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">isolate xdg config home</span></span></div></div>

## Symptom

A test with a temporary HOME can read configuration from the runner’s original XDG_CONFIG_HOME instead. The fixture change removes that variable; a specific failed run is not recorded.

## Repro

Set `HOME` to a temporary directory while leaving `XDG_CONFIG_HOME` set to a different directory; run an XDG-aware application and inspect which config it reads. Illustrative; not run here.

## Cause

INFERRED: XDG-aware applications use the configured XDG_CONFIG_HOME in preference to the default under HOME; replacing HOME alone leaves that override intact.

## Workaround

Unset XDG_CONFIG_HOME for a fixture expecting the default, or set it explicitly to a directory inside the fixture. Preserve the variable in production when its override is intentional.

## Refs

- <https://github.com/LilMGenius/paperthin/commit/50704c42d2ca1a9a6d46b8d27d16b939abc7ec62>
- <https://github.com/LilMGenius/paperthin/blob/50704c42d2ca1a9a6d46b8d27d16b939abc7ec62/skills/breadth/re0-upgrade/scripts/upgrade.test.mjs#L14-L18>
