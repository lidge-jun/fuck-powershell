---
title: "if (nativecmd) branches on whether it PRINTED, so a silent success is falsy and a noisy failure is truthy"
description: "You write the thing every other shell taught you:"
fp: {"id":"if-nativecmd-truthiness","category":"exit-codes","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"}],"invokes":[{"id":"command-node","label":"node"}],"failsAs":[],"mechanisms":[{"id":"mechanism-output-truthiness","label":"output truthiness"},{"id":"mechanism-collection-unrolling","label":"collection unrolling"}],"fixes":[{"id":"workaround-lastexitcode-gate","label":"lastexitcode gate"},{"id":"workaround-array-force","label":"array force"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/11","label":"lidge-jun/fuck-powershell#11"}],"summary":"You write the thing every other shell taught you:","fixAnchor":"workaround","src":"cases/windows/exit-codes/if-nativecmd-truthiness.md","related":[{"id":"get-content-scalar-collapse","category":"collections","title":"a one-line file makes Get-Content return a String, so [0] gives a character and .Length counts characters","os":["windows"]},{"id":"return-does-not-mean-return","category":"collections","title":"return does not mean return - a side-effect cmdlet silently makes your function hand back two values","os":["windows"]}]}
---

## Symptom

You write the thing every other shell taught you:

```powershell
if (mytool --check) { "ok" } else { "failed" }
```

It answers confidently and it is **backwards**. A tool that succeeded silently
reports failure; a tool that failed loudly reports success.

## Repro

```powershell
if (node -e "process.exit(0)") { "truthy" } else { "falsy" }
# falsy      <- succeeded, reported as failure

if (node -e "process.exit(1)") { "truthy" } else { "falsy" }
# falsy      <- failed; right answer, wrong reason

if (node -e "console.log('x'); process.exit(1)") { "truthy" } else { "falsy" }
# truthy     <- FAILED, reported as success
```

Full truth table, with `$LASTEXITCODE` shown for contrast:

| tool behaviour | exit | `if (...)` says | correct? |
|---|---|---|---|
| silent, succeeds | 0 | falsy | **no** |
| silent, fails | 1 | falsy | by accident |
| prints output, fails | 1 | **truthy** | **no** |
| prints output, succeeds | 0 | truthy | by accident |

The condition tracks **whether the command printed anything**, not whether it
worked.

## Cause

A native command in a PowerShell expression evaluates to its captured *output*,
not its exit status. The `if` then applies normal truthiness to that value: an
empty result is false, a non-empty string or array is true. Exit codes never
enter the expression.

This is worse than a missing feature, because the failure correlates with
verbosity. Quiet, well-behaved tools — the ones that print nothing on success —
are precisely the ones this always gets wrong.

### A related surprise in the same area

The captured value's **type changes with the number of output lines**:

```powershell
$o = node -e "console.log('one')"
$o.GetType().Name           # String

$o = node -e "console.log('a'); console.log('b')"
$o.GetType().Name           # Object[]
$o.Length                   # 2
```

So `$o -eq "expected"`, `$o.Trim()` and `$o.Length` all mean different things
depending on how much the tool decided to say. A one-line log message turns a
working comparison into an array membership test.

## Workaround

```powershell
node -e "process.exit(1)"
if ($LASTEXITCODE -eq 0) { "ok" } else { "failed with $LASTEXITCODE" }
# failed with 1
```

Run the command as a **statement**, then branch on `$LASTEXITCODE` on the next
line. Never put a native command inside `if (...)`, `while (...)`, `-and` or
`-or`. When you need the output too, capture it separately and force an array
with `@(...)` so the type stops depending on line count.

---

`exit-code-vs-dollar-q` covers `$?` lying about native commands and prescribes
`$LASTEXITCODE`. This case is the shape people actually write — the native
command placed *directly* in the condition — where `$?` is never consulted at
all and the branch is decided by output volume. The output-type-changes-with-
line-count behaviour is not recorded anywhere in the archive either.

## Environment

`$PSVersionTable`: `5.1.26100.7705`, Edition `Desktop`, Windows 11, Node 22.14.

## Sources

- [lidge-jun/fuck-powershell#11](https://github.com/lidge-jun/fuck-powershell/issues/11)
