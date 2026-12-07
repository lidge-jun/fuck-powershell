---
title: "A missing xdg-open emits an asynchronous spawn error"
description: "env-paths landmine — hard-error (linux · session headless)"
sidebar:
  label: "xdg open missing headless"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#missing-opener-spawn-error">missing-opener-spawn-error</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux · session headless</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux not-observed · commit describes the failure; lidge-jun/opencodex@ff6916abcd</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">ENOENT</span></div><div class="row"><span class="k">Mechanism</span><span class="v">missing opener spawn error</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">handle opener spawn error</span></span></div></div>

## Symptom

A headless Linux installation may lack xdg-open; a Node child-process error without a listener can terminate the calling process during browser launch. The commit identifies this failure mode; no individual failure log is recorded.

## Repro

With xdg-open absent from PATH, spawn it with Node without an `error` listener. Illustrative; not run here.

## Cause

INFERRED from the implementation: executable lookup fails with ENOENT and Node delivers that failure as an asynchronous child error event.

## Workaround

The fix attaches an error listener to prevent the unhandled error from terminating the process. A caller can also offer the URL for manual opening; installing xdg-utils may supply the command, but does not guarantee a working graphical session.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/ff6916abcde01de60a1b1ac4ce7adb4c8efad6de>
- <https://github.com/lidge-jun/opencodex/blob/ff6916abcde01de60a1b1ac4ce7adb4c8efad6de/src/open-url.ts#L12-L25>
