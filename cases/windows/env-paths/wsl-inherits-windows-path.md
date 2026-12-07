---
id: wsl-inherits-windows-path
title: "WSL can find Windows launchers through inherited PATH entries"
category: env-paths
versions: "both"
failure: silent
context: [script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/18cf8435f7af5e0d2f0970eebefa8bd1ef429c3a
  - https://github.com/lidge-jun/opencodex/blob/18cf8435f7af5e0d2f0970eebefa8bd1ef429c3a/src/codex/shim.ts#L101-L130
  - https://learn.microsoft.com/en-us/windows/wsl/wsl-config
ontology:
  affects: [env-windows]
  caused_by: [mechanism-wsl-appended-windows-path]
---

# WSL can find Windows launchers through inherited PATH entries

## Symptom

OBSERVED: the source adds a diagnostic refusing to shim a Windows launcher from WSL because a WSL shim would break Windows invocations. This is a preventive diagnostic, not a recorded production failure.

## Repro

With WSL Windows PATH interop enabled, add a directory containing a recognizable executable to Windows PATH, open a new WSL session, and use `command -v` for that executable. Compare the result with a Linux installation. Inherited entries are typically appended, so PATH order and actual files matter.

## Cause

The shared Windows filesystem exposes the same launcher to both environments. INFERRED: a tool that discovers and rewrites that file with Linux-only paths can damage Windows invocations.

## Workaround

Identify the actual launcher and its filesystem before modifying it. Install or select a Linux-side tool in WSL, or perform Windows-side changes from Windows; WSL configuration can also disable PATH appending.

## Verification note

The cited evidence does not establish an observed failure on Windows or Windows CI. The standalone reproduction is a mechanism sketch and has not been run on Windows in this lane.
