---
title: "the is-main guard built by concatenating file:// with argv[1] can never be true on Windows, so your CLI exits 0 doing nothing"
description: "A dual-purpose ESM module — importable as a library, runnable as a CLI — runs on Windows, prints nothing, and exits 0. No error, no stack, no usage text. It works on macOS and Linux."
fp: {"id":"esm-is-main-file-url","category":"env-paths","os":["windows","macos"],"versions":"both","applies":{},"appliesSummary":"windows · macos","verifiedOn":["macos 26.6.2 arm64 · first-party probe 2026-12-07"],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"runtime-node","label":"node"},{"id":"runtime-bun","label":"bun"},{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-win32-path-normalization","label":"win32 path normalization"}],"fixes":[{"id":"workaround-realpath-both-sides","label":"realpath both sides"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/19","label":"lidge-jun/fuck-powershell#19"},{"url":"https://github.com/lidge-jun/codexclaw/commit/319371421bb9034756f68f99a406f85cd2694dda","label":"lidge-jun/codexclaw@319371421b"},{"url":"https://github.com/LilMGenius/paperthin/commit/2ce613c4210de570c3d8d33a9adb64b76ea7f9e6","label":"LilMGenius/paperthin@2ce613c421"}],"summary":"A dual-purpose ESM module — importable as a library, runnable as a CLI — runs on Windows, prints nothing, and exits 0. No error, no stack, no usage text. It works on macOS and Linux.","fixAnchor":"workaround","src":"cases/cross-platform/env-paths/esm-is-main-file-url.md","related":[{"id":"windows-rooted-path-current-drive","category":"env-paths","title":"A rooted Windows path can still depend on the current drive","os":["windows"]},{"id":"windows-dotdot-reparse-lexical","category":"env-paths","title":"A Windows link target containing dot dot can resolve differently from POSIX","os":["windows"]},{"id":"canonicalize-verbatim-path","category":"env-paths","title":"Rust's fs::canonicalize returns a verbatim path on Windows, and Task Scheduler, git and PowerShell each treat it as a different path","os":["windows"]},{"id":"test-path-trailing-whitespace","category":"env-paths","title":"Test-Path says True for a path with trailing whitespace that Node cannot open","os":["windows"]},{"id":"basename-split-slash-only","category":"parsing","title":"your allowlist matches on a basename computed with split slash, so every Windows client silently bypasses it","os":["windows","macos","linux"]}]}
---

## Symptom

A dual-purpose ESM module — importable as a library, runnable as a CLI — runs on
Windows, prints nothing, and exits 0. No error, no stack, no usage text. It works
on macOS and Linux.

The guard looks correct and is the shape half the ecosystem copied out of CommonJS
`require.main === module`:

```js
const isDirect = process.argv[1] !== undefined
  && import.meta.url === `file://${process.argv[1]}`;
if (isDirect) main(process.argv.slice(2));
```

On Windows that comparison is false for every possible invocation. `main()` is
never called, so the process falls off the end of the module and exits cleanly.
Exit code 0 is the worst part: every wrapper, CI step, and installer treats it as
success.

## Repro

```js
// whoami.mjs
console.log("meta:", import.meta.url);
console.log("argv:", process.argv[1]);
console.log("equal:", import.meta.url === `file://${process.argv[1]}`);
```

```
PS> node whoami.mjs
meta: file:///D:/work/whoami.mjs
argv: D:\work\whoami.mjs
equal: False
```

```
$ node whoami.mjs        # macOS / Linux
meta: file:///home/u/whoami.mjs
argv: /home/u/whoami.mjs
equal: true
```

The POSIX case works by coincidence: an absolute POSIX path starts with `/`, so
`"file://" + "/home/u/x.mjs"` accidentally produces the correct three-slash URL.

## Cause

`import.meta.url` is a real `file:` URL. A Windows one is
`file:///D:/work/whoami.mjs`: three slashes, a drive letter, forward slashes, and
percent-encoding for anything non-ASCII. `process.argv[1]` is a plain Win32 path,
`D:\work\whoami.mjs`. Concatenation produces `file://D:\work\whoami.mjs`, which
differs in the slash count, the separator direction, and the encoding — three
independent reasons the strings cannot match.

A space in the path breaks it a fourth way (`%20` in the URL, a literal space in
argv), and on a case-differing drive letter a fifth.

The adjacent trap, which bites on every OS: even a correctly built URL compares
unequal when the script is reached through a symlink, because `import.meta.url`
reports the realpath while `argv[1]` preserves the link. That is how npm global
bins and plugin caches invoke things, so a guard can pass your local test and skip
`main()` for every installed user.

## Workaround

Compare resolved paths, not strings, and resolve both sides:

```js
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

const isDirect = (() => {
  try {
    if (process.argv[1] === undefined) return false;
    const self = realpathSync(fileURLToPath(import.meta.url));
    let invoked = process.argv[1];
    try { invoked = realpathSync(invoked); } catch { /* keep unresolved */ }
    return self === invoked;
  } catch { return false; }
})();
```

`fileURLToPath` handles the drive letter, the slashes, and the percent-decoding.
The `realpathSync` pair handles the symlink. On Node 20.11+ and Bun, `import.meta.main`
does all of this for you and is the right answer when you can require that version.

Never reach for `import.meta.url.endsWith(basename)` as the quick fix: it fires for
any file with the same name anywhere on the machine.

---

Worth its own entry because the failure is silent and exit-0. The corpus's other
path traps are about *finding* things — `node-path-host-delimiter` is the PATH-list
separator, `pathext-bare-name-enoent` is extension resolution. This one is about
*identity*: two spellings of the same file that Windows makes unequal.

## macOS observation (2026-12-07)

OBSERVED: On macOS a space in the script path makes the concatenated file URL differ because import.meta.url percent-encodes it; plain POSIX paths without special characters can still match. On macOS 26.6.2 arm64 with Node v26.14.0, the following isolated probe returned `guard: false exit: 0`:

```sh
node -e 'const fs=require("fs"),os=require("os"),p=require("path"),cp=require("child_process");const d=fs.mkdtempSync(p.join(os.tmpdir(),"fpm audit "));const f=p.join(d,"main.mjs");fs.writeFileSync(f,"console.log(import.meta.url === `file://${process.argv[1]}`)\n");const r=cp.spawnSync(process.execPath,[f],{encoding:"utf8"});console.log("guard:",r.stdout.trim(),"exit:",r.status);fs.rmSync(d,{recursive:true,force:true})'
```

## Sources

- [lidge-jun/fuck-powershell#19](https://github.com/lidge-jun/fuck-powershell/issues/19)
- [lidge-jun/codexclaw@319371421b](https://github.com/lidge-jun/codexclaw/commit/319371421bb9034756f68f99a406f85cd2694dda)
- [LilMGenius/paperthin@2ce613c421](https://github.com/LilMGenius/paperthin/commit/2ce613c4210de570c3d8d33a9adb64b76ea7f9e6)
