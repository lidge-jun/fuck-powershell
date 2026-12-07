---
id: dash-printf-backslash-double-quote
title: "A printf format that escapes double quotes produces invalid JSON under dash"
category: parsing
os: [linux]
failure: silent
context: [agent, script]
source: first-party
repro: historical
verified_on:
  - "linux not-observed · commit describes behavior without a recorded failing run; goat-si/goat@7f60b6c686"
refs:
  - https://github.com/goat-si/goat/commit/7f60b6c686c20cb41fab2eb9886d44b2e56a0c47
  - https://github.com/goat-si/goat/blob/7f60b6c686c20cb41fab2eb9886d44b2e56a0c47/packages/ssh/src/tunnel.ts#L1265-L1277
ontology:
  affects: [env-linux]
  caused_by: [mechanism-dash-printf-backslash-double-quote]
---

# A printf format that escapes double quotes produces invalid JSON under dash

## Symptom

INFERRED from the commit: remote launch output containing refresh fields can be unparseable on Linux remotes using dash. The commit reports a passing dash suite after the fix but no specific failing run.

## Repro

Not run here: in dash, compare `printf '%s\n' '\"'` with `printf '\"\n'` and the same format under bash. Inspect the bytes and use literal double quotes in the format.

## Cause

As described in the commit, single-quoted shell strings pass the backslash to printf. Dash retains this unsupported escape in the format, while Bash drops it; the stray backslash makes the generated JSON invalid.

## Workaround

The fix puts literal double quotes in the single-quoted format and exercises fixtures under dash.
