---
title: "A forked child can keep an executable writable and cause ETXTBSY"
description: "OBSERVED: Linux parallel tests intermittently failed to start freshly written fake executables with ETXTBSY (text file busy); the recorded test environment did not specify a Linux version."
fp: {"id":"linux-fork-inherited-executable-writer-etxtbsy","category":"processes","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded · goat-si/goat@14929e6ca3"],"failure":"hard-error","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-etxtbsy","label":"etxtbsy"}],"mechanisms":[{"id":"mechanism-fork-retains-executable-writer","label":"fork retains executable writer"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/14929e6ca35a8335fc8cf9bbb66fb560b05c3bf7","label":"goat-si/goat@14929e6ca3"},{"url":"https://github.com/goat-si/goat/blob/14929e6ca35a8335fc8cf9bbb66fb560b05c3bf7/crates/goat2-engine-acp/tests/support/script.rs#L6-L20","label":"goat-si/goat: crates/goat2-engine-acp/tests/support/script.rs"}],"summary":"OBSERVED: Linux parallel tests intermittently failed to start freshly written fake executables with ETXTBSY (text file busy); the recorded test environment did not specify a Linux version.","fixAnchor":"workaround","src":"cases/linux/processes/linux-fork-inherited-executable-writer-etxtbsy.md","related":[]}
---

## Symptom

OBSERVED: Linux parallel tests intermittently failed to start freshly written fake executables with `ETXTBSY` (text file busy); the recorded test environment did not specify a Linux version.

## Repro

Not run here. In a multithreaded test, write an executable while another thread forks; close the parent's writer and immediately try executing the file while the forked child still holds the inherited writer before exec. The timing is intermittent.

## Cause

Linux refuses execution while the file is open for writing. The commit explains that a concurrent fork may retain the writer until its own exec; this inheritance is the inferred explanation for the observed test flakes, not a traced holder in each failure.

## Workaround

The project writes a source file and copies it to the executable path using `cp`, waiting for that process to exit before running the target. A bounded retry limited to ETXTBSY can also handle a transient conflict, but does not fix a writer held indefinitely.

## Sources

- [goat-si/goat@14929e6ca3](https://github.com/goat-si/goat/commit/14929e6ca35a8335fc8cf9bbb66fb560b05c3bf7)
- [goat-si/goat: crates/goat2-engine-acp/tests/support/script.rs](https://github.com/goat-si/goat/blob/14929e6ca35a8335fc8cf9bbb66fb560b05c3bf7/crates/goat2-engine-acp/tests/support/script.rs#L6-L20)
