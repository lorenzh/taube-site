---
title: Taube manual
description: User manual for Taube, the CLI and plugins that let coding agents hand tasks to each other.
---

# Taube manual

Taube lets your coding agents hand tasks to each other. Ask once in Codex, Claude Code or Grok Build; your agent sends parts of the work to other agents and brings their answers back.

| Guide | What it covers |
| --- | --- |
| [Installation](installation.md) | npm, GitHub, native plugins and standalone skills |
| [CLI reference](cli.md) | Commands, flags, output, authentication and permissions |
| [Session coordination](cli.md#coordinate-parallel-dispatches) | Background jobs, groups, dispatcher scopes, follow-ups, interrupts and results |
| [Remote hosts](cli.md#remote-hosts) <Badge type="warning" text="experimental" /> | SSH hosts, automatic placement and remote results |
| [Resume a native session](resume.md) | Resuming completed work and continuing failed or interrupted runs |
| [Surface discovery](discovery-notes.md) | Adapter discovery and installation |

New here? [Get started](/start), then see the [use cases](/use-cases/) and [best practices](/best-practices).

Taube is pre-1.0. Commands and behavior can change between releases. See the [changelog](changelog.md) for what changed.

Source code and issues: [lorenzh/taube](https://github.com/lorenzh/taube) · Package: [@losoft/taube](https://www.npmjs.com/package/@losoft/taube)
