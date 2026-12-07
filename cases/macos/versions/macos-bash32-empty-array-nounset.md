---
id: macos-bash32-empty-array-nounset
title: "Bash 3.2 treats an empty array expansion as unbound under nounset"
category: versions
os: [macos]
failure: hard-error
context: [ci, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat#4117"
refs:
  - https://github.com/goat-si/goat/pull/4117
  - https://github.com/goat-si/goat/commit/ed354b8339d80538d5f654e67031089e7cf5766c
  - https://github.com/goat-si/goat/blob/ed354b8339d80538d5f654e67031089e7cf5766c/scripts/pr-evidence-upload.sh#L1-L4
  - https://github.com/goat-si/goat/blob/ed354b8339d80538d5f654e67031089e7cf5766c/scripts/pr-evidence-upload.sh#L50-L60
ontology:
  affects: [env-macos]
  manifests_as: [error-shell-unbound-variable]
  caused_by: [mechanism-old-bash-empty-array-nounset]
---

# Bash 3.2 treats an empty array expansion as unbound under nounset

## Symptom

OBSERVED: an evidence-upload script crashed on macOS Bash 3.2 when iterating an initialized but empty array with `set -u`.

## Repro

```bash
# /bin/bash 3.2; illustrative, not run for this draft.
set -u
items=()
printf '%s\n' "${items[@]}"
```

## Cause

Before Bash 4.4, expanding an empty array with nounset can be treated as expanding an unbound variable. An initialized array is therefore not sufficient protection.

## Workaround

The fix uses `${items[@]+"${items[@]}"}` for expansions that may be empty, preserving individual elements when present. Test both empty and populated arrays under the actual supported Bash versions.
