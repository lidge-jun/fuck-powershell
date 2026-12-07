---
id: mechanism-child-env-missing-bootstrap
type: Mechanism
label: "child environment missing Windows bootstrap state"
---

## Definition

A spawn given a replacement environment drops OS variables a Windows child may need, such as SystemRoot, windir, TEMP and TMP. One project's authors attributed a child that died before its first output to missing SystemRoot (system DLL loading); its Windows shard passed after several changes that included forwarding these variables.
