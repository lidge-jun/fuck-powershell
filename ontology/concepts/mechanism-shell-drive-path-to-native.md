---
id: mechanism-shell-drive-path-to-native
type: Mechanism
label: "shell drive path passed to native Windows"
---

## Definition

A POSIX shell drive-mount path such as /c/tool, passed as data to a native Windows process, is not automatically interpreted as C:/tool; native path resolution or executable search uses Windows path rules.
