---
id: launchctl-bootout-bootstrap-race
title: "launchctl bootout can race a subsequent bootstrap"
category: services
os: [macos]
failure: hard-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · lidge-ai/ima2-gen@ded86618a9"
refs:
  - https://github.com/lidge-ai/ima2-gen/commit/ded86618a90159f30259c9e5bb1365750c08acbd
  - https://github.com/lidge-ai/ima2-gen/blob/ded86618a90159f30259c9e5bb1365750c08acbd/bin/commands/service.ts#L148-L168
  - https://github.com/lidge-jun/opencodex/blob/1b98b686be6e0661a571e1ea25852993cd96eb36/devlog/_plan/260911_hub_single_port/010_launchd_repair.md#L118-L128
  - https://github.com/goat-si/goat/commit/c581deae9e452a37f457c42392bf61ba416e0a89
  - https://github.com/lidge-jun/opencodex/pull/7200
ontology:
  affects: [env-macos]
  invokes: [command-launchctl]
  manifests_as: [error-launchctl-bootstrap-failed]
  caused_by: [mechanism-launchd-bootout-asynchronous]
  mitigated_by: [workaround-wait-launchd-bootout]
---

# launchctl bootout can race a subsequent bootstrap

## Symptom

OBSERVED during a live service restart: bootout followed immediately by bootstrap produced “Bootstrap failed: 5: Input/output error” and left the job unregistered. The macOS version was not recorded.

## Repro

For a disposable GUI-domain agent, boot out its label and immediately bootstrap its plist. Timing matters; the cited run observed failure, but this draft did not rerun it.

## Cause

INFERRED by the source: the old registration can still be draining after bootout returns, so immediate registration can conflict with it. Exit 5 alone is ambiguous: a disabled job can produce the same error.

## Workaround

Poll the correct domain until the old registration disappears, then bootstrap and verify registration. Bound polling and retries, surface failure, and inspect the disabled state rather than assuming every exit 5 is this race.
