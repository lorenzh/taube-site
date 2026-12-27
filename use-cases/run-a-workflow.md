---
title: Run a repeatable workflow
description: Write down a job with several steps once and run it again whenever you need it.
---

# Run a repeatable workflow

Some jobs always go the same way: review, fix, review again. Write the steps into a workflow file once and run it whenever you need it. The file is JSON and lives in your project. You don't have to write it by hand, your agent can do it with the `taube-workflow` skill.

## What happens

1. You write a file with one or more steps. A step can be a prompt to an agent, a calculation on earlier results, a loop or another workflow.
2. Taube checks the file without starting an agent. It looks at the steps, the targets and the limits, and estimates how many jobs the run will start.
3. You run it. Taube goes through the steps in the order of the file.
4. You get the results of all steps that ran, or only the part you named as `output`.

## Good to know

- **Check it first.** `taube workflow validate FILE` finds invalid names and agents that aren't available. It also warns you when the run would start more jobs than your limit allows.
- **Try it without real agents.** With `taube workflow run FILE --stub REPLIES.json` you write the answers yourself and see which steps run.
- **Repeat until it's right.** A `repeat` step runs its steps again until the condition in `until` is true. Use `state` to carry findings into the next round.
- **Ask the same thing for a whole list.** This is called a spread. Every item gets its own conversation, and at the end you see which ones worked and which ones didn't.
- **Let long runs go to the background.** `taube workflow run FILE --detach` returns at once. Follow the run with `taube workflow watch --id RUN` and collect the result with `taube workflow wait RUN`.
- **Find your workflows again.** `taube workflow list` shows the saved ones, `taube workflow show NAME` the steps and settings of one.

## Under the hood

This workflow looks for broken links in a README. If the reviewer finds one, the next step repairs it, and the review starts again. After three rounds it stops.

```json
{
  "version": 1,
  "steps": {
    "rounds": {
      "repeat": { "max": 3, "until": "$review.ready" },
      "steps": {
        "review": {
          "agent": "claude",
          "continue": "review",
          "readOnly": true,
          "prompt": "Review the current README for broken local links. Return ready and a repair instruction.",
          "schema": {
            "type": "object",
            "required": ["ready", "instruction"],
            "properties": { "ready": { "type": "boolean" }, "instruction": { "type": "string" } }
          }
        },
        "repair": {
          "when": "$not($review.ready)",
          "agent": "claude",
          "prompt": "Repair this local README link: ${$review.instruction}"
        }
      }
    }
  },
  "output": "$rounds"
}
```

```sh
taube workflow validate review-fix.json --cwd . --accept-edits
taube workflow run review-fix.json --cwd . --accept-edits
```

You can follow a run in Taube Monitor. Open its [workflow details](/monitor/terminal-monitor#workflow-details) and press **t** to switch between Tree, Graph and Journal.

A workflow can also end with a question to you. Get it with `taube workflow decision RUN --wait`. Your answer is the input for the next run. See [collect a decision](/taube/workflow#collect-a-terminal-decision).

Details: [workflow reference](/taube/workflow).
