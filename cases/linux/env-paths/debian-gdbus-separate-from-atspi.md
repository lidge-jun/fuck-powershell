---
id: debian-gdbus-separate-from-atspi
title: "Debian can provide AT-SPI without the gdbus command"
category: env-paths
os: [linux]
failure: misleading-error
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux debian 13 · goat-si/goat#2247"
refs:
  - https://github.com/goat-si/goat/issues/2247
ontology:
  affects: [env-linux]
  manifests_as: [error-enoent]
  caused_by: [mechanism-debian-gdbus-separate-package]
  mitigated_by: [workaround-install-gdbus]
---

# Debian can provide AT-SPI without the gdbus command

## Symptom

OBSERVED on Debian 13: an accessibility helper reported that AT-SPI did not answer and suggested installing at-spi2-core, although AT-SPI was installed and answering. The helper could not start `gdbus`, which it used for its focus probe.

## Repro

Not rerun here. On a minimal Debian 13 system with `at-spi2-core` installed but `libglib2.0-bin` absent, check `command -v gdbus` and run an accessibility helper that shells out to gdbus. The reported smoke test failed readiness while a separate AT-SPI client listed the app.

## Cause

The AT-SPI service and the `gdbus` command are separately packaged. An application that invokes the command needs both; conflating an executable spawn failure with a bus failure gives a misleading diagnosis.

## Workaround

Install `libglib2.0-bin` on Debian and report a missing executable separately from a failed bus call. In the report, installing that package alone changed the smoke test from failure to passing readiness and interaction checks.
