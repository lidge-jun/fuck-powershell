---
id: mechanism-bun-windows-numeric-exclusive-open-enoent
type: Mechanism
label: "Numeric exclusive-create flags can fail to create a file in Bun on Windows"
---

## Definition

Bun on Windows was reported to open a numeric O_WRONLY or O_CREAT or O_EXCL flag combination without the create bit, so an exclusive create of a new file fails with ENOENT. The string flag wx is the usual equivalent; affected Bun versions are not recorded.
