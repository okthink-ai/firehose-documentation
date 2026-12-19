---
title: "Work from GitHub issues"
description: "Browse, refine, close, and fix a project's GitHub issues, or turn a problem report into an issue and a fix."
verified: "2026-12-18"
evidence: ["gh-github-access", "gh-issues-panel", "gh-issue-refinement", "gh-issue-sessions", "gh-fix-my-problem", "gh-investigate", "rv-ghissues-filing", "merged-workflow", "v160-release-notes", "v160b-github-issues"]
---

Read a project's GitHub issues inside Firehose, ask an agent to sharpen one, and start work on it. You can also describe a problem in plain words and let Firehose investigate it, file an issue, and hand the fix to an agent.

This guide covers the **Issues** panel, issue refinement, **Fix my problem**, and **Investigate…**. Closing and reopening issues, refinement conversations, **Fix my problem**, and **Investigate…** arrived in Firehose 1.5.0.

## Before you begin

Firehose reaches GitHub through the GitHub CLI, `gh`, on the machine that runs the Firehose server, using whichever account `gh` is signed in to. Make sure that:

- `gh` is installed on the server machine and signed in to an account that can read the repository. To close, reopen, or file issues, that account also needs permission to change issues.
- The project is a Git repository whose `origin` remote points to GitHub, such as `https://github.com/<owner>/<repo>.git`.
- You have [started a session](/getting-started/first-session/) in that project. The **Issues** panel lists projects from your sessions.

To check the sign-in, open the [**Terminal** tab](/tools/terminal/) in a session on that machine and run:

```sh
gh auth status
```

If it says you are not logged in, run `gh auth login` and follow its prompts.

## Open the Issues panel

1. On the icon rail at the far left, select **GitHub Issues** (the bug icon). When the sidebar is narrow, open its **Menu** (**⋮**) and choose **Issues**.
2. If you have sessions in more than one project, choose the project from the menu at the top of the panel. It starts on the project of the session you are viewing.

**Expected result:** the panel lists up to 100 open issues for that project. Each row shows the issue number, title, author, up to two labels, and a **PR #** badge when a pull request is linked. **Working** or **Starting...** means a session is already on that issue.

## Find an issue

- Type in **Filter or #42...** to narrow the list by title or number. Type `#` and a number, such as `#42`, to open that issue directly, even if it is not in the loaded list.
- Use the state menu to show **Open**, **Closed**, or **All** issues.
- Use **All reporters** to show issues from one author.
- Press Escape in the filter field to close the panel.

Select an issue to open it. The detail view shows its state, labels, assignees, linked pull request, and full description. Select **Open on GitHub** to see it on github.com.

## Close or reopen an issue

1. Open the issue.
2. Select **Close issue**. On a closed issue, the button reads **Reopen issue**.

**Expected result:** the button shows **Closing issue…** or **Reopening issue…**, then the issue's state changes. With the state menu set to **Open**, a closed issue leaves the list.

## Improve an issue with an agent

An *issue refinement* asks an agent to check an issue against your code and suggest a clearer, testable version. The agent does not change code or edit the issue on GitHub. You copy any improvements yourself.

1. Open the issue and select **Improve issue**.
2. Under **Focus**, choose one:
   - **General** checks the issue's claims and proposes a better title, body, acceptance criteria, and validation notes.
   - **Requirements** looks for missing or unclear requirements, edge cases, and decisions.
   - **Acceptance** tightens the issue into testable outcomes.
   - **Custom** lets you write your own request in **Prompt**, for example: `Check whether the README already documents this option.`
3. Choose a provider and model, then select **Run prompt**.

**Expected result:** a status line under the buttons reads **Starting refinement conversation…**, then **Refinement agent is working.**, then **Refinement conversation is ready.** On a wide screen, the conversation opens beside the issue, under the heading **Issue #42 refinement** (with your issue's number).

The conversation stays attached to the issue. Ask follow-up questions in its message box. Later, select **Open conversation** on the issue to return to it. Select **Back to issue** or **Close refinement conversation**, or press Escape, to hide the conversation.

## Start a session to fix an issue

1. Open the issue and select **Create session to fix**.
2. In **Create issue session**, choose a provider and model and check its permission setting. See [agent permissions](/reference/agent-permissions/).
3. Select **Create session**.

**Expected result:** Firehose creates a new [worktree](/guides/workspaces/), a separate working folder on its own branch, and starts the agent there with instructions to fix the issue. While the session starts, the issue's button reads **Creating…** (added in Firehose 1.6.0). It changes to **View session** while the agent works.

If you turned on **Show Workflows** in **Settings** > **Beta features**, an issue also offers **Run workflow…**, and **Fix with** followed by a workflow name when the project has one chosen for issues. See [Workflows](/guides/workflows/).

## Report a problem with Fix my problem

**Fix my problem** takes a problem description and carries it through one durable run. A *durable run* is saved on the server, so you can close the dialog and follow it later. The run goes through these steps:

1. An *investigator* agent tries to reproduce and understand the problem.
2. If it confirms the problem, Firehose files a GitHub issue with its evidence. It posts the investigator's title and description as a new issue with `gh issue create`, under the account the GitHub CLI is signed in to. Firehose does not ask you to review the issue first, and it adds no labels.
3. An *implementer* agent starts from that issue in a new worktree.
4. Optionally, a workflow follows the implementer's work.

Nothing merges automatically.

### Start a report

1. In the **Sessions** sidebar, select **Fix my problem**, the button beside **New session** (**+**).
2. In **What is going wrong?**, describe what you expected and what happened. For example:

   ```text
   On the settings page, saving an empty display name shows "Saved",
   but the old name comes back after a reload. Expected an error message.
   ```

3. Optionally, select **Add screenshots**, or paste an image into the description.
4. Check **Project baseline**. By default, the investigator works from `origin/main` (or your project's default branch). Select **Use another checkout** only when the problem exists on one branch. **Use origin/main** returns to the default.
5. Under **Investigate the issue with**, choose a provider and model. The list doesn't include Claude Code; choose another provider, such as Codex.
6. Under **Hand off the fix to**, choose the implementer's provider, model, and permission setting.
7. Under **Workflow (optional)**, choose **No workflow · implementation agent starts from the issue**, or a workflow. A workflow marked **· recommended** is suggested. The list only shows workflows committed on the base branch; if there are none, **Create workflow** opens the workflow editor.
8. Select **Start investigation**. If it is unavailable, hover over it to see why, for example **Describe the problem before starting.**

**Expected result:** the dialog shows each step's progress, and the run appears at the top of the **Issues** panel with its status, such as **Investigating**. You can close the dialog; the run continues.

If a saved report's investigator never started, the run shows **Start investigator**. Select it to begin.

### Follow the run

Select the run in the **Issues** panel to see **Problem report** and **Investigation progress**. Each step shows a state such as **In progress**, **Completed**, or **Needs attention**, with links such as **Open investigation session**, **Open #42**, **Open implementation agent**, **Open workflow run**, and **Open PR #43**.

Once the issue is filed, the run appears under that issue as **Fix my problem**.

If the investigator finds that the problem does not happen on the base branch, the run shows **Belongs to this checkout** and no issue is filed.

## Investigate with fixed settings

**Investigate…** is a shortcut for **Fix my problem** with preset choices. You only describe the problem.

- A Codex investigator inspects the project read-only.
- A Codex implementer then works without asking for approval. It can edit files and run commands unattended.
- Firehose's built-in **Quality** workflow follows the implementer's work.

You need Codex available on the server, and a session in a Git repository.

1. Open **Investigate…** from any of these places:
   - the session's **⋮** menu in the sidebar
   - **Project menu** (**⋮**) on a project header in the sidebar
   - **tools** on the prompt bar above the message box
2. In **Investigate** followed by your project's name, describe what happened and what should change.
3. Read the **Runs without asking for approval** notice, then select **Start investigation**.

**Expected result:** the dialog switches to the run's progress. Select **View recent investigations** later to see earlier runs for that checkout. Sending the same request while an earlier one is still open joins that run instead of starting another.

## Check the result

- For a filed issue, select **Open #** followed by the issue number, and confirm the issue on GitHub describes the problem you reported. Firehose posted it without asking you first, so edit or close it on GitHub if it is wrong.
- For a fix, open the implementer's session or the pull request and review the changes with [Diff](/tools/diff/) or [Smart Review](/tools/smart-review/). Run the project's checks before you merge.

In Firehose 1.6.0 and later, if you started the work with a workflow, open **Runs**: when **Merged via #…** appears, follow the link to inspect the merged pull request. Check your release or deployment separately to confirm whether users have those changes yet.

## If something goes wrong

- **Unable to load open issues.**, **Unable to load closed issues.**, or **Unable to load issues across all states.**, depending on the filter, followed by an error: check that `gh auth status` succeeds on the server and that the project's `origin` remote is on GitHub. A message like `Could not parse owner/repo from remote URL` means the remote is not a GitHub repository.
- **Sign in to GitHub CLI on the Firehose server and try again.**: run `gh auth login` on the server machine.
- **GitHub denied permission to access or update this issue.**: the signed-in GitHub account cannot change issues in that repository. Ask the repository owner for access.
- **No projects found — start a Claude or Codex session first**: start a session in the project, then reopen the panel.
- **Refinement launch failed. Retry when ready.** or **Refinement conversation stopped.**: select **Retry improvement**.
- **Session created, but kickoff delivery failed.**: select **Retry kickoff** on the issue.
- A **Fix my problem** step shows **Needs attention**: read the error under the run, fix the cause, then select **Retry from the step that failed**.
- If a report's investigator never started, closing the dialog asks **Discard this report?** Select **Discard report** to remove it and its screenshots, or **Keep open**.

## Continue

- [Automate work with Workflows](/guides/workflows/)
- [Generate a workflow for your project](/guides/generate-a-workflow/)
- [Choose a workspace](/guides/workspaces/)
- [Finish a task](/guides/finish-a-task/)
