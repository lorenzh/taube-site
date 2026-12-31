# Taube site

The website of [Taube](https://github.com/lorenzh/taube) and [Taube Monitor](https://github.com/lorenzh/taube-monitor), served at <https://taube.losoft.dev>. It presents the project and holds the user manual of both.

The site is built with [VitePress](https://vitepress.dev). This repository holds:

- the home page, [get started](start.md), the [use cases](use-cases/), [best practices](best-practices.md), the [FAQ](faq.md) and the [community page](community.md);
- one overview page per manual, `taube/index.md` and `monitor/index.md`;
- the theme and its components in `.vitepress/theme/`. `base/base.css` holds the look that the sites of Taube, Collie, Basset and Seal share, in plain CSS. `palette.css` holds the colors of Taube.

The guides and changelogs are not stored here. The build copies them from the two project repositories.

| Section | Source |
| --- | --- |
| `/taube/` | `plugins/taube/skills/taube-docs/references/` and `CHANGELOG.md` in `lorenzh/taube` |
| `/monitor/` | the guides in `docs/` and `CHANGELOG.md` in `lorenzh/taube-monitor` |

To change a guide, edit it in its own repository. "Edit this page on GitHub" on every page leads to the right file.

## Writing for the site

Every statement about Taube on a page of this repository must be true for the released version. Take commands and prompts from the guides or the project READMEs, not from memory. The result in the hero of the home page comes from a real run and links to its write-up.

Experimental features carry an "experimental" badge. The pages here use `<Badge type="warning" text="experimental" />`. For a copied guide, list the heading under `experimental` in [scripts/sources.ts](scripts/sources.ts); the build adds the badge and a notice and fails if the heading is gone.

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

Every Markdown file in a guides folder is published and appears in the sidebar of its manual, with the first heading as its title. Nothing in this repository has to change for a new guide.

- To set its place in the sidebar, add the file to `order` in [scripts/sources.ts](scripts/sources.ts). Unlisted guides follow in alphabetical order.
- To keep a file of the folder off the site, add it to `exclude`.
- Link important guides from the overview page of the manual, `taube/index.md` or `monitor/index.md`.

## Share image

`public/og.png` is the image that link previews show. Its source is `scripts/share-image/og.html`. After a change, render it again with `bun scripts/share-image/render.ts` and commit the PNG. The script needs a local Playwright with Chromium, which is not a dependency of this site.

## Deployment

The [Deploy workflow](.github/workflows/deploy.yml) builds the site and publishes it to GitHub Pages on every push to `main`, every night, and on request. A pull request runs the build without publishing.

To publish right after a guide changed in another repository, run the workflow by hand or send a `repository_dispatch` event of type `guides-changed`.
