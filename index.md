---
layout: home
title: Taube
titleTemplate: Use one harness to run the others
---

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

## What to ask

You keep talking to your agent as before. Say what you want and mention Taube.

<PromptList />

[All use cases](/use-cases/) · [Best practices](/best-practices)

## Watch them work

Taube Monitor shows who works on what. Open it in a second terminal, read along, answer an agent or stop a job. With remote hosts connected <Badge type="warning" text="experimental" />, it shows those sessions too.

![Taube Monitor tour: session list, group comparison, session details and search](/img/monitor/monitor-demo.gif)

You can look around first. The demo shows sample sessions and needs no Taube setup. [Taube Monitor manual](/monitor/)

```sh
npx @losoft/taube-monitor --demo
```

## Who can help

You need a sign-in for each agent. Taube can also start any other agent from the registry of the Agent Client Protocol (ACP). [How Taube finds agents](/taube/discovery-notes)

<AgentList />

## What else it can do

<dl>
  <div><dt><a href="/use-cases/steer-a-running-job">Steer a running job</a></dt><dd>Send a follow-up, or interrupt an agent and give it a new instruction at once. It keeps its context.</dd></div>
  <div><dt><a href="/use-cases/parallel-work">Separate worktrees</a></dt><dd>Each job can get its own Git worktree and branch, so parallel edits stay apart.</dd></div>
  <div><dt><a href="/best-practices#permissions">Permissions</a></dt><dd>Allow tools up front, or answer an agent's permission requests while it runs.</dd></div>
  <div><dt><a href="/taube/configuration#limit-concurrent-sessions">A queue</a></dt><dd>Limit how many agents run at once. Extra jobs wait until a slot is free.</dd></div>
  <div><dt><a href="/use-cases/remote-hosts">Other machines</a> <Badge type="warning" text="experimental" /></dt><dd>Run jobs on other machines over SSH, or let Taube pick a free host.</dd></div>
  <div><dt><a href="/taube/workflow">Workflows</a></dt><dd>Write a multi-step job once as a JSON workflow, with retries, parallel spreads and loops.</dd></div>
</dl>
