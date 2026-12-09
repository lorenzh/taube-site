import { defineConfig } from "vitepress";
export default defineConfig({
  lang: "en",
  title: "Taube",
  description:
    "Taube lets your coding agents hand tasks to each other. User manual for Taube and Taube Monitor.",
  srcExclude: ["README.md", "AGENTS.md", "CLAUDE.md", "sources/**"],
  head: [["link", { rel: "icon", href: "/img/taube/logo.svg" }]],
  sitemap: { hostname: "https://taube.losoft.dev" },
  lastUpdated: false,
  themeConfig: {
    logo: "/img/taube/logo.svg",
    nav: [
      { text: "Taube", link: "/taube/", activeMatch: "^/taube/" },
      { text: "Taube Monitor", link: "/monitor/", activeMatch: "^/monitor/" },
    ],
    sidebar: {
      "/taube/": [
        {
          text: "Taube",
          items: [
            { text: "Overview", link: "/taube/" },
            { text: "Installation", link: "/taube/installation" },
            { text: "CLI reference", link: "/taube/cli" },
            { text: "Resume a native session", link: "/taube/resume" },
            { text: "Surface discovery", link: "/taube/discovery-notes" },
          ],
        },
        { text: "Taube Monitor", link: "/monitor/" },
      ],
      "/monitor/": [
        {
          text: "Taube Monitor",
          items: [
            { text: "Overview", link: "/monitor/" },
            { text: "Terminal monitor", link: "/monitor/terminal-monitor" },
            { text: "Claude Code plugin", link: "/monitor/claude-code-plugin" },
          ],
        },
        { text: "Taube", link: "/taube/" },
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
      message: "Released under the MIT License.",
    },
  },
});
