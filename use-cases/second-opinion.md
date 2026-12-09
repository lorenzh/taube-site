---
title: Get a second opinion
description: Let an agent from another model family review a change, then recheck the fixes.
---

# Get a second opinion

A model tends to miss the same things when it reviews its own work. With Taube, the agent that wrote a change asks an agent from another model family to review it.

<div class="say">

> Get a cross-family review of this branch with Taube: Claude and Grok, in parallel. Fix what holds up, then have both check the fixes.

</div>

## What happens

1. Your agent looks up which agents are available and picks a reviewer from a different model family.
2. It starts a fresh conversation with the reviewer and hands over the revisions to compare, the acceptance criteria and the commands that verify the change.
3. The reviewer answers with findings, each with a location and evidence, or with an explicit clean verdict.
4. Your agent checks the findings against the code and fixes what holds up.
5. It sends the fixes back to the same reviewer conversation, so the reviewer rechecks with its earlier context.
6. The rounds end on a clean verdict, a blocker or the limit you agreed on.

The `taube-cross-family-review` skill carries these steps. Your agent picks it when you ask for an independent review.

## Good to know

- **Ask two reviewers.** Name two agents from different model families, as in the prompt above. They review in parallel, each in its own conversation, and each rechecks the fixes there.
- **Keep the review read-only.** A reviewer needs to read, search and run the checks, not to edit. See [permissions](/best-practices#permissions).
- **Name what "good" means.** A review against acceptance criteria and test commands finds more than "have a look".
- **Check that the families differ.** Taube records the model each run reported. Your agent reads it before it calls the verdict independent.
- **Watch it.** In [Taube Monitor](/monitor/), the review appears as its own session next to the implementation.

## Under the hood

```sh
taube dispatch "$target" --model "$model" --effort "$effort" --cwd "$dir" \
  --detach --request-id review-1 --prompt-file review.md
taube sessions wait --request-id review-1 --include-result
```

A follow-up to the same conversation uses `taube dispatch --session ID`. Details: [send a prompt to an existing conversation](/taube/follow-ups#send-a-prompt-to-an-existing-conversation) and [wait and collect results](/taube/parallel-jobs#wait-and-collect-results).
