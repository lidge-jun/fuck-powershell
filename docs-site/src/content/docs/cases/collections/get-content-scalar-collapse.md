---
title: "a one-line file makes Get-Content return a String, so [0] gives a character and .Length counts characters"
description: "Code that reads a file and inspects it works perfectly, ships, and then produces nonsense the day the file happens to contain one line. No error — the same expression simply means something different."
fp: {"id":"get-content-scalar-collapse","category":"collections","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-get-content","label":"get content"}],"failsAs":[],"mechanisms":[{"id":"mechanism-collection-unrolling","label":"collection unrolling"}],"fixes":[{"id":"workaround-array-force","label":"array force"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/12","label":"lidge-jun/fuck-powershell#12"}],"summary":"Code that reads a file and inspects it works perfectly, ships, and then produces nonsense the day the file happens to contain one line. No error — the same expression simply means something different.","fixAnchor":"workaround","src":"cases/windows/collections/get-content-scalar-collapse.md","related":[{"id":"if-nativecmd-truthiness","category":"exit-codes","title":"if (nativecmd) branches on whether it PRINTED, so a silent success is falsy and a noisy failure is truthy","os":["windows"]},{"id":"return-does-not-mean-return","category":"collections","title":"return does not mean return - a side-effect cmdlet silently makes your function hand back two values","os":["windows"]}]}
---

## Symptom

Code that reads a file and inspects it works perfectly, ships, and then produces
nonsense the day the file happens to contain **one** line. No error — the same
expression simply means something different.

```powershell
$c = Get-Content log.txt
$c[0]        # two-line file -> "hello"      (first LINE)
             # one-line file -> "h"          (first CHARACTER)
$c.Length    # two-line file -> 2            (line count)
             # one-line file -> 5            (character count)
```

A line-counting script silently becomes a character-counting script.

## Repro

```powershell
[IO.File]::WriteAllText("$env:TEMP\one.txt", "hello")
[IO.File]::WriteAllText("$env:TEMP\two.txt", "hello`nworld")

(Get-Content $env:TEMP\one.txt).GetType().Name   # String
(Get-Content $env:TEMP\two.txt).GetType().Name   # Object[]

$a = Get-Content $env:TEMP\one.txt
$b = Get-Content $env:TEMP\two.txt
"$($a[0]) vs $($b[0])"                           # h vs hello
"$($a.Length) vs $($b.Length)"                   # 5 vs 2
```

And the empty case is a third shape again:

```powershell
[IO.File]::WriteAllText("$env:TEMP\zero.txt", "")
$c = Get-Content $env:TEMP\zero.txt
$null -eq $c        # True     <- not an empty array, actually null
@($c).Count         # 0
```

## Cause

PowerShell **unrolls** collections in the pipeline. A cmdlet returning one object
returns that object, not a one-element array; returning zero objects yields
`$null`. So the return type of `Get-Content` depends on the *contents of the
file*, and `String` happens to support `[0]` and `.Length` with entirely
different semantics from `Object[]`.

That coincidence is what makes it silent. If `String` lacked those members you
would get a clean "method not found"; instead both types answer, and only one is
the answer you meant.

`.Count` is safer than `.Length` — it returned 1 and 2 correctly here — but it
is a PowerShell-added property, not something a reader can rely on seeing in
ported code.

This affects every unrolling cmdlet the same way: `Get-ChildItem`,
`Select-String`, `Import-Csv`, and native command capture. A directory with one
file, a grep with one hit, a tool that logs one line — all the same trap.

## Workaround

```powershell
$c = @(Get-Content log.txt)     # always an array, even for 0 or 1 lines
$c.Count                        # 1
$c[0]                           # "hello"
```

Wrap **every** collection-producing call in `@(...)` at the point of assignment.
Use `-Raw` when you actually want one string:

```powershell
(Get-Content log.txt -Raw).GetType().Name    # String, deliberately
```

---

The archive mentions `Get-Content` only in passing, inside
`ps51-no-and-and`, and nothing covers single-element unrolling. This is
arguably the most-hit PowerShell landmine in scripts ported from bash, because it
is invisible until the data changes shape — the code is never edited, the file is.

Related but distinct from the observation in the `if (nativecmd)` report that
captured command output is a `String` at one line and `Object[]` at two: that is
the same unrolling rule seen from the native-command side. This case documents
the rule itself and the `[0]`/`.Length` semantic collision that makes it silent.

## Environment

`$PSVersionTable`: `5.1.26100.7705`, Edition `Desktop`, Windows 11.

## Sources

- [lidge-jun/fuck-powershell#12](https://github.com/lidge-jun/fuck-powershell/issues/12)
