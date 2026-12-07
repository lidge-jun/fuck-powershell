---
id: mechanism-windows-posix-mode-does-not-secure-acl
type: Mechanism
label: "A POSIX mode on a secret file does not make its Windows ACL private"
---

## Definition

Windows access is governed by the security descriptor and inherited DACL; the POSIX group and other bits in a Node creation mode do not encode a private Windows ACL.
