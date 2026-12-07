---
title: "container root can lack permission to create a bind mount"
description: "INFERRED from the commit description: the paperthin commit describes an ubuntu-slim container runner that grants sudo but lacks the capability to mount; its test probes an actual bind mount rather than testing sudo…"
fp: {"id":"container-root-without-mount-capability","category":"permissions","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux not-observed · commit describes a container capability limitation, without a recorded failing run"],"failure":"hard-error","context":["ci","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-mount-permission-denied","label":"mount permission denied"}],"mechanisms":[{"id":"mechanism-container-missing-mount-capability","label":"container missing mount capability"}],"fixes":[{"id":"workaround-probe-bind-mount","label":"probe bind mount"}],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/paperthin/commit/3bc72ef7472df7c6eefc92c97d271f04c60111d8","label":"LilMGenius/paperthin@3bc72ef747"},{"url":"https://github.com/LilMGenius/paperthin/blob/3bc72ef7472df7c6eefc92c97d271f04c60111d8/skills/breadth/ssotize-local/scripts/identity.test.mjs#L260-L272","label":"LilMGenius/paperthin: skills/breadth/ssotize-local/scripts/identity.test.mjs"}],"summary":"INFERRED from the commit description: the paperthin commit describes an ubuntu-slim container runner that grants sudo but lacks the capability to mount; its test probes an actual bind mount rather than testing sudo…","fixAnchor":"workaround","src":"cases/linux/permissions/container-root-without-mount-capability.md","related":[]}
---

## Symptom

INFERRED from the commit description: the paperthin commit describes an ubuntu-slim container runner that grants sudo but lacks the capability to mount; its test probes an actual bind mount rather than testing sudo alone.

## Repro

Not rerun here. In a Linux container without the required mount privilege, create two scratch directories and attempt `sudo mount --bind SOURCE TARGET`. An allowed mount must be unmounted afterwards. Container policies differ, so root or sudo alone does not determine the outcome.

## Cause

INFERRED: Linux checks mount privileges and namespace/container policy in addition to the process user ID. Root inside a constrained container can lack the relevant capability.

## Workaround

Probe the actual operation in disposable directories and unmount successful probes. Skip or report the unavailable operation when it fails; where mounts are required, use an appropriately configured environment controlled by the operator.

## Sources

- [LilMGenius/paperthin@3bc72ef747](https://github.com/LilMGenius/paperthin/commit/3bc72ef7472df7c6eefc92c97d271f04c60111d8)
- [LilMGenius/paperthin: skills/breadth/ssotize-local/scripts/identity.test.mjs](https://github.com/LilMGenius/paperthin/blob/3bc72ef7472df7c6eefc92c97d271f04c60111d8/skills/breadth/ssotize-local/scripts/identity.test.mjs#L260-L272)
