---
title: "Chat with an agent and send follow-ups"
sidebar:
  label: "Chat and follow-ups"
description: "Send useful requests, follow an agent\u2019s work, and decide when to send another message."
verified: "2026-12-29"
evidence: ["chat", "session-signals", "layout", "fix-chat-stop", "fix-chat-history", "rv-chat-load-earlier", "embed-web", "conversation-activity", "codex-cards", "mobile-status", "v160-release-notes", "v160b-chat", "v162-queue-enter", "v162-goals", "v162-held-send", "v163-chat", "v163-waiting-prompts", "v163-composer-tools"]
---

Give your agent a clear task, follow its response, and keep the conversation moving when more information is needed.

## Send a request

1. Select the intended session in the **Sessions** sidebar.
2. Check its project and branch below the message box.
3. Type your request in the message box at the bottom of the session, which shows `Type / for commands...` when empty.
4. On a computer, press Enter. On a phone, Enter starts a new line, so tap the round arrow button at the right of the message box. The button works on a computer, too.
5. Follow the response and activity in the conversation. On a phone, it is in the **Chat** tab.

A useful request names the result, relevant files, constraints, and how the agent should check its work. For example:

```text
In greeting.mjs, make greet return "Hello, guest!" for blank names.
Keep trimming whitespace around nonblank names.
Add checks for an empty string and spaces only.
Run the checks and tell me what changed. Do not commit or push.
```

## Follow the work

The conversation shows responses and tool activity as the agent works. Read the latest messages before intervening: it may be running a command, asking a question, or explaining why it could not continue.

A session that stops showing activity may have finished its turn or need help. Read the response to tell which. A turn ending does not mean every part of your task succeeded.

In Firehose 1.6.3 and later, a Claude Code session that Firehose started shows its answer line by line while Claude writes it, if your Claude Code version supports that. While Claude Code works, its newest steps also appear in a small box above the message box. A line such as **4 earlier steps · 1 running** opens the rest. When Claude says something, the finished steps move into the chat as one closed line that you can open.

To read earlier parts of a long conversation, scroll up. Earlier messages load automatically as you near the top; you can also select **Load earlier messages**. The button may include a count, such as **Load 50 earlier messages** or **Load earlier messages (35 more)**. Tables that the agent writes in Markdown appear as tables.

In Firehose 1.6.0 and later, if Codex shows a [question card](/tools/questions/#answer-a-codex-question-in-chat), answer every question and select **Submit**. If it asks in a regular message, reply in the message box.

### What’s inside Work?

In Firehose 1.6.0 and later, Codex replies and progress updates stay visible in the conversation instead of being folded away. Expand **Work** to inspect commands, file edits, and searches. A **FAILED** badge on a command inside **Work** can mean the agent tried an approach and recovered on a later step—read the following message to see whether you need to act.

**Work** isn’t only for Codex. In Firehose 1.6.0 and later:

- Codex subagent work joins the same **Work** summary as the main agent’s, in the order it happened. The summary names who did the work: **Main agent**, `Subagent ·` followed by the subagent’s name, a count such as **2 agents**, or **Multiple authors**.
- Antigravity’s reasoning, tool calls, and results also group into **Work** within each reply.
- The summary line shows counts such as **1 failed** or **2 cancelled**, and **Running** while steps are still in progress.

Codex and Antigravity summaries stay closed until you open them, even when a step failed, so check the summary line for a failed count.

In a long Claude Code conversation (Firehose 1.6.0 and later), select **Latest prompt** when it appears (it reads **Loading prompt...** while searching) to jump back to your most recent request. If Firehose can’t find your prompt in recent history, select **Load earlier messages** to keep looking.

If you’re testing a local web app on a build with embedded chat, you can also [open this conversation inside your page](/guides/embedded-chat/).

## Read the session signals

| What you see | What to check next |
| --- | --- |
| Animated activity and the current action | Follow the work in Chat; a long command may need time |
| An icon in place of the animated cube on Android | In Firehose 1.6.0 and later, a fallback icon can appear while the cube loads or recovers. Check the activity text and the latest reply before interrupting. |
| No activity, and the sidebar row shows the project and branch | Read the latest response: the turn may be finished or the agent may need information |
| **Waiting for you** group, or **Needs approval**, **Has a question**, **Has a plan to approve**, or **Needs input** on a row | Open that session and answer it |
| **Stopped** | The agent's program stopped. Read the message in the chat before you send anything else |
| **Stopping...** | Firehose has received your stop action; wait for the state to settle before sending another interruption |
| **Closing...** | A session close is in progress; follow the close or cleanup notice |
| **Transcript unavailable** | Firehose cannot read the conversation reliably; do not infer that the agent has finished |

Queueing and connection problems are separate from these activity signals. Read delivery notices and check connectivity if updates stop. An idle indicator does not verify that tests passed or the task is complete.

### Check a worktree cleanup notice

When you close a session and delete its worktree, Firehose reports cleanup status in notices:

- **Worktree cleanup** means deletion is running in the background.
- **Worktree cleanup failed** means the checkout was not deleted and is still on disk. Select **Show cleanup details** to see why.
- **Branch not deleted** means the checkout was removed, but the local Git branch was kept. Select **Review branch cleanup** to inspect that decision.

## Send a follow-up

When the agent has finished, send the next request in the same chat. Refer to the specific result you want to refine:

```text
Explain why the spaces-only check passes.
Point to the line that chooses the fallback name.
```

In Codex and Antigravity sessions, and in Firehose 1.6.3 and later also in Grok, Kiro, and OpenCode sessions, you can line up a follow-up while the agent works. Once the message box has text, **Queue after current turn**, the list icon to the left of the send button, appears. It holds your message until that turn ends. Use it for work that should come afterward. Read any delivery notice before retrying a message.

### Give Codex a goal

A goal tells Codex what it's working toward over several turns. In a Codex session, send `/goal` followed by the goal, such as:

```text
/goal Make every greeting test pass without changing the tests
```

**Expected result:** a row above the message box shows the goal, its status, and the time spent on it. Its buttons are **Pause goal** (or **Resume goal**), **Edit goal**, and **Clear goal**. When you edit, press Enter to save or Escape to cancel. A goal can have up to 4,000 characters.

Clearing a goal doesn't undo work that is already done.

## Change direction

If the task needs to stop, press Escape in the message box, or select the **Stop (interrupt)** button, a square in a circle, beside the activity indicator above the message box. On mobile, **Interrupt** is in the session header’s **⋮** menu.

The button reads **stopping…** while Firehose asks the agent to stop. If the interrupt did not go through, a **Could not stop agent** notice says why, such as **The terminal did not accept the interrupt.** The agent may still be working; read the reason and the latest activity before trying again. Otherwise, look for **Stopping...**, then check the latest response when the session settles. Explain what should happen next once it is ready for input.

Interruption does not undo file changes or commands that already ran. Use [targeted recovery](/guides/recover-changes/) if edits need correction. [Review the diff](/tools/diff/) before asking the agent to continue with a different approach.

## Handle a question or delivery problem

To provide concrete evidence, [attach a screenshot or file](/tools/attachments/) and explain what it shows. For an independent command check, use [a separate terminal shell](/tools/terminal/).

Answer ordinary questions in chat. For a structured clarification request, use the [**Ask me** tab](/tools/questions/).

### When Claude Code is waiting for you

A card in the chat shows what Claude Code needs, such as **Permission requested**, **Plan review**, or **Workspace trust**. Read it, then select your answer. In Firehose 1.6.3 and later, for commands and file edits in sessions that Firehose started, a permission card shows the whole command or change, and the reason when there is one. If Claude Code will block the action when nobody answers, the card counts down, for example **Blocks in 1:30**. When a card says that Firehose can't tell what a request is for, or that part of it is missing, select **Open Claude Code** and read it there before you answer.

If a different session is waiting, a notice appears in the corner and the session moves to the **Waiting for you** group in the sidebar. The notice can offer **Yes**, **No**, or **Show prompt**. To turn these notices off, see [notification sounds](/tools/voice/#choose-notification-sounds).

### Copy a command

When a reply shows a command that starts with `!`, the copy button on it leaves out the `!`, so you can paste the command into a terminal.

### A message that is waiting to send

Sometimes Firehose can't deliver a message to Claude Code right away, for example because Claude is asking a question in its terminal. A **waiting to send** row above the message box then gives the reason. Your message is saved and goes out by itself once the way is clear, so don't type it again.

If Firehose can't read the terminal's screen, or finds text there that you haven't sent, the row offers **Send anyway** after about 30 seconds. Before you select it, open the **Claude Code** tab and look at the input box. Your message could be sent twice, or together with the text that is already there.

If a send fails, a note on your message says what happened, such as **Delivery unconfirmed.** or **Message was not delivered**. Check whether the agent already has the message. Then select **Retry** or **Check delivery**, whichever is offered, or **Discard**. See [message troubleshooting](/troubleshooting/common-problems/#my-message-didnt-reach-the-agent).
