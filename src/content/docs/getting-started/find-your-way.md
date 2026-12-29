---
title: "Find your way around Firehose"
description: "Learn where the sidebar, New session, Settings, workspace tabs, prompt bar, and message box are, on desktop and on a phone."
verified: "2026-12-29"
evidence: ["layout", "fix-paused-sessions", "fix-mobile-switcher", "fix-welcome", "fix-feedback", "fix-host-monitor", "fix-settings-connection", "fix-chat-stop", "guided-project", "v160-release-notes", "v163-sidebar", "v163-composer-start", "v163-welcome", "v163-settings", "v163-phone-search", "v163-host-monitor", "v163-default-session"]
---

Learn where Firehose keeps its controls, so you can follow any guide on this site. Every guide names a control and where it is; this page shows how those places fit together.

This page describes Firehose 1.6.3.

## The layout on a computer

The Firehose window has four areas, from left to right and top to bottom:

| Area | Where it is | What you use it for |
| --- | --- | --- |
| **Icon rail** | The narrow strip of icons on the far left edge | Switch the sidebar between panels. The speech-bubble icon at the top shows **Sessions**. At the bottom are **Welcome** (the waving hand), **Changelog**, and **Settings** (the gear). |
| **Sessions sidebar** | Beside the icon rail, headed **Firehose** | Start a session with **New session** and see your running sessions. |
| **Workspace tabs** | A row across the top of the selected session | Open **Terminal**, **Diff**, **Smart Review**, **Ask me**, and other tools. The **Chat** toggle sits at the right end of this row. |
| **Prompt bar and message box** | The bottom of the selected session | The message box is where you type to the agent. The prompt bar above it has **tools** and, when there is something to commit, **commit**. Below the box are the project, pull request number, and branch. |

A status bar runs along the very bottom of the window. On the right, it shows how busy the Firehose computer is: **CPU** and **RAM** as a percentage used, and **Disk** as a percentage free.

<figure class="product-capture">
  <a href="/images/ui/layout-desktop.png"><img src="/images/ui/layout-desktop.png" width="1440" height="900" loading="lazy" alt="Firehose on a computer with the Sessions sidebar folded away. The icon rail is on the far left, with Welcome, Changelog, and Settings icons at the bottom. Workspace tabs run across the top, with Chat at the right end. The conversation is in the middle, with tools and the message box at the bottom, and the project and branch below them."></a>
  <figcaption>The Firehose window: icon rail, workspace tabs, conversation, and message box. The <strong>Sessions</strong> sidebar is folded away here; select the speech-bubble icon to fold or open it. Select the image to open it full size. Sample project and messages.</figcaption>
</figure>

## The Welcome window

The first time you open Firehose, the **Welcome to Firehose** window appears. Once you finish it, it doesn't open again for that Firehose computer, even on another device. Choose a theme for the workspace, then select **OK**. **Apply** tries the theme without closing the window.

To see it again, select **Welcome**, the waving-hand icon near the bottom of the icon rail. You can also change the theme later in **Settings** under **Theme**.

## What the sidebar shows

At the top of the sidebar are **New session**, **Fix my problem**, and **Submit Firehose Feedback** (see [Send feedback about Firehose](/feedback/#send-feedback-about-firehose)). Farther down:

<figure class="product-capture">
  <img src="/images/ui/sidebar-new-session.png" width="320" height="140" loading="lazy" alt="The top of the Sessions sidebar, headed Firehose, with New session, Fix my problem, and Submit Firehose Feedback below each other.">
  <figcaption>The top of the <strong>Sessions</strong> sidebar on a computer.</figcaption>
</figure>

- **Search sessions**, the search icon, grows into a search field.
- **Group by project** and **Sort by activity** change the order of the list.
- **Waiting for you** lists Claude Code sessions that need your answer, when there are any.
- **Pinned** holds what you pinned. To pin a session, open its **⋮** (**Session options**) menu and select **Pin to top**.
- The other sessions follow, under **Projects** or **Recent** when something is pinned above them.

Each session row has two lines: the agent's icon and the title, then the pull request number, project, and branch. Under a project header, the project name is left out. While a session works or waits for you, the second line says so, for example **Needs approval** or **Stopping...**. An idle session shows no status.

## Where sessions go when they stop running

The **Sessions** sidebar lists only sessions that are running. A session that ended without you closing it, for example because the computer restarted or the agent crashed, is *paused*: it leaves the list, but Firehose keeps its conversation. See [Return to a paused session](/guides/return-to-work/#return-to-a-paused-session).

## Start a session

Select **New session** at the top of the **Sessions** sidebar.

The **New agent session** dialog walks through three steps:

1. **Pick a project.** Choose a project, then select **Next: Choose a workspace**. For an empty project, select **New git project** below the list. In Firehose 1.6.0 and later, **Create new project from a description** appears at the top of the list so you can [have an unattended agent build the first version](/guides/create-project/).
2. **Choose a workspace.** Choose **Current checkout**, **New worktree**, or **Existing branch**. See [Choose a workspace](/guides/workspaces/).
3. **Choose an agent.** Choose a provider and model, check permissions, and select **Start session**.

## Open Settings

Select the gear icon labeled **Settings** at the bottom of the icon rail. Settings opens as a full page with eight sections: **General**, **Theme**, **Account**, **Connection**, **Agents**, **Voice & sounds**, **Beta features**, and **Debugging**. Select a section in the Settings index to jump to it. See [Projects, agents, and settings](/reference/settings/) for what each section does.

## Work in a session

Select a session in the **Sessions** sidebar to open it.

- **Talk to the agent.** Type in the message box at the bottom, which shows `Type / for commands...` when empty. Press Enter or select the round arrow button at its right to send.
- **Check where it runs.** Below the message box are the session's project and branch. Select the branch to refresh Git status. For the full path, open **More actions** (the **⋮** at the right end of the workspace tabs), then **Session details**, and read **Directory**.
- **Use tools.** Select **tools** on the prompt bar for actions such as **Ask me questions**, and on a feature branch **Smart review** and **Make PR**. The **commit** button appears beside it when there are uncommitted changes.
- **Attach a file.** Select the **+** at the left of the message box's lower row.
- **Check context use.** The **NN% context** button below the message box shows how much of the agent's context window is used, with **Compact** and **Clear**.
- **Stop the agent.** While it works, press Escape in the message box, or select the **Stop (interrupt)** button beside the activity indicator above the message box.
- **Close the session.** In the **Sessions** sidebar, select the session row's **⋮** (**Session options**), then **Close**.

<figure class="product-capture">
  <img src="/images/ui/session-composer.png" width="760" height="220" loading="lazy" alt="The bottom of a session. The tools button is above the message box on the right. The message box shows the placeholder Type / for commands..., with a plus button at the bottom left and an arrow send button at the bottom right. Below the box are the project icon and the branch main on the left, and the model name and 9% context on the right.">
  <figcaption>The prompt bar, message box, and <strong>NN% context</strong> button. Sample session.</figcaption>
</figure>

On a computer, a session is always open: if you haven't selected one, Firehose opens the first one in the sidebar.

## The layout on a phone

On a phone, Firehose shows one screen at a time:

- **The session list** is the first screen. The icon rail, including **Settings**, appears only here.
- **A session** fills the screen when you select it. The workspace tabs start with **Chat** and scroll sideways. Select the back arrow in the session header to return to the list.
- **To switch sessions**, tap the project and branch in the session header. The **Search sessions** sheet opens, with **Sessions** and **Projects** tabs.
- **The session header's ⋮ menu** has **Interrupt** and **Session details**.

<figure class="product-capture">
  <img src="/images/ui/mobile-session.png" width="390" height="844" loading="lazy" alt="Firehose on a phone showing one session. The header has a back arrow, the project and branch, and a three-dot menu. Tabs below it start with Chat. The message box is at the bottom, with the branch and model below it.">
  <figcaption>A session on a phone: back arrow and <strong>⋮</strong> menu in the header, tabs starting with <strong>Chat</strong>. Sample project and messages.</figcaption>
</figure>

See [Use Firehose on mobile web](/guides/mobile/) for a full walkthrough.
