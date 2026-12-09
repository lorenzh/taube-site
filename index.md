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
      text: Install Taube
      link: /taube/installation
    - theme: alt
      text: Taube manual
      link: /taube/
    - theme: alt
      text: Taube Monitor manual
      link: /monitor/

features:
  - title: A second opinion
    details: Let another model family review what your agent wrote, then check the fixes again.
  - title: Parallel work
    details: Split a task among several agents, each in its own Git worktree, and collect the results.
  - title: In plain sight
    details: Watch every job live in Taube Monitor, read the conversation and answer from the terminal.
---

## How it works

![You ask in one agent; Taube hands the task to Claude Code, Grok Build or another agent and brings the answers back](/img/taube/how-it-works.png)

Taube is German for dove: it carries the messages. It ships as a native plugin for Codex, Claude Code and Grok Build, and as a CLI that starts coding agents over the Agent Client Protocol.

- [Install Taube in your agent](/taube/installation)
- [Read the CLI reference](/taube/cli)

## Watch your agents in Taube Monitor

![Taube Monitor listing a running group of four agents and finished sessions](/img/taube/monitor.png)

Taube Monitor is a terminal app that shows every Taube session live: who works on what, what each agent answered, and which permission requests wait for you.

- [Start the terminal monitor](/monitor/terminal-monitor)
