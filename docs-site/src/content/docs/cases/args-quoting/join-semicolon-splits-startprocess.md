---
title: "Joining command fragments with '; ' splits Start-Process mid-call"
description: "An elevation launcher builds one Start-Process invocation from string fragments and joins them with \"; \". The elevated process starts — but without its arguments and without the UAC verb, so the elevated action silently…"
fp: {"id":"join-semicolon-splits-startprocess","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-start-process","label":"start process"}],"failsAs":[],"mechanisms":[{"id":"mechanism-statement-terminator","label":"statement terminator"}],"fixes":[{"id":"workaround-space-join-params","label":"space join params"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/opencodex/commit/ac8c0d2dfdae12904d6ed818763bc069cdb84764","label":"lidge-jun/opencodex@ac8c0d2dfd"},{"url":"https://github.com/lidge-jun/opencodex/commit/ebf947ec579a4750b261e3247aabd7a5675b3764","label":"lidge-jun/opencodex@ebf947ec57"}],"summary":"An elevation launcher builds one Start-Process invocation from string fragments and joins them with \"; \". The elevated process starts — but without its arguments and without the UAC verb, so the elevated action silently…","fixAnchor":"workaround","src":"cases/windows/args-quoting/join-semicolon-splits-startprocess.md","related":[{"id":"cmd-c-newline-not-separator","category":"args-quoting","title":"a newline inside cmd /c does not start a second command, so the half of your script after it never runs","os":["windows"]}]}
---

## Symptom

An elevation launcher builds one `Start-Process` invocation from string
fragments and joins them with `"; "`. The elevated process starts — but without
its arguments and without the UAC verb, so the elevated action silently does the
wrong thing (or nothing).

## Repro

```js
// Generator code building a PowerShell command line:
const cmd = ["Start-Process -FilePath 'app.exe'", "-ArgumentList 'install'", "-Verb RunAs"].join("; ");
// Produces: Start-Process -FilePath 'app.exe'; -ArgumentList 'install'; -Verb RunAs
// → Start-Process runs with NO args; the rest are separate (broken) statements.
```

## Cause

`;` is PowerShell's statement terminator. A generator that joins PARAMETER
fragments of one call with `"; "` inserts statement boundaries mid-command.
Each fragment after the first is parsed as a new statement starting with a
parameter token — a parse error at best, a silently degraded `Start-Process`
at worst.

## Workaround

- Join parameter tokens of a single call with spaces (or build an array and
  splat); place `;` only BETWEEN complete statements.
- The fix joined fragments with "" and kept `;` only after the complete
  `Start-Process ... -Wait`.

## Sources

- [lidge-jun/opencodex@ac8c0d2dfd](https://github.com/lidge-jun/opencodex/commit/ac8c0d2dfdae12904d6ed818763bc069cdb84764)
- [lidge-jun/opencodex@ebf947ec57](https://github.com/lidge-jun/opencodex/commit/ebf947ec579a4750b261e3247aabd7a5675b3764)
