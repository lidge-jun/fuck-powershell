---
id: mechanism-simctl-recorder-finalizes-on-sigint
type: Mechanism
label: "simctl recordVideo finalizes only on SIGINT"
---

## Definition

simctl io recordVideo finalizes the movie only when it receives SIGINT; SIGTERM or SIGKILL leaves a 0-byte file and the simulator keeps refusing new recordings until it is rebooted.
