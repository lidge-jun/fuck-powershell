#!/usr/bin/env bun
// fp — failure-intelligence lookup over the Landmine Ontology.
// Usage:
//   bun scripts/fp.mjs search <text...> [--os windows|macos|linux|ios|android] [--platform "<facts>"]
//   bun scripts/fp.mjs preflight --runtime node --operation spawn [--target npm] [--shell 5.1|7] [--os ...] [--platform ...] [--json]
//   bun scripts/fp.mjs case <id> [--os ...] [--platform ...]
//   bun scripts/fp.mjs errors <signature> [--os ...] [--platform ...]
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildGraph, createIndex, search, preflight, errors, getCase } from "./lib/fp-core.mjs";
import { createScope, excludedLine, PlatformConflict } from "./lib/platform.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const ix = createIndex(buildGraph(ROOT));
const [cmd, ...rest] = process.argv.slice(2);

function flags(args) {
  const o = { _: [] };
  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith("--")) { o[args[i].slice(2)] = args[i+1] && !args[i+1].startsWith("--") ? args[++i] : true; }
    else o._.push(args[i]);
  }
  return o;
}
const f = flags(rest);
let scope = null;
try { scope = createScope({ os: typeof f.os === "string" ? f.os : undefined, platform: typeof f.platform === "string" ? f.platform : undefined }); }
catch (error) {
  if (!(error instanceof PlatformConflict)) throw error;
  console.error(error.message);
  process.exit(2);
}
const tag = c => c.applies?.verdict === "unknown" ? "  [unknown: " + c.applies.unknown.join(", ") + "]" : "";
const filtered = () => { const line = scope && excludedLine(scope.summary()); if (line) console.log(line); };

if (cmd === "search") {
  const hits = search(ix, f._.join(" "), scope);
  for (const h of hits) console.log(h.score + "  " + h.id + "  (" + h.file + ")" + tag(h));
  if (!hits.length) console.log("no matches");
  filtered();
} else if (cmd === "preflight") {
  const out = preflight(ix, f, scope);
  console.log(f.json ? JSON.stringify(out, null, 2) : renderPreflight(out));
  if (!f.json) filtered();
} else if (cmd === "case") {
  const id = f._[0];
  const found = getCase(ix, ROOT, id, scope);
  if (!found) { console.error("unknown case " + id); process.exit(1); }
  if (found.applicability) {
    const a = found.applicability;
    const facets = a.verdict === "mismatch" ? a.mismatch : a.unknown;
    console.log("applies: " + a.verdict + (facets.length ? " (" + facets.join(", ") + ")" : ""));
  }
  console.log(found.markdown);
} else if (cmd === "errors") {
  const result = errors(ix, f._[0], scope);
  if (!result.cases.length) console.log("no cases manifest " + result.signature);
  for (const h of result.cases) console.log(h.id + "  (" + h.file + ")" + tag(h));
  filtered();
} else {
  console.log("usage: fp <search|preflight|case|errors> ...");
  process.exit(cmd ? 1 : 0);
}
function renderPreflight(o) {
  let s = "risk: " + o.risk + "\n";
  for (const c of o.cases) s += "  " + String(c.score).padStart(2) + "  " + c.id + "  [" + c.reason.join(", ") + "]" + tag(c) + "\n";
  if (o.constraints.length) s += "constraints:\n" + o.constraints.map(c => "  - " + c).join("\n");
  return s;
}

