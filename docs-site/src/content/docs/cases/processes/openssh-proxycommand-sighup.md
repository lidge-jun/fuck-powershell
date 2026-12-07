---
title: "OpenSSH can end a ProxyCommand with SIGHUP before it flushes its final state"
description: "OBSERVED: OpenSSH 10.5p1 ended a running proxy command with SIGHUP; the application recorded that sessions shorter than its reporting interval could lose their final usage report. A child-process hangup test passed on a…"
fp: {"id":"openssh-proxycommand-sighup","category":"processes","os":["macos","linux"],"versions":null,"applies":{},"appliesSummary":"macos · linux","verifiedOn":["macos not-observed · synthetic hangup test passed; incident platform unrecorded","linux not-observed · platform of OpenSSH incident unrecorded"],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"},{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-openssh-proxycommand-sighup","label":"openssh proxycommand sighup"}],"fixes":[{"id":"workaround-openssh-proxycommand-sighup","label":"openssh proxycommand sighup"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/2cb61169e0d5caa30675e66b0fafbd883363e01c","label":"goat-si/goat@2cb61169e0"},{"url":"https://github.com/goat-si/goat/blob/2cb61169e0d5caa30675e66b0fafbd883363e01c/pen/internal/cli/common.go#L25-L37","label":"goat-si/goat: pen/internal/cli/common.go"},{"url":"https://github.com/goat-si/goat/blob/641ef716706e3b9db599e225905bb9a05b85c975/docs/lanes/PART4.md#L104-L111","label":"goat-si/goat: docs/lanes/PART4.md"}],"summary":"OBSERVED: OpenSSH 10.5p1 ended a running proxy command with SIGHUP; the application recorded that sessions shorter than its reporting interval could lose their final usage report. A child-process hangup test passed on a…","fixAnchor":"workaround","src":"cases/cross-platform/processes/openssh-proxycommand-sighup.md","related":[]}
---

## Symptom

OBSERVED: OpenSSH 10.5p1 ended a running proxy command with SIGHUP; the application recorded that sessions shorter than its reporting interval could lose their final usage report. A child-process hangup test passed on a Mac. The OpenSSH incident platform itself was not recorded.

## Repro

Not run: start a long-running proxy helper that buffers a final report, connect through it with ssh ProxyCommand, and close the SSH session while the helper is running. Inspect whether the report was flushed.

## Cause

OpenSSH sends SIGHUP to a still-running ProxyCommand as the session ends. Default signal termination bypasses application cleanup; merely handling SIGTERM does not handle this path.

## Workaround

Handle SIGHUP as a graceful stop and flush pending state. Respect an inherited ignored SIGHUP disposition, such as under nohup, rather than replacing it unconditionally.

## Sources

- [goat-si/goat@2cb61169e0](https://github.com/goat-si/goat/commit/2cb61169e0d5caa30675e66b0fafbd883363e01c)
- [goat-si/goat: pen/internal/cli/common.go](https://github.com/goat-si/goat/blob/2cb61169e0d5caa30675e66b0fafbd883363e01c/pen/internal/cli/common.go#L25-L37)
- [goat-si/goat: docs/lanes/PART4.md](https://github.com/goat-si/goat/blob/641ef716706e3b9db599e225905bb9a05b85c975/docs/lanes/PART4.md#L104-L111)
