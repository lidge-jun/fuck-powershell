---
title: "A printf format that escapes double quotes produces invalid JSON under dash"
description: "INFERRED from the commit: remote launch output containing refresh fields can be unparseable on Linux remotes using dash. The commit reports a passing dash suite after the fix but no specific failing run."
fp: {"id":"dash-printf-backslash-double-quote","category":"parsing","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux not-observed · commit describes behavior without a recorded failing run; goat-si/goat@7f60b6c686"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-dash-printf-backslash-double-quote","label":"dash printf backslash double quote"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/7f60b6c686c20cb41fab2eb9886d44b2e56a0c47","label":"goat-si/goat@7f60b6c686"},{"url":"https://github.com/goat-si/goat/blob/7f60b6c686c20cb41fab2eb9886d44b2e56a0c47/packages/ssh/src/tunnel.ts#L1265-L1277","label":"goat-si/goat: packages/ssh/src/tunnel.ts"}],"summary":"INFERRED from the commit: remote launch output containing refresh fields can be unparseable on Linux remotes using dash. The commit reports a passing dash suite after the fix but no specific failing run.","fixAnchor":"workaround","src":"cases/linux/parsing/dash-printf-backslash-double-quote.md","related":[]}
---

## Symptom

INFERRED from the commit: remote launch output containing refresh fields can be unparseable on Linux remotes using dash. The commit reports a passing dash suite after the fix but no specific failing run.

## Repro

Not run here: in dash, compare `printf '%s\n' '\"'` with `printf '\"\n'` and the same format under bash. Inspect the bytes and use literal double quotes in the format.

## Cause

As described in the commit, single-quoted shell strings pass the backslash to printf. Dash retains this unsupported escape in the format, while Bash drops it; the stray backslash makes the generated JSON invalid.

## Workaround

The fix puts literal double quotes in the single-quoted format and exercises fixtures under dash.

## Sources

- [goat-si/goat@7f60b6c686](https://github.com/goat-si/goat/commit/7f60b6c686c20cb41fab2eb9886d44b2e56a0c47)
- [goat-si/goat: packages/ssh/src/tunnel.ts](https://github.com/goat-si/goat/blob/7f60b6c686c20cb41fab2eb9886d44b2e56a0c47/packages/ssh/src/tunnel.ts#L1265-L1277)
