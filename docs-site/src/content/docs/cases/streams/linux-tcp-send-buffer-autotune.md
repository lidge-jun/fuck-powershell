---
title: "Linux TCP send buffers can absorb megabytes before backpressure"
description: "OBSERVED on a Linux loopback host: a client stopped reading, yet about 4.3 MB could queue before the application's 64 KB per-connection queue cap exerted backpressure. The commit records tcpwmem up to 4 MiB on that…"
fp: {"id":"linux-tcp-send-buffer-autotune","category":"streams","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded · goat-si/goat@253c503945"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"},{"id":"runtime-rust","label":"rust"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-tcp-send-buffer-queue","label":"tcp send buffer queue"}],"fixes":[{"id":"workaround-bound-tcp-send-buffer","label":"bound tcp send buffer"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/253c503945e674751ff1e585ceccfc9ff197c221","label":"goat-si/goat@253c503945"},{"url":"https://github.com/goat-si/goat/blob/253c503945e674751ff1e585ceccfc9ff197c221/crates/goat2-host/src/ws/mod.rs#L40-L51","label":"goat-si/goat: crates/goat2-host/src/ws/mod.rs"},{"url":"https://github.com/goat-si/goat/blob/253c503945e674751ff1e585ceccfc9ff197c221/crates/goat2-host/src/server.rs#L320-L327","label":"goat-si/goat: crates/goat2-host/src/server.rs"},{"url":"https://man7.org/linux/man-pages/man7/socket.7.html","label":"man7.org/linux/man-pages/man7/socket.7.html"}],"summary":"OBSERVED on a Linux loopback host: a client stopped reading, yet about 4.3 MB could queue before the application's 64 KB per-connection queue cap exerted backpressure. The commit records tcpwmem up to 4 MiB on that…","fixAnchor":"workaround","src":"cases/linux/streams/linux-tcp-send-buffer-autotune.md","related":[]}
---

## Symptom

OBSERVED on a Linux loopback host: a client stopped reading, yet about 4.3 MB could queue before the application's 64 KB per-connection queue cap exerted backpressure. The commit records `tcp_wmem` up to 4 MiB on that host; this is not a universal size.

## Repro

Not run here. Connect a TCP client to a loopback server, stop reading on the client, and measure the bytes written before the server's bounded application queue fills. Socket buffers, timing and receiver windows affect the result.

## Cause

The application queue excludes bytes already accepted into the kernel TCP send buffer. Linux autotuning on the observed host allowed megabytes to accumulate before writes stalled.

## Workaround

Set `SO_SNDBUF` on the listening socket before accepting clients, and test the production binding path. The cited change requests 256 KiB; Linux doubles the value for bookkeeping, so inspect the effective value and account for performance and system limits. An application queue limit alone does not bound all per-connection memory.

## Sources

- [goat-si/goat@253c503945](https://github.com/goat-si/goat/commit/253c503945e674751ff1e585ceccfc9ff197c221)
- [goat-si/goat: crates/goat2-host/src/ws/mod.rs](https://github.com/goat-si/goat/blob/253c503945e674751ff1e585ceccfc9ff197c221/crates/goat2-host/src/ws/mod.rs#L40-L51)
- [goat-si/goat: crates/goat2-host/src/server.rs](https://github.com/goat-si/goat/blob/253c503945e674751ff1e585ceccfc9ff197c221/crates/goat2-host/src/server.rs#L320-L327)
- [man7.org/linux/man-pages/man7/socket.7.html](https://man7.org/linux/man-pages/man7/socket.7.html)
