---
id: openssh-session-job-kills-background
title: "A background server started over Windows OpenSSH may not survive the session"
category: ci-agents
versions: "both"
failure: silent
context: [script, agent]
source: first-party
repro: historical
refs:
  - https://github.com/goat-si/goat/commit/8ee94f94f61c5ea3523edea544cd5c3178237560
  - https://github.com/goat-si/goat/blob/8ee94f94f61c5ea3523edea544cd5c3178237560/packages/shared/src/windowsHostProcess.ts#L28-L51
ontology:
  affects: [env-windows, runtime-node]
  caused_by: [mechanism-openssh-session-job-lifetime]
  related_to: [case:detached-child-console-windows, case:kill-hits-one-pid-or-the-whole-tree]
---

# A background server started over Windows OpenSSH may not survive the session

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
