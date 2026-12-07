---
title: "A macOS restart script can fail when the setsid utility is missing"
description: "env-paths landmine — hard-error (macos)"
sidebar:
  label: "macos lacks setsid command"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-os">macos</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#setsid-utility-unavailable">setsid-utility-unavailable</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos not-observed · controlled missing-PATH test; OS version not recorded</span></div><div class="row"><span class="k">Affects</span><span class="v">macos</span></div><div class="row"><span class="k">Fails as</span><span class="v">COMMAND NOT FOUND</span></div><div class="row"><span class="k">Mechanism</span><span class="v">setsid utility unavailable</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">check setsid</span></span></div></div>

## Symptom

A restart script can stop a service and then fail to relaunch when `setsid` is absent from PATH. OBSERVED as a test failure in a controlled missing-command test; the source identifies macOS as lacking the utility, but does not record an observed macOS version.

## Repro

Run a script that unconditionally invokes `setsid` with a PATH containing its other prerequisites but no `setsid`; the command cannot be found. The cited project test used a controlled PATH; it was not rerun here.

## Cause

INFERRED: the `setsid` executable is a separate utility, distinct from the operating system's session API, and cannot be assumed present on macOS or every PATH.

## Workaround

Check `command -v setsid` before using it. The cited script falls back to `nohup`, redirected standard streams, backgrounding and shell disown; that fallback does not create a new session and is not equivalent process-group isolation.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/005c0dc5373d8a97226a09a2393eed5bba60a176>
- <https://github.com/lidge-jun/opencodex/blob/005c0dc5373d8a97226a09a2393eed5bba60a176/scripts/ocx-restart.sh#L18-L27>
- <https://github.com/lidge-jun/opencodex/blob/005c0dc5373d8a97226a09a2393eed5bba60a176/devlog/_plan/260827_ocx_restart_macos_portability/000_plan.md#L62-L65>
