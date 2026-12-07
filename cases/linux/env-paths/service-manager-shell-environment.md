---
id: service-manager-shell-environment
title: "A desktop launch can miss PATH changes made only in a login shell"
category: env-paths
os: [linux]
applies:
  init: [systemd]
failure: silent
context: [agent, script]
source: first-party
repro: verified
verified_on:
  - "linux Ubuntu 24.04 · LilMGenius/show-me-the-env@af97e42a7b"
refs:
  - https://github.com/LilMGenius/show-me-the-env/commit/af97e42a7b61ea7c0c285ad41f52a43cb38c0902
  - https://github.com/LilMGenius/show-me-the-env/blob/af97e42a7b61ea7c0c285ad41f52a43cb38c0902/src/platform/posix-path.mjs#L36-L43
  - https://github.com/goat-si/goat/commit/765c1dc9e418f4ce0dbeb42c154d7ecb65a09fb6
  - https://github.com/goat-si/goat/commit/1baf99195a552572e24f907cd7f72ce01c6c81c8
  - https://github.com/goat-si/goat/commit/2e42f3fdf624adb24a14cf6d2f31875014ebf914
  - https://github.com/goat-si/goat/commit/32c1f98a02d5cf8e42d70dbd65822f9b08151024
  - https://github.com/goat-si/goat/issues/3067
ontology:
  affects: [env-linux]
  caused_by: [mechanism-service-environment-separate]
  mitigated_by: [workaround-configure-manager-environment]
---

# A desktop launch can miss PATH changes made only in a login shell

## Symptom

OBSERVED on Ubuntu 24.04: a login-shell PATH change made the terminal probe find the intended command while a desktop launch still missed it. The desktop probe passed after the user manager environment was configured.

## Repro

Add a directory containing a command to a login shell startup file, then compare `command -v` in a fresh login shell with a desktop process launched by the user manager. Illustrative; not rerun here.

## Cause

INFERRED: In the tested launch path the desktop process inherits the user manager’s environment; a subsequent shell-only PATH change does not update that manager. Other desktop session launch paths can have different environment sources.

## Workaround

Configure the systemd user environment with an appropriate environment.d file and reload or restart the relevant user session as needed. File precedence matters: the source measured a later system file overriding an earlier filename.
