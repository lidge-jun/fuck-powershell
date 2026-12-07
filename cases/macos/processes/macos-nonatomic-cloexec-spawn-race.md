---
id: macos-nonatomic-cloexec-spawn-race
title: "A concurrent spawn can inherit a pipe before close-on-exec is set"
category: processes
os: [macos]
failure: silent
context: [script, ci, agent]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat@a3761402c1"
refs:
  - https://github.com/goat-si/goat/commit/a3761402c1dc42f19d199ebe7cff3dec26545191
  - https://github.com/goat-si/goat/blob/a3761402c1dc42f19d199ebe7cff3dec26545191/docs/backlog/P1.md#L65-L71
ontology:
  affects: [env-macos]
  caused_by: [mechanism-cloexec-creation-gap]
---

# A concurrent spawn can inherit a pipe before close-on-exec is set

## Symptom

A macOS proof reported OBSERVED descriptor inheritance in 252 of 1,500 adversarial spawns. An unrelated child may hold a pipe open or receive a socket it should not have. The OS version was not recorded.

## Repro

Not run here. In a multithreaded macOS process repeatedly create a pipe or socketpair and set `FD_CLOEXEC` separately while another thread repeatedly spawns a child that enumerates its inherited descriptors. Look for a descriptor present in the spawned program.

## Cause

The recorded implementation creates the descriptor and applies close-on-exec in a later call. INFERRED: if another thread spawns between those operations, the child can inherit the descriptor through exec. This is a creation-to-flag race, not a guarantee that every spawn leaks.

## Workaround

For the policy payload the project switched to an unlinked file created with `O_CLOEXEC`. For pipes and socketpairs its backlog proposes a process-wide protocol that serializes creation through setting the flag against every participating spawn; that broader fix was still open. A lock cannot protect against spawns that bypass it.
