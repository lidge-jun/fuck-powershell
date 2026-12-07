---
id: sigterm-ignored-needs-kill-escalation
title: "A child can remain after SIGTERM and stall cleanup"
category: processes
os: [linux]
failure: silent
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "linux ubuntu version-unrecorded · lidge-jun/opencodex@618809da1d00ee9c80f7473b83db29cc1729cc55"
refs:
  - https://github.com/lidge-jun/opencodex/commit/618809da1d00ee9c80f7473b83db29cc1729cc55
  - https://github.com/lidge-jun/opencodex/blob/618809da1d00ee9c80f7473b83db29cc1729cc55/devlog/_plan/260827_dev_regression_and_prompt_variants/001_regression_review.md#L110-L119
  - https://github.com/goat-si/goat/commit/bcef18ee742ffc49ec6d3cdda61ff856408f6c3a
  - https://github.com/goat-si/goat/commit/5e11361a1699ea007bca0fc2aa337819c47abba2
  - https://github.com/lidge-jun/opencodex/commit/d9849942a58895da9571bcf89e3eaf6d79a6431c
ontology:
  affects: [env-linux]
  caused_by: [mechanism-sigterm-can-be-ignored]
  mitigated_by: [workaround-escalate-signal]
---

# A child can remain after SIGTERM and stall cleanup

## Symptom

OBSERVED in a report from an Ubuntu machine: the tool reported a PID still running after SIGTERM. The review identifies a child ignoring SIGTERM as a possible explanation, but does not establish why that particular PID was reported.

## Repro

Start a child that installs a SIGTERM handler which does not exit, wait for the handler to be installed, then send SIGTERM and observe that it continues; send SIGKILL and wait for exit. This demonstration was not run here.

## Cause

INFERRED: SIGTERM can be caught or ignored, so successfully sending it does not establish termination. The recorded survivor has no proven signal disposition.

## Workaround

A general mitigation, not demonstrated by the cited fix: keep ownership until exit is observed; send SIGTERM, wait a bounded grace period, then send SIGKILL to a still-owned child and reap it. Guard against PID reuse and do not assume killing one PID kills descendants.
