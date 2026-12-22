---
title: Taube Monitor manual
description: User manual for Taube Monitor, the live terminal monitor for Taube sessions.
---

# Taube Monitor manual

Taube Monitor shows your Taube sessions live in the terminal: the session list, the conversation of each session, group comparisons and reports.

![Taube Monitor tour: session list, group comparison, session details and search](/img/monitor/monitor-demo.gif)

| Guide | What it covers |
| --- | --- |
| [Terminal monitor](terminal-monitor.md) | Install, start and choose which sessions you see |
| [Workflow details](terminal-monitor.md#workflow-details) | Follow local runs through the tree, graph and journal |
| [Read sessions](reading-sessions.md) | Compare groups, spot quiet runs and inspect context, costs and branch delivery |
| [Act on sessions](acting-on-sessions.md) | Reply, interrupt a running turn, see permission requests and stop a run |
| [Keyboard shortcuts](keyboard-shortcuts.md) | Keys in the list and the details view |
| [Settings](settings.md) | Taube home, keyboard presets, mouse, date and time format, columns and themes |
| [Reports](reports.md) | Record watch events and make a summary |
| [Troubleshooting](troubleshooting.md) | Messages the monitor shows and what to do about them |
| [Claude Code plugin](claude-code-plugin.md) <Badge type="warning" text="experimental" /> | The session pane inside Claude Code |

## Tour

### Session list: who works on what

![Session list with a running group of four agents, two single sessions and finished sessions](/img/monitor/overview.png)

### Group details: compare the answers

![Group details comparing the latest answers of three agents side by side](/img/monitor/compare.png)

### Session details: read the conversation

![Session details with context usage, caller, worktree, the prompt, an expanded tool group and the answer](/img/monitor/details.png)

## Remote hosts <Badge type="warning" text="experimental" />

Taube Monitor follows sessions on [remote hosts](/taube/remote-hosts) with an open Taube connection. Connect in your terminal with `taube hosts connect NAME`. The monitor never opens SSH connections itself.

Use **Alt+h** to cycle through connected hosts. Press **Alt+o** to check capacity or find the recovery command for a disconnected host. Its last rows stay visible as [stale sessions](reading-sessions.md#sessions-across-hosts) while other hosts keep updating.

Taube Monitor is pre-1.0. See the [changelog](changelog.md) for released changes.

Source code and issues: [lorenzh/taube-monitor](https://github.com/lorenzh/taube-monitor) · Package: [@losoft/taube-monitor](https://www.npmjs.com/package/@losoft/taube-monitor)
