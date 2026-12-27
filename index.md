---
layout: home
title: Taube
titleTemplate: Use one harness to run the others
---

<div class="story">

## Three agents, three windows

I use Claude Code, Codex and Grok, and I spent my day carrying work from one window to the next. So I let one of them ask the others. The trouble was that it often didn't notice when they were done.

Now I use Taube for that. I stay in one window and bring in the others when I need them. *Taube* is German for pigeon, by the way.

</div>

## Just ask

Write your prompt like you always do and mention Taube.

<PromptList />

[More examples](/use-cases/) · [What works well](/best-practices)

## See what they're up to

Open Taube Monitor in a second terminal. It shows who's working on what, and you can read along, answer or stop a job.

![Taube Monitor tour: session list, group comparison, session details and search](/img/monitor/monitor-demo.gif)

If you only want a look first, run the demo. It comes with sample sessions, so there's nothing to set up. [More about Taube Monitor](/monitor/)

```sh
npx @losoft/taube-monitor --demo
```

## Install

Install it where you write your prompts. You need Node.js 22.13 or newer, npm and a login for every agent you want to ask.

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

Start a new session afterwards and mention Taube in your prompt. If you'd rather go step by step, there's a [guide for the first task](/start).

You can call these agents by their short name. Any other agent from the ACP registry can be started by its ID. [How Taube finds agents](/taube/discovery-notes)

<AgentList />
