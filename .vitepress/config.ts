import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vitepress";
import { inOrder, sourceOf } from "../scripts/sources.ts";

const site = "https://taube.losoft.dev";
const description =
  "Taube lets your coding agents hand tasks to each other. Ask once in Codex, Claude Code or Grok Build and get the answers back in the same conversation.";
const experimental = ' <span class="VPBadge warning">experimental</span>';

// The sidebar of a manual lists the guides that the sync copied, so a guide
// added in its repository appears without a change here.
function guideItems(section: "taube" | "monitor") {
  const source = sourceOf(section);
  if (!source) return [];
  const folder = resolve(import.meta.dirname, "..", section);
  const copied = readdirSync(folder).filter(
    (file) => file.endsWith(".md") && file !== "index.md" && file !== "changelog.md",
  );
  return inOrder(copied, source.order).map((file) => {
    const text = readFileSync(resolve(folder, file), "utf8");
    const title = /^# (.+?)(?: <Badge.*)?$/m.exec(text)?.[1] ?? file;
    const marked = source.experimental.some(
      (note) => note.guide === file && note.heading.startsWith("# "),
    );
    return {
      text: marked ? `${title}${experimental}` : title,
      link: `/${section}/${file.replace(/\.md$/, "")}`,
    };
  });
}

// public/og.png, rendered from scripts/share-image/og.html.
const shareImageAlt =
  "Taube: your coding agents hand tasks to each other. A Taube Monitor window lists four jobs run by Claude, Grok and Codex. taube.losoft.dev";

export default defineConfig({
  lang: "en",
  title: "Taube",
  description,
  appearance: "dark",
  cleanUrls: true,
  srcExclude: ["README.md", "AGENTS.md", "CLAUDE.md", "sources/**"],
  sitemap: { hostname: site },
  lastUpdated: false,
  head: [
    ["link", { rel: "icon", type: "image/svg+xml", href: "/img/taube/logo.svg" }],
    ["meta", { name: "theme-color", content: "#16161e" }],
    ["meta", { property: "og:type", content: "website" }],
    ["meta", { property: "og:site_name", content: "Taube" }],
    ["meta", { property: "og:image", content: `${site}/og.png` }],
    ["meta", { property: "og:image:width", content: "1200" }],
    ["meta", { property: "og:image:height", content: "630" }],
    ["meta", { property: "og:image:alt", content: shareImageAlt }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:image", content: `${site}/og.png` }],
    ["meta", { name: "twitter:image:alt", content: shareImageAlt }],
  ],
  // Every page gets its own title, description and address for link previews.
  transformHead({ pageData }) {
    const path = pageData.relativePath.replace(/(index)?\.md$/, "");
    return [
      ["link", { rel: "canonical", href: `${site}/${path}` }],
      ["meta", { property: "og:url", content: `${site}/${path}` }],
      ["meta", { property: "og:title", content: pageData.title || "Taube" }],
      [
        "meta",
        { property: "og:description", content: pageData.description || description },
      ],
    ];
  },
  themeConfig: {
    logo: "/img/taube/logo.svg",
    nav: [
      { text: "Get started", link: "/start" },
      { text: "Use cases", link: "/use-cases/", activeMatch: "^/use-cases/" },
      { text: "Best practices", link: "/best-practices" },
      {
        text: "Manuals",
        activeMatch: "^/(taube|monitor)/",
        items: [
          { text: "Taube", link: "/taube/" },
          { text: "Taube Monitor", link: "/monitor/" },
        ],
      },
      {
        text: "Project",
        items: [
          { text: "FAQ", link: "/faq" },
          { text: "Community", link: "/community" },
          { text: "losoft.dev", link: "https://losoft.dev" },
          { text: "Imprint", link: "https://losoft.dev/imprint/" },
          { text: "Privacy", link: "https://losoft.dev/privacy/" },
          { text: "Taube changelog", link: "/taube/changelog" },
          { text: "Taube Monitor changelog", link: "/monitor/changelog" },
        ],
      },
    ],
    sidebar: {
      "/taube/": [
        {
          text: "Taube manual",
          items: [
            { text: "Overview", link: "/taube/" },
            ...guideItems("taube"),
            { text: "Changelog", link: "/taube/changelog" },
          ],
        },
        {
          text: "Learn",
          items: [
            { text: "Get started", link: "/start" },
            { text: "Use cases", link: "/use-cases/" },
            { text: "Best practices", link: "/best-practices" },
          ],
        },
        { text: "Taube Monitor manual", link: "/monitor/" },
      ],
      "/monitor/": [
        {
          text: "Taube Monitor manual",
          items: [
            { text: "Overview", link: "/monitor/" },
            ...guideItems("monitor"),
            { text: "Changelog", link: "/monitor/changelog" },
          ],
        },
        { text: "Taube manual", link: "/taube/" },
      ],
      "/": [
        {
          text: "Learn",
          items: [
            { text: "Get started", link: "/start" },
            { text: "Best practices", link: "/best-practices" },
            { text: "FAQ", link: "/faq" },
          ],
        },
        {
          text: "Use cases",
          items: [
            { text: "Overview", link: "/use-cases/" },
            { text: "Build from a spec", link: "/use-cases/spec-to-code" },
            { text: "Get a second opinion", link: "/use-cases/second-opinion" },
            { text: "Split work among agents", link: "/use-cases/parallel-work" },
            { text: "Compare agents on one task", link: "/use-cases/compare-agents" },
            { text: "Steer a running job", link: "/use-cases/steer-a-running-job" },
            {
              text: `Run jobs on other machines${experimental}`,
              link: "/use-cases/remote-hosts",
            },
          ],
        },
        {
          text: "Manuals",
          items: [
            { text: "Taube", link: "/taube/" },
            { text: "Taube Monitor", link: "/monitor/" },
          ],
        },
        { text: "Project", items: [{ text: "Community", link: "/community" }] },
      ],
    },
    outline: { level: [2, 3] },
    search: { provider: "local" },
    editLink: {
      // VitePress serializes this function into the client bundle, so it
      // cannot use imports or outer variables. Keep the paths in step with
      // scripts/sources.ts. A copied guide is edited in its own repository.
      pattern: ({ filePath }) => {
        const guides: Record<string, string> = {
          taube:
            "lorenzh/taube/edit/main/plugins/taube/skills/taube-docs/references",
          monitor: "lorenzh/taube-monitor/edit/main/docs",
        };
        const [section = "", file = ""] = filePath.split("/");
        const copied = file !== "" && file !== "index.md" && guides[section];
        return copied
          ? `https://github.com/${copied}/${file}`
          : `https://github.com/lorenzh/taube-site/edit/main/${filePath}`;
      },
      text: "Edit this page on GitHub",
    },
    socialLinks: [{ icon: "github", link: "https://github.com/lorenzh/taube" }],
    footer: {
      message:
        'Released under the MIT License. <a href="/community">Community</a> · <a href="/faq">FAQ</a> · <a href="https://github.com/lorenzh/taube">GitHub</a> · A project from <a href="https://losoft.dev">losoft.dev</a> · <a href="https://losoft.dev/imprint/">Imprint</a> · <a href="https://losoft.dev/privacy/">Privacy</a>',
      copyright: "Copyright © 2026 taube contributors",
    },
  },
});
