---
title: Taube manual
description: User manual for Taube, the CLI and plugins that let coding agents hand tasks to each other.
---

# Taube manual

With Taube, your coding agent can ask other coding agents. If you're new, follow [Get started](/start) first. Come back here when you want to know something in detail.

| Guide | What it covers |
| --- | --- |
| [Getting started](getting-started.md) | Install Taube and send a first task, in your agent or from the shell |
| [Installation](installation.md) | npm, GitHub, native plugins and standalone skills |
| [Concepts](concepts.md) | What the words mean: session, run, turn, caller, dispatcher, target, group |
| [Parallel jobs](parallel-jobs.md) | Run jobs in the background, ask several agents at once, collect the results |
| [Follow-ups](follow-ups.md) | Send another prompt to a job or interrupt it |
| [Resume a native session](resume.md) | Pick up a job that is finished, failed or was interrupted |
| [Permissions](permissions.md) | Decide what a job may do and answer its questions |
| [Configuration](configuration.md) | Default models and permissions, limits and MCP servers |
| [Remote hosts](remote-hosts.md) <Badge type="warning" text="experimental" /> | Run jobs on another machine over SSH |
| [Workflows](workflow.md) | Write jobs with several steps, check them and run them again |
| [Surface discovery](discovery-notes.md) | How Taube finds agents, and how to add or update one |
| [Test adapter](test-adapter.md) | Try Taube without a real agent |
| [Troubleshooting](troubleshooting.md) | What an error message means and what to do |
| [CLI reference](cli.md) | Every command, flag, output field and exit code |

Looking for ideas? See the [use cases](/use-cases/) and [best practices](/best-practices).

Taube is below version 1.0, so commands and behavior can change between releases. The [changelog](changelog.md) lists every change.

Source code and issues: [lorenzh/taube](https://github.com/lorenzh/taube) · Package: [@losoft/taube](https://www.npmjs.com/package/@losoft/taube)
