---
title: Run jobs on other machines
description: Run Taube jobs over SSH on another machine, or let Taube pick a free host.
---

# Run jobs on other machines <Badge type="warning" text="experimental" />

::: warning Experimental
Remote hosts are an experimental feature. Commands, options and behavior can change in any release, and some cases aren't covered yet. Try it with work you can do again if something goes wrong.
:::

Your laptop doesn't have to run every agent. Taube can start a job over SSH on another machine, for example a build server, a workstation or a Raspberry Pi.

## Choose where the work goes

Before you start, be sure that your work may go to that machine. Prompts, attachments and Git history are sent there.

If you want a certain machine, name it. Taube can also pick a free one. For that, connect first to every host it may choose from. See [choose a host](/taube/remote-hosts#choose-a-host).

The other machine needs your code as well. There are two ways:

- **The code is on a Git server.** With `--repo`, the host fetches it from there. When the run completes, the host pushes its branch. That push can fail even though the agent finished, so check `worktree.delivery` as well as the session status.
- **The commit is only on your machine.** With `--repo-local . --ref HEAD`, Taube sends the commit and its history to a host you name and trust. Uncommitted edits stay on your machine. Bring the result back with [sessions fetch](/taube/remote-hosts#send-an-unpushed-commit).

## Check the host and run a job

In this example, `pi5` is an alias from your SSH configuration and `build-a` is the name you give the host in Taube. Check that the alias points to the right machine before you connect.

```sh
taube config set hosts.build-a '{"ssh":"pi5","labels":["linux"]}'
taube hosts connect build-a --no-check
taube hosts check build-a --no-install --skip-auth --json
```

If the check says that Taube is missing on the host, follow the [installation guide](/taube/installation#install-on-a-remote-host). Then sign in to Codex on that machine.

Now send the job. Replace the repository URL with one that the host can fetch from and push to.

```sh
repo=git@example.org:team/project.git
batch="review-$(date +%Y%m%d-%H%M%S)-$$"
taube repositories check "$repo" --ref main --host build-a --json
taube dispatch codex --host build-a --repo "$repo" --ref main --dispatcher "$batch" \
  --caller-harness shell --caller-session-id "$batch" \
  --permission-mode deny --detach --request-id review --prompt-file task.md
taube sessions wait --request-id review --host build-a --dispatcher "$batch" --exact --include-result
```

Remote jobs only run with the permission mode `deny`: when the agent asks for a permission, the request is cancelled. Allow what the job needs before you start it. This mode is not a sandbox. See [permissions](/taube/permissions).

The job's receipt contains the host name. Keep it, later commands need it. In [Taube Monitor](/monitor/#remote-hosts) you see the jobs of connected hosts next to your local ones.
