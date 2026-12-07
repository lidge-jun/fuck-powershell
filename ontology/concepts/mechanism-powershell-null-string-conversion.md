---
id: mechanism-powershell-null-string-conversion
type: Mechanism
label: "PowerShell null to string conversion"
---

## Definition

At a .NET string argument boundary, Windows PowerShell can convert a null value to an empty string, changing the meaning of APIs that distinguish null from an empty path.
