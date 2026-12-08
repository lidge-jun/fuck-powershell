---
id: mechanism-adb-shell-pty-newline-translation
type: Mechanism
label: "adb shell translates line endings"
---

## Definition

adb shell is a terminal path that can translate LF to CRLF, corrupting binary data; adb exec-out carries raw bytes.
