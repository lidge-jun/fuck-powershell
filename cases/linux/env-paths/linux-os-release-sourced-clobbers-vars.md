---
id: linux-os-release-sourced-clobbers-vars
title: "Sourcing os-release overwrites a release script VERSION"
category: env-paths
os: [linux]
failure: silent
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux Ubuntu 22.04 · goat-si/goat@8eb63cf47f"
refs:
  - https://github.com/goat-si/goat/commit/8eb63cf47f1e2ab46d065287fd0c3fd946dec429
  - https://github.com/goat-si/goat/blob/8eb63cf47f1e2ab46d065287fd0c3fd946dec429/.github/workflows/goat2-release.yml#L983-L995
ontology:
  affects: [env-linux]
  caused_by: [mechanism-linux-os-release-sourced-clobbers-vars]
---

# Sourcing os-release overwrites a release script VERSION

## Symptom

OBSERVED: Ubuntu 22.04 nightly smoke run 47399931931 overwrote the release VERSION with the distribution VERSION.

## Repro

Not run here: set `VERSION=release`, then source `/etc/os-release` in the same shell and print `$VERSION` on a system whose file defines it.

## Cause

Sourcing executes assignments in the current shell, so the distribution file and caller share the VERSION variable.

## Workaround

The workflow sources the file inside command substitution and captures only ID and VERSION_ID; the caller’s release VERSION stays intact.
