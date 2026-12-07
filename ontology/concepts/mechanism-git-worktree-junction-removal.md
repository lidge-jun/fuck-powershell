---
id: mechanism-git-worktree-junction-removal
type: Mechanism
label: "Git worktree cleanup handles Windows junctions inconsistently"
---

## Definition

Git for Windows worktree cleanup is reported to follow directory junctions in older versions and leave them behind in later versions, rather than consistently unlinking them without traversing their targets.
