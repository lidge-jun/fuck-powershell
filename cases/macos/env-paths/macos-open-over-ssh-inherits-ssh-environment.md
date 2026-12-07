---
id: macos-open-over-ssh-inherits-ssh-environment
title: "A GUI app launched over SSH can retain SSH session variables"
category: env-paths
os: [macos]
applies:
  env: [ssh]
failure: misleading-error
context: [interactive, agent]
source: first-party
repro: verified
verified_on:
  - "macos version-unrecorded · goat-si/goat#3710"
refs:
  - https://github.com/goat-si/goat/issues/3710
ontology:
  affects: [env-macos, runtime-electron]
  invokes: [command-open]
  manifests_as: [error-ssh-command-failure]
  caused_by: [mechanism-ssh-env-gui-inheritance]
---

# A GUI app launched over SSH can retain SSH session variables

## Symptom

OBSERVED in GOAT Nightly on macOS: after `open -a` from an SSH session, the desktop process and its children retained `SSH_CLIENT` and `SSH_CONNECTION`. A provider then classified the locally displayed app as remote, switched token storage and refused browser sign-in.

## Repro

Not rerun here. From an SSH session to a Mac with a GUI login, launch a fully stopped affected app with `open -a "GOAT (Nightly)"`; inspect the app and provider environment for SSH variables and attempt provider login. Existing app instances and launch paths can affect the result.

## Cause

In this observed launch path the app received SSH environment values, and child processes inherited them. The provider used these values as evidence of a remote session; their presence did not establish where its GUI was displayed.

## Workaround

The report recommends quitting the app completely and relaunching from the local Dock or Spotlight. It also proposes removing SSH variables for the local desktop runtime while preserving them for actual remote runtimes; that change is not reported as verified.
