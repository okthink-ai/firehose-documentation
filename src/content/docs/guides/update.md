---
title: "Keep Firehose up to date"
description: "Notice when a new Firehose release is out, read what changed, install it from the terminal, and confirm the version you are running."
verified: "2026-12-29"
evidence: ["ops-update-notice", "ops-update-command", "ops-changelog", "ops-server-restart", "ops-version-check", "ops-android-updates", "rv-update-restart-https", "android-update-actions", "mobile-status", "v160-release-notes", "v160b-update-upgrade", "v160b-update-restart", "v160b-update-macos", "v162-update-handoff", "v163-upgrade", "v163-old-hooks"]
---

Install a new Firehose release when one comes out, and check which version your computer runs. You will see where Firehose tells you about an update, read what changed, run the update, and confirm the result.

These steps cover Firehose 1.5.0 and later. If you run Firehose 1.5.0 now, read [Upgrade from Firehose 1.5.0](#upgrade-from-firehose-150) before you install a newer release. The [Android update banner](#update-the-android-app) and [Android interface checks](#check-the-android-interface-after-an-update) describe changes added in Firehose 1.6.0.

## Before you begin

You need:

- Firehose [installed](/getting-started/install/) with the one-line installer. A Firehose run from a source checkout does not use these steps.
- A terminal on the computer that runs Firehose. Updates are installed from the terminal, not from the dashboard.
- An internet connection on that computer. Firehose downloads releases from GitHub.

Updating restarts the Firehose server. The dashboard loses its connection for a moment and then reconnects.

What happens to running agent work depends on how Firehose runs:

- **macOS login service, or a server you started yourself:** agent sessions keep running. They run in tmux and in the agent daemon, separately from the server.
- **Linux login service (systemd):** the service must be stopped before an update, and stopping it also stops the agent daemon and the agent processes running inside the service. Let agent turns and child tasks finish before you update. Saved conversations can still be reopened afterward, even if a turn was interrupted.

## Upgrade from Firehose 1.5.0

Follow these steps once, when you leave Firehose 1.5.0. You get the latest release, such as 1.6.3. The `firehose update` command that ships with 1.5.0 can report `Now running` while the old server is still the one answering, so use the installer for this upgrade instead. Later updates use `firehose update` as described in [Install the update](#install-the-update).

1. Let running agent turns and child tasks finish, and don't start new work until the upgrade is done.
2. Stop Firehose 1.5.0 if your setup needs it:
   - **Linux with the login service (systemd):** in a terminal where you are logged in as yourself, not from an agent session inside Firehose, run:

     ```sh
     systemctl --user stop firehose.service
     ```

   - **A server you started with `firehose serve`:** press Control-C in the terminal running it.
   - **macOS with the login service (launchd):** in Terminal, run:

     ```sh
     launchctl bootout gui/$(id -u)/ai.okthink.firehose
     ```

3. Run the installer:

   ```sh
   curl -fsSL https://okthink.ai/install.sh | bash
   ```

   The installer keeps the port you chose before. If you installed Firehose in a folder other than `~/.firehose`, name it with `--dir`, replacing the placeholder path:

   ```sh
   curl -fsSL https://okthink.ai/install.sh | bash -s -- --dir /path/to/your/install
   ```

**Expected result:**

- **Linux login service:** the installer switches to the latest release and starts the stopped service again. It waits until the new server answers for this install before it reports success.
- **macOS login service:** the installer makes the latest release current. If Firehose doesn't answer at `http://localhost:4801` (or your port) when the installer finishes, run `firehose service install` to register the login service again and start it.
- **A server you started yourself:** the installer makes the latest release current and says `Firehose was installed and left stopped`. Start it again with `firehose serve`, or with `firehose service install` to start it at login.

Then [confirm the version you are running](#confirm-the-version-you-are-running). `firehose version` and the server's `"serverVersion"` should both name the latest release, such as `1.6.3`, and the server's `"cwd"` should name your install folder (`~/.firehose` by default).

**If it does not work:**

- **`ERROR: Upgrade deferred: the systemd user service is active.`** The service is still running. Let agent work finish, run `systemctl --user stop firehose.service`, and run the installer again.
- **`ERROR: Upgrade deferred: the systemd user service is failed.`** Confirm no agent work is still running, run `systemctl --user reset-failed firehose.service`, and run the installer again.
- **`ERROR: Upgrade deferred: the systemd user service could not be checked.`** Run the installer from your own login session, where `systemctl --user` works, not from `sudo` or another user.
- **The Linux service is still stopped after the installer finishes.** Check that nothing else uses port 4801 (or the port you chose), then run `systemctl --user start firehose.service`.
- **The dashboard still shows 1.5.0.** Reload the page. If `"serverVersion"` is still `1.5.0`, stop that server as in step 2 and run the installer again.

## Notice that an update is available

While Firehose runs, it checks for a new release about once a day. It also checks when you open the dashboard, if the last check was more than an hour ago. When a newer release exists, Firehose tells you in three places:

- **A banner across the top of the dashboard**, such as `Firehose 1.6.1 is available (you have 1.6.0). Run firehose update in a terminal to install it.` Select **What's new** to open the release's page, or **Dismiss** to hide the banner. Dismissing hides it for that release only, in that browser; it appears again when the next release comes out.
- **The Local services menu.** Select the power icon labeled **Local services** in the bar along the bottom of the window. The menu shows **Update available** with the version and `run firehose update`.
- **The terminal.** `firehose status` and `firehose version` end with a line such as:

  ```text
  A new Firehose release is available: 1.6.1 (you have 1.6.0). Run `firehose update` to install it.
  ```

In Firehose 1.6.0 and later, when the Linux login service (systemd) runs Firehose, all three places instead ask you to finish running agent turns and child tasks, and show a longer command to run in a login terminal outside the service. For the default install folder it looks like this, with your home folder in place of `/home/you`:

```sh
CM_HOME='/home/you/.firehose' CM_RUNTIME_ROOT='/home/you/.firehose' '/home/you/.firehose/current/bin/firehose' update --stop-service
```

Copy the command Firehose shows you, because it names your install folder. The version numbers here are examples.

To check yourself at any time, run:

```sh
firehose update --check
```

It only reports; it changes nothing. In Firehose 1.6.0, expect either `[update] Firehose CLI 1.6.0 is up to date (latest 1.6.0)` or `[update] Firehose 1.6.1 is available (selected 1.6.0)`. Firehose 1.5.0 prints `Firehose 1.5.0 is up to date (latest 1.5.0)` or `Firehose 1.6.0 is available (running 1.5.0)`.

## Read what changed

Select **What's new** in the update banner to read the new release's notes before you install it.

To read the notes for the version you already run, open the **Changelog**:

1. Select the **Changelog** icon on the icon rail on the far left. When the sidebar is too narrow for its header buttons, select **Menu** (**⋮**) in the sidebar header and choose **Changelog**.
2. The Changelog lists releases newest first, with an index of entries beside or above it. Select an entry in the index to jump to it.
3. Each entry has a date, a version, a summary, and lists under **Added**, **Changed**, **Fixed**, and **Removed**.
4. Press Escape, or select another panel, to close it.

The Changelog comes with the version you run, so it shows a new release only after you install it.

## Install the update

These steps apply once you run Firehose 1.6.0 or later. To leave 1.5.0, [upgrade from Firehose 1.5.0](#upgrade-from-firehose-150) first.

1. Open a terminal on the computer that runs Firehose. On Linux with the login service, use a terminal where you are logged in as yourself, not an agent session inside Firehose.
2. If the Linux login service (systemd) runs Firehose, let running agent turns and child tasks finish.
3. Run the command for your setup:

   - **Linux with the login service (systemd):** the command from the update banner, which ends in `update --stop-service`. If you run `firehose` yourself, add `--stop-service`:

     ```sh
     firehose update --stop-service
     ```

   - **Everything else:**

     ```sh
     firehose update
     ```

4. Wait for it to finish. It downloads the release and checks its checksum and signature. From Firehose 1.6.2 on, it then prints a line such as `[update] Handing the upgrade to the Firehose 1.6.3 installer`, and the new release's installer does the rest in the same terminal.

**Expected result:** the installer ends with `Firehose 1.6.3 installed`, with the new version's number. If a server was running, it also says `Firehose is running at` with your address. An update that starts from Firehose 1.6.0 doesn't use the installer and ends with `[update] Now running` and the new version.

What the update does depends on how Firehose runs:

- **Linux login service (systemd):** with `--stop-service`, the update stops the service after the download is verified, switches to the new release, and starts the service again. Without `--stop-service`, the update refuses to run while the service is active. If the new release does not start, Firehose switches the selection back to the previous release but leaves the service as it is; see [If something goes wrong](#if-something-goes-wrong).
- **macOS login service (launchd):** the update restarts the service on the new release and checks it. If the check fails, Firehose switches back to the previous release, restarts the service, and checks it again.
- **A server you started with `firehose serve`:** the update starts the new version and keeps the previous one ready. If the new version does not start, Firehose switches back to the previous one so you are not left without a working server.
- **No server running and no login service:** the update only makes the new release current. No server starts. Start it with `firehose serve` or `firehose service install`. See the [command-line reference](/reference/cli/#firehose-service).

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

In Firehose 1.6.3 and later, you may see a yellow banner that says an older Firehose left hooks in one or more Claude Code settings files. Select **Remove hooks** to take out those entries, or **Keep** to leave them and stop the question. Nothing changes unless you choose.

## Restart the server from the dashboard

You don't need this after `firehose update`, which restarts Firehose for you. Use it when Firehose asks you to restart to apply a change, or when the server is misbehaving:

1. In the bar along the bottom of the window, select the power icon labeled **Local services**.
2. Select **Restart server**.
3. The **Restart server?** dialog shows the folder the server runs from. Select **Restart server** to continue, or **Cancel**.

**Expected result:** the button shows **Restarting server…**, the dialog closes, and the dashboard reconnects. Firehose checks that it can start before it replaces the running server, so a restart that fails that check leaves the current server running and shows the error in the dialog.

An agent can also post a **Restart server** card in the conversation. Selecting it opens the same confirmation dialog.

You can also restart from the terminal with `firehose restart`. When a login service runs Firehose, which is the usual setup, the command skips the start check. In Firehose 1.6.0 and later, it first confirms that the server on the port belongs to this install, then asks launchd or systemd to restart Firehose. It waits until the server answers from this install, with the same build, and reports that its startup finished, on three checks in a row. If that doesn't happen in time, the command exits with an error and records the reason in `data/server-restart.log` inside the install folder, in a line such as `Could not verify the systemd restart on port 4801:` followed by the reason. Nothing switches back. See the [command-line reference](/reference/cli/#firehose-restart).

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
- **`Another firehose command is on PATH`.** The update stopped before it changed anything. Remove the other `firehose` command, or run `firehose update --force` to install anyway.
- **`The Firehose … installer exited with status …`.** Follow the installer's own message above that line, then run `firehose update` again.
- **A download or checksum error.** Check the computer's internet connection, then run `firehose update` again. A failed download is not installed.
- **`Release identity mismatch: expected version …`.** The downloaded release is not the version, build, or platform the release list promised, so Firehose did not install it. Run `firehose update` again later. If you use a custom release list (`--index-url`), ask its publisher to fix it.
- **`Upgrade deferred: the systemd user service is active.`** Run the update with `--stop-service`, or let agent work finish, run `systemctl --user stop firehose.service`, and retry.
- **`Upgrade deferred: the systemd user service is failed.`** Confirm no agent work is still running, run `systemctl --user reset-failed firehose.service`, and retry.
- **`Upgrade deferred: the systemd user service could not be checked.`** Run the command from your own login session, where `systemctl --user` works.
- **`Run the update from a login terminal outside the Firehose service.`** You ran `--stop-service` from inside Firehose, for example from an agent session. Open a normal terminal and run it there.
- **`Cannot stop firehose.service because this installation does not own it.`** `--stop-service` works only when this install's systemd login service runs Firehose. On macOS, or without a login service, run `firehose update` without it.
- **`Cannot verify Firehose listener ownership on port 4801` or `Unable to verify listener ownership on port 4801 with lsof`.** Firehose could not confirm that the server on that port belongs to this install, so it did not touch it. Install `lsof` if it is missing. Otherwise check what is using the port, and leave servers that belong to another install alone.
- **`Release 1.6.1 did not become healthy:` followed by a reason.** The new release did not finish starting. Firehose switches back to the previous release when it can. On Linux with the login service, Firehose then asks you to let agent work finish, stop the service, and run `systemctl --user start firehose.service` so the previous release loads. Check the logs in `~/.firehose/logs` (on Linux, also `journalctl --user -u firehose`) before you retry.
- **The update stopped with an error and the Linux service is still stopped.** Fix the reported problem, then run `systemctl --user start firehose.service`.
- **`Installed 1.6.1. Managed startup is unverified.`** The server answered with the expected version, but it did not report its build or whether its sessions finished restoring. Open the dashboard and check that your sessions are back.
- **`Firehose 1.6.1 is already installed, but managed startup is degraded:` followed by a reason.** The version is current, but the server could not restore its managed agent sessions. Check the logs in `~/.firehose/logs`, including `daemon.log`. The server keeps retrying in the background.
- **`Firehose 1.6.1 is selected, but the server is running 1.6.0`.** An earlier update switched releases, but the old server is still running. `firehose update` retries the switch, keeping the running release as the fallback.
- **`Firehose CLI` followed by a version, `is current, but this installation is still serving` followed by a different version.** The running server is not the selected release. Restart Firehose the way it normally runs: with its login service (`firehose restart`) or by stopping and starting `firehose serve` in its terminal. Then check the version again.
- **The dashboard does not come back after an update or restart.** Wait a minute, then reload the page. If it still does not load, check the logs in `~/.firehose/logs` and run `firehose restart`. If `data/server-restart.log` in the install folder says `Could not verify the systemd restart` (or `launchd`), the service restarted but the new server did not confirm it was ready; the reason follows the colon. See [common problems](/troubleshooting/common-problems/).

## Continue

- [Firehose command-line reference](/reference/cli/)
- [Connect to Firehose](/getting-started/connect/)
