# Maintain verified product coverage

Use this inventory to decide what can become a user guide. The initial evidence
comes from the Firehose source revision recorded in [evidence.json](evidence.json),
inspected on September 13, 2026. This is source verification, not a live product
walkthrough or a declaration of general availability in every release.

| Capability | Verified scope | Coverage |
| --- | --- | --- |
| New session | Pick a project, choose workspace, choose agent, load models, start | Quickstart and workspace guide |
| Sample file access | Server location checks and local shell recipe; SSH and operator routes documented with access prerequisites | File and terminal companion; actual remote transfer pending |
| Project creation | Configured roots, new repository and README, initial commit and recovery | Quickstart |
| Closing sessions | Retain versus delete worktree, blocked deletion and cleanup notices | Finish-task guide; destructive outcome walkthrough pending |
| Server diagnostics | GET /api/status version fields | Troubleshooting; read-only endpoint observed |
| Workspaces | Current checkout, new worktree, existing branch search | Workspace guide |
| Chat | Send, queue after current turn, interrupt, delivery notices | Chat guide |
| Diff | Changes, Commits, comparison scopes, Code and bounded previews | Diff and change-review guides |
| Clarifying questions | Launch, requested question counts, queueing, answers, continuation instruction, submit target, deletion | Questions guide |
| Smart Review | Committed branch scope and base, focus, findings, notes, triage, Act, context choice, status checks | Smart Review guide |
| Project directories | Comma-separated server paths, tilde support, Save | Settings and quickstart |
| Hosted connection | Full Tailscale hostname, HTTPS, tab scope, switching and forgetting | Connection and mobile guides |
| Mobile web | Scrollable workspace tabs and header interrupt | Mobile guide; product device walkthrough pending |
| Provider options | Launch defaults, Claude bypass flag, Codex sandbox/approval mapping, Antigravity controls | Permission reference includes source-checked approval cards; installation/authentication and live approvals pending |
| Agent Team Chat, X-Ray, Timeline, Context | Panels, tabs, visibility rules, sign-in (1.5.0 source) | Team Chat, X-Ray, Timeline, and Context guides; live walkthrough pending |
| Workflows (beta) | Beta toggle, Runs and Definitions, generation wizard and workspace, editor and step catalog, run dialog, run controls, API triggers (1.5.0 source) | Workflows and Generate a workflow guides; triggers in the automation guide; live walkthrough pending |
| GitHub issues and repositories | Issues panel, refinement, Fix my problem, Investigate, repository cloning in Pick a project (1.5.0 source) | GitHub issues guide and first-session section; live walkthrough pending |
| Preview and Simulator | Preview tab, streamed preview browser, iOS Simulator tab and requirements (1.5.0 source) | Preview and Simulator guides; live walkthrough pending |
| Files, navigation, CLI, updates | File viewer, annotations, Quick Open, shortcuts, every CLI subcommand, update notices and restart (1.5.0 source) | Files, keyboard and navigation, CLI, and update guides |
| Terminal | Shell/kind/cwd controls, warnings, drawer versus tab close, detached cleanup | Terminal guide; live command and reconnect walkthrough pending |
| Attachments | Picker, staging, upload/removal, ignore action and delivery retention | Attachment and data guides; live upload/delivery pending |
| Usage and context | Provider footer window indicators and context menu | Provider guide; actual billing and spending controls unverified |
| Session persistence | Managed restore and browser-state storage paths | Return-to-work guide; live provider restart matrix pending |
| Voice | Dictation via local Whisper, read aloud, sounds, GPT-Live (beta), API keys (1.5.0 source) | Voice guide; live walkthrough pending |
| Team Throughput (1.6.0, beta) | Opt-in per device; GitHub organization owners only; eight weeks of issue, review and merge counts, calendar, agenda, open PRs, repository filter | [Team Throughput](../src/content/docs/tools/team-throughput.md); live walkthrough pending |
| Embedded chat (1.6.0) | Web widget and sidebar from a Firehose-origin iframe; `@okthink-ai/firehose-chat` for React Native, packed rather than published | [Embedded chat](../src/content/docs/guides/embedded-chat.md) and [React Native](../src/content/docs/guides/embedded-chat-native.md) guides; live walkthrough pending |
| Create a project from a description (1.6.0) | Destination preview, `git init`, one unattended builder session, locked-folder retry | [Create a project](../src/content/docs/guides/create-project.md); live walkthrough pending |
| Workflow merge reconciliation (1.6.0) | **Merged** run status and pull request link from the 100 most recently merged pull requests per repository | [Workflows](../src/content/docs/guides/workflows.md); live walkthrough pending |
| Installation and upgrades | Source README still includes private package prerequisites | Public installation route pending verification |

Do not carry historical limitations from `docs/worktrees.md` in the source repo
into these guides: the current wizard includes existing branch selection. Likewise,
provider names in old integration documents do not establish that those providers
are launchable in the current UI.

For a new capability, verify its prerequisites, entry point, input, result, limits,
and recovery path. Add it to the user tool overview only when those facts are clear.
Record a shipping/version caveat if source and released builds differ.
