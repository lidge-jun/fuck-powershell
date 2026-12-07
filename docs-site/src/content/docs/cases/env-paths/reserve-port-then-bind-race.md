---
title: "A port probe cannot reserve a later bind"
description: "OBSERVED: two macOS CI tests failed with EADDRINUSE at the server bind after probing and closing available ports. The CI log did not identify the occupier."
fp: {"id":"reserve-port-then-bind-race","category":"env-paths","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · lidge-jun/opencodex@dc3f7600ba6d9475aac6b5d8370adf8fec22f023"],"failure":"hard-error","context":["script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-address-in-use","label":"address in use"}],"mechanisms":[{"id":"mechanism-port-probe-race","label":"port probe race"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/dc3f7600ba6d9475aac6b5d8370adf8fec22f023","label":"lidge-jun/opencodex@dc3f7600ba"},{"url":"https://github.com/lidge-jun/opencodex/blob/dc3f7600ba6d9475aac6b5d8370adf8fec22f023/devlog/_plan/260906_release_244_followups/022_management_auth_port_fixture.md#L1-L8","label":"lidge-jun/opencodex: devlog/_plan/260906_release_244_followups/022_management_auth_port_fixture.md"}],"summary":"OBSERVED: two macOS CI tests failed with EADDRINUSE at the server bind after probing and closing available ports. The CI log did not identify the occupier.","fixAnchor":"workaround","src":"cases/macos/env-paths/reserve-port-then-bind-race.md","related":[]}
---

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

## Sources

- [lidge-jun/opencodex@dc3f7600ba](https://github.com/lidge-jun/opencodex/commit/dc3f7600ba6d9475aac6b5d8370adf8fec22f023)
- [lidge-jun/opencodex: devlog/_plan/260906_release_244_followups/022_management_auth_port_fixture.md](https://github.com/lidge-jun/opencodex/blob/dc3f7600ba6d9475aac6b5d8370adf8fec22f023/devlog/_plan/260906_release_244_followups/022_management_auth_port_fixture.md#L1-L8)
