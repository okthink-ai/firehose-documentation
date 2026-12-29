---
title: "What you can do"
description: "Choose a practical Firehose workflow for understanding code, making changes, or reviewing work."
verified: "2026-12-29"
evidence: ["launch", "chat", "diff", "questions", "review", "connection", "tailnet-access", "layout", "wf-panel", "wf-generate", "gh-fix-my-problem", "pv-preview-tab", "rv-wycd-wf-beta", "guided-project", "embed-web", "throughput-beta", "v160-release-notes", "v163-sidebar", "v163-beta-switches"]
---

Choose a workflow that matches the result you want, then use the linked guide to complete it.

## Start a new app

Have an idea but no files yet? [Describe the app and review its destination](/guides/create-project/) before starting an unattended builder. This option was added in Firehose 1.6.0 and requires a configured project directory and an unattended-capable provider.

## Understand a project

Ask an agent to explain a function, trace a user action through the code, or identify the files involved in a feature. Give it a specific question and request file references so you can check the answer.

Try: “Find where the greeting text is created. Explain how whitespace is handled and show the relevant file.” Follow the [code walkthrough guide](/guides/explain-code/).

## Make a focused change

Start a session in the intended directory, describe the expected behavior, and ask for relevant checks. Use a new worktree when you want a separate directory and branch for the task: in **New session**, choose **New worktree** at the **Choose a workspace** step. See [Choose a workspace](/guides/workspaces/).

Try: “Make blank names display Hello, guest! Keep the existing behavior for nonblank names.” Follow [make and review a change](/guides/make-a-change/).

## Work in an application

[Prepare the project](/guides/prepare-project/) by checking setup and existing failures. Then [complete a browser task](/guides/project-workflow/) from reproducing a visible problem through inspecting a local commit. Adapt the same sequence to your app's commands and acceptance checks.

In Firehose 1.6.0 and later, you can also [ask for changes directly from your local web page](/guides/embedded-chat/).

## Clarify a task before starting

Select **tools** on the prompt bar above the message box, then **Ask me questions**, to have an agent inspect the project and prepare a questionnaire. Answer it in the **Ask me** tab at the top of the session, then send the answers to the session that should do the work. See [clarifying questions](/tools/questions/).

## Follow several sessions

Use the sidebar to move between projects and sessions. Read each conversation’s latest response and activity before deciding whether to answer, redirect, or review. [Coordinate several sessions](/guides/parallel-sessions/) explains how to divide work, respond to the right agent, and combine results.

## Review the result

Use the **Diff** tab at the top of a session to inspect changed files and commits, or [X-Ray](/tools/xray/) for a map of them. Check a web app in the [Preview](/tools/preview/) tab. Use the **Smart Review** tab for agent-generated findings, then investigate the findings and verify any fixes. A completed response alone does not establish that the code is correct.

## Fix a reported problem

Open the **GitHub Issues** panel to read, refine, or close issues, or start a session to fix one. To go from a plain problem description to a filed issue and a fix, use **Fix my problem**. See [Work from GitHub issues](/guides/github-issues/).

Own a GitHub organization? In Firehose 1.6.0 and later, turn on **Settings** → **Beta features** → **Show Team Throughput** to use the [Team Throughput beta](/tools/team-throughput/) and track weekly issue, review, and merge counts across its repositories.

## Repeat the same steps on every change

Turn a routine such as "review, fix findings, run checks, commit" into a workflow that Firehose runs for you. The fastest start is to [generate a workflow from your repository](/guides/generate-a-workflow/), then [run it and follow its progress](/guides/workflows/). Workflows is a beta feature; to turn it on, go to **Settings** > **Beta features** and turn on **Show Workflows**.

## Check in from another device

Turn on tailnet access to open Firehose from your phone or another computer over Tailscale. Only you can connect. Read progress and answer the agent from your phone using the [mobile web guide](/guides/mobile/).

Available models and provider options depend on your server’s configuration. Start with [the tools overview](/tools/overview/) to find the controls for each workflow.
