---
title: "Understand data and access"
description: "Know where task material is used and what closing, clearing, and forgetting actually affect."
verified: "2026-12-29"
evidence: ["connection", "attachments", "context-actions", "closing", "persistence", "terminal", "provider-usage", "layout", "v162-conversation-names", "v162-voice-data", "v163-reference-network-access", "v163-reference-embed-domains"]
---

Decide what material to give an agent by understanding the browser, server workspace, and provider involved in your task.

## Where your task material goes

| Material | Relevant location or use |
| --- | --- |
| Requests and agent responses | Sent through your Firehose server to the selected agent integration and displayed in Chat |
| Project files and command results | Read or produced in the server workspace; relevant contents can become input to the selected provider |
| Attachments | Copied into `.agent-manager-attachments` in the workspace; delivered as native input or a file reference depending on the provider |
| Conversation history | Firehose restoration uses saved session information, history, and provider transcript sources; storage details vary by provider |
| Conversation names | While **Automatically name conversations with Codex** is on, the first one or two messages of a new conversation go to OpenAI through the server’s Codex account, also when the conversation is with another agent. It is on until you turn it off in [Settings](/reference/settings/#conversation-names) |
| Live voice | The voice companion sends your speech, and details from your recent session, to OpenAI or ElevenLabs. Read aloud with ElevenLabs sends it the reply text. Dictation and the Kokoro voice stay on the server. See [Use your voice](/tools/voice/) |
| Browser workspace state | Includes saved interface state such as drafts and open files, scoped to the connected server |

The server location of your repository does not establish that its contents stay only on that machine. Confirm the selected provider's data handling and your organization's rules with the account owner before supplying restricted material. This page describes Firehose's source-verified data paths; it does not certify provider retention terms or a complete inventory of logs and backups.

## Who can act on the workspace

Confirm with the operator who can access your server and connected application. Do not assume a separate conversation or worktree creates a separate user-access boundary. Sessions sharing a directory can affect the same files.

By default, only the computer running Firehose can connect to it. To use it from your other devices, turn on [Open from your other devices](/reference/settings/#open-from-your-other-devices) or [public access](/reference/cli/#reach-firehose-from-other-devices). A website you add under [Allow these domains to embed chat](/reference/settings/#allow-these-domains-to-embed-chat) can also read your conversations and send messages to your agents.

In Firehose 1.6.3 and later, two server settings open the ports further. Anyone they let in can control your agents and may open a terminal:

- `CM_TERMINAL_ALLOW_LAN=1` lets in devices on your Tailscale network.
- `CM_ALLOW_ALL_NETWORKS=1` lets in every network the computer joins, including Wi-Fi, without signing in. Don't set it unless you need that.

With public access on, Firehose ignores both.

Agent permissions control the provider's allowed actions. The in-app terminal is a server shell with the rights of the server account. Review its access warning before enabling it. Keep credentials out of prompts, attachments, screenshots, and public diagnostic reports; use the project's established configuration process instead.

## What each cleanup action means

| Action | What it affects |
| --- | --- |
| Clear context (**NN% context** below the message box → **Clear**) | Requests a conversation reset for subsequent work; it does not undo files or establish erasure of provider records |
| Close a session, retaining the checkout (the session row's **⋮** → **Close**) | Stops that session while preserving the checkout, including staged attachment files |
| Delete the worktree (**Also delete the worktree** in the close dialog) | Removes that checkout and its local attachment directory; it does not establish deletion of copies elsewhere |
| Forget this server (**Settings** → **Server connection**) | Clears that server's saved client workspace state; it is not a request to delete the server repository or provider account data |
| Add attachment staging to `.gitignore` | Changes Git's ignore rules; it neither deletes the files nor makes them inaccessible to the agent |

For a deletion or retention requirement, ask the operator and provider account owner to identify the relevant server storage, provider records, and backups. Use their verified procedure. A disappearing panel or empty chat is not evidence of complete data erasure.

## This documentation website

This section is about the website you’re reading, not about Firehose.

docs.okthink.ai uses Google Analytics to count visits: which guides people read, how they arrive, and roughly where they are. It sets two cookies, `_ga` and one that starts with `_ga_`, which last up to two years. Google receives your IP address, the page you’re on, the page that sent you here, and your browser and device type.

To opt out, block cookies for this site, use a content blocker, or install [Google’s opt-out add-on](https://tools.google.com/dlpage/gaoptout). The guides work the same without it. For how long the data is kept and how to reach okthink about it, see the [okthink privacy notice](https://okthink.ai/privacy/).
