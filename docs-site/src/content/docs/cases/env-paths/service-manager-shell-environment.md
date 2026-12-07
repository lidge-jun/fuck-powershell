---
title: "A desktop launch can miss PATH changes made only in a login shell"
description: "env-paths landmine — silent (linux · init systemd)"
sidebar:
  label: "service manager shell environment"
---

<p class="case-eyebrow">env paths · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: verified</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#service-environment-separate">service-environment-separate</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux · init systemd</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux Ubuntu 24.04 · LilMGenius/show-me-the-env@af97e42a7b</span></div><div class="row"><span class="k">Affects</span><span class="v">linux</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">service environment separate</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">configure manager environment</span></span></div></div>

## Symptom

OBSERVED on Ubuntu 24.04: a login-shell PATH change made the terminal probe find the intended command while a desktop launch still missed it. The desktop probe passed after the user manager environment was configured.

## Repro

Add a directory containing a command to a login shell startup file, then compare `command -v` in a fresh login shell with a desktop process launched by the user manager. Illustrative; not rerun here.

## Cause

INFERRED: In the tested launch path the desktop process inherits the user manager’s environment; a subsequent shell-only PATH change does not update that manager. Other desktop session launch paths can have different environment sources.

## Workaround

Configure the systemd user environment with an appropriate environment.d file and reload or restart the relevant user session as needed. File precedence matters: the source measured a later system file overriding an earlier filename.

## Refs

- <https://github.com/LilMGenius/show-me-the-env/commit/af97e42a7b61ea7c0c285ad41f52a43cb38c0902>
- <https://github.com/LilMGenius/show-me-the-env/blob/af97e42a7b61ea7c0c285ad41f52a43cb38c0902/src/platform/posix-path.mjs#L36-L43>
