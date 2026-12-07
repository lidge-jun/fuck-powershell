---
title: "A GUI app launched over SSH can retain SSH session variables"
description: "OBSERVED in GOAT Nightly on macOS: after open -a from an SSH session, the desktop process and its children retained SSHCLIENT and SSHCONNECTION. A provider then classified the locally displayed app as remote, switched…"
fp: {"id":"macos-open-over-ssh-inherits-ssh-environment","category":"env-paths","os":["macos"],"versions":null,"applies":{"env":["ssh"]},"appliesSummary":"macos · env ssh","verifiedOn":["macos version-unrecorded · goat-si/goat#3710"],"failure":"misleading-error","context":["interactive","agent"],"source":"first-party","repro":"verified","affects":[{"id":"env-macos","label":"macos"},{"id":"runtime-electron","label":"electron"}],"invokes":[{"id":"command-open","label":"open"}],"failsAs":[{"id":"error-ssh-command-failure","label":"ssh command failure"}],"mechanisms":[{"id":"mechanism-ssh-env-gui-inheritance","label":"ssh env gui inheritance"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/issues/3710","label":"goat-si/goat#3710"}],"summary":"OBSERVED in GOAT Nightly on macOS: after open -a from an SSH session, the desktop process and its children retained SSHCLIENT and SSHCONNECTION. A provider then classified the locally displayed app as remote, switched…","fixAnchor":"workaround","src":"cases/macos/env-paths/macos-open-over-ssh-inherits-ssh-environment.md","related":[{"id":"git-ssh-command-windows-key-path","category":"args-quoting","title":"a Windows key path in GIT_SSH_COMMAND is parsed as shell words","os":["windows","macos"]}]}
---

## Symptom

OBSERVED in GOAT Nightly on macOS: after `open -a` from an SSH session, the desktop process and its children retained `SSH_CLIENT` and `SSH_CONNECTION`. A provider then classified the locally displayed app as remote, switched token storage and refused browser sign-in.

## Repro

Not rerun here. From an SSH session to a Mac with a GUI login, launch a fully stopped affected app with `open -a "GOAT (Nightly)"`; inspect the app and provider environment for SSH variables and attempt provider login. Existing app instances and launch paths can affect the result.

## Cause

In this observed launch path the app received SSH environment values, and child processes inherited them. The provider used these values as evidence of a remote session; their presence did not establish where its GUI was displayed.

## Workaround

The report recommends quitting the app completely and relaunching from the local Dock or Spotlight. It also proposes removing SSH variables for the local desktop runtime while preserving them for actual remote runtimes; that change is not reported as verified.

## Sources

- [goat-si/goat#3710](https://github.com/goat-si/goat/issues/3710)
