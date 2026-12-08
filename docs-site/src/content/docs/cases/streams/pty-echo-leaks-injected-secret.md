---
title: "a secret your host writes into a PTY comes back on its output, split across reads, and ConPTY and Unix echo an edited secret differently"
description: "A terminal host, agent harness or CI wrapper types a secret into a child's pseudoterminal: a pasted login code, a token answered to a prompt, a password filled for the user. The host records the PTY output as a…"
fp: {"id":"pty-echo-leaks-injected-secret","category":"streams","os":["windows","macos"],"versions":"both","applies":{},"appliesSummary":"windows · macos","verifiedOn":["macos 27.0 arm64 · first-party probe 2026-12-08"],"failure":"silent","context":["agent","interactive"],"source":"first-party","repro":"verified","affects":[{"id":"env-windows","label":"windows"},{"id":"env-win32-api","label":"win32 api"},{"id":"env-macos","label":"macos"}],"invokes":[{"id":"command-powershell","label":"powershell"},{"id":"command-cmd","label":"cmd"}],"failsAs":[],"mechanisms":[{"id":"mechanism-pty-echoes-input","label":"pty echoes input"}],"fixes":[{"id":"workaround-keep-secrets-off-pty-transcript","label":"keep secrets off pty transcript"}],"unsafe":[{"id":"workaround-redact-per-chunk","label":"redact per chunk"}],"refs":[{"url":"https://learn.microsoft.com/en-us/windows/console/createpseudoconsole","label":"learn.microsoft.com/en-us/windows/console/createpseudoconsole"},{"url":"https://learn.microsoft.com/en-us/windows/console/creating-a-pseudoconsole-session","label":"learn.microsoft.com/en-us/windows/console/creating-a-pseudoconsole-session"},{"url":"https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/read-host","label":"learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/read-host"},{"url":"https://man7.org/linux/man-pages/man3/termios.3.html","label":"man7.org/linux/man-pages/man3/termios.3.html"},{"url":"https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap11.html","label":"pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap11.html"}],"summary":"A terminal host, agent harness or CI wrapper types a secret into a child's pseudoterminal: a pasted login code, a token answered to a prompt, a password filled for the user. The host records the PTY output as a…","fixAnchor":"workaround","src":"cases/cross-platform/streams/pty-echo-leaks-injected-secret.md","related":[]}
---

## Symptom

A terminal host, agent harness or CI wrapper types a secret into a child's
pseudoterminal: a pasted login code, a token answered to a prompt, a password
filled for the user. The host records the PTY output as a transcript and
redacts the secret before saving it. The saved transcript still contains the
secret, or enough of it to recover by eye.

Nothing fails. The child read the secret correctly; only the log is wrong.

## Repro

Verified 2026-12-08 on Windows 11 build 26200 (Windows PowerShell 5.1) through
`CreatePseudoConsole` at 40x10 columns, and on macOS 27.0 arm64 through
Python's `pty.fork`. Each host wrote the 55-character secret
`SECRET-0123456789-ABCDEFGHIJKLMNOPQRSTUVWXYZ-9876543210` and recorded every
`read()` of the PTY output separately.

macOS (save as `probe.py`, run with `python3 probe.py`):

```python
import os, pty, select, time, json
SECRET = "SECRET-0123456789-ABCDEFGHIJKLMNOPQRSTUVWXYZ-9876543210"
def run(writes, script="printf 'code: '; read -r s; echo done"):
    pid, fd = pty.fork()
    if pid == 0:
        os.execvp("/bin/sh", ["/bin/sh", "-c", script])
    chunks = []
    def drain(t):
        end = time.time() + t
        while time.time() < end:
            if select.select([fd], [], [], 0.05)[0]:
                try:
                    b = os.read(fd, 4096)
                except OSError:
                    return
                if not b:
                    return
                chunks.append(b.decode())
    drain(1.0)
    for w in writes:
        os.write(fd, w.encode()); drain(0.2)
    drain(1.5); os.waitpid(pid, 0)
    print([json.dumps(c) for c in chunks], SECRET in "".join(chunks))
run([SECRET + "\r"])                                  # echoed whole
run(["SECRET-0123456789-ABC", "DEFGHIJKLMNOPQRSTUVWXYZ-9876543210\r"])  # split
run(["SECRET-01234X\x7f56789-ABCDEFGHIJKLMNOPQRSTUVWXYZ-9876543210\r"])  # typo + DEL
```

Results, one row per input:

| input written by the host | Windows ConPTY, `Read-Host` and `set /p` | macOS PTY, `sh` `read` |
|---|---|---|
| the secret and Enter, one write | echoed whole in one read | echoed whole in one read |
| the secret in two writes 200 ms apart | split across two reads; no single read contains it | split across two reads; no single read contains it |
| a typo, DEL, then the rest, one write | the corrected secret, whole, in one read | `SECRET-01234X\b \b56789-...`: the typo and the erase are echoed, the secret never appears contiguously |
| masked prompt (`Read-Host -AsSecureString` / `stty -echo`) | 55 asterisks | nothing |

On Windows the echo arrived as plain text, framed by console sequences the
host must expect anyway: `ESC[?9001h ESC[?1004h` at start, a clear and home,
and an OSC 0 window title carrying the child's executable path. The 55-character
echo was wider than the 40-column pseudoconsole and still arrived without
cursor movement inside it in these runs.

## Cause

A pseudoterminal is a terminal, and a terminal echoes what is typed into it.
On Unix the line discipline echoes input when `ECHO` is set, and with
`ECHOE` it echoes an erase as backspace, space, backspace (termios). On
Windows the pseudoconsole is a console host whose output stream is the
rendering of its screen: `CreatePseudoConsole` documents the output as text
interleaved with virtual terminal sequences for the caller to present, so the
console's own echo of a cooked-mode read is part of it.

So the secret takes a round trip: in through the input pipe, back out through
the output pipe, under the host's control twice and recorded once. Two details
then defeat simple redaction:

- The echo arrives in pieces that follow the input writes and the reader's
  timing, so a filter applied to each read sees only fragments.
- The echo of an edited secret differs by platform. Unix echoes the keystrokes,
  so the bytes on the wire contain the erase sequence and never the secret
  itself. ConPTY in this probe repainted the result, so the wire contained the
  corrected secret and never the keystrokes the host wrote. A redactor that
  matches the bytes it wrote misses on Windows; one that matches the final
  value misses on Unix.

Not tested: keystrokes arriving one at a time over seconds on ConPTY, which may
render intermediate states, and other consoles or line editors (PSReadLine, a
REPL with its own echo) that redraw differently.

## Workaround

- Keep the secret out of the PTY when you can: pass it through an environment
  variable, a file with tight permissions, or the stdin of a child that is not
  attached to the pseudoterminal.
- When it must be typed, prefer prompts that do not echo:
  `Read-Host -AsSecureString` on Windows, `stty -echo` or a getpass-style
  prompt on Unix. Both suppressed the secret in the probe.
- Treat the whole sensitive interaction as unrecorded: stop recording before
  you write the secret and resume only at a completion point the protocol
  defines (the child's next known prompt, an explicit marker, or its exit), and
  record a placeholder for everything in between. Do not resume on the echo of
  Enter: a non-echoing prompt may never print one, and output can arrive late.
- Pattern redaction after the fact is a last resort, and none of the simple
  forms is safe. Matching each read misses split echoes; matching the bytes you
  wrote misses ConPTY's repaint; matching the final value misses Unix's echoed
  erases, whose raw form can be arbitrarily longer than the secret. A redactor
  that has to work must model the terminal (apply erases and repaints), map
  every match back to the raw bytes it removes, and fail closed by withholding
  any segment it cannot account for.

## Sources

- [learn.microsoft.com/en-us/windows/console/createpseudoconsole](https://learn.microsoft.com/en-us/windows/console/createpseudoconsole)
- [learn.microsoft.com/en-us/windows/console/creating-a-pseudoconsole-session](https://learn.microsoft.com/en-us/windows/console/creating-a-pseudoconsole-session)
- [learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/read-host](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/read-host)
- [man7.org/linux/man-pages/man3/termios.3.html](https://man7.org/linux/man-pages/man3/termios.3.html)
- [pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap11.html](https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap11.html)
