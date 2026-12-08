---
id: mechanism-pty-echoes-input
type: Mechanism
label: "PTY echoes typed input on its output"
---

## Definition

A pseudoterminal echoes input back on its output: the Unix line discipline echoes keystrokes (and erases as backspace-space-backspace), and a Windows pseudoconsole renders its screen, including a cooked-mode read's echo. A secret written to the input returns on the output stream, split across reads.
