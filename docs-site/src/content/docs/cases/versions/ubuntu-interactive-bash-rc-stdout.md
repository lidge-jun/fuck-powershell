---
title: "Ubuntu interactive Bash startup output breaks a probe expecting only command output"
description: "OBSERVED: an OpenCodex release-QA test expecting exactly two stdout lines from bash -l -i failed on Ubuntu before checking its PATH and CLI results. The commit attributes the extra line to the sudo hint from…"
fp: {"id":"ubuntu-interactive-bash-rc-stdout","category":"versions","os":["linux"],"versions":null,"applies":{"distro":[{"name":"ubuntu","range":null}],"shell":["bash"]},"appliesSummary":"linux · distro ubuntu · shell bash","verifiedOn":["linux Ubuntu 24.04 · lidge-jun/opencodex#6851"],"failure":"hard-error","context":["agent","ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-linux","label":"linux"}],"invokes":[],"failsAs":[{"id":"error-assertion-mismatch","label":"assertion mismatch"}],"mechanisms":[{"id":"mechanism-interactive-shell-startup-stdout","label":"interactive shell startup stdout"}],"fixes":[{"id":"workaround-mark-shell-probe-output","label":"mark shell probe output"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/pull/6851","label":"lidge-jun/opencodex#6851"},{"url":"https://github.com/lidge-jun/opencodex/commit/c35392169c28b6ddc38893ed16bf1d00b37f4352","label":"lidge-jun/opencodex@c35392169c"},{"url":"https://github.com/lidge-jun/opencodex/blob/c35392169c28b6ddc38893ed16bf1d00b37f4352/desktop/src-tauri/src/cli_command_posix.rs#L1054-L1090","label":"lidge-jun/opencodex: desktop/src-tauri/src/cli_command_posix.rs"}],"summary":"OBSERVED: an OpenCodex release-QA test expecting exactly two stdout lines from bash -l -i failed on Ubuntu before checking its PATH and CLI results. The commit attributes the extra line to the sudo hint from…","fixAnchor":"workaround","src":"cases/linux/versions/ubuntu-interactive-bash-rc-stdout.md","related":[{"id":"killed-child-null-signal","category":"exit-codes","title":"a killed Bun child reports no signal on Windows, so a SIGKILL assertion fails","os":["windows"]},{"id":"ntfs-atime-disabled-by-default","category":"env-paths","title":"A test that proves 'the file was read' by watching atime move cannot see the read on Windows: NTFS last-access updates are disabled by default","os":["windows"]},{"id":"test-path-finds-distro-tool","category":"ci-agents","title":"a test that sets a service-like PATH to hide a tool finds the real one in /usr/bin on Linux","os":["linux"]},{"id":"windows-fast-pid-reuse","category":"ci-agents","title":"an exited child's PID can be reused before a Windows recovery test probes it","os":["windows"]},{"id":"bigint-file-identity-on-windows","category":"env-paths","title":"Bun's numeric Windows file IDs can round together and pass a replacement check","os":["windows"]}]}
---

## Symptom

OBSERVED: an OpenCodex release-QA test expecting exactly two stdout lines from `bash -l -i` failed on Ubuntu before checking its PATH and CLI results. The commit attributes the extra line to the sudo hint from `/etc/bash.bashrc` for a sudo-group user without `~/.hushlogin`. The PR records Ubuntu 24.04; the Bash version was not recorded.

## Repro

Not run in this lane. On an affected Ubuntu account, capture stdout from `bash -l -i -c 'command -v ocx; ocx hello'` and assert it contains exactly the two command-result lines. The system startup hint adds output before them; availability depends on account and startup configuration.

## Cause

Interactive Bash reads system startup configuration, which may itself write to stdout. INFERRED: a caller that treats the entire stream as a machine protocol cannot distinguish such startup output from the requested command's output.

## Workaround

Give result lines distinct markers and parse those lines while checking the shell and command exit statuses. The cited fix also adds an end marker and requires one marked result of each kind, so additional non-empty CLI output lines fail the comparison; command substitution drops trailing blank lines. Keep markers unique to the protocol; use a noninteractive shell if interactive startup behavior is not required.

## Sources

- [lidge-jun/opencodex#6851](https://github.com/lidge-jun/opencodex/pull/6851)
- [lidge-jun/opencodex@c35392169c](https://github.com/lidge-jun/opencodex/commit/c35392169c28b6ddc38893ed16bf1d00b37f4352)
- [lidge-jun/opencodex: desktop/src-tauri/src/cli_command_posix.rs](https://github.com/lidge-jun/opencodex/blob/c35392169c28b6ddc38893ed16bf1d00b37f4352/desktop/src-tauri/src/cli_command_posix.rs#L1054-L1090)
