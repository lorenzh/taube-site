---
title: Split work among agents
description: Run independent parts of a task in parallel agents, each in its own Git worktree.
---

# Split work among agents

A large task often has parts that do not depend on each other: an API change, its tests, the documentation. Your agent hands each part to another agent and keeps the overview.

<div class="say">

> Orchestrate this with Taube: split the migration into independent jobs, one worktree each. Verify every result before you integrate.

</div>

## What happens

1. Your agent finds the dependencies. Independent jobs form a batch; dependent jobs wait for their inputs.
2. It writes one self-contained brief per job: the Git ref to read, the files the job owns, the expected output and the checks that must pass.
3. It starts the jobs in the background and keeps working.
4. It waits for the results, checks each one against its brief and looks at the actual changes.
5. It sends concrete findings back to the agent that wrote the part.
6. It integrates the parts and runs the combined checks.

The `taube-orchestrating` skill carries these steps.

## Keep parallel edits apart

With `--worktree`, a job gets its own Git worktree in `.worktrees/NAME` on the branch `taube/NAME`. Your uncommitted changes stay in your checkout. Taube records what each job changed: files, lines added and removed, and commits since the start. See [dispatch in a git worktree](/taube/cli#dispatch-in-a-git-worktree).

## Good to know

- **A brief must stand alone.** The other agent does not see your conversation. See [write a good brief](/best-practices#write-a-brief-that-stands-alone).
- **Name the jobs.** A request ID such as `api` or `tests` lets you say "tell the job `tests` to …" later.
- **Limit the load.** Set how many agents run at once; extra jobs wait in a queue. See [limit concurrent sessions](/taube/configuration#limit-concurrent-sessions).
- **Watch the batch.** [Taube Monitor](/monitor/) lists every job with its worktree, status and duration.

## Under the hood

```sh
taube dispatch "$target" --cwd "$dir" --detach --request-id api --prompt-file api.md
taube dispatch "$target" --cwd "$dir" --detach --request-id tests --prompt-file tests.md
taube sessions wait --request-id api --request-id tests --include-result
```

Details: [coordinate parallel dispatches](/taube/parallel-jobs#coordinate-parallel-dispatches).
