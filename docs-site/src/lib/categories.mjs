// Category labels and one-line descriptions. Shared by astro.config.mjs (sidebar) and the
// pages. A category missing here still renders, with a label derived from its id.
export const CATEGORIES = {
  "aliases": { label: "Aliases and shims", desc: "Commands that resolve to something else: aliases, shims, launchers." },
  "args-quoting": { label: "Quoting", desc: "Arguments re-split or re-quoted between shells and processes." },
  "streams": { label: "Streams", desc: "stdout, stderr and pipes that carry the wrong thing." },
  "encoding": { label: "Encoding", desc: "BOMs, code pages, line endings and mojibake." },
  "exit-codes": { label: "Exit codes", desc: "Success and failure reported wrong." },
  "versions": { label: "Versions", desc: "Behavior that changes between versions and installs." },
  "env-paths": { label: "Env and paths", desc: "PATH, environment variables, filesystem and path rules." },
  "ci-agents": { label: "CI and agents", desc: "Runners, schedulers and agents that assume a different host." },
  "collections": { label: "Collections", desc: "PowerShell values that change type with their count." },
  "parsing": { label: "Parsing", desc: "Serialization, culture settings and parsing tool output." },
  "permissions": { label: "Permissions", desc: "Privacy prompts, signing, quarantine and access policy." },
  "processes": { label: "Processes", desc: "Parents, children, signals and who owns a process." },
  "services": { label: "Services", desc: "launchd, systemd, Windows services and scheduled jobs." },
};
export const categoryLabel = (c) =>
  CATEGORIES[c]?.label ?? c.replace(/-/g, " ").replace(/^./, (s) => s.toUpperCase());

