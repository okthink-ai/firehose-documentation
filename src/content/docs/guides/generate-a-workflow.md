---
title: "Generate a workflow for your project"
description: "Have an agent inspect your repository and draft a workflow that uses your project's own tools and checks, then review, revise, and share it."
verified: "2026-12-29"
evidence: ["wf-generate", "wf-generate-rules", "wf-panel", "rv-genwf-revise", "rv-genwf-validate", "v163-generate"]
---

Ask an agent to read your project and write a workflow for it. The agent looks at your repository's instructions, scripts, CI configuration, and contribution conventions, then writes one workflow definition: an ordered list of steps such as Smart Review, fixing what the review found, running checks, and committing. When it finishes, you review the steps, change anything you disagree with, and run it.

Generating is the quickest way to get a workflow that fits a project you already have. To learn what workflows are and how runs work, start with [Automate work with Workflows](/guides/workflows/).

:::note[Beta]
Workflows is a beta feature. Its screens and behavior may change in later releases.
:::

## Before you begin

- **Turn on Workflows.** Open **Settings**, select **Beta features**, and turn on **Show Workflows**. A **Workflows** icon appears in the icon rail.
- **Use a Git project with committed work.** The agent reads a snapshot of your checkout's **last commit**. Uncommitted and untracked files are left out, so commit any scripts or instructions you want the agent to see first.
- **Have Claude Code or Codex ready on your Firehose computer.** The generation agent must be one of these two. Check that you can start a normal session with it; see [Choose a provider](/reference/providers-and-usage/).
- **Know which checkout you want.** A project can have several checkouts (your main folder and any worktrees). Firehose writes the new workflow file into the checkout you choose.

## 1. Open the creation wizard

1. Select **Workflows** in the icon rail.
2. Under **Project**, choose your project. Generation needs one exact project, so it is not available when **All projects** is selected.
3. Select the **Definitions** tab.
4. Under **Definitions checkout**, choose the branch and checkout folder that should receive the workflow.
5. Select **Create a new workflow**.

**Expected result:** a **Create a new workflow** window opens with three steps: **Choose method**, **Set up**, and **Review**. Its header shows the destination branch and checkout folder.

## 2. Choose to generate

On **How do you want to create it?**, **Generate with an agent** is selected. Select **Continue**.

If you would rather build the steps yourself, select **Create manually** instead. That opens a blank workflow in the editor; see [Edit a workflow](/guides/workflows/#create-or-edit-a-workflow-by-hand).

## 3. Write the brief and choose the agent

On **Set up generation**:

1. Read the **Workflow brief**. Firehose fills it with a general-purpose request: inspect the project, include Smart Review, have an agent fix the valid issues it finds, then run the project's supported tests, type checks, lint, and build.
2. Edit the brief to describe the workflow you want. Keep the parts of the default that apply, and add what is specific to your team. The brief can be up to 8,000 characters. A counter appears as you get close to the limit.
3. Under **Generation agent**, choose **Claude Code** or **Codex**, then a model and an effort level. The default is Claude Code with the `opus` model at `high` effort.
4. Decide whether to select **No permission prompts**. It is off by default for generation. With it off, the agent may stop to ask for permission. You can answer in the agent conversation while it works (see step 5).
5. Select **Review**.

For example, for a small web app whose checks are `npm test` and `npm run lint`, you might write:

```text
Create a workflow for finishing a feature branch in this project.
Start with Smart Review focused on correctness, then have the agent fix
the valid findings. Add an Agent prompt step that runs the project's own
checks, npm test and npm run lint, and fixes any failures.
Ask me to confirm before committing. Then commit and push the branch.
```

Asking for an **Agent prompt** step matters here. The **Validate** step runs only fixed `pnpm` commands, so it can't run `npm test` (see [How Firehose keeps generation safe](#how-firehose-keeps-generation-safe)).

The agent also inspects the checkout and follows Firehose's rules for workflow files, so you don't need to describe the file format.

## 4. Review and start

On **Review and confirm**, check the **Action** (for example, **Generate with claude**), the **Workflow brief**, and the **Destination** (branch, project, and checkout folder). The wizard says: "The generated workflow file will be written into this checkout."

Select **Start generation**. Select **Back** to change anything first.

## 5. Watch the agent work

Firehose opens a workspace with two parts:

- **Details**: the **Destination**, the **Method** (agent, model, and effort), and the **Activity**, such as **Agent is working** or **Agent is ready for input**. The title reads **Creating a workflow** while the agent works.
- **Workflow agent**: the agent's conversation. Read its progress here and answer if it asks you something. On a phone, switch between the two with **Open agent conversation** and the back button.

Once the agent has written a draft, a preview of that draft takes the place of **Details**. While the agent works, the preview is read-only and says that editing unlocks after publication.

When the agent finishes, Firehose checks the result and saves it. You may briefly see **Publishing the workflow definition…** under **Activity**, and the title changes to **Workflow created**. After the workflow is published, the preview becomes the workflow editor, so you can change the steps right there.

## Check the result

1. Select the **Definitions** tab. The new workflow appears in the **Workflows** list for the checkout you chose.
2. Open it and read each step. Check that commands are ones your project really uses, that the order makes sense, and that a step with an agent names an agent you have.
3. In your checkout, find the new file in the `.firehose/workflows/` folder, for example `.firehose/workflows/wf-k3j9x2.json`. It is a new, uncommitted file.

A generated workflow is a draft. Read it before you run it, especially any steps that commit, push, or open a pull request.

## Revise the workflow

You can change a generated workflow in two ways:

- **Ask the agent.** Open the workflow and select **Revise with agent**. This reopens the same conversation with the generation agent. Describe the change, for example "Ask me to confirm before pushing." The agent edits the workflow file in place in your project checkout, and the editor picks up the new version.
- **Edit it yourself.** Change steps in the editor and save. See [Create or edit a workflow by hand](/guides/workflows/#create-or-edit-a-workflow-by-hand).

**Revise with agent** is available only for the most recent workflow generated in that checkout, while its agent session is still there. Firehose keeps one generation per checkout, so starting another generation there removes the button from the earlier workflow. You can always edit a workflow by hand.

## Share it with your team

The workflow exists only in the checkout that received it until you commit it. To share it with teammates and your other worktrees, commit the file in `.firehose/workflows/` and push it like any other change.

If Firehose shows "Git ignores .firehose/workflows here, so these workflows stay on this computer.", your project's `.gitignore` excludes that folder. Remove that rule if you want to share workflows through Git.

## How Firehose keeps generation safe

These protections cover the first generation:

- **Your working files are not touched.** The agent works in a temporary copy of your last commit. Your uncommitted edits stay where they are.
- **Only one file is written.** If the agent changes any other file, makes a commit, or produces more than one file, the generation fails and nothing is added to your checkout.
- **Checks must exist in your project.** The **Validate** step runs a fixed set of `pnpm` commands, such as `pnpm exec tsgo --noEmit`, `pnpm exec vitest run`, and `pnpm run lint`. They suit projects that use pnpm and Vitest. If your project lacks a script or tool that a selected check needs, generation fails instead of saving a workflow that can't run. The agent is told to leave such checks out, or to run your project's own commands in an **Agent prompt** step instead.
- **The checkout must stay put.** If the destination checkout changes while the agent works (for example, you switch branches), Firehose does not save over it.

**Revise with agent** works differently. The agent edits the workflow file directly in your real project checkout, not in a temporary copy. It is told to change only that file, but the snapshot and one-file checks above don't apply. Review the change, for example with `git status`, before you run or commit it.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| **Workflow creation failed** with a short reason | Read the reason. Select **Retry generation** to try again with the same brief and agent. Open the agent conversation to see what the agent did. |
| **The agent changed files outside the workflow definition in its snapshot.** | The agent did more than write the workflow. Retry, and add "Only write the workflow file" to the brief. |
| **The agent finished without creating a workflow definition.** | Read the agent conversation for the reason, then retry with a clearer brief. |
| **The generated workflow definition is invalid.** | A failed generation saves nothing, so there is no workflow to revise yet. Select **Retry generation**. To discuss the problem with the agent, go back to **Set up generation**, select **Show previous attempt**, then **Open agent**. If it keeps failing, create the workflow manually. |
| **The project checkout changed during generation.** or **The destination changed during generation.** | Keep the checkout on the same branch and commit while generating. Retry. The message may say where the generated file was kept, so you can copy it yourself. |
| **The previous generation is still being cleaned up. Try again shortly.** | Wait a moment, then start again. |
| **Workflow agent unavailable** | The agent's session is missing. Select **Check for session**. The generated result and destination stay available. |
| The wizard says the checkout is no longer available | Choose another checkout under **Definitions checkout** and start again. |
| A step shows a model or agent problem | The step names an agent or model this computer can't start. Change the step's agent, or install the missing provider. |

A failed earlier attempt stays available behind **Show previous attempt** on the **Set up generation** step, with **Open agent** and **Dismiss** buttons.

## Continue

- [Run the workflow and follow its progress](/guides/workflows/#run-a-workflow)
- [Work from GitHub issues](/guides/github-issues/)
- [Let agents and scripts operate Firehose](/guides/automate-firehose/)
