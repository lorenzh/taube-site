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
2. It starts a new conversation with the reviewer. The reviewer gets the two versions to compare, the acceptance criteria and the commands to check the change with.
3. The reviewer answers with its findings, each with the place in the code and the evidence. If it found nothing, it says so.
4. Your agent checks the findings against the code and fixes the ones that are right.
5. It sends the fixes back to the same conversation. The reviewer still knows what it found and checks again.
6. This repeats until the reviewer has nothing left, something blocks the work or the limit you agreed on is reached.

These steps are in the `taube-cross-family-review` skill. Your agent uses it when you ask for an independent review.

## Good to know

- **Ask two reviewers.** Name two agents from different model families, like in the prompt above. They work at the same time, each in its own conversation, and both check the fixes.
- **Keep the review read-only.** A reviewer has to read, search and run the checks. It doesn't have to edit. See [permissions](/best-practices#permissions).
- **Say what "good" means.** Give the reviewer acceptance criteria and test commands instead of "have a look".
- **Check that the families differ.** Taube records the model each run reported, so your agent can check that the review really came from another family.
- **Watch it.** In [Taube Monitor](/monitor/) the review shows up as its own session, next to the implementation.

## Under the hood

```sh
taube dispatch "$target" --model "$model" --effort "$effort" --cwd "$dir" \
  --detach --request-id review-1 --prompt-file review.md
taube sessions wait --request-id review-1 --include-result
```

A follow-up to the same conversation uses `taube dispatch --session ID`. Details: [send a prompt to an existing conversation](/taube/follow-ups#send-a-prompt-to-an-existing-conversation) and [wait and collect results](/taube/parallel-jobs#wait-and-collect-results).
