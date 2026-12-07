---
title: "editing one section of a CRLF file with LF-pure string code leaves a mixed-EOL file that every later diff and hash disagrees about"
description: "Your tool edits a config file — injects a section, removes a block, rewrites a key — and the result looks perfect. Then, days later:"
fp: {"id":"lf-pure-transform-mixes-eol","category":"encoding","os":["windows","macos"],"versions":"both","applies":{},"appliesSummary":"windows · macos","verifiedOn":["macos 26.6.2 arm64 · first-party probe 2026-12-07"],"failure":"silent","context":["script","ci","agent"],"source":"first-party","repro":"historical","affects":[{"id":"runtime-node","label":"node"},{"id":"runtime-bun","label":"bun"},{"id":"env-windows","label":"windows"}],"invokes":[],"failsAs":[],"mechanisms":[{"id":"mechanism-crlf-residue","label":"crlf residue"}],"fixes":[{"id":"workaround-eol-boundary-normalization","label":"eol boundary normalization"}],"unsafe":[],"refs":[{"url":"https://github.com/lidge-jun/fuck-powershell/issues/30","label":"lidge-jun/fuck-powershell#30"},{"url":"https://github.com/lidge-jun/opencodex/commit/22561a4598bb75e7b254474c1f998f025dda7a58","label":"lidge-jun/opencodex@22561a4598"},{"url":"https://github.com/lidge-jun/opencodex/commit/b394b035b","label":"lidge-jun/opencodex@b394b035b"},{"url":"https://github.com/lidge-jun/opencodex/commit/b394b035bfac14b0aac2b9ca439cd7f51b75dea2","label":"lidge-jun/opencodex@b394b035bf"}],"summary":"Your tool edits a config file — injects a section, removes a block, rewrites a key — and the result looks perfect. Then, days later:","fixAnchor":"workaround","src":"cases/cross-platform/encoding/lf-pure-transform-mixes-eol.md","related":[{"id":"cmd-lf-drops-first-byte","category":"encoding","title":"a batch file saved with Unix line endings makes cmd.exe eat the first byte of lines, so npm becomes pm and powershell becomes hell","os":["windows"]},{"id":"split-n-leaves-cr","category":"encoding","title":"splitting on newline leaves an invisible carriage return, so the line that closes your parser never matches","os":["windows","macos"]},{"id":"autocrlf-shebang-cr","category":"encoding","title":"your Windows checkout writes CRLF into the shebang, Git Bash runs it anyway, and the Linux runner reports an interpreter that plainly exists as missing","os":["windows","macos","linux"]}]}
---

## Symptom

Your tool edits a config file — injects a section, removes a block, rewrites a
key — and the result looks perfect. Then, days later:

- a diff shows the whole file changed when you touched four lines
- a content hash you store for change detection never matches again
- an idempotent operation is not idempotent; running it twice produces a third
  state
- a block your remove-function knows how to match no longer matches, so removal
  reports success and removes nothing

The file is now half CRLF and half LF, and nothing in your editor shows it.

OBSERVED: On macOS 26.6.2 arm64, the same Node string transform produced mixed CRLF and LF: `"a=1\r\ninjected=true\nb=2\r\n"`.

## Repro

```js
// a config that was written on Windows
const original = "a=1\r\nb=2\r\n";

// an ordinary LF-pure transform: split, insert, join
const lines = original.split("\n");
lines.splice(1, 0, "injected=true");
const result = lines.join("\n");

JSON.stringify(result);
// "a=1\r\ninjected=true\nb=2\r\n"
//        ^^^^ original CRLF   ^^ your new LF
```

Two lines now end differently from their neighbours. Open it in any editor and it
looks identical to what you intended.

## Cause

Nearly all line-oriented string code is LF-pure: it splits on `"\n"`, joins with
`"\n"`, and builds new lines with `"\n"` in template literals. That is correct
for the lines it CREATES and wrong for the file it creates them in, because the
existing lines kept their CRs — `split("\n")` leaves them attached to the ends of
the elements rather than consuming them.

So the transform silently mixes terminators, and each downstream consumer breaks
differently:

- **git** with `core.autocrlf` normalizes on the way in, so the file that looked
  fine locally arrives changed everywhere
- **content hashes** cover bytes, and the bytes moved
- **your own remove-function**, if its pattern is LF-only, will not match the
  block it just wrote in a CRLF context — that is how a removal reports success
  while the block stays in the file and keeps taking effect

The last one is the expensive shape, because the tool tells you the state is one
thing and the file says another.

## Workaround

Normalize at the boundary and restore on write, rather than teaching every
transform about CRLF:

```js
function dominantEol(text) {
  const crlf = (text.match(/\r\n/g) ?? []).length;
  if (crlf === 0) return "\n";
  const bareLf = (text.match(/\n/g) ?? []).length - crlf;
  return crlf >= bareLf ? "\r\n" : "\n";
}

function applyEol(text, eol) {
  const lf = text.replace(/\r\n/g, "\n");
  return eol === "\n" ? lf : lf.replace(/\n/g, "\r\n");
}

const raw = readFileSync(path, "utf8");
const eol = dominantEol(raw);                 // measure BEFORE touching anything
let content = applyEol(raw, "\n");            // LF-pure interior
content = yourExistingTransforms(content);    // unchanged
writeFileSync(path, applyEol(content, eol));  // restore on the way out
```

Two details worth keeping. Measure the dominant ending from the ORIGINAL bytes,
not after any transform, or a file that was already mixed drifts further each
run. And if you hash for change detection, hash the FINAL bytes you wrote — a
hash of the LF interior will never match the file on disk.

Any pattern that matches a line you wrote earlier needs `\r?` for the same
reason: `/^# BEGIN block$/m` does not match `# BEGIN block\r`.

---

`split-n-leaves-cr` is the read side of this mechanism: a CR survives into a
comparison and a match fails. This is the write side — the CRs you did not
consume stay in the file and the ones you add are missing, so the artifact itself
becomes inconsistent.

## Sources

- [lidge-jun/fuck-powershell#30](https://github.com/lidge-jun/fuck-powershell/issues/30)
- [lidge-jun/opencodex@22561a4598](https://github.com/lidge-jun/opencodex/commit/22561a4598bb75e7b254474c1f998f025dda7a58)
- [lidge-jun/opencodex@b394b035b](https://github.com/lidge-jun/opencodex/commit/b394b035b)
- [lidge-jun/opencodex@b394b035bf](https://github.com/lidge-jun/opencodex/commit/b394b035bfac14b0aac2b9ca439cd7f51b75dea2)
