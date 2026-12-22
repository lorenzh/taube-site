---
title: FAQ
description: Frequent questions about Taube and Taube Monitor.
---

# Frequently asked questions

## What is Taube?

Taube lets your coding agents hand tasks to each other. You ask in Codex, Claude Code or Grok Build; your agent sends parts of the work to other agents and brings their answers back into the same conversation. It consists of native plugins for these three agents and a CLI.

## What does the name mean?

*Taube* is German for dove. It carries the messages.

## Which agents can receive a task?

Codex, Claude Code, Grok Build, GitHub Copilot CLI, Factory Droid, Qwen Code, Amp and Mistral Vibe have short aliases. Any other agent of the Agent Client Protocol (ACP) registry works by its ID. See [surface discovery](/taube/discovery-notes).

## Do I need accounts or API keys for Taube?

Taube itself needs none. Each agent you hand work to needs its own sign-in, the same one you use when you start that agent yourself.

## What do I need to install?

Both Taube and Taube Monitor run with Node.js 22.13 or later and npm. The monitor includes Taube, so you can try the demo without installing the CLI separately. See [get started](/start).

## Can I use Taube without a plugin?

Yes. Install the skills on their own with `npx skills add lorenzh/taube`, or call the `taube` CLI directly, for example in scripts. See the [installation guide](/taube/installation) and the [CLI reference](/taube/cli).

## What is the Agent Client Protocol?

ACP is an open protocol between a client and a coding agent. Taube starts the agent's ACP adapter and talks to it directly. That is why any agent of the ACP registry can receive a task.

## Where does Taube keep its data?

In the Taube home on your machine, `~/.taube` by default: session records, authentication results and turn history. Set `LOSOFT_TAUBE_HOME` to choose another directory. See the [CLI reference](/taube/cli#list-sessions).

## How do I see what the agents are doing?

Run `npx @losoft/taube-monitor` in a second terminal. It lists every job and shows each conversation live. See the [Taube Monitor manual](/monitor/).

## Can several agents edit the same repository at once?

Yes, when each job gets its own Git worktree. Taube creates a branch and a directory per job. See [split work among agents](/use-cases/parallel-work).

## Can jobs run on another machine?

Yes, over SSH. This feature is experimental. See [run jobs on other machines](/use-cases/remote-hosts).

## Is it stable?

Taube and Taube Monitor are pre-1.0. Commands and behavior can change between releases. The changelogs list every change: [Taube](/taube/changelog), [Taube Monitor](/monitor/changelog).

## What does it cost?

Taube and Taube Monitor are free and open source under the MIT license. The agents you hand work to are billed by their providers as usual.

## Where do I report a bug or ask a question?

In the GitHub issues of [Taube](https://github.com/lorenzh/taube/issues) or [Taube Monitor](https://github.com/lorenzh/taube-monitor/issues). Report a vulnerability through the security policy instead. See [community](/community).
