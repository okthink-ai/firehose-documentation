---
title: "Leave and return to work"
description: "Record a useful stopping point and distinguish reconnecting, restoring an agent, and finding retained files."
verified: "2026-12-29"
evidence: ["connection", "session-signals", "closing", "persistence", "terminal", "layout", "fix-paused-sessions", "workspace-restore", "restart-recovery", "v160-release-notes", "v163-claude-ended", "v163-sidebar"]
---

Leave a clear stopping point and check the actual state when you return. Your browser connection, agent process, conversation, and repository files have separate lifetimes.

In Firehose 1.6.0 and later, when reconnecting you may see saved session names briefly while Firehose refreshes live status from the server. Open the intended conversation and check whether your last message arrived before sending it again. When switching sessions, you can also [return to the file you were reviewing](/tools/diff/#switch-tasks-without-losing-your-place).

## Before leaving

Record the server, project, full workspace path, branch, latest completed check, and next action. Let a critical command finish and record its result, or interrupt the task deliberately. Save important instructions in the task's handoff rather than relying on an unsent browser draft.

Keep the server awake and connected if you expect agents to work while you are away. Closing a browser tab is not the Firehose session's **Close** action, which is in the session row's **⋮** (**Session options**) menu in the **Sessions** sidebar.

| Event | What to check when you return |
| --- | --- |
| Browser reload or connection loss | Reconnect to the same server, select the session in the **Sessions** sidebar, and read its latest response and activity |
| Browser tab closed | Reopen the app with the intended server details; confirm the selected workspace rather than assuming a new tab selected it |
| Server restart or sleep | Confirm reachability first, then check whether the session accepts input and what work actually completed. A session cut off by a restart may be [paused](#return-to-a-paused-session) |
| Agent exited | Inspect retained files and the last readable response before continuing in a new session |
| Session closed with worktree retained | Use the recorded path and branch to [find retained work](/guides/finish-a-task/#find-retained-work-later) |
| Terminal disconnected | Check whether that terminal and command still exist; detached terminals can be cleaned up |

After a reboot, Firehose tries to restore managed sessions from saved history (in Firehose 1.6.0 and later, it verifies process identity before reusing a recorded process ID and keeps sessions visible for retry if restoration fails). If the session list looks empty, confirm you’re connected to the right server and let it finish reconnecting. Check for a [paused session](#return-to-a-paused-session) before starting a replacement. Once the conversation opens, inspect the latest reply and repository files before repeating any command—restored messages alone don’t establish whether an earlier command finished.

## Return to a paused session

A session is *paused* when it ended without you closing it: for example, the computer restarted, the agent crashed or ran out of memory, or Firehose restarted and could not resume it. The **Sessions** sidebar lists only running sessions, so a paused session is not shown there. Firehose keeps its conversation.

Firehose resumes some paused sessions itself. If a session was cut off in the middle of a turn and the provider can still reread its conversation cheaply, Firehose resumes it right away and tells it to continue. A notice that starts with **Continued 1 interrupted session** tells you this happened. Otherwise, the session waits for your next message.

To bring a paused session back:

1. Open the session's link, for example from your browser history or a bookmark, or reload a tab that still had it selected. Firehose shows the saved conversation and the usual message box.
2. Read the latest response and check the **Diff** tab, as described in [Resume from evidence](#resume-from-evidence).
3. Send your next message. Sending reconnects the session with the permissions it had. While it reconnects, you see **Reconnecting…**.

**Expected result:** the session reconnects, appears in the **Sessions** sidebar again, and answers your message.

If Claude Code ended by itself while Firehose was watching, for example after `/exit`, the chat says **Claude has ended.** Select **Resume** to reconnect without sending a message.

Beside the send button, a hint says what reconnecting will cost, such as **Reconnect · rereads 80k tokens from cache** or **Reconnect · starts from a summary**. Until the session reconnects, the model and effort pickers, **Smart Review**, **Ask me**, and the **stop** button are hidden. The **Terminal** tab still opens a shell in the session's folder.

If the session is in fact still running, or already reconnected, opening its link takes you to the running session. Firehose does not start a second copy.

If reconnecting fails, your message stays in the message box. Read the reason:

| What you see | What to do |
| --- | --- |
| **Can't wake: the folder this session ran in no longer exists.** | The workspace was removed. If you kept its files elsewhere, [find the retained work](/guides/finish-a-task/#find-retained-work-later) and start a new session there. |
| **This session is still running** | The session was never cut off. Wait for it to appear in the **Sessions** sidebar, then select it. |
| **This conversation is already running elsewhere** | Another running copy of the conversation exists, for example one resumed by hand in a terminal. Use that copy instead of reconnecting this one. |
| **This session belongs to a running workflow** | The workflow run brings it back, not a message. See [Workflows](/guides/workflows/). |
| **Reconnecting took too long — try again** | Send again. Trying again does not start a second copy. |
| **Your message wasn't delivered** | The session reconnected but did not receive your message. Select **Retry** to send it to the reconnected session. |
| **Can't wake: waking is not available for this provider yet.** | Start a new session in the same workspace and give it a short handoff, as shown below. |

## Resume from evidence

1. Confirm the server, path, and branch against your notes.
2. Read the latest conversation and inspect the **Diff** tab. **Transcript unavailable**, shown on the session's sidebar row, means the conversation cannot be read reliably, not that no work happened.
3. Check whether your last request already received a result before sending it again.
4. If input is available, give the next specific instruction. Otherwise, create a new session in the retained workspace and provide a short handoff.

```text
Continue the greeting fallback task in this workspace.
First inspect the current diff and test output; do not repeat completed edits.
Last known result: [actual result]. Still needed: [next check or correction].
Preserve existing work and report any mismatch with this handoff.
```

If the directory or history is missing, give the operator your saved path, branch, and last successful step. A new directory with the same name does not restore old work.
