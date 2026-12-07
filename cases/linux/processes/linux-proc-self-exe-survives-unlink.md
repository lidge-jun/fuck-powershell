---
id: linux-proc-self-exe-survives-unlink
title: "A deleted running test binary cannot be relaunched by its old pathname"
category: processes
os: [linux]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded · goat-si/goat@a41dc9cf5db65220bb9ccc668f740303d35f1642"
refs:
  - https://github.com/goat-si/goat/commit/a41dc9cf5db65220bb9ccc668f740303d35f1642
  - https://github.com/goat-si/goat/blob/a41dc9cf5db65220bb9ccc668f740303d35f1642/crates/goat2-host/src/lib.rs#L10-L20
ontology:
  affects: [env-linux]
  manifests_as: [error-enoent]
  caused_by: [mechanism-proc-exe-unlinked]
  mitigated_by: [workaround-proc-self-exe]
---

# A deleted running test binary cannot be relaunched by its old pathname

## Symptom

OBSERVED on Linux: a running test binary was deleted during its run, and launching the path returned by `current_exe()` failed with NotFound. The commit reports 24/24 passing runs with deletion after switching the child launch to `/proc/self/exe`.

## Repro

The historical test starts a test binary, unlinks its executable while it is running, then has it spawn a copy of itself using `std::env::current_exe()`. That path no longer exists. Repeat using `/proc/self/exe` from the running process. This reproduction was not run in this drafting session.

## Cause

The directory entry is gone, even though the running process still has its executable open. On Linux, procfs exposes that running executable at `/proc/self/exe`. The old pathname and the procfs link are different ways of locating it.

## Workaround

Use `/proc/self/exe` for this Linux self-relaunch when procfs is mounted and accessible. Other platforms need their own strategy; this does not preserve arbitrary files deleted from disk.
