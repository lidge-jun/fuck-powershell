---
id: macos-unix-socket-path-limit
title: "A long temporary directory makes Unix socket setup fail on macOS"
category: env-paths
os: [macos]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat@72f7ebf395"
refs:
  - https://github.com/goat-si/goat/commit/72f7ebf395cb194bdfc208e6193cd62732ed8666
  - https://github.com/goat-si/goat/blob/72f7ebf395cb194bdfc208e6193cd62732ed8666/packages/shared/src/testing/testTempSandbox.ts#L16-L29
ontology:
  affects: [env-macos]
  manifests_as: [error-einval]
  caused_by: [mechanism-unix-socket-address-length]
  mitigated_by: [workaround-short-socket-parent]
---

# A long temporary directory makes Unix socket setup fail on macOS

## Symptom

OBSERVED: server and desktop tests on macOS failed with listen/connect EINVAL after a per-test sandbox was nested under the long per-user temporary directory.

## Repro

The reported setup uses a Unix socket inside a test-specific directory under `os.tmpdir()` on macOS. Add enough nested path components to exceed the socket address budget and attempt to listen. This illustrative procedure was not rerun here.

## Cause

The complete encoded socket path must fit in macOS's 104-byte `sun_path` field, including the terminator. A valid filesystem path may exceed this smaller socket limit.

## Workaround

The fix put the sandbox under `realpath(/tmp)` on macOS. The code falls back to `os.tmpdir()` if resolution fails, so the original limit can still be hit. Use a short trusted parent, create a private directory, and budget the full path in bytes; `/tmp` itself may resolve to a longer path.
