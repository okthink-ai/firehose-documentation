---
title: "Automate work with Workflows"
description: "Chain agent steps such as review, fix, check, and commit into one run that Firehose drives for you, and follow or control each run."
verified: "2026-12-29"
evidence: ["wf-panel", "wf-steps", "wf-run", "wf-run-controls", "wf-triggers", "rv-workflows-editor", "rv-workflows-run", "merged-workflow", "v160-workflows", "v160b-workflows", "v162-workflow-permissions", "v163-workflows"]
---

Use a workflow when you repeat the same sequence of agent work on every change. Examples: "review the branch, fix the findings, run the tests, commit", or "investigate this issue, implement a fix, open a pull request". A workflow is an ordered list of steps. When you run it, Firehose sends each step to an agent, waits for that step to finish, and moves on. You follow the run and step in only when it needs you.

:::note[Beta]
Workflows is a beta feature. Its screens and behavior may change in later releases.
:::

## Before you begin

- **Turn on Workflows.** Open **Settings**, select **Beta features**, and turn on **Show Workflows**. This adds a **Workflows** icon to the icon rail, and a **Run workflow…** action to session menus and GitHub issues. Turning it off later hides these, but runs that already started keep going.
- **Use a Git project.** Workflows belong to a project, and runs happen in a checkout of that project.
- **Have Claude Code or Codex available.** Steps that name an agent can use either one. Other providers can't be chosen for a workflow step.
- **For GitHub issue runs:** sign in to the GitHub CLI (`gh`) on your Firehose computer as someone who can read the repository's issues.

### Terms used on this page

- **Workflow** or **definition**: the saved list of steps. Each one is a file in your project's `.firehose/workflows/` folder.
- **Run**: one execution of a workflow, with its own progress and history.
- **Step** or **stage**: one item in the list, such as **Smart Review** or **Commit**.

## Find your way around Workflows

Select **Workflows** in the icon rail. The panel has:

- **Project**: chooses which project you're looking at. **All projects** shows every run but no definitions.
- **Runs**: the latest run for each worktree and workflow, with the state of every stage. Filter by workflow with **All workflows**.
- **Definitions**: the workflows saved in one checkout of the project. Choose the checkout under **Definitions checkout**. Each workflow has a menu with **Run…**, **Edit**, and **Delete**.

## Create a workflow

You have two choices. In **Definitions**, select **Create a new workflow**, then pick one:

- **Generate with an agent**: an agent inspects the checkout and drafts a workflow from its tools and checks. This is the fastest start for an existing project. Follow [Generate a workflow for your project](/guides/generate-a-workflow/).
- **Create manually**: open a blank workflow in the editor and add steps yourself. See the next section.

## Create or edit a workflow by hand

1. In **Definitions**, open the workflow's menu and select **Edit**, or choose **Create manually** when creating one.
2. Enter a name in **Workflow name**.
3. Select **Add a step** and choose a step type. Use **Move step up** and **Move step down** to reorder steps, and **Delete step** to remove one.
4. Fill in each step's fields, for example the **Prompt** for an **Agent prompt** step.
5. Save. Firehose refuses to save until the workflow has a name ("Name the workflow") and every enabled step is complete, and it names the step that needs attention, such as "Step 2: Choose a skill". To save a step unfinished, turn off **Run this step** on it.

For steps that do agent work, **Agent** chooses who does it:

- **The run's session, as it is**: the step uses whichever session the run already has.
- **Claude Code** or **Codex**, with a model, an effort level, and **No permission prompts**: Firehose starts that agent in the same checkout before the step, unless the session already matches. **No permission prompts** is checked from the start, so the agent runs commands without asking. Uncheck it if the agent should ask first.

In Firehose 1.6.3 and later, a step that names Claude Code or Codex can also have backup agents. Choose one under **Backup agent 1**, and another slot appears. A run moves to the next agent if the current one isn't installed, isn't signed in, or fails to start, or if Firehose can prove the prompt never reached it. An agent that got the prompt keeps the step, even if it fails later. The run shows which backup took over the step, and why.

### Let Firehose pick the newest Sol model

In Firehose 1.6.0 and later, a **Codex** step can use **Latest Sol** as its model instead of a fixed one. The step shows "Firehose selects a stable Sol from the installed Codex catalog when the run starts."

When a run starts, Firehose checks the Codex installed on this computer and picks the newest stable Sol model that is visible, not retired, and supports every effort level your **Latest Sol** steps use. That choice is saved for the whole run:

- Resuming the run, or rerunning a stage, keeps the same model. A new run checks again and may pick a newer one.
- While the run uses that session, you can't change the session's model or effort. Firehose refuses the change.
- If Codex stops offering the chosen model during the run, the step stops with **Needs you** instead of switching to another model. See [If something goes wrong](#if-something-goes-wrong).

**Latest Sol** is only for Codex steps.

Select **Start with a cleared context** on a step to clear the agent's conversation before that step, for example to review code with fresh eyes.

If someone else (or the generation agent) saves the same workflow while you're editing it, Firehose warns you and offers **Load their version**.

### Step types

| Step | What it does |
| --- | --- |
| **Agent prompt** | Sends a prompt to the agent and waits for its turn to finish. |
| **Run skill** | Runs an installed skill or command, with optional **Arguments**, and waits for it to finish. |
| **Smart Review** | Starts a [Smart Review](/tools/smart-review/) with a saved focus preset and waits for findings. |
| **Review more** | Runs another review pass on the branch's latest review, with fresh context. |
| **Simplification prompt** | Runs `/create-simplification-prompt`, then has the agent carry it out. |
| **Validate** | Runs the checks you select under **Checks, run one at a time**. These are fixed `pnpm` commands, such as `pnpm exec tsgo --noEmit`, `pnpm exec vitest run`, and `pnpm run lint`, so they suit projects that use pnpm and Vitest. Each Validate step also runs a native-module smoke test and `git diff --check` first. If you select a test check, Firehose adds the type check, lint, and the tests for the files you changed. If a check fails, the agent gets up to two tries to repair it. For other projects, ask an agent to run your own checks in an **Agent prompt** step. Validate needs a clean worktree and a `main` or `master` base. |
| **Wait for idle** | Waits until the agent is no longer working. |
| **Confirm** | Pauses the run and shows your **Message** until you choose **Continue**. |
| **Rebase** | Runs the agent's rebase action onto the base branch. |
| **Commit** | Runs the agent's commit action. |
| **Push** | Asks the agent to push the branch. |
| **Create or update PR** | Creates or updates the branch's pull request. Choose the behavior under **Pull request**. |
| **PR description prompt** | Runs `/create-pr-description-prompt`, then has the agent apply it. |
| **Wait for CI** | Waits for every applicable GitHub Actions check on the pushed commit. Failed, cancelled, or unfinished checks don't count as done. If the step is tied to a **Validate** step (see below), Firehose watches the checks itself and doesn't ask the agent to fix and push again. |
| **Your agent** | Sends a prompt to an agent you run yourself (currently a Mastra agent), using its **Server address**, **Agent ID**, and an optional **Token variable**. Its reply goes to the next prompt steps. |

The **Simplification prompt** and **PR description prompt** steps use slash commands that must be installed for the agent.

### Settings you can only set in the workflow file

In Firehose 1.6.0 and later, a few step settings can be added only by editing the workflow's file in `.firehose/workflows/`. The editor has no control to add them, and it keeps them when you save.

- **Review focus.** A **Smart Review** or **Review more** step can carry its own focus text (the `focus` setting, up to 2,000 characters) instead of a saved preset. When the file sets it, the editor shows a multiline **Review focus** box in place of the **Focus** list.
- **Require validation.** A **Push**, **Create or update PR**, or **Wait for CI** step can name an earlier **Validate** step (the `requireValidation` setting, set to that step's ID). The step then publishes only the commit that Validate checked:
  - **Push** pushes that commit and confirms it reached GitHub.
  - **Create or update PR** needs that commit on GitHub and only updates the pull request's title and description.
  - **Wait for CI** is handled by Firehose alone, without an agent. If CI needs a code change, rerun from the review or **Validate** stage.

  The named step must be an enabled **Validate** step earlier in the list. Otherwise Firehose won't save or start the workflow, and names the step, for example "Step 5: Choose an earlier enabled Validate step".

**Add a step** doesn't offer an **Integrate** step, but you may see one in a workflow file that came from elsewhere. Firehose can't run it, because it needs an add-on that Firehose does not include. A workflow with **Integrate** turned on can't be started.

## Run a workflow

You can start a run from several places:

- In **Definitions**, open a workflow's menu and select **Run…**.
- In the editor, select **Run…**.
- In a session's menu, or from **tools** above the message box, select **Run workflow…**.
- On a GitHub issue in the **GitHub Issues** panel, select **Run workflow…**. See [Work from GitHub issues](/guides/github-issues/).

The **Run workflow** dialog asks:

1. **Workflow**: which workflow to run. If the project has no workflow that can run, the dialog shows **New workflow** instead, which opens the editor.
2. **Where it runs**: when you start from a session, choose one:
   - **In this session**: the run uses the session you started it from, in that session's checkout and branch.
   - **In a new worktree**: Firehose creates a new worktree and starts an agent in it. The agent is the one named by the first agent step, or Claude Code if no step names one.

   When you start from anywhere else, such as **Definitions** or the editor, the run always goes to a new worktree. If no step needs a session, Firehose starts none.
3. **GitHub issue (optional)**: an issue number, such as `123`. Firehose reads the issue and passes it to the first prompt step.
4. **What should it work on? (optional)**: extra instructions. The first prompt step receives them along with the issue.
5. When you run from an issue, you can also select **Fix *project* issues with "*workflow*"** to make it that project's default workflow for fixing issues.

Select **Start run**.

**Expected result:** the run appears under **Runs** and begins its first stage.

A session or worktree can have only one open run at a time. Firehose also won't start a second open run of the same workflow on the same issue; it opens the existing run instead.

### When a run is about a GitHub issue

Before it starts, Firehose posts a comment on the issue, as the person `gh` is signed in as, saying the workflow is running there. Another teammate's Firehose that sees this comment won't start the same workflow on that issue. When the run ends, the comment is updated to say it completed or was cancelled. A **Merged** run counts as completed. If a run is gone but its comment remains, delete the comment to release the issue.

## Follow and control a run

Open a run from **Runs** to see each stage, its status, and timing such as **Elapsed**, **Working**, and **Waiting**. **What this run is about** shows the issue or request it was given.

| Run status | Meaning | Controls |
| --- | --- | --- |
| **Running** or **Waiting** | Firehose is working through the stages. | **Pause**, **Cancel run** |
| **Paused** at a **Confirm** step | The run is waiting for your go-ahead. | **Continue**, **Skip step**, **Cancel run** |
| **Paused** | You paused it. | **Resume**, **Skip step**, **Cancel run** |
| **Needs you** | A stage failed or stalled. The run says why. | **Retry** (or **Hand over to server** for a run started by an earlier Firehose version), **Skip step**, **Cancel run** |
| **Completed** or **Cancelled** | The run has ended. | None |
| **Merged** | Added in Firehose 1.6.0. Firehose matched a merged pull request to the exact revision this run worked on. | Select **Merged via #…** to inspect the pull request. |

Firehose counts a **Merged** run as finished successfully, just like **Completed**. A [trigger](#start-runs-automatically) treats the work as already done and won't start the same workflow again on that GitHub issue.

To find merges, Firehose checks each repository's 100 most recently merged pull requests. If the pull request for a run merged before those 100, the run may not change to **Merged**. Open the pull request on GitHub to confirm it merged.

A stage shows **Not started**, **Running**, **Waiting**, **Done**, **Skipped**, or **Needs you**.

A step that shows no relevant activity for 10 minutes stops with **Needs you**. Firehose never repeats a step on its own if it can't tell whether the agent received it. Check the session first, then choose **Retry** or **Skip step**.

### Run to or rerun a stage

In **Runs**, you can select a stage of a run that is **Paused** or **Needs you** to continue the run up to that stage and then pause. Selecting an earlier stage reruns from there: Firehose asks you to confirm, lists the stages it will reset to **Not started**, and asks again before repeating a stage that already published something, such as a push.

### Cancel a run

Select **Cancel run**, then confirm with **Cancel run** (or keep it with **Keep running**). The step in progress returns to **Not started**. Pausing or cancelling also stops the checks a **Validate** step is running, and **Resume** starts them again. Cancelling doesn't undo commits or pushes that earlier steps already made.

## Start runs automatically

A run can also start without you: on a schedule, when something happens on GitHub (an issue is opened or labeled, a pull request is opened, checks fail, or someone comments `/firehose run <workflow>`), or from a signed webhook. These are called **triggers**.

Triggers are set up through the Firehose API; there is no screen for them in the app yet. Triggers stay on the computer where you create them and aren’t shared through Git. See [Start runs automatically with a trigger](/guides/automate-firehose/#start-runs-automatically-with-a-trigger).

## Limits

- Runs and triggers are stored on each Firehose computer. Workflow definitions are shared only when you commit them.
- Workflow steps can use only Claude Code or Codex agents.
- Workflow definitions can have at most 40 steps.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| No **Workflows** icon | Turn on **Show Workflows** under **Settings** > **Beta features**. |
| **Choose a project** in Definitions | Choose a single project under **Project**; **All projects** has no definitions. |
| A run won't start because the session is busy | Another open run already uses that session or worktree. Finish or cancel it, or run in a new worktree. |
| A step names an agent this computer can't start | A teammate's workflow may name a provider or model you don't have. Edit the step's **Agent**, add a **Backup agent**, or install that provider. |
| "Another Firehose server on this computer is driving this repository's workflows (…)" | A second Firehose on the same computer has this project's runs, so you can't start or resume one here. The message names that server and says what to do. **Pause** and **Cancel run** still work here. |
| **Needs you** after a failure | Read the run's message, fix the cause in the session, then select **Retry**, or **Skip step**. |
| A file in `.firehose/workflows/` is listed with an error | The file is invalid. Fix or remove it; Firehose names the reason. |
| "Installed Codex offers no stable Sol with the requested effort settings (…)" | No installed Sol model supports every effort level your **Latest Sol** steps use. Update Codex, or change those steps' effort. |
| "Cannot verify the installed Codex model catalog. Check Codex installation and catalog access, then try again." | Firehose couldn't read the list of models Codex offers, so it can't pick for **Latest Sol**. Check that Codex is installed and signed in, then try again. |
| "This run selected *model*, but installed Codex no longer offers it…" | The model this run picked for **Latest Sol** is gone or retired. Restore access to it and select **Retry**, or cancel and start a new run so Firehose picks again. |
| "Publication requires current validation evidence. Restart at the required Validate step." | The step requires a **Validate** step, and the code changed since it passed, or it hasn't passed in this run. In **Runs**, select that **Validate** stage to rerun from there. |
| "The validated commit is not confirmed on origin. Restart at Push." | The validated commit isn't on GitHub, or the branch moved. In **Runs**, select the **Push** stage to rerun from there. |

## Continue

- [Generate a workflow for your project](/guides/generate-a-workflow/)
- [Work from GitHub issues](/guides/github-issues/)
- [Use Smart Review](/tools/smart-review/)
