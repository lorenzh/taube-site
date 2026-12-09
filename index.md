---
layout: home
title: Taube
titleTemplate: Coding agents that hand tasks to each other

hero:
  name: Taube
  text: Your coding agents hand tasks to each other
  tagline: Ask once in Codex, Claude Code or Grok Build. Your agent sends parts of the work to other agents and brings their answers back into the same conversation.
  image:
    src: /img/taube/logo.svg
    alt: Taube dove logo
  actions:
    - theme: brand
      text: Get started
      link: /start
    - theme: alt
      text: See the use cases
      link: /use-cases/
    - theme: alt
      text: GitHub
      link: https://github.com/lorenzh/taube
---

## See it in action

You ask in one agent. Taube starts the others, and Taube Monitor shows them at work.

<LiveDemo />

## One prompt, several agents

*Taube* is German for dove: it carries the messages. You keep talking to the agent you already use. Mention Taube and the agent you want, and the work goes there.

<CardGrid>
  <InfoCard label="A second opinion" title="Let another model family review the change" href="/use-cases/second-opinion" quote="Use Taube to let Grok review this diff. Fix what it finds, then ask it to check again." />
  <InfoCard label="Parallel work" title="Split a task among several agents" href="/use-cases/parallel-work" quote="Split this refactoring into three jobs and run them with Taube, each in its own worktree." />
  <InfoCard label="Compare agents" title="Send one brief to a group" href="/use-cases/compare-agents" quote="Send this bug to Codex, Claude and Grok as one Taube group and compare their answers." />
</CardGrid>

[All use cases →](/use-cases/)

## Install it where you type your prompts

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

Start a new session and ask in plain words. [Get started →](/start)

## It hands work to the agents you have

Each target needs its own sign-in. Besides these aliases, Taube starts any agent of the Agent Client Protocol (ACP) registry by its ID.

<AgentList />

[How Taube finds agents →](/taube/discovery-notes)

## Watch every job in Taube Monitor

Open a second terminal and see who works on what. Read each conversation live, compare the answers of a group side by side, reply to an agent, redirect a running turn or stop a job.

![Taube Monitor tour: session list, group comparison, session details and search](/img/monitor/monitor-demo.gif)

```sh
npx @losoft/taube-monitor --demo
```

The demo shows sample sessions and needs no Taube setup. [Taube Monitor manual →](/monitor/)

## More than a hand-off

<CardGrid>
  <InfoCard title="Steer a running job" href="/use-cases/steer-a-running-job">Send a follow-up, or interrupt an agent and give it a new instruction at once. It keeps its context.</InfoCard>
  <InfoCard title="Separate worktrees" href="/use-cases/parallel-work">Each job can get its own Git worktree and branch, so parallel edits stay apart.</InfoCard>
  <InfoCard label="Experimental" title="Other machines" href="/use-cases/remote-hosts">Run jobs on other machines over SSH, or let Taube pick a free host.</InfoCard>
  <InfoCard title="Permissions under your control" href="/best-practices#permissions">Allow tools up front, or answer an agent's permission requests while it runs.</InfoCard>
  <InfoCard title="A queue for busy days" href="/taube/cli#limit-concurrent-sessions">Limit how many agents run at once. Extra jobs wait until a slot is free.</InfoCard>
  <InfoCard title="A CLI for scripts" href="/taube/cli">The plugins call the <code>taube</code> CLI. You can use it directly in scripts.</InfoCard>
</CardGrid>

<div class="home-closing">

## Open source, MIT licensed

Taube and Taube Monitor are developed in the open. Both are pre-1.0: commands and behavior can still change between releases.

<div class="actions">
  <a class="primary" href="/start">Get started</a>
  <a href="/community">Community and contributing</a>
  <a href="/taube/changelog">Changelog</a>
</div>

</div>
