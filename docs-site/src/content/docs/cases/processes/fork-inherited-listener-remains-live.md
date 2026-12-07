---
title: "A forked child can keep a closed listener accepting connections"
description: "The project reports that a connect could succeed after the parent dropped its listener under load, defeating a stale-socket fixture. The cited evidence does not identify the test host OS; applicability to macOS is…"
fp: {"id":"fork-inherited-listener-remains-live","category":"processes","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos not-observed · source does not identify the test host OS"],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-fork-retains-listener","label":"fork retains listener"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/720c475ffe6ebf14431e1631d9457bba6a2769a3","label":"goat-si/goat@720c475ffe"},{"url":"https://github.com/goat-si/goat/blob/720c475ffe6ebf14431e1631d9457bba6a2769a3/crates/goat2-host-secrets/src/passkeys.rs#L2314-L2358","label":"goat-si/goat: crates/goat2-host-secrets/src/passkeys.rs"}],"summary":"The project reports that a connect could succeed after the parent dropped its listener under load, defeating a stale-socket fixture. The cited evidence does not identify the test host OS; applicability to macOS is…","fixAnchor":"workaround","src":"cases/macos/processes/fork-inherited-listener-remains-live.md","related":[]}
---

## Symptom

The project reports that a connect could succeed after the parent dropped its listener under load, defeating a stale-socket fixture. The cited evidence does not identify the test host OS; applicability to macOS is inferred from fork descriptor inheritance.

## Repro

Not run here. Bind and listen on a Unix socket, fork a child before closing the parent's listener, then connect before the child closes the inherited descriptor or execs. A connection can succeed even though the parent closed its copy.

## Cause

A fork copies open descriptors into the child; closing only the parent's descriptor does not close the child's copy. Close-on-exec takes effect at exec, leaving a pre-exec interval. The project identifies this interval as the cause of the test flake; the specific descriptor holder was not traced in the cited evidence.

## Workaround

For a stale-socket test, bind a socket and close it without ever calling `listen`; the project changed its fixture this way. For real listeners, account for all inherited copies and coordinate child creation and closure instead of treating parent close as proof that the listener is gone.

## Sources

- [goat-si/goat@720c475ffe](https://github.com/goat-si/goat/commit/720c475ffe6ebf14431e1631d9457bba6a2769a3)
- [goat-si/goat: crates/goat2-host-secrets/src/passkeys.rs](https://github.com/goat-si/goat/blob/720c475ffe6ebf14431e1631d9457bba6a2769a3/crates/goat2-host-secrets/src/passkeys.rs#L2314-L2358)
