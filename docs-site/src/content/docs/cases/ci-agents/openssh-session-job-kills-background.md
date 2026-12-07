---
title: "A background server started over Windows OpenSSH may not survive the session"
description: "ci-agents landmine — silent (both)"
sidebar:
  label: "openssh session job kills background"
---

<p class="case-eyebrow">ci agents · case</p>

<div class="case-badges"><span class="badge badge-version">both</span><span class="badge badge-failure-silent">silent</span><span class="badge badge-context">script</span><span class="badge badge-context">agent</span><span class="badge badge-meta">first-party</span><span class="badge badge-meta">repro: historical</span><a class="badge badge-mech" href="/fuck-powershell/ontology/mechanisms/#openssh-session-job-lifetime">openssh-session-job-lifetime</a></div>

<div class="case-glance"><div class="row"><span class="k">Affects</span><span class="v">windows, node</span></div><div class="row"><span class="k">Fails as</span><span class="v">silent</span></div><div class="row"><span class="k">Mechanism</span><span class="v">openssh session job lifetime</span></div></div>

## Symptom

A server launched in an SSH session can disappear when the session ends, despite a detached spawn. **OBSERVED:** GOAT's source says "neither `nohup` nor a detached Node spawn outlives the session" and its commit says the Windows server was started outside the SSH job via WMI. The source gives no exit log, version, or independent measurement.

## Repro

**INFERRED probe:** On a Windows OpenSSH server with Node installed, create a new folder `C:/fpx-ssh-probe` (stop if it already exists), make it writable by the SSH account, and place the following at `C:/fpx-ssh-probe/launch.js`:

```js
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const child = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'],
  { detached: true, stdio: 'ignore' });
fs.writeFileSync('C:/fpx-ssh-probe/ssh-child.pid', String(child.pid));
child.unref();
```

From a separate client run `ssh host "node C:/fpx-ssh-probe/launch.js"`, disconnect if the session stays open, then reconnect and use PowerShell `Get-Process -Id (Get-Content C:/fpx-ssh-probe/ssh-child.pid)`. Compare a process launched locally with the same script. Clean up any surviving test process with `Stop-Process` and verify the PID belongs to the test first, then delete `C:/fpx-ssh-probe`. Session policy, server version, timing, and SSH shell can change the outcome.

## Cause

**OBSERVED:** the source attributes the lifetime to a Windows OpenSSH session job and says `Win32_Process.Create` creates the process outside it. **INFERRED:** detaching a Node child does not necessarily remove it from job membership; lifetime must be checked independently of whether it inherited standard streams. The evidence does not establish exactly when every OpenSSH version closes its job or kills members.

## Workaround

For a persistent service, use a separately managed service or scheduled task with appropriate permissions and explicit ownership. GOAT uses WMI `Win32_Process.Create` on the remote host, checks its return value, and discovers the child's PID. Validate its identity and lifetime, control its access and output, and account for WMI permissions and command-line quoting; this is not a universal guarantee for every job policy.

## Verification note

No Windows reproduction was run this round. The source comment is a project report, not a captured failure transcript. The proposed Node probe and its exact behavior remain unverified; the incident does not specify PowerShell or OpenSSH versions.

## Refs

- <https://github.com/goat-si/goat/commit/8ee94f94f61c5ea3523edea544cd5c3178237560>
- <https://github.com/goat-si/goat/blob/8ee94f94f61c5ea3523edea544cd5c3178237560/packages/shared/src/windowsHostProcess.ts#L28-L51>
