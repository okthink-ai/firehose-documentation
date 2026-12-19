# Track the remaining documentation work

Use this list to complete product validation and prepare a future public release.
The local site, core guides, text exports, contributor tooling, and validation
workflow are implemented. The site is hosted at <https://firehose-docs.web.app>; no repository visibility changes have been made.

Owners below are responsibility roles, not assignments to named people. The project
maintainer can assign people when scheduling the work.

| Priority | Work | Owner role | Done when |
| --- | --- | --- | --- |
| Next | Walk through core guides in the current Firehose release | Product maintainer | Exact controls, outcomes, and recovery steps have been exercised; evidence records the release |
| Next | Test the quickstart with a new reader | Documentation maintainer | Reader finishes without coaching; hesitations lead to concrete edits |
| Next | Verify public installation and upgrade route | Product maintainer | Access, supported platforms, provider setup, and upgrade steps work from a clean environment |
| Next | Finish tool inventory | Product maintainer | Team Chat, X-Ray, Timeline, voice, and issue workflows have verified task paths; terminal and attachment guides have live validation |
| Later | Add focused guides for remaining tools | Documentation maintainer | Each has prerequisites, an example, expected output, limits, and recovery |
| Later | Test the Firehose mobile workflow on a real device | Product maintainer | Connection, session switching, input, questions, and diff review work on the target release |
| Next | Run the 1.2.0 install, activation and tailnet pages on a clean Mac and Linux machine | Product maintainer | A new reader installs (including the tmux offer), activates with an emailed code, subscribes through Checkout, connects from a phone and starts a session using only the guides; exact messages match |
| Next | Re-verify the remaining guides against Firehose 1.2.0 | Documentation maintainer | Pages that still say 1.0.1 are checked against the current release. Known changes since 1.0.1: GitHub repositories you can access appear in Pick a project and are cloned on selection, the project picker asks for a code directory when it has none, the message box has a fullscreen compose mode, Settings has API keys, and the Shaders panel is gone |
| Later | Document firehose start and firehose stop once they ship | Documentation maintainer | firehose PR #724 is released; Install lists the commands and its final message matches |
| Next | Decide whether one machine can be shared with other people | Product owner | Owner-only tailnet access is confirmed as intended, or a supported way for a teammate to connect is documented; operator wording on deeper guides (files and terminal, first session, providers, terminal) is updated to match |
| Next | Decide how the guides describe pricing and trials | Product owner | Pages either name the price and trial policy or keep pointing to the plans shown at checkout |
| Next | Decide whether the hosted app or the tailnet address is the primary remote route | Product owner | Connect leads with the chosen route |
| Next | Decide whether the hosted app should accept a port | Product owner | Installs using `--port` can use agents.okthink.ai, or the current workaround stays documented |
| Next | Decide where accounts that skip checkout learn about it | Product owner | Activation explains it without naming who qualifies |
| Next | Confirm whether Windows or WSL is in scope | Product owner | Install states the supported platforms beyond the installer's macOS and Linux check |
| Deferred | Decide repository licensing | Project owner | User chooses terms for docs, code examples, and assets; applicable license files are added |
| Deferred | Confirm public repository visibility and contribution URLs | Project owner | Explicit publication request is received and destinations are verified |
| Later | Add redirects for moved URLs and decide on a custom domain | Project owner | Firebase redirects cover moved pages; any custom domain is connected and `site` is updated |

## Close the 1.5.0 coverage gaps

The [gap analysis](gap-analysis.md) compares the guides with Firehose 1.5.0. It lists the published pages that need fixes and the new pages to write, in priority order.

Pages for every gap in that analysis were drafted on December 8, 2026 from source inspection of revision `399463fbe` (1.5.0). The Team Chat page describes only verified behavior while the machine-sharing decision is open. No page has had a live walkthrough yet.

| Priority | Work | Owner role | Done when |
| --- | --- | --- | --- |
| Next | Walk through Workflows on a disposable project | Product maintainer | Generate a workflow, revise it with the agent, run it in a new worktree, pause, retry, run to a stage, and cancel; labels and outcomes match [Generate a workflow](../src/content/docs/guides/generate-a-workflow.md) and [Workflows](../src/content/docs/guides/workflows.md) |
| Next | Walk through the other 1.5.0 pages | Product maintainer | GitHub Issues and Fix my problem, Preview, Simulator, X-Ray, Timeline, Context, Voice, Files, CLI, Update, Settings and the new providers are exercised and evidence records the release |
| Next | Decide whether the public route and the iOS app are documented | Product owner | `firehose public on` only serves the iOS app, which is TestFlight-only, so Connect leaves both out until they are generally available |
| Next | Decide whether Android app updates are in scope | Product owner | The update guide's Android section is kept or removed |
| Next | Report product issues found while writing | Product maintainer | Each is filed or confirmed as intended: `firehose shutdown` fails when typed; `firehose public on` mentions a nonexistent `firehose logs`; the Scripts palette has no visible entry point; the Android update message names a developer command; the Firehose Agent skill assumes `https://localhost:4801`; Pi's **Full Auto** checkbox changes nothing; Team Chat sign-in still mentions presence; workflow triggers have no app screen; in Smart Review, Ctrl/Cmd+F with the findings list focused may also mark the selected finding **Fix** (the key handler does not check for modifiers; source reading only, not reproduced) |
| Now | Confirm the macOS upgrade step from 1.5.0 | Product maintainer | [Update](../src/content/docs/guides/update.md) tells launchd users to leave 1.5.0 running and let the installer restart it, while Firehose `docs/releases.md` says to stop every 1.5.0 instance first; one of them is corrected |
| Next | Walk through the 1.6.0 features once 1.6.0 ships | Product maintainer | Team Throughput, embedded chat, Create new project, Codex question cards, workflow **Merged** status, Diff restore, document links and mobile Quick Open are exercised on the released build; evidence records the release tag |
| Next | Confirm two behaviors the source review could not settle | Product maintainer | What the generation workspace shows after a workflow is saved matches [Generate a workflow](../src/content/docs/guides/generate-a-workflow.md); what a Claude Code session shows when its folder was deleted is recorded in [Common problems](../src/content/docs/troubleshooting/common-problems.md) |

## Finish the October walkthroughs

The 1.5.0 guides now cover [Workflows](../src/content/docs/guides/workflows.md), [automation](../src/content/docs/guides/automate-firehose.md), [file annotations](../src/content/docs/tools/files.md) and [Team Chat](../src/content/docs/tools/team-chat.md). Use the current labels when completing these tasks from the 1.3.0 plan.

| Walkthrough | Acceptance check |
| --- | --- |
| Coordinate two issues | Use two reader-selected issues in a practice repository. Check for overlap, assign separate workspaces and show how to recover when one agent needs input. Include a working API example with the access requirements and expected results. |
| Share a workflow | Have a second checkout load a saved definition, run it with two different providers and resume after a failed step. Document prerequisites for automatic triggers separately. |
| Review writing | Start with a short article, annotate a sentence and verify the revised passage in Diff. |
| Return after a computer restart | Record the project and an unfinished task. Restart the test computer, reconnect, and verify which messages and files remain before sending another request. |

## Follow up on the critique

The [project workflow implementation](workflow-implementation.md) covers the latest critique and defines the remaining tool, persistence, account, and reader checks.

The [first implementation record](critique-implementation.md) covers the earlier critique. The [clarity implementation](clarity-implementation.md) maps the current critique, and the [reader-check worksheet](reader-check.md) defines the remaining observation tasks. The permission control capture and server diagnostic endpoint were observed on the running installation; full task outcomes still need the release walkthrough.

| Priority | Work | Owner role | Done when |
| --- | --- | --- | --- |
| Next | Observe short and long questionnaires | Product maintainer | Quick and Thorough examples record actual questions, submission message, continuation, and failure recovery on a disposable task |
| Next | Verify remote file placement | Product maintainer | An operator-provided SSH account copies the sample into the correct workspace and the local/remote/phone handoff routes complete |
| Next | Exercise provider approvals | Product maintainer | Each documented provider is installed/authenticated and enabled/disabled behavior is observed on a disposable task |
| Next | Capture review dispatch and Diff comparisons | Documentation maintainer | A fictional sample has committed and working edits plus an actual review finding; desktop/mobile captures show the verified decisions without private data |
| Next | Exercise close and lifecycle outcomes | Product maintainer | Retain/delete worktree, interrupted turn, reload, browser close, server sleep, and session restoration have recorded outcomes |
| Next | Test task-based navigation with newcomers | Documentation maintainer | Readers attempt connection, launch, Questions submission and review dispatch without coaching; observations drive revisions |

## Maintain the content

Review relevant pages with each product change. Use repeated support questions and
reader reports to choose the next examples. Recheck the inventory and runnable
examples monthly; assign page ownership when contributors join.

For a moved public page, add and verify a redirect before removing the old URL.
For each release, record the source revision, product walkthrough results, website
checks, and any remaining limitations. Do not mark work complete based only on an
updated verification date.
