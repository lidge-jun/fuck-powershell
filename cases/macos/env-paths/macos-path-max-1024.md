---
id: macos-path-max-1024
title: "A long path fixture fails before the test reaches its assertion on macOS"
category: env-paths
os: [macos]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat#2186"
refs:
  - https://github.com/goat-si/goat/issues/2186
  - https://github.com/goat-si/goat/issues/2164
  - https://github.com/goat-si/goat/issues/2196
  - https://github.com/goat-si/goat/pull/2185
ontology:
  affects: [env-macos]
  manifests_as: [error-enametoolong]
  caused_by: [mechanism-posix-path-byte-limit]
  mitigated_by: [workaround-short-path-fixture]
---

# A long path fixture fails before the test reaches its assertion on macOS

## Symptom

OBSERVED: on macOS with Node 26.12.1, a test creating many long directory components failed at mkdir with ENAMETOOLONG before its cursor assertion. One report describes ten 240-character components.

## Repro

At the reported revision, run `cd apps/server && vp test run src/mcp/agentWorkspaceTerminal.test.ts -t 2059` on macOS. Not rerun here.

## Cause

The total path exceeded the reported macOS PATH_MAX of 1024 bytes. The shorter per-component names did not prevent the whole-path limit from being exceeded.

## Workaround

The fix shortened the fixture to three 200-character segments while retaining the cursor assertion; the issue reports a subsequent passing run on macOS. A synthetic listing was also proposed.
