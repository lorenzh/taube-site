---
title: Taube manual
description: User manual for Taube, the CLI and plugins that let coding agents hand tasks to each other.
---

# Taube manual

Taube lets your coding agents hand tasks to each other. Ask once in Codex, Claude Code or Grok Build; your agent sends parts of the work to other agents and brings their answers back.

| Guide | What it covers |
| --- | --- |
| [Getting started](getting-started.md) | From installation to a first dispatch and its result |
| [Installation](installation.md) | npm, GitHub, native plugins and standalone skills |
| [Concepts](concepts.md) | Session, run, turn, dispatcher, caller, alias, target, adapter and group |
| [Parallel jobs](parallel-jobs.md) | Background jobs, groups, waiting and collecting results |
| [Follow-ups](follow-ups.md) | Send more to a conversation, queue a turn, interrupt a running one |
| [Resume a native session](resume.md) | Resuming completed work and continuing failed or interrupted runs |
| [Permissions](permissions.md) | Choose session and permission modes, approve tools and answer agent questions |
| [Configuration](configuration.md) | Dispatch defaults, concurrency limits and external MCP servers |
| [Remote hosts](remote-hosts.md) <Badge type="warning" text="experimental" /> | Check SSH hosts, send a local commit and retrieve a branch |
| [Workflows](workflow.md) | Discover named workflows, validate steps, follow runs and collect decisions |
| [Surface discovery](discovery-notes.md) | Adapter discovery and installation |
| [Test adapter](test-adapter.md) | Try Taube with the local test adapter, without a real agent |
| [Troubleshooting](troubleshooting.md) | Messages Taube prints, their cause and what to do |
| [CLI reference](cli.md) | Commands, flags, output and exit status |

New here? [Get started](/start), then see the [use cases](/use-cases/) and [best practices](/best-practices).

Taube is pre-1.0. Commands and behavior can change between releases. See the [changelog](changelog.md) for what changed.

Source code and issues: [lorenzh/taube](https://github.com/lorenzh/taube) · Package: [@losoft/taube](https://www.npmjs.com/package/@losoft/taube)
