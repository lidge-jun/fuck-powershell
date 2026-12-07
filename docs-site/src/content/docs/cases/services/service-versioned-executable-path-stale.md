---
title: "A service can retain an executable path removed by an upgrade"
description: "INFERRED from a reported stale systemd unit: if a version manager removes the directory holding the unit’s executable, the service cannot start; a restart policy can produce a loop. The issue reports an installed unit…"
fp: {"id":"service-versioned-executable-path-stale","category":"services","os":["linux"],"versions":null,"applies":{"init":[{"name":"systemd","range":null}]},"appliesSummary":"linux · init systemd","verifiedOn":["linux not-observed · PR reports no live systemd host was exercised"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-linux","label":"linux"}],"invokes":[{"id":"command-systemctl","label":"systemctl"}],"failsAs":[],"mechanisms":[{"id":"mechanism-service-versioned-path-stale","label":"service versioned path stale"}],"fixes":[{"id":"workaround-stable-service-launcher","label":"stable service launcher"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/4ec1cc9585456eac95f9c9d679b61380496d6d9d","label":"lidge-jun/opencodex@4ec1cc9585"},{"url":"https://github.com/lidge-jun/opencodex/pull/2909","label":"lidge-jun/opencodex#2909"},{"url":"https://github.com/lidge-jun/opencodex/issues/2898","label":"lidge-jun/opencodex#2898"},{"url":"https://github.com/lidge-jun/opencodex/blob/4ec1cc9585456eac95f9c9d679b61380496d6d9d/src/service.ts#L75-L98","label":"lidge-jun/opencodex: src/service.ts"}],"summary":"INFERRED from a reported stale systemd unit: if a version manager removes the directory holding the unit’s executable, the service cannot start; a restart policy can produce a loop. The issue reports an installed unit…","fixAnchor":"workaround","src":"cases/linux/services/service-versioned-executable-path-stale.md","related":[]}
---

## Symptom

INFERRED from a reported stale systemd unit: if a version manager removes the directory holding the unit’s executable, the service cannot start; a restart policy can produce a loop. The issue reports an installed unit with versioned paths, but no log of a failed restart. The fix PR says no live systemd host was exercised.

## Repro

Not run here: install a disposable user unit whose executable is under a version-specific directory, then upgrade with a manager that removes that directory and restart the unit. Inspect its status and journal.

## Cause

INFERRED: a unit persists the executable path chosen at installation. Removing that version directory leaves the unit pointing at a missing file. Restart-on-failure can repeatedly attempt the same missing command.

## Workaround

Use an absolute, trusted stable launcher or shim that survives upgrades, keeping the lexical shim path rather than resolving it into the versioned target. Verify the launcher's ownership and availability. Existing units need repair or regeneration, followed by daemon-reload and a restart; a missing shim also needs repair. Without a stable launcher, the cited fix retains the versioned paths and the problem can recur.

## Sources

- [lidge-jun/opencodex@4ec1cc9585](https://github.com/lidge-jun/opencodex/commit/4ec1cc9585456eac95f9c9d679b61380496d6d9d)
- [lidge-jun/opencodex#2909](https://github.com/lidge-jun/opencodex/pull/2909)
- [lidge-jun/opencodex#2898](https://github.com/lidge-jun/opencodex/issues/2898)
- [lidge-jun/opencodex: src/service.ts](https://github.com/lidge-jun/opencodex/blob/4ec1cc9585456eac95f9c9d679b61380496d6d9d/src/service.ts#L75-L98)
