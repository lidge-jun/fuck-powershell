---
id: linux-proc-tcp-table-unbounded
title: "A fixed limit on the Linux TCP table can reject valid listeners"
category: processes
os: [linux]
failure: hard-error
context: [script]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded · lidge-jun/opencodex#8855"
refs:
  - https://github.com/lidge-jun/opencodex/pull/8855
  - https://github.com/lidge-jun/opencodex/commit/643ca8f844c6f529b58ad8000a1a502f4b80ff04
  - https://github.com/lidge-jun/opencodex/blob/643ca8f844c6f529b58ad8000a1a502f4b80ff04/src/messaging/remote-ports.ts#L49-L81
ontology:
  affects: [env-linux]
  manifests_as: [error-false-listener-refusal]
  caused_by: [mechanism-proc-tcp-size-variable]
---

# A fixed limit on the Linux TCP table can reject valid listeners

## Symptom

OBSERVED in a Linux container using Bun 1.4.4: with about 31,000 sockets and a 4.6 MB TCP table, the old size cap caused listener checks to refuse return leases, surfacing remote_control_unknown. A CI run showed the same error, but the PR explicitly says its cause was not established.

## Repro

Not run: fill a test network namespace with enough TCP entries to exceed the reader’s fixed buffer, then check a known loopback listener.


```sh
wc -c /proc/net/tcp /proc/net/tcp6
```

## Cause

The table includes entries other than listeners, including TIME_WAIT. INFERRED: its size grows with socket population; overflow was treated as a negative listener result.

## Workaround

Stream both IPv4 and IPv6 tables row by row with bounded per-row memory; inspect all entries so a public listener is not missed. Preserve read errors and deadlines.
