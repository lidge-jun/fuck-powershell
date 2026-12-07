---
title: "Write-Host output is invisible to 2>&1 | Out-String"
description: "A test captures \"everything\" with 2>&1 | Out-String — and the capture is EMPTY, though the script clearly prints when run interactively. Assertions fail against a blank string."
fp: {"id":"write-host-not-success-stream","category":"streams","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"}],"invokes":[{"id":"command-write-host","label":"write host"},{"id":"command-out-string","label":"out string"}],"failsAs":[],"mechanisms":[{"id":"mechanism-host-vs-pipeline","label":"host vs pipeline"}],"fixes":[{"id":"workaround-write-output","label":"write output"},{"id":"workaround-transcript","label":"transcript"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/b46261a96eda8f51d91aa4eebd8483c564b41b2c","label":"lidge-jun/cli-jaw@b46261a96e"}],"summary":"A test captures \"everything\" with 2>&1 | Out-String — and the capture is EMPTY, though the script clearly prints when run interactively. Assertions fail against a blank string.","fixAnchor":"workaround","src":"cases/windows/streams/write-host-not-success-stream.md","related":[{"id":"return-does-not-mean-return","category":"collections","title":"return does not mean return - a side-effect cmdlet silently makes your function hand back two values","os":["windows"]},{"id":"start-process-no-lastexitcode","category":"exit-codes","title":"Start-Process never sets LASTEXITCODE, so a failed process inherits the previous command's success","os":["windows"]}]}
---

## Symptom

A test captures "everything" with 2>&1 | Out-String — and the capture is EMPTY,
though the script clearly prints when run interactively. Assertions fail
against a blank string.

## Repro

```powershell
$out = & { Write-Host "important message" } 2>&1 | Out-String
$out.Length    # 0 — the message went to the host, not the pipeline
```

## Cause

Write-Host writes to the HOST, not the success stream. 2>&1 merges stderr only;
the message never enters the captured pipeline. In-process capture of host
output needs a different observer entirely.

## Workaround

- Script authors: Write-Output for capturable content; Write-Host only for
  human-only chrome.
- Test authors: 6>&1 merges the information stream, or wrap the run in
  Start-Transcript / Stop-Transcript (the referenced fix) to observe host
  output reliably.

## Sources

- [lidge-jun/cli-jaw@b46261a96e](https://github.com/lidge-jun/cli-jaw/commit/b46261a96eda8f51d91aa4eebd8483c564b41b2c)
