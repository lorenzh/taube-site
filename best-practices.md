---
title: Best practices
description: How to get reliable results when coding agents hand tasks to each other with Taube.
---

# Best practices

Handing a task to another agent is like handing it to a colleague who was not in the room. These practices come from the workflow skills that ship with Taube.

## Write a brief that stands alone

The other agent does not see your conversation. A good brief names:

- **The Git ref to read.** Pin a commit, so that every job starts from the same state.
- **The files the job owns.** Two writers never get the same file.
- **The expected output.** A patch, a list of findings, a yes or no.
- **The checks that must pass.** The commands to run and what counts as success.

Ask your agent to show you the briefs before it starts a large batch.

## Give every writer its own space

Jobs that only read can share a directory. Jobs that edit need distinct files or their own worktree. Ask for "each in its own worktree" and Taube creates a branch and a directory per job. A group with write permissions requires this or an explicit opt-in to shared writes.

## Review with another model family

A review by the same model repeats its blind spots. Ask for a reviewer from a different family, keep implementation and review in separate conversations, and send the fixes back to the same reviewer so that it rechecks with its context.

## Check a result before you use it

A reply is not a result yet. Your agent should:

1. Read the status and exit code of the job.
2. Compare the answer with the brief.
3. Look at the actual changes, not only at the summary.
4. Run the combined checks after integrating the parts.

When a job failed, read its conversation first. A usable reply is often already there, and a retry would throw it away.

## Redirect, do not restart

When a job heads the wrong way, interrupt it and give it the new instruction. The agent keeps its context. Stopping the job and starting a new one loses everything the agent has read so far.

## Permissions

Decide at the start what a job may do.

- **Grant narrowly.** Allow one known command, such as the test runner, in place of every shell command.
- **Keep reviews read-only.** Reading, searching and the verification commands are enough.
- **Know your defaults.** A configured default applies to every dispatch. Check it with `taube config list --effective --target ID`.
- **Answer requests in time.** In caller mode, a job waits for your decision and the request expires. [Taube Monitor](/monitor/terminal-monitor#permission-requests) shows pending requests.

Follow-ups inherit the allowances of their conversation. Details: [authentication and permissions](/taube/cli#authentication-and-permissions).

## Name your jobs

A request ID such as `api` or `review-1` costs nothing and pays off later: you can wait for the job, follow up on it and find it in the monitor by name.

## Limit how much runs at once

Many agents at the same time use up rate limits and memory. Set `maxSessions`, and a limit per target if one agent is scarce. Extra jobs wait in a queue. See [limit concurrent sessions](/taube/cli#limit-concurrent-sessions).

## Keep an eye on it

Open [Taube Monitor](/monitor/) in a second terminal during a batch. You see a stuck job, a pending permission request or a wrong direction while there is still time to step in.

## Choose model and effort on purpose

Let your agent look up the models and efforts each target offers before it starts, and set defaults per target with `taube config`. See [choose a model and effort](/taube/cli#choose-a-model-and-effort) and [configure dispatch defaults](/taube/cli#configure-dispatch-defaults).
