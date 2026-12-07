---
id: macos-dynamic-system-proxy-not-networksetup
title: "Per-service proxy settings can miss an active dynamic proxy"
category: env-paths
os: [macos]
failure: silent
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · lidge-jun/opencodex#5853"
refs:
  - https://github.com/lidge-jun/opencodex/issues/5853
ontology:
  affects: [env-macos]
  caused_by: [mechanism-macos-dynamic-proxy-store]
  mitigated_by: [workaround-read-macos-active-proxy]
---

# Per-service proxy settings can miss an active dynamic proxy

## Symptom

OBSERVED in an OpenCodex user's macOS setup: `networksetup` reported the web proxy disabled for every network service even though the system proxy was active. A program that uses only those service preferences can incorrectly choose direct connections.

## Repro

On a Mac with a proxy client publishing a dynamic session proxy, compare the active proxy to the preferences for each configured service (not rerun here):

```sh
scutil --proxy
networksetup -listallnetworkservices
networksetup -getwebproxy "Wi-Fi"
```

Use the actual service name; the two results can differ. The issue reports the difference but does not record the OS version.

## Cause

INFERRED: per-service preference queries do not necessarily reflect session-scoped proxy configuration in the dynamic store. The reported active settings included enabled HTTP and HTTPS proxy entries.

## Workaround

The issue proposes reading the effective system proxy with `scutil --proxy` or the system configuration API and mapping enabled endpoints into the application's supported proxy configuration; it also reports using an external launcher that reads `scutil --proxy`. Account for bypass rules, SOCKS, PAC, and unsupported configurations instead of assuming every proxy is a static HTTP endpoint. Refresh the result if the proxy changes during a long-running process.
