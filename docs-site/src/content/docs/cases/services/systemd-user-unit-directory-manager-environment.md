---
title: "Changing HOME in a client does not relocate the running systemd user manager"
description: "services landmine — hard-error (linux · init systemd)"
sidebar:
  label: "systemd user unit directory manager environment"
---

<p class="case-eyebrow">services · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#systemd-manager-home">systemd-manager-home</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux · init systemd</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux version-unrecorded · lidge-jun/opencodex@eca432d6a8</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">ENOENT</span></div><div class="row"><span class="k">Mechanism</span><span class="v">systemd manager home</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">use manager unit directory</span></span></div></div>

## Symptom

OBSERVED on a disposable Linux systemd host: an installer wrote its unit under a fake HOME, then `systemctl --user enable` reported that the unit file did not exist. Using the real account home succeeded.

## Repro

In a disposable account with an active user manager, set HOME to a temporary directory in the installer, write a unit under `$HOME/.config/systemd/user`, and try `systemctl --user enable name.service`. Illustrative; not rerun here.

## Cause

INFERRED: The already-running user manager resolves its unit search paths using its own environment, not the HOME of a later systemctl client. Changing the client environment does not reconfigure that manager.

## Workaround

Use the manager’s configured unit search path; the source used the real account home. A separately configured manager may be another option. Tests touching the real account must use a disposable host and guard against existing registrations.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/eca432d6a87a51600863767669f43dd2fe321648>
- <https://github.com/lidge-jun/opencodex/blob/eca432d6a87a51600863767669f43dd2fe321648/scripts/disposable-host/codex-service-composed-acceptance.ts#L132-L145>
