---
id: workaround-dotnet-acl-read
type: Workaround
label: "read ACL descriptors with .NET"
---

## Definition

Use the appropriate .NET FileSecurity or DirectorySecurity constructor to read the required descriptor sections without autoloading Get-Acl, while retaining the caller's access policy and error handling.
