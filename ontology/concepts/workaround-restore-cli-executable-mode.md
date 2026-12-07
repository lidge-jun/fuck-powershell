---
id: workaround-restore-cli-executable-mode
type: Workaround
label: "restore cli executable mode"
---

## Definition

After emitting the CLI, ensure the actual entry file has a valid interpreter line and `chmod 755` on the intended entry. Verify the packaged file and invoke the installed bin link.
