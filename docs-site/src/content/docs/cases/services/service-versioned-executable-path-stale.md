---
title: "A service can retain an executable path removed by an upgrade"
description: "services landmine — silent (linux · init systemd)"
sidebar:
  label: "service versioned executable PATH stale"
---

<p class="case-eyebrow">services · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#service-versioned-path-stale">service-versioned-path-stale</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux · init systemd</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux not-observed · PR reports no live systemd host was exercised</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">service versioned path stale</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">stable service launcher</span></span></div></div>

## Symptom

INFERRED from a reported stale systemd unit: if a version manager removes the directory holding the unit’s executable, the service cannot start; a restart policy can produce a loop. The issue reports an installed unit with versioned paths, but no log of a failed restart. The fix PR says no live systemd host was exercised.

## Repro

Not run here: install a disposable user unit whose executable is under a version-specific directory, then upgrade with a manager that removes that directory and restart the unit. Inspect its status and journal.

## Cause

INFERRED: a unit persists the executable path chosen at installation. Removing that version directory leaves the unit pointing at a missing file. Restart-on-failure can repeatedly attempt the same missing command.

## Workaround

Use an absolute, trusted stable launcher or shim that survives upgrades, keeping the lexical shim path rather than resolving it into the versioned target. Verify the launcher's ownership and availability. Existing units need repair or regeneration, followed by daemon-reload and a restart; a missing shim also needs repair. Without a stable launcher, the cited fix retains the versioned paths and the problem can recur.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/4ec1cc9585456eac95f9c9d679b61380496d6d9d>
- <https://github.com/lidge-jun/opencodex/pull/2909>
- <https://github.com/lidge-jun/opencodex/issues/2898>
- <https://github.com/lidge-jun/opencodex/blob/4ec1cc9585456eac95f9c9d679b61380496d6d9d/src/service.ts#L75-L98>
