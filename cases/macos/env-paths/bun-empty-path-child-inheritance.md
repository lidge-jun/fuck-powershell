---
id: bun-empty-path-child-inheritance
title: "Bun can replace an empty child PATH with the parent PATH"
category: env-paths
os: [macos]
failure: silent
context: [agent, ci, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · lidge-jun/opencodex@68137e2000"
refs:
  - https://github.com/lidge-jun/opencodex/commit/68137e2000552c9fb814b23cf231ccb722f78a4f
  - https://github.com/lidge-jun/opencodex/blob/68137e2000552c9fb814b23cf231ccb722f78a4f/devlog/_plan/260814_bun14-preview-dev/012_canary_findings.md#L42-L64
ontology:
  affects: [env-macos, runtime-bun]
  caused_by: [mechanism-bun-empty-path-inherited]
  mitigated_by: [workaround-hermetic-test-path]
---

# Bun can replace an empty child PATH with the parent PATH

## Symptom

OBSERVED: a child printed the parent's nonempty PATH despite its Bun 1.3.14 parent setting `process.env.PATH = ""`. The 1.4.0 canary passed the empty value instead. Tests then failed because their shell scripts depended on `dirname` and `cat`.

## Repro

Set `process.env.PATH = ""` in a Bun process and spawn `/bin/sh` to print its PATH; compare Bun 1.3.14 with 1.4.0-canary.1. Not rerun here; ensure the launching parent initially has a nonempty PATH.

## Cause

Bun 1.3.14 substituted the inherited PATH for the explicitly empty value in this observation; the canary propagated the value. Do not assume empty PATH isolates executable lookup on the affected runtime.

## Workaround

Use an explicit controlled nonempty PATH and verify it in the child. The tests used `/usr/bin:/bin` to keep required utilities while excluding their target executable; adapt that list to the host.
