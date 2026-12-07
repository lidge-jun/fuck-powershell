---
id: linux-fork-inherited-executable-writer-etxtbsy
title: "A forked child can keep an executable writable and cause ETXTBSY"
category: processes
os: [linux]
failure: hard-error
context: [script, ci, agent]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded · goat-si/goat@14929e6ca3"
refs:
  - https://github.com/goat-si/goat/commit/14929e6ca35a8335fc8cf9bbb66fb560b05c3bf7
  - https://github.com/goat-si/goat/blob/14929e6ca35a8335fc8cf9bbb66fb560b05c3bf7/crates/goat2-engine-acp/tests/support/script.rs#L6-L20
ontology:
  affects: [env-linux]
  manifests_as: [error-etxtbsy]
  caused_by: [mechanism-fork-retains-executable-writer]
---

# A forked child can keep an executable writable and cause ETXTBSY

## Symptom

OBSERVED: Linux parallel tests intermittently failed to start freshly written fake executables with `ETXTBSY` (text file busy); the recorded test environment did not specify a Linux version.

## Repro

Not run here. In a multithreaded test, write an executable while another thread forks; close the parent's writer and immediately try executing the file while the forked child still holds the inherited writer before exec. The timing is intermittent.

## Cause

Linux refuses execution while the file is open for writing. The commit explains that a concurrent fork may retain the writer until its own exec; this inheritance is the inferred explanation for the observed test flakes, not a traced holder in each failure.

## Workaround

The project writes a source file and copies it to the executable path using `cp`, waiting for that process to exit before running the target. A bounded retry limited to ETXTBSY can also handle a transient conflict, but does not fix a writer held indefinitely.
