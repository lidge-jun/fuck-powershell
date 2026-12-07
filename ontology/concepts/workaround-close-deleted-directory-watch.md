---
id: workaround-close-deleted-directory-watch
type: Workaround
label: "close a watch when its directory is gone"
---

## Definition

When a removal event arrives, check the watched directory itself and close its watch if the directory is gone, while retaining the watch for ordinary child removals.
