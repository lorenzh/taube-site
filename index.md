---
layout: home
title: Taube
titleTemplate: Coding agents that hand tasks to each other

hero:
  name: taube
  text: Your coding agents hand tasks to each other
  tagline: Ask once in Codex, Claude Code or Grok Build. Your agent sends parts of the work to other agents and brings their answers back into the same conversation.
  actions:
    - theme: brand
      text: Get started
      link: /start
    - theme: alt
      text: Use cases
      link: /use-cases/
    - theme: alt
      text: GitHub
      link: https://github.com/lorenzh/taube
---

<LiveDemo />

## What to ask

*Taube* is German for dove: it carries the messages. You keep talking to the agent you already use. Say what you want and mention Taube; the plugin's skills carry the steps. The right column names the skill each prompt starts.

<PromptList />

[All use cases](/use-cases/) · [Best practices](/best-practices)

## Install

Taube is a native plugin for Codex, Claude Code and Grok Build. You need Node.js 22.13 or later and npm, and you sign in to each agent you want to hand work to.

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

## Supported agents

Each agent needs its own sign-in. Besides these, Taube starts any agent of the Agent Client Protocol (ACP) registry by its ID. [How Taube finds agents](/taube/discovery-notes)

<AgentList />

## Taube Monitor

Open a second terminal and see who works on what. Read each conversation live, compare the answers of a group side by side, reply to an agent, redirect a running turn or stop a job. With remote hosts configured <Badge type="warning" text="experimental" />, it watches those sessions too, next to your local ones.

![Taube Monitor tour: session list, group comparison, session details and search](/img/monitor/monitor-demo.gif)

```sh
npx @losoft/taube-monitor --demo
```

The demo shows sample sessions and needs no Taube setup. [Taube Monitor manual](/monitor/)

## What else it does

<dl>
  <div><dt><a href="/use-cases/steer-a-running-job">Steer a running job</a></dt><dd>Send a follow-up, or interrupt an agent and give it a new instruction at once. It keeps its context.</dd></div>
  <div><dt><a href="/use-cases/parallel-work">Separate worktrees</a></dt><dd>Each job can get its own Git worktree and branch, so parallel edits stay apart.</dd></div>
  <div><dt><a href="/best-practices#permissions">Permissions</a></dt><dd>Allow tools up front, or answer an agent's permission requests while it runs.</dd></div>
  <div><dt><a href="/taube/configuration#limit-concurrent-sessions">A queue</a></dt><dd>Limit how many agents run at once. Extra jobs wait until a slot is free.</dd></div>
  <div><dt><a href="/taube/cli">A CLI for scripts</a></dt><dd>The plugins call the <code>taube</code> CLI. You can use it directly.</dd></div>
  <div><dt><a href="/use-cases/remote-hosts">Other machines</a> <Badge type="warning" text="experimental" /></dt><dd>Run jobs on other machines over SSH, or let Taube pick a free host.</dd></div>
  <div><dt><a href="/taube/workflow">Workflows</a></dt><dd>Write a multi-step job once as a JSON workflow, with retries, parallel spreads and loops.</dd></div>
</dl>

<p class="home-end">Taube and Taube Monitor are open source under the MIT license and pre-1.0: commands and behavior can still change between releases. <a href="/community">Community and contributing</a> · <a href="/faq">FAQ</a> · <a href="/taube/changelog">Changelog</a></p>
