---
id: macos-no-bin-true
title: "Hard-coding /bin/true can fail on macOS"
category: env-paths
os: [macos]
failure: hard-error
context: [agent, script]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · commit asserts path difference but contains no failing run"
refs:
  - https://github.com/goat-si/goat/commit/e39ca1c6bb8d44576bd2a8f4d5badc4030c84a24
  - https://github.com/goat-si/goat/blob/e39ca1c6bb8d44576bd2a8f4d5badc4030c84a24/crates/goat2-engine-claude/src/probe.rs#L1365-L1371
ontology:
  affects: [env-macos]
  manifests_as: [error-enoent]
  caused_by: [mechanism-platform-executable-layout]
  mitigated_by: [workaround-macos-true-path]
---

# Hard-coding /bin/true can fail on macOS

## Symptom

A test that spawns `/bin/true` may fail to launch on macOS. The GOAT commit states that macOS has no `/bin/true` and changes a test binary to `/usr/bin/true`; it contains no failing run or macOS version, so the failure is INFERRED, not observed in the cited evidence.

## Repro

On the target Mac, inspect the executable paths (not run here):

```sh
ls -l /bin/true /usr/bin/true
```

A direct spawn of a missing absolute path fails before the no-op command can run; shell builtins do not make that absolute path exist.

## Cause

INFERRED: a hard-coded Linux filesystem location was assumed to exist on macOS as well. Executable locations differ across operating systems and installations.

## Workaround

The cited test switches to `/usr/bin/true` for the macOS-compatible probe. For portable code resolve a suitable executable for the target environment and handle a missing executable explicitly.
