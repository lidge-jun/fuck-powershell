---
title: "Double-quoted regex interpolates $vars — and backslash won't save you"
description: "A test asserts against a regex like \"SetEnvironmentVariable\\(\\$entries...\" in a double-quoted string. Under Set-StrictMode it explodes with \"variable '\\$entries' cannot be retrieved\" — or worse, without StrictMode it…"
fp: {"id":"dq-regex-interpolates","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["script","ci"],"source":"first-party","repro":"verified","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-match","label":"match"},{"id":"command-set-strictmode","label":"set strictmode"}],"failsAs":[{"id":"error-unset-variable","label":"unset variable"}],"mechanisms":[{"id":"mechanism-string-interpolation","label":"string interpolation"}],"fixes":[{"id":"workaround-single-quote-regex","label":"single quote regex"}],"unsafe":[{"id":"workaround-escape-more-quotes","label":"escape more quotes"}],"refs":[{"url":"https://github.com/lidge-jun/cli-jaw/commit/3d198e2b80ddb13d02ce63b65e5c88a25b428009","label":"lidge-jun/cli-jaw@3d198e2b80"}],"summary":"A test asserts against a regex like \"SetEnvironmentVariable\\(\\$entries...\" in a double-quoted string. Under Set-StrictMode it explodes with \"variable '\\$entries' cannot be retrieved\" — or worse, without StrictMode it…","fixAnchor":"workaround","src":"cases/windows/args-quoting/dq-regex-interpolates.md","related":[{"id":"dollar-backslash-vars","category":"args-quoting","title":"\\ and \\ are real variable names, so sed backreferences and price ranges are deleted en route to the child","os":["windows"]},{"id":"prose-as-unknown-flags","category":"args-quoting","title":"when a CLI reports your prose as unknown flags, PowerShell shredded the argument - not the CLI","os":["windows"]}]}
---

## Symptom

A test asserts against a regex like `"SetEnvironmentVariable\(\$entries..."` in a
double-quoted string. Under `Set-StrictMode` it explodes with "variable
'\$entries' cannot be retrieved" — or worse, without StrictMode it silently
matches garbage because \$entries expanded to nothing.

## Repro

```powershell
Set-StrictMode -Version Latest
$text -match "pattern(\$entries -join)"
# ERROR: The variable '$entries' cannot be retrieved because it has not been set.
# The backslash did NOT escape the dollar — \ is not an escape char in PowerShell.
```

## Cause

Two habits from other languages collide: PowerShell interpolates `$var` inside
DOUBLE-quoted strings, and its escape character is the backtick — backslash has
no escaping power. A regex written for .NET/PCRE with `\$` still interpolates.
The variable expands at string-construction time, before the regex engine sees
anything.

## Workaround

- Write regexes that mention `$` in SINGLE quotes: `'pattern(\$entries)'` —
  no interpolation, backslash reaches the regex engine intact.
- If double quotes are unavoidable, escape with backtick: `"\`$entries"`.

## Sources

- [lidge-jun/cli-jaw@3d198e2b80](https://github.com/lidge-jun/cli-jaw/commit/3d198e2b80ddb13d02ce63b65e5c88a25b428009)
