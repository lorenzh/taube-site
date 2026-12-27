---
title: Get started
description: Install Taube in your coding agent, hand over a first task and watch it in Taube Monitor.
---

# Get started

In a few minutes your coding agent hands a task to another agent and reports the answer back to you.

## What you need

- Node.js 22.13 or later and npm.
- At least two coding agents on your machine, for example Codex and Claude Code. Sign in to each agent you want to hand work to.

## 1. Install Taube in your agent

Install Taube where you type your prompts.

::: code-group

```sh [Codex]
codex plugin marketplace add https://github.com/lorenzh/taube.git
codex plugin add taube@taube-plugins
```

```sh [Claude Code]
claude plugin marketplace add https://github.com/lorenzh/taube.git
claude plugin install taube@taube-plugins
```

```sh [Grok Build]
grok plugin install 'lorenzh/taube#plugins/taube' --trust
```

```sh [Other agents]
npx skills add lorenzh/taube
```

:::

For Grok Build, `--trust` confirms that you trust the plugin from this repository. Then start a new session in your agent. The [installation guide](/taube/installation) covers global installs, standalone skills and remote hosts.

## 2. Hand over a first task

Talk to your agent as before. Mention Taube and the agent you want.

<div class="say">

> Use Taube to ask Claude Code to review my changes for regressions. Give me the findings here with file names and line numbers.

</div>

Your agent sends the prompt to Claude Code, waits for the review and reports the findings in your conversation.

You can also call a skill by name. In Codex, type `$` and pick `taube-dispatch`. In Claude Code, run `/taube:taube-dispatch`. In Grok Build, run `/taube-dispatch`.

## 3. Watch it work

Open Taube Monitor in a second terminal. It runs with the same Node.js installation as Taube.

```sh
npx @losoft/taube-monitor
```

The list shows every job with its agent, status and duration. Press Enter on a job to read its conversation live. To look around first, run the monitor with `--demo`: it shows sample sessions and needs no Taube setup.

## 4. Try more

| You want | Ask your agent |
| --- | --- |
| A second opinion | “Use Taube to let Grok review this diff. Fix what it finds, then ask it to check again.” |
| Parallel work | “Split this refactoring into three jobs and run them with Taube, each in its own worktree.” |
| To compare agents | “Send this bug to Codex, Claude and Grok as one Taube group and compare their answers.” |
| A follow-up | “Tell the Taube job `review` to also check the migration tests.” |
| A status | “Which Taube jobs are still running? Collect the finished results.” |

The [use cases](/use-cases/) explain each of these, and the [best practices](/best-practices) help you get good results.

## The five skills

Each plugin brings five skills. Your agent picks the right one for your prompt.

| Skill | What your agent does with it |
| --- | --- |
| `taube-dispatch` | Starts jobs, handles permission requests and collects results from new or existing runs. |
| `taube-orchestrating` | Splits a task among parallel agents and verifies their results. |
| `taube-cross-family-review` | Asks another model family to review a change and recheck the fixes. |
| `taube-workflow` | Writes and runs a workflow when later steps depend on earlier results. |
| `taube-docs` | Looks up commands, flags and follow-ups offline. |

## Use the CLI yourself

The plugins call the `taube` CLI for you. Use it directly in scripts or to check your setup. First list the targets Taube can see.

```sh
npx --yes @losoft/taube surfaces
```

Replace `TARGET` with an `id` from that output. To check whether the target is signed in, run `npx --yes @losoft/taube auth check TARGET`. Then run a dispatch from your project directory.

```sh
npx --yes @losoft/taube dispatch TARGET --prompt 'Summarize this repository.' \
  --caller-harness shell --caller-session-id quick-start
```

Taube streams the reply in your terminal. In a plain shell, both caller flags identify your terminal session. Inside a coding agent that Taube detects, omit them. The [CLI reference](/taube/cli) lists all commands.
