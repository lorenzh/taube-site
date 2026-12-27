---
title: Best practices
description: What helps when your coding agent hands work to other agents with Taube.
---

# Best practices

The other agent wasn't in the room when you talked about the task. Most of what goes wrong comes from that. These tips come from the skills that ship with Taube, so your agent knows them too.

## Write a brief that stands alone

The other agent doesn't see your chat. A good brief tells it:

- **Which commit to start from.** With a fixed commit, every job starts from the same state.
- **Which files belong to the job.** Never give the same file to two agents that write.
- **What should come out.** A patch, a list of findings, a yes or no.
- **How to check it.** The commands to run, and what they have to say.

Before a big batch, ask your agent to show you the briefs.

## Give every writer its own space

Jobs that only read can share a directory. Jobs that edit files need their own. Add "each in its own worktree" to your prompt, and Taube creates a branch and a directory for every job.

If the agents of a group are allowed to write, Taube insists on this. You can switch it off with `--shared-cwd`.

## Review with another model family

A model tends to miss the same things when it reviews its own work. So ask for a reviewer from another model family, in its own conversation. Send the fixes back to the same reviewer. It still knows what it found and can check that.

## Check a result before you use it

An answer isn't a result yet. Your agent should:

1. Look at the status and exit code of the job.
2. Compare the answer with the brief.
3. Look at the actual changes, not only at the summary.
4. Put the parts together and run the checks on everything.

If a job failed, read its conversation first. Sometimes the answer you need is already in there, and you don't have to run it again.

## Redirect, do not restart

If a job goes in the wrong direction, interrupt it and tell it what to do instead. The agent keeps its context. If you stop the job and start a new one, that agent has to read everything again. See [steer a running job](/use-cases/steer-a-running-job).

## Permissions

Decide at the start what a job may do.

- **Allow as little as possible.** One command, such as your test runner, instead of the whole shell.
- **Reviews don't need to write.** Reading, searching and running the checks is enough.
- **Know your defaults.** If you set a default permission, it applies to every job. `taube config list --effective --target ID` shows what applies.
- **Answer in time.** With `--permission-mode caller`, the job asks and waits up to 60 seconds for your answer. [Taube Monitor](/monitor/acting-on-sessions#permission-requests) shows you which jobs are waiting.

A follow-up keeps the permissions of its conversation. More about this in [authentication and permissions](/taube/permissions).

## Name your jobs

Give a job a request ID such as `api` or `review-1`. You can wait for it by that name, send it a follow-up and find it in the monitor.

## Limit how much runs at once

Many agents at the same time use up your rate limits and your memory. Set `maxSessions`, and a lower limit for a single agent if you need one. Everything above that waits in a queue. See [limit concurrent sessions](/taube/configuration#limit-concurrent-sessions).

## Keep an eye on it

Open [Taube Monitor](/monitor/) in a second terminal while a batch is running. You'll see when a job is stuck, waits for a permission or goes in the wrong direction, and you can still do something about it.

## Choose model and effort on purpose

Every agent offers different models and effort levels. Let your agent look them up before it starts, and save the ones you like as defaults with `taube config`. See [choose a model and effort](/taube/cli#choose-a-model-and-effort) and [configure dispatch defaults](/taube/configuration#configure-dispatch-defaults).
