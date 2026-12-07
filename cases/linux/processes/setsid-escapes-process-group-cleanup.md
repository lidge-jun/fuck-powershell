---
id: setsid-escapes-process-group-cleanup
title: "A detached descendant can escape a process-group cleanup"
category: processes
os: [linux]
failure: silent
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "linux ubuntu env=wsl version-unrecorded · LilMGenius/show-me-the-env@f1346a3313ed9e0d9d78c5bf7a0750766c18f40b"
refs:
  - https://github.com/LilMGenius/show-me-the-env/commit/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b
  - https://github.com/LilMGenius/show-me-the-env/blob/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b/test/runtime.test.mjs#L137-L167
  - https://github.com/LilMGenius/show-me-the-env/blob/f1346a3313ed9e0d9d78c5bf7a0750766c18f40b/src/runtime.mjs#L157-L190
  - https://github.com/goat-si/goat/commit/e1457e545b695673a158d2b9cd60ebe255cbe745
ontology:
  affects: [env-linux]
  caused_by: [mechanism-detached-descendant-group]
  mitigated_by: [workaround-kill-process-tree]
---

# A detached descendant can escape a process-group cleanup

## Symptom

OBSERVED in a local CI replay: a detached grandchild outlived a deadline under load. A growing-tree test was red before the cleanup change and green in six WSL Ubuntu runs after it.

## Repro

The cited test repeatedly spawns detached descendants while a deadline fires and checks the recorded PIDs after cleanup. It was not rerun in this drafting lane.

## Cause

INFERRED: a detached child can enter a new session and process group, so signalling the original group alone does not reach it. A one-time descendant snapshot can also miss a concurrent fork.

## Workaround

Track owned descendants, discover new descendants while ending the tree, and wait for them to stop executing. The cited Linux implementation stops each member, reads its children, kills the discovered members and waits with a bounded limit; failures and permission limits can prevent complete cleanup. PID reuse also needs consideration.
