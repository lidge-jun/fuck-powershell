---
id: macos-bash32-xtracefd-unsupported
title: "Bash 3.2 sends xtrace to stderr instead of BASH_XTRACEFD"
category: versions
os: [macos]
failure: hard-error
context: [ci, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat#3363"
refs:
  - https://github.com/goat-si/goat/issues/3363
  - https://github.com/goat-si/goat/commit/6c3f046c0046dfbfe1b02f4befbf2ac30272dde3
  - https://github.com/goat-si/goat/blob/6c3f046c0046dfbfe1b02f4befbf2ac30272dde3/packages/ssh/src/runtimeFactsScripts.test.ts#L445-L450
ontology:
  affects: [env-macos]
  manifests_as: [error-assertion-mismatch]
  caused_by: [mechanism-old-bash-missing-xtracefd]
---

# Bash 3.2 sends xtrace to stderr instead of BASH_XTRACEFD

## Symptom

OBSERVED on macOS system Bash 3.2.57: a test expected one trace line but got zero; the trace file was empty and xtrace appeared on stderr.

## Repro

```bash
# Run under /bin/bash 3.2; illustrative, not run for this draft.
exec 9>trace.log
BASH_XTRACEFD=9
set -x
: test
set +x
```

## Cause

BASH_XTRACEFD support arrived in Bash 4.1. In 3.2 the assignment does not redirect tracing, so an assertion that counts lines on fd 9 reads an empty file.

## Workaround

The cited test redirects stderr to the trace file instead. This also captures other stderr, so isolate the traced command or filter the output. Alternatively use a compatible newer Bash and select it explicitly.
