export type Source = {
  // Section of the site, also the folder the guides are copied to.
  section: "taube" | "monitor";
  repository: string;
  // Environment variable that names a local checkout.
  checkoutEnv: string;
  defaultCheckout: string;
  // Folder of the user guides inside the repository.
  guides: string;
  // Guides to publish, in sidebar order. All files of the folder if absent.
  only?: string[];
  // Images for the landing pages, relative to the repository root.
  images: string[];
};

export const sources: Source[] = [
  {
    section: "taube",
    repository: "lorenzh/taube",
    checkoutEnv: "TAUBE_DIR",
    defaultCheckout: "../taube",
    guides: "plugins/taube/skills/taube-docs/references",
    only: ["installation.md", "cli.md", "resume.md", "discovery-notes.md"],
    images: ["docs/logo.svg", "docs/how-it-works.png", "docs/monitor.png"],
  },
  {
    section: "monitor",
    repository: "lorenzh/taube-monitor",
    checkoutEnv: "TAUBE_MONITOR_DIR",
    defaultCheckout: "../taube-monitor",
    guides: "docs",
    only: ["terminal-monitor.md", "claude-code-plugin.md"],
    images: [
      "docs/overview.png",
      "docs/compare.png",
      "docs/details.png",
      "docs/monitor-demo.gif",
    ],
  },
];

export function sourceOf(section: string) {
  return sources.find((source) => source.section === section);
}
