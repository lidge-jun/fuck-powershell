---
id: workaround-stub-user-registry-writes
type: Workaround
label: "stub user registry writes in tests"
---

## Definition

Inject a registry implementation for tests and assert on recorded writes so a disposable home cannot cause persistent changes to the actual user registry.
