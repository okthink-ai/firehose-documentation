---
title: "Finish and close a task"
description: "Verify the result, hand off changes, and choose whether to retain or delete a session’s worktree."
verified: "2026-12-29"
evidence: ["closing", "chat", "diff", "review-actions", "example", "file-access", "layout", "fix-commit-hook", "rv-finish-commit-scope", "v163-session-screen", "v163-close-session"]
---

Check the result, hand off the changes, and close the session with a deliberate choice about its files.

## Before you begin

Select the intended session in the **Sessions** sidebar and check its project and branch below the message box. An idle session’s sidebar row shows its project and branch with no activity status. It may have finished its turn or need input. Read its last response before deciding the task is complete.

**Example starting state:** the greeting fallback and four test cases have been implemented in the task workspace. Changes may still be uncommitted. If the task is unfinished or checks fail, continue the same session rather than treating this checklist as an automatic close instruction.

## 1. Verify the work

1. Compare the result with your original request.
2. Select the **Diff** tab at the top of the session, then **Changes**. Open **Diff filters** (the **⋮** next to the search icon), and switch **Compare** between **All changes** and **Working changes** so you account for committed work and outstanding edits.
3. Run the relevant checks in the session’s workspace on the server. Record what passed and what remains untested.
4. Resolve important review findings or record why you are leaving them open.

**Expected result:** you can explain what changed and what evidence supports it. For the greeting example, that includes the blank-name fallback, unchanged nonblank behavior, and passing tests.

If something is missing, send a focused follow-up instead of closing the task.

## 2. Hand off the result

Follow your repository’s commit and pull-request requirements. If you are unsure of that process, ask its maintainer before publishing changes. You can ask the agent for a handoff without authorizing publication:

```text
Summarize the files changed, checks run, and any remaining concerns.
Identify changes that are not committed yet.
Do not commit, push, or create a pull request.
```

Closing a Firehose session does not itself commit, push, merge, or approve its changes. For a concrete path from a reviewed diff to a local commit and an explicit next-step decision, follow [Complete a browser task](/guides/project-workflow/#4-request-and-inspect-a-local-commit).

### Commit with the commit button

When your project's process allows a local commit, you can use the **commit** button above the message box. It appears when the branch has uncommitted changes. You can also select the Git change counts beside the branch, below the message box.

1. Select **commit**. A list shows the **Staged**, **Unstaged**, and **Untracked** files.
2. Check that every listed file belongs in the commit, then select **Commit**.

In Claude Code, Codex, and Antigravity sessions, the agent makes one local commit of all current changes, including untracked files. Other providers get shorter instructions: Grok and Pi Agent are asked to stage only the files relevant to the work, and Kiro and OpenCode receive just the word `commit`. With those providers, run `git status` afterward to see what was left out. The agent is not asked to push.

A *pre-commit hook* is a check that Git runs before each commit, such as a linter or formatter. In Claude Code, Codex, and Antigravity sessions, if the hook fails, the agent does not skip it. It fixes the reported problem, reruns the check, and tries the commit again. Its final message lists every file it edited to satisfy the hook. If it cannot fix the problem safely, it reports what blocked the commit and stops, leaving your changes uncommitted.

To check a repaired commit, run these in the session's workspace on the server:

```sh
git log -1 --stat
git status --short
```

**Expected result:** the latest commit lists your files plus any files the agent named as hook fixes, and `git status --short` shows nothing left over. Open the files the agent edited for the hook and confirm the changes are ones you accept, such as formatting. If the agent changed behavior to satisfy the hook, ask it to explain before you push.

### Example handoff

Here is an illustrative handoff for the [completed reference example](/examples/hello-firehose-result/README.md). Replace its claims with your actual results:

```text
Requested: blank strings return "Hello, guest!"; other strings keep trimming.
Workspace: [full server path and branch]
Files: greeting.mjs; greeting.test.mjs
Check: node --test greeting.test.mjs
Result: 4 tests passed: plain name, padded name, empty string, spaces only.
Review: inspected Working changes for unrelated edits.
Remaining: changes are not committed; no pull request was created.
Limits: string inputs only; no browser UI or deployment was tested.
```

If a test failed or could not run, replace “4 tests passed” with that failure and the next action. For example: “Spaces-only input returns Hello, !. Ask the agent to choose the fallback after trimming and rerun the checks.” A handoff can report unfinished work; it should not hide it.

## 3. Choose what to keep

When you are ready to end the session: In the **Sessions** sidebar, point at the session’s row, select **⋮** (**Session options**), then **Close**. On a phone or touch screen, the **⋮** is always showing. The **Close this session?** dialog shows the branch, pull-request information, and worktree path. If it says that Firehose could not check whether your commits were pushed, check that yourself before you close the session.

<figure class="product-capture">
  <img src="/images/ui/session-options.png" width="720" height="520" loading="lazy" alt="The Sessions sidebar with the session options menu open beside the main session row. The menu lists Pin to top, Hide, Start agent session, Name conversation, Investigate…, Auto Prompt, and Close.">
  <figcaption>A session row's <strong>⋮</strong> menu, with <strong>Close</strong> at the bottom. Sample project and messages.</figcaption>
</figure>

For a worktree, the dialog may offer **Also delete the worktree**. It starts unchecked:

| Choice | What you request |
| --- | --- |
| Leave deletion unchecked and select **Close** | Close the session while retaining its worktree |
| Check **Also delete the worktree**, then **Close and delete** | Close the session and remove the worktree; read any subsequent branch-deletion decision separately |
| **Cancel** | Return without confirming the close |

Keep the worktree if you still need its files. Removing a worktree removes that checkout, including work you have not preserved elsewhere. Check the path carefully before choosing deletion.

### Find retained work later

Before closing, record the full workspace path and branch. The path appears under **Also delete the worktree** in the close dialog; you can also open **More actions** (the **⋮** at the right end of the workspace tabs), select **Session details**, and read **Directory**. If you leave deletion unchecked, the close handler retains the worktree. On the server, open that recorded directory and use `pwd`, `git status --short`, and `git branch --show-current` to confirm the files and branch are the ones you kept.

To continue in Firehose, select **New session** at the top of the sidebar, choose the same project, select **Next: Choose a workspace**, then **Existing branch**. Search the recorded branch; the result should read **Open existing checkout · &lt;path&gt;** with your recorded path. This starts a session for the retained work; it does not promise restoration of the old conversation. If no result appears, give the saved path and branch to your operator. Do not create a replacement directory and assume it contains the old files.

## Check the outcome

Follow the close or cleanup notice. Cleanup can continue after the session closes; starting deletion is not proof it finished. Read any failure or branch-deletion prompt before taking another action.

Deletion may be unavailable because Firehose is running from that worktree, another agent is still working there, or the main repository could not be located. Read the stated reason. Ask the server operator for help when the server’s own checkout needs to move.

Stopping an active turn is separate: press Escape in the message box or select the **Stop (interrupt)** button above it, or **Interrupt** in the session header's **⋮** menu on a phone. It does not undo edits or replace the handoff and cleanup steps above. See [session activity](/tools/chat/#read-the-session-signals) when you only need to change direction.
