---
title: Build from a spec with competing implementations
description: Hand one written spec to two agents, judge both results against its acceptance criteria and keep the better one.
---

# Build from a spec with competing implementations

You wrote down what you want to build and how you'll know that it works. Give that spec to two agents, let each of them build it in its own worktree and keep the better version.

<div class="say">

> Implement docs/specs/rate-limit.md with Taube. Let Codex and Grok compete, each in its own worktree. Judge both against the acceptance criteria and keep the winner.

</div>

## What happens

1. Your agent reads the spec and writes one brief from it: the commit to start from, the acceptance criteria and the commands to check them.
2. Both agents get the same brief. Each one has its own branch and directory, starting from the same commit.
3. Your agent waits for both and sees what each of them changed.
4. It goes through the acceptance criteria one by one and runs the checks in both worktrees.
5. It tells you which version is better and why. If the other one solved a part better, it can take that part over.
6. If you want, an agent from another model family reviews the winner. See [Get a second opinion](/use-cases/second-opinion).
7. You decide what gets merged. The other worktree can be removed.

## Write the spec so that it can be judged

- **Write criteria you can check.** "Returns 429 after 100 requests per minute" can be tested. "Handles load well" can't.
- **Name the test commands.** That way both agents and the judge run the same ones.
- **Say what doesn't belong to it.** Otherwise one agent builds more than the other, and the two are hard to compare.
- **Commit the spec first.** The worktrees start from a commit. A spec you haven't committed won't be in them.

## Good to know

- **Start with two agents.** You pay for every version in full. Add a third only when a wrong decision would cost you more.
- **Don't trust the summary.** It says what the agent meant to do. The diff and the checks show what it did.
- **Watch both.** In [Taube Monitor](/monitor/) the group is one entry, with the latest answers side by side.

## Under the hood

```sh
taube dispatch --detach --group limit --prompt-file brief.md --worktree \
  --target 'codex,model=MODEL,effort=high' \
  --target 'grok,model=MODEL,effort=high'
taube sessions wait --group limit --include-result
```

Details: [send the same brief to a group](/taube/parallel-jobs#send-the-same-brief-to-a-group).
