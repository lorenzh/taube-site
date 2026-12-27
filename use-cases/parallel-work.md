---
title: Split work among agents
description: Run independent parts of a task in parallel agents, each in its own Git worktree.
---

# Split work among agents

Big tasks often have parts that don't need each other, for example three packages that move to a new API. Your agent gives each part to another agent and puts the results together.

<div class="say">

> Orchestrate this with Taube: split the migration into independent jobs, one worktree each. Verify every result before you integrate.

</div>

## What happens

1. Your agent works out which parts depend on each other. The independent ones start together, the others wait.
2. It writes a brief for every job: which commit to start from, which files belong to the job, what should come out and which checks have to pass.
3. It starts the jobs in the background and keeps working.
4. When a job is done, it compares the result with the brief and looks at the actual changes.
5. If something is wrong, it tells the agent that wrote the part.
6. At the end it puts the parts together and runs the checks on everything.

These steps are in the `taube-orchestrating` skill.

## Keep parallel edits apart

Two agents that edit the same directory get in each other's way. With `--worktree`, a job gets its own Git worktree in `.worktrees/NAME` on the branch `taube/NAME`. It starts from a commit, so your uncommitted changes stay where they are. Afterwards Taube shows what the job changed: files, lines added and removed, and new commits. See [dispatch in a git worktree](/taube/cli#dispatch-in-a-git-worktree).

## Good to know

- **The other agent doesn't see your chat.** Everything it needs has to be in the brief. See [write a brief that stands alone](/best-practices#write-a-brief-that-stands-alone).
- **Give the jobs names.** With a request ID such as `api` or `tests` you can later say "tell the job `tests` to …".
- **Limit how many run at once.** The others wait in a queue. See [limit concurrent sessions](/taube/configuration#limit-concurrent-sessions).
- **Watch them.** [Taube Monitor](/monitor/) shows every job with its worktree, status and duration.

## Under the hood

```sh
taube dispatch "$target" --cwd "$dir" --detach --request-id api --prompt-file api.md
taube dispatch "$target" --cwd "$dir" --detach --request-id tests --prompt-file tests.md
taube sessions wait --request-id api --request-id tests --include-result
```

Details: [coordinate parallel dispatches](/taube/parallel-jobs#coordinate-parallel-dispatches).
