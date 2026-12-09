# Taube site

The website of [Taube](https://github.com/lorenzh/taube) and [Taube Monitor](https://github.com/lorenzh/taube-monitor), served at <https://taube.losoft.dev>. It presents the project and holds the user manual of both.

The site is built with [VitePress](https://vitepress.dev). This repository holds the site configuration, the landing page and one overview page per manual. The guides are not stored here: the build copies them from the two project repositories.

| Section | Source |
| --- | --- |
| `/taube/` | `plugins/taube/skills/taube-docs/references/` in `lorenzh/taube` |
| `/monitor/` | `docs/terminal-monitor.md` and `docs/claude-code-plugin.md` in `lorenzh/taube-monitor` |

To change a guide, edit it in its own repository. "Edit this page on GitHub" on every page leads to the right file.

## Run it locally

Use the Bun version in [package.json](package.json). Clone `taube` and `taube-monitor` next to this repository, or set `TAUBE_DIR` and `TAUBE_MONITOR_DIR` to their checkouts.

```sh
bun install --frozen-lockfile
bun run dev      # copy the guides and start the dev server
bun run build    # copy the guides and build into .vitepress/dist
bun run preview  # serve the built site
bun run check    # type check the config and scripts
```

`bun run build` fails on a dead link. A link from a guide to a file that is not on the site, such as a development document, is rewritten to its GitHub address.

## Add or remove a guide

1. List the file in [scripts/sources.ts](scripts/sources.ts).
2. Add it to the sidebar in [.vitepress/config.ts](.vitepress/config.ts).
3. Link it from the overview page of its manual, `taube/index.md` or `monitor/index.md`.

## Deployment

The [Deploy workflow](.github/workflows/deploy.yml) builds the site and publishes it to GitHub Pages on every push to `main`, every night, and on request. A pull request runs the build without publishing.

To publish right after a guide changed in another repository, run the workflow by hand or send a `repository_dispatch` event of type `guides-changed`.
