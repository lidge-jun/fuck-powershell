---
id: mechanism-node-watch-helper-ipc
type: Mechanism
label: "Node watch messages share helper IPC"
---

## Definition

Node watch dependency reporting can send messages on a worker or fork IPC channel also used for a helper's application protocol, so consumers must distinguish the two kinds of message.
