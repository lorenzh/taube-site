---
title: Get started
description: Install Taube in your coding agent, hand over a first task and watch it in Taube Monitor.
---

# Get started

It takes a few minutes until your coding agent asks another agent for the first time. You install Taube, ask for something and get the answer in the same chat.

## What you need

- Node.js 22.13 or later and npm.
- Two coding agents on your machine, for example Codex and Claude Code. Sign in to both of them first. Taube uses that sign-in and has none of its own.

## 1. Install Taube in your agent

Install it in the agent you want to stay in. The others don't need Taube.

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

In the Grok Build command, `--trust` confirms that you trust the plugin from this repository.

Start a new session afterwards, so that your agent loads the plugin. For a global install, single skills or a remote host, see the [installation guide](/taube/installation).

## 2. Hand over a first task

Write your prompt like you always do. Mention Taube and the agent you want to ask.

<div class="say">

> Use Taube to ask Claude Code to review my changes for regressions. Give me the findings here with file names and line numbers.

</div>

Your agent asks Claude Code, waits for the review and shows you the findings in your chat.

You can also start a skill by its name. In Codex, type `$` and pick `taube-dispatch`. In Claude Code, run `/taube:taube-dispatch`. In Grok Build, run `/taube-dispatch`.

## 3. Watch it work

Open Taube Monitor in a second terminal. It needs nothing but the Node.js you already have.

```sh
npx @losoft/taube-monitor
```

You see every job with its agent, its status and how long it has been running. Press Enter on a job to read along. If you don't have any jobs yet, add `--demo` to look around with sample sessions.

## 4. Try more

| You want | Ask your agent |
| --- | --- |
| A second opinion | “Use Taube to let Grok review this diff. Fix what it finds, then ask it to check again.” |
| Parallel work | “Split this refactoring into three jobs and run them with Taube, each in its own worktree.” |
| To compare agents | “Send this bug to Codex, Claude and Grok as one Taube group and compare their answers.” |
| A follow-up | “Tell the Taube job `review` to also check the migration tests.” |
| A status | “Which Taube jobs are still running? Collect the finished results.” |

The [use cases](/use-cases/) show what happens after each of these prompts. Once your jobs get bigger, read the [best practices](/best-practices).

## The five skills

Every plugin comes with the same five skills. You don't have to remember them, your agent picks the one that fits your prompt.

| Skill | What your agent does with it |
| --- | --- |
| `taube-dispatch` | Starts jobs, handles permission requests and collects results from new or existing runs. |
| `taube-orchestrating` | Splits a task among parallel agents and verifies their results. |
| `taube-cross-family-review` | Asks another model family to review a change and recheck the fixes. |
| `taube-workflow` | Writes and runs a workflow when later steps depend on earlier results. |
| `taube-docs` | Looks up commands, flags and follow-ups offline. |

## Use the CLI yourself

Your agent calls the `taube` command for you. You can call it yourself in a script, or to check your setup. Start with the list of agents Taube finds on your machine. The CLI calls them targets.

```sh
npx --yes @losoft/taube surfaces
```

Pick an `id` from that output and use it in place of `TARGET`. To see whether that agent is signed in, run `npx --yes @losoft/taube auth check TARGET`. Then send it a prompt from your project directory.

```sh
npx --yes @losoft/taube dispatch TARGET --prompt 'Summarize this repository.' \
  --caller-harness shell --caller-session-id quick-start
```

The reply appears in your terminal while it is written. In a plain shell, Taube needs both caller flags to know who is asking. Leave them out inside a coding agent, Taube detects that one itself. All commands are in the [CLI reference](/taube/cli).
