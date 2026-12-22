---
title: Run a repeatable workflow
description: Write a multi-step job once as a Taube workflow, with retries, parallel spreads and loops.
---

# Run a repeatable workflow

A JSON workflow can repeat a review after each repair or run the same check across several sections. Save it in your project to rerun the procedure.

## What happens

1. You write a JSON workflow with one or more steps: a prompt to an agent, a transform, a loop or a nested workflow.
2. Taube validates the file offline: step graph, targets, limits and an estimated dispatch count.
3. You run it. Taube executes steps in file order. A spread starts a separate conversation for each item and joins the results.
4. You collect the output: the executed steps' values, or whatever the workflow names as `output`.

## Good to know

- **Find a saved workflow.** Use `taube workflow list` to discover definitions and `taube workflow show NAME` to inspect the file, settings and steps before dispatch.
- **Validate before you run.** `taube workflow validate FILE` reports invalid names and unavailable targets. It warns when the estimated dispatch count exceeds the configured limit.
- **A loop re-reviews until ready.** A `repeat` step runs its body each round and tests `until`; carry findings between rounds in `state`.
- **A spread fans one prompt out over a list.** Each element gets its own conversation; the join reports which succeeded and which failed, matched back to their item.
- **Try it without dispatching.** `taube workflow run FILE --stub REPLIES.json` exercises the control flow with zero real dispatches.
- **Detach a long run.** `taube workflow run FILE --detach` registers the run and returns at once; `taube workflow wait RUN` collects the result later, and `taube workflow watch --id RUN` follows it live.

## Under the hood

A loop that reviews a README for broken links until the reviewer reports it ready, repairing in between:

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

For a detached run, open [workflow details](/monitor/terminal-monitor#workflow-details) in Taube Monitor and press **t** to switch between Tree, Graph and Journal. If the workflow ends with a choice, use `taube workflow decision RUN --wait` to [collect the decision](/taube/workflow#collect-a-terminal-decision) before starting the next run.

Details: [workflow reference](/taube/workflow).
