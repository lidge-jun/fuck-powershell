---
id: mechanism-windows-pipe-not-posix-poll
type: Mechanism
label: "Windows pipes lack POSIX poll"
---

## Definition

Windows anonymous pipe handles cannot be used with the Unix poll file descriptor readiness interface.
