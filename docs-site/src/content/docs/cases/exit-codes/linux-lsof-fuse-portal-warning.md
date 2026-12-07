---
title: "lsof can warn about a FUSE portal and still succeed"
description: "OBSERVED on a Linux host: lsof warned that it could not stat another user's fuse.portal mount and that output might be incomplete, yet returned exit 0. A caller treating any stderr as a failed scan refused worktree…"
fp: {"id":"linux-lsof-fuse-portal-warning","category":"exit-codes","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux version-unrecorded · goat-si/goat@2758a8a6f7"],"failure":"misleading-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[{"id":"command-lsof","label":"lsof"}],"failsAs":[{"id":"error-scan-incomplete-refusal","label":"scan incomplete refusal"}],"mechanisms":[{"id":"mechanism-lsof-portal-warning","label":"lsof portal warning"}],"fixes":[{"id":"workaround-classify-lsof-warnings","label":"classify lsof warnings"}],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/2758a8a6f778e878e64947c926d17b68dbe4316c","label":"goat-si/goat@2758a8a6f7"},{"url":"https://github.com/goat-si/goat/blob/2758a8a6f778e878e64947c926d17b68dbe4316c/crates/goat2-host/src/worktree/handles.rs#L28-L40","label":"goat-si/goat: crates/goat2-host/src/worktree/handles.rs"}],"summary":"OBSERVED on a Linux host: lsof warned that it could not stat another user's fuse.portal mount and that output might be incomplete, yet returned exit 0. A caller treating any stderr as a failed scan refused worktree…","fixAnchor":"workaround","src":"cases/linux/exit-codes/linux-lsof-fuse-portal-warning.md","related":[]}
---

## Symptom

OBSERVED on a Linux host: `lsof` warned that it could not stat another user's `fuse.portal` mount and that output might be incomplete, yet returned exit 0. A caller treating any stderr as a failed scan refused worktree removal.

## Repro

Not run here; it requires a host with a similarly inaccessible portal mount:

```sh
lsof -n -u "$(id -u)" -F pn > /tmp/lsof-output
status=$?
printf 'lsof exit status: %s\n' "$status"
```

Inspect stderr separately and verify which mount was inaccessible. A warning about the target's own files can matter.

## Cause

`lsof` emits diagnostics on stderr even when its selected user scan returns success. The warning's scope and the command's exit status carry different information; stderr being nonempty alone does not classify the scan.

## Workaround

The cited caller uses `-w` to suppress warnings and classifies exit status and output for its user-scoped scan. Apply this only when unrelated portal warnings are understood; do not treat every successful status as proof that all relevant mounts were inspected, or hide other failures.

## Sources

- [goat-si/goat@2758a8a6f7](https://github.com/goat-si/goat/commit/2758a8a6f778e878e64947c926d17b68dbe4316c)
- [goat-si/goat: crates/goat2-host/src/worktree/handles.rs](https://github.com/goat-si/goat/blob/2758a8a6f778e878e64947c926d17b68dbe4316c/crates/goat2-host/src/worktree/handles.rs#L28-L40)
