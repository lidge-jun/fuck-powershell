---
title: "A desktop launch can miss PATH changes made only in a login shell"
description: "OBSERVED on Ubuntu 24.04: a login-shell PATH change made the terminal probe find the intended command while a desktop launch still missed it. The desktop probe passed after the user manager environment was configured."
fp: {"id":"service-manager-shell-environment","category":"env-paths","os":["linux"],"versions":null,"applies":{"init":[{"name":"systemd","range":null}]},"appliesSummary":"linux · init systemd","verifiedOn":["linux Ubuntu 24.04 · LilMGenius/show-me-the-env@af97e42a7b"],"failure":"silent","context":["agent","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-service-environment-separate","label":"service environment separate"}],"fixes":[{"id":"workaround-configure-manager-environment","label":"configure manager environment"}],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/show-me-the-env/commit/af97e42a7b61ea7c0c285ad41f52a43cb38c0902","label":"LilMGenius/show-me-the-env@af97e42a7b"},{"url":"https://github.com/LilMGenius/show-me-the-env/blob/af97e42a7b61ea7c0c285ad41f52a43cb38c0902/src/platform/posix-path.mjs#L36-L43","label":"LilMGenius/show-me-the-env: src/platform/posix-path.mjs"},{"url":"https://github.com/goat-si/goat/commit/765c1dc9e418f4ce0dbeb42c154d7ecb65a09fb6","label":"goat-si/goat@765c1dc9e4"},{"url":"https://github.com/goat-si/goat/commit/1baf99195a552572e24f907cd7f72ce01c6c81c8","label":"goat-si/goat@1baf99195a"},{"url":"https://github.com/goat-si/goat/commit/2e42f3fdf624adb24a14cf6d2f31875014ebf914","label":"goat-si/goat@2e42f3fdf6"},{"url":"https://github.com/goat-si/goat/commit/32c1f98a02d5cf8e42d70dbd65822f9b08151024","label":"goat-si/goat@32c1f98a02"},{"url":"https://github.com/goat-si/goat/issues/3067","label":"goat-si/goat#3067"}],"summary":"OBSERVED on Ubuntu 24.04: a login-shell PATH change made the terminal probe find the intended command while a desktop launch still missed it. The desktop probe passed after the user manager environment was configured.","fixAnchor":"workaround","src":"cases/linux/env-paths/service-manager-shell-environment.md","related":[]}
---

## Symptom

OBSERVED on Ubuntu 24.04: a login-shell PATH change made the terminal probe find the intended command while a desktop launch still missed it. The desktop probe passed after the user manager environment was configured.

## Repro

Add a directory containing a command to a login shell startup file, then compare `command -v` in a fresh login shell with a desktop process launched by the user manager. Illustrative; not rerun here.

## Cause

INFERRED: In the tested launch path the desktop process inherits the user manager’s environment; a subsequent shell-only PATH change does not update that manager. Other desktop session launch paths can have different environment sources.

## Workaround

Configure the systemd user environment with an appropriate environment.d file and reload or restart the relevant user session as needed. File precedence matters: the source measured a later system file overriding an earlier filename.

## Sources

- [LilMGenius/show-me-the-env@af97e42a7b](https://github.com/LilMGenius/show-me-the-env/commit/af97e42a7b61ea7c0c285ad41f52a43cb38c0902)
- [LilMGenius/show-me-the-env: src/platform/posix-path.mjs](https://github.com/LilMGenius/show-me-the-env/blob/af97e42a7b61ea7c0c285ad41f52a43cb38c0902/src/platform/posix-path.mjs#L36-L43)
- [goat-si/goat@765c1dc9e4](https://github.com/goat-si/goat/commit/765c1dc9e418f4ce0dbeb42c154d7ecb65a09fb6)
- [goat-si/goat@1baf99195a](https://github.com/goat-si/goat/commit/1baf99195a552572e24f907cd7f72ce01c6c81c8)
- [goat-si/goat@2e42f3fdf6](https://github.com/goat-si/goat/commit/2e42f3fdf624adb24a14cf6d2f31875014ebf914)
- [goat-si/goat@32c1f98a02](https://github.com/goat-si/goat/commit/32c1f98a02d5cf8e42d70dbd65822f9b08151024)
- [goat-si/goat#3067](https://github.com/goat-si/goat/issues/3067)
