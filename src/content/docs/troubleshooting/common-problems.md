---
title: "Troubleshooting: sessions, messages and connection"
sidebar:
  label: "Get unstuck"
description: "Follow concrete checks for activation, connection, project creation, startup, message delivery, disk space, and missing changes."
verified: "2026-12-29"
evidence: ["fix-session-folder", "fix-claude-discovery", "fix-host-monitor", "activation", "tailnet-access", "hosted-connection", "connection", "settings", "launch", "chat", "diff", "questions", "project-creation", "diff-comparisons", "session-signals", "diagnostics", "git-refresh", "question-details", "layout", "rv-problems-https-folder", "guided-project", "model-audio", "v160-release-notes", "v162-restart", "v163-settings", "v163-sidebar", "v163-composer-start", "v163-delivery-notice", "v163-claude-update", "v163-host-monitor"]
---

Find the symptom you recognize and work through its checks in order. Keep the exact error text so you can report what failed.

## Firehose shows Activate Firehose

A new installation shows **Activate Firehose** until you activate it with a subscription. Nothing else works until then. Follow [Activate Firehose](/getting-started/activate/).

| What you see | What to do |
| --- | --- |
| The code email does not arrive | Check your spam folder, then select **Resend code**. Check the address shown after **We sent a code to**. |
| **That code has expired.** or **Too many wrong codes.** | Codes last 10 minutes and allow five tries. Select **Resend code** for a new one. |
| **The activation timed out before payment finished.** | Enter your email address again and pay within an hour of verifying the code. |
| **Activate this server** instead of an email field | Your Firehose is older than 1.1.0. Run `firehose update`, then reload the dashboard. |
| **Reactivate Firehose** | The license could not be renewed. Read the reason shown, then enter your email address to activate again. |
| **License agreement** | Read the agreement and select **I accept**. |

## I can’t connect to my server

On the Firehose computer:

1. Open `http://localhost:4801`, or the port you chose with `--port`. If the dashboard loads, Firehose is running. If it doesn't load, try `https://localhost:4801` (or your port); Firehose answers only over HTTPS after you set up HTTPS in Settings.
2. If neither loads, check the logs in `~/.firehose/logs`.

From your phone or another computer:

1. Check that the Firehose computer is awake and connected to Tailscale.
2. Open Tailscale on your device and check that you are signed in to the same Tailscale account that owns the Firehose computer.
3. Run `firehose tailnet status` on the Firehose computer. It shows `On:` with the address to open, or explains what is missing.
4. Open that exact address, including `https://` and the port.

| What you see | What to do |
| --- | --- |
| `This Firehose only answers its owner over the tailnet.` | You are signed in to Tailscale with a different account than the computer's owner. Sign in with the owner's account. Other people cannot connect to your Firehose. |
| **Enter the server address without a port. Port 4801 is added automatically.** | Remove the port from the hosted app's form. If you installed on another port, open the address shown under **Open from your other devices** in **Settings** directly instead of using agents.okthink.ai. |
| **Enter the full Tailscale MagicDNS hostname ending in .ts.net** | Use your computer's full Tailscale name, such as `your-computer.your-tailnet.ts.net`. Short names and IP addresses do not work in the hosted app. |
| `Tailscale only lets its operator publish services on this machine.` when running `firehose tailnet on` | Run `sudo tailscale set --operator=$USER` once, as the message says, then run `firehose tailnet on` again. |
| `HTTPS and Serve must be turned on for your tailnet first` | Follow the link in the message, or turn them on in the Tailscale admin console. Then run `firehose tailnet on` again. |
| **Restart Firehose to apply this.** in Settings | Select **Restart now**. |

If a version warning says the server is outdated, run `firehose update` on the Firehose computer. If it says the client is outdated, reload the app. These warnings are advisory; the warning alone does not refuse a connection.

Return to [Connect to Firehose](/getting-started/connect/) once the check passes.

## My project isn’t listed

1. Check that the repository exists on the server, not only on your browser device.
2. Open **Settings** (the gear icon at the bottom of the icon rail on the far left) and find **Project directories**. The parent directory containing the repository should be in the list.
3. If it is missing, enter it in the field that shows **Add a folder, such as ~/projects** and select the **+** button (**Add folder**). It saves right away.
4. Select **New session** at the top of the **Sessions** sidebar again and find the project at **Pick a project**.

If refresh reports an error, record it and check the server connection. If you need a new repository, use [New git project](/getting-started/first-session/#1-prepare-a-practice-project).

## Creating a project fails

If you used **Create new project from a description** and the folder already exists, check for **Retry builder** before creating another copy. See [If the builder doesn’t start](/guides/create-project/#if-the-builder-doesnt-start).

If the error says the name already exists, select that existing project or choose a different name. Firehose does not overwrite an existing directory through Create.

If no project directories are configured, add a parent in **Settings → General → Project directories** with **Add folder**, and retry. **Location** must be one of those configured roots.

If the project was created without an initial commit, configure your normal Git identity in a terminal on the server, then commit the generated README. The repository still exists; you do not need to create it again.

## Start session is unavailable or fails

### The button says Loading models

While **Loading models** is visible, the selected provider’s list is still being requested. When it finishes, check for model choices or an unavailable-model explanation. Another provider’s slow discovery should not block this selection. If you cannot get a list, send the operator the provider name, displayed message, and whether other providers load. There is no universal wait time that proves failure.

### The selected model is unavailable

Read the explanation beside the model and choose an available option. The start button should become available once the project, workspace, and model are ready. Selecting a provider does not install or authenticate it.

### The workspace is incomplete or launch reports an error

For a new worktree, select **New worktree** at **Choose a workspace** and enter a **Task or branch name**. If the branch already exists, use **Existing branch** or choose a different name for new work.

After **Start session**, read the launch error. If it concerns installation, authentication, or model access, give the provider, model, and error text to the server operator. Ask the operator to confirm a successful launch with that provider/model on the server, then retry **Start session**. Success means the session opens in the intended workspace. If it still fails, include the new error and the operator’s last successful check in your report.

### A banner says Claude Code needs an update

Since Firehose 1.6.3, a yellow banner appears when Claude Code on the Firehose computer is older than Firehose supports. Firehose supports versions from the last three months. Run the command the banner shows in a terminal on that computer. Then restart any open sessions the banner mentions. A session keeps the version it started with.

### The session folder no longer exists

Since Firehose 1.3.0, a session whose folder was deleted or replaced by a file says so, instead of showing a misleading install error. You may see one of these:

- `Agent working directory no longer exists:` or `Agent working directory is not a directory:`, followed by the folder's path, when Firehose starts a session with a provider other than Claude Code, such as Codex
- **Can't wake: the folder this session ran in no longer exists.** when you [return to a paused session](/guides/return-to-work/#return-to-a-paused-session), with any provider

Reinstalling the provider does not help. Check whether the path still exists on the server. If you kept the work elsewhere, [find the retained work](/guides/finish-a-task/#find-retained-work-later) and start a new session there. Otherwise, start a new session in the project's current checkout or a new worktree. A new folder with the same name does not bring back the old files.

### Claude process was not discovered after startup

In Firehose 1.3.1 and earlier, reconnecting to a Claude Code session after the computer restarted or crashed could fail with `Claude process was not discovered after startup`. Firehose 1.3.2 fixed this. [Check your server version](/guides/update/#confirm-the-version-you-are-running), and run `firehose update` on the Firehose computer if it is older than 1.3.2.

If you see the message on 1.3.2 or later, Firehose started Claude Code but could not find it running afterward. Open a terminal on the Firehose computer and check that `claude` starts and is signed in, then select **Start session** again. If it still fails, report the provider, model, and the exact message.

## The agent is stuck

If the agent doesn't react, try the smallest step first:

1. Read the end of the conversation. The agent may be waiting for an answer or an approval.
2. Stop the turn with Escape in the message box, then send a short message.
3. If that doesn't help, restart the agent. Open **More actions** (the **⋮** at the right end of the workspace tabs) and choose one:

   - **Restart with Continue** (**Restart Continue** on a phone) starts the agent again in the same conversation. Try this one first.
   - **Restart Fresh** starts a new conversation. The agent no longer knows what you discussed, so tell it again what the task is.

Both end the running agent, including a command it's in the middle of. Files that it already changed stay as they are. If Firehose says **Wait for the current send to finish before restarting.**, wait a moment and try again.

**Expected result:** the session comes back in the same folder and accepts a message. Check the files with [Diff](/tools/diff/) before you ask the agent to go on.

## My message didn’t reach the agent

1. Read the notice under your message and confirm the selected session.
2. Check the conversation for your message before resending.
3. If you chose **Queue after current turn**, wait for that turn to finish.
4. If delivery failed because an attachment is unavailable, [attach the file again](/tools/attachments/) before resending.

For Claude Code, the notice appears under the message:

| Notice | What to do |
| --- | --- |
| **Your message is still in Claude Code’s input. Press Enter there to send it.** | Select **Open Claude Code** and press Enter there. |
| **Claude Code’s input could not be confirmed empty. Check the input before sending again.** | Select **Open Claude Code** and check the input before you send anything. |
| **Delivery unconfirmed.** | Firehose cannot tell whether the message arrived. Select **Check delivery**. |

Depending on the notice, you can also select **Retry** to send the message again, or **Discard** to drop it. A network reconnection does not prove an earlier message was delivered.

With other providers, the conversation may say **Delivery could not be confirmed:** followed by a reason. Check the session before you send the message again. If it says **Message was not sent:**, read the reason, fix it, and resend.

### Example: delivery could not be confirmed

Suppose you sent “Run the greeting tests” to Claude Code, then saw **Delivery unconfirmed.** This is an illustrative incident, not a guarantee of a particular provider response.

1. Look for that request and a response in the selected conversation. If a test result is already present, do not send the request again.
2. Select **Check delivery**. If the notice offers **Open Claude Code**, select it. If the request remains unsent in its input box, complete or correct that existing input there; do not also send a second copy from Firehose.
3. If the message is absent and you can establish it was not sent, select **Retry** if offered, or resend it once. If you cannot determine the outcome, ask the operator to inspect it, including the notice text and task name.
4. Check the actual test output after delivery. A disappeared notice alone is not evidence that tests ran.

## Codex didn't hear my MP3

Native MP3 input for Codex was added in Firehose 1.6.0. Uploading an MP3 always stages the file in the workspace, but Codex only hears it directly when the file is nonempty, 50 MB or smaller, and handled by a Codex runtime and model that accept audio.

Check the notice on your sent message:

- If the notice says the file is empty or too large, replace it with a nonempty `.mp3` of 50 MB or less.
- If the notice says the model does not support audio, [choose an audio-capable Codex model](/reference/providers-and-usage/#choose-a-codex-model-for-your-next-message).
- If the notice says audio support could not be verified or Codex rejected native audio, update the Codex CLI on the Firehose computer or select an audio-capable model.

Attach the MP3 again and send a new message—changing the model does not resend files from earlier messages.

## The agent looks inactive

Read the latest response alongside the [session signals](/tools/chat/#read-the-session-signals). A session row with no status is idle, which is not proof the task succeeded. Answer an ordinary question in the message box, or use the **Ask me** tab for a questionnaire.

For **Stopping...**, check whether it clears and whether the latest response acknowledges interruption. If it remains unchanged and you cannot read progress, report that state instead of sending repeated interrupts. For **Transcript unavailable**, check the server connection and share the status with the operator if it persists. Repeated interruption does not repair unavailable conversation data.

## Questions are still waiting or won’t submit

A clarification request waits for the current turn to finish before delivery. Once questions appear, the set can still be generating. Look for **Your turn**, then complete the required answers before selecting **Submit to** the provider, such as **Submit to Codex**. **Queued** and the generation message describe earlier stages; see [Questions](/tools/questions/#3-answer-when-it-is-your-turn).

Only one unfinished questionnaire is allowed per worktree. Check the **Ask me** tab in the existing session before requesting another. If answer delivery fails, confirm the selected session accepts input and follow the delivery checks above before retrying the submit button. A failed delivery leaves the set available.

## The Firehose computer is running out of disk space

Agents, builds, and worktrees can fill the disk on the Firehose computer. When it is nearly full, commands, commits, and sessions can fail in confusing ways.

The status bar at the bottom of the window shows **Disk** with the percentage of space that is free, beside **CPU** and **RAM**. It measures the disk that holds Firehose's own data. The readings change color as a warning when free disk space reaches 10% or less, and again at 5% or less.

1. Check **Disk** in the status bar. Select the readings to see the processes running on that computer.
2. Free space on the Firehose computer. For example, close finished sessions and delete worktrees you no longer need, as described in [Choose what to keep](/guides/finish-a-task/#3-choose-what-to-keep), or remove large build output you can recreate.
3. Watch **Disk** rise, then retry the failed step.

Before deleting a worktree, check that its work is committed or no longer needed.

## I don’t see the expected file changes

1. Check the selected session’s project and branch.
2. Select the **Diff** tab, then **Changes**, then **Diff filters** (the **⋮** next to the search icon). Under **Compare**, select **All changes** for the broad comparison, **Working changes** for uncommitted edits, or **Branch changes** for branch commits.
3. Clear search, status, and annotation filters that could exclude the file. A new file may still be untracked.
4. Click or tap the branch name below the message box to refresh Git status. Check for **Refreshing…**, then the updated list. If **Retry** appears after a loading error, select it once and read the resulting list or error.

A committed change no longer appears in Working changes unless it has further edits. If a file shows a size or format limitation, read that message; a missing text preview does not establish that the file is unchanged.

## The agent changed the wrong thing

Use [Recover from an unwanted change](/guides/recover-changes/) to stop additional edits, distinguish them from existing work, and request a targeted correction. If the changes belong to a session you left earlier, [check the saved workspace and latest result](/guides/return-to-work/) before restarting the task.

## I need to report a problem

Record the steps, expected result, actual result, exact error, browser, and whether you used desktop or mobile web. Remove credentials and private paths before sharing.

For server version information, open `http://localhost:4801/api/status` on the Firehose computer, using your port if you changed it. The JSON response includes `serverVersion` and `protocolVersion`; copy only those fields into the report. If this request fails, report that failure rather than guessing a version. This is the Firehose server address, not this documentation site or the hosted app’s address.

Send the report through your existing support channel. For a confusing instruction, see [documentation feedback](/feedback/).
