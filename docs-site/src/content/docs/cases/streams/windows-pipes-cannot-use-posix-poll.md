---
title: "Windows stdout pipes do not support POSIX poll"
description: "streams landmine — silent (both)"
sidebar:
  label: "windows pipes cannot use posix poll"
---

<p class="case-eyebrow">streams · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#windows-pipe-not-posix-poll">windows-pipe-not-posix-poll</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, win32 api, rust</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">windows pipe not posix poll</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">bounded pipe writer</span></span></div></div>

## Symptom

OBSERVED: a GOAT source comment says Windows stdout pipes cannot be poll()ed; its implementation uses a bounded queue and a writer thread. It records no failed poll call or error string.

## Repro

INFERRED probe, not run: on Windows with Python installed run python -c "import select; print(hasattr(select, 'poll'))" and compare with a Unix Python build. A missing poll prevents that POSIX readiness implementation from running unchanged. This probes Python API availability, not the behavior of a native pipe handle.

## Cause

INFERRED: Windows pipe handles are not POSIX pollable file descriptors. Socket readiness APIs cannot be assumed to accept anonymous pipe handles.

## Workaround

Use a bounded queue feeding a dedicated writer thread and track deadlines and errors as in the cited source. A deadline does not itself cancel an in-progress blocking write; arrange explicit shutdown and resource ownership.

## Verification note

No Windows reproduction was run. The source is a platform comment, not a captured failed poll call; the illustrative Python probe was not verified. Windows and PowerShell versions were not recorded.

## Refs

- <https://github.com/goat-si/goat/commit/d7dcc1e1ca4c5419950aaeae06abe37491fcd8a5>
- <https://github.com/goat-si/goat/blob/d7dcc1e1ca4c5419950aaeae06abe37491fcd8a5/crates/goat2-screen-cell/src/protocol.rs#L69-L93>
