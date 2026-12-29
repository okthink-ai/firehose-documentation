---
title: "Firehose command-line reference"
description: "Look up every firehose command, its options, and what it changes on the computer that runs Firehose."
verified: "2026-12-29"
evidence: ["ops-cli", "ops-cli-access", "ops-cli-lifecycle", "rv-cli-restart-update-uninstall", "v160b-cli-update", "v162-update-handoff", "v163-reference-cli"]
---

Use this page to look up a `firehose` command before you run it: what it does, which options it takes, and what it changes on your computer. For the few commands most people need, see [Manage Firehose from the terminal](/getting-started/install/#manage-firehose-from-the-terminal).

This page describes Firehose 1.6.3. Changes made in Firehose 1.6.0 and 1.6.2 are marked.

## Before you begin

Run these commands in a terminal on the computer where you [installed Firehose](/getting-started/install/), not on your phone or another device. The installer adds the `firehose` command. If your terminal says the command is not found, open a new terminal window.

To list the commands at any time, run:

```sh
firehose help
```

`firehose --help` and `firehose -h` do the same. `firehose --version` and `firehose -v` are the same as `firehose version`.

## Commands at a glance

| Command | What it does |
| --- | --- |
| [`firehose serve`](#firehose-serve) | Run the Firehose server in this terminal |
| [`firehose daemon`](#firehose-daemon) | Run or stop the agent daemon |
| [`firehose restart`](#firehose-restart) | Restart the Firehose server |
| [`firehose shutdown`](#firehose-shutdown) | Helper behind the dashboard's **Power down and exit** |
| [`firehose status`](#firehose-status) | List the Claude Code sessions running on this computer |
| [`firehose service`](#firehose-service) | Start Firehose at login, or stop doing so |
| [`firehose tailnet`](#firehose-tailnet) | Open Firehose from your other devices on Tailscale |
| [`firehose public`](#firehose-public) | Open Firehose from the Firehose app over the internet |
| [`firehose uninstall`](#firehose-uninstall) | Remove Firehose from this computer |
| [`firehose update`](#firehose-update) | Install the latest release, or only check for one |
| [`firehose switch`](#firehose-switch) | Make an unpacked release current (rarely needed) |
| [`firehose migrate`](#firehose-migrate) | Move a source-checkout install (rarely needed) |
| [`firehose license`](#firehose-license) | Show the license state, or read and accept the license agreement |
| [`firehose version`](#firehose-version) | Print the installed version |
| [`firehose help`](#firehose-help) | List the commands |

Running `firehose` with no command starts the server, the same as `firehose serve`.

## Run and restart the server

### firehose serve

Runs the Firehose server in the current terminal. It serves the dashboard on port 4801, or the port you chose with the installer's `--port` option. The server stops when you close the terminal or press Control-C.

```sh
firehose serve
```

Most installs don't need this: the installer registers a [login service](#firehose-service) that runs the server for you. Use `serve` when you installed with `--no-start`, or when you chose not to use the login service. If the login service is already running Firehose, the port is taken; use [`firehose restart`](#firehose-restart) instead.

### firehose restart

Restarts the Firehose server.

```sh
firehose restart
```

- If the [login service](#firehose-service) runs Firehose, the command asks launchd (macOS) or systemd (Linux) to restart it. It does not check the new server first and does not switch back if it fails. In Firehose 1.6.0 and later, it first confirms that the server on the port belongs to this install. After the restart, it waits until the server answers from this install, with the same build, and reports that its startup finished, on three checks in a row. If that doesn't happen in time, the command exits with an error status and records the reason in the restart log (below), in a line such as `Restart failed: Error: Could not verify the systemd restart on port 4801:` followed by the reason. If Firehose can't tell whether the login service belongs to this install, it refuses and records `Cannot verify login service ownership for` your install folder; check that the registered service points at this install folder before you retry.
- Otherwise, it checks that a fresh server can start, replaces the running one, and goes back to the previous server if the new one fails.

The dashboard's **Restart server** control always checks the new server before it restarts. See [Restart the server from the dashboard](/guides/update/#restart-the-server-from-the-dashboard).

Your agent sessions keep running. They run in tmux and in the agent daemon, separately from the server. The dashboard loses its connection briefly and then reconnects.

The optional `dev` or `prod` argument, as in `firehose restart prod`, only matters when you run Firehose from a source checkout. Leave it out on an installed release. The restart log is in `data/server-restart.log` inside the install folder (`~/.firehose` by default).

### firehose shutdown

This is the helper that runs when you choose **Power down and exit** in the dashboard. It is not meant to be typed. It needs details that only the running server provides, so running it yourself stops with an error and changes nothing.

To power Firehose down, use the dashboard instead:

1. In the bar along the bottom of the window, select the power icon labeled **Local services**.
2. Expand **Shut down**.
3. Select **Power down and exit**.

This stops the server, the web gateway, and the voice and browser helper servers. Agent sessions in tmux keep running. If the login service runs Firehose, Firehose asks launchd or systemd to stop it; it starts again the next time you log in. To start it sooner, run `firehose service install` or `firehose serve`.

### firehose daemon

The agent daemon is a background process that keeps Codex, Antigravity, and other managed agents running while the server restarts. The server starts it when it is needed, so you rarely run this yourself.

```sh
firehose daemon stop
```

| Form | Effect |
| --- | --- |
| `firehose daemon` | Runs the agent daemon in this terminal |
| `firehose daemon stop` | Stops the daemon, but only if no agent runtimes are still attached |
| `firehose daemon stop --force` | Stops the daemon and the agent runtimes attached to it |

**Caution:** `--force` stops the managed agents that are working right now. Use it only when you mean to end them.

If the daemon is still serving agents, `firehose daemon stop` prints a message such as `Agent daemon not stopped: 2 managed runtime(s) are still attached; pass --force to stop them too` and leaves everything running.

### firehose service

Registers Firehose as a login service, so it starts when you log in and restarts if it fails. On macOS it uses launchd; on Linux it uses a systemd user service.

```sh
firehose service install
```

| Form | Effect |
| --- | --- |
| `firehose service install` | Registers the service and starts Firehose |
| `firehose service uninstall` | Stops Firehose and removes the service. Firehose no longer starts at login |

The installer runs `firehose service install` for you. Run it yourself when the installer said it could not register a login service, when you installed with `--no-start`, or after you removed the service and want it back.

On Linux, `service install` also asks systemd to keep your user services running after you log out, so Firehose keeps working when you close your SSH session.

`service uninstall` does not remove Firehose or your data. To start Firehose again afterward, run `firehose serve` or `firehose service install`.

### firehose status

Lists the Claude Code sessions running on this computer, grouped by project, with each branch, process ID, start time, and folder. It works without the server running.

```sh
firehose status
```

With no sessions running, it prints `No active Claude sessions found.` If Firehose knows of a newer release, it ends with a line like this:

```text
A new Firehose release is available: 1.5.1 (you have 1.5.0). Run `firehose update` to install it.
```

`status` does not check whether the server is answering. To check that, open `http://localhost:4801` in a browser, or see [Confirm the version you are running](/guides/update/#confirm-the-version-you-are-running).

## Reach Firehose from other devices

Firehose offers two ways to reach it from somewhere other than the computer it runs on. Both use [Tailscale](https://tailscale.com/download) and both answer only you.

| | Tailnet access | Public access |
| --- | --- | --- |
| **Command** | `firehose tailnet on` | `firehose public on` |
| **Who can reach the address** | Only your devices signed in to your Tailscale network (tailnet) | Anyone on the internet can reach the address, but Firehose answers only the Firehose account this install is activated under |
| **How you open it** | In a browser on your other device, or at agents.okthink.ai | From the Firehose app on a device that is not on your tailnet |
| **What Tailscale needs** | MagicDNS and HTTPS certificates turned on | Tailscale Funnel allowed for this computer in your tailnet policy |

Most people need only tailnet access. See [Connect to Firehose](/getting-started/connect/#open-firehose-from-your-other-devices) for the full setup.

Both commands change settings the server reads when it starts. If Firehose is running, the command restarts it to apply the change.

### firehose tailnet

```sh
firehose tailnet on
```

| Form | Effect |
| --- | --- |
| `firehose tailnet on` | Publishes Firehose on your tailnet and prints the address to open |
| `firehose tailnet off` | Stops publishing Firehose on your tailnet |
| `firehose tailnet status` | Shows whether tailnet access is on. This is the default when you give no action |

After `tailnet on`, Firehose prints the address, such as `https://your-computer.your-tailnet.ts.net:4801`. The address is a placeholder; yours uses your computer's Tailscale name. You can also enter the computer's name at agents.okthink.ai.

`tailnet status` prints one of:

- `On:` followed by the address and the only Tailscale account it answers.
- `Off.` followed by the address `tailnet on` would publish.
- `Partly on`. Run `firehose tailnet on` to repair it or `firehose tailnet off` to remove it.
- `Tailnet access is unavailable:` followed by the reason, such as Tailscale not running.

The **Allow my other devices** switch in **Settings** does the same thing as these commands.

### firehose public

```sh
firehose public on
```

| Form | Effect |
| --- | --- |
| `firehose public on` | Publishes Firehose on the internet through Tailscale Funnel, restarts it, and waits for the public address to answer |
| `firehose public off` | Stops publishing Firehose on the internet |
| `firehose public status` | Shows whether public access is on. This is the default when you give no action |

Public access uses port 443 of your computer's Tailscale name, so the address has no port, such as `https://your-computer.your-tailnet.ts.net`. Only the Firehose account this install is activated under can connect, and only from the Firehose app.

If `public on` stops, read its message. Common reasons:

- **Tailscale only lets its operator publish services on this machine.** Run `sudo tailscale set --operator=$USER` once, then try again.
- **HTTPS and Funnel must be allowed for this machine in your tailnet policy first.** Allow Funnel for this computer in the Tailscale admin console. The message includes a link when Tailscale provides one.
- **Tailscale already serves something else on port 443 of this machine.** Check what with `tailscale serve status`. Remove it only if you no longer need it.

## Install, update, and remove

### firehose update

Downloads the newest Firehose release, and checks its checksum and signature. From Firehose 1.6.2 on, it then hands over to the new release's installer, which switches to the release and ends with `Firehose`, the version, and `installed`. An update that starts from Firehose 1.6.0 switches by itself and ends with `Now running` and the new version.

- **Linux login service (systemd):** in Firehose 1.6.0 and later, `update` refuses while the service is running, with `Upgrade deferred: the systemd user service is active.` and instructions. Let agent turns and child tasks finish, then run `firehose update --stop-service` from a login terminal outside Firehose. It stops the service after the download is verified and starts it again on the new release. If the new release doesn't start, Firehose selects the previous release again but does not restart the service.
- **macOS login service (launchd):** `update` restarts the service on the new release and checks it. If the check fails, it switches back to the previous release and restarts the service.
- **A server you started with `firehose serve`:** `update` starts the new version and keeps the old one ready, so a new version that fails to start does not leave you without a working server.
- **No server running and no login service:** `update` only makes the new release the current one. Nothing starts. Start it with `firehose serve` or [`firehose service install`](#firehose-service). (Firehose 1.5.0 prints `Now running` here even though nothing starts.)

```sh
firehose update --check
```

| Form | Effect |
| --- | --- |
| `firehose update` | Installs the latest release if it is newer than yours |
| `firehose update --check` | Only reports whether a newer release exists. Changes nothing |
| `firehose update --stop-service` | Added in Firehose 1.6.0. Stops this install's systemd login service before installing, then starts it again. Linux only; run it outside Firehose |
| `firehose update --force` | Installs even if another `firehose` command comes first on your `PATH` |

When you are up to date, Firehose 1.6.0 prints a line such as `[update] Firehose CLI 1.6.0 is up to date (latest 1.6.0)`. When a newer release exists, it prints `[update] Firehose 1.6.1 is available (selected 1.6.0)`, then the download and switch steps if you did not pass `--check`. Firehose 1.5.0 prints `is up to date` without `CLI`, and `running` instead of `selected`. The version numbers here are examples.

If the selected release is current but the running server is a different version, `update` prints `Firehose CLI` with the version, `is current, but this installation is still serving` with the running version, and `Restart this installation through its existing service manager or foreground terminal.` It exits with an error status.

Running the installer again also upgrades Firehose. To leave Firehose 1.5.0, use the installer rather than `firehose update`. See [Keep Firehose up to date](/guides/update/) for the whole routine, including [upgrading from Firehose 1.5.0](/guides/update/#upgrade-from-firehose-150) and error messages.

### firehose uninstall

Removes Firehose from this computer. It asks before it removes anything.

```sh
firehose uninstall --keep-data
```

| Option | Effect |
| --- | --- |
| `--keep-data` | Removes the app but keeps your data, such as session history and settings, in the install folder |
| `--yes` or `-y` | Skips the confirmation question |

In order, `uninstall`:

1. Releases this computer from your Firehose account.
2. Turns off tailnet and public access, if they are on.
3. Removes the login service and stops the server and the agent daemon belonging to this install.
4. Removes the Firehose Agent skill copies that Firehose installed, unless you changed them.
5. Deletes the `firehose` command and the PATH lines the installer added to your shell profile.
6. Deletes the install folder (`~/.firehose` by default). With `--keep-data`, it deletes only the app and leaves your data there.

Without `--keep-data`, the question names your install folder: `This removes Firehose and everything in` followed by the folder's full path, `including your sessions history and settings. Continue? [y/N]`. With `--keep-data`, it reads `This removes Firehose (your data will be kept). Continue? [y/N]`. Type `y` or `yes` to continue. Any other answer prints `Nothing was removed.`

Your repositories and agent tools are not part of the install folder, and `uninstall` does not touch them. If a step cannot finish, for example because the computer is offline, `uninstall` prints a `WARNING:` line and continues. A record of each run is saved as `firehose-uninstall.log` in your system's temporary folder.

### firehose switch

**Rarely needed.** The installer and `firehose update` use this command to make a downloaded release the current one. You don't need to run it yourself.

```sh
firehose switch ~/.firehose/releases/1.5.0
```

It takes the folder of an unpacked release. If Firehose is running, it starts the new release and switches back if the new one does not start. If no server is running and no login service is set up, it only makes the release current and never starts a server; it prints `Pointed current at` with the folder and a reminder to check the ports before you start Firehose with `firehose serve` or `firehose service install`.

In Firehose 1.6.0 and later, `--no-start` changes only the `current` link: it starts and restarts nothing. With a Linux login service, the service must be stopped first, with or without `--no-start`.

### firehose migrate

**Rarely needed.** This moves the data of a Firehose that was run from a source checkout into the install folder. The installer runs it when it finds such an install. Most people never have one.

```sh
firehose migrate --from ~/code/firehose-checkout
```

The path is a placeholder for your old checkout's folder. It stops the old server and agent daemon, then moves databases, certificates, settings, and logs. Running it again skips what was already moved.

## License and version

### firehose license

```sh
firehose license status
```

| Form | Effect |
| --- | --- |
| `firehose license status` | Prints the version, the license mode, and whether the license agreement is accepted |
| `firehose license eula` | Prints the end-user license agreement and whether it is accepted on this computer |
| `firehose license eula --accept` | Records that you accept the agreement |

`license status` does not show your subscription. To activate or check your subscription, see [Activate Firehose](/getting-started/activate/).

### firehose version

Prints the installed version, distribution, and channel, followed by the update notice if a newer release is known.

```sh
firehose version
```

```text
firehose 1.5.0 (release, stable, build 0123456789ab)
```

The build ID in this example is a placeholder.

### firehose help

Prints the list of commands.

## If something goes wrong

- **`firehose: command not found`:** open a new terminal window. The installer adds `~/.local/bin` to your PATH, which takes effect in new terminals. You can also run `~/.local/bin/firehose` directly.
- **`Unknown command`:** check the spelling against [the table above](#commands-at-a-glance). The message is followed by the list of commands.
- **`Refusing to start: the release ... failed integrity verification`:** files in the installed release changed after install. Run `firehose update`, or run the [installer](/getting-started/install/) again.
- **`... can only be installed from a bundled release, not a source checkout` or a similar message:** `service`, `tailnet`, `public`, `update`, and `uninstall` work only on a Firehose installed with the installer.
- **A restart did not finish:** check `data/server-restart.log` and `logs/` in the install folder, then run `firehose restart` again.
- **`Upgrade deferred: the systemd user service is` followed by a state, or another update error:** see [Keep Firehose up to date](/guides/update/#if-something-goes-wrong).

## Continue

- [Keep Firehose up to date](/guides/update/)
- [Connect to Firehose](/getting-started/connect/)
- [Install Firehose](/getting-started/install/)
