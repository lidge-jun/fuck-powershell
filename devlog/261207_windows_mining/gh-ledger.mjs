#!/usr/bin/env node
// PR/issue half of the 261207 coverage ledger.
//   node gh-ledger.mjs <label> <repo> <gh-listing.tsv> <prmerge.tsv> <commit-ledger.md> <results-dir> <out.md> [gh-overrides.tsv]
// A PR whose merge commit is a candidate inherits that commit's row ("SEE <sha10>: <disposition>").
// Every other PR/issue takes the PR/issue lane's verdict (results gh_NN.md), or a coordinator override.
import { readFileSync, writeFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
const [label, repo, listing, prmerge, commitLedger, resDir, out, ovFile] = process.argv.slice(2);
const rows = readFileSync(listing, "utf8").split("\n").filter(Boolean).map(l => l.split("\t"));
const merge = Object.fromEntries(readFileSync(prmerge, "utf8").split("\n").filter(Boolean).map(l => l.split("\t")));
const commitDisp = {};
for (const line of readFileSync(commitLedger, "utf8").split("\n")) {
  const c = line.split(" | "); if (c.length > 5 && /^\| [0-9a-f]{10}$/.test(c[0])) commitDisp[c[0].slice(2)] = c[3] + (c[4] ? " " + c[4] : "");
}
const lane = {};
for (const f of readdirSync(resDir).filter(f => /^gh_\d+\.md$/.test(f))) for (const line of readFileSync(join(resDir, f), "utf8").split("\n")) {
  const m = line.match(/^\|\s*(?:([a-z0-9]+)\s+)?(pr|issue)\s*#\s*(\d+)\s*\|\s*([^|]+?)\s*\|\s*([^|]*?)\s*\|/i);
  if (m) lane[(m[1] || "") + ":" + m[2].toLowerCase() + "#" + m[3]] = [m[4], m[5]];
}
const ov = {};
if (ovFile && existsSync(ovFile)) for (const l of readFileSync(ovFile, "utf8").split("\n")) { const [k, d, c] = l.split("\t"); if (k && d && k.startsWith(label + ":")) ov[k.slice(label.length + 1)] = [d, c || ""]; }
const outRows = [], bad = [];
const esc = s => String(s ?? "").replace(/\|/g, "/").slice(0, 100);
for (const [kind, num, state, title] of rows) {
  const key = kind + "#" + num; let d, c, by;
  const m = kind === "pr" ? merge[num] : "";
  if (ov[key]) { [d, c] = ov[key]; by = "coordinator"; }
  else if (m && commitDisp[m.slice(0, 10)]) { d = "SEE " + m.slice(0, 10); c = commitDisp[m.slice(0, 10)]; by = "merge commit"; }
  else if (lane[label + ":" + key] || lane[":" + key]) { [d, c] = lane[label + ":" + key] || lane[":" + key]; by = "gh lane"; }
  if (!d || /^(TBD|NEW-CANDIDATE)/i.test(d)) bad.push(key + " " + (d || "missing"));
  outRows.push("| " + kind + " #" + num + " | " + state + " | " + esc(d) + " | " + esc(c) + " | " + by + " | " + esc(title) + " |");
}
const head = "## " + repo + " pull requests and issues\n\nEvery PR and issue whose title matches the Windows token set or carries a windows label (gh-listing.sh).\n\n| item | state | disposition | case / note | decided-by | title |\n|---|---|---|---|---|---|\n";
writeFileSync(out, head + outRows.join("\n") + "\n");
if (bad.length) { console.error(repo + " PR/issue: " + bad.length + " undecided"); for (const b of bad.slice(0, 30)) console.error("  " + b); process.exit(1); }
console.log(repo + " PR/issue: " + outRows.length + " rows, 0 undecided");

