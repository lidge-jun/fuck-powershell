---
title: "when a CLI reports your prose as unknown flags, PowerShell shredded the argument - not the CLI"
description: "You pass a multi-line document to a CLI as one argument. The receiving tool reports a usage error naming fragments of your prose as if they were flags:"
fp: {"id":"prose-as-unknown-flags","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["agent","ci","interactive"],"source":"first-party","repro":"verified","affects":[{"id":"runtime-node","label":"node"},{"id":"shell-powershell-51","label":"powershell 51"},{"id":"shell-pwsh-7","label":"pwsh 7"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-gh","label":"gh"},{"id":"command-node","label":"node"}],"failsAs":[{"id":"error-unknown-arguments","label":"unknown arguments"}],"mechanisms":[{"id":"mechanism-native-argv-rebuild","label":"native argv rebuild"},{"id":"mechanism-string-interpolation","label":"string interpolation"}],"fixes":[{"id":"workaround-file-payload","label":"file payload"},{"id":"workaround-ps-native-argument-passing","label":"ps native argument passing"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/4","label":"lidge-jun/fuck-powershell#4"}],"summary":"You pass a multi-line document to a CLI as one argument. The receiving tool reports a usage error naming fragments of your prose as if they were flags:","fixAnchor":"workaround","src":"cases/windows/args-quoting/prose-as-unknown-flags.md","related":[{"id":"dollar-backslash-vars","category":"args-quoting","title":"\\ and \\ are real variable names, so sed backreferences and price ranges are deleted en route to the child","os":["windows"]},{"id":"dq-regex-interpolates","category":"args-quoting","title":"Double-quoted regex interpolates $vars — and backslash won't save you","os":["windows"]},{"id":"oss-native-arg-quoting","category":"args-quoting","title":"Embedded quotes and empty args vanish before native commands see them","os":["windows"]},{"id":"backslash-quote-ends-span","category":"args-quoting","title":"escaping a quote ENDS the quoted span, so one JSON argument silently becomes several","os":["windows"]},{"id":"systemctl-value-unsupported-old-systemd","category":"versions","title":"Older systemctl rejects the show --value option","os":["linux"]}]}
---

## Symptom

You pass a multi-line document to a CLI as one argument. The receiving tool
reports a *usage error* naming fragments of your prose as if they were flags:

```
gh: unknown arguments ["is" "not" "installed and `EINVAL` reads as bad" "arguments..."]
```

It reads like the CLI mis-parsed its own flags. It didn't. Your single argument
was shredded into many before the CLI was even started, and the pieces that
survive are the ones between your quote characters.

## Repro

```powershell
$body = Get-Content notes.md -Raw    # contains: he said "hello there" to me
gh issue create --title t --body $body
# -> unknown arguments ["hello" "there"]
```

Same shape with `node -e`, where escapes are eaten before Node sees them:

```powershell
node -e "const s='a';console.log(s.split(/\r?\n/).length)"
# SyntaxError: Invalid regular expression: missing /
# — the \r\n became a REAL newline inside the -e string
```

## Cause

PowerShell rebuilds a command line for native processes and re-quotes by
heuristic. Embedded double quotes are consumed as delimiters rather than passed
through, so one argument becomes N. Escape sequences inside a double-quoted
PowerShell string are expanded by PowerShell first, so what the child receives is
not what you typed.

The tell is that the error names *your content* as arguments. Any time a CLI
complains about words from your prose, stop debugging the CLI.

## Workaround

- Never inline prose or code as an argument. Use the file-based flag every good
  CLI provides: `gh issue create --body-file notes.md`, `git commit -F msg.txt`.
- For `node -e`, put the script in a `.mjs` file and run it. Escape sequences in
  a here-string or a file are safe; escape sequences in `-e "..."` are not.
- On 7.2+, `$PSNativeCommandArgumentPassing = 'Standard'` fixes the argument
  vector, but it does nothing for the `-e` case, which is PowerShell's own string
  parsing.

---

`oss-native-arg-quoting` documents the mechanism (quotes stripped, empty args
dropped). This entry is the *diagnostic*: what the failure looks like from the
outside, and why the error message points at the wrong program. That framing is
what an agent needs, because the visible symptom is a CLI usage error rather than
anything resembling a quoting problem.

## Real-world hit

Filing the first issue in this repository failed exactly this way — `gh issue
create --body "$text"` shredded the markdown into flags. Switching to
`--body-file` fixed it.

## Sources

- [lidge-jun/fuck-powershell#4](https://github.com/lidge-jun/fuck-powershell/issues/4)
