---
id: launchd-caches-loaded-plist
title: "Restarting a launchd job can keep an old plist definition"
category: services
os: [macos]
failure: silent
context: [agent, script]
source: first-party
repro: historical
verified_on:
  - "macos not-observed · source review describes the cached definition"
refs:
  - https://github.com/lidge-jun/opencodex/commit/6b62524e72d34e5e425e43ffee80c7c250bdb164
  - https://github.com/lidge-jun/opencodex/blob/6b62524e72d34e5e425e43ffee80c7c250bdb164/src/service.ts#L2760-L2772
ontology:
  affects: [env-macos]
  invokes: [command-launchctl]
  caused_by: [mechanism-launchd-cached-job-definition]
  mitigated_by: [workaround-reload-launchd-definition]
---

# Restarting a launchd job can keep an old plist definition

## Symptom

INFERRED from the source review: changing only a plist environment value and using kickstart -k can restart the job while leaving launchd's loaded environment unchanged. The commit describes the failure; it does not record a live reproduction.

## Repro

Not run: bootstrap a disposable agent, change only an environment variable in its plist, run launchctl kickstart -k for its label and compare the new process environment with the edited plist.

## Cause

INFERRED: kickstart restarts the manager's registered definition rather than rereading the edited plist. Comparing only executable arguments would miss an environment-only change.

## Workaround

For changed plist bytes, boot out the registration and bootstrap the updated plist in the correct domain. Wait for the old registration to drain and verify the new service; preserve a rollback path.
