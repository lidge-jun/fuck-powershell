---
title: "A LaunchAgent can stop before its own request finishes cleanup"
description: "OBSERVED on macOS Apple Silicon: stopping a launchd-managed proxy through its own dashboard stopped the service but left routing configuration pointing at the now-unavailable proxy. Its log later reported an unclean…"
fp: {"id":"launchd-unload-terminates-own-handler","category":"services","os":["macos"],"versions":null,"applies":{"arch":["arm64"]},"appliesSummary":"macos · arch arm64","verifiedOn":["macos arm64 version-unrecorded · lidge-jun/opencodex#4023"],"failure":"silent","context":["agent","interactive"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"}],"invokes":[{"id":"command-launchctl","label":"launchctl"}],"failsAs":[],"mechanisms":[{"id":"mechanism-launchd-self-unload","label":"launchd self unload"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/issues/4023","label":"lidge-jun/opencodex#4023"}],"summary":"OBSERVED on macOS Apple Silicon: stopping a launchd-managed proxy through its own dashboard stopped the service but left routing configuration pointing at the now-unavailable proxy. Its log later reported an unclean…","fixAnchor":"workaround","src":"cases/macos/services/launchd-unload-terminates-own-handler.md","related":[]}
---

## Symptom

OBSERVED on macOS Apple Silicon: stopping a launchd-managed proxy through its own dashboard stopped the service but left routing configuration pointing at the now-unavailable proxy. Its log later reported an unclean shutdown. The issue reports no successful restore message for the stop.

## Repro

Not rerun here: install a disposable LaunchAgent whose request handler invokes `launchctl unload` on its own job before restoring a test setting. Trigger that handler and inspect the setting after the process stops. The cited report reproduces this using a proxy dashboard; the minimal variant is illustrative.

## Cause

INFERRED from the reported source ordering: the handler synchronously unloads the job that owns it, and launchd can terminate that process before the handler reaches its subsequent teardown. The report observes incomplete cleanup but does not directly trace the terminating signal.

## Workaround

Complete and verify essential cleanup before stopping the job, or delegate the complete operation to a separately managed process that survives the unload. The issue proposes these approaches; it does not report a verified fix.

## Sources

- [lidge-jun/opencodex#4023](https://github.com/lidge-jun/opencodex/issues/4023)
