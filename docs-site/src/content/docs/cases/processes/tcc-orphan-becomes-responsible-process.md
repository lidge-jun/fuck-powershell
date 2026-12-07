---
title: "a macOS child whose parent exits loses the parent's privacy grants and prompts or is denied on its own"
description: "processes landmine — hard-error (macos)"
sidebar:
  label: "tcc orphan becomes responsible process"
---

<p class="case-eyebrow">processes · case</p>

<div class="case-badges"><span class="badge badge-os">macos</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#tcc-responsible-process">tcc-responsible-process</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 27.0 · goat-si/goat#4135</span></div><div class="row"><span class="k">Affects</span><span class="v">macos</span></div><div class="row"><span class="k">Fails as</span><span class="v">TCC PROMPT HANG, EPERM</span></div><div class="row"><span class="k">Mechanism</span><span class="v">tcc responsible process</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">keep responsible parent alive</span></span></div></div>

## Symptom

A host process holds a privacy grant (for example Removable Volumes) and starts shells, git or
other tools that read the protected folder. While the host runs, the children work. When the
host stops or restarts and a child keeps running, that child's next access to the same folder
either fails at once (a system tool such as `/usr/bin/git`) or raises a new prompt in the child's
own name and blocks.

## Repro

Measured on macOS 27.0 with tccd's log open (`log stream --predicate 'subsystem == "com.apple.TCC"'`):

1. A granted parent starts a child that sleeps, then reads a file on the external volume.
2. Control: the parent stays alive; the read is attributed to the parent and allowed.
3. The parent exits before the read: the child is now its own responsible process. An Apple
   platform binary is denied immediately ("Platform binary prompting is Deny"); any other binary
   prompts and the read blocks.

## Cause

TCC attributes each request to the responsible process, normally the app or launchd job that
started the chain, and checks that process's grant. When the responsible process exits, a
surviving child becomes responsible for itself and is judged by its own binary, which has no
grant. Daemons that are handed to launchd, or started with responsibility disclaimed, are their
own responsible process from the start.

## Workaround

- Keep the process that holds the grant alive while its children touch protected locations,
  and stop children before (or together with) the parent.
- A child that must outlive its parent (a terminal server, a daemon) needs its own stable
  identity and its own one-time grant: start it deliberately as its own responsible process from
  a stable path (see tcc-grant-follows-binary-path).
- Treat an immediate EPERM from a system tool after a parent restart as this case, not as a
  file permission problem.

## Refs

- <https://github.com/goat-si/goat/pull/4135>
- <https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L8-L25>
- <https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L33-L43>
- <https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L98-L100>
