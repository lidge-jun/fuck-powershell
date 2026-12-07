#!/usr/bin/env node
// (copied from the Windows round; prior dispositions now include the Windows ledgers)
// Split a repo's packets into analyst lane chunks and attach prior fp dispositions.
//   node chunk.mjs <repo-label> <packets.txt> <fp-root> <out-dir> [size=200]
// A packet whose SHA prefix already appears in an earlier fp devlog decade doc gets a
// "PRIOR:" line quoting that row, so the analyst confirms it instead of re-mining.
import { readFileSync, writeFileSync, readdirSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";
const [label, pkFile, fp, outDir, sizeArg] = process.argv.slice(2);
const size = Number(sizeArg ?? 200);
mkdirSync(outDir, { recursive: true });
const prior = new Map();
const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const f of walk(join(fp, "devlog")).filter(f => f.endsWith(".md") && !f.includes("261207_macos_linux"))) {
  for (const line of readFileSync(f, "utf8").split("\n")) {
    for (const t of line.match(/\b[0-9a-f]{7,40}\b/g) ?? []) if (/[a-f]/.test(t) && /[0-9]/.test(t)) {
      const rel = f.slice(fp.length + 1);
      if (!prior.has(t)) prior.set(t, rel + ": " + line.trim().slice(0, 300));
    }
  }
}
const packets = readFileSync(pkFile, "utf8").split(/\n(?=### )/).filter(Boolean);
const out = [];
for (const p of packets) {
  const sha = p.slice(4, 14);
  let hit = null;
  for (const [t, row] of prior) if (sha.startsWith(t.slice(0, 10)) || t.startsWith(sha) || sha.startsWith(t)) { hit = row; break; }
  out.push(hit ? p.replace(/\n/, "\nPRIOR: " + hit + "\n") : p);
}
let n = 0;
for (let i = 0; i < out.length; i += size) {
  const name = label + "_" + String(++n).padStart(2, "0") + ".txt";
  writeFileSync(join(outDir, name), out.slice(i, i + size).join("\n"));
}
console.log(label, "packets=" + out.length, "prior=" + out.filter(p => p.includes("\nPRIOR: ")).length, "chunks=" + n);

