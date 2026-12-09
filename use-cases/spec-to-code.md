---
title: Build from a spec with competing implementations
description: Hand one written spec to two agents, judge both results against its acceptance criteria and keep the better one.
---

# Build from a spec with competing implementations

A spec with acceptance criteria is a brief that any agent can work from, and a yardstick for the result. Give the same spec to two agents, let each build it in its own worktree, and keep the implementation that meets it best.

<div class="say">

> Implement docs/specs/rate-limit.md with Taube. Let Codex and Grok compete, each in its own worktree. Judge both against the acceptance criteria and keep the winner.

</div>

## What happens

1. Your agent reads the spec and turns it into one brief: the Git ref to start from, the acceptance criteria and the commands that verify them.
2. It starts one group with `--worktree`. Every member gets the same brief and its own branch and directory from the same starting commit.
3. It waits for the group. Each result comes with what the member changed.
4. It checks every implementation against each acceptance criterion and runs the verification commands in each worktree.
5. It names the winner and says why. If the other one solved a part better, it can carry that part over.
6. An agent from another model family reviews the winner. See [Get a second opinion](/use-cases/second-opinion).
7. You decide what is merged. The other worktree can be removed.

## Write the spec so that it can be judged

- **Acceptance criteria that can be checked.** "Returns 429 after 100 requests per minute" can be tested. "Handles load well" cannot.
- **Verification commands.** Name the test and check commands. Every competitor and the judge run the same ones.
- **What is out of scope.** Otherwise one competitor builds more, and the diffs are hard to compare.
- **Commit the spec first.** The worktrees start from a commit, so a spec that only exists in your working tree does not reach them.

## Good to know

- **Two competitors are usually enough.** Each one costs a full implementation. Add a third for a decision that is expensive to get wrong.
- **Judge by the criteria, not by the report.** An agent's summary says what it meant to do. The diff and the checks say what it did.
- **Watch both.** [Taube Monitor](/monitor/) shows the group as one entry, with the members' latest answers side by side.

## Under the hood

```sh
taube dispatch --detach --group limit --prompt-file brief.md --worktree \
  --target 'codex,model=MODEL,effort=high' \
  --target 'grok,model=MODEL,effort=high'
taube sessions wait --group limit --include-result
```

Details: [send the same brief to a group](/taube/parallel-jobs#send-the-same-brief-to-a-group).
