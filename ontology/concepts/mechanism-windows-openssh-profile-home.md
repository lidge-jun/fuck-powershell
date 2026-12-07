---
id: mechanism-windows-openssh-profile-home
type: Mechanism
label: "Windows OpenSSH profile home"
---

## Definition

The examined Windows OpenSSH implementation resolves its SSH home from the token user's profile registry entry rather than the HOME or USERPROFILE environment variable, so a wrapper using an overridden environment home can select different files.
