---
id: workaround-grant-full-disk-access
type: Workaround
label: "grant full disk access"
---

## Definition

Tell people to grant the program Full Disk Access to stop a privacy prompt.

## Why it's unsafe

It answers a different question than the prompt asks (an external volume prompts for Files & Folders > Removable Volumes), grants every protected location instead of one, and does not survive an update that changes the program's path: the next build at a new path prompts again.
