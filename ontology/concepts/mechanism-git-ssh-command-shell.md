---
id: mechanism-git-ssh-command-shell
type: Mechanism
label: "Git parses GIT_SSH_COMMAND as a shell command"
---

## Definition

Git interprets GIT_SSH_COMMAND as a shell command string, so unquoted spaces and shell escapes in an interpolated argument change the arguments received by the SSH program.
