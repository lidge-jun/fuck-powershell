---
id: workaround-openssh-proxycommand-sighup
type: Workaround
label: "openssh proxycommand sighup"
---

## Definition

Handle SIGHUP as a graceful stop and flush pending state. Respect an inherited ignored SIGHUP disposition, such as under nohup, rather than replacing it unconditionally.
