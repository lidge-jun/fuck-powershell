---
id: mechanism-child-env-missing-bootstrap
type: Mechanism
label: "child environment missing Windows bootstrap state"
---

## Definition

A spawn given a replacement environment drops OS variables a Windows child may need, such as SystemRoot, windir, TEMP and TMP. One project diagnosed a child that died before its first output as missing SystemRoot for system DLL loading; forwarding these variables fixed it.
