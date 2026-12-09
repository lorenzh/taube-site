---
title: Compare agents on one task
description: Send the same brief to several agents as one group and compare their answers.
---

# Compare agents on one task

For a hard bug or a design question, one answer is a guess and three answers are a comparison. A Taube group sends the same brief to several agents at once.

<div class="say">

> Send this flaky test to Codex, Claude and Grok as one Taube group. Compare their diagnoses and say which one you would trust.

</div>

## What happens

1. Your agent starts one group. Every member gets the same prompt.
2. Each member works on its own. If the members may edit files, each one gets its own worktree from the same starting commit.
3. Your agent waits for the group and reads the answers in order.
4. It compares them and reports where they agree and where they differ.
5. You choose the winner. The other worktrees can be removed.

## See the answers side by side

[Taube Monitor](/monitor/) shows a group as one entry in the session list. Its details page puts the latest answers of the members next to each other.

![Group details comparing the latest answers of three agents side by side](/img/monitor/compare.png)

## Good to know

- **A failed member does not end the group.** The wait reports how many members completed, failed or were interrupted.
- **Compare models only when the agent reported them.** Taube marks where a model name comes from.
- **Save the answers.** `--result-dir` writes one file per member.

## Under the hood

```sh
taube dispatch --detach --group compare --prompt-file brief.md --worktree \
  --target 'codex,model=MODEL,effort=high,label=first' \
  --target 'claude,model=MODEL,effort=high,label=second' --result-dir answers
taube sessions wait --group compare --include-result
```

Details: [send the same brief to a group](/taube/parallel-jobs#send-the-same-brief-to-a-group).
