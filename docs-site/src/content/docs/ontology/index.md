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
| Command | 45 |
| Environment | 6 |
| ErrorSignature | 109 |
| Mechanism | 281 |
| Runtime | 5 |
| Shell | 3 |
| Workaround | 259 |
| Case | 325 |

Total: 1033 nodes, 1832 edges. Generated from case
frontmatter — see [Mechanisms](/fuck-powershell/ontology/mechanisms/) and
[Error signatures](/fuck-powershell/ontology/errors/).
