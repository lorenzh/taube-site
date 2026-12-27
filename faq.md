---
title: FAQ
description: Common questions about Taube and Taube Monitor.
---

# Frequently asked questions

## What is Taube?

With Taube, your coding agent can ask other coding agents. You write your prompt in Codex, Claude Code or Grok Build. Your agent hands parts of the work to the others and brings their answers back into your chat. There's a plugin for each of the three, and a command called `taube` that they use.

## What does the name mean?

*Taube* is German for pigeon. This one carries messages between your agents.

## Which agents can receive a task?

Codex, Claude Code, Grok Build, GitHub Copilot CLI, Factory Droid, Qwen Code, Amp and Mistral Vibe have a short name. Any other agent from the registry of the Agent Client Protocol (ACP) works with its ID. See [how Taube finds agents](/taube/discovery-notes).

## Do I need accounts or API keys for Taube?

Not for Taube. You need a sign-in for every agent you want to ask, the same one you use when you start that agent yourself.

## What do I need to install?

Node.js 22.13 or later with npm. That's enough for both Taube and Taube Monitor. The demo of the monitor also runs without Taube. See [get started](/start).

## Can I use Taube without a plugin?

Yes. You can install only the skills with `npx skills add lorenzh/taube`, or call the `taube` command yourself, for example in a script. See the [installation guide](/taube/installation) and the [CLI reference](/taube/cli).

## What is the Agent Client Protocol?

An open protocol for talking to a coding agent. Taube starts a small program for the agent, called an adapter, and talks to it over ACP. That's why any agent from the ACP registry can get a task.

## Where does Taube keep its data?

On your machine, in `~/.taube`. You'll find the session records, the results of sign-in checks and the full conversations there. They can contain your source code. To use another directory, set `LOSOFT_TAUBE_HOME`. See [Taube home](/taube/concepts#taube-home).

## How do I see what the agents are doing?

Run `npx @losoft/taube-monitor` in a second terminal. You see every job and can read its conversation while it runs. See the [Taube Monitor manual](/monitor/).

## Can several agents edit the same repository at once?

Yes, if every job gets its own Git worktree. Taube creates the branch and the directory for it. See [split work among agents](/use-cases/parallel-work).

## Can jobs run on another machine?

Yes, over SSH. This is still experimental. See [run jobs on other machines](/use-cases/remote-hosts).

## Is it stable?

Not yet. Both tools are below version 1.0, so commands and behavior can change between releases. Every change is in the changelogs of [Taube](/taube/changelog) and [Taube Monitor](/monitor/changelog).

## What does it cost?

Taube and Taube Monitor are free and open source under the MIT license. You pay for the agents as usual, to the companies behind them.

## Where do I report a bug or ask a question?

In the GitHub issues of [Taube](https://github.com/lorenzh/taube/issues) or [Taube Monitor](https://github.com/lorenzh/taube-monitor/issues). For a security problem, please follow the security policy instead. See [community](/community).
