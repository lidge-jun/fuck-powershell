---
title: "Large Rust debug async futures can overflow test thread stacks"
description: "OBSERVED: GOAT debug tests overflowed a 2 MiB test stack on macOS and a Linux debug test overflowed as well. The Linux release commit records a SIGABRT. This can appear when a command path spawns an actor, before useful…"
fp: {"id":"rust-debug-async-future-stack-overflow","category":"processes","os":["macos","linux"],"versions":null,"applies":{},"appliesSummary":"macos · linux","verifiedOn":["macos version-unrecorded · goat-si/goat@8b24adcd6a","linux version-unrecorded · goat-si/goat@18f0460187"],"failure":"hard-error","context":["ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"env-linux","label":"linux"},{"id":"runtime-rust","label":"rust"}],"invokes":[],"failsAs":[{"id":"error-stack-overflow","label":"stack overflow"}],"mechanisms":[{"id":"mechanism-large-async-future-stack","label":"large async future stack"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/8b24adcd6aceae989353f8b2a29e1b96d5316c4b","label":"goat-si/goat@8b24adcd6a"},{"url":"https://github.com/goat-si/goat/blob/8b24adcd6aceae989353f8b2a29e1b96d5316c4b/crates/goat2-host-core/src/core/actor.rs#L1904-L1909","label":"goat-si/goat: crates/goat2-host-core/src/core/actor.rs"},{"url":"https://github.com/goat-si/goat/commit/18f04601874b2f5f208a8a5a7b8b8023cae83a8c","label":"goat-si/goat@18f0460187"},{"url":"https://github.com/goat-si/goat/commit/f9775d2da06b6ac8c6adefc17fede3fe8d6385ae","label":"goat-si/goat@f9775d2da0"}],"summary":"OBSERVED: GOAT debug tests overflowed a 2 MiB test stack on macOS and a Linux debug test overflowed as well. The Linux release commit records a SIGABRT. This can appear when a command path spawns an actor, before useful…","fixAnchor":"workaround","src":"cases/cross-platform/processes/rust-debug-async-future-stack-overflow.md","related":[]}
---

## Symptom

OBSERVED: GOAT debug tests overflowed a 2 MiB test stack on macOS and a Linux debug test overflowed as well. The Linux release commit records a SIGABRT. This can appear when a command path spawns an actor, before useful test output.

## Repro

The original failures were in project-specific debug test paths, not a small standalone example. Run the relevant Rust tests in debug mode on a bounded test thread; no portable minimal reproduction was run for this draft.

## Cause

INFERRED from the fixes: a large async state machine can occupy substantial stack space while constructed or copied. The macOS fix explains that multiple `Box::pin(actor.handle(...))` call sites each retained a large temporary stack slot in a debug frame. Actual size depends on the compiler and code; boxing alone is not guaranteed to eliminate construction temporaries.

## Workaround

The macOS fix reduced the handler to one boxed call site. The Linux fixes partitioned the large handler and boxed sub-futures. Measure stack usage and rerun the affected debug tests; increasing a test thread's stack is another diagnostic, not a substitute for checking production stack constraints.

## Sources

- [goat-si/goat@8b24adcd6a](https://github.com/goat-si/goat/commit/8b24adcd6aceae989353f8b2a29e1b96d5316c4b)
- [goat-si/goat: crates/goat2-host-core/src/core/actor.rs](https://github.com/goat-si/goat/blob/8b24adcd6aceae989353f8b2a29e1b96d5316c4b/crates/goat2-host-core/src/core/actor.rs#L1904-L1909)
- [goat-si/goat@18f0460187](https://github.com/goat-si/goat/commit/18f04601874b2f5f208a8a5a7b8b8023cae83a8c)
- [goat-si/goat@f9775d2da0](https://github.com/goat-si/goat/commit/f9775d2da06b6ac8c6adefc17fede3fe8d6385ae)
