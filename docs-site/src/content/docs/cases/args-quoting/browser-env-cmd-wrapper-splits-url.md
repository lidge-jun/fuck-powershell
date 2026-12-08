---
title: "BROWSER pointing at a .cmd wrapper opens the login page with the URL cut at the first &"
description: "You set BROWSER to a small .cmd wrapper so a CLI's login flow opens the browser you want, or records the URL for a headless session. The login page then complains that redirecturi or state is missing, and the terminal…"
fp: {"id":"browser-env-cmd-wrapper-splits-url","category":"args-quoting","os":["windows"],"versions":"both","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"misleading-error","context":["agent","interactive","script"],"source":"first-party","repro":"verified","affects":[{"id":"env-windows","label":"windows"},{"id":"shell-cmd","label":"cmd"},{"id":"runtime-node","label":"node"},{"id":"runtime-python","label":"python"}],"invokes":[{"id":"command-cmd","label":"cmd"}],"failsAs":[{"id":"error-command-not-recognized","label":"command not recognized"}],"mechanisms":[{"id":"mechanism-cmd-reparse","label":"cmd reparse"},{"id":"mechanism-browser-env-run-by-consumer","label":"browser env run by consumer"}],"fixes":[{"id":"workaround-browser-env-exe-forwarder","label":"browser env exe forwarder"}],"unsafe":[],"refs":[{"url":"https://docs.python.org/3/library/webbrowser.html","label":"docs.python.org/3/library/webbrowser.html"},{"url":"https://github.com/python/cpython/blob/2f1f66e3c370e9d0dd90c371bb5fd519c7948072/Lib/webbrowser.py#L188-L201","label":"python/cpython: Lib/webbrowser.py"},{"url":"https://docs.python.org/3/library/shlex.html","label":"docs.python.org/3/library/shlex.html"},{"url":"https://nodejs.org/api/child_process.html#spawning-bat-and-cmd-files-on-windows","label":"nodejs.org/api/child_process.html#spawning-bat-and-cmd-files-on-windows"},{"url":"https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessw","label":"learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessw"},{"url":"https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd","label":"learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd"}],"summary":"You set BROWSER to a small .cmd wrapper so a CLI's login flow opens the browser you want, or records the URL for a headless session. The login page then complains that redirecturi or state is missing, and the terminal…","fixAnchor":"workaround","src":"cases/windows/args-quoting/browser-env-cmd-wrapper-splits-url.md","related":[{"id":"cmd-shim-reparses-argv","category":"args-quoting","title":"argv to a .cmd shim is re-parsed by cmd.exe — untrusted text becomes commands","os":["windows"]},{"id":"cmd-start-ampersand-splits","category":"args-quoting","title":"cmd /c start truncates your URL at the first &","os":["windows"]},{"id":"get-command-where-disagree","category":"aliases","title":"Get-Command and where.exe disagree about which npm exists, and both hand you an unrunnable path","os":["windows"]},{"id":"shell-true-fallback-injects","category":"args-quoting","title":"the shell:true fallback you added to fix a spawn error turns any user text in argv into a second command","os":["windows","macos"]},{"id":"cmd-lf-drops-first-byte","category":"encoding","title":"a batch file saved with Unix line endings makes cmd.exe eat the first byte of lines, so npm becomes pm and powershell becomes hell","os":["windows"]}]}
---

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

## Sources

- [docs.python.org/3/library/webbrowser.html](https://docs.python.org/3/library/webbrowser.html)
- [python/cpython: Lib/webbrowser.py](https://github.com/python/cpython/blob/2f1f66e3c370e9d0dd90c371bb5fd519c7948072/Lib/webbrowser.py#L188-L201)
- [docs.python.org/3/library/shlex.html](https://docs.python.org/3/library/shlex.html)
- [nodejs.org/api/child_process.html#spawning-bat-and-cmd-files-on-windows](https://nodejs.org/api/child_process.html#spawning-bat-and-cmd-files-on-windows)
- [learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessw](https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessw)
- [learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd)
