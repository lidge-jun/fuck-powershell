#!/usr/bin/env node
import { resolveRoot, loadSnapshot, search, preflight, errors, getCase, parseCaseMarkdown } from "./lib/fp-core.mjs";
import { createUpdater } from "./lib/auto-update.mjs";
import { createScope, excludedLine, summarizeApplicability, PlatformConflict } from "./lib/platform.mjs";

const SERVER_INFO = { name: "fuck-powershell", version: "0.4.0" };
const MODERN = ["2026-07-28"];
const LEGACY = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const SUPPORTED = [...MODERN, ...LEGACY];
const META_VERSION = "io.modelcontextprotocol/protocolVersion";
const META_CAPS = "io.modelcontextprotocol/clientCapabilities";
const META_SERVER = "io.modelcontextprotocol/serverInfo";
const LIST_TTL_MS = 3_600_000;
const INSTRUCTIONS = "MANDATORY for any task whose code, script or command will run on Windows or in Windows CI: consult this corpus of reproduced Windows failures BEFORE writing, editing or running that code, and again before you finalize. It also holds reproduced macOS and Linux failures: privacy (TCC) prompts, code signing and Gatekeeper, launchd and systemd services, a process outliving or losing its parent, focus on relaunch, test PATH isolation; for that kind of work on macOS or Linux, consult it the same way and pass os (and platform, e.g. \"15.4 arm64\" or \"ubuntu 24.04 systemd 255\") so other platforms' cases stay out. For code that drives an iOS or Android device, simulator or emulator (simctl, devicectl, adb, uiautomator, the Android SDK), pass os ios or android. Use fp_preflight for process spawning, PowerShell/cmd, PATH/env, encodings, redirects, exit codes, argument quoting and installers; for filesystem and process-lifecycle work (fsync, rename/replace, locked or held files, deleting directories, a process's cwd, stopping child processes or process trees, ports) use fp_search with the API and error names; the moment a Windows error appears, call fp_errors with its code before debugging. Read the top cases with fp_case and apply their workarounds. Skipping this has cost past agents long trial-and-error runs on failures already documented here.";
const ROOT = resolveRoot(import.meta.url);
const updater = createUpdater({ root: ROOT, log: (message) => process.stderr.write(`${message}\n`) });
let state = null;
let legacy = false;

function schema(properties, required = []) {
  return { type: "object", properties, ...(required.length ? { required } : {}), additionalProperties: false };
}
const str = (minLength, maxLength, description) => ({ type: "string", minLength, maxLength, description });
const tool = (name, title, description, inputSchema) => Object.freeze({
  name, title, description, inputSchema,
  annotations: { readOnlyHint: true, openWorldHint: false },
});
// Optional scope shared by all four tools: the corpus also holds macOS, Linux, iOS and Android cases.
// ios and android name the device platform being driven; the desktop values name the host.
const SCOPE = {
  os: { type: "string", enum: ["windows", "macos", "linux", "ios", "android"], description: "OS the code will run on, or ios/android for code that drives a device, simulator or emulator; cases for other OSes are left out." },
  platform: str(1, 120, "Optional facts about that machine or device, e.g. \"15.4 arm64 zsh\", \"ubuntu 24.04 systemd 255 musl wayland\" or \"android 14 emulator\"; cases that contradict them are left out."),
};
const TOOLS = Object.freeze([
  tool("fp_preflight", "Windows, macOS and Linux preflight (call first)",
    "REQUIRED before writing, editing or running any code, script or command that will run on Windows or in Windows CI and spawns processes, uses PowerShell or cmd, touches PATH/env, encodings, redirects, exit codes or argument quoting, or installs tools. On macOS or Linux, use it with os for permission prompts (TCC, signing), services (launchd, systemd) and process lifecycle; for iOS or Android device automation use operation device with os ios or android. Returns the reproduced failures for that combination, ranked, with the constraints to follow. Then read the top results with fp_case. Filesystem work is not in the operation list: use fp_search for it.",
    schema({
      runtime: { type: "string", enum: ["node", "bun", "rust", "electron", "powershell", "cmd"], description: "Runtime that will run the code." },
      operation: { type: "string", enum: ["spawn", "env-path", "encoding", "redirect", "exit-code", "quoting", "install", "ci", "service", "permission", "process", "device"],
        description: "Kind of work: service = launchd, systemd, scheduled tasks; permission = OS privacy prompts, signing, execution policy; process = parent/child lifetime, consoles, signals, focus; device = driving an iOS or Android device, simulator or emulator (adb, simctl, devicectl). Filesystem work is not listed: use fp_search." },
      target: str(1, 64, "Command or tool being invoked, e.g. npm, git, curl, python."),
      shell: { type: "string", enum: ["5.1", "7"], description: "Windows PowerShell 5.1 or PowerShell 7, if a PowerShell is involved." },
      ...SCOPE,
    })),
  tool("fp_search", "Search Windows, macOS and Linux failures",
    "REQUIRED for Windows filesystem and process-lifecycle work, and for any Windows-specific API or command in your plan or diff: search by API, command and error names, e.g. \"fsync EPERM\", \"rename EPERM\", \"cwd delete EBUSY\", \"npm spawn\". The same for macOS and Linux OS-integration APIs (\"tcc prompt\", \"launchctl\", \"systemctl --user\") and iOS or Android device tools (\"adb shell\", \"simctl booted\"), with os set. Call it before coding, not after the failure.",
    schema({ query: str(1, 200, "API, command, error or symptom words, e.g. fsync EPERM."), ...SCOPE }, ["query"])),
  tool("fp_errors", "Explain a Windows, macOS or Linux error",
    "Call this FIRST whenever an error appears on Windows, before debugging it, and for macOS or Linux OS errors (pass os): pass the error code (eperm, ebusy, enoent, einval, eaddrinuse...) and get the reproduced cases that produce it; then read the relevant ones with fp_case for the workaround.",
    schema({ signature: { type: "string", pattern: "^[a-z0-9-]{1,64}$", description: "Error code, lowercase, with or without the error- prefix, e.g. eperm." }, ...SCOPE }, ["signature"])),
  tool("fp_case", "Read a failure case",
    "Read a case returned by fp_preflight, fp_search or fp_errors before writing the code it warns about on Windows, macOS or Linux: symptom, cause, the tested workaround, where it applies and was seen, and its references. full:true returns the whole case markdown, including the reproduction.",
    schema({
      id: { type: "string", pattern: "^[a-z0-9-]{1,120}$", description: "Case id returned by fp_preflight, fp_search or fp_errors." },
      full: { type: "boolean", description: "true returns the whole case markdown, including the reproduction." },
      ...SCOPE,
    }, ["id"])),
]);

function send(value) { process.stdout.write(`${JSON.stringify(value)}\n`); }
function error(id, code, message, data) {
  send({ jsonrpc: "2.0", id, error: { code, message, ...(data === undefined ? {} : { data }) } });
}
function plain(value) { return value !== null && typeof value === "object" && !Array.isArray(value); }

function validate(name, args) {
  const definition = TOOLS.find((item) => item.name === name);
  if (!definition) throw new Error(`unknown tool ${name}`);
  if (!plain(args)) throw new Error("arguments must be an object");
  const { properties, required = [] } = definition.inputSchema;
  for (const field of required) if (!Object.hasOwn(args, field)) throw new Error(`missing ${field}`);
  for (const [field, value] of Object.entries(args)) {
    const rule = properties[field];
    if (!rule) throw new Error(`unknown field ${field}`);
    if (typeof value !== rule.type) throw new Error(`invalid ${field}: expected ${rule.type}`);
    if (rule.enum && !rule.enum.includes(value)) throw new Error(`invalid ${field}: expected ${rule.enum.join(", ")}`);
    if (rule.minLength && value.length < rule.minLength) throw new Error(`invalid ${field}: too short`);
    if (rule.maxLength && value.length > rule.maxLength) throw new Error(`invalid ${field}: too long`);
    if (rule.pattern && !new RegExp(rule.pattern).test(value)) throw new Error(`invalid ${field}: pattern mismatch`);
  }
  return args;
}

function corpus() {
  state = loadSnapshot(ROOT, state, { isBusy: updater.busy });
  return state;
}
function freshness(snapshot) {
  const result = { head: snapshot.head, caseCount: snapshot.caseCount, update: updater.status() };
  if (snapshot.dirty) result.dirty = true;
  if (snapshot.checkoutHead !== snapshot.head) result.checkoutHead = snapshot.checkoutHead;
  if (snapshot.warning) result.warning = snapshot.warning;
  return result;
}
function header(snapshot, scope) {
  const head = snapshot.head || "no-git";
  let line = `corpus ${head}${snapshot.dirty ? "+dirty" : ""}`;
  if (snapshot.checkoutHead !== snapshot.head) line += ` (checkout ${snapshot.checkoutHead || "no-git"}, rebuild pending)`;
  line += ` · ${snapshot.caseCount} cases`;
  if (scope) line += ` · scope ${scope.label()}`;
  if (process.env.FP_AUTO_UPDATE === "1") line += ` · update: ${updater.status() || "pending"}`;
  if (snapshot.warning) line += `\nwarning: ${snapshot.warning}`;
  return line;
}
const tag = (item) => item.applies?.verdict === "unknown" ? ` [unknown: ${item.applies.unknown.join(", ")}]` : "";
function applicabilityLine(a, scope) {
  if (a.verdict === "mismatch") return `does not apply to ${scope.label()}: ${a.mismatch.join(", ")}`;
  return `applies to ${scope.label()}: ${a.verdict}${a.unknown.length ? ` (unknown: ${a.unknown.join(", ")})` : ""}`;
}
function render(name, data, args, scope) {
  const filtered = scope ? excludedLine(scope.summary()) : null;
  const withFilter = (text) => filtered ? `${text}\n${filtered}` : text;
  if (name === "fp_preflight") {
    const lines = [`risk: ${data.risk}`];
    for (const item of data.cases) lines.push(`${item.score} ${item.id} — ${item.title} [${item.reason.join(", ")}]${tag(item)}`);
    if (data.constraints.length) lines.push("constraints:", ...data.constraints.map((item) => `- ${item}`));
    if (data.cases.length) lines.push(`next: fp_case {"id":"${data.cases[0].id}"}`);
    return withFilter(lines.join("\n"));
  }
  if (name === "fp_search") return withFilter(data.length ? data.map((item) => `${item.score} ${item.id} — ${item.title}${tag(item)}`).join("\n") : "no matches");
  if (name === "fp_errors") return withFilter(data.cases.length ? data.cases.map((item) => `${item.id} — ${item.title} (${item.category}, ${item.failure})${tag(item)}`).join("\n") : `no cases manifest ${data.signature}`);
  const scopeLine = data.applicability ? [applicabilityLine(data.applicability, scope)] : [];
  if (args.full) return [...scopeLine, data.markdown].join("\n");
  const summary = summarizeApplicability({ os: data.os, applies: data.applies });
  const lines = [...scopeLine, `# ${data.title}`, summary
    ? `${data.category} · ${summary} · ${data.failure}`
    : `${data.category} · versions ${data.versions ?? "unknown"} · ${data.failure}`];
  if (data.verifiedOn.length) lines.push(`verified on: ${data.verifiedOn.join("; ")}`);
  for (const section of ["Symptom", "Cause", "Workaround"]) {
    if (data.sections[section]) lines.push(`## ${section}`, data.sections[section]);
  }
  if (data.refs.length) lines.push("refs:", ...data.refs);
  lines.push("(repro omitted; call with full:true)");
  return lines.join("\n");
}
function callTool(params) {
  if (!plain(params) || typeof params.name !== "string") throw new Error("invalid name");
  const args = validate(params.name, params.arguments ?? {});
  updater.kick();
  try { return executeTool(params.name, args); }
  catch (cause) { return { content: [{ type: "text", text: cause.message }], isError: true }; }
}
function executeTool(name, args) {
  let scope;
  try { scope = createScope({ os: args.os, platform: args.platform }); }
  catch (cause) {
    if (cause instanceof PlatformConflict) return { content: [{ type: "text", text: cause.message }], isError: true };
    throw cause;
  }
  const snapshot = corpus();
  let data;
  if (name === "fp_preflight") data = preflight(snapshot.ix, args, scope);
  else if (name === "fp_search") data = search(snapshot.ix, args.query, scope);
  else if (name === "fp_errors") data = errors(snapshot.ix, args.signature, scope);
  else {
    const found = getCase(snapshot.ix, ROOT, args.id, scope);
    if (!found) return { content: [{ type: "text", text: `unknown case ${args.id}; try fp_search` }], isError: true };
    const parsed = parseCaseMarkdown(found.markdown);
    data = { id: found.id, title: parsed.title, file: found.file, category: found.category,
      failure: found.failure, versions: parsed.versions, os: parsed.os, applies: parsed.applies, verifiedOn: parsed.verifiedOn,
      refs: parsed.refs, ...(found.applicability ? { applicability: found.applicability } : {}),
      ...(args.full ? { markdown: found.markdown } : { sections: parsed.sections }) };
  }
  const filter = scope && name !== "fp_case" ? { filter: scope.summary() } : {};
  const structuredContent = { freshness: freshness(snapshot), ...(name === "fp_case" ? { case: data } : name === "fp_search" ? { cases: data } : data), ...filter };
  return { content: [{ type: "text", text: `${header(snapshot, scope)}\n${render(name, data, args, scope)}` }], structuredContent, isError: false };
}

function dispatch(message) {
  // MCP ids are strings or numbers (never null). Anything that is not a well-formed
  // request or notification gets -32600 with id null, never an echo of a bad id.
  const validId = plain(message) && ["string", "number"].includes(typeof message.id);
  if (!plain(message) || message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return error(validId ? message.id : null, -32600, "Invalid Request");
  }
  if (!Object.hasOwn(message, "id")) return;
  if (!validId) return error(null, -32600, "Invalid Request");
  const id = message.id;
  const params = message.params ?? {};
  if (message.method === "initialize") {
    legacy = true;
    const requested = plain(params) ? params.protocolVersion : null;
    return send({ jsonrpc: "2.0", id, result: { protocolVersion: LEGACY.includes(requested) ? requested : LEGACY[0],
      capabilities: { tools: {} }, serverInfo: SERVER_INFO, instructions: INSTRUCTIONS } });
  }
  const meta = plain(params) ? params._meta : null;
  let modern = false;
  if (plain(meta) && Object.hasOwn(meta, META_VERSION)) {
    if (typeof meta[META_VERSION] !== "string" || !plain(meta[META_CAPS])) return error(id, -32602, `Invalid params: _meta requires ${META_VERSION} and ${META_CAPS}`);
    if (!SUPPORTED.includes(meta[META_VERSION])) return error(id, -32022, "Unsupported protocol version", { supported: SUPPORTED, requested: meta[META_VERSION] });
    modern = true;
  } else if (!legacy) {
    return error(id, -32602, `missing _meta.${META_VERSION}; send it (2026-07-28) or initialize first (legacy: 2025-11-25 ...)`);
  }
  let result;
  if (message.method === "server/discover") result = { supportedVersions: SUPPORTED, capabilities: { tools: {} }, instructions: INSTRUCTIONS,
    ttlMs: LIST_TTL_MS, cacheScope: "public", ...(modern ? {} : { serverInfo: SERVER_INFO }) };
  else if (message.method === "tools/list") result = { tools: TOOLS, ttlMs: LIST_TTL_MS, cacheScope: "public" };
  else if (message.method === "ping" && !modern) result = {};
  else if (message.method === "tools/call") {
    try { result = callTool(params); }
    catch (cause) { return error(id, -32602, `Invalid params: ${cause.message}`); }
  } else return error(id, -32601, "Method not found");
  if (modern) result = { resultType: "complete", ...result, _meta: { [META_SERVER]: SERVER_INFO } };
  send({ jsonrpc: "2.0", id, result });
}

process.stdin.setEncoding("utf8");
let buffer = "";
process.stdin.on("data", (chunk) => {
  buffer += chunk;
  let cut;
  while ((cut = buffer.indexOf("\n")) !== -1) {
    const line = buffer.slice(0, cut).replace(/\r$/, "");
    buffer = buffer.slice(cut + 1);
    if (!line.trim()) continue;
    try { dispatch(JSON.parse(line)); }
    catch (cause) {
      if (cause instanceof SyntaxError) error(null, -32700, "Parse error");
      else process.stderr.write(`[fp-mcp] dispatch: ${cause.message}\n`);
    }
  }
});
process.stdin.on("end", () => process.exit(0));
updater.kick();
