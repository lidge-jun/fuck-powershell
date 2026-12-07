---
id: rust-debug-async-future-stack-overflow
title: "Large Rust debug async futures can overflow test thread stacks"
category: processes
os: [macos, linux]
failure: hard-error
context: [ci, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat@8b24adcd6a"
  - "linux version-unrecorded · goat-si/goat@18f0460187"
refs:
  - https://github.com/goat-si/goat/commit/8b24adcd6aceae989353f8b2a29e1b96d5316c4b
  - https://github.com/goat-si/goat/blob/8b24adcd6aceae989353f8b2a29e1b96d5316c4b/crates/goat2-host-core/src/core/actor.rs#L1904-L1909
  - https://github.com/goat-si/goat/commit/18f04601874b2f5f208a8a5a7b8b8023cae83a8c
  - https://github.com/goat-si/goat/commit/f9775d2da06b6ac8c6adefc17fede3fe8d6385ae
ontology:
  affects: [env-macos, env-linux, runtime-rust]
  manifests_as: [error-stack-overflow]
  caused_by: [mechanism-large-async-future-stack]
---

# Large Rust debug async futures can overflow test thread stacks

## Symptom

OBSERVED: GOAT debug tests overflowed a 2 MiB test stack on macOS and a Linux debug test overflowed as well. The Linux release commit records a SIGABRT. This can appear when a command path spawns an actor, before useful test output.

## Repro

The original failures were in project-specific debug test paths, not a small standalone example. Run the relevant Rust tests in debug mode on a bounded test thread; no portable minimal reproduction was run for this draft.

## Cause

INFERRED from the fixes: a large async state machine can occupy substantial stack space while constructed or copied. The macOS fix explains that multiple `Box::pin(actor.handle(...))` call sites each retained a large temporary stack slot in a debug frame. Actual size depends on the compiler and code; boxing alone is not guaranteed to eliminate construction temporaries.

## Workaround

The macOS fix reduced the handler to one boxed call site. The Linux fixes partitioned the large handler and boxed sub-futures. Measure stack usage and rerun the affected debug tests; increasing a test thread's stack is another diagnostic, not a substitute for checking production stack constraints.
