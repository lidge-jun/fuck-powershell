---
title: "Host root ownership can appear unmapped inside a user namespace"
description: "OBSERVED: in proof run 44062651705, server test shards had 11 and 23 failures when host root-owned ancestors appeared as uid 65534 in the bubblewrap user namespace."
fp: {"id":"user-namespace-unmapped-root-ownership","category":"permissions","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded · goat-si/goat@92bc15f067"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-user-namespace-unmapped-root-ownership","label":"user namespace unmapped root ownership"}],"mechanisms":[{"id":"mechanism-user-namespace-unmapped-root-ownership","label":"user namespace unmapped root ownership"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/92bc15f067c067f72ab526249455de7d27b62d63","label":"goat-si/goat@92bc15f067"},{"url":"https://github.com/goat-si/goat/blob/92bc15f067c067f72ab526249455de7d27b62d63/.github/workflows/goat-ci.yml#L325-L331","label":"goat-si/goat: .github/workflows/goat-ci.yml"}],"summary":"OBSERVED: in proof run 44062651705, server test shards had 11 and 23 failures when host root-owned ancestors appeared as uid 65534 in the bubblewrap user namespace.","fixAnchor":"workaround","src":"cases/linux/permissions/user-namespace-unmapped-root-ownership.md","related":[]}
---

## Symptom

OBSERVED: in proof run 44062651705, server test shards had 11 and 23 failures when host root-owned ancestors appeared as uid 65534 in the bubblewrap user namespace.

## Repro

Not run here: run an ownership-checking test inside an unprivileged bubblewrap user namespace with a host-root-owned ancestor, and compare `stat` inside and outside. User namespace support and mappings determine the result.

## Cause

Host uid 0 is not mapped into this unprivileged user namespace; the kernel exposes an overflow uid for the unmapped owner. The application’s root-or-current-user ownership check therefore rejects the ancestor.

## Workaround

The change runs server tests on the host and confines only browser tests to the network namespace. Preserve the ownership check rather than treating the overflow uid as root.

## Sources

- [goat-si/goat@92bc15f067](https://github.com/goat-si/goat/commit/92bc15f067c067f72ab526249455de7d27b62d63)
- [goat-si/goat: .github/workflows/goat-ci.yml](https://github.com/goat-si/goat/blob/92bc15f067c067f72ab526249455de7d27b62d63/.github/workflows/goat-ci.yml#L325-L331)
