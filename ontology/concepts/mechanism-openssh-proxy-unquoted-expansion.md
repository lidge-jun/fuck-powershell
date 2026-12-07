---
id: mechanism-openssh-proxy-unquoted-expansion
type: Mechanism
label: "unquoted OpenSSH proxy host expansion"
---

## Definition

Win32 OpenSSH may substitute a host name into a ProxyCommand command line without quoting it, then start the program without a shell; whitespace in that name can be parsed as argument separators by the target.
