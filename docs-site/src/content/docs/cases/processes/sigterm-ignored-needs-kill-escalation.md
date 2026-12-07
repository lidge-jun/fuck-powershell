---
title: "A child can remain after SIGTERM and stall cleanup"
description: "processes landmine — silent (linux)"
sidebar:
  label: "sigterm ignored needs kill escalation"
---

<p class="case-eyebrow">processes · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#sigterm-can-be-ignored">sigterm-can-be-ignored</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux ubuntu version-unrecorded · lidge-jun/opencodex@618809da1d00ee9c80f7473b83db29cc1729cc55</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">sigterm can be ignored</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">escalate signal</span></span></div></div>

## Symptom

OBSERVED in a report from an Ubuntu machine: the tool reported a PID still running after SIGTERM. The review identifies a child ignoring SIGTERM as a possible explanation, but does not establish why that particular PID was reported.

## Repro

Start a child that installs a SIGTERM handler which does not exit, wait for the handler to be installed, then send SIGTERM and observe that it continues; send SIGKILL and wait for exit. This demonstration was not run here.

## Cause

INFERRED: SIGTERM can be caught or ignored, so successfully sending it does not establish termination. The recorded survivor has no proven signal disposition.

## Workaround

A general mitigation, not demonstrated by the cited fix: keep ownership until exit is observed; send SIGTERM, wait a bounded grace period, then send SIGKILL to a still-owned child and reap it. Guard against PID reuse and do not assume killing one PID kills descendants.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/618809da1d00ee9c80f7473b83db29cc1729cc55>
- <https://github.com/lidge-jun/opencodex/blob/618809da1d00ee9c80f7473b83db29cc1729cc55/devlog/_plan/260827_dev_regression_and_prompt_variants/001_regression_review.md#L110-L119>
