# Documentation gap analysis for Firehose 1.5.0

Use this analysis to choose the next pages to write or revise. It compares the
user guides in `src/content/docs/` with the Firehose source at `okthink-ai/agent-manager`
`origin/main` revision `399463fbe` (December 1, 2026; release 1.5.0), inspected on
December 8, 2026.

This analysis comes from reading the source, including `CHANGELOG.json`, the workspace tab list, Settings sections, the provider catalog, and the CLI usage text. It is not a live walkthrough. Every proposed page still needs the
verification described in [product-inventory.md](product-inventory.md) before it is published.

## Status

On December 8, 2026, every published-page fix and every new page in sections 1 and 2 was drafted from source inspection, except where a writer found the proposed content misleading (the public route and iOS sign-in in Connect). The [backlog](backlog.md) tracks live walkthroughs and the product decisions that remain.

## Firehose 1.6.0

On December 18, 2026, the 1.6.0 release notes were checked against the docs and against okthink-ai/firehose `main` at `0eca809`, where every listed pull request is merged.

- **Already covered** by the post-1.5.0 docs update (#11): Team Throughput, embedded chat for web and React Native, creating a project from a description, Codex question cards, workflow **Merged** status, per-session Diff restore, workspace document links, mobile Quick Open from session search, Codex **Work** grouping, MP3 audio for Codex, the Codex model picker and retirement handling, Claude **Latest prompt**, Submit feedback sign-in, Team Chat mobile navigation and newest 100 messages, PID-reuse recovery, Android update reliability, and Claude Code **Review your answers** screens.
- **Closed on December 18:** pages now name Firehose 1.6.0 instead of "builds after 1.5.0"; Workflows adds the 100-merged-pull-request window and that triggers treat a merged run as finished successfully; the Firehose API docs list `merged`; the providers page names **GPT-6.2 Sol** as the Codex default.
- **Left out on purpose:** faster startup, bottom-sheet dialogs, Android status-bar icons, the thinking animation and Stop position, the daemon disconnect fix, and the Android toast crash fix change no user steps.
- **Changes merged after the release notes (closed on December 18):** 19 more changes on `main` ship in 1.6.0. Docs now cover the 1.5.0-to-1.6.0 upgrade steps, `firehose update` refusing while the systemd service runs and `--stop-service`, the verified service restart and its new messages, the new `update`/`switch` output, the Network monitor, chat download cards, **Work** grouping for Codex subagents and Antigravity, embedded-chat send states, Android Enter adding a new line, Team Chat clearing on sign-out, **Latest Sol** and file-only workflow settings (**Review focus**, `requireValidation`), and `restartWithDefinition`. Fast Quality is a workflow file in Firehose's own repository, not a built-in, so it is not documented.
- **Before publishing:** 1.6.0 was not tagged yet and `CHANGELOG.json` had no 1.6.0 entry. Publish these pages when the release ships. Install now links to the latest release's APK.

## Summary

The guides were written against Firehose 1.0.1 and partly updated for 1.2.0.
Since then, releases 1.2.1 through 1.5.0 have shipped about 20 features and 50
improvements. The documentation is strong on the core loop: install, connect,
start a session, chat, review the diff, and finish. Coverage of anything added
after September drops off sharply.

| Area | Product surface (1.5.0) | Documented | Gap |
| --- | --- | --- | --- |
| Getting started | Installer, activation, tailnet, Welcome tutorial, public route | Install, activate, and tailnet are covered; the Welcome tutorial and the public route are not | Medium |
| Session workspace tabs | 12 tabs: Chat, Diff, Smart Review, Ask me, X-Ray, Timeline, Context, Preview, Simulator, Claude Code, Codex CLI, Terminal | 5 have full guides; X-Ray, Timeline, Context, Preview, and Simulator have none | High |
| Agent providers | 7 startable: Claude, Codex, Antigravity, Grok, Kiro, OpenCode, Pi | 3 in the permissions reference | High |
| Workflows and issues | Workflows (beta) dashboard, generation, GitHub triggers, Issues panel, Fix my problem, Investigate | None | High |
| Settings | Full-page Settings with seven sections: General, Account, Connection, Agents, Voice & sounds, Beta features, Debugging | Project directories, agent and model, connection, Tailscale | High |
| Voice and audio | Audio panel, transcription, text to speech, GPT-Live (beta), ElevenLabs, turn sounds | None | Medium |
| Navigation aids | Quick Open, Command palette, Scripts palette, File viewer with annotations, session jump | None | Medium |
| CLI | 15 subcommands | 4 in the Install table | Medium |
| Updates and releases | Update-available notice, Changelog panel, `firehose update --check`, in-app server restart | Only `firehose update` | Medium |
| Feedback | In-app **Send feedback**, filed as a GitHub issue | Docs feedback only | Low |
| Native apps | iOS TestFlight client, sideloaded Android APK with OTA updates | None | Scope decision needed |

## 1. Fix what is already published

These pages may now give wrong instructions. Fix them before adding new pages.

| Page | Problem | Change |
| --- | --- | --- |
| `getting-started/connect.md` | Pinned to 1.0.1. Does not mention `firehose public on`, which reaches an installation from the Firehose app over the internet, or iOS app sign-in to an account's servers (1.5.0) | Re-verify against 1.5.0. Add the public route once the product owner decides which remote route comes first (see the backlog) |
| `getting-started/install.md`, `activate.md` | Pinned to 1.2.0. Promotion codes at checkout (1.5.0) are not mentioned | Re-verify; add the promotion-code field to the Subscribe step |
| `getting-started/install.md` command table | Lists `status`, `update`, `tailnet`, `uninstall` only. The backlog waits for `firehose start`/`stop`, but the CLI now ships `restart`, `shutdown`, `service install\|uninstall`, `public`, `license`, `version`, `update --check`, and `uninstall --keep-data` | Keep the four everyday commands on Install; move the full list to a new CLI reference (2.10). Update the backlog item about `start`/`stop` |
| `reference/agent-permissions.md`, `reference/providers-and-usage.md` | Cover Claude, Codex, and Antigravity. Grok, Kiro (1.4.0), OpenCode, and Pi can also start sessions. Kiro shows launch settings before the model list; OpenCode has its own settings panel | Add a section for each startable provider, or state which providers are verified. Kimi is listed but cannot start sessions; leave it out |
| `reference/settings.md` | Describes the old Settings panel. Since 1.3.0, Settings is a full-page workspace with seven sections. API keys (1.2.0) now sit under Voice & sounds | Rewrite as a section-by-section reference (2.6) |
| `getting-started/find-your-way.md`, `guides/return-to-work.md` | Since 1.4.0 the sidebar shows only running sessions, and opening a paused link resumes the live run instead of waking a duplicate. The mobile switcher puts the current session first | Explain where paused sessions go and how to bring one back |
| `guides/make-a-change.md`, `guides/finish-a-task.md` | Since 1.3.0, **Commit** repairs pre-commit hook failures and tries again instead of stopping | Describe what the reader sees and how to check the repaired commit |
| `tools/chat.md` | Missing 1.4.0 behavior: Stop reports whether the interrupt worked, and earlier history loads as you scroll back | Add both to the follow and interrupt sections |
| `tools/terminal.md` | Up to 24 terminals (was 5); a failed terminal explains why and how to get it back (1.2.2); symlinked project folders open correctly (1.4.0) | Update limits and add the recovery message |
| `tools/smart-review.md`, `tools/questions.md` | Shared start screen (1.3.0); saved team Smart Review prompts and per-model Ask me (1.2.3) | Update the start-screen steps and add saved prompts |

## 2. Write new pages

Several new features must be turned on first. **Settings > Beta features** holds
the switches for Workflows, annotation mode, GPT-Live, the iOS Simulator, and the
preview browser. Each page for one of these features needs a "Turn it on" step and a beta notice.

Ordered by user impact. Each page follows the page pattern in
[CONTRIBUTING.md](../CONTRIBUTING.md): outcome, prerequisites, steps, expected
result, recovery.

### High priority

**2.1 Automate work with Workflows (beta)** (`guides/workflows.md`, plus a `tools/workflows.md` reference if it grows)
Workflows chain agent steps into one run. A GitHub event can start a run, and
the run claims its issue so teammates do not repeat it. Since 1.5.0, Firehose can generate
project-owned workflows from repository context, with an editable, validated
brief and a live generation workspace. There is also an app-wide dashboard with stage
controls. Document: when to use a workflow instead of a session; generating one;
editing the brief; starting a run manually and from GitHub; watching stages;
stopping or retrying a stage; and what *beta* means. Source: `apps/expo/src/features/workflows`,
`docs/workflows-api.md`.

**2.2 Work from GitHub issues** (`guides/github-issues.md`)
Covers the Issues panel: browsing, closing and reopening issues (1.5.0), and the
issue-attached AI refinement conversation. Includes the **Investigate** action and
**Fix my problem**, a single durable run that takes a report through an issue, an
implementer, and a workflow. Also cover the GitHub prerequisites shared with
2.3. Source: `components/IssuesPanel`, `components/FixProblem`, `features/investigations`.

**2.3 Start from a GitHub repository** (section in `first-session.md` or `guides/prepare-project.md`)
Since 1.2.0, repositories you can access appear in **Pick a project**, and picking
one clones it. The picker also asks for a code directory when none is set. Document
how GitHub access is granted, where the clone lands, and what to do when a
repository is missing.

**2.4 Preview your app** (`tools/preview.md`)
The **Preview** tab (1.4.0) shows dev servers on the Firehose machine from any device.
For sites that refuse to be framed, it falls back to a browser streamed from that machine.
Document opening a URL (http/https optional), the streamed fallback, and the "preview
browser could not start" message with its install hint. Then connect the page to
`guides/project-workflow.md`, which today has readers check fixes outside Firehose.
Source: `docs/web-preview.md`, `components/PreviewUrlModal`.

**2.5 Choose a provider: Grok, Kiro, OpenCode, Pi** (extend the two provider references)
For each provider: what to install and authenticate on the server, launch controls,
permission options (`supportsUnrestrictedPermissions`), usage indicators, and known
limits. Source: `lib/provider-catalog.ts`, `components/ProviderSettings/*`,
`docs/{grok-build,kiro-integration,opencode-integration,pi-agent-integration}.md`.

**2.6 Settings reference** (rewrite `reference/settings.md`)
Write one section for each part of Settings:

- **General**: appearance, project directories, Android updates.
- **Account**: Team Chat sign-in and license.
- **Connection**: server, tailnet access, Tailscale HTTPS.
- **Agents**: conversation naming, saved review prompts, the Firehose Agent skill.
- **Voice & sounds**: API keys, read-aloud, dictation vocabulary, audio.
- **Beta features**: Workflows, annotation mode, GPT-Live, iOS Simulator, preview browser.

Explain where API keys are stored (by Firehose, not only in the environment file)
and which features each key enables. Mark **Debugging** as diagnostics for Firehose itself.

### Medium priority

**2.7 Understand what the agent did: X-Ray, Timeline, Context** (`tools/xray.md`,
`tools/timeline.md`, `tools/context.md`)
These are already on the backlog. Each tab answers a recognizable question: what
the agent is doing now, what happened when, and how full the context is. Source:
`docs/xray.md`, `docs/context-analysis.md`, `components/TimelinePanel`, `components/ContextPanel`.

**2.8 Use your voice** (`tools/voice.md`)
Covers dictating messages, hearing replies (text to speech), turn-completion sounds,
GPT-Live calls (beta), and choosing ElevenLabs as the voice provider. Explain the
API key each option needs and what the Audio panel shows when nothing is set up.
Source: `docs/voice-transcription.md`, `docs/text-to-speech.md`,
`docs/elevenlabs-live-voice.md`, `docs/turn-completion-sounds.md`.

**2.9 Move around quickly** (`reference/keyboard-and-navigation.md`)
Covers Quick Open, Command palette, Scripts palette, session jump and the mobile
Quick Switch, and the keyboard shortcuts for each. No page currently lists shortcuts.

**2.10 Command-line reference** (`reference/cli.md`)
Every `firehose` subcommand, with its options and one example. Cover what
`restart` and `shutdown` affect, when to use `service install`, the difference
between `tailnet` and `public`, and `uninstall --keep-data`.

**2.11 Keep Firehose up to date** (`guides/update.md`)
Explain the update-available notice in the dashboard, the Changelog panel,
`firehose update --check` and `firehose update`, the guarded in-app server restart button, and how to
confirm the running version (`firehose version`, `/api/status`). Link it from the
reactivation and troubleshooting sections.

**2.12 Read and annotate files** (`tools/files.md`)
Covers the File viewer, sentence annotation by keyboard and touch (1.3.0), sending
annotations to the agent, and downloading a file to your device.

**2.13 Team Chat** (`tools/team-chat.md`)
This is on the backlog. Team Chat gained email-code sign-in in 1.3.0. This page
depends on the backlog decision about sharing one machine with other people.

**2.14 Watch an iOS Simulator** (`tools/simulator.md`)
The **Simulator** tab mirrors an iOS Simulator running on the Firehose machine, so
you can check an app's screen from any device. It is a user feature, not
developer-only. Document turning it on in **Settings > Beta features**, the
requirements (a macOS server with the supported Xcode and iOS runtime), why the tab
is hidden on other servers, and what to do when the version check fails. Source:
`docs/ios-simulator-mirror.md`, `components/SimulatorMirror`.

**2.15 Let agents and scripts operate Firehose** (`guides/automate-firehose.md`)
The Firehose API and the opt-in Firehose Agent skill are user features: you do not
need to be a Firehose developer to use them. In **Settings > Agents**, you can install
the skill separately for Claude Code and for Codex, which lets those sessions operate
Firehose through its HTTP API. Document installing and updating the skill, what an
agent can then do, and the Workflows v1 API for starting runs from scripts, with
safe examples and placeholder tokens. Source: `docs/firehose-agent.md`,
`docs/workflows-api.md`.

### Low priority or scope decision first

| Topic | Decision needed before writing |
| --- | --- |
| Welcome tutorial (1.5.0) | Short mention in Find your way: what it shows and how to reopen it |
| Send feedback in the app (1.5.0) | Add to `feedback.md` beside documentation feedback; say that a GitHub issue is created and what gets attached |
| Host monitoring footer (CPU, memory, disk %) | One section in troubleshooting: "the machine is out of disk" |
| Recurring prompts | Confirm the feature is user-facing, then decide on a page |
| iOS app and Android app | Product owner: is either generally available? If so, write `getting-started/apps.md`; if not, keep them out |
| Claude Code and Codex CLI tabs | Explain the raw provider tabs in the Terminal guide |

## 3. Structural gaps

- **Troubleshooting is one page.** Split it by symptom as new areas land: connection, activation and billing, providers, preview, and workflows. Add one entry each for the new 1.3.x–1.5.0 error messages (invalid session folder, preview browser missing, Claude process not discovered after reboot).
- **No "What's new" page.** Add a short page per minor release that links each change to its guide. This also makes version pins like "This page describes 1.0.1" easier to keep current.
- **The tool overview lags the product.** `tools/overview.md` should list every workspace tab and sidebar entry point, and mark which ones are beta.
- **Product inventory is stale.** Update [product-inventory.md](product-inventory.md) and [evidence.json](evidence.json) to the 1.5.0 revision as pages are re-verified.

## Suggested order

1. Re-verify and fix the published pages in section 1. This is mostly a single 1.5.0 walkthrough.
2. Settings reference (2.6) and providers (2.5): other pages link to them.
3. Workflows, GitHub issues, and GitHub repositories (2.1–2.3): the headline 1.3–1.5 features.
4. Preview (2.4), then the medium-priority pages.
5. Ask the product owner about the scope decisions in the low-priority table.
