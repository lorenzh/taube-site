---
title: Run jobs on other machines
description: Run Taube jobs over SSH on another machine, or let Taube pick a free host.
---

# Run jobs on other machines <Badge type="warning" text="experimental" />

::: warning Experimental
Remote hosts are an experimental feature. Commands, options and behavior can change in any release, and some cases are not covered yet. Try it on work you can repeat.
:::

Your laptop does not have to carry every agent. Taube can start a job on another machine over SSH: a build server, a workstation or a small box under the desk.

## Choose where the work goes

Confirm the destination and what you can send, including prompts, attachments and Git history. Use a named host for a specific machine. For automatic placement, connect to the approved candidates first. See [host selection](/taube/remote-hosts) for connection policies.

- **Hosted repository.** With `--repo`, the host fetches a ref from the Git server. A completed run pushes its branch. Check `worktree.delivery` as well as the session status because a push can fail after the agent finishes.
- **Unpushed commit.** With `--repo-local . --ref HEAD`, a trusted named host receives the selected commit and its history. Uncommitted edits stay on your machine. Use [sessions fetch](/taube/remote-hosts#send-an-unpushed-commit) to bring the result back.

## Check the host and run a job

This example uses the OpenSSH alias `pi5`, an unused Taube host name and a hosted repository. Replace the repository URL with one the host can fetch and push to. Review the SSH destination before connecting.

```sh
taube config set hosts.build-a '{"ssh":"pi5","labels":["linux"]}'
taube hosts connect build-a --no-check
taube hosts check build-a --no-install --skip-auth --json
```

If the launcher is missing, follow the [installation guide](/taube/installation#install-on-a-remote-host). Sign in to Codex on the host. Remote dispatch requires permission mode `deny`. Allow required operations up front. This mode does not sandbox the agent.

```sh
repo=git@example.org:team/project.git
batch="review-$(date +%Y%m%d-%H%M%S)-$$"
taube repositories check "$repo" --ref main --host build-a --json
taube dispatch codex --host build-a --repo "$repo" --ref main --dispatcher "$batch" \
  --caller-harness shell --caller-session-id "$batch" \
  --permission-mode deny --detach --request-id review --prompt-file task.md
taube sessions wait --request-id review --host build-a --dispatcher "$batch" --exact --include-result
```

Keep the host name from the receipt for later commands. Open [Taube Monitor](/monitor/#remote-hosts) to follow connected hosts alongside your local sessions.
