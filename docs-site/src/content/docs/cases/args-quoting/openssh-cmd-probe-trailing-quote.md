---
title: "A Windows OpenSSH cmd probe can echo a trailing quote"
description: "args-quoting landmine — silent (both)"
sidebar:
  label: "openssh CMD probe trailing quote"
---

<p class="case-eyebrow">args quoting · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#openssh-cmd-probe-quote">openssh-cmd-probe-quote</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, cmd</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">openssh cmd probe quote</span></div></div>

## Symptom

**OBSERVED:** Issue #8972 reports that a Linux SSH client probing a Windows 11 host with Microsoft OpenSSH and its default cmd.exe shell received `Windows_NT"` followed by CRLF for `cmd /c echo %OS%`. An exact comparison with `Windows_NT` failed, and the application's platform probe returned an opaque error despite SSH working. The issue reports `hello"` for the same bare `cmd` form with `echo hello`.

## Repro

**Historical probe, not independently run:** From a machine with an SSH client and an authenticated connection to a Windows OpenSSH server using the default cmd.exe shell, replace `windows-host` with the configured destination. In a POSIX shell run:

```sh
ssh -T -o BatchMode=yes -- windows-host 'cmd /c echo %OS%' | od -c
ssh -T -o BatchMode=yes -- windows-host 'cmd.exe /c echo %OS%' | od -c
ssh -T -o BatchMode=yes -- windows-host 'cmd /c echo hello' | od -c
```

The report shows a trailing double quote in the first and third outputs, but not in the second. Record the actual bytes and server shell configuration; the outcome may vary. The reporter used Ubuntu 26.04, OpenSSH 10.2p1, and Windows 11 build 26100.

## Cause

**OBSERVED:** The fixing commit attributes the stray character to how Windows OpenSSH hands the command line to cmd; its probe changes `cmd` to `cmd.exe`. **INFERRED:** command-line quoting at the SSH server and cmd boundary can leak into echoed output, making a strict text comparison brittle. The report does not isolate the exact parsing rule or establish that all Windows OpenSSH installations behave this way.

## Workaround

The reporter confirmed that `cmd.exe /c echo %OS%` produced the expected answer in that environment. The PR also accepts one surrounding quote when interpreting this specific fixed probe. Test the exact command against the target server and validate the full response before using any normalization; do not strip arbitrary output from unrelated commands.

## Verification note

No Windows reproduction was run this round. The issue gives an observed comparison; the PR tests simulate the returned output. The SSH server version and PowerShell versions were not stated. The schema value `both` does not assert a PowerShell-version-specific reproduction.

## Refs

- <https://github.com/lidge-jun/opencodex/issues/8972>
- <https://github.com/lidge-jun/opencodex/pull/9015>
- <https://github.com/lidge-jun/opencodex/commit/3d5fff99ae35886cf72195a71159bf74dc6102df>
- <https://github.com/lidge-jun/opencodex/blob/3d5fff99ae35886cf72195a71159bf74dc6102df/src/link/ssh-argv.ts#L372-L389>
- <https://github.com/lidge-jun/opencodex/blob/3d5fff99ae35886cf72195a71159bf74dc6102df/src/link/remote-platform.ts#L24-L30>
