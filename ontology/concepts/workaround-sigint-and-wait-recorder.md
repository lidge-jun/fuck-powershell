---
id: workaround-sigint-and-wait-recorder
type: Workaround
label: "stop simctl recordVideo with SIGINT and wait for exit"
---

## Definition

Send SIGINT to the recorder pid you started and wait for it to exit before reading the movie; escalate only after a bounded wait; reboot the simulator only when exit 16 persists with no live recorder process and you own the simulator.
