---
title: "macOS kills a program as malware when its file is replaced or moved right after it was started"
description: "permissions landmine — misleading-error (macos)"
sidebar:
  label: "syspolicyd kills binary replaced after exec"
---

<p class="case-eyebrow">permissions · case</p>

<div class="case-badges"><span class="badge badge-os">macos</span><span class="badge badge-failure-misleading-error">misleading-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#syspolicyd-first-exec-check">syspolicyd-first-exec-check</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 27.0 · goat-si/goat#4135</span></div><div class="row"><span class="k">Affects</span><span class="v">macos</span></div><div class="row"><span class="k">Fails as</span><span class="v">MALWARE REJECTION KILL</span></div><div class="row"><span class="k">Mechanism</span><span class="v">syspolicyd first exec check</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">stage then rename before exec</span></span></div></div>

## Symptom

An updater swaps a helper binary while something starts it. The freshly started process dies
immediately, and the system log says syspolicyd was "Terminating process due to Malware
rejection". The binary is correctly signed and notarized, so the message sends you looking for a
signing problem that does not exist.

## Repro

Measured on macOS 27.0: start a signed binary, and within about 0.3 s of the exec replace or move
its file (a rename-over of another build, or a move of its folder). The process is killed with the
malware rejection above. The same replacement a few seconds after the start does not kill it.

## Cause

On a program's first exec syspolicyd assesses the file on disk. If the file has been replaced or
moved before that check reads it, the check fails and the process is terminated as a malware
rejection. The window is short (about 0.3 s measured), so the failure shows up as a race in
updaters and in tests that rebuild a binary while it starts.

## Workaround

- Stage the new binary under a temporary name and move it into place with one rename before
  anything starts it; start programs only after the rename has returned.
- Never replace a file that another process may have just started from. For a running daemon,
  stop it, swap the file, then start it.

## Refs

- <https://github.com/goat-si/goat/pull/4135>
- <https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L8-L25>
- <https://github.com/goat-si/goat/blob/026f8a2d53db1399e8e14e7d77b2fc037d606a1f/docs/design/macos-tcc-external-volumes.md#L45-L57>
