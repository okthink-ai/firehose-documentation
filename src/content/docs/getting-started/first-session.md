---
title: "Start your first session"
description: "Choose an existing project or a tiny practice project, start an agent, and check its answer."
verified: "2026-12-29"
evidence: ["launch", "settings", "chat", "diff", "example", "permissions", "project-creation", "layout", "gh-github-access", "gh-repo-clone", "guided-project", "v160-release-notes", "v160b-first-session", "v163-sidebar", "v163-settings", "v163-new-session"]
---

Start an agent and ask it to explain a small piece of code. You’ll finish with an answer you can check against the file.

## Before you begin

[Connect to your Firehose server](/getting-started/connect/) and have an available agent provider on that machine. A provider is the agent system, such as Claude or Codex, that handles your requests.

**The practice project** is a tiny repository you create yourself in step 1, called `hello-firehose`. It holds one file from this site, [`greeting.mjs`](/examples/hello-firehose/greeting.mjs), a three-line function that greets a name. Because you know exactly what the file does, you can check whether the agent's explanation is right. The same project carries on through [Make and review a change](/guides/make-a-change/). It needs Git and Node.js on your computer.

**Already have a Git repository on the server?** [Skip to choosing your workspace](#2-choose-where-the-agent-works). Use the [own-project adaptation](/guides/explain-code/#use-your-own-project) to choose a small file and a result you can verify. The practice route below also needs Git and Node.js on the server.

**Starting with an idea?** In Firehose 1.6.0 and later, if you see **Create new project from a description**, try the [reading list walkthrough](/guides/create-project/) (requires a configured project directory and starts an unattended builder). The practice project below lets you choose permissions yourself.

## 1. Prepare a practice project

In Firehose:

1. Select **New session** at the top of the **Sessions** sidebar. The **New agent session** dialog opens at **Pick a project**.
2. Below the project list, select **New git project**.
3. Enter `hello-firehose` in the name field, which shows `new-project-name` when empty. If you see **Location**, choose the parent directory first; with one project directory, Firehose shows where it will create the project instead.
4. Select **Create**.

<figure class="product-capture">
  <img src="/images/ui/new-session-project.png" width="704" height="584" loading="lazy" alt="The New agent session dialog at Pick a project. Below a Create new project from a description button and a Search projects box, it says: No git repos found in your project directories. Change them in Settings → General → Project directories. The name field contains hello-firehose, beside the Create button, with the hint git init in /home/you/projects/hello-firehose.">
  <figcaption>Creating the practice project. The folder in the hint is an example; Firehose uses your project directory.</figcaption>
</figure>

**Expected result:** Firehose creates a Git repository with a README and attempts an initial commit. You add the example file in step 3, once a session is open.

If Firehose says **No project directories configured — add one in Settings first.**, open **Settings** (the gear icon at the bottom of the icon rail on the far left). Under **Project directories**, enter your projects directory in the field that shows **Add a folder, such as ~/projects**, then select the **+** button (**Add folder**). It saves right away. These are paths on the server.

If the name already exists, choose that project or use another name. If creation reports no initial commit, configure your usual Git name and email on the server, then commit the README before using branch or worktree workflows.

## 2. Choose where the agent works

1. Select **New session** at the top of the **Sessions** sidebar and choose your repository at **Pick a project**.
2. Select **Next: Choose a workspace**.
3. Choose **Current checkout** to use that directory. For a separate task directory, see [workspace choices](/guides/workspaces/).
4. At **Choose an agent**, choose a provider and an available model. In Firehose 1.6.0 and later, you may see **High load may delay builds or tests.** under the heading when the server is busy. You can still start the session; the agent's commands may just take longer.
5. Check the permission controls described below, then select **Start session**.

<figure class="product-capture">
  <img src="/images/ui/new-session-agent.png" width="704" height="584" loading="lazy" alt="The Choose an agent step of the New agent session dialog for hello-firehose. It shows the main branch under the project name, provider choices Claude Code (selected), Codex, Antigravity, Grok Build, Pi Agent, OpenCode, and Kiro CLI, a Model row with Default (recommended) selected, a Reasoning effort row set to Default, a checked --dangerously-skip-permissions box, and the Start session button.">
  <figcaption><strong>Choose an agent</strong>. Model choices depend on your provider and account. Sample project.</figcaption>
</figure>

### Start from a GitHub repository

Since Firehose 1.2.0, **Pick a project** also lists GitHub repositories you can access but have not cloned to the server yet. Firehose finds them through the GitHub CLI, `gh`, signed in on the server machine. If `gh` is missing or signed out, the list shows **GitHub repos unavailable** followed by the reason; run `gh auth login` on the server and reopen the dialog.

1. At **Pick a project**, look under **Recently updated on GitHub · not cloned yet**, or type part of the repository or owner name to search (the heading then reads **From GitHub · not cloned yet**).
2. Check **Clones into**. It shows the project directory the clone will go to. With several project directories, choose one.
3. Select the repository. The row shows **Cloning…**.

**Expected result:** Firehose clones the repository into a new folder named after it, then selects it. Continue with **Next: Choose a workspace**.

If no project directory is set, the picker first asks **Where do you keep your code?** Enter the folder on the server that holds your repositories, such as `~/dev`, and select **Save**. You can change it later in **Settings** under **Project directories**.

If a repository is missing, it may already be cloned (it then appears among your local projects), or the signed-in `gh` account may not have access. A note such as **Some GitHub repos may be missing** means GitHub only returned part of the list. If cloning reports that the folder already exists in the project directory, choose that local project instead, or pick another directory under **Clones into**.

### Check what the agent can do

The wizard starts with autonomy enabled. For Claude, the checkbox is `--dangerously-skip-permissions`. For Codex, **Full Auto** enables actions without approval requests and removes the workspace sandbox restrictions.

Turning Codex’s **Full Auto** off uses workspace restrictions and the provider’s on-request approval policy. It does not mean every command asks for approval. Claude and other providers have different controls; read [agent permissions](/reference/agent-permissions/) for the exact distinctions.

A request such as “Do not change files” expresses your task’s constraints; it does not change these permission settings.

**Expected result:** your session opens in the selected workspace. If the button says **Loading models**, the choices are still being fetched; continue when model choices appear. If a model is unavailable or launch fails, follow [startup troubleshooting](/troubleshooting/common-problems/#start-session-is-unavailable-or-fails).

## 3. Add the example file

Skip this step if you are using your own repository.

1. Select the **Terminal** tab at the top of the session. The first time, read **Live shell access** and select **I understand**. The shell opens in the project folder.

   <figure class="product-capture">
     <img src="/images/ui/terminal-first-use.png" width="1120" height="560" loading="lazy" alt="The Terminal tab selected in a session, showing the Live shell access notice: Opening a terminal gives anyone who can reach this page full shell access as the user running the server. Only proceed if you trust this machine and its network. Below it is the I understand button.">
     <figcaption>The <strong>Terminal</strong> tab the first time you open it. Sample session.</figcaption>
   </figure>

2. Run these commands to download `greeting.mjs`, commit it, and check it:

   ```sh
   curl -fsSL https://docs.okthink.ai/examples/hello-firehose/greeting.mjs -o greeting.mjs
   git add greeting.mjs
   git commit -m "Add greeting example"
   node --input-type=module -e "import { greet } from './greeting.mjs'; console.log(greet(' Ada '));"
   ```

**Expected result:** the last command prints `Hello, Ada!`. The file contains:

```js
export function greet(name) {
  return `Hello, ${name.trim()}!`;
}
```

If `curl` is not available, create `greeting.mjs` in the project folder with that content, then run the last three commands. For other ways to place files, see [Put files in the right workspace](/getting-started/files-and-terminal/). Keep this baseline committed so later changes are easy to identify.

Select **Chat** at the right end of the tab row to return to the conversation.

## 4. Give it a clear request

Type this in the message box at the bottom of the session and press Enter, or select the round arrow button at its right. For your own repository, replace the filename and question with a small example you can verify:

```text
Read greeting.mjs and explain what greet does.
Show the result for " Ada " and for an empty string.
Do not change files or run installation commands.
Point to the code that explains each result.
```

Follow the response in the session's conversation above the message box. If the agent asks for information, answer in the same session.

## 5. Check the answer

The function trims spaces from the name and adds a greeting:

| Input | Expected result |
| --- | --- |
| `" Ada "` | `"Hello, Ada!"` |
| `""` | `"Hello, !"` |

The agent may phrase its explanation differently. Check its answer against `greeting.mjs`.

Select the **Diff** tab at the top of the session, then **Changes**. Select **Diff filters**, the **⋮** button next to the search icon, and under **Compare** choose **Working changes** to check for uncommitted edits. With a clean starting repository, you should see none. If you already had edits, compare with that starting state instead of attributing them all to this session.

You’ve started a session, sent a request, and checked its result. Next, [ask for a small improvement](/guides/make-a-change/) using the same project.
