---
id: mechanism-ancestor-watch-child-churn
type: Mechanism
label: "ancestor watcher receives child-list change ticks"
---

## Definition

On Windows a watched parent can report a change to a child directory when entries inside that child are added or removed. Treating the notification as ancestor replacement can trigger a reconciliation that changes the child list again.
