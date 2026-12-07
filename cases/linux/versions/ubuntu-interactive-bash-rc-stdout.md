---
id: ubuntu-interactive-bash-rc-stdout
title: "Ubuntu interactive Bash startup output breaks a probe expecting only command output"
category: versions
os: [linux]
applies:
  distro: [ubuntu]
  shell: [bash]
failure: hard-error
context: [agent, ci, script]
source: first-party
repro: verified
verified_on:
  - "linux Ubuntu 24.04 · lidge-jun/opencodex#6851"
refs:
  - https://github.com/lidge-jun/opencodex/pull/6851
  - https://github.com/lidge-jun/opencodex/commit/c35392169c28b6ddc38893ed16bf1d00b37f4352
  - https://github.com/lidge-jun/opencodex/blob/c35392169c28b6ddc38893ed16bf1d00b37f4352/desktop/src-tauri/src/cli_command_posix.rs#L1054-L1090
ontology:
  affects: [env-linux]
  manifests_as: [error-assertion-mismatch]
  caused_by: [mechanism-interactive-shell-startup-stdout]
  mitigated_by: [workaround-mark-shell-probe-output]
---

# Ubuntu interactive Bash startup output breaks a probe expecting only command output

## Symptom

OBSERVED: an OpenCodex release-QA test expecting exactly two stdout lines from `bash -l -i` failed on Ubuntu before checking its PATH and CLI results. The commit attributes the extra line to the sudo hint from `/etc/bash.bashrc` for a sudo-group user without `~/.hushlogin`. The PR records Ubuntu 24.04; the Bash version was not recorded.

## Repro

Not run in this lane. On an affected Ubuntu account, capture stdout from `bash -l -i -c 'command -v ocx; ocx hello'` and assert it contains exactly the two command-result lines. The system startup hint adds output before them; availability depends on account and startup configuration.

## Cause

Interactive Bash reads system startup configuration, which may itself write to stdout. INFERRED: a caller that treats the entire stream as a machine protocol cannot distinguish such startup output from the requested command's output.

## Workaround

Give result lines distinct markers and parse those lines while checking the shell and command exit statuses. The cited fix also adds an end marker and requires one marked result of each kind, so additional non-empty CLI output lines fail the comparison; command substitution drops trailing blank lines. Keep markers unique to the protocol; use a noninteractive shell if interactive startup behavior is not required.
