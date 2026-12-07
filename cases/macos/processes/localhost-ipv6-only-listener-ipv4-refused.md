---
id: localhost-ipv6-only-listener-ipv4-refused
title: "An IPv6 loopback listener does not accept IPv4 loopback connections"
category: processes
os: [macos]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat#3395"
refs:
  - https://github.com/goat-si/goat/issues/3395
  - https://github.com/goat-si/goat/issues/3395#issuecomment-6890334957
ontology:
  affects: [env-macos]
  manifests_as: [error-loopback-transport-error]
  caused_by: [mechanism-loopback-address-family]
  mitigated_by: [workaround-match-loopback-address-family]
---

# An IPv6 loopback listener does not accept IPv4 loopback connections

## Symptom

OBSERVED in an iPad simulator pairing workflow: the Vite development server listened on `[::1]`; changing the printed `localhost` URL to `127.0.0.1` produced a transport error, while retaining `localhost` succeeded. macOS and simulator versions were not recorded.

## Repro

Not run here. Start a server bound to `::1` only, then compare connections to `[::1]:<port>` and `127.0.0.1:<port>`. The second has no matching IPv4 listener. The actual reported failure appeared as a failed fetch, not a recorded socket errno.

## Cause

INFERRED: `::1` is the IPv6 loopback address; `127.0.0.1` is IPv4 loopback. An IPv6 loopback-only binding does not make an IPv4 loopback listener. Resolution of `localhost` depends on the client and host configuration.

## Workaround

Use the server's advertised `localhost` URL when the client resolves it successfully, or explicitly connect to `[::1]`. If IPv4 clients must work, configure a separate IPv4 listener and test both address families.
