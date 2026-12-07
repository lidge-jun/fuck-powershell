---
id: mechanism-electron-session-permission
type: Mechanism
label: "electron session permission"
---

## Definition

In Electron, the renderer's Notification.permission is answered by the session's permission handler. It does not read the OS notification authorization, so it can say granted after the person denied notifications in the OS prompt.
