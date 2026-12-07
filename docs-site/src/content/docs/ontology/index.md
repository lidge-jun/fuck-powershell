---
title: Landmine Ontology
description: The failure graph behind the archive.
---

Every case is annotated with typed edges — what it affects, what it invokes,
which mechanism causes it, what error it manifests as, and which workarounds are
safe or tempting-but-unsafe. The graph powers the [fp lookup engine](/fuck-powershell/skill/).

[Open the graph explorer](/fuck-powershell/ontology/graph/) to walk from a mechanism or an
error to the cases behind it.

| type | count |
|---|---|
| Command | 43 |
| Environment | 6 |
| ErrorSignature | 85 |
| Mechanism | 224 |
| Runtime | 5 |
| Shell | 3 |
| Workaround | 224 |
| Case | 266 |

Total: 856 nodes, 1627 edges. Generated from case
frontmatter — see [Mechanisms](/fuck-powershell/ontology/mechanisms/) and
[Error signatures](/fuck-powershell/ontology/errors/).
