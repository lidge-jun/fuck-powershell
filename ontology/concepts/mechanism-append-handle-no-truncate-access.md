---
id: mechanism-append-handle-no-truncate-access
type: Mechanism
label: "append handle lacks truncate access"
---

## Definition

On Windows a Rust append-only file handle lacks FILE_WRITE_DATA, which SetEndOfFile requires to change the file length; appending can work while set_len is denied.
