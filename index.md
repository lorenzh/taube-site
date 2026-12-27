---
layout: home
title: Taube
titleTemplate: Use one harness to run the others
---

<div class="story">

## I got tired of carrying work around

I use several coding agents and didn't want to switch between them all day. So I had one hand its tasks to another. It often didn't notice when the work was done.

That's why I built Taube. I stay in one chat, and the agent there passes work on to the others and gets the answers back. *Taube* is German for pigeon, and this one carries messages.

</div>

## What you can ask for

You talk to your agent as before. Say what you want and mention Taube.

<PromptList />

[More examples](/use-cases/) · [What works well](/best-practices)

## Watch them work

Taube Monitor runs in a second terminal and shows who is working on what. You can read along, answer an agent or stop a job.

![Taube Monitor tour: session list, group comparison, session details and search](/img/monitor/monitor-demo.gif)

You can try it before you install anything else. The demo runs with sample sessions. [Taube Monitor manual](/monitor/)

```sh
npx @losoft/taube-monitor --demo
```

## Install

Pick the harness you want to stay in. You need Node.js 22.13 or later with npm, and you have to be signed in to every agent you want to send work to.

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

Then start a new session and ask in plain words. [Get started](/start) has the details.

These agents have a short name you can use. Taube can also start any other agent from the registry of the Agent Client Protocol (ACP). [How Taube finds agents](/taube/discovery-notes)

<AgentList />
