---
id: workaround-simplify-verbatim-path
type: Workaround
label: "simplify verbatim path"
---

## Definition

Before handing a canonical path to another program or comparing it with a stored path, drop the \\?\ prefix only when the plain form names the same file (drive or UNC root, under MAX_PATH, no component Win32 would rewrite), as the dunce crate does.
