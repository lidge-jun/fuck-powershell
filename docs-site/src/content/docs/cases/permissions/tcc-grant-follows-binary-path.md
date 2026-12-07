---
title: "a macOS privacy grant belongs to the binary's path, so an update that renames the folder prompts again and blocks"
description: "permissions landmine — hard-error (macos)"
sidebar:
  label: "tcc grant follows binary PATH"
---

<p class="case-eyebrow">permissions · case</p>

<div class="case-badges"><span class="badge badge-os">macos</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#tcc-path-identity">tcc-path-identity</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 27.0 · goat-si/goat#4135</span></div><div class="row"><span class="k">Affects</span><span class="v">macos</span></div><div class="row"><span class="k">Fails as</span><span class="v">TCC PROMPT HANG, EPERM</span></div><div class="row"><span class="k">Mechanism</span><span class="v">tcc path identity</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">stable binary path</span></span></div></div>

## Symptom

After an update, a background helper that reads folders on an external SSD hangs: every
`open()` on that volume blocks until someone clicks Allow on a privacy prompt. With nobody at
the screen it blocks for as long as nobody comes (OBSERVED: about 100 minutes on GOAT 2's
nightly.20261207.2 update). A helper whose file was deleted by the update instead fails at once
with EPERM, and tccd logs "Failed to create Attribution Chain from message" in bursts.

## Repro

Measured on macOS 27.0 with a Developer ID signed command-line binary started as its own
responsible process, while `log stream --predicate 'subsystem == "com.apple.TCC"'` shows tccd's
"Handling access request ... binary_path=..." lines and verdicts:

1. Grant Files & Folders > Removable Volumes to the binary at path P and read a file on the
   external volume. Build another binary with the same signing identifier and team, put it at P:
   still allowed (no prompt).
2. Start the binary from P, rename its folder (P becomes Q) while it runs, then read the volume:
   tccd judges Q, has no grant for it, prompts, and `open()` blocks.
3. Start it from P, replace P in place with one rename-over of another build of the same
   identity: allowed.
4. Start it from P, delete P: `proc_pidpath` fails and every request is denied at once (EPERM),
   no prompt.

## Cause

For a command-line program TCC records a grant as its path plus its code-signing designated
requirement, not its bytes. A running program is judged at its current path, so an updater
that renames the version folder gives every running helper a new identity with no grant, and
one that deletes the old folder leaves a program TCC cannot attribute at all. For an external
disk sandboxd asks Full Disk Access first and then Removable Volumes; the prompt a person sees is
the Removable Volumes one.

## Workaround

- Run long-lived helpers from a stable path that updates do not rename or delete, and refresh
  that file with one rename-over of a build signed with the same identity. The grant survives
  (step 1 and 3).
- Do not move or delete the folder a running helper was started from; stop the helper first, or
  leave the old folder until it exits.
- When a prompt is expected, name the setting it actually asks for (Files & Folders > Removable
  Volumes or Network Volumes). Pointing people at Full Disk Access grants far more and still
  breaks at the next path change.

## Refs

- <https://github.com/goat-si/goat/pull/4135>
- <https://github.com/goat-si/goat/commit/026f8a2d53db1399e8e14e7d77b2fc037d606a1f>
- <https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L8-L25>
- <https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L33-L43>
- <https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L45-L61>
