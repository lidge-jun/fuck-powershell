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
| Command | 48 |
| Environment | 8 |
| ErrorSignature | 126 |
| Mechanism | 309 |
| Runtime | 5 |
| Shell | 3 |
| Workaround | 285 |
| Case | 353 |

Total: 1137 nodes, 1971 edges. Generated from case
frontmatter — see [Mechanisms](/fuck-powershell/ontology/mechanisms/) and
[Error signatures](/fuck-powershell/ontology/errors/).
