---
title: "Find the right tool"
description: "Choose a Firehose control by the result you want, from starting a session to reviewing changes."
verified: "2026-12-29"
evidence: ["launch", "chat", "diff", "questions", "review", "review-actions", "review-scope", "terminal", "attachments", "commit-action", "layout", "wf-panel", "wf-generate", "gh-issues-panel", "pv-preview-tab", "pv-simulator-setting", "ins-xray-tab", "ins-timeline-tab", "ins-context-tab", "vf-file-viewer", "vf-voice-settings", "ops-quick-open", "auto-agent-skill-settings", "rv-tools-wf-beta", "guided-project", "embed-web", "throughput-beta", "team-chat-mobile", "v160-release-notes", "v162-timeline-window", "v162-auto-prompt", "v163-tools-menu"]
---

Find the control you need for your next step. Firehose’s controls organize the work; the commands your agent can run also depend on its provider and permissions.

## New session: start work

**You provide:** a project, workspace, provider, model, and permission choices. **You get:** a session in the selected directory on your server.

Have a configured provider and a project ready. [Start your first session](/getting-started/first-session/) or [choose a workspace](/guides/workspaces/) for a separate task.

In Firehose 1.6.0 and later, if you have an idea for a new app, [create a project from a description](/guides/create-project/) (requires a configured project directory and an unattended-capable provider).

## Chat: give direction

**You provide:** a task, a follow-up, or an answer. **You get:** the agent’s response and activity.

Check the selected project and branch before sending. [Use Chat](/tools/chat/) to follow the work and understand delivery notices.

In Firehose 1.6.0 and later, you can also [bring Chat into your local web page](/guides/embedded-chat/) to request changes while trying the app.

## Questions: clarify a decision

**You provide:** a topic through **tools → Ask me questions** on the prompt bar, an interview depth, and your answers in the **Ask me** tab. **You get:** a combined answer message for the selected session in that worktree.

Use a session where Chat input is available and check for an unfinished questionnaire first. [Answer clarifying questions](/tools/questions/).

## Diff: inspect what changed

**You choose:** a comparison and a file. **You get:** changed lines, file contents, or commit details.

Select the **Diff** tab at the top of a session associated with a Git repository. [Review with Diff](/tools/diff/) to distinguish working edits from branch commits.

## Smart Review: investigate and act

**You provide:** branch changes, optional focus areas, and decisions on findings. **You get:** an assessment and follow-up work after you dispatch your choices with **Act**.

Start one from **tools → Smart review** on the prompt bar, and read it in the **Smart Review** tab. It needs committed branch changes, an available agent, and a usable review base such as `origin/main`. For the standalone greeting sample, use Diff and its checks. [Use Smart Review](/tools/smart-review/), then [finish the task](/guides/finish-a-task/).

## Terminal: run an independent check

**You provide:** a server directory and a command. **You get:** live command output in a server shell, in the **Terminal** tab at the top of a session. [Run a terminal check](/tools/terminal/) and distinguish a separate shell from the agent's live terminal.

## Attachments: supply concrete evidence

**You provide:** a file or screenshot and a request explaining its relevance. **You get:** a staged copy available to the selected agent. [Attach evidence](/tools/attachments/) and check upload, delivery, and the response separately.

## Commit: record reviewed work

The prompt bar's **commit** button, shown when the branch has uncommitted changes, opens a list grouped as **Staged**, **Unstaged**, and **Untracked**. Selecting **Commit** requests agent work; the list is not a per-file selection interface. For mixed edits, give explicit scope in Chat and verify the resulting commit. Follow [the local commit walkthrough](/guides/project-workflow/#4-request-and-inspect-a-local-commit).

The **tools** button on the prompt bar has **Make PR** when your branch has no pull request. It asks the agent to commit, push, and open one. **Rebase** appears there when the branch is behind its base.

## Preview: check your app in Firehose

**You provide:** the address of a dev server running on the Firehose computer. **You get:** the running app in the **Preview** tab, from any device. [Preview your app](/tools/preview/). To watch an iOS app instead, use the beta [Simulator](/tools/simulator/) tab on a Mac server.

## X-Ray, Timeline, and Context: understand the session

- **[X-Ray](/tools/xray/)** maps the branch's changed files and suggests a reading order.
- **[Timeline](/tools/timeline/)** lists the messages you sent that are loaded in Chat, so you can jump back to them.
- **[Context](/tools/context/)** shows what fills a Claude Code session's context window.

## Files and voice: read, annotate, and talk

[Open and annotate files](/tools/files/) to point an agent at exact sentences. [Use your voice](/tools/voice/) to dictate, hear replies, or call an agent. [Quick Open and keyboard shortcuts](/reference/keyboard-and-navigation/) help you move around faster.

## GitHub Issues: start from a reported problem

**You provide:** a GitHub issue, or a plain description of a problem. **You get:** a refined issue, a session working on it, or a full **Fix my problem** run that files an issue and hands it to an agent. [Work from GitHub issues](/guides/github-issues/).

## Workflows: repeat a sequence of steps

**You provide:** a workflow, which you can [generate from your repository](/guides/generate-a-workflow/) with an agent, and a session, worktree, or issue to run it on. **You get:** a run that Firehose drives step by step, pausing when it needs you. Workflows is a beta feature; turn it on under **Settings** > **Beta features** > **Show Workflows**. [Automate work with Workflows](/guides/workflows/).

## Team Throughput and automation

In Firehose 1.6.0 and later, GitHub organization owners can turn on **Show Team Throughput** in **Settings** → **Beta features** to follow issues, reviews, and merges in [Team Throughput](/tools/team-throughput/).

To send the same prompt to a session on a schedule, use [Auto prompt](/tools/auto-prompt/).

To let agents or scripts operate Firehose for you, [install the Firehose Agent skill or use the API](/guides/automate-firehose/).
