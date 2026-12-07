---
title: "Execution policy blocks your downloaded installer — irm | iex is the workaround, not a style choice"
description: "A user downloads install.ps1 and runs it. Windows PowerShell refuses: \"running scripts is disabled on this system\" (PSSecurityException, UnauthorizedAccess). The same content pasted into the terminal runs fine —…"
fp: {"id":"execution-policy-file-block","category":"ci-agents","os":["windows"],"versions":"5.1","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"hard-error","context":["interactive","script"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-iex","label":"iex"}],"failsAs":[{"id":"error-pssecurityexception","label":"pssecurityexception"}],"mechanisms":[{"id":"mechanism-execution-policy-gate","label":"execution policy gate"}],"fixes":[{"id":"workaround-irm-iex","label":"irm iex"},{"id":"workaround-process-executionpolicy-bypass","label":"process executionpolicy bypass"},{"id":"workaround-throw-not-exit","label":"throw not exit"}],"unsafe":[{"id":"workaround-machine-execution-policy","label":"machine execution policy"}],"refs":[{"url":"https://github.com/lidge-jun/ima2-gen/commit/1442bd1fa555ebda0db9b2a4a86f48ab504fd122","label":"lidge-jun/ima2-gen@1442bd1fa5"},{"url":"https://github.com/LilMGenius/show-me-the-env/commit/9f5ecac64e96cd4a0a406a1a6de70c48a35e8391","label":"LilMGenius/show-me-the-env@9f5ecac64e"}],"summary":"A user downloads install.ps1 and runs it. Windows PowerShell refuses: \"running scripts is disabled on this system\" (PSSecurityException, UnauthorizedAccess). The same content pasted into the terminal runs fine —…","fixAnchor":"workaround","src":"cases/windows/ci-agents/execution-policy-file-block.md","related":[{"id":"npm-ps1-not-comspec","category":"aliases","title":"npm's .ps1 shim wins the PATH race and nothing can run it","os":["windows"]}]}
---

## Symptom

A user downloads `install.ps1` and runs it. Windows PowerShell refuses:
"running scripts is disabled on this system" (PSSecurityException,
UnauthorizedAccess). The same content pasted into the terminal runs fine —
confusing everyone.

## Repro

```powershell
# Default Windows PowerShell policy is Restricted (client SKUs):
powershell -File .\install.ps1
# File ... cannot be loaded because running scripts is disabled on this system.
```

## Cause

Execution policy gates SCRIPT FILES, not commands: `-File` and `.ps1` dispatch
are blocked under Restricted/AllSigned (and unsigned downloads under
RemoteSigned via Mark-of-the-Web), while in-memory text execution is not. That
asymmetry is why installer one-liners are `irm URL | iex` — piping text into
the session bypasses file policy. It is a distribution constraint, not slop.

## Workaround

- Distribute the documented entrypoint as `irm <url> | iex` (and then follow
  irm-iex-kills-host: the script must `throw`, never `exit`).
- For local runs, `powershell -ExecutionPolicy Bypass -File install.ps1`
  scopes the override to one process — do not change machine policy.
- CI runners set Bypass for `shell: powershell/pwsh` already; this trap bites
  end-user machines, not Actions.

## Sources

- [lidge-jun/ima2-gen@1442bd1fa5](https://github.com/lidge-jun/ima2-gen/commit/1442bd1fa555ebda0db9b2a4a86f48ab504fd122)
- [LilMGenius/show-me-the-env@9f5ecac64e](https://github.com/LilMGenius/show-me-the-env/commit/9f5ecac64e96cd4a0a406a1a6de70c48a35e8391)
