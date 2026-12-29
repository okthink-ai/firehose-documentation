---
title: "Look back through a conversation with Timeline"
description: "Scan every message you sent in a session, see how the agent began each reply, and jump back to that point in Chat."
verified: "2026-12-29"
evidence: ["ins-timeline-tab", "ins-tab-visibility", "rv-timeline-preview", "v162-timeline-window", "v163-tool-tabs"]
---

Find an earlier request in a long session without scrolling through every agent reply. The **Timeline** tab lists the messages you sent that are loaded in Chat, with the start of the agent's answer, so you can jump back to the moment you gave an instruction.

Use it when you return to a long session and want to recall what you asked for, or when you need to check whether you already gave the agent a constraint.

## Before you begin

Select the session you want to review. Timeline is available in every Firehose client, including a phone's browser. It is hidden while a session is paused, when only **Chat** and its terminal tabs are offered.

Timeline starts with the newest part of the conversation. In a long session, open **Chat** and select **Load earlier messages** first. If an old message isn’t in the list, that doesn’t mean you never sent it.

Timeline only lists messages; it does not show the agent's tool use, file changes, or token use. For changes, use [X-Ray](/tools/xray/) or [Diff](/tools/diff/). For context use, see [Context](/tools/context/).

## Open Timeline

1. Select the session in the **Sessions** sidebar.
2. Select the **Timeline** tab in the row of workspace tabs at the top of the session. On a phone, scroll the tabs sideways to find it.

**Expected result:** a list of entries, oldest at the top. If you have not sent anything yet, the tab shows **No messages yet**.

## Read an entry

Each entry represents one message you sent:

- **First line:** your message, shortened to two lines.
- **Second line:** text from the agent's first message after yours, up to about 120 characters. It shows `...` when that message has no text, for example when the agent started by using a tool, or when there is no reply yet.
- **Right side:** the time you sent the message, when Firehose recorded one.

A new entry appears each time you send a message. The list refreshes only when you send a message, so to see the start of a newer reply, switch to another tab and back to **Timeline**.

## Jump to a message

Select an entry. Firehose switches to **Chat**. In a web browser, it also scrolls the conversation so that message is in the middle of the screen. On other clients, scroll to find it.

## Example: check an instruction you gave earlier

**Starting state:** you have spent an hour on the greeting example. You remember telling the agent that names are always strings, but the latest reply suggests handling numbers.

1. In **Chat**, select **Load earlier messages** until you reach the start of the work, then open **Timeline**.
2. Scan the first lines for your instruction. You find an entry that starts "The input contract is strings only...", sent at 10:42.
3. Its second line shows the agent began with "Understood. I'll keep the function limited to strings...".
4. Select the entry. Chat scrolls to that message, and you read the full reply.

**Your decision:** the agent acknowledged the constraint but has since drifted. In Chat, send:

```text
Reminder: names are always strings (see my 10:42 message). Remove the number handling
you just added and keep the blank-name fallback.
```

If the agent's context was cleared or compacted since that message, it may no longer have your earlier instruction. Restate the constraint in full, as above, rather than relying on a reference. This is an illustrative sequence; your messages and the agent's wording will differ.

## If something goes wrong

- **No messages yet** while the conversation has messages: check that you selected the intended session in the **Sessions** sidebar.
- **Selecting an entry opens Chat but does not scroll to the message:** outside a web browser, scroll to it yourself. In a browser, try again after the conversation finishes loading, or use **Search messages** (Ctrl+F) in Chat to find text from it.
- **An older message is missing:** select **Load earlier messages** in Chat, then open **Timeline** again.
- **The Timeline tab is missing:** the session may be paused. Reconnect it from its terminal tab or start it again.

## Continue

- [Chat with an agent](/tools/chat/) to send your next request.
- [Check how full the agent's context is](/tools/context/) when a long session starts losing track of earlier instructions.
- [Leave and return](/guides/return-to-work/) for picking up a session after time away.
