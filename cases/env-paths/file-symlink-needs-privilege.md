---
id: file-symlink-needs-privilege
title: "Creating a Windows file symlink can require a privilege or Developer Mode"
category: env-paths
versions: "both"
failure: hard-error
context: [script, ci, agent]
source: first-party
repro: historical
refs:
  - https://github.com/lidge-jun/opencodex/commit/a6de95a679b5b515bf9ed294ae812001730ac450
  - https://github.com/lidge-jun/opencodex/blob/a6de95a679b5b515bf9ed294ae812001730ac450/tests/responses-state.test.ts#L58-L78
  - https://github.com/goat-si/goat/commit/086348793ea0ea8f6c79bfd349642a8f6a16c671
  - https://github.com/goat-si/goat/blob/086348793ea0ea8f6c79bfd349642a8f6a16c671/crates/goat2-engine-acp/src/agents/antigravity_user_files.rs#L147-L150
  - https://github.com/lidge-jun/opencodex/commit/c3882214f48fb99a53ed10644ef3756ac688f893
  - https://github.com/lidge-jun/opencodex/commit/cac1192506a4d2e3a1aafe0a7764ab8d65789abc
  - https://github.com/lidge-jun/opencodex/commit/51857c9f0363d87b0a12360ffc03091517325e06
ontology:
  affects: [env-windows, runtime-node]
  manifests_as: [error-eperm]
  caused_by: [mechanism-file-symlink-needs-privilege]
---

# Creating a Windows file symlink can require a privilege or Developer Mode

## Symptom

OBSERVED: the commit says four fixture cases failed before their assertions because creating a file symlink needs Developer Mode or administrative privilege on that host. The test probes `EPERM` and skips explicitly.

## Repro

On Windows under a standard account without Developer Mode or symbolic-link privilege, in an empty temporary directory, run Node `require('node:fs').symlinkSync('target.txt', 'link.txt', 'file')`. On an account allowed to create links, the same call can succeed. This standalone reproduction has not been independently run here.

## Cause

Windows restricts symbolic-link creation based on privilege and configuration; support cannot be inferred merely from the filesystem.

## Workaround

Probe the capability and report or handle denial explicitly. Enable the relevant capability when appropriate; do not treat a skipped link test as a successful test of link behavior.

GOAT's profile preparation copies user rule files on Windows; its source comments that links need elevation. It refreshes those copies on launch and preserves files the profile owns or has edited. Copying is an option when live link semantics are not required; this source does not record an actual privilege failure.

## Verification note

The behavior is reported in the cited commit and its tests or comments; the Repro above has not been run on Windows for this case.
