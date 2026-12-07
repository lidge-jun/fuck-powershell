---
title: "Appending to $env:Path and saving to User PATH copies Machine PATH in"
description: "After an installer \"adds one directory to PATH\", the user's User PATH suddenly contains the entire system PATH — duplicated. Future Machine PATH changes get shadowed by the stale copy, and the PATH grows every time the…"
fp: {"id":"envpath-pollutes-user","category":"env-paths","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-setenvironmentvariable","label":"setenvironmentvariable"}],"failsAs":[],"mechanisms":[{"id":"mechanism-registry-env-snapshot","label":"registry env snapshot"}],"fixes":[{"id":"workaround-scope-read-path","label":"scope read path"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/f0020c663e8fe8e828053851a034377b8d0ff825","label":"lidge-jun/cli-jaw@f0020c663e"},{"url":"https://github.com/lidge-jun/cli-jaw/commit/514f9a9cd0f3d40e37578fa641c33dec9aadff37","label":"lidge-jun/cli-jaw@514f9a9cd0"}],"summary":"After an installer \"adds one directory to PATH\", the user's User PATH suddenly contains the entire system PATH — duplicated. Future Machine PATH changes get shadowed by the stale copy, and the PATH grows every time the…","fixAnchor":"workaround","src":"cases/windows/env-paths/envpath-pollutes-user.md","related":[{"id":"session-path-stale","category":"env-paths","title":"Installed a tool, still 'not found' — your session's PATH is a snapshot","os":["windows"]}]}
---

## Symptom

After an installer "adds one directory to PATH", the user's User PATH suddenly
contains the entire system PATH — duplicated. Future Machine PATH changes get
shadowed by the stale copy, and the PATH grows every time the pattern runs.

## Repro

```powershell
# The innocent-looking pattern:
[Environment]::SetEnvironmentVariable('Path', $env:Path + ';C:\tools', 'User')
# $env:Path is the MERGED Machine+User view — you just wrote all of it into User.
```

## Cause

`$env:Path` is the process-level merge of Machine and User PATH. Using it as
the base for a User-scope write permanently copies every Machine entry into the
User value. The corruption is silent and compounds across installers.

## Workaround

```powershell
$userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
if ($userPath -notlike "*C:\tools*") {
  [Environment]::SetEnvironmentVariable('Path', "$userPath;C:\tools", 'User')
}
```

Read the specific scope, append only the missing entry. The referenced fix
replaced the merged-view guidance with exactly this scope-read pattern.

## Sources

- [lidge-jun/cli-jaw@f0020c663e](https://github.com/lidge-jun/cli-jaw/commit/f0020c663e8fe8e828053851a034377b8d0ff825)
- [lidge-jun/cli-jaw@514f9a9cd0](https://github.com/lidge-jun/cli-jaw/commit/514f9a9cd0f3d40e37578fa641c33dec9aadff37)
