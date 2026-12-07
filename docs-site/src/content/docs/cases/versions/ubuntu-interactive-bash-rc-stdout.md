---
title: "Ubuntu interactive Bash startup output breaks a probe expecting only command output"
description: "versions landmine — hard-error (linux · distro ubuntu · shell bash)"
sidebar:
  label: "ubuntu interactive bash rc stdout"
---

<p class="case-eyebrow">versions · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">ci</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#interactive-shell-startup-stdout">interactive-shell-startup-stdout</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux · distro ubuntu · shell bash</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux Ubuntu 24.04 · lidge-jun/opencodex#6851</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">ASSERTION MISMATCH</span></div><div class="row"><span class="k">Mechanism</span><span class="v">interactive shell startup stdout</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">mark shell probe output</span></span></div></div>

## Symptom

OBSERVED: an OpenCodex release-QA test expecting exactly two stdout lines from `bash -l -i` failed on Ubuntu before checking its PATH and CLI results. The commit attributes the extra line to the sudo hint from `/etc/bash.bashrc` for a sudo-group user without `~/.hushlogin`. The PR records Ubuntu 24.04; the Bash version was not recorded.

## Repro

Not run in this lane. On an affected Ubuntu account, capture stdout from `bash -l -i -c 'command -v ocx; ocx hello'` and assert it contains exactly the two command-result lines. The system startup hint adds output before them; availability depends on account and startup configuration.

## Cause

Interactive Bash reads system startup configuration, which may itself write to stdout. INFERRED: a caller that treats the entire stream as a machine protocol cannot distinguish such startup output from the requested command's output.

## Workaround

Give result lines distinct markers and parse those lines while checking the shell and command exit statuses. The cited fix also adds an end marker and requires one marked result of each kind, so additional non-empty CLI output lines fail the comparison; command substitution drops trailing blank lines. Keep markers unique to the protocol; use a noninteractive shell if interactive startup behavior is not required.

## Refs

- <https://github.com/lidge-jun/opencodex/pull/6851>
- <https://github.com/lidge-jun/opencodex/commit/c35392169c28b6ddc38893ed16bf1d00b37f4352>
- <https://github.com/lidge-jun/opencodex/blob/c35392169c28b6ddc38893ed16bf1d00b37f4352/desktop/src-tauri/src/cli_command_posix.rs#L1054-L1090>
