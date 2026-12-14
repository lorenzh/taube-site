---
title: Run jobs on other machines
description: Run Taube jobs over SSH on another machine, or let Taube pick a free host.
---

# Run jobs on other machines <Badge type="warning" text="experimental" />

::: warning Experimental
Remote hosts are an experimental feature. Commands, options and behavior can change in any release, and some cases are not covered yet. Try it on work you can repeat.
:::

Your laptop does not have to carry every agent. Taube can start a job on another machine over SSH: a build server, a workstation or a small box under the desk.

## What happens

1. You configure a host once, with the SSH destination and optional labels.
2. A job names a host, or uses `auto` to let Taube pick a reachable host with a signed-in agent and free capacity.
3. For a job that works on a repository, Taube creates a worktree on the host from the repository URL and pushes the job's branch when the run completes.
4. You wait for the job and collect its answer from your own machine.

## Good to know

- **Set up SSH first.** Taube passes the destination to OpenSSH unchanged. Use key login and trusted host keys, or run `taube hosts connect NAME` once in a terminal.
- **Install Taube and the agents on the host**, and sign in there.
- **Remote jobs cannot ask you for permissions.** A remote dispatch requires the permission mode `deny`, so allow what the job needs up front.
- **Pass only committed, fetchable refs.** The host fetches from the repository URL, not from your working copy.
- **Keep the host name from the receipt.** Later commands for that job need `--host NAME`.
- **Watch remote jobs in Taube Monitor.** With the host configured, the monitor lists its sessions next to your local ones, with a **Host** column and a host overview. See [remote hosts in Taube Monitor](/monitor/#remote-hosts).

## Under the hood

```sh
taube config set hosts.build-a '{"ssh":"pi5","labels":["linux"]}'
taube dispatch codex --host auto --host-label linux \
  --repo git@example.org:team/project.git --ref main --prompt-file task.md --detach
taube sessions wait ID --host build-a --include-result
```

Details: [remote hosts](/taube/remote-hosts) and [install on a remote host](/taube/installation#install-on-a-remote-host).
