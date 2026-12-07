---
title: "Restarting a launchd job can keep an old plist definition"
description: "INFERRED from the source review: changing only a plist environment value and using kickstart -k can restart the job while leaving launchd's loaded environment unchanged. The commit describes the failure; it does not…"
fp: {"id":"launchd-caches-loaded-plist","category":"services","os":["macos"],"versions":null,"applies":{},"appliesSummary":"macos","verifiedOn":["macos not-observed · source review describes the cached definition"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"historical","affects":[{"id":"env-macos","label":"macos"}],"invokes":[{"id":"command-launchctl","label":"launchctl"}],"failsAs":[],"mechanisms":[{"id":"mechanism-launchd-cached-job-definition","label":"launchd cached job definition"}],"fixes":[{"id":"workaround-reload-launchd-definition","label":"reload launchd definition"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/6b62524e72d34e5e425e43ffee80c7c250bdb164","label":"lidge-jun/opencodex@6b62524e72"},{"url":"https://github.com/lidge-jun/opencodex/blob/6b62524e72d34e5e425e43ffee80c7c250bdb164/src/service.ts#L2760-L2772","label":"lidge-jun/opencodex: src/service.ts"}],"summary":"INFERRED from the source review: changing only a plist environment value and using kickstart -k can restart the job while leaving launchd's loaded environment unchanged. The commit describes the failure; it does not…","fixAnchor":"workaround","src":"cases/macos/services/launchd-caches-loaded-plist.md","related":[]}
---

## Symptom

INFERRED from the source review: changing only a plist environment value and using kickstart -k can restart the job while leaving launchd's loaded environment unchanged. The commit describes the failure; it does not record a live reproduction.

## Repro

Not run: bootstrap a disposable agent, change only an environment variable in its plist, run launchctl kickstart -k for its label and compare the new process environment with the edited plist.

## Cause

INFERRED: kickstart restarts the manager's registered definition rather than rereading the edited plist. Comparing only executable arguments would miss an environment-only change.

## Workaround

For changed plist bytes, boot out the registration and bootstrap the updated plist in the correct domain. Wait for the old registration to drain and verify the new service; preserve a rollback path.

## Sources

- [lidge-jun/opencodex@6b62524e72](https://github.com/lidge-jun/opencodex/commit/6b62524e72d34e5e425e43ffee80c7c250bdb164)
- [lidge-jun/opencodex: src/service.ts](https://github.com/lidge-jun/opencodex/blob/6b62524e72d34e5e425e43ffee80c7c250bdb164/src/service.ts#L2760-L2772)
