---
id: workaround-strip-verbatim-prefix-blindly
type: Workaround
label: "strip verbatim prefix blindly"
---

## Definition

Remove a leading \\?\ from every path with a string replace.

## Why it's unsafe

A verbatim path can name a file that its plain form does not. Trailing dots or spaces, reserved names such as NUL or COM1, literal . or .. components, long paths and \\?\Volume{...} roots all change meaning or stop resolving once Win32 normalization runs. Simplify only when the plain form provably names the same file.
