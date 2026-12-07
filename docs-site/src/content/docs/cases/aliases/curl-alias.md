---
title: "curl silently becomes Invoke-WebRequest"
description: "A script or coding agent runs curl -s -o out.json https://api.example.com under Windows PowerShell and gets a parameter-binding error, a prompt hanging on input, or an HTML-ish object instead of a file. The error…"
fp: {"id":"curl-alias","category":"aliases","os":["windows"],"versions":"5.1","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["agent","ci","script"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-curl","label":"curl"},{"id":"command-invoke-webrequest","label":"invoke webrequest"}],"failsAs":[{"id":"error-parameterbinding","label":"parameterbinding"}],"mechanisms":[{"id":"mechanism-alias-shadowing","label":"alias shadowing"}],"fixes":[{"id":"workaround-curl-exe","label":"curl exe"}],"unsafe":[],"refs":[{"url":"https://github.com/PowerShell/PowerShell/pull/1901","label":"PowerShell/PowerShell#1901"},{"url":"https://github.com/lidge-jun/opencodex/commit/760b287bc5287c8f631d6500b738fad53679e6e4","label":"lidge-jun/opencodex@760b287bc5"}],"summary":"A script or coding agent runs curl -s -o out.json https://api.example.com under Windows PowerShell and gets a parameter-binding error, a prompt hanging on input, or an HTML-ish object instead of a file. The error…","fixAnchor":"workaround","src":"cases/windows/aliases/curl-alias.md","related":[{"id":"ps51-vs-7-split","category":"versions","title":"powershell.exe and pwsh are different languages wearing one syntax","os":["windows"]},{"id":"timeout-is-not-a-command-wrapper","category":"aliases","title":"timeout waits for a keypress instead of bounding a command, and Git's GNU timeout shadows it by PATH order","os":["windows"]},{"id":"piped-iex-drops-params","category":"args-quoting","title":"irm | iex cannot pass parameters — your -Switch goes to iex, not the script","os":["windows"]},{"id":"english-and-not-separator","category":"args-quoting","title":"The English word 'and' is not a statement separator","os":["windows"]},{"id":"utf8-bom-still-breaks-grep","category":"encoding","title":"the recommended fix still breaks anchored grep - Out-File -Encoding utf8 writes a BOM, and utf8NoBOM does not exist on 5.1","os":["windows"]}]}
---

## Symptom

A script or coding agent runs `curl -s -o out.json https://api.example.com` under
Windows PowerShell and gets a parameter-binding error, a prompt hanging on input, or
an HTML-ish object instead of a file. The error mentions `Invoke-WebRequest`
parameters, not curl — which sends you debugging the wrong tool.

## Repro

```powershell
# Windows PowerShell 5.1
Get-Command curl          # -> Alias  curl -> Invoke-WebRequest
curl -s https://example.com
# Invoke-WebRequest : Parameter cannot be processed because the parameter name 's'
# is ambiguous. Possible matches include: -SessionVariable -SkipCertificateCheck ...
```

Observed live: an AI agent driving a Slack integration issued `curl` for an API
round-trip; PowerShell resolved the alias, the flags bound to Invoke-WebRequest
parameters, and the call failed with an error that pointed nowhere near the cause.

## Cause

Windows PowerShell 5.1 ships `curl` and `wget` as built-in aliases for
`Invoke-WebRequest`. An upstream attempt to remove them (PR #1901) was closed
unmerged for compatibility; 5.1 keeps the aliases forever. PowerShell 7 removed
them on all platforms, so the same command behaves differently across versions.

## Workaround

- Call `curl.exe` explicitly — the `.exe` suffix bypasses alias resolution.
- Or use `Invoke-RestMethod`/`Invoke-WebRequest` with native parameters on purpose.
- Agent system prompts targeting Windows should ban bare `curl`/`wget`.

## Sources

- [PowerShell/PowerShell#1901](https://github.com/PowerShell/PowerShell/pull/1901)
- [lidge-jun/opencodex@760b287bc5](https://github.com/lidge-jun/opencodex/commit/760b287bc5287c8f631d6500b738fad53679e6e4)
