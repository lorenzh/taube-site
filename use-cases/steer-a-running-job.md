---
title: Steer a running job
description: Follow up, redirect, stop or continue a job that another agent is working on.
---

# Steer a running job

You forgot something, or the other agent is on the wrong track? You can still talk to a job that's already running, and also to one that has finished.

## Add something

<div class="say">

> Tell the Taube job `review` to also check the migration tests.

</div>

Your agent sends this into the same conversation. The other agent finishes what it's doing and then reads it. You can use the job's ID or the name you gave it. See [send a follow-up](/taube/follow-ups#send-a-follow-up).

## Change direction now

<div class="say">

> Interrupt the Taube job `implementation`: stop the refactor and fix the failing test first.

</div>

Taube stops what the agent is doing right now and sends the new instruction. The agent still knows everything it has read so far. With a new job it would have to start from zero. See [interrupt the running turn](/taube/follow-ups#interrupt-the-running-turn).

## Ask for the status

<div class="say">

> Which Taube jobs are still running? Collect the finished results.

</div>

Your agent looks up the jobs and brings the finished answers into your chat.

## Stop, resume, continue

- **Stop** a job you don't need any more. See [stop a session](/taube/cli#stop-a-session).
- **Resume** a finished job to ask one more thing.
- **Continue** a job that failed or was interrupted.

The agent keeps its conversation when you resume or continue. See [resume a native session](/taube/resume).

## Do it from the monitor

You can do most of this in [Taube Monitor](/monitor/acting-on-sessions) too, while you read along: reply, interrupt or stop a job with a key press.
