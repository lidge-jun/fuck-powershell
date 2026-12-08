---
id: workaround-strip-cr-from-adb-output
type: Workaround
label: "Strip CR from adb shell output"
---

## Definition

Replace CRLF with LF in the bytes read from adb shell.

## Why it's unsafe

It also rewrites CR LF pairs that were really in the data, so it repairs some files and corrupts others, and it hides the translation instead of avoiding it. Use adb exec-out or adb pull.
