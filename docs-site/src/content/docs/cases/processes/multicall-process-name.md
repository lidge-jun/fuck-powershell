---
title: "A renamed multicall sleep executable can exit instead of keeping a test process alive"
description: "OBSERVED on Ubuntu 26.04 with uutils 0.10.0: a test symlink named codex to /bin/sleep exited immediately with a requested utility mismatch, breaking two identity tests. The revised fixture also passed on macOS."
fp: {"id":"multicall-process-name","category":"processes","os":["linux","macos"],"versions":null,"applies":{},"appliesSummary":"linux · macos","verifiedOn":["linux ubuntu 26.04 · goat-si/goat@4e1da57513","macos not-observed · revised fixture passed; failure observed on Linux"],"failure":"hard-error","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"},{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-multicall-process-name","label":"multicall process name"}],"mechanisms":[{"id":"mechanism-multicall-process-name","label":"multicall process name"}],"fixes":[{"id":"workaround-multicall-process-name","label":"multicall process name"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/4e1da575138a12d479c904cdc1317a70a85cd665","label":"goat-si/goat@4e1da57513"},{"url":"https://github.com/goat-si/goat/blob/4e1da575138a12d479c904cdc1317a70a85cd665/crates/goat2-host/src/server.rs#L1514-L1545","label":"goat-si/goat: crates/goat2-host/src/server.rs"}],"summary":"OBSERVED on Ubuntu 26.04 with uutils 0.10.0: a test symlink named codex to /bin/sleep exited immediately with a requested utility mismatch, breaking two identity tests. The revised fixture also passed on macOS.","fixAnchor":"workaround","src":"cases/cross-platform/processes/multicall-process-name.md","related":[]}
---

## Symptom

OBSERVED on Ubuntu 26.04 with uutils 0.10.0: a test symlink named codex to /bin/sleep exited immediately with a requested utility mismatch, breaking two identity tests. The revised fixture also passed on macOS.

## Repro

Not run; on an affected uutils installation create a symlink named codex pointing to /bin/sleep and run it with argument 30. The multicall binary may reject the requested name.

## Cause

The multicall binary selects its utility from the invocation name. A symlink with an unrelated name is not necessarily a usable alias for sleep. On macOS the cited test notes that ps identifies scripts by their interpreter, so the Linux script fixture does not provide the same identity there.

## Workaround

Choose a platform-appropriate fixture: on Linux the change uses a named shell script that does not exec sleep; on macOS it uses a named symlink to sleep. Assert the child stays alive and inspect its actual process identity.

## Sources

- [goat-si/goat@4e1da57513](https://github.com/goat-si/goat/commit/4e1da575138a12d479c904cdc1317a70a85cd665)
- [goat-si/goat: crates/goat2-host/src/server.rs](https://github.com/goat-si/goat/blob/4e1da575138a12d479c904cdc1317a70a85cd665/crates/goat2-host/src/server.rs#L1514-L1545)
