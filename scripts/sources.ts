export type Source = {
  // Section of the site, also the folder the guides are copied to.
  section: "taube" | "monitor";
  name: string;
  repository: string;
  package: string;
  // Environment variable that names a local checkout.
  checkoutEnv: string;
  defaultCheckout: string;
  // Folder of the user guides inside the repository.
  guides: string;
  // Files of the guides folder that are not user guides.
  exclude: string[];
  // Sidebar order. Guides that are not listed follow in alphabetical order.
  order: string[];
  // Images for the site's own pages, relative to the repository root.
  images: string[];
  // Headings of experimental features. The site adds a notice below each.
  experimental: { guide: string; heading: string; feature: string }[];
};

export const sources: Source[] = [
  {
    section: "taube",
    name: "Taube",
    repository: "lorenzh/taube",
    package: "@losoft/taube",
    checkoutEnv: "TAUBE_DIR",
    defaultCheckout: "../taube",
    guides: "plugins/taube/skills/taube-docs/references",
    exclude: [],
    order: [
      "getting-started.md",
      "installation.md",
      "concepts.md",
      "parallel-jobs.md",
      "follow-ups.md",
      "resume.md",
      "permissions.md",
      "configuration.md",
      "remote-hosts.md",
      "discovery-notes.md",
      "test-adapter.md",
      "troubleshooting.md",
      "cli.md",
    ],
    images: [
      "docs/logo.svg",
      "docs/how-it-works.png",
      "docs/monitor.png",
      "docs/social-preview.png",
    ],
    experimental: [
      { guide: "remote-hosts.md", heading: "# Remote hosts", feature: "Remote hosts are" },
      { guide: "cli.md", heading: "## Remote hosts", feature: "Remote hosts are" },
      {
        guide: "installation.md",
        heading: "## Install on a remote host",
        feature: "Remote hosts are",
      },
    ],
  },
  {
    section: "monitor",
    name: "Taube Monitor",
    repository: "lorenzh/taube-monitor",
    package: "@losoft/taube-monitor",
    checkoutEnv: "TAUBE_MONITOR_DIR",
    defaultCheckout: "../taube-monitor",
    guides: "docs",
    // Until the development documents move to docs/development/.
    exclude: ["development.md", "releasing.md"],
    order: [
      "terminal-monitor.md",
      "reading-sessions.md",
      "acting-on-sessions.md",
      "keyboard-shortcuts.md",
      "settings.md",
      "reports.md",
      "troubleshooting.md",
      "claude-code-plugin.md",
    ],
    images: [
      "docs/overview.png",
      "docs/compare.png",
      "docs/details.png",
      "docs/monitor-demo.gif",
    ],
    experimental: [
      {
        guide: "claude-code-plugin.md",
        heading: "# Claude Code plugin",
        feature: "The Claude Code plugin is",
      },
    ],
  },
];

export function sourceOf(section: string) {
  return sources.find((source) => source.section === section);
}

export function checkoutOf(source: Source, root: string) {
  const path = process.env[source.checkoutEnv] ?? source.defaultCheckout;
  return path.startsWith("/") ? path : `${root}/${path}`;
}

// Places listed guides first, in the given order, and the rest after them.
export function inOrder(guides: string[], order: string[]) {
  const rank = (guide: string) => {
    const at = order.indexOf(guide);
    return at === -1 ? order.length : at;
  };
  return [...guides].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
}
