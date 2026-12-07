#!/usr/bin/env node
// Build the 261207 coverage ledger for one source and fail on any undecided row.
//   node build-ledger.mjs <label> <repo> <doc-name> <inv-dir> <results-dir> [overrides.tsv]
// <inv-dir>/<label>.tsv is packets.mjs output (sha, date, class, dupOf, nfiles, subject).
// Lane rows come from <results-dir>/<label>_NN.md ("| sha10 | disposition | case | ...").
// overrides.tsv (sha-prefix<TAB>disposition<TAB>case) records the coordinator's verified verdicts.
// Writes <doc-name> (devlog/261207_windows_mining/NNN_<repo>.md) and inv/win_<repo>.txt so that
// scripts/check-coverage.mjs <repo> 261207_windows_mining can re-check the result.
import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
const [label, repo, docPath, invDir, resDir, ovFile] = process.argv.slice(2);
const inv = readFileSync(join(invDir, label + ".tsv"), "utf8").trim().split("\n").map(l => l.split("\t"));
const lane = new Map();
for (const f of readdirSync(resDir).filter(f => f.startsWith(label + "_") && f.endsWith(".md"))) {
  for (const line of readFileSync(join(resDir, f), "utf8").split("\n")) {
    const m = line.match(/^\|\s*`?([0-9a-f]{7,40})`?\s*\|\s*`?([^|`]+?)`?\s*\|\s*`?([^|`]*?)`?\s*\|/);
    if (m && !lane.has(m[1].slice(0, 10))) lane.set(m[1].slice(0, 10), { d: m[2].trim(), c: m[3].trim(), chunk: f.replace(/\.md$/, "") });
  }
}
const ov = new Map();
if (ovFile && existsSync(ovFile)) for (const l of readFileSync(ovFile, "utf8").split("\n")) {
  const [p, d, c] = l.split("\t"); if (p && d) ov.set(p.slice(0, 10), { d, c: c ?? "" });
}
const rows = [], bad = [];
const esc = s => String(s ?? "").replace(/\|/g, "/").slice(0, 110);
for (const [sha, date, cls, dupOf, , subject] of inv) {
  const k = sha.slice(0, 10);
  let d, c, by;
  if (ov.has(k)) ({ d, c } = ov.get(k), by = "coordinator");
  else if (cls === "DUP") { d = "DUP"; c = dupOf.slice(0, 10); by = "patch-id"; }
  else if (cls === "EMPTY") { d = "REJECT:no-windows-mechanism"; c = "empty diff"; by = "auto"; }
  else if (lane.has(k)) ({ d, c } = lane.get(k), by = lane.get(k).chunk);
  if (!d || /^TBD/i.test(d) || (/^NEW/.test(d) && by !== "coordinator")) bad.push(k + " " + (d ?? "missing"));
  rows.push("| " + k + " | " + date + " | " + cls + " | " + esc(d) + " | " + esc(c) + " | " + by + " | " + esc(subject) + " |");
}
const count = {};
for (const r of rows) { const d = r.split(" | ")[3].split(":")[0].split(" ")[0]; count[d] = (count[d] ?? 0) + 1; }
const head = "# " + repo + " coverage (261207 Windows mining)\n\nOne row per candidate commit. disposition: NEW <case> (case added this round), REF <case>\n(commit appended to that case's refs), COVERED <case> (mechanism already owned and cited), REJECT:<reason>,\nDUP <sha> (same patch-id as the named commit). decided-by: the lane chunk, patch-id, auto or coordinator.\n\nTotals: " + rows.length + " rows; " + Object.entries(count).map(([k, v]) => k + " " + v).join(", ") + ".\n\n| sha | date | class | disposition | case / note | decided-by | subject |\n|---|---|---|---|---|---|---|\n";
mkdirSync(dirname(docPath), { recursive: true });
writeFileSync(docPath, head + rows.join("\n") + "\n");
mkdirSync(join(dirname(docPath), "inv"), { recursive: true });
writeFileSync(join(dirname(docPath), "inv", "win_" + repo + ".txt"), inv.map(r => r[0] + "\t" + r[1] + "\t" + r[5]).join("\n") + "\n");
if (bad.length) { console.error(repo + ": " + bad.length + " undecided rows"); for (const b of bad.slice(0, 40)) console.error("  " + b); process.exit(1); }
console.log(repo + ": " + rows.length + " rows, 0 undecided; " + JSON.stringify(count));

