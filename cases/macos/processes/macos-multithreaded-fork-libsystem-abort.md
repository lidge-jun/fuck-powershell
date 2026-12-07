---
id: macos-multithreaded-fork-libsystem-abort
title: "A fork from a multithreaded macOS host can kill a child before exec"
category: processes
os: [macos]
failure: hard-error
context: [script, ci, agent]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat@a3761402c1"
refs:
  - https://github.com/goat-si/goat/commit/a3761402c1dc42f19d199ebe7cff3dec26545191
  - https://github.com/goat-si/goat/blob/a3761402c1dc42f19d199ebe7cff3dec26545191/docs/backlog/P1.md#L37-L46
ontology:
  affects: [env-macos]
  manifests_as: [error-child-harness-failure]
  caused_by: [mechanism-macos-fork-libsystem-init]
---

# A fork from a multithreaded macOS host can kill a child before exec

## Symptom

OBSERVED in the project: agents died during initialization under parallel load on macOS, with a child killed before exec. The macOS version was not recorded. The nine additional spawn sites in the audit had no observed failure.

## Repro

Not run here. Exercise many concurrent agent starts from a multithreaded Rust host using a `Command::pre_exec` hook while other threads perform user or name lookups; the recorded failure was timing dependent.

## Cause

INFERRED by the audit: it attributes the failure to Rust's `pre_exec` forcing fork plus exec while another thread is in a libSystem once-initializer; the forked child aborts in `_notify_fork_child`. This causal explanation is reported by the project rather than independently traced here.

## Workaround

Remove the pre-exec hook where the required operation can safely be moved to the parent, allowing the runtime to use `posix_spawn`. The project lowers priority after spawn; this introduces a window when the child runs at the original priority. Not all hooks, such as session or controlling-terminal setup, have equivalent parent-side replacements.
