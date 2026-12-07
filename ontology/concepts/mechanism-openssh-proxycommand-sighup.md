---
id: mechanism-openssh-proxycommand-sighup
type: Mechanism
label: "openssh proxycommand sighup"
---

## Definition

OpenSSH sends SIGHUP to a still-running ProxyCommand as the session ends. Default signal termination bypasses application cleanup; merely handling SIGTERM does not handle this path.
