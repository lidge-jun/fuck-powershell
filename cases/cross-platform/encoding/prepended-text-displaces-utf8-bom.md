---
id: prepended-text-displaces-utf8-bom
title: "Prepending text can move a UTF-8 BOM into a config document"
category: encoding
os: [windows, macos]
versions: "both"
failure: hard-error
context: [script, agent]
source: first-party
repro: historical
verified_on:
  - "macos 26.6.2 arm64 · first-party probe 2026-12-07"
refs:
  - https://github.com/lidge-jun/opencodex/commit/583f5a2717277902e478fac68ae3d5489f2e0b6c
  - https://github.com/lidge-jun/opencodex/blob/583f5a2717277902e478fac68ae3d5489f2e0b6c/src/codex/prompt-layers.ts#L538-L553
ontology:
  affects: [env-windows]
  manifests_as: [error-parsererror]
  caused_by: [mechanism-bom-displaced-by-prepend]
---

# Prepending text can move a UTF-8 BOM into a config document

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
