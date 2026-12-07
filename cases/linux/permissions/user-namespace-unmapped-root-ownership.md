---
id: user-namespace-unmapped-root-ownership
title: "Host root ownership can appear unmapped inside a user namespace"
category: permissions
os: [linux]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded · goat-si/goat@92bc15f067"
refs:
  - https://github.com/goat-si/goat/commit/92bc15f067c067f72ab526249455de7d27b62d63
  - https://github.com/goat-si/goat/blob/92bc15f067c067f72ab526249455de7d27b62d63/.github/workflows/goat-ci.yml#L325-L331
ontology:
  affects: [env-linux]
  manifests_as: [error-user-namespace-unmapped-root-ownership]
  caused_by: [mechanism-user-namespace-unmapped-root-ownership]
---

# Host root ownership can appear unmapped inside a user namespace

## Symptom

OBSERVED: in proof run 44062651705, server test shards had 11 and 23 failures when host root-owned ancestors appeared as uid 65534 in the bubblewrap user namespace.

## Repro

Not run here: run an ownership-checking test inside an unprivileged bubblewrap user namespace with a host-root-owned ancestor, and compare `stat` inside and outside. User namespace support and mappings determine the result.

## Cause

Host uid 0 is not mapped into this unprivileged user namespace; the kernel exposes an overflow uid for the unmapped owner. The application’s root-or-current-user ownership check therefore rejects the ancestor.

## Workaround

The change runs server tests on the host and confines only browser tests to the network namespace. Preserve the ownership check rather than treating the overflow uid as root.
