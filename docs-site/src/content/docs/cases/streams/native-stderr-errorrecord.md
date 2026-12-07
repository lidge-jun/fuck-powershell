---
title: "PS 5.1 turns native stderr into NativeCommandError"
description: "A native tool that merely writes progress to stderr (git, uv, npm, curl) appears to FAIL under Windows PowerShell 5.1: red NativeCommandError text, or — with $ErrorActionPreference = 'Stop' — the whole script terminates…"
fp: {"id":"native-stderr-errorrecord","category":"streams","os":["windows"],"versions":"5.1","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["script","ci"],"source":"third-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-uv","label":"uv"},{"id":"command-git","label":"git"},{"id":"command-npm","label":"npm"},{"id":"command-curl","label":"curl"}],"failsAs":[{"id":"error-nativecommanderror","label":"nativecommanderror"}],"mechanisms":[{"id":"mechanism-stream-wrapping","label":"stream wrapping"}],"fixes":[{"id":"workaround-continue-eap","label":"continue eap"},{"id":"workaround-lastexitcode-gate","label":"lastexitcode gate"}],"unsafe":[],"refs":[{"url":"https://github.com/dqfront/NousResearch-hermes-agent/commit/ec1714e71f90691e1cf412796e9a4b4ba0d934f4","label":"dqfront/NousResearch-hermes-agent@ec1714e71f"},{"url":"https://github.com/lidge-jun/cli-jaw/commit/8c72d7568d0facf692b8adfa1429aa083c703ee3","label":"lidge-jun/cli-jaw@8c72d7568d"},{"url":"https://github.com/lidge-jun/cli-jaw/blob/main/scripts/install.ps1","label":"lidge-jun/cli-jaw: scripts/install.ps1"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/61a6dd2ebc6a6b9865867d8cf596f93d72171905","label":"lidge-ai/ima2-gen@61a6dd2ebc"}],"summary":"A native tool that merely writes progress to stderr (git, uv, npm, curl) appears to FAIL under Windows PowerShell 5.1: red NativeCommandError text, or — with $ErrorActionPreference = 'Stop' — the whole script terminates…","fixAnchor":"workaround","src":"cases/windows/streams/native-stderr-errorrecord.md","related":[{"id":"out-string-multiplies-stderr","category":"streams","title":"Out-String turns one stderr line into eight and injects your own script text into the log","os":["windows"]}]}
---

## Symptom

A native tool that merely writes progress to stderr (git, uv, npm, curl) appears to
FAIL under Windows PowerShell 5.1: red `NativeCommandError` text, or — with
`$ErrorActionPreference = 'Stop'` — the whole script terminates even though the
tool exited 0.

## Repro

```powershell
# Windows PowerShell 5.1, with strict error preference
$ErrorActionPreference = 'Stop'
uv python install 3.12 2>&1   # uv writes progress to stderr
# -> script terminates: uv's progress lines became ErrorRecord objects
```

## Cause

When 5.1 redirects a native command's stderr (`2>&1`, or captures in a variable),
each stderr line is wrapped in an `ErrorRecord` and surfaced through the error
stream. Combined with `$ErrorActionPreference='Stop'`, successful commands become
fatal errors. The hermes-agent installer hit this with uv and shipped a fix that
relaxes EAP around the native call and verifies success separately (see ref).
PowerShell 7.2+ no longer wraps native stderr this way.

## Workaround

- Do not combine `2>&1` with `Stop` preference around native commands on 5.1.
- Temporarily set `$ErrorActionPreference='Continue'` around the call, then check
  `$LASTEXITCODE`.
- The cli-jaw installer documents this exact hazard in its 5.1-safe install path.

## Sources

- [dqfront/NousResearch-hermes-agent@ec1714e71f](https://github.com/dqfront/NousResearch-hermes-agent/commit/ec1714e71f90691e1cf412796e9a4b4ba0d934f4)
- [lidge-jun/cli-jaw@8c72d7568d](https://github.com/lidge-jun/cli-jaw/commit/8c72d7568d0facf692b8adfa1429aa083c703ee3)
- [lidge-jun/cli-jaw: scripts/install.ps1](https://github.com/lidge-jun/cli-jaw/blob/main/scripts/install.ps1)
- [lidge-ai/ima2-gen@61a6dd2ebc](https://github.com/lidge-ai/ima2-gen/commit/61a6dd2ebc6a6b9865867d8cf596f93d72171905)
