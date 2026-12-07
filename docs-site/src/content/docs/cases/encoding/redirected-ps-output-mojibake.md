---
title: "capturing PowerShell output from another program mangles every non-ASCII character, because redirected output is encoded in the console codepage"
description: "You shell out to powershell.exe -Command from Node, Python, or Go to ask Windows something it only tells PowerShell — a profile path, an account name, a registry value. The answer comes back correct for English users…"
fp: {"id":"redirected-ps-output-mojibake","category":"encoding","os":["windows"],"versions":"5.1","applies":{},"appliesSummary":"","verifiedOn":[],"failure":"silent","context":["script","agent","ci"],"source":"first-party","repro":"historical","affects":[{"id":"shell-powershell-51","label":"powershell 51"},{"id":"env-windows","label":"windows"},{"id":"env-korean-codepage","label":"korean codepage"},{"id":"runtime-node","label":"node"}],"invokes":[{"id":"command-powershell","label":"powershell"}],"failsAs":[{"id":"error-mojibake","label":"mojibake"}],"mechanisms":[{"id":"mechanism-default-encoding","label":"default encoding"}],"fixes":[{"id":"workaround-base64-utf16-payload","label":"base64 utf16 payload"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/32","label":"lidge-jun/fuck-powershell#32"},{"url":"https://github.com/lidge-jun/opencodex/commit/f642a7b1f","label":"lidge-jun/opencodex@f642a7b1f"},{"url":"https://github.com/lidge-jun/opencodex/commit/85a5706a6a1a3f6b87660f622e49a34135411120","label":"lidge-jun/opencodex@85a5706a6a"},{"url":"https://github.com/lidge-jun/opencodex/blob/85a5706a6a1a3f6b87660f622e49a34135411120/src/tray/windows.ts#L121-L145","label":"lidge-jun/opencodex: src/tray/windows.ts"},{"url":"https://github.com/goat-si/goat/commit/1ceff031ce46ad9a50918649dc0d59344da99182","label":"goat-si/goat@1ceff031ce"}],"summary":"You shell out to powershell.exe -Command from Node, Python, or Go to ask Windows something it only tells PowerShell — a profile path, an account name, a registry value. The answer comes back correct for English users…","fixAnchor":"workaround","src":"cases/windows/encoding/redirected-ps-output-mojibake.md","related":[{"id":"bomless-bat-oem-codepage","category":"encoding","title":"a batch file with a non-ASCII path dies with 9009, and adding a BOM to fix it fuses onto the first line and kills it differently","os":["windows"]},{"id":"bom-less-ps1-cp949","category":"encoding","title":"A BOM-less .ps1 is read as ANSI — non-ASCII corrupts before execution","os":["windows"]},{"id":"wsh-bomless-vbs-codepage","category":"encoding","title":"A BOM-less UTF-8 VBScript launcher can corrupt non-ASCII paths","os":["windows"]},{"id":"oss-outfile-bom","category":"encoding","title":"Out-File writes UTF-16; your POSIX tools read garbage","os":["windows"]},{"id":"ps51-vs-7-split","category":"versions","title":"powershell.exe and pwsh are different languages wearing one syntax","os":["windows"]}]}
---

## Symptom

You shell out to `powershell.exe -Command` from Node, Python, or Go to ask
Windows something it only tells PowerShell — a profile path, an account name, a
registry value. The answer comes back correct for English users and corrupted for
everyone else:

```
expected: C:\Users\정준\AppData\Local
received: C:\Users\ъ á\AppData\Local
```

Run the same command interactively and it prints perfectly. The corruption
appears only when the output is captured, which means it survives every manual
test and fails on the user's machine.

## Repro

```js
const { execFileSync } = require("node:child_process");
const out = execFileSync("powershell.exe",
  ["-NoProfile", "-Command", "[Environment]::GetFolderPath('LocalApplicationData')"],
  { encoding: "utf8" });
// non-ASCII characters in the path arrive as replacement junk
```

Decoding as UTF-8 is not the bug and switching to `latin1` is not the fix: the
bytes are in whatever the active codepage is — 949, 932, 1252 — which you do not
know and cannot assume.

## Cause

Windows PowerShell 5.1 encodes redirected output using `[Console]::OutputEncoding`,
which defaults to the console's active codepage rather than to UTF-8. A legacy
codepage cannot represent most non-ASCII characters, so they are replaced during
encoding — before your process ever sees a byte. The information is gone at the
source; no decoding choice on your side can recover it.

It is invisible interactively because the console renders with the same codepage
it encoded with, so the round trip looks lossless on screen.

PowerShell 7 defaults to UTF-8 and mostly avoids this, but you do not get to
choose which one is on the machine: `powershell.exe` is 5.1 and is the one
guaranteed to exist.

The same applies to the stock console tools you might call instead of PowerShell. OpenCodex read its own Run-key entry back through `reg.exe query`, decoded the captured bytes as UTF-8, and a correct entry under a non-ASCII profile path came back with replacement characters, so the CLI called its own registration "foreign, stale, or points to missing package files" (commit 85a5706). Capture bytes and decode them with the producer's code page, or read the registry through an API that returns Unicode.

## Workaround

Do not let the text cross the boundary as text. Have PowerShell encode the value
into ASCII on its side and decode it on yours:

```js
const expr = "[Environment]::GetFolderPath('LocalApplicationData')";
const script = [
  "$ErrorActionPreference = 'Stop'",
  `$v = [string](${expr})`,
  "$b = [System.Text.Encoding]::Unicode.GetBytes($v)",
  "[Console]::Out.Write([Convert]::ToBase64String($b))",
].join("; ");

const b64 = execFileSync("powershell.exe",
  ["-NoLogo", "-NoProfile", "-NonInteractive", "-Command", script],
  { encoding: "utf8" });

const value = Buffer.from(b64.trim(), "base64").toString("utf16le");
```

Base64 is pure ASCII, so every codepage transmits it unchanged, and UTF-16LE is
what Windows strings already are — no lossy step anywhere in the chain. Validate
the base64 shape before decoding, so a PowerShell error message on stdout fails
loudly instead of decoding into garbage.

Setting `[Console]::OutputEncoding = [Text.Encoding]::UTF8` inside the script is
the lighter fix and works in many cases, but it mutates console state your caller
may share, and on 5.1 it interacts badly with a host that has already written
output.

---

The corpus's other encoding cases are about files you WRITE — BOMs, UTF-16
defaults, CP949 script files. This one is about a value in flight: the file
system is fine, the string is fine, and the pipe between two processes is where
it dies.

## Sources

- [lidge-jun/fuck-powershell#32](https://github.com/lidge-jun/fuck-powershell/issues/32)
- [lidge-jun/opencodex@f642a7b1f](https://github.com/lidge-jun/opencodex/commit/f642a7b1f)
- [lidge-jun/opencodex@85a5706a6a](https://github.com/lidge-jun/opencodex/commit/85a5706a6a1a3f6b87660f622e49a34135411120)
- [lidge-jun/opencodex: src/tray/windows.ts](https://github.com/lidge-jun/opencodex/blob/85a5706a6a1a3f6b87660f622e49a34135411120/src/tray/windows.ts#L121-L145)
- [goat-si/goat@1ceff031ce](https://github.com/goat-si/goat/commit/1ceff031ce46ad9a50918649dc0d59344da99182)
