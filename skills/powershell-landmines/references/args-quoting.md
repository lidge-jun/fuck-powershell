
# adb shell joins its arguments with spaces without escaping, and the device's sh parses the line again, so a path with a space or quote splits

Applies: android
Seen on: android not-observed · AOSP adb/commandline.cpp joins shell arguments with spaces and does not escape them

## Symptom

`adb push "part one.mp3" /data/local/tmp/` works, and a following
`adb shell chmod 644 "/data/local/tmp/part one.mp3"` acts on two names, `/data/local/tmp/part`
and `one.mp3`, neither of which exists. Host-side quoting looked correct, and spawning adb with
an argv array looked safer still. A name holding `;` or `$(...)` runs that text on the device.

## Repro

Derived from adb's source; not run on a device here (no Android SDK on this machine).
libretto#130 reproduces the shape with a stand-in adb that, like adb, hands the joined line to
`sh -c` (`chmod: cannot access '…/part': No such file or directory`, and `Syntax error:
Unterminated quoted string` for a name with an apostrophe):

```
adb push "part one.mp3" /data/local/tmp/            # the remote path is taken literally
adb shell chmod 644 "/data/local/tmp/part one.mp3"  # the device sh sees: chmod 644 /data/local/tmp/part one.mp3
```

## Cause

adb's client builds the shell command with
`android::base::Join(std::vector<const char*>(argv, argv + argc), ' ')` under the comment
"We don't escape here, just like ssh(1)" (commandline.cpp, line 810 at android-cts-7.0_r18).
The device's `/system/bin/sh` then parses that one line. Host quotes are consumed by the host
shell (or never existed, with an argv array), so spaces split words and `;`, `$(...)` or `*` are
interpreted on the device. adb's own wrappers in the same file (the logcat command, among others)
`escape_arg` every argument they forward for this reason; appium-adb#905 quoted activity-start arguments the
same way.

## Workaround

Quote each argument for a POSIX shell before handing it to `adb shell` (single quotes, with
`'` written as `'\''`), even when you spawn adb with an argv array. Better, avoid the second
parse: `adb push`/`adb pull` take paths literally, and fixed scripts on the device can read
values from a file instead of the command line.


---


# adb shell input text turns every %s into a space and has no escape, and a raw space ends the argument

Applies: android
Seen on: android 4.4.2 physical · appium/appium#8306; android version-unrecorded · google/artemis#160

## Symptom

An agent types text with `adb shell input text ...` and the field shows something else:
`Hello %s` arrives as `Hello  `, `50%sale` as `50 ale` (artemis#160), and text with
several spaces loses words after a naive escape replaced only the first space (appium#8306).

## Repro

Reported in artemis#160 and appium#8306 (not run here: no Android SDK on this machine):

```
adb shell input text 'Hello%sworld'   # types: Hello world
adb shell input text '50%sale'        # types: 50 ale
```

## Cause

Two layers. The device shell re-parses the `adb shell` line, so a raw space splits the text
into separate arguments (see android-adb-shell-args-reparsed-by-device-shell); the convention
is therefore to send spaces as `%s`. Then `input text` itself (`InputShellCommand`) replaces
every `%s` with a space and offers no escape: `%%s` still yields `% ` (artemis#160).

## Workaround

Encode spaces as `%s`, shell-escape the rest for the device shell, and replace every
occurrence (a global replace, not the first). To type a literal `%s`, split the text at it so
one `input text` call ends with `%` and the next starts with `s` (artemis#161). For arbitrary
or non-ASCII text, prefer the clipboard or an input-method based path over `input text`.


---


# escaping a quote ENDS the quoted span, so one JSON argument silently becomes several

## Symptom

You pass a JSON payload to a CLI as one argument. The tool answers
`invalid JSON` — or worse, silently receives a *different* number of arguments
than you passed. Every escaping trick you try fails a slightly different way, so
it feels like the CLI is broken.

It isn't. Escaping a double quote in PowerShell **ends the quoted region**, so
the first space after it becomes an argument separator.

## Repro

Probe that prints the child's raw argv:

```js
// argv.mjs
const args = process.argv.slice(2);
console.log("argc=" + args.length);
args.forEach((a, i) => console.log(i + ": " + JSON.stringify(a)));
```

```powershell
# A — single quotes: every double quote is eaten
node argv.mjs --attest '{"a":"b"}'
# argc=2 / 1: "{a:b}"                      <- not JSON anymore

# B — backslash-escaped, no space in the value: survives
node argv.mjs --attest '{\"a\":\"b\"}'
# argc=2 / 1: "{\"a\":\"b\"}"                 <- looks like the fix!

# C — same escaping, ONE space in the value: splits
node argv.mjs --attest '{\"a\":\"b c\"}'
# argc=3 / 1: "{\"a\":\"b"  2: "c\"}"          <- one arg became two

# D — control: plain quoted string with spaces is fine
node argv.mjs "b c d"
# argc=1 / 0: "b c d"
```

B is the trap. It works, you ship it, and it breaks the first time a value
contains a space — which for a `--message`, `--body` or `--did` field is
immediately.

## Every "obvious" workaround also fails

```powershell
$j = '{"a":"b c"}'; node argv.mjs --attest $j            # 1: "{a:b c}"   quotes stripped
$j = @'
{"a":"b c"}
'@; node argv.mjs --attest $j                            # 1: "{a:b c}"   here-string does not help
$j = @{a="b c"} | ConvertTo-Json -Compress
node argv.mjs --attest $j                                # quotes stripped too
node argv.mjs --% --attest {"a":"b c"}                   # argc=3, and it swallowed "2>&1" as an argument
```

Building *valid* JSON in PowerShell does not help, because the damage happens
when the argument vector is rebuilt for the native process, after your variable
is correct.

`--%` deserves its own warning: it stops parsing for everything that follows,
so your redirection operators become literal arguments.

## Cause

PowerShell rebuilds a command line for native processes and re-quotes by
heuristic. A backslash-escaped `\"` reaches that rebuilder as a *real* quote
character, which closes the quoted span; the remainder of the value is then
treated as unquoted text and split on whitespace. Single quotes take the opposite
path — the quotes never survive at all.

## Workaround

Use PowerShell's own doubling escape **inside single quotes**:

```powershell
$j = '{""from"":""P"",""did"":""two words here""}'
node -e "console.log(JSON.parse(process.argv[1]))" $j
# -> { from: 'P', did: 'two words here' }     parses correctly
```

Better, avoid argv entirely for structured payloads:

```powershell
# file transport
'{"a":"b c"}' | Set-Content -Encoding utf8 $env:TEMP\p.json
mytool --attest-file $env:TEMP\p.json

# base64 transport, when the tool supports it
$b = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($j))
mytool --attest-b64 $b
```

If you are designing the CLI: ship a `--x-file` flag. On Windows it is not a
convenience, it is the only reliable channel for anything containing a space and
a quote.

---

`oss-native-arg-quoting` documents that quotes get stripped and empty args
vanish. This case is the follow-on that bites *after* you read that one and start
escaping: the escape appears to work, and then silently changes your argument
count the moment a value contains a space. The doubled-quote-inside-single-quotes
workaround is not recorded anywhere in the archive.

## Environment

`$PSVersionTable`: `5.1.26100.7705`, Edition `Desktop`, Windows 11, Node 22.14.


---


# BROWSER pointing at a .cmd wrapper opens the login page with the URL cut at the first &

## Symptom

You set `BROWSER` to a small `.cmd` wrapper so a CLI's login flow opens the
browser you want, or records the URL for a headless session. The login page
then complains that `redirect_uri` or `state` is missing, and the terminal
shows cmd.exe errors for parts of the URL:

```
'redirect_uri' is not recognized as an internal or external command,
operable program or batch file.
'state' is not recognized as an internal or external command,
operable program or batch file.
```

The wrapper itself received only the part of the URL before the first `&`.

## Repro

Verified on Windows 11 build 26200 with Python 3.13.2 and Node 22.14.0.
`open-url.cmd` only records its arguments:

```bat
@echo off
>>"%~dp0browser.log" echo CMD-ARGS=[%*]
```

```text
URL = https://example.com/oauth/authorize?client_id=abc&redirect_uri=http%3A%2F%2Flocalhost%3A1455%2Fcb&state=xyz

BROWSER=C:\...\open-url.cmd, Python webbrowser.open(URL)  -> False
  browser.log: CMD-ARGS=[https://example.com/oauth/authorize?client_id=abc]
  stderr:      'redirect_uri' is not recognized ...  'state' is not recognized ...

BROWSER=C:\...\open-url.cmd, Node spawnSync(BROWSER, [URL])               -> error EINVAL, nothing logged
BROWSER=C:\...\open-url.cmd, Node spawnSync(BROWSER, [URL], {shell:true}) -> status 1, same truncated log, same stderr

BROWSER=C:\...\open-url.exe (a compiled forwarder), Python and Node shell-less
  browser.log: EXE-ARGS=[https://example.com/oauth/authorize?client_id=abc&redirect_uri=http%3A%2F%2Flocalhost%3A1455%2Fcb&state=xyz]
```

The Python runs limited `webbrowser._tryorder` to the `BROWSER` entry so a
failure could not fall back to the real default browser. Without that limit,
`webbrowser.open` moves on to the next registered browser whenever one returns
False (lines 92-95 of the same `webbrowser.py`; read from source, not probed),
so the login may still appear to work after printing the cmd.exe errors, opened
in a different browser than the one you configured.

## Cause

Nothing in this chain escapes the URL for cmd.exe, and you cannot add the
escaping yourself, because the program that reads `BROWSER` builds the command
line.

- Windows has no direct way to execute a `.cmd` or `.bat` file: CreateProcess
  documents that a batch file runs under the command interpreter. cmd.exe then
  re-parses the whole line, and `&` is its command separator, so everything
  after the first `&` becomes a second and third command.
- Python's `webbrowser` reads `BROWSER` as an `os.pathsep`-separated list
  (`;` on Windows). The probe's wrapper path (no `%s`, no registered browser
  name, no registered controller matching its basename) became a
  `GenericBrowser`, which runs `subprocess.Popen([value, url])` with no shell
  and no cmd escaping. A value that names a registered browser can select that
  browser's controller instead, and one whose executable basename matches a
  registered browser can get a cloned controller when `_synthesize` finds the
  executable and that browser has a controller instance.
- Node refuses to spawn a `.cmd` without a shell (EINVAL), and with
  `shell: true` it joins argv for cmd.exe without escaping `&`.

OAuth authorize URLs often carry several `&`-separated parameters, so login
flows are where this shows first.

## Workaround

- Point `BROWSER` at a real executable. A tiny compiled forwarder that passes
  its arguments on (or your browser's own `.exe`) received the full URL from
  Python's `webbrowser` and from Node's shell-less spawn in the probe above.
  This removes the implicit cmd.exe hop only: a consumer that adds a shell of
  its own (Node `shell: true`, a `cmd /c` wrapper) still splits the URL at `&`
  unless it escapes the line.
- For Python consumers only, a `BROWSER` value containing `%s` is split with
  `shlex` and run without a shell, so a PowerShell script works when written
  with forward slashes:
  `powershell.exe -NoProfile -ExecutionPolicy Bypass -File C:/Tools/open-url.ps1 %s`.
  The probe's script received the full URL as one argument. Two traps remain:
  `shlex` runs in POSIX mode and deletes backslashes, so `C:\Tools\open-url.ps1`
  becomes `C:Toolsopen-url.ps1` and the open fails; and a multi-word value
  without `%s` is treated as one program name and fails.
- Do not expect the PowerShell form to help other consumers. Node's shell-less
  spawn of that multi-word value failed with ENOENT, and `shell: true` sent it
  through cmd.exe, which cut the URL at `&` again.
- Never "fix" the wrapper by quoting inside the `.cmd`: the line is split
  before the batch file runs.

---

`cmd-start-ampersand-splits` is the same cmd.exe split when your own code calls
`cmd /c start`, where you can escape the line or use the runtime's opener.
This case is the variant where a third-party program builds the command line
from an environment variable you set, so the only control you have is what
`BROWSER` points at.


---


# Bun rejects powershell.exe argv containing -WindowStyle Hidden

## Symptom

PowerShell-based SID/process lookups and cleanup routines silently do nothing
under Bun on Windows. No error surfaces in the happy path; the spawn itself
failed before `-Command` ever ran.

## Repro

```js
// Bun 1.3.14, Windows
Bun.spawn(["powershell.exe", "-WindowStyle", "Hidden", "-Command", "whoami"]);
// spawn fails before PowerShell runs (#1589) — remove the -WindowStyle pair:
Bun.spawn(["powershell.exe", "-Command", "whoami"], { windowsHide: true }); // works
```

## Cause

A Bun 1.3.14 Windows spawn bug: the adjacent `"-WindowStyle", "Hidden"` argv
pair to `powershell.exe` makes process creation itself fail. Combined with the
flag being useless for console suppression anyway (see
windowstyle-hidden-vs-windowshide), keeping it in argv is all cost, no benefit.

## Workaround

- Strip `-WindowStyle Hidden` from every direct PowerShell argv; rely on
  `windowsHide: true` (CREATE_NO_WINDOW).
- Script-internal `Start-Process -WindowStyle Hidden` is a different construct
  and remains fine.
- The fix added a sweep test forbidding the argv pair across the codebase.


---


# a newline inside cmd /c does not start a second command, so the half of your script after it never runs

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


---


# argv to a .cmd shim is re-parsed by cmd.exe — untrusted text becomes commands

## Symptom

A tool passes user text (a prompt, a title, a model name) as an argument to a
CLI installed as a .cmd shim on Windows. Text containing an ampersand, a pipe,
or even a bare newline executes EXTRA COMMANDS at the tool's privileges.

## Repro

```js
// codex is codex.cmd on Windows; the .cmd launch goes through cmd.exe,
// which re-parses the whole line:
spawn("codex.cmd", ["exec", userText]);
// userText = "hello & calc.exe"  → calc runs.
// Newlines work too: cmd treats CR/LF as command boundaries.
```

## Cause

Launching a .cmd/.bat file ALWAYS involves cmd.exe, and cmd re-parses the
assembled command line — argv boundaries do not survive. Any untrusted byte
sequence containing cmd metacharacters (& | < > ^ % and CR/LF) escapes the
argument and becomes command syntax. This is the same mechanism Node hardened
with CVE-2024-27980 (EINVAL on naive .cmd spawn), but wrappers that route via
ComSpec re-open it.

## Workaround

- Put untrusted payloads on STDIN, never argv (the referenced fix moves the
  prompt to stdin "-").
- Before any ComSpec fallback, reject or strip command-separator bytes
  including CR/LF (the second referenced commit adds newlines to the separator
  set).


---


# shift renumbers %1 and leaves %* alone, so a batch wrapper cannot drop its own first argument and forward the rest

## Symptom

Nothing, for a long time. A `.cmd` shim that takes a name and forwards everything
after it works for months. Then a caller passes nine arguments and the ninth is
missing from the child. No error, no truncation notice, no clue in the log — the
argument is simply not there.

## Repro

```bat
@echo off
echo BEFORE_STAR=[%*]
shift
echo AFTER_STAR=[%*]
echo AFTER_1=[%1]
```

```
> wrapper.cmd one two three
BEFORE_STAR=[one two three]
AFTER_STAR=[one two three]
AFTER_1=[two]
```

`shift` did its job: `%1` moved from `one` to `two`. `%*` did not move at all.

## Cause

`%*` is not built from the numbered parameters. It is the command tail exactly as
it arrived, and `shift` only renumbers `%1` through `%9`. The two are different
views of the same invocation, and only one of them is shiftable.

So a wrapper that must consume its first argument and forward the rest has no
correct expansion available. What it reaches for instead is

```bat
child.exe %2 %3 %4 %5 %6 %7 %8 %9
```

and that is where the famous eight-argument ceiling comes from. Be precise about
this, because it is usually reported backwards: **cmd.exe does not limit you to
eight arguments.** The ceiling belongs to the workaround, and it appears only
because `%*` was unavailable.

## Workaround

Do not consume the argument in batch at all. Forward `%*` untouched and let the
program you dispatch read its own leading token:

```bat
REM the hook name stays in the line; run.mjs reads argv[2] itself
"%WH_NODE%" "%~dp0run.mjs" %*
```

Nothing shifts, so `%*` is still correct, and the ceiling never exists. This is
the shape win-hooks settled on after the positional version capped its hooks at
eight arguments.

If you must keep the positional form, quote every one of them:

```bat
child.exe "%~2" "%~3" "%~4" "%~5" "%~6" "%~7" "%~8" "%~9"
```

`%~n` strips surrounding quotes, and re-quoting puts exactly one layer back, so an
argument containing a space survives instead of splitting into two. Unquoted
`%2 %3` loses that argument boundary silently, which is the same failure mode as
the missing ninth argument and just as hard to see.

## Why it stays invisible

Both halves of this fail quietly. A dropped ninth argument and a split third
argument produce a child that runs successfully with the wrong input, so the exit
code is 0 and the log looks normal. Nothing in the batch language will tell you;
the only way to see it is to have the child print its own argv, which is also the
repro above.



---


# cmd /c start truncates your URL at the first &

## Symptom

Opening a URL with cmd /c start opens the browser at ...?a=1 — the rest of the
query string vanished, and sometimes 'b' is not recognized as a command flashes.

## Repro

```
cmd /c start "" https://example.com/?a=1&b=2
# browser opens ...?a=1 ; cmd tries to run "b=2" as a second command
```

## Cause

cmd.exe re-parses the command line it is handed; & is its command separator.
URLs routinely contain &, so routing them through cmd /c start splits the line
into two commands at the first ampersand.

## Workaround

- Escape cmd metacharacters (& ^ | < > %) with ^ before interpolating — the
  referenced fix does this for browser-open.
- Better: avoid cmd — spawn rundll32 url.dll,FileProtocolHandler <url> or use
  the runtime's opener API.


---


# os error 206 says the filename is too long when the filename is fine — the command line hit the 32,767-character cap

## Symptom

A spawn fails with an error about filenames, naming a path that is nowhere near
too long:

```
failed to launch helper: helper=C:\Program Files\app\helper.exe
error=The filename or extension is too long. (os error 206)
```

You check the path. It is 40 characters. You check MAX_PATH, enable long paths,
set the registry key, and nothing changes — because the path was never the
problem.

What makes it hard is the correlation: the failure appears on ONE machine and
scales with something unrelated to your code. In the reported case it grew with
the number of loose files in the user's profile directory, because the payload
being passed enumerated them.

## Repro

```js
const { spawnSync } = require("node:child_process");
const payload = "x".repeat(40000);
const r = spawnSync("cmd.exe", ["/c", "echo", payload]);
r.error.code;      // ENAMETOOLONG  (Win32 206)
```

POSIX has a limit too — `E2BIG`, typically around 2MB on Linux — so the same code
survives an argument size that Windows refuses.

## Cause

`CreateProcess` caps its `lpCommandLine` parameter at 32,767 characters, and the
cap applies to the WHOLE assembled line: executable path, every argument, every
quote and separator the runtime inserted.

Windows reports that overflow as `ERROR_FILENAME_EXCED_RANGE` (206) — the same
code it uses for a path exceeding MAX_PATH. Node maps 206 to `ENAMETOOLONG`, so
two unrelated limits arrive under one name, and the name describes the one you are
not hitting.

That collision is the entire difficulty. Every search result for 206 and
`ENAMETOOLONG` is about MAX_PATH and long-path opt-in, none of which touches the
command-line cap. There is no registry switch and no manifest for this one; 32,767
is the ceiling.

The practical trigger is passing data as an argument: a JSON payload, a file list,
a serialized config. Those grow with the user's environment rather than with your
input, so they cross the line on someone else's machine.

## Workaround

Get the payload out of argv:

```js
// stdin — no size limit worth worrying about
const child = spawn(helper, ["--stdin"], { stdio: ["pipe", "inherit", "inherit"] });
child.stdin.end(JSON.stringify(payload));

// or a temp file, passing only the path
writeFileSync(tmp, JSON.stringify(payload));
spawnSync(helper, ["--payload-file", tmp]);
```

Both are better than argv even below the limit, because argv is visible in process
listings to every user on the machine — a payload with a token in it should never
have been an argument.

If you must keep it in argv, measure before spawning and fail with a message that
names the real limit. `payload_len=35044` in your own log is worth more than
os error 206 in the runtime's.

---

`max-path-260` owns the other meaning of error 206. The two cases exist
separately precisely because Windows reuses the code: one is a 260-character path
ceiling with a documented opt-in, the other is a 32,767-character command-line cap
with none.


---


# \ and \ are real variable names, so sed backreferences and price ranges are deleted en route to the child

## Symptom

You pass a `sed`, `awk`, `jq` or price string to an external program in double
quotes. No error. The program just behaves as if you asked for something else,
because parts of your argument were **deleted before it was launched**.

```powershell
node argv.mjs "s/(a)(b)/$2$1/"      # 0: "s/(a)(b)//"     backreferences gone
node argv.mjs "{print $1}"          # 0: "{print }"       awk field gone
node argv.mjs "$100-$200"           # 0: "-"              whole price range gone
```

That last one is the nastiest: a two-value range collapsed into a single hyphen,
and nothing anywhere reported a problem.

## Repro

```js
// argv.mjs — prints what the child actually received
const args = process.argv.slice(2);
console.log("argc=" + args.length);
args.forEach((a, i) => console.log(i + ": " + JSON.stringify(a)));
```

```powershell
node argv.mjs "cost is $100 $env:USERNAME"
# 0: "cost is  super"        <- $100 deleted, $env:USERNAME expanded

node argv.mjs 'cost is $100 $env:USERNAME'
# 0: "cost is $100 $env:USERNAME"   <- single quotes are intact
```

## Cause

`$100` is a **legal PowerShell variable name**. Digits are valid identifier
characters, so `$1`, `$2` and `$100` are variables that simply happen to be
unset, and an unset variable interpolates to the empty string. Verify it
directly:

```powershell
$100 = "SET"; node argv.mjs "price $100"
# 0: "price SET"        <- it really is a variable
```

This is why the failure is silent rather than loud. It is not a parse error; it
is a successful expansion of a variable you never meant to write.

`Set-StrictMode -Version Latest` *does* catch it:

```
The variable '$nosuchvar' cannot be retrieved because it has not been set.
```

but StrictMode is off by default, and almost nobody enables it in the shell they
use to run one-off commands — which is exactly where these arguments get typed.

## What survives and what does not

| argument | result |
|---|---|
| `"$100-$200"` | `"-"` |
| `"{print $1}"` | `"{print }"` |
| `"s/(a)(b)/$2$1/"` | `"s/(a)(b)//"` |
| `".items[] \| .name"` | intact — no `$` |
| `"*.ts"`, `"file[1].txt"` | intact — no glob expansion |
| `"a;b"`, `"c,d"` | intact |
| `"\\\\server\\share\\f.txt"` | intact |
| `'...'` single-quoted | always intact |

Globs, semicolons, commas and UNC paths are all safe. `$` is the entire problem.

## Workaround

```powershell
node argv.mjs 's/(a)(b)/$2$1/'          # single quotes: nothing expands
node argv.mjs "cost is \`$100"           # backtick escape inside double quotes
```

Rule of thumb: any argument destined for another program's *own* syntax — regex,
awk, jq, shell snippets, format strings, money — belongs in single quotes.
Backslash does not escape `$` in PowerShell; the backtick does.

---

`dq-regex-interpolates` covers `$var` interpolation in regexes used **inside**
PowerShell (`-match`, StrictMode errors). This case is the external-process
variant: the argument is deleted on its way to another program, so PowerShell
reports nothing and the receiving tool sees a valid-but-different request. It
also records that `$1`, `$2` and `$100` are real variable names — which is why
`sed` backreferences, `awk` fields and dollar amounts are the three shapes that
get hit in practice.

## Environment

`$PSVersionTable`: `5.1.26100.7705`, Edition `Desktop`, Windows 11, Node 22.14.


---


# Double-quoted regex interpolates \$vars — and backslash won't save you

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


---


# The English word 'and' is not a statement separator

## Symptom

A user (or an agent-generated recovery message) pastes a line like
"remove the variable and set the new one" written as actual commands joined by
the word `and` — and PowerShell throws a baffling parameter-binding error on
the FIRST command, or silently binds `and` as an argument.

## Repro

```powershell
Remove-Item Env:CODEX_HOME -ErrorAction SilentlyContinue and $env:CODEX_HOME = "C:\new"
# 'and' plus everything after it binds into Remove-Item's argument list —
# one broken statement, not two commands.
```

## Cause

PowerShell has `-and` as a boolean operator inside expressions, but bare `and`
between commands is just another positional argument. Prose-style command
chaining parses as one statement. Documentation and agent prompts that render
"do X and do Y" as a single line produce copy-paste traps.

## Workaround

- Separate statements with `;` (unconditional) or check `$?`/use `if` for
  conditional chaining (5.1 has no `&&`).
- The referenced fix changed a shipped recovery one-liner from "... and ..." to
  "...; ..." exactly because users pasted it verbatim.


---


# git hands merge.<name>.driver to sh, which eats the backslashes, and the driver that never ran looks like a conflict

## Symptom

You register a custom merge driver so that a structured file merges by rule instead
of by line:

```
git config merge.mine.driver "/path/to/mydriver %O %A %B %P"
```

and `.gitattributes` binds it with `*.md merge=mine`. On Windows the merge comes
back as an ordinary conflict:

```
Auto-merging f.md
CONFLICT (content): Merge conflict in f.md
Automatic merge failed; fix conflicts and then commit the result.
```

Exit 1, conflict markers in the file, nothing that says a driver was involved. The
reasonable reading is that the driver ran and could not resolve it. The driver never
ran at all. Above the CONFLICT line — easy to miss, and gone once a tool captures
only the last lines — is a shell error about a command that does not exist.

## Repro

Full script: `devlog/260911_windows-round/repro-merge-driver.ps1`. Three registrations
of the *same working driver*, same repository, same conflict.

**A — a Windows path with backslashes:**

```
driver : C:\Users\me\AppData\Local\Temp\fp-mergedriver\mydriver %O %A %B %P
git    : C:\Users\...\mydriver .merge_file_DULjNk .merge_file_yAo41X .merge_file_ygd7B7 'f.md':
         line 1: C:UssuperAppDataLocalTempfp-mergedrivermydriver: command not found
git    : CONFLICT (content): Merge conflict in f.md
exit   : 1
f.md   : mine
```

Every backslash is gone from the path in the error message. `C:\Users\me\...` was
consumed as escape sequences.

**B — same driver, forward slashes, still extensionless with a shebang:**

```
driver : C:/Users/me/AppData/Local/Temp/fp-mergedriver/mydriver %O %A %B %P
git    : Python was not found; run without arguments to install from the Microsoft Store, ...
git    : CONFLICT (content): Merge conflict in f.md
exit   : 1
f.md   : mine
```

The path now resolves and the shebang is honoured — straight into the Microsoft
Store `python3` execution alias.

**C — explicit interpreter, forward slashes, both quoted:**

```
driver : "C:/Users/me/.../python3.cmd" "C:/Users/me/.../mydriver" %O %A %B %P
git    : Auto-merging f.md
git    : Merge made by the 'ort' strategy.
exit   : 0
f.md   : MERGED-BY-DRIVER
```

All three failures present identically to a caller that checks the exit code: exit
1, conflict markers, no driver output.

## Cause

Git does not `CreateProcess` the driver command. It runs it through a shell, and on
Windows that is Git's bundled `sh`. So the value of `merge.<name>.driver` is a
**shell command line**, not an argv vector, and it gets shell tokenisation applied
to it: backslash is an escape character, and `C:\Users\me` becomes `C:Usersme`.
The placeholders `%O %A %B %P` are substituted by git before the shell sees them,
which is why they must stay unquoted while everything around them must be quoted.

The second layer is that an extensionless file is only executable through its
shebang, and `#!/usr/bin/env python3` on Windows resolves `python3` through PATH,
where the Store execution alias usually sits first. Git's own `chmod +x` is
meaningless here too: with `core.filemode=false` on NTFS there is no executable bit
to set.

What makes it a landmine rather than a bug is git's fallback. A merge driver that
exits non-zero is *defined* to mean "conflict", so a driver that could not be
launched is indistinguishable from a driver that ran and disagreed. Git reports the
documented outcome for a failure it did not cause.

## Workaround

Name the interpreter, use forward slashes, quote both paths, leave the placeholders bare:

```bash
PY=$(command -v python3 || command -v python)
case "$PY" in *WindowsApps*) echo "Store stub; install real CPython" >&2; exit 1 ;; esac
DRIVER=$(cygpath -m "$PWD/bin/mydriver")     # -m gives C:/... with forward slashes
git config merge.mine.driver "\"$PY\" \"$DRIVER\" %O %A %B %P"
```

Quoting is not optional the moment a path contains a space — `Program Files` or any
user whose name has one — and `cygpath -m` is the piece that avoids the backslash
problem at the source rather than escaping around it.

Verify by asserting on the *result*, never on git's exit code:

```
git merge other
test "$(cat f.md)" = "MERGED-BY-DRIVER"
```

Do not debug this by reading the tail of git's output. The only line that explains
it is printed before `Auto-merging`, and it is the first thing a log tail drops.

---

`dollar-backslash-vars` and `backslash-quote-ends-span` are the same backslash-as-escape
mechanism in other quoting contexts; this is the git-config surface of it, where the
consequence is a wrong merge rather than a failed command. `windowsapps-alias-eperm`
is variant B's root cause — there it surfaces as EPERM at spawn, here as a friendly
sentence on stdout that a merge driver treats as its output.


---


# a Windows key path in GIT_SSH_COMMAND is parsed as shell words

Applies: windows · macos
Seen on: macos 26.6.2 · first-party probe 2026-12-07

## Symptom

A release helper constructs `GIT_SSH_COMMAND` by inserting a deploy-key path after
`ssh -i`. A path containing spaces and backslashes can reach SSH as the wrong
arguments, so the intended key is not used and the Git operation can fail.

OBSERVED in the commit: the old helper interpolated the path unquoted. The new
test checks the complete generated string for a path with spaces and backslashes.
The commit reports that this assertion failed against the old implementation; it
does not record an actual Windows SSH error or a successful connection.

## Repro

INFERRED, with Git for Windows on PATH. This uses a local shell script to show the
arguments Git gives its SSH command; no key, server or network connection is needed.
Run in PowerShell in a disposable session:

```powershell
$script = Join-Path $env:TEMP ('fpx-ssh-args-' + [guid]::NewGuid().ToString('N') + '.sh')
[IO.File]::WriteAllText($script, '#!/bin/sh' + "`n" + 'printf "<%s>\n" "$@" >&2' + "`n" + 'exit 1' + "`n")
$scriptSh = $script.Replace('\', '/')
$env:GIT_SSH_VARIANT = 'ssh'
$env:GIT_SSH_COMMAND = 'sh "' + $scriptSh + '" -i C:\Users\Jun Kim\.ssh\key'
git ls-remote ssh://example.invalid/repo
$env:GIT_SSH_COMMAND = 'sh "' + $scriptSh + '" -i "C:\\Users\\Jun Kim\\.ssh\\key"'
git ls-remote ssh://example.invalid/repo
Remove-Item Env:GIT_SSH_COMMAND, Env:GIT_SSH_VARIANT
Remove-Item $script
```

The capture script intentionally exits 1, so Git reports failure in both runs.
Compare its printed argument lines: the first command is expected to split the key
path and consume backslashes; the second should pass one intact path after `-i`.
Git also appends its own connection arguments. These expectations have not been
verified on Windows in this round.

## Cause

`GIT_SSH_COMMAND` is a shell command string, not an argv array. Git's shell
interprets spaces and backslashes in the interpolated value before the SSH command
receives its arguments. This can occur on other platforms too; Windows paths make
both separators and spaces particularly easy to encounter. This is independent of
PowerShell's own argument parsing: the extra parsing happens inside Git.

## Workaround

Quote the entire key path for the shell that Git uses. The cited helper wraps the
argument in double quotes and escapes backslashes, double quotes, dollar signs and
backticks inside that quoted string. Generate this quoting at the point the command
string is built; a PowerShell variable or a native argv array alone does not quote
its contents for Git's later shell. For a fixed path, the second capture command
above illustrates the form. Test argument boundaries with the installed Git before
using a real remote.

## Verification note

No Windows execution was performed in this round. The source test verifies a
constructed string, not the actual invocation of SSH; the local capture repro and
its expected output are inferred from the cited change.

## macOS evidence

OBSERVED on macOS 26.6.2: `GIT_SSH_COMMAND='printf "<%s>\n" -i /tmp/key with space >&2; false' GIT_SSH_VARIANT=ssh git ls-remote ssh://example.invalid/repo` printed `<-i>`, `</tmp/key>`, `<with>`, `<space>` on separate lines, then Git reported that it could not read the remote repository. The deliberate `false` prevented any network connection. An unquoted Unix path with spaces is likewise split; the Windows backslash-path example differs.


---


# Joining command fragments with '; ' splits Start-Process mid-call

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


---


# Git Bash rewrites /c into C:/ before the child sees it, so the cmd hop that fixed PowerShell breaks the moment bash is in the chain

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



---


# A Windows OpenSSH cmd probe can echo a trailing quote

## Symptom

**OBSERVED:** Issue #8972 reports that a Linux SSH client probing a Windows 11 host with Microsoft OpenSSH and its default cmd.exe shell received `Windows_NT"` followed by CRLF for `cmd /c echo %OS%`. An exact comparison with `Windows_NT` failed, and the application's platform probe returned an opaque error despite SSH working. The issue reports `hello"` for the same bare `cmd` form with `echo hello`.

## Repro

**Historical probe, not independently run:** From a machine with an SSH client and an authenticated connection to a Windows OpenSSH server using the default cmd.exe shell, replace `windows-host` with the configured destination. In a POSIX shell run:

```sh
ssh -T -o BatchMode=yes -- windows-host 'cmd /c echo %OS%' | od -c
ssh -T -o BatchMode=yes -- windows-host 'cmd.exe /c echo %OS%' | od -c
ssh -T -o BatchMode=yes -- windows-host 'cmd /c echo hello' | od -c
```

The report shows a trailing double quote in the first and third outputs, but not in the second. Record the actual bytes and server shell configuration; the outcome may vary. The reporter used Ubuntu 26.04, OpenSSH 10.2p1, and Windows 11 build 26100.

## Cause

**OBSERVED:** The fixing commit attributes the stray character to how Windows OpenSSH hands the command line to cmd; its probe changes `cmd` to `cmd.exe`. **INFERRED:** command-line quoting at the SSH server and cmd boundary can leak into echoed output, making a strict text comparison brittle. The report does not isolate the exact parsing rule or establish that all Windows OpenSSH installations behave this way.

## Workaround

The reporter confirmed that `cmd.exe /c echo %OS%` produced the expected answer in that environment. The PR also accepts one surrounding quote when interpreting this specific fixed probe. Test the exact command against the target server and validate the full response before using any normalization; do not strip arbitrary output from unrelated commands.

## Verification note

No Windows reproduction was run this round. The issue gives an observed comparison; the PR tests simulate the returned output. The SSH server version and PowerShell versions were not stated. The schema value `both` does not assert a PowerShell-version-specific reproduction.


---


# An unquoted OpenSSH host expansion can become extra ProxyCommand arguments

## Symptom

A proxy program receives extra words as arguments when an SSH alias contains spaces. A word that looks like an option can change how the proxy operates. **OBSERVED:** GOAT's commit says a name with spaces could pass its proxy a `--home` flag; its test supplies already split arguments and checks that a flag after the node is rejected. It does not run OpenSSH.

## Repro

**INFERRED probe:** On Windows with OpenSSH and Node installed, run in PowerShell; everything lives in a new temporary folder:

```powershell
$d = New-Item -ItemType Directory (Join-Path $env:TEMP ("fpx-sshproxy-" + [guid]::NewGuid().ToString("N")))
$argv = (Join-Path $d 'argv.cjs').Replace('\', '/')
Set-Content -LiteralPath $argv -Value 'console.error(JSON.stringify(process.argv.slice(2))); process.exit(1)'
$node = (Get-Command node).Source.Replace('\', '/')
$cfg = Join-Path $d 'probe-config'
Set-Content -LiteralPath $cfg -Value "Host pen-*`n    ProxyCommand ""$node"" ""$argv"" %n 22"
ssh -F $cfg "pen-a --home elsewhere"
ssh -F $cfg pen-a
Remove-Item -LiteralPath $d -Recurse
```

Inspect the JSON printed on stderr for each call. The proxy intentionally exits without a connection. If the installed client rejects the alias before invoking the proxy, record that result; the proposed split is not established on that version.

## Cause

**OBSERVED:** the test comment attributes the split to Win32 OpenSSH placing the typed host unquoted on the ProxyCommand line and launching without a shell. The Windows builder describes CreateProcessW and Windows command-line parsing. **INFERRED:** whitespace in an unquoted substitution may therefore create separate arguments in the receiving executable. This is distinct from PowerShell reconstructing a native command's arguments.

## Workaround

Treat expanded names as untrusted input. Reject names outside a constrained alias grammar and ensure option parsing cannot consume words after a positional name. Where supported and tested, quote substitutions using the actual receiving program's Windows argument rules. GOAT's Windows fallback kept `%n` unquoted but stopped parsing options after the node; its Unix fallback applies separate shell protections. Do not assume shell quoting rules transfer to Windows OpenSSH.

## Verification note

No Windows reproduction was run in this round. The test simulates the already split vector, not the SSH expansion; accepted host syntax and behavior depend on the installed OpenSSH version. PowerShell version is not specified by the incident.


---


# Embedded quotes and empty args vanish before native commands see them

## Symptom

A native command receives mangled arguments: embedded double quotes are stripped,
empty-string arguments disappear entirely, JSON payloads arrive corrupted. The
PowerShell side looks correct; only the receiving program sees the damage.

## Repro

```powershell
node -e "console.log(JSON.stringify(process.argv.slice(1)))" '{"key": "value"}' ""
# Legacy argument passing: quotes stripped, empty arg dropped:
# ["{key: value}"]
```

## Cause

PowerShell historically rebuilt a command line string for native processes instead
of passing an argument vector, re-quoting by heuristic. PR #14692 introduced
`$PSNativeCommandArgumentPassing = 'Standard'` (7.2+) using .NET ArgumentList to
fix quotes/empty/space handling — and PR #15408 immediately had to carve out a
Windows legacy mode because some Windows CLIs (msiexec-style `KEY="value"`)
depended on the broken behavior. The trap is version- and platform-dependent.

## Workaround

- Pin behavior explicitly on 7.2+: `$PSNativeCommandArgumentPassing = 'Standard'`
  (or `'Legacy'` when a Windows CLI needs it).
- Pass complex payloads via files or stdin, never inline JSON arguments, when 5.1
  must be supported.
- Test argument round-trips on every runtime you claim to support.


---


# irm | iex cannot pass parameters — your -Switch goes to iex, not the script

## Symptom

Docs advertise `irm https://x/install.ps1 | iex -SomeOption` and users report
the option does nothing — or `iex` errors about an unknown parameter. The
streamed installer always runs with defaults.

## Repro

```powershell
irm https://example.com/install.ps1 | iex -BootstrapDependencies
# Invoke-Expression : A parameter cannot be found that matches parameter name
# 'BootstrapDependencies'. (iex has no such parameter — and no way to forward one)
```

## Cause

`Invoke-Expression` evaluates a STRING. It has no mechanism to bind parameters
into the script it evaluates; anything after `iex` is an argument to iex
itself. The pipe-to-iex distribution form structurally cannot accept options.

## Workaround

- Parameterized installs must download then invoke:
  `irm url -OutFile i.ps1; powershell -File i.ps1 -SomeOption` (mind
  execution-policy-file-block).
- Or read options from env vars inside the script (`$env:INSTALL_OPTS`), which
  survive the iex form. The referenced commit removed the misleading flagged
  one-liner and pinned a contract test that iex takes no installer parameters.


---


# PowerShell 5.1 passes an empty backup path to File Replace

## Symptom

OBSERVED: the commit describes an installer upgrade in which PowerShell 5.1 “turned $null into an empty path” for the `File.Replace` backup argument and reports a red/green run on a Windows host. The cited change replaces `$null` with `[NullString]::Value`. No exception text or Windows build is recorded in the commit.

## Repro

In Windows PowerShell 5.1, use a fresh temporary directory on one volume and create separate files for each attempt:

```powershell
$dir = Join-Path $env:TEMP ([guid]::NewGuid().ToString())
[IO.Directory]::CreateDirectory($dir) | Out-Null
$src = Join-Path $dir 'source.txt'
$dst = Join-Path $dir 'destination.txt'
[IO.File]::WriteAllText($src, 'new')
[IO.File]::WriteAllText($dst, 'old')
try { [IO.File]::Replace($src, $dst, $null) } catch { $_ | Format-List * -Force }
# Reset both files even if the first call unexpectedly succeeds.
[IO.File]::WriteAllText($src, 'new')
[IO.File]::WriteAllText($dst, 'old')
[IO.File]::Replace($src, $dst, [NullString]::Value)
[IO.File]::ReadAllText($dst)
```

Compare the first call and its error with the second call and destination content. This sketch was not run on Windows in this lane. Remove the temporary directory after inspecting it.

## Cause

INFERRED from the commit: PowerShell's conversion at the .NET string argument boundary supplies an empty string for `$null`, whereas `File.Replace` uses a null backup filename to request no backup. An empty path is not the same as a null reference.

## Workaround

Pass `[NullString]::Value` as the third argument when invoking `File.Replace` without a backup from Windows PowerShell 5.1, as in the cited installer. Use a real backup path if a backup is required.

## Verification note

The commit reports a red/green run, but this standalone sketch has not been run on Windows in this present lane. The source does not establish behavior for PowerShell 7 or provide the exact error message.


---


# when a CLI reports your prose as unknown flags, PowerShell shredded the argument - not the CLI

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


---


# powershell -File refuses scripts that aren't named .ps1

## Symptom

A bootstrap downloads an installer script to a temp file and runs it with
`powershell -File $tmpfile`. On Windows it fails with "the file ... is not
recognized as a PowerShell script" — because the temp file was created with a
`.sh` (or extensionless) name by cross-platform code.

## Repro

```powershell
Copy-Item installer.ps1 installer.sh
powershell -File .\installer.sh
# Processing -File 'installer.sh' failed: the file does not have a '.ps1' extension.
```

## Cause

`powershell -File` / `pwsh -File` dispatch on the FILENAME EXTENSION, not the
content. Anything not ending in .ps1 is rejected before parsing. Cross-platform
download helpers that default temp suffixes to .sh silently arm this on the
Windows branch.

## Workaround

- Choose the temp suffix by target shell: `.ps1` when the launcher is
  PowerShell, `.sh` for POSIX. The referenced fix does exactly this
  (suffix = shell === 'powershell' ? 'ps1' : 'sh').


---


# a quoted path at the start of a line is an expression, not a command, so the line your tool emits runs under cmd.exe and dies under both PowerShells

## Symptom

Every hook your tool patched fails at once. Exit 1, no output, nothing in the log.
The line it emitted looks unimpeachable:

```
"C:\Users\me\plugin\_hooks\run-hook.cmd" sessionstart
```

Paste it into cmd.exe and it runs. Under Windows PowerShell 5.1 and pwsh 7 it is a
ParserError, and the error blames the *argument*:

```
Unexpected token 'sessionstart' in expression or statement.
FullyQualifiedErrorId : UnexpectedToken
```

The path is fine. The file is there. Nothing is wrong with either.

## Repro

Point a `.cmd` at `echo GOT=[%1]` and send the same line through all three:

| line | powershell 5.1 | pwsh 7 | cmd.exe |
|---|---|---|---|
| `"<path>" sessionstart` | ParserError, exit 1 | ParserError, exit 1 | `GOT=[sessionstart]`, exit 0 |
| `cmd /c "<path>" sessionstart` | exit 0 | exit 0 | exit 0 |
| `& "<path>" sessionstart` | exit 0 | exit 0 | n/a |

Measure the cmd.exe row from **inside a `.cmd` file**. Handing the line to
`spawnSync` as an argv puts another quoting layer in front of it and produces a
false negative — that happened while measuring this case, and it is the easy way
to get the wrong answer.

## Cause

PowerShell decides how to read a line from its first token. A leading quoted
string selects *expression* mode: the string is a value, and a bare word cannot
follow a value. The parser never gets as far as asking whether the path is
executable — the opening quote already settled the question.

The instance is small. The class is not: **you do not choose the shell that runs
what you emit.** A tool that writes a command into a config file is writing for
whatever the host decides to dispatch through, and hosts differ — one hands the
line to cmd.exe, another to the session shell. The two PowerShell editions install
side by side and parse this identically, so the useful question is never *which*
edition the user drives, only whether *a* PowerShell is anywhere in the chain.

## Workaround

Two fixes, for two different amounts of knowledge.

```powershell
& "C:\path with spaces\tool.cmd" sessionstart      # you know PowerShell parses this
cmd /c "C:\path with spaces\tool.cmd" sessionstart # you do not know who parses this
```

`&` is the call operator: it forces command mode. Use it when the line is yours.

`cmd /c` is the one that survives an unknown dispatcher, because `cmd` is a
command in all three shells and hands the quoted path to the cmd.exe you wanted in
the first place. It is not free: read `msys-rewrites-slash-args` before you reach
for it, because a Git Bash hop rewrites that `/c` into `C:/` and the fix becomes
the next bug.

Test it across every shell that could be in the chain, not the first one that
works. 5.1 is always present, so it is always worth running; pwsh only when
installed. A matrix that stops at its first green row passes on your machine and
fails on the machine of anyone driving the shell it never reached.

## What not to do

Do not try to escape your way out of it. The quotes are not the problem — they are
load-bearing, because the path contains spaces. Stripping them to dodge expression
mode trades this failure for a path that tokenizes at the first space. An 8.3 short
path also removes the quotes and works, right up until it meets a volume with 8.3
name generation disabled or a directory that has no short name.



---


# the shell:true fallback you added to fix a spawn error turns any user text in argv into a second command

Applies: windows · macos
Seen on: macos 26.6.2 · first-party probe 2026-12-07

## Symptom

There is no symptom. That is the case.

Your Windows spawn failed with `ENOENT` or `EINVAL`, you added `shell: true`, it
worked, and you moved on. Everything keeps working. Nothing in a log or a test
says that one argument in that argv is now interpreted rather than passed.

The failure appears the first time a value in argv contains `&`, which for an
agent, a chat CLI, or anything that forwards a user prompt is a matter of time
rather than luck.

## Repro

```js
const { spawnSync } = require("node:child_process");
const userText = "summarize this & calc";

// shell-less: one argument, exactly as written
spawnSync("mytool.exe", ["--prompt", userText], { stdio: "inherit" });

// with the shell: cmd.exe sees
//   mytool.exe --prompt summarize this & calc
// and runs calc.exe as a second command
spawnSync("mytool.exe", ["--prompt", userText], { shell: true, stdio: "inherit" });
```

With a `.cmd` target the contrast is starker still, because there is no working
shell-less version to compare against: shell-less it is `EINVAL`, and with the
shell it is injectable. The fix for the first problem is the second problem.

Node joins argv with spaces, escapes nothing, and hands the result to
`cmd.exe /d /s /c "<joined>"`. Inside that line `&`, `|`, `<`, `>`, `^`, `%VAR%`,
and a raw newline are all syntax.

## Cause

`shell: true` does not "run the same thing through a shell". It flattens argv into
a single command line and hands that string to `%ComSpec%`, which parses it again
with its own grammar. Node does not escape cmd metacharacters when it does this,
and cannot: it has no way to know which characters you meant as data.

The reason this is such a common wound on Windows specifically is that the two
errors pushing you toward it are both Windows-only. Bare `npm` is `ENOENT` because
PATHEXT resolution is a shell behavior; `npm.cmd` is `EINVAL` because Node refuses
to spawn `.cmd` shell-less after the CVE-2024-27980 hardening. `shell: true` fixes
both, which is exactly why it is the answer everyone reaches.

Note the two conditions have to coincide — an unresolvable command AND untrusted
text in argv — so the vulnerability hides behind a path most of your calls never
take.

## Workaround

Resolve the target yourself and spawn shell-less, then treat the fallback as a
decision rather than a default:

```js
// 1. PATH x PATHEXT walk -> absolute path
// 2. .exe        -> spawn directly, no shell
//    .cmd/.bat   -> cmd.exe /d /s /c with windowsVerbatimArguments and caret escaping
// 3. unresolvable AND argv carries untrusted text -> REFUSE, do not fall back
```

Gate the refusal on argv CONTENT, not on a per-tool allowlist. An allowlist says
"this caller is safe", which stops being true the day someone adds a positional
prompt to it; inspecting the values cannot go stale that way.

Refuse on the characters that can actually start a second command:
`& | < > ^ % !`, plus CR and LF, which cmd.exe treats as command boundaries.

Parentheses are the one deliberate omission: cmd.exe treats them as grouping
syntax, but they appear in ordinary paths — `C:\Program Files (x86)` — so
refusing on them breaks normal installs on a compatibility path whose purpose is
to keep unusual installs working. Double quotes are NOT in that category. They do
not appear in ordinary paths, and they terminate the wrapper quoting Node puts
around the joined line, so keep them in the refusal set.

Best of all, pass user text on stdin. A value that never enters argv cannot be
re-parsed by anything.

---

`oss-native-arg-quoting` is the PowerShell-side wound: argv rebuilt on the way to
a native command. `cmd-shim-reparses-argv` is the same cmd.exe re-parse reached by
spawning a shim on purpose, and `spawn-npm-enoent-einval` is where the two errors
that push you here come from — it names `shell: true` as its unsafe fix, and this
case is what that fix costs.

The distinct reader here is the one who already applied the fix: it worked, the
error went away, and nothing since has told them that one argument in that call
is now interpreted rather than passed.

## macOS evidence

OBSERVED on macOS 26.6.2: `node -e 'const {spawnSync}=require("node:child_process"); const r=spawnSync("printf",["%s", "hello; printf INJECTED"],{shell:true,encoding:"utf8"}); console.log(JSON.stringify({stdout:r.stdout,status:r.status}));'` printed `{"stdout":"helloINJECTED","status":0}` (and a Node deprecation warning). The Unix shell interprets `;` in the argument as a command separator; the Windows-specific spawn errors and cmd metacharacters differ.


---


# An unquoted Windows Run entry makes an executable path with spaces ambiguous

## Symptom

OBSERVED: the OpenCodex commit describes its Windows Start at Login registration as an "ambiguous unquoted executable path" and adds a writer that quotes it. It does not report a failed login launch or identify an actual unintended program.

## Repro

The committed string test contrasts the intended form `"C:\Program Files\OpenCodex\opencodex-desktop.exe" --autostart` with the formerly unquoted registration. It checks string construction, not Windows login execution.

INFERRED Windows demonstration: in a disposable test account, copy a harmless executable into a directory with spaces and configure a temporary current-user Run value containing its full path followed by its arguments, first without and then with double quotes around the executable path. Sign out and in for each trial, recording whether the intended program ran, then remove the test Run value and files. The result depends on the actual path and any executable matching an earlier path prefix; do not create a misleading prefix in a shared location.

## Cause

INFERRED: A Run value stores a command line. When a launcher must extract the executable from an unquoted command line, spaces can make several executable prefixes plausible. Microsoft documents that ambiguity for `CreateProcessW` when the application-name parameter is null. The commit does not document the Run launcher's exact internal call, so the documented API behavior explains the risk without proving that specific call chain.

## Workaround

Write a double-quoted executable path, then append separately encoded arguments. For existing startup entries, migrate enabled values carefully and preserve user opt-outs. Where the process API offers a separate application-name parameter, provide the executable explicitly as well.

## Verification note

Native Windows registry and upgrade verification remained required according to the commit. No Windows logon experiment or failure was recorded in this evidence; the demonstration and runtime consequences are hypotheses to verify.


---


# -WindowStyle Hidden still flashes a console window

## Symptom

A background service launches `powershell.exe -WindowStyle Hidden -Command ...`
for a quick lookup, and users see a console window flash on screen anyway —
sometimes stealing focus mid-typing. The flag looks correct; the window appears
regardless.

## Repro

```powershell
# From a console-less parent (a GUI app or service):
powershell.exe -WindowStyle Hidden -Command "whoami"
# A new console window is allocated and briefly visible.
```

## Cause

`powershell.exe` is a console-subsystem binary. When its parent has no console,
Windows allocates a brand-new console at process creation — BEFORE PowerShell
ever parses `-WindowStyle Hidden`. The flag hides the window only after startup,
which is why it flashes. Suppression must happen at the Win32 level:
CREATE_NO_WINDOW (`windowsHide: true` in Node/Bun spawn options).

## Workaround

- Set `windowsHide: true` (CREATE_NO_WINDOW) in the spawning runtime; treat
  `-WindowStyle Hidden` as a cosmetic hint, not a suppression mechanism.
- The referenced production fix moved identity/CIM lookups to `windowsHide`
  after user-visible console flashes (#1236).
