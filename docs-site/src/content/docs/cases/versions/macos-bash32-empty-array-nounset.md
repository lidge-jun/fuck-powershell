---
title: "Bash 3.2 treats an empty array expansion as unbound under nounset"
description: "OBSERVED: an evidence-upload script crashed on macOS Bash 3.2 when iterating an initialized but empty array with set -u."
fp: {"id":"macos-bash32-empty-array-nounset","category":"versions","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · goat-si/goat#4117"],"failure":"hard-error","context":["ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[],"failsAs":[{"id":"error-shell-unbound-variable","label":"shell unbound variable"}],"mechanisms":[{"id":"mechanism-old-bash-empty-array-nounset","label":"old bash empty array nounset"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/pull/4117","label":"goat-si/goat#4117"},{"url":"https://github.com/goat-si/goat/commit/ed354b8339d80538d5f654e67031089e7cf5766c","label":"goat-si/goat@ed354b8339"},{"url":"https://github.com/goat-si/goat/blob/ed354b8339d80538d5f654e67031089e7cf5766c/scripts/pr-evidence-upload.sh#L1-L4","label":"goat-si/goat: scripts/pr-evidence-upload.sh"},{"url":"https://github.com/goat-si/goat/blob/ed354b8339d80538d5f654e67031089e7cf5766c/scripts/pr-evidence-upload.sh#L50-L60","label":"goat-si/goat: scripts/pr-evidence-upload.sh"}],"summary":"OBSERVED: an evidence-upload script crashed on macOS Bash 3.2 when iterating an initialized but empty array with set -u.","fixAnchor":"workaround","src":"cases/macos/versions/macos-bash32-empty-array-nounset.md","related":[]}
---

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

## Sources

- [goat-si/goat#4117](https://github.com/goat-si/goat/pull/4117)
- [goat-si/goat@ed354b8339](https://github.com/goat-si/goat/commit/ed354b8339d80538d5f654e67031089e7cf5766c)
- [goat-si/goat: scripts/pr-evidence-upload.sh](https://github.com/goat-si/goat/blob/ed354b8339d80538d5f654e67031089e7cf5766c/scripts/pr-evidence-upload.sh#L1-L4)
- [goat-si/goat: scripts/pr-evidence-upload.sh](https://github.com/goat-si/goat/blob/ed354b8339d80538d5f654e67031089e7cf5766c/scripts/pr-evidence-upload.sh#L50-L60)
