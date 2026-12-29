---
title: "Check how full the agent's context is"
description: "Use the Context tab to see how much of a Claude session's context window is used, what fills it, and when to compact or clear."
verified: "2026-12-29"
evidence: ["ins-context-tab", "ins-tab-visibility", "v163-tool-tabs"]
---

Find out how close a Claude session is to running out of room, and what is taking up that room. The **Context** tab breaks down the agent's context window, so you can decide whether to keep going, compact the conversation, or start fresh.

The **context window** is the most information the model can consider at once: the system instructions, your messages, its replies, and the output of the tools it ran. It is measured in **tokens**, small chunks of text of roughly four characters each. When the window fills, Claude **auto-compacts**: it replaces older parts of the conversation with a summary, and detail from earlier in the session can be lost.

## Context tab or context button

The **NN% context** button below the message box gives you the current percentage at a glance. Select it for the **Context window** total and the **Compact** and **Clear** actions. Use the **Context** tab when you want to know why the number is high and how fast it is growing.

The tab loads its numbers when you open it and does not update on its own. It can briefly differ from the button while the agent is working; select **Refresh** to catch up.

## Before you begin

- **Provider.** The tab reads the transcript that Claude Code writes, so it works for Claude sessions. It is hidden for Codex sessions. For other providers it may appear but show **Failed to load context analysis** or **No context data yet**; use the **NN% context** button there instead. See [Providers and usage](/reference/providers-and-usage/).
- **Session state.** The session must be running and have at least one reply from the agent. The tab is hidden while a session is paused.
- **Connection.** The tab is hidden when you reach Firehose through the server's public address with an access token. Connecting on your own computer or over [your tailnet](/getting-started/connect/) shows it.

## Open the Context tab

1. Select the session in the **Sessions** sidebar.
2. Select the **Context** tab in the row of workspace tabs at the top of the session. On a phone, scroll the tabs sideways to find it.
3. Wait for **Loading context analysis...** to finish.

**Expected result:** the tab shows **Context Analysis** with a refresh button, followed by the parts described below.

## Read the Context tab

### The usage bar

The bar shows how much of the window the latest request used, with the rest marked as available. The colored parts are:

| Legend | Meaning |
| --- | --- |
| **Remembered** | Content the provider already had cached from earlier requests |
| **New** | Content cached for the first time in this request |
| **Uncached** | Input that was not cached |

The figure on the right, such as **42.0% used**, is the share of the window in use. On the web, hover over a part of the bar for its token count.

If usage reaches 80%, a warning appears: **Context is NN% full. Claude will auto-compact soon...**

### The statistics

| Statistic | What it tells you |
| --- | --- |
| **Context usage** | Tokens in use out of the window size, such as `84.0k / 200.0k`. When the session has grown steadily, it adds an estimate such as **~12 turns until auto-compaction**, based on the last ten turns. |
| **Cache efficiency** | How much input was reused from the cache, rated **excellent**, **good**, **moderate**, or **low**. Higher reuse generally makes each request cheaper and faster. |
| **Session** | The number of turns, how many times the conversation was compacted, and the model. |
| **Claude's response** | Tokens the agent has written. These do not count toward the context window. |
| **Cache breakdown** | Cached tokens by how long the cache lasts (**5m** or **1h**), shown only when the provider reports it. |

A **turn** here is one request to the model. A single message from you can lead to many turns while the agent runs tools.

The turn estimate is a projection from recent growth, not a promise. A single large file read can use up the room much faster.

### What's in context

This bar splits the conversation into categories: **System prompt**, **User messages**, **Assistant responses**, **Tool calls**, **Tool results**, **Thinking**, and **Media / other**. Each shows an approximate token count, such as **~38.0k**.

These counts are estimated from the length of the text, so use them to compare categories rather than as exact figures. Very small categories are drawn slightly wider so you can still see them.

### Largest content blocks

This list shows the five biggest individual items in the conversation, such as a long tool result from reading a large file, with an approximate token count for each. It is usually the quickest way to see what is crowding the window.

### The turn list

Below the blocks is a row for every turn, oldest first:

- **#12** is the turn number.
- The label shows what started the turn: **User** (your message), **Tool** (a tool result the agent sent back), **System**, or **Compacted**.
- **+3.2k** is how much the context grew or shrank since the previous turn.
- The time, and **NN% cached** when some input came from the cache.
- A bar shows how full the window was at that turn.

Runs of three or more tool turns are grouped into one row, such as **14 tool calls #20–#33**. Select it to expand the individual turns. A **Compacted** banner marks each compaction, with the change in size and the tokens left after it. A model name appears on a turn when the model changed.

## Example: decide whether to compact or clear

**Starting state:** a Claude session has been working on the greeting example for a while. The **NN% context** button shows **78% context**, and you plan to ask for one more change.

1. Open the **Context** tab.
2. **Context usage** reads `156.0k / 200.0k` with **~3 turns until auto-compaction**.
3. **Largest content blocks** shows two **Tool results** of about **~40.0k** each. In the turn list, a **Tool** turn shows **+41.0k**: the agent read a large log file earlier.
4. Your next request does not need that log.

**Your decision:** you want to keep the discussion about the greeting rules but drop the log output. Select the **NN% context** button below the message box, then **Compact**. Send your next request after the button shows a lower percentage.

If instead you are starting an unrelated task, choose **Clear**. Clearing removes the conversation from the agent's context, so put any constraints you still need, such as "names are always strings", into your next message. Neither action undoes file changes. See [the glossary entry for context](/reference/glossary/#one-task-several-turns).

This is an illustrative sequence; your numbers depend on your session.

## If something goes wrong

- **No context data yet** with **Context analysis will appear once the session has activity:** the agent has not finished a reply yet. Send a message, wait for the reply, then select **Refresh**.
- **Failed to load context analysis:** select **Retry**. If it keeps failing, the session may not be a Claude session, or Firehose may not have found its transcript yet. Use the **NN% context** button instead.
- **The numbers look out of date:** select the refresh button beside **Context Analysis**.
- **The Context tab is missing:** check whether this is a Codex session, whether the session is paused, or whether you are connected through the server's public address.

## Continue

- [Use Smart Review](/tools/smart-review/#choose-whether-to-clear-context) explains when clearing context before acting makes sense.
- [Providers and usage](/reference/providers-and-usage/) covers account limits, which are separate from the context window.
- [Look back through a conversation with Timeline](/tools/timeline/) to find instructions you may need to repeat after clearing.
