// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { readdirSync, existsSync } from "node:fs";
import { CATEGORIES, categoryLabel } from "./src/lib/categories.mjs";

// Categories present in the synced case pages (scripts/sync-cases.mjs runs before the build),
// known ones first in their editorial order.
const synced = new URL("./src/content/docs/cases/", import.meta.url);
const present = existsSync(synced)
  ? readdirSync(synced, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
  : [];
const categories = [
  ...Object.keys(CATEGORIES).filter((c) => present.includes(c)),
  ...present.filter((c) => !(c in CATEGORIES)).sort(),
];

export default defineConfig({
  site: "https://lidge-jun.github.io",
  base: "/fuck-powershell/",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "fuck-powershell",
      description:
        "Reproducible Windows, macOS, Linux, iOS and Android landmines for developers and coding agents: symptom, cause, fix and public evidence for each.",
      customCss: ["./src/styles/theme.css"],
      // Plain code frames: the terminal frame's window dots are decoration.
      expressiveCode: { defaultProps: { frame: "code" } },
      head: [
        // WCAG 2.5.3: Starlight's search button is named "Search" while it shows "Search Ctrl K".
        // Name it after what it shows once Starlight has set the platform shortcut.
        { tag: "script", content: "addEventListener('load',()=>{const b=document.querySelector('site-search button[data-open-modal]');const k=b&&b.querySelector('kbd');if(b&&k)b.setAttribute('aria-label','Search '+k.textContent.trim())})" },
      ],
      components: {
        PageTitle: "./src/components/PageTitle.astro",
        MarkdownContent: "./src/components/MarkdownContent.astro",
      },
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/lidge-jun/fuck-powershell" },
      ],
      sidebar: [
        { label: "Find", items: [
          { label: "Search and filter", link: "/cases/" },
          { label: "Error signatures", slug: "ontology/errors" },
          { label: "Graph explorer", link: "/ontology/graph/" },
        ]},
        { label: "By OS", items: [
          { label: "Windows", link: "/os/windows/" },
          { label: "macOS", link: "/os/macos/" },
          { label: "Linux", link: "/os/linux/" },
          { label: "iOS", link: "/os/ios/" },
          { label: "Android", link: "/os/android/" },
        ]},
        { label: "By category", items: categories.map((c) => ({ label: categoryLabel(c), link: "/cases/" + c + "/" })) },
        { label: "Reference", items: [
          { label: "Agent skill and MCP", slug: "skill" },
          { label: "Case schema", slug: "schema" },
          { label: "Ontology overview", slug: "ontology" },
          { label: "Mechanisms", slug: "ontology/mechanisms" },
        ]},
      ],
    }),
  ],
});

