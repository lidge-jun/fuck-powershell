---
title: "Sourcing os-release overwrites a release script VERSION"
description: "OBSERVED: Ubuntu 22.04 nightly smoke run 47399931931 overwrote the release VERSION with the distribution VERSION."
fp: {"id":"linux-os-release-sourced-clobbers-vars","category":"env-paths","os":["linux"],"versions":null,"applies":{},"appliesSummary":"linux","verifiedOn":["linux Ubuntu 22.04 · goat-si/goat@8eb63cf47f"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-linux-os-release-sourced-clobbers-vars","label":"linux os release sourced clobbers vars"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/8eb63cf47f1e2ab46d065287fd0c3fd946dec429","label":"goat-si/goat@8eb63cf47f"},{"url":"https://github.com/goat-si/goat/blob/8eb63cf47f1e2ab46d065287fd0c3fd946dec429/.github/workflows/goat2-release.yml#L983-L995","label":"goat-si/goat: .github/workflows/goat2-release.yml"}],"summary":"OBSERVED: Ubuntu 22.04 nightly smoke run 47399931931 overwrote the release VERSION with the distribution VERSION.","fixAnchor":"workaround","src":"cases/linux/env-paths/linux-os-release-sourced-clobbers-vars.md","related":[]}
---

## Symptom

OBSERVED: Ubuntu 22.04 nightly smoke run 47399931931 overwrote the release VERSION with the distribution VERSION.

## Repro

Not run here: set `VERSION=release`, then source `/etc/os-release` in the same shell and print `$VERSION` on a system whose file defines it.

## Cause

Sourcing executes assignments in the current shell, so the distribution file and caller share the VERSION variable.

## Workaround

The workflow sources the file inside command substitution and captures only ID and VERSION_ID; the caller’s release VERSION stays intact.

## Sources

- [goat-si/goat@8eb63cf47f](https://github.com/goat-si/goat/commit/8eb63cf47f1e2ab46d065287fd0c3fd946dec429)
- [goat-si/goat: .github/workflows/goat2-release.yml](https://github.com/goat-si/goat/blob/8eb63cf47f1e2ab46d065287fd0c3fd946dec429/.github/workflows/goat2-release.yml#L983-L995)
