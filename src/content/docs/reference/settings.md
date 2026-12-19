---
title: "Projects, agents, and settings"
description: "Find each Settings section, from project directories and server connection to API keys, beta features, and debugging tools."
verified: "2026-12-18"
evidence: ["cfg-settings-workspace", "cfg-settings-general", "cfg-settings-account", "cfg-settings-connection", "cfg-settings-agents", "cfg-settings-voice", "cfg-api-keys", "cfg-settings-beta", "cfg-settings-debugging", "cfg-provider-launch", "rv-settings-connection-voice", "feedback-account", "throughput-beta", "v160-release-notes", "v160b-settings-network"]
---

Use this page to find a setting, see what it changes, and decide whether you need it. Most everyday work doesn’t require changing anything here.

## Open Settings

Select the gear icon labeled **Settings** at the bottom of the icon rail on the far left. On a phone, go back to the session list first; the icon rail appears only there.

Settings opens as a full page in place of the session area. Your session and any unsent draft stay as they were. On a wide screen, an index on the left lists the sections; select one to scroll the page to it. On a phone, Settings first shows the list of sections. Select one to open its page, and select **Back to Settings sections** (the arrow) to return to the list.

To leave Settings, press Escape when you aren’t typing in a field. Firehose returns you to the session you were in.

The sections, in order, are **General**, **Account**, **Connection**, **Agents**, **Voice & sounds**, **Beta features**, and **Debugging**.

Some settings belong to this device only, such as the workspace layout and every beta switch. Others are stored on the Firehose server and apply to everyone who uses it, such as project directories, API keys, and Smart Review prompts.

If you reach Firehose through the server’s public address rather than on the computer itself or over your tailnet, Settings shows only **Workspace layout**, **Account** (labeled **Team Chat** in Firehose 1.5.0), **License**, and **Server connection**. The other settings administer the computer running Firehose, so they’re available only from that computer or your tailnet.

## General

How this device lays out the workspace, where projects are found, and app updates.

### Workspace layout

Choose **Manager** or **Chat**. This changes how Firehose arranges its workspace on this device only.

### Project directories

Firehose finds projects by scanning the directories listed here. Enter a comma-separated list, such as:

```text
~/dev, ~/projects
```

These paths refer to the computer running Firehose, not the device you’re holding. `~` (your home folder) is supported. Keep existing entries you still need, then select **Save** and look for **Saved**.

If a project is missing, check its location on the server and the configured parent directory before trying [project troubleshooting](/troubleshooting/common-problems/#my-project-isnt-listed).

### Android app updates

This group appears only in the Android app. It shows the **Running bundle** and, when the server has one, the **Server bundle**. Select **Check for updates** to ask the connected server for a compatible app update. When one is found, select **Download update** (or, in Firehose 1.6.0 and later when a newer native app is needed, **Download newer APK**). See [Keep Firehose up to date](/guides/update/#update-the-android-app) for the full procedure.

## Account

Use this section to sign in to your Firehose account and check the server’s license.

### Account

In Firehose 1.6.0 and later, this group accepts the email address you used to activate Firehose so any customer can [send feedback](/feedback/#send-feedback-about-firehose). (In Firehose 1.5.0, this group is labeled **Team Chat** and accepts only addresses with Team Chat access.)

1. Enter your Firehose email address in **Email address** and select **Send code**.
2. Enter the six-digit code from your email in **Verification code** and select **Verify code**.
3. Confirm your signed-in address under **Account**. To switch accounts, select **Sign out**.

[Team Chat](/tools/team-chat/) requires separate access; if your account has it, Team Chat opens automatically once you sign in here.

### License

This group shows the license state for the server, such as **Active** with the renewal date, **Renewal pending (offline grace)** with the date it works until, **Locked**, or **Not activated**.

- **Manage subscription** opens your account page.
- **Deactivate this machine** releases the license from this computer. Firehose asks you to confirm: **Deactivate** or **Keep it active**. After deactivating, you need a new emailed code to [activate](/getting-started/activate/) again.

If the group says **The agent daemon is from a previous version; restart it when your sessions are done.**, finish your current sessions, then restart Firehose.

## Connection

Which server this app talks to and how other devices reach it.

### Server connection

This group appears in the mobile apps and the hosted web app. Enter the address of your Firehose server and select **Save and connect**.

What happens to your workspace when you switch servers depends on the app:

- **Hosted web app:** each server keeps its own stored workspace, so you can switch back later and find it as you left it.
- **Mobile apps:** the device holds one workspace. Connecting to a different address asks **Clear workspace and connect?** Select **Clear and connect** to replace the current workspace, including unsent drafts, session annotations, open files, and project ordering, or **Cancel** to stay connected where you are.

**Forget this server** deletes that server’s workspace data on this device: unsent drafts, session annotations, open files, and project ordering. It also clears the saved address. It keeps pinned checkouts stored on the server, other servers’ workspaces, and your device preferences. Firehose asks you to confirm with **Forget and clear**. If the address is managed by your app deployment, Settings says it can’t be changed or forgotten here.

See [Connect to Firehose](/getting-started/connect/) for address requirements.

### Open from your other devices

Turn on **Allow my other devices** to use Firehose from your phone or another computer on your Tailscale network. When it’s on, Settings shows the address to open, with a **Copy** button. Only the Tailscale account that owns this computer can connect.

If the group says **Restart Firehose to apply this.**, select **Restart now**. If Tailscale isn’t installed, connected, or set up with MagicDNS, the group says what to fix instead. See [Connect to Firehose](/getting-started/connect/#open-firehose-from-your-other-devices).

### Tailscale HTTPS

This group shows the status of the HTTPS certificate used for remote access. Use it to investigate a missing, expired, or mismatched certificate. When the certificate needs attention, select **Set up HTTPS** or **Renew certificate**. Select **Check again** to refresh the status. If it says **Restart Firehose to start using this certificate.**, restart Firehose.

You don’t need to change any Connection settings to complete the everyday session guides on the Firehose computer itself.

## Agents

How agent sessions are named and reviewed, and whether they can operate Firehose.

### Conversation names

Turn on **Automatically name conversations with Codex** to have Firehose give new conversations a short name. Naming uses the Codex CLI installed on the server, signed in to your ChatGPT account, and counts toward that plan’s allowance. Only the first one or two messages of a conversation are sent, and never a conversation you’ve renamed yourself. Turning it off leaves existing names alone.

### Smart Review prompts

Save focus text you often add to a review, such as checks your team always wants. Each prompt has a name (for example, `Accessibility`) and the text describing what the reviewer should look for. Select **Add prompt** to add one, **Remove** to delete one, and **Save** to keep your changes. Saved prompts appear in the **Areas of Focus** window when you start a [Smart Review](/tools/smart-review/).

### Firehose Agent skill

The Firehose Agent skill teaches agent sessions to operate Firehose through its local API: list and start sessions, send follow-ups, and run Smart Review. Firehose lists **Claude Code** and **Codex** with each one’s status.

- **Install** adds the skill to that agent’s global skills folder on the computer running Firehose. New sessions for that agent can use it.
- **Update** appears when the installed copy is out of date.
- **Remove** takes it out again.

If the status says the skill was edited after Firehose installed it, or that a skill Firehose didn’t install is already there, Firehose leaves that file alone. See [Automate Firehose](/guides/automate-firehose/) for what agents can do with it.

## Voice & sounds

Provider API keys, read-aloud voices, dictation vocabulary, and notification sounds.

### API keys

An API key is a secret that lets Firehose use a third-party service on your behalf. Since Firehose 1.2.0, you can save keys here instead of only editing the server’s environment file. Firehose stores the keys on the server, and they take effect right away.

| Key | What it enables |
| --- | --- |
| **ElevenLabs** | Reads replies aloud with ElevenLabs voices, and creates short-lived voice-session tokens for private ElevenLabs agents in Live voice. |
| **OpenAI** | Connects the GPT-Live provider in Live voice. |
| **xAI** | Starts Grok agent sessions without signing in to Grok. |

To save a key:

1. Paste the key, such as `<your-api-key>`, into the field for that service.
2. Select **Save**.
3. Check that the status reads **Saved · ends in** followed by the key’s last four characters.

To replace a key, paste the new one and select **Save**. To delete it, select **Remove**, then **Confirm remove** within a few seconds.

Keys can be changed only on the computer running Firehose or from your own tailnet connection. If a key’s status reads **Set in the server environment (locked)**, it’s set in the server’s environment file (`config.env` for an installed Firehose) or in the shell that launched Firehose. That value takes precedence. To manage the key in Settings, remove it there and restart Firehose.

Keep keys out of Chat, screenshots, and bug reports.

### Read aloud

Choose how Firehose reads replies aloud. When both are available, choose the **Provider**: **Kokoro**, which runs on the server, or **ElevenLabs**, which needs the ElevenLabs key. You can also set **Speed**, **Pauses** after a sentence or comma, and the **Voice**. If nothing is set up yet, this group explains how. See [Voice](/tools/voice/).

### Voice vocabulary

List words and phrases that voice transcription often gets wrong, such as project names and proper nouns. For example: `Bexley, Firehose, Tailscale`. Select **Save**.

### Notification sounds

Choose a sound for each agent provider, plus **Other**, and select the play button to preview it. Choose **None** to turn a provider’s sound off.

## Beta features

Features that are still being built. They may change or go away. Every switch here is off by default and applies only to the device you’re using.

| Group | Switch | What it does |
| --- | --- | --- |
| **Workflows** | **Show Workflows** | Shows the Workflows panel, and **Run workflow** in session menus and on GitHub issues. Runs already started keep going while it’s off. See [Workflows](/guides/workflows/). |
| **Team Throughput** | **Show Team Throughput** | Added in Firehose 1.6.0. Shows [weekly GitHub activity](/tools/team-throughput/) for organizations owned by the GitHub account on the Firehose computer. |
| **Sentence annotation** | **Keyboard and touch annotation mode** | Adds an **Annotate** control to Markdown files so you can select sentences with the keyboard or by touch. |
| **Live voice** | **Voice companion** | Adds a **Talk** button to the selected session. Available in the web app and on Android. See [Voice](/tools/voice/). |
| **iOS Simulator** | **Show Simulator tab** | Shows the **Simulator** tab in worktree conversations on the web. See [Simulator](/tools/simulator/). |
| **Preview browser** | **Show any site in Preview** | Web app only. Opens sites that refuse to load inside another page in a browser on the Firehose computer and streams its screen to you. See [Preview](/tools/preview/). |

Below the switch, you can choose the voice **Provider**: **GPT-Live 1**, which uses the server’s OpenAI key, or **ElevenLabs**, which connects to an ElevenLabs agent. For GPT-Live, choose a **Voice** and a **Handoff model**. For ElevenLabs, enter the **ElevenLabs agent ID** and choose **Agent access**: **Public agent** or **Private agent**. A private agent uses the ElevenLabs key saved under [API keys](#api-keys). During a call, requests you direct at the coding agent are sent to it without a confirmation step.

On devices other than Android and the web app, the **Voice companion** switch is turned off and can’t be changed, and Settings says `Voice calls are available on Android and in the web app.`

The preview browser is resource intensive: every open preview runs a browser page on the Firehose computer and streams it as video. Close a preview when you’re done with it.

If the Simulator switch is unavailable, Settings shows the reason the server gave.

## Debugging

Tools for diagnosing Firehose itself, not your project. You usually only need these when someone helping you troubleshoot Firehose asks you to use them.

- **Conversation diagnostics**: **Record and upload voice calls** sends GPT-Live call transcripts, timing, and connection-quality details to the Firehose server’s log. It’s off by default. Raw audio, credentials, and coding context are never sent. Use **Copy diagnostics** or **Clear** for the events kept on this device.
- **Waiting music preview**: plays the selected Live voice waiting track. Select **Play** or **Stop**.
- **Render highlighting**: **Render heatmap** highlights recent screen updates. It appears only in builds that support it.
- **Claude Code**: **Claude Code prompt detection** is on by default. While it’s on, Firehose shows prompt cards and delivery warnings for Claude, and blocks the composer while Claude needs input. Turning it off hides those cards and warnings; queued messages still wait until Claude is ready. Leave it on unless you’re troubleshooting.
- **Network statistics**: **Collect network statistics** records the server’s network use. It’s a server-wide setting that anyone connected to this server can change.

### Network monitor

The **Network monitor** shows the network use that **Collect network statistics** records. To open it, select the network item in the bar along the bottom of the window. Its tooltip reads **Open Network monitor**, or **Turn on Network monitoring** while collection is off; in that case Firehose first asks you to select **Turn On**.

The monitor has tabs such as **Overview**, **HTTP requests**, and **Connection health**. At the bottom:

- **Stop Network Monitoring** turns off **Collect network statistics** for the whole server and closes the monitor.
- **Save redacted report** downloads a report for the selected time window. It appears only when monitoring is supported on this server.
- **Close** closes the monitor and leaves collection on.

On a phone, the monitor opens as a sheet from the bottom of the screen.

## Agent and model

Choosing the agent and model is part of starting a session, not a Settings page. The **Choose an agent** step, the last step after you select **New session** (the **+** at the top of the **Sessions** sidebar), lets you select the provider, model, and permissions for that session.

Use [provider and usage guidance](/reference/providers-and-usage/) to confirm account readiness and interpret usage indicators. The selected provider’s models may need time to load, and a model marked unavailable can prevent the session from starting. Read its explanation and select an available option.

The wizard starts with unrestricted permissions turned on for providers that support them. Read [Choose agent permissions](/reference/agent-permissions/) for what each provider’s control means, and check the displayed value before starting.

## If something goes wrong

- **Failed to load project directories** or a save error: check that Firehose is running and that you’re connected, then reopen Settings.
- An API key error says keys can only be changed from this computer: open Firehose on the computer it runs on, or from your own tailnet address, and try again.
- A key shows as locked: remove it from the server’s environment file or launching shell, restart Firehose, and save it in Settings.
- A group you expect is missing: check whether you’re connected through a public address, which hides the server’s administration settings, or whether that group is limited to a platform such as Android or the web app.

## Continue

- [Connect to Firehose](/getting-started/connect/)
- [Choose a provider and check usage](/reference/providers-and-usage/)
- [Choose agent permissions](/reference/agent-permissions/)
