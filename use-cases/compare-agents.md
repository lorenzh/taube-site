---
title: Compare agents on one task
description: Ask several agents the same question at once and compare their answers.
---

# Compare agents on one task

Stuck on a bug, or not sure about a design? Ask several agents the same question and compare what they say. Taube calls this a group: one prompt that goes to all of them at once.

<div class="say">

> Send this flaky test to Codex, Claude and Grok as one Taube group. Compare their diagnoses and say which one you would trust.

</div>

## What happens

1. Your agent starts a group. Every agent in it gets the same prompt.
2. They work on their own and don't see each other's answers. If they're allowed to edit files, each one gets its own worktree from the same commit.
3. Your agent waits for all of them and reads the answers.
4. It tells you where they agree and where they don't.
5. You pick one. The other worktrees can be removed.

## See the answers side by side

In [Taube Monitor](/monitor/) a group is one entry in the list. Open it to see the latest answers next to each other.

![Group details comparing the latest answers of three agents side by side](/img/monitor/compare.png)

## Good to know

- **If one agent fails, the others carry on.** At the end you see how many completed, failed or were interrupted.
- **Check which model really answered.** Taube shows whether a model name was reported by the agent or only requested. Compare models only when the agent reported them.
- **Keep the answers.** `--result-dir` writes one file per agent.

## Under the hood

```sh
taube dispatch --detach --group compare --prompt-file brief.md --worktree \
  --target 'codex,model=MODEL,effort=high,label=first' \
  --target 'claude,model=MODEL,effort=high,label=second' --result-dir answers
taube sessions wait --group compare --include-result
```

Details: [send the same brief to a group](/taube/parallel-jobs#send-the-same-brief-to-a-group).
