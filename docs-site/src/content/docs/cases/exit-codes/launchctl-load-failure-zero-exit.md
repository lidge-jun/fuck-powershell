---
title: "launchctl load can report a failure while exiting zero"
description: "exit-codes landmine — silent (macos)"
sidebar:
  label: "launchctl load failure zero exit"
---

<p class="case-eyebrow">exit codes · case</p>

<div class="case-badges"><span class="badge badge-os">macos</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#launchctl-zero-on-load-failure">launchctl-zero-on-load-failure</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 27.0 · lidge-jun/opencodex@ad5cb62137</span></div><div class="row"><span class="k">Affects</span><span class="v">macos</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">launchctl zero on load failure</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">verify launchd state</span></span></div></div>

## Symptom

OBSERVED on macOS 27.0 with an already registered OpenCodex job: launchctl load -w wrote “Load failed: 5: Input/output error” to stderr but returned zero. A caller checking only exit status reported success although the old job remained loaded.

## Repro

With an already registered disposable agent, run launchctl load -w /path/to/agent.plist, then inspect stderr and the exit status. The cited run observed the mismatch; this draft did not rerun it.

## Cause

The legacy command can emit a diagnostic without a nonzero status. A success test based only on the exit code therefore misses the unsuccessful load.

## Workaround

Capture stderr even when the exit status is zero and verify the expected job and command with launchctl print in the correct domain. An already loaded current job may be a benign no-op, so distinguish it from a stale job.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/ad5cb62137480f34f21c383e7759c8046b232e05>
- <https://github.com/lidge-jun/opencodex/blob/ad5cb62137480f34f21c383e7759c8046b232e05/devlog/_plan/260802_gui_update_service_recovery/010_launchctl_load_verification.md#L6-L17>
