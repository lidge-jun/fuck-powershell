---
id: pipefail-early-reader-sigpipe
title: "An early pipeline reader can make a successful probe fail under pipefail"
category: exit-codes
os: [linux]
failure: hard-error
context: [ci, script]
source: first-party
repro: verified
verified_on:
  - "linux ubuntu 22.04 x64 · goat-si/goat@94455fd596"
refs:
  - https://github.com/goat-si/goat/commit/94455fd596840a9190a9f127567c88baeae903ab
  - https://github.com/goat-si/goat/blob/94455fd596840a9190a9f127567c88baeae903ab/.github/workflows/goat2-release.yml#L983-L994
ontology:
  affects: [env-linux]
  manifests_as: [error-sigpipe-pipeline]
  caused_by: [mechanism-pipefail-early-reader]
---

# An early pipeline reader can make a successful probe fail under pipefail

## Symptom

OBSERVED: a release smoke test running Ubuntu 22.04 on x64 reported exit 141 twice from `ldd --version | head -n 1`; the commit reports 199 failures in 200 trials of the old form on another host. The first line can be printed even while the pipeline fails.

## Repro

```bash
# Timing and output size affect whether it fails; not run for this draft.
set -o pipefail
ldd --version | head -n 1
```

## Cause

If `head` closes its end before the producer finishes writing, the producer can receive SIGPIPE. With pipefail the producer's nonzero status makes the whole pipeline fail, even though the reader got its line.

## Workaround

The release workflow uses `ldd --version | sed -n 1p`, which prints the first line while consuming the rest. For finite output this avoids an early close; do not use it for an unbounded producer. For file search, `find ... -print -quit` avoids a separate early reader.
