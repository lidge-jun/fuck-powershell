---
title: "Git Bash rewrites /c into C:/ before the child sees it, so the cmd hop that fixed PowerShell breaks the moment bash is in the chain"
description: "You added cmd /c in front of a command to make it survive PowerShell (ps-quoted-path-is-expression). It works. Then the same line runs somewhere with Git Bash in the chain, and cmd.exe reports a command it has never…"
fp: {"id":"msys-rewrites-slash-args","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["agent","ci","script"],"source":"third-party","repro":"verified","affects":[{"id":"shell-cmd","label":"cmd"},{"id":"env-windows","label":"windows"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-cmd","label":"cmd"}],"failsAs":[{"id":"error-command-not-recognized","label":"command not recognized"}],"mechanisms":[{"id":"mechanism-msys-path-conversion","label":"msys path conversion"}],"fixes":[{"id":"workaround-msys-no-pathconv","label":"msys no pathconv"},{"id":"workaround-per-dispatcher-command","label":"per dispatcher command"}],"unsafe":[],"refs":[{"url":"https://github.com/LilMGenius/win-hooks/blob/53584f9685bfe62051a5dd8130875698adceb6ce/AGENTS.md","label":"LilMGenius/win-hooks: AGENTS.md"},{"url":"https://github.com/LilMGenius/win-hooks/commit/0be564a1ed7d8d35e61d31e8b1a5a76d924a33bf","label":"LilMGenius/win-hooks@0be564a1ed"},{"url":"https://github.com/goat-si/goat/commit/cf758e9a1b10e12481d19520b8ae2559adf63f63","label":"goat-si/goat@cf758e9a1b"}],"summary":"You added cmd /c in front of a command to make it survive PowerShell (ps-quoted-path-is-expression). It works. Then the same line runs somewhere with Git Bash in the chain, and cmd.exe reports a command it has never…","fixAnchor":"workaround","src":"cases/windows/args-quoting/msys-rewrites-slash-args.md","related":[{"id":"cmd-lf-drops-first-byte","category":"encoding","title":"a batch file saved with Unix line endings makes cmd.exe eat the first byte of lines, so npm becomes pm and powershell becomes hell","os":["windows"]},{"id":"bomless-bat-oem-codepage","category":"encoding","title":"a batch file with a non-ASCII path dies with 9009, and adding a BOM to fix it fuses onto the first line and kills it differently","os":["windows"]},{"id":"macos-system-bash-and-gnu-timeout","category":"versions","title":"A macOS runner can lack GNU timeout and Bash mapfile","os":["macos"]},{"id":"browser-env-cmd-wrapper-splits-url","category":"args-quoting","title":"BROWSER pointing at a .cmd wrapper opens the login page with the URL cut at the first &","os":["windows"]},{"id":"cmd-command-not-found-exit-9009","category":"exit-codes","title":"cmd reports a missing command as exit 9009 instead of a spawn error","os":["windows"]}]}
---

## Symptom

You added `cmd /c` in front of a command to make it survive PowerShell
(`ps-quoted-path-is-expression`). It works. Then the same line runs somewhere with
Git Bash in the chain, and cmd.exe reports a command it has never heard of — or
starts interpreting your first real argument as a switch. The `/c` never arrived.

## Repro

Give a child something that prints its own argv, and look at what it received:

```bash
# argv.js is: console.log('ARGV=' + JSON.stringify(process.argv.slice(2)))
bash -c 'node argv.js /c /tmp/x //c'
#   -> ARGV=["C:/","C:/Users/you/AppData/Local/Temp/x","/c"]

MSYS_NO_PATHCONV=1 bash -c 'node argv.js /c /tmp/x //c'
#   -> ARGV=["/c","/tmp/x","//c"]
```

One line shows all three behaviours at once. `/c` becomes `C:/`. A genuine POSIX
path is translated to its Windows equivalent, which is the feature this exists for.
And `//c` — the documented escape — arrives as `/c`, which is what you wanted.

Measured with `C:\Program Files\Git\bin\bash.exe`.

## Cause

MSYS2, which Git for Windows is built on, converts arguments that look like POSIX
paths when it launches a child that is not itself an MSYS program. The conversion
is correct and necessary for `/tmp/x`; the trouble is that a lone `/c` is
indistinguishable from an absolute path whose root is one character long.

The conversion happens in the launcher, before the child's command line is built,
so no amount of quoting *inside* the command reaches it. Single quotes, double
quotes, backslashes — all of them are consumed by bash first and the surviving
argument is still a POSIX-shaped path.

## Workaround

Either tell MSYS not to convert, or write the argument in the form it leaves alone:

```bash
MSYS_NO_PATHCONV=1 cmd /c "C:/tool.cmd" sessionstart   # disable conversion
cmd //c "C:/tool.cmd" sessionstart                      # the // escape
```

Both are measured above. `MSYS_NO_PATHCONV=1` is a blunt instrument — it disables
conversion for every argument in that invocation, including the ones you wanted
converted — so prefer it when you control the whole command and `//c` when you do not.

The better fix is one level up: stop emitting a single line and hoping. Decide the
prefix per dispatcher. win-hooks does exactly this — its Codex hook reference
carries `cmd /c` because Codex hands the command to a PowerShell, and its Claude
hook reference deliberately does not, because Claude's chain can include Git Bash.
Two consumers, two strings, one rule written down next to each.

## Why this is worth a case of its own

The two fixes point in opposite directions. `ps-quoted-path-is-expression` says add
`cmd /c`; this case says a `cmd /c` is destroyed by a bash hop. Neither is wrong,
and an agent that has read only one of them will apply it everywhere and break the
other half of the matrix. If you are emitting a command that a host will dispatch,
you need both facts at the same time.

## Sources

- [LilMGenius/win-hooks: AGENTS.md](https://github.com/LilMGenius/win-hooks/blob/53584f9685bfe62051a5dd8130875698adceb6ce/AGENTS.md)
- [LilMGenius/win-hooks@0be564a1ed](https://github.com/LilMGenius/win-hooks/commit/0be564a1ed7d8d35e61d31e8b1a5a76d924a33bf)
- [goat-si/goat@cf758e9a1b](https://github.com/goat-si/goat/commit/cf758e9a1b10e12481d19520b8ae2559adf63f63)
