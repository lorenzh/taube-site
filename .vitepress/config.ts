import { defineConfig } from "vitepress";

const site = "https://taube.losoft.dev";
const description =
  "Taube lets your coding agents hand tasks to each other. Ask once in Codex, Claude Code or Grok Build and get the answers back in the same conversation.";
const experimental = ' <span class="VPBadge warning">experimental</span>';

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
    ["meta", { property: "og:image", content: `${site}/img/taube/social-preview.png` }],
    ["meta", { name: "twitter:card", content: "summary_large_image" }],
    ["meta", { name: "twitter:image", content: `${site}/img/taube/social-preview.png` }],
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
            { text: "Installation", link: "/taube/installation" },
            { text: "CLI reference", link: "/taube/cli" },
            { text: "Resume a native session", link: "/taube/resume" },
            { text: "Surface discovery", link: "/taube/discovery-notes" },
            {
              text: `Remote hosts${experimental}`,
              link: "/taube/cli#remote-hosts",
            },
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
            { text: "Terminal monitor", link: "/monitor/terminal-monitor" },
            {
              text: `Claude Code plugin${experimental}`,
              link: "/monitor/claude-code-plugin",
            },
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
        'Released under the MIT License. <a href="/community">Community</a> · <a href="/faq">FAQ</a> · <a href="https://github.com/lorenzh/taube">GitHub</a>',
      copyright: "Copyright © 2026 taube contributors",
    },
  },
});
