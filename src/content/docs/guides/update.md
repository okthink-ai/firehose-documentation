---
title: "Keep Firehose up to date"
description: "Notice when a new Firehose release is out, read what changed, install it from the terminal, and confirm the version you are running."
verified: "2026-12-18"
evidence: ["ops-update-notice", "ops-update-command", "ops-changelog", "ops-server-restart", "ops-version-check", "ops-android-updates", "rv-update-restart-https", "android-update-actions", "mobile-status", "v160-release-notes"]
---

Install a new Firehose release when one comes out, and check which version your computer runs. You will see where Firehose tells you about an update, read what changed, run the update, and confirm the result.

These steps cover Firehose 1.5.0 and later. The [Android update banner](#update-the-android-app) and [Android interface checks](#check-the-android-interface-after-an-update) describe changes added in Firehose 1.6.0.

## Before you begin

You need:

- Firehose [installed](/getting-started/install/) with the one-line installer. A Firehose run from a source checkout does not use these steps.
- A terminal on the computer that runs Firehose. Updates are installed from the terminal, not from the dashboard.
- An internet connection on that computer. Firehose downloads releases from GitHub.

Updating restarts the Firehose server. Your agent sessions keep running: they run in tmux and in the agent daemon, separately from the server. The dashboard loses its connection for a moment and then reconnects.

## Notice that an update is available

While Firehose runs, it checks for a new release about once a day. It also checks when you open the dashboard, if the last check was more than an hour ago. When a newer release exists, Firehose tells you in three places:

- **A banner across the top of the dashboard**, such as `Firehose 1.5.1 is available (you have 1.5.0). Run firehose update in a terminal to install it.` Select **What's new** to open the release's page, or **Dismiss** to hide the banner. Dismissing hides it for that release only, in that browser; it appears again when the next release comes out.
- **The Local services menu.** Select the power icon labeled **Local services** in the bar along the bottom of the window. The menu shows **Update available** with the version and `run firehose update`.
- **The terminal.** `firehose status` and `firehose version` end with a line such as:

  ```text
  A new Firehose release is available: 1.5.1 (you have 1.5.0). Run `firehose update` to install it.
  ```

The version numbers here are examples.

To check yourself at any time, run:

```sh
firehose update --check
```

It only reports; it changes nothing. Expect either `[update] Firehose 1.5.0 is up to date (latest 1.5.0)` or `[update] Firehose 1.5.1 is available (running 1.5.0)`.

## Read what changed

Select **What's new** in the update banner to read the new release's notes before you install it.

To read the notes for the version you already run, open the **Changelog**:

1. Select the **Changelog** icon on the icon rail on the far left. When the sidebar is too narrow for its header buttons, select **Menu** (**⋮**) in the sidebar header and choose **Changelog**.
2. The Changelog lists releases newest first, with an index of entries beside or above it. Select an entry in the index to jump to it.
3. Each entry has a date, a version, a summary, and lists under **Added**, **Changed**, **Fixed**, and **Removed**.
4. Press Escape, or select another panel, to close it.

The Changelog comes with the version you run, so it shows a new release only after you install it.

## Install the update

1. Open a terminal on the computer that runs Firehose.
2. Run:

   ```sh
   firehose update
   ```

3. Wait for it to finish. It downloads the release, checks its checksum, unpacks it, and switches to it. It ends with a line such as `[update] Now running 1.5.1`.

If Firehose was running, the update starts the new version and keeps the previous one ready. If the new version does not start, Firehose switches back to the previous one so you are not left without a working server.

If Firehose was not running and no login service is set up, the update only makes the new release the current one. It still ends with `Now running` and the new version, but no server starts. Start it with `firehose serve` or `firehose service install`. See the [command-line reference](/reference/cli/#firehose-service).

Running the installer again, `curl -fsSL https://okthink.ai/install.sh | bash`, also upgrades Firehose and keeps the port you chose before.

## Confirm the version you are running

In a terminal, run:

```sh
firehose version
```

Expect a line such as `firehose 1.5.1 (release, stable, build 0123456789ab)`. The build ID is a placeholder.

`firehose version` reports the version installed on disk. To ask the running server which version it is, run:

```sh
curl -s http://localhost:4801/api/status
```

If you set up HTTPS in **Settings** with **Set up HTTPS**, Firehose answers only over HTTPS on the same port, and the command above prints nothing. Use this instead:

```sh
curl -sk https://localhost:4801/api/status
```

The reply is one long line of JSON. Look for `"serverVersion":"1.5.1"`. If you installed with `--port`, use that port instead of 4801. If an update is still available, the reply also has an `"update"` entry naming the newer version; otherwise that entry is `null`.

## Restart the server from the dashboard

You don't need this after `firehose update`, which restarts Firehose for you. Use it when Firehose asks you to restart to apply a change, or when the server is misbehaving:

1. In the bar along the bottom of the window, select the power icon labeled **Local services**.
2. Select **Restart server**.
3. The **Restart server?** dialog shows the folder the server runs from. Select **Restart server** to continue, or **Cancel**.

**Expected result:** the button shows **Restarting server…**, the dialog closes, and the dashboard reconnects. Firehose checks that it can start before it replaces the running server, so a restart that fails that check leaves the current server running and shows the error in the dialog.

An agent can also post a **Restart server** card in the conversation. Selecting it opens the same confirmation dialog.

You can also restart from the terminal with `firehose restart`. When a login service runs Firehose, which is the usual setup, the command skips that check: it asks launchd or systemd to restart Firehose and waits for the server to answer. If the server doesn't come back, it reports that the service restarted Firehose but it did not answer on the port, and nothing switches back. See the [command-line reference](/reference/cli/#firehose-restart).

## Update the Android app

This applies only if you use the Firehose Android app; the section does not appear on the web. The app can download newer app code from the Firehose server it connects to:

1. In the Android app, open **Settings**, then **General**.
2. Under **Android app updates**, select **Check for updates**, or **Check again** after an earlier check. **Running bundle** shows what the app runs now, and **Server bundle** shows what the server offers.
3. If an update is offered, select **Download update**, then **Restart now**.

In Firehose 1.6.0 and later, you can also update from an update banner without opening Settings. The banner hides while you type; dismiss the keyboard to see it again.

| If you see | What happens when you tap it |
| --- | --- |
| **Check, download, and restart** | Firehose checks the server for a compatible update, downloads it, and restarts the app. |
| **Restart to update** | The download is ready; restarts the app to apply it. |
| **Download newer APK** | Your installed Android app needs replacing. Downloads the installer from your Firehose server; open the file and follow Android’s installation prompts. |
| **Retry download** or **Retry restart** | Retries the failed update step. |

If the banner or Settings says **Close and reopen Firehose to run the newly installed APK.** or **Update downloaded. Close and reopen Firehose to activate it.**, close the app completely and open it again.

If it says `Local Android updates require HTTPS, Tailscale MagicDNS, or an emulator/USB localhost connection.` (or, in Firehose 1.6.0 and later, `Local Android updates require a direct HTTPS, Tailscale MagicDNS, or emulator/USB localhost connection and are not available through public access.`), connect to Firehose through [tailnet access](/getting-started/connect/#open-firehose-from-your-other-devices) and try again. If it says the update needs a newer native Android app and no **Download newer APK** button is offered, reinstall the app from the newer APK before applying local bundle updates.

### Check the Android interface after an update

In Firehose 1.6.0 and later, status bar icons adjust to the current theme and dialog actions stay clear of the system navigation bar. If the keyboard covers part of a form, dismiss the keyboard to see the remaining controls.

In Chat, look for the activity text beside **stop** while an agent works. A fallback icon can appear briefly while the animated cube loads or recovers; [check the session signals](/tools/chat/#read-the-session-signals) before interrupting.

## If something goes wrong

- **The banner does not appear, but you expected a new release.** Run `firehose update --check`. The dashboard shows the result of the server's last check, which may be up to a day old.
- **`firehose update` says `This is a source checkout`.** Your Firehose runs from source code. Update it with git, or [install a release](/getting-started/install/).
- **`Release 1.5.1 has no build for this platform`.** The new release does not support your computer's system and processor yet. Stay on your current version.
- **A download or checksum error.** Check the computer's internet connection, then run `firehose update` again. A failed download is not installed.
- **The dashboard does not come back after an update or restart.** Wait a minute, then reload the page. If it still does not load, check the logs in `~/.firehose/logs` and run `firehose restart`. See [common problems](/troubleshooting/common-problems/).

## Continue

- [Firehose command-line reference](/reference/cli/)
- [Connect to Firehose](/getting-started/connect/)
