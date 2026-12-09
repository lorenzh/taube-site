# Agent Instructions

## Package Manager

- Install with `bun install --frozen-lockfile`, using the Bun version pinned in `package.json`.

## Commands

| Task | Command |
| --- | --- |
| Type-check site config and scripts | `bun run check` |
| Sync guides and check links with a site build | `bun run build` |

- See `package.json` for the other scripts.

## External References

| Need | File |
| --- | --- |
| Setup, writing rules, and guide sources | `README.md` |
| CI checks and GitHub Pages deployment | `.github/workflows/deploy.yml` |

## Key Conventions

- `bun run sync` empties `taube/` and `monitor/` except `index.md`, then copies the guides and changelogs there; these files are git-ignored, so put new site pages elsewhere.
- Edit `taube/index.md` and `monitor/index.md` in this repository.
- Edit copied guides and changelogs in their source repositories.
- Sync reads `../taube` and `../taube-monitor` relative to the checkout root; set `TAUBE_DIR` and `TAUBE_MONITOR_DIR` to use other checkouts.
- In a worktree under `.worktrees/<name>`, run sync and build with `TAUBE_DIR=../../../taube TAUBE_MONITOR_DIR=../../../taube-monitor`.
- Check site claims against the released version.
- Use the experimental badge from `README.md` on site pages.
- Register experimental headings for copied guides in `scripts/sources.ts`.

## Commit Attribution

- Include a `Co-Authored-By:` trailer with the agent's name in every AI-authored commit.
