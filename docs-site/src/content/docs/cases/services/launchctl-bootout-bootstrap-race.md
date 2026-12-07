---
title: "launchctl bootout can race a subsequent bootstrap"
description: "services landmine — hard-error (macos)"
sidebar:
  label: "launchctl bootout bootstrap race"
---

<p class="case-eyebrow">services · case</p>

<div class="case-badges"><span class="badge badge-os">macos</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#launchd-bootout-asynchronous">launchd-bootout-asynchronous</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos version-unrecorded · lidge-ai/ima2-gen@ded86618a9</span></div><div class="row"><span class="k">Affects</span><span class="v">macos</span></div><div class="row"><span class="k">Fails as</span><span class="v">LAUNCHCTL BOOTSTRAP FAILED</span></div><div class="row"><span class="k">Mechanism</span><span class="v">launchd bootout asynchronous</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">wait launchd bootout</span></span></div></div>

## Symptom

OBSERVED during a live service restart: bootout followed immediately by bootstrap produced “Bootstrap failed: 5: Input/output error” and left the job unregistered. The macOS version was not recorded.

## Repro

For a disposable GUI-domain agent, boot out its label and immediately bootstrap its plist. Timing matters; the cited run observed failure, but this draft did not rerun it.

## Cause

INFERRED by the source: the old registration can still be draining after bootout returns, so immediate registration can conflict with it. Exit 5 alone is ambiguous: a disabled job can produce the same error.

## Workaround

Poll the correct domain until the old registration disappears, then bootstrap and verify registration. Bound polling and retries, surface failure, and inspect the disabled state rather than assuming every exit 5 is this race.

## Refs

- <https://github.com/lidge-ai/ima2-gen/commit/ded86618a90159f30259c9e5bb1365750c08acbd>
- <https://github.com/lidge-ai/ima2-gen/blob/ded86618a90159f30259c9e5bb1365750c08acbd/bin/commands/service.ts#L148-L168>
- <https://github.com/lidge-jun/opencodex/blob/1b98b686be6e0661a571e1ea25852993cd96eb36/devlog/_plan/260911_hub_single_port/010_launchd_repair.md#L118-L128>
