import { getCollection } from "astro:content";
import { CATEGORIES, categoryLabel } from "./categories.mjs";
export { CATEGORIES, categoryLabel };

export const BASE = import.meta.env.BASE_URL.replace(/\/$/, "") + "/"; // "/fuck-powershell/"
export const link = (path = "") => BASE + path.replace(/^\//, "");

export type Concept = { id: string; label: string };
export type Fp = {
  id: string; category: string; os: string[]; versions: string | null;
  applies: Record<string, unknown>; appliesSummary: string; verifiedOn: string[];
  failure: string | null; context: string[]; source: string | null; repro: string | null;
  affects: Concept[]; invokes: Concept[]; failsAs: Concept[]; mechanisms: Concept[];
  fixes: Concept[]; unsafe: Concept[]; refs: { url: string; label: string }[];
  summary: string; src?: string; fixAnchor?: string | null;
  related: { id: string; category: string; title: string; os: string[] }[];
};
export type Case = Fp & { title: string; url: string };

export const OS_ORDER = ["windows", "macos", "linux", "ios", "android"];
export const OS_LABEL: Record<string, string> = { windows: "Windows", macos: "macOS", linux: "Linux", ios: "iOS", android: "Android" };
export const osLabel = (os: string) => OS_LABEL[os] ?? os;

export const FAILURE_LABEL: Record<string, string> = {
  "silent": "Silent",
  "hard-error": "Hard error",
  "misleading-error": "Misleading error",
};
export const FAILURE_HINT: Record<string, string> = {
  "silent": "No error; the result is wrong",
  "hard-error": "Fails with an error",
  "misleading-error": "Fails with an error that points elsewhere",
};
export const failureLabel = (f: string | null) => (f ? FAILURE_LABEL[f] ?? f : "Unknown");

export const caseUrl = (c: { category: string; id: string }) => link("cases/" + c.category + "/" + c.id + "/");

export function powershellNote(versions: string | null) {
  if (!versions) return "";
  if (versions === "both") return "PowerShell 5.1 and 7";
  if (versions === "5.1") return "PowerShell 5.1 only";
  if (versions === "7.x") return "PowerShell 7 only";
  return "PowerShell " + versions;
}

// One line per OS: the OS and its version range when the case names one.
const RANGE_KEY: Record<string, string> = { macos: "macos", windows: "windows", linux: "kernel", ios: "ios", android: "android" };
export function appliesRows(fp: Fp) {
  return OS_ORDER.filter((o) => fp.os.includes(o)).concat(fp.os.filter((o) => !OS_ORDER.includes(o))).map((os) => {
    const parts: string[] = [];
    const range = fp.applies?.[RANGE_KEY[os]];
    if (typeof range === "string" && range !== "any") parts.push((os === "linux" ? "kernel " : "") + range);
    if (os === "windows") { const p = powershellNote(fp.versions); if (p) parts.push(p); }
    return { os, label: osLabel(os), detail: parts.join(", ") };
  });
}
// Facets beyond the OS range (distro, init, arch, shell, session, env ...).
export function appliesFacets(fp: Fp) {
  const out: string[] = [];
  for (const [key, value] of Object.entries(fp.applies ?? {})) {
    if (["macos", "windows", "kernel", "ios", "android"].includes(key)) continue;
    const vals = (Array.isArray(value) ? value : [value]).map((v: any) =>
      v && typeof v === "object" ? (v.range ? v.name + " " + v.range : v.name) : String(v));
    if (vals.length) out.push(key + ": " + vals.join(", "));
  }
  return out;
}

export async function getCases(): Promise<Case[]> {
  const docs = await getCollection("docs", (e) => Boolean(e.data.fp));
  return docs
    .map((e) => ({ ...(e.data.fp as Fp), title: e.data.title, url: caseUrl(e.data.fp as Fp) }))
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function countBy<T>(items: T[], key: (t: T) => string | string[]) {
  const out: Record<string, number> = {};
  for (const it of items) for (const k of [key(it)].flat()) out[k] = (out[k] ?? 0) + 1;
  return out;
}

export function categoriesIn(cases: Case[]) {
  const counts = countBy(cases, (c) => c.category);
  const known = Object.keys(CATEGORIES).filter((c) => counts[c]);
  const extra = Object.keys(counts).filter((c) => !CATEGORIES[c]).sort();
  return [...known, ...extra].map((id) => ({ id, label: categoryLabel(id), desc: CATEGORIES[id]?.desc ?? "", count: counts[id] }));
}

// Compact search record for the client-side filter (home and /cases/).
export function searchRecord(c: Case) {
  const words = [c.id, c.category, ...c.os, c.failure ?? "",
    ...c.failsAs, ...c.mechanisms, ...c.invokes, ...c.affects, ...c.fixes].map((x: any) => typeof x === "string" ? x : x.label);
  return { t: c.title, u: c.url, c: c.category, o: c.os, f: c.failure, s: c.summary, k: words.join(" ").toLowerCase() };
}

