---
id: mechanism-simctl-usage-to-stdout
type: Mechanism
label: "simctl prints usage to stdout and uses per-subcommand exit codes"
---

## Definition

On an unrecognised subcommand simctl writes its usage to stdout and exits 1; other failures use subcommand-specific codes such as 148, which are not a documented interface.
