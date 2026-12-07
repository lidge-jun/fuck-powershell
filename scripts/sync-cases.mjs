#!/usr/bin/env bun
// Copy cases into docs-site/src/content/docs/cases/<category>/<id>.md for the Starlight site.
// The page URL is keyed by the frontmatter category and id, never by the source path, so a
// case keeps its URL when the cases/ tree is reorganized (for example by OS folders).
// Case facts go into one "fp" frontmatter object (JSON, which is valid YAML) that the site's
// components render: the fact block on the case page, the browse lists and search.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join, dirname, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseFrontmatter } from "./lib/frontmatter.mjs";
import { normalizeCase, summarizeApplicability, OSES } from "./lib/platform.mjs";

// Optional first argument: a corpus root (tests sync fixtures this way).
const ROOT = process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), "..");
const CASES = join(ROOT, "cases");
const OUT = join(ROOT, "docs-site", "src", "content", "docs", "cases");
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const arr = (x) => Array.isArray(x) ? x : x === undefined || x === null || x === "" ? [] : [x];
const PREFIX = /^(runtime|shell|command|mechanism|error|workaround|env)-/;
const concept = (id) => ({ id, label: id.replace(PREFIX, "").replace(/-/g, " ") });

// Plain text of the first paragraph under "## Symptom", for list rows and the meta description.
function summarize(body) {
  const sec = body.match(/(?:^|\n)## Symptom\r?\n+([\s\S]*?)(?=\r?\n## |$)/)?.[1] ?? "";
  const para = sec.split(/\r?\n\s*\r?\n/).find((p) => p.trim() && !p.trim().startsWith("```")) ?? "";
  const text = para.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "").replace(/\s+/g, " ").trim();
  if (text.length <= 220) return text;
  const cut = text.slice(0, 220);
  return cut.slice(0, cut.lastIndexOf(" ")) + "…";
}

// Short, scannable label for a reference URL.
function refLabel(url) {
  const gh = url.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)\/(commit|pull|issues|blob|tree)\/([^#?]+)/);
  if (gh) {
    const [, repo, kind, rest] = gh;
    if (kind === "commit") return repo + "@" + rest.slice(0, 10);
    if (kind === "pull" || kind === "issues") return repo + "#" + rest.split("/")[0];
    const path = rest.split("/").slice(1).join("/");
    return repo + ": " + (path || rest);
  }
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

const files = readdirSync(CASES, { recursive: true }).map(String).filter((f) => f.endsWith(".md"));
const cases = [];
for (const f of files) {
  const text = readFileSync(join(CASES, f), "utf8");
  // CRLF-tolerant: a Windows checkout with core.autocrlf=true hands us \r\n, and an
  // \n-only anchor silently skipped every CRLF case (which then vanished from the site).
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!m) continue;
  const fm = parseFrontmatter(text) ?? {};
  if (!fm.id) continue;
  const segs = f.split(/[\\/]/);
  // The OS comes from frontmatter; a top-level OS folder is only a fallback for a case
  // that does not declare one (absent os otherwise means [windows]).
  if (fm.os === undefined && OSES.includes(segs[0])) fm.os = [segs[0]];
  const category = fm.category || segs[segs.length - 2];
  const platform = normalizeCase(fm);
  const ont = fm.ontology && typeof fm.ontology === "object" ? fm.ontology : {};
  const body = m[2].replace(/^\s*# .*\r?\n/, "").trim();
  cases.push({
    id: fm.id, category, title: String(fm.title ?? fm.id), body, src: "cases/" + segs.join("/"),
    fp: {
      id: fm.id,
      category,
      os: platform.os,
      versions: platform.os.includes("windows") && fm.versions ? String(fm.versions) : null,
      applies: platform.applies,
      appliesSummary: summarizeApplicability(platform),
      verifiedOn: platform.verifiedOn,
      failure: fm.failure ?? null,
      context: arr(fm.context),
      source: fm.source ?? null,
      repro: fm.repro ?? null,
      affects: arr(ont.affects).map(concept),
      invokes: arr(ont.invokes).map(concept),
      failsAs: arr(ont.manifests_as).map(concept),
      mechanisms: arr(ont.caused_by).map(concept),
      fixes: arr(ont.mitigated_by).map(concept),
      unsafe: arr(ont.unsafe_fix).map(concept),
      refs: arr(fm.refs).map((url) => ({ url, label: refLabel(url) })),
      summary: summarize(m[2]),
      // Anchor of the first "## Workaround..." heading, slugged the way Starlight slugs headings.
      fixAnchor: (m[2].match(/^## (Workaround[^\r\n]*)/m)?.[1] ?? "")
        .toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-") || null,
      src: "cases/" + segs.join("/"),
      related: [],
    },
  });
}

// Related cases: shared mechanisms first, then shared error signatures.
for (const c of cases) {
  const mech = new Set(c.fp.mechanisms.map((x) => x.id));
  const errs = new Set(c.fp.failsAs.map((x) => x.id));
  c.fp.related = cases
    .filter((o) => o !== c)
    .map((o) => ({ o, score: o.fp.mechanisms.filter((x) => mech.has(x.id)).length * 2 + o.fp.failsAs.filter((x) => errs.has(x.id)).length }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.o.title.localeCompare(b.o.title))
    .slice(0, 5)
    .map(({ o }) => ({ id: o.id, category: o.category, title: o.title, os: o.fp.os }));
}

for (const c of cases) {
  const out = [
    "---",
    "title: " + JSON.stringify(c.title),
    "description: " + JSON.stringify(c.fp.summary || c.title),
    "fp: " + JSON.stringify(c.fp),
    "---",
    "",
    c.body,
    "",
    "## Sources",
    "",
    c.fp.refs.map((r) => "- [" + r.label.replace(/[[\]]/g, "") + "](" + r.url + ")").join("\n"),
    "",
  ].join("\n");
  const dir = join(OUT, c.category);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, c.id + ".md"), out);
  console.log("synced " + c.src + " -> cases/" + c.category + "/" + c.id);
}
console.log("synced " + cases.length + " cases");

