---
title: Taube Monitor manual
description: User manual for Taube Monitor, the live terminal monitor for Taube sessions.
---

# Taube Monitor manual

Taube Monitor runs in your terminal and shows what your agents are doing. You see every job, can read its conversation while it runs and compare the answers of a group.

To have a look without any setup, start the demo:

```sh
npx @losoft/taube-monitor --demo
```

![Taube Monitor tour: session list, group comparison, session details and search](/img/monitor/monitor-demo.gif)

| Guide | What it covers |
| --- | --- |
| [Terminal monitor](terminal-monitor.md) | Install it, start it and choose which sessions you see |
| [Workflow details](terminal-monitor.md#workflow-details) | Follow a workflow as a tree, a graph or a journal |
| [Read sessions](reading-sessions.md) | Compare groups, spot quiet runs, check context and costs |
| [Act on sessions](acting-on-sessions.md) | Reply, interrupt, stop a run and see permission requests |
| [Keyboard shortcuts](keyboard-shortcuts.md) | All keys for the list and the details |
| [Settings](settings.md) | Taube home, keyboard presets, mouse, date and time format, columns and themes |
| [Reports](reports.md) | Record what happened and get a summary |
| [Troubleshooting](troubleshooting.md) | What a message means and what to do |
| [Claude Code plugin](claude-code-plugin.md) <Badge type="warning" text="experimental" /> | The session pane inside Claude Code |

## Tour

### Session list: who works on what

![Session list with a running group of four agents, two single sessions and finished sessions](/img/monitor/overview.png)

### Group details: compare the answers

![Group details comparing the latest answers of three agents side by side](/img/monitor/compare.png)

### Session details: read the conversation

![Session details with context usage, caller, worktree, the prompt, an expanded tool group and the answer](/img/monitor/details.png)

## Remote hosts <Badge type="warning" text="experimental" />

The monitor can also show jobs that run on [other machines](/taube/remote-hosts). Connect to the machine first with `taube hosts connect NAME`. The monitor never opens an SSH connection itself.

Press **Alt+h** to switch between the connected hosts. **Alt+o** shows how much room they have. If a host is disconnected, you'll also find the command there to connect it again. Until then its last rows stay in the list, marked as [stale](reading-sessions.md#sessions-across-hosts).

Taube Monitor is below version 1.0. The [changelog](changelog.md) lists every change.

Source code and issues: [lorenzh/taube-monitor](https://github.com/lorenzh/taube-monitor) · Package: [@losoft/taube-monitor](https://www.npmjs.com/package/@losoft/taube-monitor)
