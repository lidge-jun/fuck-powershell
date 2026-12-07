#!/usr/bin/env bun
// Regenerate skills/powershell-landmines/references/<category>.md from cases/.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { parseFrontmatter } from "./lib/frontmatter.mjs";
import { normalizeCase, summarizeApplicability } from "./lib/platform.mjs";

// Optional first argument: a corpus root (tests build fixtures this way).
const ROOT = process.argv[2] ?? join(dirname(fileURLToPath(import.meta.url)), "..");
const CASES = join(ROOT, "cases");
const OUT = join(ROOT, "skills", "powershell-landmines", "references");
mkdirSync(OUT, { recursive: true });

const byCat = {};
// Order by case id, so a reference file does not reshuffle when a case changes OS folder.
const byId = (a, b) => basename(a).localeCompare(basename(b));
for (const f of readdirSync(CASES, { recursive: true }).map(String).filter(f => f.endsWith(".md")).sort(byId)) {
  const text = readFileSync(join(CASES, f), "utf8");
  const cat = text.match(/^category:\s*(\S+)/m)?.[1];
  if (!cat) continue;
  (byCat[cat] ??= []).push(text);
}
for (const [cat, texts] of Object.entries(byCat)) {
  // CRLF-tolerant: an \n-only anchor leaves the whole YAML block in place on a Windows
  // checkout, so every reference file shipped the frontmatter it was meant to strip.
  // Frontmatter is stripped, so non-Windows cases keep where they apply and where they were
  // seen as two lines under the title. Windows cases without os/applies render as before.
  const body = texts.map(t => {
    const stripped = t.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
    const platform = normalizeCase(parseFrontmatter(t) ?? {});
    const summary = summarizeApplicability(platform);
    if (!summary) return stripped;
    const lines = "Applies: " + summary + (platform.verifiedOn.length ? "\nSeen on: " + platform.verifiedOn.join("; ") : "");
    return stripped.replace(/^(# .+)\r?\n/m, (m, h1) => h1 + "\n\n" + lines + "\n");
  }).join("\n\n---\n\n");
  writeFileSync(join(OUT, cat + ".md"), body);
  console.log("wrote references/" + cat + ".md (" + texts.length + " cases)");
}
