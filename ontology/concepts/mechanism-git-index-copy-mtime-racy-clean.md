---
id: mechanism-git-index-copy-mtime-racy-clean
type: Mechanism
label: "A freshly copied Git index can miss a same-tick same-size edit"
---

## Definition

Git uses the index mtime to identify potentially racy entries requiring content checks. A fresh copy can make an entry look safely older, so the unchanged stat data is trusted.
