---
id: mechanism-npm-shim-only-install
type: Mechanism
label: "npm shim only install"
---

## Definition

npm install -g on Windows links only cmd-shim launchers (name, name.cmd, name.ps1) into the prefix. The real program is a .js file or a package-bundled .exe under prefix\node_modules, reachable only through a shell or by following the shim.
