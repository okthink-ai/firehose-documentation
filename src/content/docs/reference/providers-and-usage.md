---
title: "Choose a provider and check usage"
description: "Get a provider ready on the server, understand each provider’s launch controls, and distinguish usage indicators from billing."
verified: "2026-12-29"
evidence: ["cfg-provider-launch", "cfg-provider-setup", "cfg-provider-usage", "cfg-api-keys", "layout", "rv-providers-pi-error", "model-audio", "v160-providers", "v163-reference-providers", "v163-reference-claude-update", "v163-reference-antigravity-usage", "v163-reference-pi-permissions"]
---

Choose an agent provider that can do your task, get it ready on the server, and find where to check availability and usage.

A **provider** is the coding agent that does the work in a session, such as Claude Code or Codex. Firehose starts and supervises it, but the provider runs on the computer running Firehose and uses its own account.

## Start with a working account

Each provider must be installed and signed in on the computer running Firehose. Choosing its name in **New session → Choose an agent** doesn’t install it, sign in to your account, or give you access to its models. Have the person who runs the server confirm which providers are installed, which account each uses, and which models that account can access.

Choose an available model, check [permissions](/reference/agent-permissions/), and try a small request whose result you can inspect. If startup fails, report the provider, model, exact error, and last successful step. Authentication and account problems need the provider’s setup checked on the server; an unavailable model needs a supported selection.

## Get each provider ready

Firehose 1.6.3 can start sessions with these providers. The names match the provider buttons at **Choose an agent**. Run these commands in a terminal on the computer running Firehose.

| Provider | What the server needs |
| --- | --- |
| **Claude Code** | Claude Code installed and signed in. |
| **Codex** | The Codex CLI installed and signed in. |
| **Antigravity** | Google’s Antigravity CLI. Install it with `curl -fsSL https://antigravity.google/cli/install.sh \| bash`, then run `agy` once and complete Google sign-in. |
| **Grok Build** | xAI’s Grok Build CLI. Install it with `curl -fsSL https://x.ai/cli/install.sh \| bash`, then run `grok login` (or `grok login --device-auth` on a computer without a browser). Alternatively, save an xAI key in [Settings → Voice & sounds → API keys](/reference/settings/#api-keys). |
| **Kiro CLI** | Kiro CLI, installed from `https://kiro.dev/cli/`, then signed in with `kiro-cli login`. Kiro keeps its own credentials; Firehose doesn’t store them. |
| **OpenCode** | OpenCode 1.x, installed from `https://opencode.ai/docs`, with your model provider configured and authenticated in OpenCode, for example with `opencode auth login`. Firehose uses OpenCode’s own configuration and never changes it. |
| **Pi Agent** | The `pi` command. By default, Pi runs a local model through Ollama, so Ollama and the selected model (**Gemma 4 E2B** or **Gemma 4B**) must also be installed. |

When a provider is missing or not signed in, starting a session shows an error. For most providers, the error names the command to run. For Pi Agent, the error may only say **Pi runtime did not provide a pid**; check that `pi` runs in a terminal on the Firehose computer and that Ollama is running with the selected model. If Firehose still can’t find a command you just installed, restart Firehose so it picks up the new command.

### When Claude Code needs an update

In Firehose 1.6.3 and later, a notice tells you when Claude Code on that computer is older than Firehose supports. Firehose supports versions from the last three months. Do what the notice says: run the command it shows in a terminal on that computer, or restart the open sessions that still run an old version. Nothing is locked, and you can dismiss the notice.

### Use an API key for Grok

If you’d rather not sign in to Grok, save an xAI API key in Settings instead:

1. Open **Settings** and go to **Voice & sounds → API keys**.
2. Paste your key, shown here as `<your-xai-api-key>`, into the **xAI** field and select **Save**.
3. Check that the status reads **Saved**, usually followed by **· ends in** and the key’s last four characters.

The saved key applies to the next Grok session. If the key’s status reads **Set in the server environment (locked)**, the `XAI_API_KEY` value in the server’s environment is used instead; see [API keys](/reference/settings/#api-keys).

## Understand the differences that affect a task

| Choice | Practical consequence |
| --- | --- |
| Provider | Changes the agent integration, permission controls, and available capabilities |
| Model | Selects the AI system used within that provider; available choices depend on the installation and account |
| Reasoning effort, when offered | A provider/model setting, separate from permission to edit or run commands |
| Interview depth in Questions | Requests a number of questions; it is separate from model reasoning effort |

### Launch controls by provider

| Provider | Model choices | Other launch controls |
| --- | --- | --- |
| **Claude Code** | Models from your installation | **Reasoning effort** when the model offers it; `--dangerously-skip-permissions` |
| **Codex** | Models from your installation | **Reasoning effort**; **Full Auto** |
| **Antigravity** | Models from your installation, grouped | **Full Auto** |
| **Grok Build** | Models your Grok installation and account report | **Full Auto** |
| **Kiro CLI** | **Auto** by default, which lets Kiro choose, followed by specific models | **Trust all tools** and **Reasoning effort**, shown above the model list |
| **OpenCode** | **OpenCode default**, plus models OpenCode lists for this project | None; OpenCode asks before tool actions |
| **Pi Agent** | **Gemma 4 E2B** or **Gemma 4B** | None; Pi acts without asking, unless you set up Pi itself to ask |

During a session with Claude Code (tmux sessions), Codex, Antigravity, or Grok Build (when Grok reports models), you can change the model and reasoning effort from the model button below the message box (it shows the current model and effort, or **Model and effort**). Kiro’s model and effort apply only when the session starts.

OpenCode finds models for each project, because a project can add its own providers. While they load, the panel shows **Loading OpenCode models**. Select **Refresh** after changing OpenCode’s configuration. If loading fails, the panel says **Could not load OpenCode models**, offers **Retry**, and still lets you start with **OpenCode default**. If you change the project or workspace, the selection returns to **OpenCode default**.

See [Choose agent permissions](/reference/agent-permissions/) for what each permission control does.

Attachment handling also differs: an agent may receive native content or a staged file reference. Confirm it can use the material rather than assuming every provider accepts every format. These guides don’t establish a quality or speed ranking among models; compare a small representative task using your own acceptance checks.

## Choose a Codex model for your next message

In Firehose 1.6.0 and later, new Codex sessions and new Codex workflow steps default to **GPT-6.2 Sol**. (Firehose 1.5.0 defaulted to **GPT-5.6 Sol**.) If your Codex installation reports that it no longer offers the default, Firehose starts the model Codex lists instead.

1. Select the model button below the message box to open **Model and effort**.
2. Choose a model, then choose **Model default** to use its usual reasoning effort or pick a specific effort level.
3. In Firehose 1.6.0 and later, check any replacement note shown for a retired model. Firehose re-checks availability when you save.
4. Select **Confirm** (or **Cancel** to leave the setting unchanged).

**Expected result:** the new model and effort apply to your next turn. If the model you picked was retired before confirmation, Firehose refreshes the options without saving so you can choose an available model.

When Codex retires a model, a session that uses it moves to the replacement Codex names the next time the session starts or resumes a conversation thread or starts a new turn. A turn already in progress isn’t interrupted. The conversation shows a **Codex model replaced** notice that names the replacement and, when Codex reports one, the retirement date. Firehose 1.5.0 doesn’t move existing sessions this way.

If an older installation offers only an **Effort** control, use it to change effort and start a new session to switch models. For [MP3 attachments](/tools/attachments/#send-an-mp3-to-codex), make sure the model handling your next message supports audio.

## Read usage without guessing a bill

When a provider reports limit data, the status bar along the bottom of the Firehose window shows an entry for it, with the reported time windows and percentages.

| Provider | Usage indicator |
| --- | --- |
| **Claude Code**, **Codex**, **Antigravity** | A status bar entry; select it to open a detail menu |
| **Grok Build** | A status bar entry when Grok reports limits, without a detail menu |
| **Kiro CLI**, **OpenCode**, **Pi Agent** | No usage indicator in Firehose |

Antigravity’s limits belong to the account, so all its sessions share one reading. In Firehose 1.6.3 and later, Firehose reads them again only after an Antigravity turn or when you open or reload Firehose, and only when at least 15 minutes have passed since the last try. Use outside Firehose doesn’t show until the next reading. A time window whose reset time has passed shows 0% used. If a reading fails, the menu marks the last one `stale (last known good)`.

Not every provider or account supplies the same data. Missing or unknown usage is not zero usage. For providers without an indicator, check usage with the provider directly.

The **NN% context** button below the message box describes how much information occupies the model’s context window. Its **Context window** details, where available, are separate from account limits and financial charges.

For actual charges, subscription terms, and account spending controls, use the account’s billing information with its owner. This guide doesn’t verify a universal Firehose budget cap or an automatic stop at a chosen cost. If your task requires a spending boundary, have the account owner confirm where it’s enforced before running the task.

If a request reports a limit, save the message, identify the provider and account with the person who runs the server, and check any reported reset or remaining allowance. Starting more sessions doesn’t establish that an account limit has changed.

## If something goes wrong

- **The provider isn’t installed or its command isn’t found**: install it using the table above. If the error continues, restart Firehose.
- **Authentication failed or expired**: run the provider’s sign-in command on the server, such as `grok login`, `kiro-cli login`, or `opencode auth login`, then start a new session.
- **The selected model is unavailable**: choose another model from the list, or the provider’s default.
- **OpenCode models won’t load**: select **Retry**, or start with **OpenCode default**.

## Continue

- [Choose agent permissions](/reference/agent-permissions/)
- [Projects, agents, and settings](/reference/settings/)
- [Startup troubleshooting](/troubleshooting/common-problems/#start-session-is-unavailable-or-fails)
