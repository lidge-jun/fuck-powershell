---
id: openssh-proxycommand-sighup
title: "OpenSSH can end a ProxyCommand with SIGHUP before it flushes its final state"
category: processes
os: [macos, linux]
failure: silent
context: [script, agent]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · synthetic hangup test passed; incident platform unrecorded"
  - "linux not-observed · platform of OpenSSH incident unrecorded"
refs:
  - https://github.com/goat-si/goat/commit/2cb61169e0d5caa30675e66b0fafbd883363e01c
  - https://github.com/goat-si/goat/blob/2cb61169e0d5caa30675e66b0fafbd883363e01c/pen/internal/cli/common.go#L25-L37
  - https://github.com/goat-si/goat/blob/641ef716706e3b9db599e225905bb9a05b85c975/docs/lanes/PART4.md#L104-L111
ontology:
  affects: [env-macos, env-linux]
  caused_by: [mechanism-openssh-proxycommand-sighup]
  mitigated_by: [workaround-openssh-proxycommand-sighup]
---

# OpenSSH can end a ProxyCommand with SIGHUP before it flushes its final state

## Symptom

OBSERVED: OpenSSH 10.5p1 ended a running proxy command with SIGHUP; the application recorded that sessions shorter than its reporting interval could lose their final usage report. A child-process hangup test passed on a Mac. The OpenSSH incident platform itself was not recorded.

## Repro

Not run: start a long-running proxy helper that buffers a final report, connect through it with ssh ProxyCommand, and close the SSH session while the helper is running. Inspect whether the report was flushed.

## Cause

OpenSSH sends SIGHUP to a still-running ProxyCommand as the session ends. Default signal termination bypasses application cleanup; merely handling SIGTERM does not handle this path.

## Workaround

Handle SIGHUP as a graceful stop and flush pending state. Respect an inherited ignored SIGHUP disposition, such as under nohup, rather than replacing it unconditionally.
