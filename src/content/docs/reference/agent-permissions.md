---
title: "Choose agent permissions"
description: "Understand the permission controls for Claude, Codex, Antigravity, Grok, Kiro, OpenCode, and Pi before starting a session."
verified: "2026-12-29"
evidence: ["cfg-provider-launch", "cfg-provider-permissions", "approval-flow", "layout", "rv-permissions-default", "v162-codex-permissions", "v163-reference-permission-card", "v163-reference-new-session", "v163-reference-pi-permissions"]
---

Decide what a new agent session may do before you start it. Permissions affect file changes and commands; they are separate from which model you choose. See [data and access](/reference/data-and-access/) for where task material is used and what cleanup actions affect.

## Before you begin

Select **New session** at the top of the sidebar, pick a project and workspace, and at **Choose an agent**, select your provider and model. For every provider that offers an unrestricted mode, the setting starts turned on when Firehose loads. After that, the wizard usually keeps your last choice until you reload the page, and starting a session from an existing worktree turns it back on. Check its current value each time you launch.

Your provider must already be usable on the server. Seeing its name in Firehose does not install it, authenticate your account, or grant model access.

## Claude

`--dangerously-skip-permissions` passes Claude’s permission-bypass option when enabled. Turning it off launches without that option and leaves approval behavior to Claude’s normal configuration.

Do not assume turning it off makes every operation require approval. The provider’s configuration also matters.

## Codex

<figure class="product-capture">
  <picture>
    <source media="(max-width: 40rem)" srcset="/images/codex-launch-mobile.png" width="332" height="474">
    <img src="/images/codex-launch-desktop.png" width="646" height="338" loading="lazy" alt="Codex selected in the launch panel. Model and reasoning effort choices appear above the checked Full Auto checkbox.">
  </picture>
  <figcaption>Check Full Auto at the bottom of the provider controls before starting. This capture shows it enabled. Model choices vary by installation.</figcaption>
</figure>

| Full Auto | What Firehose requests |
| --- | --- |
| Enabled | Commands can run without approval requests and without the provider’s workspace restrictions. The agent may access files beyond the selected project, subject to the server account’s permissions. |
| Disabled | The provider limits file writes to its allowed workspace area. Its **on-request** policy lets it ask for permission when needed; this is not a prompt before every command. Firehose also requests network access to be disabled for the turn. |

The **workspace sandbox** is the provider’s set of restrictions on where commands can write and what they can access. Network restrictions can matter for tasks such as downloading dependencies; read the actual provider message rather than assuming every failure is a permission problem.

### Change it during a session

You can change a Codex session without starting a new one:

1. Open **More actions** (the **⋮** at the right end of the workspace tabs), or the session row's **⋮** in the **Sessions** sidebar.
2. Select **Enable Full Auto** or **Require Approvals**. The menu shows the one that isn't active.

**Expected result:** a notice such as **Approval mode enabled for future turns.** The change starts with the next turn, so it doesn't stop what Codex is doing now. If Codex is waiting for an approval, answer that first.

These controls change the provider’s permissions, not the operating system permissions of the account running it. A prompt asking for a read-only explanation does not itself switch the sandbox or approval policy.

## Antigravity

Antigravity has one control, **Full Auto**.

| Full Auto | What Firehose requests |
| --- | --- |
| Enabled | Firehose starts Antigravity with its permission-bypass option, so tools run without asking. |
| Disabled | Antigravity follows its own configured permission policy. Firehose can’t show Antigravity’s approval prompts, so a tool that would need your interactive approval is refused by Antigravity instead. |

If a task stalls because Antigravity refused a tool, read its message in Chat. Then decide whether to restart the session with **Full Auto** on, or change the task so it doesn’t need that tool.

## Grok

Grok (listed as **Grok Build**) shows **Full Auto**.

| Full Auto | What Firehose requests |
| --- | --- |
| Enabled | Firehose starts Grok with its always-approve option. If Grok still asks, Firehose answers with Grok’s own "allow" option. |
| Disabled | Each permission request appears as an approval card showing every option Grok offers. |

## Kiro

Kiro (listed as **Kiro CLI**) calls its control **Trust all tools**. Kiro’s launch controls appear above its model list, so you can see this checkbox before selecting **Start session**.

| Trust all tools | What Firehose requests |
| --- | --- |
| Enabled | Firehose starts Kiro with its trust-all-tools option for this session only. It doesn’t change Kiro’s saved trust settings. |
| Disabled | Kiro asks before tool actions. Approval cards offer Kiro’s one-time choices; Firehose hides choices that would grant lasting consent. |

**Trust all tools** and Kiro’s **Reasoning effort** apply when the session starts. You can’t change them from Chat later.

## OpenCode

OpenCode has no unrestricted mode in Firehose. Instead of a checkbox, the launch panel says **OpenCode asks before tool actions.** Every permission request appears as an approval card showing the options OpenCode offers. Firehose never approves an OpenCode request for you.

If you stop an OpenCode turn while an approval card is waiting, Firehose declines the waiting requests.

## Pi

**Pi acts without asking**, unless you set up Pi itself to ask, for example with a Pi extension. Firehose doesn’t change that. In Firehose 1.6.3 and later, the launch controls say so. Earlier versions show a **Full Auto** checkbox for **Pi Agent**, which has no effect, whether it’s checked or not. Before you use Pi for a task that depends on approvals, ask the person who set up Pi how it’s configured.

## Respond to an approval request

Approval is a separate decision from answering a question about what to build. Approval cards appear directly above the message box. Read the requested action, target files or directory, reason, and the scope of each offered response before selecting it.

### Codex example

A command approval card can be titled **Approve command execution**. It can show **Command**, **Directory**, and **Reason**. For a provider request offering these choices:

| Response | Meaning |
| --- | --- |
| **Accept** | Allow this request once |
| **Accept For Session** | Allow matching requests for the rest of this session |
| **Decline** | Reject this request |

These options come from the provider; not every request offers all three. A generic approval card can instead offer **Approve** and **Deny**. Read the actual option descriptions.

Suppose a request asks to run a command in a directory outside your intended project. Choose the rejection option if that scope is wrong, then explain the correct directory in Chat. If the command and scope match your task and you want to allow only this request, choose the one-time option when offered. Selecting a button sends the decision immediately.

After a successful submission, the pending card is removed. Check the next response or command result: accepting a request permits an attempt; it does not establish that the command succeeded. If **Failed to submit approval decision** appears, the submission failed and the card remains available. Check the connection and the current request before trying again.

This example explains the implemented card and request contract; it is not a recorded live command execution.

### Claude example

In Firehose 1.6.3 and later, a **Permission requested** card shows the whole command, file change, or web address that Claude wants to use, followed by the reason when Claude Code gives one. A long command or change opens at its end, and a line such as `↑ 12 more lines` tells you how much is above. Scroll up and read it before you answer.

Some requests are blocked by Claude Code itself when nobody answers in time. The card then counts down, for example `Blocks in 1:30`.

Each option is marked **One-time** or **Persists this session**. Selecting an available option submits it immediately. If an explanation field is available, you can type your response there and select **Submit**.

If the card says part of the request is missing, or `Firehose can’t tell what this is for`, select **Open Claude Code** and read it there before you answer.

If the card says the permission can only be answered in the terminal, select **Open Claude Code** and answer the current prompt there. Do not look for an invented universal Allow button. Check the response afterward before repeating your decision.

## Check your choice

Before **Start session**, confirm the project, workspace, provider, model, and permission controls. Start with a small task whose results you can inspect. Use a disposable practice project when learning unfamiliar provider settings.

If the provider asks for approval during work, read the requested action and its scope before answering. For questions about the task itself, respond in [Chat](/tools/chat/) or [Questions](/tools/questions/).
