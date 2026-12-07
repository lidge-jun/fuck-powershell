---
id: mechanism-deleted-directory-watch-repeats
type: Mechanism
label: "deleted directory watch can repeat removal events"
---

## Definition

A Windows directory watcher can continue reporting removals after its watched directory has disappeared, so a consumer that assumes disappearance terminates the stream can repeatedly process notifications.
