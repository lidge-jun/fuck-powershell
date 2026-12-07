---
title: "Creating a Windows file symlink can require a privilege or Developer Mode"
description: "env-paths landmine — hard-error (both)"
sidebar:
  label: "file symlink needs privilege"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">script</span><span class="badge badge-context">ci</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#file-symlink-needs-privilege">file-symlink-needs-privilege</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">EPERM</span></div><div class="row"><span class="k">Mechanism</span><span class="v">file symlink needs privilege</span></div></div>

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

## Refs

- <https://github.com/lidge-jun/opencodex/commit/a6de95a679b5b515bf9ed294ae812001730ac450>
- <https://github.com/lidge-jun/opencodex/blob/a6de95a679b5b515bf9ed294ae812001730ac450/tests/responses-state.test.ts#L58-L78>
- <https://github.com/goat-si/goat/commit/086348793ea0ea8f6c79bfd349642a8f6a16c671>
- <https://github.com/goat-si/goat/blob/086348793ea0ea8f6c79bfd349642a8f6a16c671/crates/goat2-engine-acp/src/agents/antigravity_user_files.rs#L147-L150>
- <https://github.com/lidge-jun/opencodex/commit/c3882214f48fb99a53ed10644ef3756ac688f893>
- <https://github.com/lidge-jun/opencodex/commit/cac1192506a4d2e3a1aafe0a7764ab8d65789abc>
- <https://github.com/lidge-jun/opencodex/commit/51857c9f0363d87b0a12360ffc03091517325e06>
