---
id: error-user-namespace-unmapped-root-ownership
type: ErrorSignature
label: "Host root ownership can appear unmapped inside a user namespace"
---

## Definition

OBSERVED: in proof run 44062651705, server test shards had 11 and 23 failures when host root-owned ancestors appeared as uid 65534 in the bubblewrap user namespace.
