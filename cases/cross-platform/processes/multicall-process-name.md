---
id: multicall-process-name
title: "A renamed multicall sleep executable can exit instead of keeping a test process alive"
category: processes
os: [linux, macos]
failure: hard-error
context: [script, agent]
source: first-party
repro: verified
verified_on:
  - "linux ubuntu 26.04 · goat-si/goat@4e1da57513"
  - "macos not-observed · revised fixture passed; failure observed on Linux"
refs:
  - https://github.com/goat-si/goat/commit/4e1da575138a12d479c904cdc1317a70a85cd665
  - https://github.com/goat-si/goat/blob/4e1da575138a12d479c904cdc1317a70a85cd665/crates/goat2-host/src/server.rs#L1514-L1545
ontology:
  affects: [env-linux, env-macos]
  manifests_as: [error-multicall-process-name]
  caused_by: [mechanism-multicall-process-name]
  mitigated_by: [workaround-multicall-process-name]
---

# A renamed multicall sleep executable can exit instead of keeping a test process alive

## Symptom

OBSERVED on Ubuntu 26.04 with uutils 0.10.0: a test symlink named codex to /bin/sleep exited immediately with a requested utility mismatch, breaking two identity tests. The revised fixture also passed on macOS.

## Repro

Not run; on an affected uutils installation create a symlink named codex pointing to /bin/sleep and run it with argument 30. The multicall binary may reject the requested name.

## Cause

The multicall binary selects its utility from the invocation name. A symlink with an unrelated name is not necessarily a usable alias for sleep. On macOS the cited test notes that ps identifies scripts by their interpreter, so the Linux script fixture does not provide the same identity there.

## Workaround

Choose a platform-appropriate fixture: on Linux the change uses a named shell script that does not exec sleep; on macOS it uses a named symlink to sleep. Assert the child stays alive and inspect its actual process identity.
