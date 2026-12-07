---
title: "launchctl bootout can race a subsequent bootstrap"
description: "OBSERVED during a live service restart: bootout followed immediately by bootstrap produced “Bootstrap failed: 5: Input/output error” and left the job unregistered. The macOS version was not recorded."
fp: {"id":"launchctl-bootout-bootstrap-race","category":"services","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos version-unrecorded · lidge-ai/ima2-gen@ded86618a9"],"failure":"hard-error","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[{"id":"command-launchctl","label":"launchctl"}],"failsAs":[{"id":"error-launchctl-bootstrap-failed","label":"launchctl bootstrap failed"}],"mechanisms":[{"id":"mechanism-launchd-bootout-asynchronous","label":"launchd bootout asynchronous"}],"fixes":[{"id":"workaround-wait-launchd-bootout","label":"wait launchd bootout"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-ai/ima2-gen/commit/ded86618a90159f30259c9e5bb1365750c08acbd","label":"lidge-ai/ima2-gen@ded86618a9"},{"url":"https://github.com/lidge-ai/ima2-gen/blob/ded86618a90159f30259c9e5bb1365750c08acbd/bin/commands/service.ts#L148-L168","label":"lidge-ai/ima2-gen: bin/commands/service.ts"},{"url":"https://github.com/lidge-jun/opencodex/blob/1b98b686be6e0661a571e1ea25852993cd96eb36/devlog/_plan/260911_hub_single_port/010_launchd_repair.md#L118-L128","label":"lidge-jun/opencodex: devlog/_plan/260911_hub_single_port/010_launchd_repair.md"},{"url":"https://github.com/goat-si/goat/commit/c581deae9e452a37f457c42392bf61ba416e0a89","label":"goat-si/goat@c581deae9e"},{"url":"https://github.com/lidge-jun/opencodex/pull/7200","label":"lidge-jun/opencodex#7200"}],"summary":"OBSERVED during a live service restart: bootout followed immediately by bootstrap produced “Bootstrap failed: 5: Input/output error” and left the job unregistered. The macOS version was not recorded.","fixAnchor":"workaround","src":"cases/macos/services/launchctl-bootout-bootstrap-race.md","related":[]}
---

## Symptom

OBSERVED during a live service restart: bootout followed immediately by bootstrap produced “Bootstrap failed: 5: Input/output error” and left the job unregistered. The macOS version was not recorded.

## Repro

For a disposable GUI-domain agent, boot out its label and immediately bootstrap its plist. Timing matters; the cited run observed failure, but this draft did not rerun it.

## Cause

INFERRED by the source: the old registration can still be draining after bootout returns, so immediate registration can conflict with it. Exit 5 alone is ambiguous: a disabled job can produce the same error.

## Workaround

Poll the correct domain until the old registration disappears, then bootstrap and verify registration. Bound polling and retries, surface failure, and inspect the disabled state rather than assuming every exit 5 is this race.

## Sources

- [lidge-ai/ima2-gen@ded86618a9](https://github.com/lidge-ai/ima2-gen/commit/ded86618a90159f30259c9e5bb1365750c08acbd)
- [lidge-ai/ima2-gen: bin/commands/service.ts](https://github.com/lidge-ai/ima2-gen/blob/ded86618a90159f30259c9e5bb1365750c08acbd/bin/commands/service.ts#L148-L168)
- [lidge-jun/opencodex: devlog/_plan/260911_hub_single_port/010_launchd_repair.md](https://github.com/lidge-jun/opencodex/blob/1b98b686be6e0661a571e1ea25852993cd96eb36/devlog/_plan/260911_hub_single_port/010_launchd_repair.md#L118-L128)
- [goat-si/goat@c581deae9e](https://github.com/goat-si/goat/commit/c581deae9e452a37f457c42392bf61ba416e0a89)
- [lidge-jun/opencodex#7200](https://github.com/lidge-jun/opencodex/pull/7200)
