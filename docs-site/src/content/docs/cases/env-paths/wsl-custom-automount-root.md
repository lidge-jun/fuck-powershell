---
title: "WSL drive mounts can use a custom automount root"
description: "env-paths landmine — silent (both)"
sidebar:
  label: "wsl custom automount root"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#wsl-custom-automount">wsl-custom-automount</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">wsl custom automount</span></div></div>

## Symptom

OBSERVED: the cited test classifies `/custom/c` as Windows interop under a custom root and `/mnt/c` as not matching it; it uses simulated inputs rather than a live WSL run.

## Repro

In a disposable WSL distro, set `[automount]` and `root = /custom` in `/etc/wsl.conf`, restart WSL, and inspect the actual drive mount. A program hardcoding `/mnt/c` will miss a C drive mounted at `/custom/c`. Configuration and a WSL restart are required.

## Cause

The root is configurable, so the default path is not a platform invariant. Mounts may also be disabled or manually arranged.

## Workaround

Read the WSL automount configuration and inspect actual mounts, or use `wslpath` for supported conversions; do not classify every Windows path solely by a hardcoded `/mnt` prefix.

OBSERVED: GOAT's source describes a distro with `[automount] enabled=false` where an archive cannot be reached through a drive mount, and its test simulates a failed `wslpath` conversion before streaming the archive into the distro. A separate mocked test expects `wslpath -w` to translate a mounted Linux path to a Windows drive path instead of always constructing a distro UNC path. INFERRED: callers must account for the actual mount configuration and check both conversion results and file accessibility; a translated string alone does not establish that a drive is mounted. When the host file is not accessible through a mount, copying its bytes to a distro-local path is one option.

## Verification note

The cited evidence does not establish an observed failure on Windows or Windows CI. The standalone reproduction is a mechanism sketch and has not been run on Windows in this lane.

## Refs

- <https://github.com/lidge-jun/opencodex/commit/1330dd6a5acb606168faa8c8618ca966cdec072d>
- <https://github.com/lidge-jun/opencodex/blob/1330dd6a5acb606168faa8c8618ca966cdec072d/tests/codex-home-wsl.test.ts#L5-L25>
- <https://github.com/goat-si/goat/commit/16d164cb2c219366c5c63df73a2726d173f85b91>
- <https://github.com/goat-si/goat/blob/16d164cb2c219366c5c63df73a2726d173f85b91/apps/desktop/src/wsl/DesktopWslEnvironment.ts#L674-L689>
- <https://github.com/goat-si/goat/blob/16d164cb2c219366c5c63df73a2726d173f85b91/apps/desktop/src/wsl/DesktopWslEnvironment.test.ts#L579-L602>
- <https://github.com/goat-si/goat/commit/5bd96a4a220d7774e23bbf3711467e3cca67f47c>
- <https://github.com/goat-si/goat/blob/5bd96a4a220d7774e23bbf3711467e3cca67f47c/apps/server/src/process/wslFileManagerPath.ts#L8-L17>
- <https://github.com/goat-si/goat/blob/5bd96a4a220d7774e23bbf3711467e3cca67f47c/apps/server/src/process/externalLauncher.wsl.test.ts#L21-L49>
- <https://learn.microsoft.com/en-us/windows/wsl/wsl-config>
