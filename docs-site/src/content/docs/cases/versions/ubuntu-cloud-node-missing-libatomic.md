---
title: "A Node single executable cannot start on a clean Ubuntu guest without libatomic"
description: "versions landmine — hard-error (linux · distro ubuntu · arch x64)"
sidebar:
  label: "ubuntu cloud node missing libatomic"
---

<p class="case-eyebrow">versions · case</p>

<div class="case-badges"><span class="badge badge-os">linux</span><span class="badge badge-failure-hard-error">hard-error</span><span class="badge badge-context">agent</span><span class="badge badge-context">script</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#linux-dynamic-library-prerequisite">linux-dynamic-library-prerequisite</a></div>

<div class="case-glance"><div class="row"><span class="k">Applies</span><span class="v">linux · distro ubuntu · arch x64</span></div><div class="row"><span class="k">Seen on</span><span class="v">linux not-observed · commit reports a clean Ubuntu guest launch failure but does not identify the failed launch as a missing-library failure</span></div><div class="row"><span class="k">Affects</span><span class="v">linux, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">MISSING SHARED LIBRARY</span></div><div class="row"><span class="k">Mechanism</span><span class="v">linux dynamic library prerequisite</span></div><div class="row"><span class="k">Safe fix</span><span class="v"><span class="fix">install declared shared library</span></span></div></div>

## Symptom

OBSERVED: the commit reports that the show-me-the-env native binary could not start on a clean Ubuntu guest, and also describes a separate Windows-path packaging issue. It declares `libatomic.so.1` as a prerequisite of the official Node 26 linux-x64 binary. INFERRED: a guest missing that library can fail before application startup; the cited evidence does not record a specific missing-library failure or loader output. The guest Ubuntu version is not recorded.

## Repro

Not run in this lane. On a clean Ubuntu x64 guest lacking `libatomic.so.1`, launch a single executable built using the affected Node 26.13.0 linux-x64 runtime. The original guest probe runs the executable with `--native-info`. A missing shared-library error can occur before the application starts.

## Cause

INFERRED from the declared runtime prerequisite and probe: a Node single executable still depends on the shared libraries required by its Node binary. If the dynamic loader cannot resolve `libatomic.so.1`, it cannot start Node; packaging the JavaScript does not include that OS library.

## Workaround

Declare `libatomic1` as an Ubuntu prerequisite and install it with the system package manager before launching, then retry. The cited guest probe checks missing libraries against the declared list and installs the matching package; unexpected missing libraries should remain visible as failures. Other Node builds and images may have different requirements.

## Refs

- <https://github.com/LilMGenius/show-me-the-env/commit/cdd7cffaed02d808822adf9c5a36e533b936b786>
- <https://github.com/LilMGenius/show-me-the-env/blob/cdd7cffaed02d808822adf9c5a36e533b936b786/packaging/sea.json#L13-L28>
- <https://github.com/LilMGenius/show-me-the-env/blob/cdd7cffaed02d808822adf9c5a36e533b936b786/test/cases/native-probe.mjs#L126-L138>
