---
title: Steer a running job
description: Follow up, redirect, stop or continue a job that another agent is working on.
---

# Steer a running job

A job that runs in the background is not out of reach. You can add to it, change its direction or end it, and pick up a conversation that has finished.

## Add something

<div class="say">

> Tell the Taube job `review` to also check the migration tests.

</div>

Your agent sends another prompt to the same conversation, by the job's ID or by the name you gave it. The other agent takes it up after its current turn. See [send a follow-up](/taube/follow-ups#send-a-follow-up).

## Change direction now

<div class="say">

> Interrupt the Taube job `implementation`: stop the refactor and fix the failing test first.

</div>

Taube cancels the running turn and sends the new instruction in the same conversation. The agent keeps its context, so this is better than stopping the job and starting a new one. See [interrupt the running turn](/taube/follow-ups#interrupt-the-running-turn).

## Ask for the status

<div class="say">

> Which Taube jobs are still running? Collect the finished results.

</div>

Your agent lists the jobs, waits for those that are close to done and brings the answers into your conversation. The `taube-dispatch` skill carries this.

## Stop, resume, continue

- **Stop** a job that is no longer needed. See [stop a session](/taube/cli#stop-a-session).
- **Resume** a finished conversation to ask one more thing.
- **Continue** a run that failed or was interrupted, in the agent's own session.

See [resume a native session](/taube/resume).

## Do it from the monitor

In [Taube Monitor](/monitor/terminal-monitor) you can reply to a session, interrupt and send, answer permission requests and stop a run with a key press, while you read the conversation.
