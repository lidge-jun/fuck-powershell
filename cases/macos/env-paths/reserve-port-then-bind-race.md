---
id: reserve-port-then-bind-race
title: "A port probe cannot reserve a later bind"
category: env-paths
os: [macos]
failure: hard-error
context: [script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · lidge-jun/opencodex@dc3f7600ba6d9475aac6b5d8370adf8fec22f023"
refs:
  - https://github.com/lidge-jun/opencodex/commit/dc3f7600ba6d9475aac6b5d8370adf8fec22f023
  - https://github.com/lidge-jun/opencodex/blob/dc3f7600ba6d9475aac6b5d8370adf8fec22f023/devlog/_plan/260906_release_244_followups/022_management_auth_port_fixture.md#L1-L8
ontology:
  affects: [env-macos]
  manifests_as: [error-address-in-use]
  caused_by: [mechanism-port-probe-race]
---

# A port probe cannot reserve a later bind

## Symptom

OBSERVED: two macOS CI tests failed with EADDRINUSE at the server bind after probing and closing available ports. The CI log did not identify the occupier.

## Repro

Not run: bind a temporary socket to port 0, read its assigned port, close it, and delay before binding a server to that port while other processes allocate ports.


```python
import socket
probe = socket.socket()
probe.bind(('127.0.0.1', 0))
port = probe.getsockname()[1]
probe.close()  # another binder may take port here
server = socket.socket()
server.bind(('0.0.0.0', port))
```

## Cause

INFERRED: a closed probe does not hold the port; another bind may win. The probe also checked loopback while the server bound a wildcard address, so its address scope differed. The evidence does not establish which caused the failures.

## Workaround

Bind the real listeners directly to port 0 and use their assigned ports, retaining each socket until done; the test fixture applies this to both listeners.
