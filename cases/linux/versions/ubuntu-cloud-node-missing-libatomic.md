---
id: ubuntu-cloud-node-missing-libatomic
title: "A Node single executable cannot start on a clean Ubuntu guest without libatomic"
category: versions
os: [linux]
applies:
  distro: [ubuntu]
  arch: [x64]
failure: hard-error
context: [agent, script]
source: first-party
repro: historical
verified_on:
  - "linux not-observed · commit reports a clean Ubuntu guest launch failure but does not identify the failed launch as a missing-library failure"
refs:
  - https://github.com/LilMGenius/show-me-the-env/commit/cdd7cffaed02d808822adf9c5a36e533b936b786
  - https://github.com/LilMGenius/show-me-the-env/blob/cdd7cffaed02d808822adf9c5a36e533b936b786/packaging/sea.json#L13-L28
  - https://github.com/LilMGenius/show-me-the-env/blob/cdd7cffaed02d808822adf9c5a36e533b936b786/test/cases/native-probe.mjs#L126-L138
  - https://github.com/goat-si/goat/issues/2337
ontology:
  affects: [env-linux, runtime-node]
  invokes: [command-node]
  manifests_as: [error-missing-shared-library]
  caused_by: [mechanism-linux-dynamic-library-prerequisite]
  mitigated_by: [workaround-install-declared-shared-library]
---

# A Node single executable cannot start on a clean Ubuntu guest without libatomic

## Symptom

OBSERVED: the commit reports that the show-me-the-env native binary could not start on a clean Ubuntu guest, and also describes a separate Windows-path packaging issue. It declares `libatomic.so.1` as a prerequisite of the official Node 26 linux-x64 binary. INFERRED: a guest missing that library can fail before application startup; the cited evidence does not record a specific missing-library failure or loader output. The guest Ubuntu version is not recorded.

## Repro

Not run in this lane. On a clean Ubuntu x64 guest lacking `libatomic.so.1`, launch a single executable built using the affected Node 26.13.0 linux-x64 runtime. The original guest probe runs the executable with `--native-info`. A missing shared-library error can occur before the application starts.

## Cause

INFERRED from the declared runtime prerequisite and probe: a Node single executable still depends on the shared libraries required by its Node binary. If the dynamic loader cannot resolve `libatomic.so.1`, it cannot start Node; packaging the JavaScript does not include that OS library.

## Workaround

Declare `libatomic1` as an Ubuntu prerequisite and install it with the system package manager before launching, then retry. The cited guest probe checks missing libraries against the declared list and installs the matching package; unexpected missing libraries should remain visible as failures. Other Node builds and images may have different requirements.
