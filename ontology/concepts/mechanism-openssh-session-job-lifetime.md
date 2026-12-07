---
id: mechanism-openssh-session-job-lifetime
type: Mechanism
label: "Windows OpenSSH session process lifetime"
---

## Definition

Windows OpenSSH session process accounting can tie descendants to the session's lifetime: a remaining child may delay channel completion, and a process intended to survive disconnect may instead be terminated with the session job.
