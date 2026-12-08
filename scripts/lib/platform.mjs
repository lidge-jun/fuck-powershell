// Platform axis: which OS a case belongs to, where inside that OS it applies, where it
// was seen, and how a query ("15.4 arm64 zsh", "ubuntu 24.04 systemd 255") is matched
// against it. One grammar for lint (case side) and the lookups (query side).
// Design: devlog/261207_macos_linux/000_design.md.

// ios and android are target platforms: a case names the platform whose behavior it documents,
// including host tools that only exist to drive it (simctl, devicectl, adb). Design:
// devlog/261208_ios_android/000_design.md.
export const OSES = ["windows", "macos", "linux", "ios", "android"];
// cases/<folder>/<category>/<id>.md: one OS folder per OS, cross-platform when a case names several.
export const OS_FOLDERS = [...OSES, "cross-platform"];
export const DEFAULT_OS = ["windows"];

const RANGE_FACETS = { macos: "macos", windows: "windows", kernel: "linux", ios: "ios", android: "android" };
const NAMED_FACETS = {
  distro: ["ubuntu", "debian", "fedora", "rhel", "centos", "rocky", "almalinux", "arch", "alpine", "opensuse", "nixos", "amzn", "mint", "pop", "raspbian"],
  init: ["systemd", "openrc", "runit", "sysvinit", "s6"],
  libc: ["glibc", "musl"],
};
const EXCLUSIVE_FACETS = {
  arch: ["arm64", "x64"],
  shell: ["bash", "zsh", "fish", "sh", "dash", "ksh", "pwsh", "powershell", "cmd"],
  session: ["gui", "wayland", "x11", "headless"],
};
const POSITIVE_FACETS = { lsm: ["apparmor", "selinux"], env: ["wsl", "container", "vm", "ci", "ssh", "simulator", "emulator", "physical"], features: null };
export const FACETS = [...Object.keys(RANGE_FACETS), ...Object.keys(NAMED_FACETS), ...Object.keys(EXCLUSIVE_FACETS), ...Object.keys(POSITIVE_FACETS)];
// Facets that only exist on one OS. distro, init, libc and lsm are Linux-only.
const FACET_OS = { ...RANGE_FACETS, distro: "linux", init: "linux", libc: "linux", lsm: "linux" };
const DISTRO_PARENT = { mint: "ubuntu", pop: "ubuntu", ubuntu: "debian", raspbian: "debian", centos: "rhel", rocky: "rhel", almalinux: "rhel" };
const ALIASES = { aarch64: "arm64", x86_64: "x64", amd64: "x64", xorg: "x11", osx: "macos", mac: "macos", win: "windows", alma: "almalinux", ipados: "ios" };
const OS_WORDS = new Set(["macos", "windows", "linux", "darwin", "ios", "android"]);
// The OS whose own version a bare number after the OS word (or with that os) names.
const OS_VERSION_FACET = { macos: "macos", windows: "windows", ios: "ios", android: "android" };
const VERSION = /^v?(\d+(?:\.\d+)*)$/;

export class PlatformConflict extends Error {
  constructor(message) { super("platform conflict: " + message); this.name = "PlatformConflict"; }
}

// ---- ranges ---------------------------------------------------------------
function parts(version) {
  const m = String(version).match(VERSION);
  return m ? m[1].split(".").map(Number) : null;
}
function compare(a, b) {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const d = (a[i] ?? 0) - (b[i] ?? 0);
    if (d) return Math.sign(d);
  }
  return 0;
}
export function parseRange(text) {
  const source = String(text ?? "").trim();
  if (source === "any") return [];
  if (!source) throw new Error("bad range: empty");
  return source.split("||").map(alt => {
    const comparators = alt.trim().split(/\s+/).filter(Boolean).map(tok => {
      const m = tok.match(/^(>=|<=|>|<|=)?(.+)$/);
      const v = parts(m[2]);
      if (!v) throw new Error("bad range: " + source);
      return { op: m[1] ?? "=", v };
    });
    if (!comparators.length) throw new Error("bad range: " + source);
    return comparators;
  });
}
export function satisfies(version, range) {
  const v = parts(version);
  if (!v) return false;
  const alts = parseRange(range);
  if (!alts.length) return true;
  return alts.some(alt => alt.every(({ op, v: w }) => {
    const c = compare(v, w);
    return op === ">=" ? c >= 0 : op === ">" ? c > 0 : op === "<=" ? c <= 0 : op === "<" ? c < 0 : c === 0;
  }));
}

// ---- case side --------------------------------------------------------------
const list = x => x === undefined || x === null || x === "" ? [] : Array.isArray(x) ? x : typeof x === "object" ? Object.values(x) : [x];
function named(entry) {
  const [name, ...rest] = String(entry).trim().split(/\s+/);
  return { name: name.toLowerCase(), range: rest.length ? rest.join(" ") : null };
}
// Lenient: never throws. Lint (checkCaseSchema) is where malformed data is reported.
export function normalizeCase(fm = {}) {
  const os = fm.os === undefined ? [...DEFAULT_OS] : list(fm.os).map(s => String(s).toLowerCase());
  const applies = {};
  const raw = fm.applies && typeof fm.applies === "object" && !Array.isArray(fm.applies) ? fm.applies : {};
  for (const [key, value] of Object.entries(raw)) {
    if (key in RANGE_FACETS) applies[key] = String(Array.isArray(value) ? value.join(" ") : value);
    else if (key in NAMED_FACETS) applies[key] = list(value).map(named);
    else applies[key] = list(value).map(v => String(v).toLowerCase());
  }
  return { os, applies, verifiedOn: list(fm.verified_on).map(String) };
}
export function osFolder(c) {
  return c.os.length > 1 ? "cross-platform" : c.os[0];
}
export function isDefaultCase(c) {
  return c.os.length === 1 && c.os[0] === "windows" && !Object.keys(c.applies).length;
}
export function summarizeApplicability(c) {
  if (isDefaultCase(c)) return "";
  // Each OS, followed by its own version range when the case has one.
  const seg = c.os.map(o => {
    const key = Object.keys(RANGE_FACETS).find(k => RANGE_FACETS[k] === o && c.applies[k]);
    return !key ? o : key === "kernel" ? o + " · kernel " + c.applies[key] : o + " " + c.applies[key];
  });
  for (const key of FACETS) {
    if (key in RANGE_FACETS || !c.applies[key]?.length) continue;
    const vals = key in NAMED_FACETS ? c.applies[key].map(e => e.range ? e.name + " " + e.range : e.name) : c.applies[key];
    seg.push(key + " " + vals.join(", "));
  }
  return seg.join(" · ");
}

// Schema rules for lint. fm is the shared-parser frontmatter; refs the case's refs list.
export function checkCaseSchema(fm, refs = []) {
  const errs = [];
  const declared = fm.os === undefined ? null : list(fm.os);
  if (declared !== null) {
    if (!Array.isArray(fm.os) || !declared.length) errs.push("os must be an inline list, e.g. os: [macos]");
    for (const o of declared) if (!OSES.includes(o)) errs.push("bad os: " + o);
    if (new Set(declared).size !== declared.length) errs.push("duplicate os");
  }
  const c = normalizeCase(fm);
  const os = c.os.filter(o => OSES.includes(o));
  if (fm.applies !== undefined && (typeof fm.applies !== "object" || Array.isArray(fm.applies))) errs.push("applies must be a block of keys");
  for (const [key, value] of Object.entries(c.applies)) {
    if (!FACETS.includes(key)) { errs.push("unknown applies key " + key); continue; }
    if (FACET_OS[key] && !os.includes(FACET_OS[key])) errs.push("applies." + key + " needs " + FACET_OS[key] + " in os");
    if (key in RANGE_FACETS) { try { parseRange(value); } catch (e) { errs.push("applies." + key + ": " + e.message); } continue; }
    if (!value.length) errs.push("applies." + key + " is empty");
    if (key in NAMED_FACETS) {
      for (const e of value) {
        if (!NAMED_FACETS[key].includes(e.name)) errs.push("applies." + key + ": unknown name " + e.name);
        if (e.range) { try { parseRange(e.range); } catch (err) { errs.push("applies." + key + ": " + err.message); } }
      }
      continue;
    }
    const vocab = EXCLUSIVE_FACETS[key] ?? POSITIVE_FACETS[key];
    if (vocab) for (const v of value) if (!vocab.includes(v)) errs.push("applies." + key + ": unknown value " + v);
  }
  // Evidence: every non-Windows OS needs an entry, verified or historical.
  const covered = new Map();
  for (const entry of c.verifiedOn) {
    const cut = entry.indexOf(" · ");
    if (cut < 0) { errs.push("verified_on '" + entry + "' needs a provenance after ' · '"); continue; }
    const facts = entry.slice(0, cut).trim(), provenance = entry.slice(cut + 3).trim();
    const [first, second] = facts.split(/\s+/);
    if (!os.includes(first)) { errs.push("verified_on '" + entry + "' must start with one of the case's os"); continue; }
    // not-observed carries a free-text reason (a doc, a source file) instead of a checked provenance,
    // but the reason must be there.
    if (second === "not-observed") {
      if (!provenance) errs.push("verified_on '" + entry + "': not-observed needs a reason after ' · '");
      covered.set(first, covered.get(first) ?? "not-observed");
      continue;
    }
    // version-unrecorded is an evidence sentinel (the source saw it but did not record the
    // version), never a query fact: it is removed before the facts are parsed.
    const tokens = facts.split(/\s+/);
    const unrecorded = tokens.includes("version-unrecorded");
    let q;
    try { q = parsePlatform(tokens.filter(t => t !== "version-unrecorded").join(" ")); }
    catch (e) { errs.push("verified_on '" + entry + "': " + e.message); continue; }
    const junk = [...q.ignored, ...q.features];
    if (junk.length) errs.push("verified_on '" + entry + "': unrecognized fact " + junk.join(", "));
    // A Linux entry's version may be the distro release, the kernel, or a component (systemd 255, glibc 2.39).
    const hasVersion = OS_VERSION_FACET[first] ? q[OS_VERSION_FACET[first]]
      : (q.distro?.version || q.kernel || q.init?.version || q.libc?.version);
    if (unrecorded && hasVersion) errs.push("verified_on '" + entry + "': version-unrecorded with a version");
    else if (!unrecorded && !hasVersion) errs.push("verified_on '" + entry + "' needs a " + first + " version" + (first === "linux" ? " (distro release, kernel=, or an init/libc version), or version-unrecorded" : " or version-unrecorded"));
    const provErr = checkProvenance(provenance, refs);
    if (provErr) errs.push("verified_on '" + entry + "': " + provErr);
    covered.set(first, "observed");
  }
  for (const o of os.filter(o => o !== "windows")) {
    if (!covered.has(o)) errs.push("verified_on must cover " + o + " (\"" + o + " <version facts> · <provenance>\")");
  }
  // A verified Windows side counts as an observed OS too (Windows cases carry no verified_on).
  const observed = [...covered.values()].includes("observed") || (os.includes("windows") && fm.repro === "verified");
  for (const [o, state] of covered) {
    if (state === "not-observed" && fm.repro !== "historical" && !observed) errs.push("verified_on: " + o + " not-observed needs repro: historical or another observed os");
  }
  // versions is the PowerShell axis: only meaningful when the case covers Windows.
  if (!os.includes("windows") && fm.versions !== undefined) errs.push("versions is the PowerShell axis; omit it when os has no windows");
  return errs;
}
function checkProvenance(p, refs) {
  let m;
  if ((m = p.match(/^([\w.-]+\/[\w.-]+)#(\d+)$/))) {
    const ok = refs.some(r => r.includes("github.com/" + m[1] + "/") && new RegExp("/(pull|issues)/" + m[2] + "(?:\\D|$)").test(r));
    return ok ? null : "provenance " + p + " is not in refs";
  }
  if ((m = p.match(/^([\w.-]+\/[\w.-]+)@([0-9a-f]{7,40})$/))) {
    const ok = refs.some(r => r.includes("github.com/" + m[1] + "/") && new RegExp("/commit/" + m[2]).test(r));
    return ok ? null : "provenance " + p + " is not in refs";
  }
  if (/^https:\/\/\S+$/.test(p) || /^first-party probe \d{4}-\d{2}-\d{2}$/.test(p)) return null;
  return "unrecognized provenance '" + p + "' (owner/repo#n, owner/repo@sha, https URL, or first-party probe YYYY-MM-DD)";
}

// ---- query side -------------------------------------------------------------
export function parsePlatform(text, os = null) {
  const q = { os: os || null, macos: null, windows: null, ios: null, android: null, kernel: null, distro: null, init: null, libc: null,
    arch: null, shell: null, session: null, lsm: [], env: [], features: [], ignored: [] };
  if (os && !OSES.includes(os)) throw new PlatformConflict("unknown os " + os);
  const setOs = (o, why) => {
    if (q.os && q.os !== o) throw new PlatformConflict(why + " implies " + o + " but the os is " + q.os);
    q.os = o;
  };
  const setOne = (key, value, why) => {
    if (q[key] !== null && JSON.stringify(q[key]) !== JSON.stringify(value)) throw new PlatformConflict("two values for " + key + ": " + JSON.stringify(q[key]) + " and " + why);
    q[key] = value;
  };
  const tokens = String(text ?? "").toLowerCase().split(/[\s,]+/).filter(Boolean);
  const bare = [];
  const versionAt = i => { const m = tokens[i]?.match(VERSION); return m ? m[1] : null; };
  for (let i = 0; i < tokens.length; i++) {
    let t = tokens[i];
    const eq = t.indexOf("=");
    if (eq > 0) {
      const key = t.slice(0, eq), raw = t.slice(eq + 1);
      const value = ALIASES[raw] ?? raw;
      if (key in RANGE_FACETS) {
        const v = value.match(VERSION)?.[1];
        if (!v) { q.ignored.push(t); continue; }
        setOs(RANGE_FACETS[key], key + "="); setOne(key, v, t);
      } else if (key in NAMED_FACETS) {
        const m = value.match(/^([a-z0-9]+?)(?:-v?(\d+(?:\.\d+)*))?$/);
        if (!m || !NAMED_FACETS[key].includes(m[1])) { q.ignored.push(t); continue; }
        setOs("linux", key + "="); setOne(key, { name: m[1], version: m[2] ?? null }, t);
      } else if (key in EXCLUSIVE_FACETS) {
        if (!EXCLUSIVE_FACETS[key].includes(value)) { q.ignored.push(t); continue; }
        setOne(key, value, t);
      } else if (key === "lsm" || key === "env" || key === "features") {
        if (key === "lsm") setOs("linux", t);
        if (key === "env" && value === "wsl") setOs("linux", t);
        q[key].push(value);
      } else q.ignored.push(t);
      continue;
    }
    t = ALIASES[t] ?? t;
    if (OS_WORDS.has(t)) {
      const o = t === "darwin" ? "macos" : t;
      setOs(o, t);
      const v = versionAt(i + 1);
      if (v) {
        i++;
        if (OS_VERSION_FACET[t]) setOne(OS_VERSION_FACET[t], v, t + " " + v); // darwin is not in the map
        else q.ignored.push(tokens[i]); // linux <n> is a distro release or a kernel; darwin <n> is not the macOS version
      }
      continue;
    }
    let facet = Object.keys(EXCLUSIVE_FACETS).find(k => EXCLUSIVE_FACETS[k].includes(t));
    if (facet) { setOne(facet, t, t); continue; }
    facet = Object.keys(NAMED_FACETS).find(k => NAMED_FACETS[k].includes(t));
    if (facet) {
      setOs("linux", t);
      const v = versionAt(i + 1);
      if (v) i++;
      setOne(facet, { name: t, version: v }, t);
      continue;
    }
    if (POSITIVE_FACETS.lsm.includes(t)) { setOs("linux", t); q.lsm.push(t); continue; }
    if (POSITIVE_FACETS.env.includes(t)) { if (t === "wsl") setOs("linux", t); q.env.push(t); continue; }
    if (t === "kernel") {
      const v = versionAt(i + 1);
      if (v) { i++; setOs("linux", "kernel"); setOne("kernel", v, "kernel " + v); } else q.ignored.push(t);
      continue;
    }
    const v = t.match(VERSION)?.[1];
    if (v) { bare.push(tokens[i]); continue; }
    q.features.push(t);
  }
  // A bare version is the version of the stated OS (macOS, Windows build, iOS, Android),
  // never a guessed Linux fact.
  for (const raw of bare) {
    const v = raw.match(VERSION)[1];
    const key = OS_VERSION_FACET[q.os];
    if (key) setOne(key, v, raw); // a second, different version is a conflict, never a silent drop
    else q.ignored.push(raw);
  }
  return q;
}

const yes = "yes", no = "no", unk = "unknown";
function orOf(results) { return results.includes(yes) ? yes : results.includes(unk) ? unk : results.length ? no : unk; }
function ancestors(name) { const out = []; for (let p = DISTRO_PARENT[name]; p; p = DISTRO_PARENT[p]) out.push(p); return out; }
function facetResult(key, want, q) {
  if (key in RANGE_FACETS) return q[key] === null ? unk : satisfies(q[key], want) ? yes : no;
  if (key in NAMED_FACETS) {
    const have = q[key];
    if (!have) return unk;
    if (!NAMED_FACETS[key].includes(have.name)) return unk;
    const up = key === "distro" ? ancestors(have.name) : [];
    return orOf(want.map(e => {
      if (e.name === have.name) return !e.range ? yes : have.version ? (satisfies(have.version, e.range) ? yes : no) : unk;
      return up.includes(e.name) ? unk : no;
    }));
  }
  if (key in EXCLUSIVE_FACETS) {
    const have = q[key];
    if (have === null) return unk;
    return orOf(want.map(w => {
      if (w === have) return yes;
      if (key === "session" && w === "gui" && (have === "wayland" || have === "x11")) return yes;
      if (key === "session" && have === "gui" && (w === "wayland" || w === "x11")) return unk;
      return no;
    }));
  }
  return want.some(w => q[key].includes(w)) ? yes : unk; // positive-only facets never exclude
}
export function evaluate(c, q) {
  const unknown = [], mismatch = [];
  if (!q.os) unknown.push("os");
  else if (!c.os.includes(q.os)) mismatch.push("os");
  for (const key of FACETS) {
    const want = c.applies[key];
    if (want === undefined || (Array.isArray(want) && !want.length)) continue;
    const fo = FACET_OS[key];
    if (fo && q.os && q.os !== fo) continue; // facet of another OS this case also names (or excluded by os already)
    const r = fo && !q.os ? unk : facetResult(key, want, q);
    if (r === no) mismatch.push(key); else if (r === unk) unknown.push(key);
  }
  return { verdict: mismatch.length ? "mismatch" : unknown.length ? "unknown" : "match", unknown, mismatch };
}

// A scope is created per lookup: it filters case nodes and counts what it excluded.
export function createScope({ os, platform } = {}) {
  if (!os && !platform) return null;
  const query = parsePlatform(platform ?? "", os ?? null);
  const excluded = { total: 0, byFacet: {} };
  return {
    query,
    test(node) {
      const r = evaluate({ os: node.os ?? DEFAULT_OS, applies: node.applies ?? {} }, query);
      if (r.verdict === "mismatch") {
        excluded.total++;
        for (const f of r.mismatch) excluded.byFacet[f] = (excluded.byFacet[f] ?? 0) + 1;
        return null;
      }
      return { verdict: r.verdict, unknown: r.unknown };
    },
    evaluate(node) { return evaluate({ os: node.os ?? DEFAULT_OS, applies: node.applies ?? {} }, query); },
    label() { return [os, platform].filter(Boolean).join(" "); }, // what the caller passed, no inferred repeats
    summary() {
      return { os: query.os, platform: platform ?? null, excluded: { total: excluded.total, byFacet: { ...excluded.byFacet } },
        ignored: [...query.ignored], features: [...query.features] };
    },
  };
}
export function excludedLine(summary) {
  const { total, byFacet } = summary.excluded;
  if (!total) return null;
  return "filtered: " + total + " outside scope (" + Object.entries(byFacet).map(([k, v]) => k + " " + v).join(", ") + ")";
}

