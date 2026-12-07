---
title: "explorer.exe returns 1 on success — your spawn wrapper calls it failure"
description: "\"Reveal in folder\" works — Explorer opens with the file selected — but the app logs an error every time, because execFileSync threw on a non-zero exit code."
fp: {"id":"explorer-exits-one","category":"exit-codes","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-explorer","label":"explorer"}],"failsAs":[{"id":"error-exit-code-leak","label":"exit code leak"}],"mechanisms":[{"id":"mechanism-exit-code-propagation","label":"exit code propagation"}],"fixes":[{"id":"workaround-ignore-handoff-exit","label":"ignore handoff exit"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/0c20c014e4a9940f12a36d9e624e325e4d2fc2a8","label":"lidge-jun/cli-jaw@0c20c014e4"},{"url":"https://github.com/lidge-ai/ima2-gen/commit/2b32f9a1de2f95ec16dacd746b91196024cfd971","label":"lidge-ai/ima2-gen@2b32f9a1de"}],"summary":"\"Reveal in folder\" works — Explorer opens with the file selected — but the app logs an error every time, because execFileSync threw on a non-zero exit code.","fixAnchor":"workaround","src":"cases/windows/exit-codes/explorer-exits-one.md","related":[{"id":"pwsh-leaks-lastexitcode","category":"exit-codes","title":"A handled $LASTEXITCODE still fails your CI step","os":["windows","macos","linux"]},{"id":"perl-alarm-raw-wait-status","category":"exit-codes","title":"perl's alarm deadline reports the kill as 3584 under Cygwin perl, so a 128+signal check never matches","os":["windows"]},{"id":"exit-code-vs-dollar-q","category":"exit-codes","title":"$? lies about native commands; check $LASTEXITCODE","os":["windows"]},{"id":"start-process-null-exitcode","category":"exit-codes","title":"a missing Start-Process exit code can turn a failed child into apparent success","os":["windows"]},{"id":"cmd-command-not-found-exit-9009","category":"exit-codes","title":"cmd reports a missing command as exit 9009 instead of a spawn error","os":["windows"]}]}
---

## Symptom

"Reveal in folder" works — Explorer opens with the file selected — but the app
logs an error every time, because execFileSync threw on a non-zero exit code.

## Repro

```js
execFileSync("explorer.exe", ["/select,", "C:\\file.txt"]);
// throws: exit code 1 — yet the window opened correctly
```

## Cause

explorer.exe exits 1 even on success (it hands off to the running shell process
and returns immediately). Exit-code-based success detection is structurally
wrong for this binary.

## Workaround

- Spawn detached, ignore the exit code, treat "spawn succeeded" as success
  (the referenced fire-and-forget fix).
- Generalize: for Windows shell-handoff binaries (explorer, start), never
  encode success as exit 0.

## Sources

- [lidge-jun/cli-jaw@0c20c014e4](https://github.com/lidge-jun/cli-jaw/commit/0c20c014e4a9940f12a36d9e624e325e4d2fc2a8)
- [lidge-ai/ima2-gen@2b32f9a1de](https://github.com/lidge-ai/ima2-gen/commit/2b32f9a1de2f95ec16dacd746b91196024cfd971)
