---
id: launchd-unload-terminates-own-handler
title: "A LaunchAgent can stop before its own request finishes cleanup"
category: services
os: [macos]
applies:
  arch: [arm64]
failure: silent
context: [agent, interactive]
source: first-party
repro: verified
verified_on:
  - "macos arm64 version-unrecorded · lidge-jun/opencodex#4023"
refs:
  - https://github.com/lidge-jun/opencodex/issues/4023
ontology:
  affects: [env-macos]
  invokes: [command-launchctl]
  caused_by: [mechanism-launchd-self-unload]
---

# A LaunchAgent can stop before its own request finishes cleanup

## Symptom

OBSERVED on macOS Apple Silicon: stopping a launchd-managed proxy through its own dashboard stopped the service but left routing configuration pointing at the now-unavailable proxy. Its log later reported an unclean shutdown. The issue reports no successful restore message for the stop.

## Repro

Not rerun here: install a disposable LaunchAgent whose request handler invokes `launchctl unload` on its own job before restoring a test setting. Trigger that handler and inspect the setting after the process stops. The cited report reproduces this using a proxy dashboard; the minimal variant is illustrative.

## Cause

INFERRED from the reported source ordering: the handler synchronously unloads the job that owns it, and launchd can terminate that process before the handler reaches its subsequent teardown. The report observes incomplete cleanup but does not directly trace the terminating signal.

## Workaround

Complete and verify essential cleanup before stopping the job, or delegate the complete operation to a separately managed process that survives the unload. The issue proposes these approaches; it does not report a verified fix.
