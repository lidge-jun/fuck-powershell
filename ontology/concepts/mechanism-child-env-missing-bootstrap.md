---
id: mechanism-child-env-missing-bootstrap
type: Mechanism
label: "child environment missing Windows bootstrap state"
---

## Definition

A spawn given a replacement environment drops the OS variables Windows programs expect, above all SystemRoot (also windir, TEMP, TMP). Without SystemRoot some executables or their system DLLs fail at startup, so the child dies before its first output.
