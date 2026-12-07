---
title: "A background server started over Windows OpenSSH may not survive the session"
description: "A server launched in an SSH session can disappear when the session ends, despite a detached spawn. OBSERVED: GOAT's source says \"neither nohup nor a detached Node spawn outlives the session\" and its commit says the…"
fp: {"id":"openssh-session-job-kills-background","category":"ci-agents","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"historical","affects":[{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-openssh-session-job-lifetime","label":"openssh session job lifetime"}],"fixes":[],"unsafe":[],"refs":[{"url":"https://github.com/goat-si/goat/commit/8ee94f94f61c5ea3523edea544cd5c3178237560","label":"goat-si/goat@8ee94f94f6"},{"url":"https://github.com/goat-si/goat/blob/8ee94f94f61c5ea3523edea544cd5c3178237560/packages/shared/src/windowsHostProcess.ts#L28-L51","label":"goat-si/goat: packages/shared/src/windowsHostProcess.ts"}],"summary":"A server launched in an SSH session can disappear when the session ends, despite a detached spawn. OBSERVED: GOAT's source says \"neither nohup nor a detached Node spawn outlives the session\" and its commit says the…","fixAnchor":"workaround","src":"cases/windows/ci-agents/openssh-session-job-kills-background.md","related":[{"id":"win-openssh-channel-descendant-delay","category":"ci-agents","title":"A surviving watchdog child can delay Windows OpenSSH channel completion","os":["windows"]}]}
---

## Symptom

A server launched in an SSH session can disappear when the session ends, despite a detached spawn. **OBSERVED:** GOAT's source says "neither `nohup` nor a detached Node spawn outlives the session" and its commit says the Windows server was started outside the SSH job via WMI. The source gives no exit log, version, or independent measurement.

## Repro

**INFERRED probe:** On a Windows OpenSSH server with Node installed, create a new folder for the probe on the server, writable by the SSH account (for example `$d = New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-sshjob-" + [guid]::NewGuid().ToString("N")))`), and save this as `launch.js` in it. It writes one PID file per run, named after the launcher's own PID:

```js
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const child = spawn(process.execPath, ['-e', 'setInterval(() => {}, 1000)'],
  { detached: true, stdio: 'ignore' });
fs.writeFileSync(path.join(__dirname, 'child-' + process.pid + '.pid'), String(child.pid), { flag: 'wx' });
child.unref();
```

From a separate client run `ssh host 'node "C:/path/to/folder/launch.js"'` with the folder written in forward slashes and quoted for the server's shell (disconnect if the session stays open), then run `node "<folder>\launch.js"` once locally on the server for comparison. Reconnect and check every PID file: `Get-ChildItem <folder> -Filter child-*.pid | ForEach-Object { Get-Process -Id (Get-Content $_) -ErrorAction SilentlyContinue }`. Stop each surviving test child with `Stop-Process -Id <pid>` after confirming its command line is the probe's `node -e`, then delete the folder. Session policy, server version, timing, and SSH shell can change the outcome.

## Cause

**OBSERVED:** the source attributes the lifetime to a Windows OpenSSH session job and says `Win32_Process.Create` creates the process outside it. **INFERRED:** detaching a Node child does not necessarily remove it from job membership; lifetime must be checked independently of whether it inherited standard streams. The evidence does not establish exactly when every OpenSSH version closes its job or kills members.

## Workaround

For a persistent service, use a separately managed service or scheduled task with appropriate permissions and explicit ownership. GOAT uses WMI `Win32_Process.Create` on the remote host, checks its return value, and discovers the child's PID. Validate its identity and lifetime, control its access and output, and account for WMI permissions and command-line quoting; this is not a universal guarantee for every job policy.

## Verification note

No Windows reproduction was run this round. The source comment is a project report, not a captured failure transcript. The proposed Node probe and its exact behavior remain unverified; the incident does not specify PowerShell or OpenSSH versions.

## Sources

- [goat-si/goat@8ee94f94f6](https://github.com/goat-si/goat/commit/8ee94f94f61c5ea3523edea544cd5c3178237560)
- [goat-si/goat: packages/shared/src/windowsHostProcess.ts](https://github.com/goat-si/goat/blob/8ee94f94f61c5ea3523edea544cd5c3178237560/packages/shared/src/windowsHostProcess.ts#L28-L51)
