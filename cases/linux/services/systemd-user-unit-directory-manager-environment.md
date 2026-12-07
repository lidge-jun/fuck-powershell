---
id: systemd-user-unit-directory-manager-environment
title: "Changing HOME in a client does not relocate the running systemd user manager"
category: services
os: [linux]
applies:
  init: [systemd]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded · lidge-jun/opencodex@eca432d6a8"
refs:
  - https://github.com/lidge-jun/opencodex/commit/eca432d6a87a51600863767669f43dd2fe321648
  - https://github.com/lidge-jun/opencodex/blob/eca432d6a87a51600863767669f43dd2fe321648/scripts/disposable-host/codex-service-composed-acceptance.ts#L132-L145
  - https://github.com/goat-si/goat/commit/1c38c429f747d44727573cece3ace9bf20608e8a
ontology:
  affects: [env-linux]
  manifests_as: [error-enoent]
  caused_by: [mechanism-systemd-manager-home]
  mitigated_by: [workaround-use-manager-unit-directory]
---

# Changing HOME in a client does not relocate the running systemd user manager

## Symptom

OBSERVED on a disposable Linux systemd host: an installer wrote its unit under a fake HOME, then `systemctl --user enable` reported that the unit file did not exist. Using the real account home succeeded.

## Repro

In a disposable account with an active user manager, set HOME to a temporary directory in the installer, write a unit under `$HOME/.config/systemd/user`, and try `systemctl --user enable name.service`. Illustrative; not rerun here.

## Cause

INFERRED: The already-running user manager resolves its unit search paths using its own environment, not the HOME of a later systemctl client. Changing the client environment does not reconfigure that manager.

## Workaround

Use the manager’s configured unit search path; the source used the real account home. A separately configured manager may be another option. Tests touching the real account must use a disposable host and guard against existing registrations.
