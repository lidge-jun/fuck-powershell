---
title: "Changing HOME in a client does not relocate the running systemd user manager"
description: "OBSERVED on a disposable Linux systemd host: an installer wrote its unit under a fake HOME, then systemctl --user enable reported that the unit file did not exist. Using the real account home succeeded."
fp: {"id":"systemd-user-unit-directory-manager-environment","category":"services","os":["linux"],"versions":null,"applies":{"init":[{"name":"systemd","range":null}]},"appliesSummary":"linux · init systemd","verifiedOn":["linux version-unrecorded · lidge-jun/opencodex@eca432d6a8"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-enoent","label":"enoent"}],"mechanisms":[{"id":"mechanism-systemd-manager-home","label":"systemd manager home"}],"fixes":[{"id":"workaround-use-manager-unit-directory","label":"use manager unit directory"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/eca432d6a87a51600863767669f43dd2fe321648","label":"lidge-jun/opencodex@eca432d6a8"},{"url":"https://github.com/lidge-jun/opencodex/blob/eca432d6a87a51600863767669f43dd2fe321648/scripts/disposable-host/codex-service-composed-acceptance.ts#L132-L145","label":"lidge-jun/opencodex: scripts/disposable-host/codex-service-composed-acceptance.ts"},{"url":"https://github.com/goat-si/goat/commit/1c38c429f747d44727573cece3ace9bf20608e8a","label":"goat-si/goat@1c38c429f7"}],"summary":"OBSERVED on a disposable Linux systemd host: an installer wrote its unit under a fake HOME, then systemctl --user enable reported that the unit file did not exist. Using the real account home succeeded.","fixAnchor":"workaround","src":"cases/linux/services/systemd-user-unit-directory-manager-environment.md","related":[{"id":"dev-null-redirect","category":"streams","title":"> /dev/null creates a literal file (or kills CI) on Windows","os":["windows"]},{"id":"linux-proc-self-exe-survives-unlink","category":"processes","title":"A deleted running test binary cannot be relaunched by its old pathname","os":["linux"]},{"id":"appcontainer-derived-sid-unregistered","category":"ci-agents","title":"a derived AppContainer SID alone can fail process creation","os":["windows"]},{"id":"spawn-inaccessible-cwd","category":"processes","title":"A missing working directory can make an installed executable fail to spawn","os":["macos","linux"]},{"id":"xdg-open-missing-headless","category":"env-paths","title":"A missing xdg-open emits an asynchronous spawn error","os":["linux"]}]}
---

## Symptom

OBSERVED on a disposable Linux systemd host: an installer wrote its unit under a fake HOME, then `systemctl --user enable` reported that the unit file did not exist. Using the real account home succeeded.

## Repro

In a disposable account with an active user manager, set HOME to a temporary directory in the installer, write a unit under `$HOME/.config/systemd/user`, and try `systemctl --user enable name.service`. Illustrative; not rerun here.

## Cause

INFERRED: The already-running user manager resolves its unit search paths using its own environment, not the HOME of a later systemctl client. Changing the client environment does not reconfigure that manager.

## Workaround

Use the manager’s configured unit search path; the source used the real account home. A separately configured manager may be another option. Tests touching the real account must use a disposable host and guard against existing registrations.

## Sources

- [lidge-jun/opencodex@eca432d6a8](https://github.com/lidge-jun/opencodex/commit/eca432d6a87a51600863767669f43dd2fe321648)
- [lidge-jun/opencodex: scripts/disposable-host/codex-service-composed-acceptance.ts](https://github.com/lidge-jun/opencodex/blob/eca432d6a87a51600863767669f43dd2fe321648/scripts/disposable-host/codex-service-composed-acceptance.ts#L132-L145)
- [goat-si/goat@1c38c429f7](https://github.com/goat-si/goat/commit/1c38c429f747d44727573cece3ace9bf20608e8a)
