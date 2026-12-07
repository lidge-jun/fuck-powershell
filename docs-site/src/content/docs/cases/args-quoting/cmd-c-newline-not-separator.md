---
title: "a newline inside cmd /c does not start a second command, so the half of your script after it never runs"
description: "You build a two-line script, hand it to cmd.exe /c, and the second line silently does not run. The exit code is 0, because the first line succeeded."
fp: {"id":"cmd-c-newline-not-separator","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent","ci"],"source":"third-party","repro":"historical","affects":[{"id":"shell-cmd","label":"cmd"},{"id":"env-windows","label":"windows"}],"invokes":[{"id":"command-cmd","label":"cmd"}],"failsAs":[],"mechanisms":[{"id":"mechanism-statement-terminator","label":"statement terminator"}],"fixes":[{"id":"workaround-ampersand-separator","label":"ampersand separator"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/45","label":"lidge-jun/fuck-powershell#45"},{"url":"https://github.com/openai/codex/commit/1f0fe5b8","label":"openai/codex@1f0fe5b8"}],"summary":"You build a two-line script, hand it to cmd.exe /c, and the second line silently does not run. The exit code is 0, because the first line succeeded.","fixAnchor":"workaround","src":"cases/windows/args-quoting/cmd-c-newline-not-separator.md","related":[{"id":"join-semicolon-splits-startprocess","category":"args-quoting","title":"Joining command fragments with '; ' splits Start-Process mid-call","os":["windows"]}]}
---

## Symptom

You build a two-line script, hand it to `cmd.exe /c`, and the second line silently
does not run. The exit code is 0, because the first line succeeded.

The version that costs you a day: line one sources an environment file and line
two dumps the environment. The dump never happens, so you get an empty or stale
environment back and go hunting through your parser for a bug that is not there.

## Repro

```js
const { execFileSync } = require("node:child_process");

execFileSync("cmd.exe", ["/c", "echo first\r\necho second"], { encoding: "utf8" });
// "first" only — the newline ends the command and the remainder is discarded

execFileSync("cmd.exe", ["/c", "echo first & echo second"], { encoding: "utf8" });
// "first" and "second"
```

The POSIX habit that fails:

```sh
sh -c 'echo first
echo second'          # both run
```

## Cause

`cmd.exe /c` takes ONE command, not a script. A newline in the middle of that
string TERMINATES the command rather than separating two of them, and everything
after it is dropped — not run, and not passed along as arguments either. The
first command's output is all you get, which is why the loss is so easy to miss:
the visible result is exactly what a successful single command looks like.

That is a real asymmetry inside cmd.exe itself, not a general rule about Windows:
a `.bat` or `.cmd` FILE is a script, and newlines separate statements there
normally. So the same text works when you write it to a file and fails when you
pass it inline, which is what makes the behavior feel arbitrary.

`sh -c` accepts a whole program, which is why the pattern gets written this way in
cross-platform code in the first place — it is correct on the POSIX branch and the
Windows branch inherits its shape.

## Workaround

Join with `&`, or `&&` when the second command should only run on success:

```js
const line = ["if exist \"%F%\" call \"%F%\" >nul 2>&1", "set"].join(" & ");
execFileSync("cmd.exe", ["/c", line], { encoding: "utf8" });
```

Two details that bite after the fix. Redirection binds to the command it follows,
so `>nul 2>&1` must sit before the `&` that ends its command rather than at the
end of the whole line. And `&` inside a QUOTED argument is data, not a separator,
so a value containing `&` will not accidentally split — which is the same
mechanism that makes `shell: true` dangerous when the value is untrusted.

When the script is genuinely long, write a `.cmd` file and run that. Then newlines
behave the way you expected, and you get comments and labels as a bonus.

---

`cmd-start-ampersand-splits` is this mechanism from the other side: there an `&`
in data splits a command you meant to keep whole. Here a newline that should have
split one silently does not.

## Sources

- [lidge-jun/fuck-powershell#45](https://github.com/lidge-jun/fuck-powershell/issues/45)
- [openai/codex@1f0fe5b8](https://github.com/openai/codex/commit/1f0fe5b8)
