---
title: "Prepending text can move a UTF-8 BOM into a config document"
description: "encoding landmine — hard-error (windows · macos)"
sidebar:
  label: "prepended text displaces UTF-8 BOM"
---

<p class="case-eyebrow">encoding · case</p>

<div class="case-badges"><span class="badge badge-os">windows</span><span class="badge badge-os">macos</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#bom-displaced-by-prepend">bom-displaced-by-prepend</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">windows · macos</span></div><div class="row"><span class="k">Seen on</span><span class="v">macos 26.6.2 arm64 · first-party probe 2026-12-07</span></div><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">PARSERERROR</span></div><div class="row"><span class="k">Mechanism</span><span class="v">bom displaced by prepend</span></div></div>

## Symptom

OBSERVED: the source says generated lines moved a TOML BOM to byte 58 and the next parse failed with `Expected a key but found (0xEF)` after a write reported success. The commit does not establish that this occurred on Windows.

OBSERVED: On macOS 26.6.2 arm64, Bun rejected the same inserted U+FEFF with `SyntaxError TOML Parse error: Expected a key but found (0xEF)`.

## Repro

With Bun installed, compare `Bun.TOML.parse('a = 1\n' + '\uFEFF' + 'b = 2\n')` with a parse of an otherwise equivalent BOM-free document. A Windows editor can supply an initial BOM. Parser-specific behavior should be checked against the actual target parser.

## Cause

A line editor inserting at index zero treats the leading U+FEFF as part of the first line instead of a document prefix. After insertion it is inside the TOML syntax.

## Workaround

Detach a single leading BOM before editing and restore it at the beginning, or deliberately emit BOM-free UTF-8 when supported. Parse the resulting document with the target parser before accepting the write.

## Verification note

The cited evidence does not establish an observed failure on Windows or Windows CI. The standalone reproduction is a mechanism sketch and has not been run on Windows in this lane.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/583f5a2717277902e478fac68ae3d5489f2e0b6c>
- <https://github.com/lidge-jun/opencodex/blob/583f5a2717277902e478fac68ae3d5489f2e0b6c/src/codex/prompt-layers.ts#L538-L553>
