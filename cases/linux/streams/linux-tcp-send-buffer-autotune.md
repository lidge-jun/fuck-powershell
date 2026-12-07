---
id: linux-tcp-send-buffer-autotune
title: "Linux TCP send buffers can absorb megabytes before backpressure"
category: streams
os: [linux]
failure: silent
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux version-unrecorded · goat-si/goat@253c503945"
refs:
  - https://github.com/goat-si/goat/commit/253c503945e674751ff1e585ceccfc9ff197c221
  - https://github.com/goat-si/goat/blob/253c503945e674751ff1e585ceccfc9ff197c221/crates/goat2-host/src/ws/mod.rs#L40-L51
  - https://github.com/goat-si/goat/blob/253c503945e674751ff1e585ceccfc9ff197c221/crates/goat2-host/src/server.rs#L320-L327
  - https://man7.org/linux/man-pages/man7/socket.7.html
ontology:
  affects: [env-linux, runtime-rust]
  caused_by: [mechanism-tcp-send-buffer-queue]
  mitigated_by: [workaround-bound-tcp-send-buffer]
---

# Linux TCP send buffers can absorb megabytes before backpressure

## Symptom

OBSERVED on a Linux loopback host: a client stopped reading, yet about 4.3 MB could queue before the application's 64 KB per-connection queue cap exerted backpressure. The commit records `tcp_wmem` up to 4 MiB on that host; this is not a universal size.

## Repro

Not run here. Connect a TCP client to a loopback server, stop reading on the client, and measure the bytes written before the server's bounded application queue fills. Socket buffers, timing and receiver windows affect the result.

## Cause

The application queue excludes bytes already accepted into the kernel TCP send buffer. Linux autotuning on the observed host allowed megabytes to accumulate before writes stalled.

## Workaround

Set `SO_SNDBUF` on the listening socket before accepting clients, and test the production binding path. The cited change requests 256 KiB; Linux doubles the value for bookkeeping, so inspect the effective value and account for performance and system limits. An application queue limit alone does not bound all per-connection memory.
