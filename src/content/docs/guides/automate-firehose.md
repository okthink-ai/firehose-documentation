---
title: "Let agents and scripts operate Firehose"
description: "Install the Firehose Agent skill so agents can start and steer sessions, and start workflow runs from scripts."
verified: "2026-12-29"
evidence: ["auto-agent-skill-settings", "auto-agent-skill-package", "auto-api-access", "auto-workflows-api", "wf-triggers", "rv-automate-skill", "rv-automate-api", "embed-web", "embed-native", "v160-automate", "v160b-automate", "v163-automate"]
---

Ask an agent to start another session, send it a follow-up, or run a Smart Review for you. Or start a workflow run from a script. Both use the same local API, or HTTP interface, that the Firehose dashboard uses. You don't need to know how Firehose is built to use either one.

There are two ways in:

- **The Firehose Agent skill.** A *skill* is a set of instructions an agent can load when a task calls for it. Once you install this one, new Claude Code and Codex sessions know how to operate Firehose when you ask.
- **The API from your own scripts.** You send requests with a tool such as `curl` from the computer running Firehose. This page covers starting and checking [workflow runs](/guides/workflows/).

Want to send messages from your own development app? In Firehose 1.6.0 and later, follow the guide for [a local web page](/guides/embedded-chat/) or [a React Native screen](/guides/embedded-chat-native/). Both connect to a session you already have open.

## Before you begin

- Install and activate Firehose. While Firehose is not activated, its API refuses requests with HTTP status `402`.
- For the skill, have Claude Code or Codex set up as an agent in Firehose.
- For scripts, open a terminal on the computer running Firehose. The examples use `curl`, and `jq` to make the JSON responses easier to read.
- Know the address you open Firehose at on that computer. A standard install uses `http://localhost:4801`. If you installed with `--port`, use that port instead.

## Understand who can use the API

The API has no separate key or token to create, so you never paste a secret into these commands. Firehose trusts a request because of where it comes from, and the request then acts with your full authority, just like the dashboard. The skill doesn't add a separate permission for agents. An agent that uses it can do anything you could do in Firehose.

Keep these limits in mind:

- Run scripts on the Firehose computer itself, and don't publish Firehose's port to other people.
- A web page from an address Firehose doesn't recognize is refused with `Origin not allowed`.
- When you turn on [tailnet access](/getting-started/connect/#turn-on-tailnet-access), only your own Tailscale account can reach Firehose through it.

## Install the Firehose Agent skill

Firehose never installs the skill on its own. You turn it on separately for each agent.

1. Select **Settings** (the gear icon at the bottom of the icon rail on the far left), then select **Agents**.
2. Scroll to **Firehose Agent skill**. It lists **Claude Code** and **Codex**, each with its current status.
3. Next to the agent you use, select **Install**.

**Expected result:** the status changes to **Installed · up to date** and a note says, for example, **Installed. New Claude Code sessions can use it.** The folder it was copied into appears under the status. That folder is in the agent's global skills folder on the Firehose computer, such as `~/.claude/skills/firehose-agent` or `~/.codex/skills/firehose-agent`.

Only sessions you start after installing can use the skill. Start a new session to try it.

### Keep the skill up to date

The status tells you what Firehose found on disk:

| Status | What it means and what to do |
| --- | --- |
| **Not installed** | Nothing is there. Select **Install**. |
| **Installed · up to date** | This Firehose installed it and updates it each time Firehose starts. Nothing to do. |
| **Installed · out of date** | The copy is older than this Firehose's version. Select **Update**. |
| **Installed by an earlier Firehose version · up to date** or **· out of date** | An older version of Firehose installed it. Select **Update** so this Firehose keeps it current from now on. |
| **Installed by another Firehose** | A different Firehose installation put it there and won't let this one change it on its own. If it's out of date, **Update** makes this Firehose responsible for it. |
| **Installed, but edited since Firehose installed it** | Someone changed the files. Firehose no longer updates or removes them. Edit or delete the folder yourself. |
| **A skill Firehose didn't install is already at this path** | Firehose leaves it alone. Move it if you want Firehose's version. |

To stop using the skill, select **Remove** next to that agent.

## Ask an agent to operate Firehose

With the skill installed, an agent can:

- list your sessions and check whether one is busy or waiting for you;
- start a Claude Code or Codex session in an existing checkout or a new worktree;
- send a follow-up message to a session and wait for its reply; and
- start a Smart Review, ask it to review more, and read its findings.

Ask in plain words and name the exact project, branch, and task. In Codex, you can also type `$firehose-agent` to call the skill by name.

The skill tells the agent to use `https://localhost:4801/api` unless you give it another address. A standard install serves plain `http://localhost:4801`, so always include the exact address you open Firehose at in your request.

**Example request** (the project and branch are fictional):

```text
Use the Firehose Agent skill. Firehose is at http://localhost:4801.
Start a Codex session in a new worktree of /home/you/dev/greeting on a
new branch fix/blank-name based on origin/main. Ask it to make greet("")
return "Hello, guest!" and add a test. Tell me the new session's ID when
it has started. Don't send anything else.
```

**Expected result:** the agent reports that the new session started and gives you its ID. The new session appears in your **Sessions** sidebar, and you can follow it there like any other session. The agent's exact wording will vary.

The skill tells the agent to do only what you asked, to read before it changes anything, and to report back rather than answer another session's permission request or question for you. Answer those yourself in that session.

## Start a workflow run from a script

The Workflows API lets you list a project's workflows, start a run, and check its progress. It works even when **Show Workflows** is off in **Settings** > **Beta features**; that switch only shows or hides the Workflows panel. Read [Automate work with Workflows](/guides/workflows/) to learn how workflows and runs work.

Set two shell variables first. Replace the placeholders with your Firehose address and a folder inside the project's Git checkout on the Firehose computer:

```sh
API=http://localhost:4801/api
CWD=/home/you/dev/greeting   # <your-project-checkout>
```

### 1. Find the workflow's ID

```sh
curl -s --get "$API/workflows" --data-urlencode "cwd=$CWD" \
  | jq '.workflows[] | {id, name, runnable}'
```

**Expected result:** one entry for each workflow saved in the project, such as `{"id": "wf-k3j9x2", "name": "Ship it", "runnable": true}`. Use the `id` of a workflow whose `runnable` is `true`. `runnable` only tells you that the workflow has no step this Firehose can't run, such as **Integrate**. A run can still fail to start with `409 agent_unavailable` if a step names an agent or model this computer can't start.

### 2. Start a run

This example starts a run without naming a session. Firehose creates a new worktree and starts an agent in it, unless every step can run without one. The `request` text is passed to the first prompt step. The `idempotencyKey` makes a retry safe: sending the same key again returns the run it already created instead of starting another.

```sh
curl -s -X POST "$API/workflow-runs" \
  -H 'Content-Type: application/json' \
  --data-binary @- <<JSON | jq .
{
  "cwd": "$CWD",
  "workflowId": "wf-k3j9x2",
  "launch": { "request": "Make greet(\"\") return \"Hello, guest!\" and keep the fix small." },
  "idempotencyKey": "ship-it-blank-name-1"
}
JSON
```

**Expected result:** HTTP status `201` and a `run` object with an `id` such as `run-a1b2c3d4e5` and a `status` such as `active`. Note the `id` for the next step. The run also appears in the Workflows panel if you have it turned on.

To start the run about a GitHub issue instead, use `"launch": { "issueNumber": 42 }`. Firehose reads the issue with the GitHub CLI (`gh`), which must be signed in on the Firehose computer, and posts a comment on it so that teammates' Firehose installations don't start the same workflow on it.

### 3. Check progress

```sh
curl -s --get "$API/workflow-runs/run-a1b2c3d4e5" --data-urlencode "cwd=$CWD" \
  | jq '.run.status, .run.message, .error'
```

A run is finished when its status is `completed`, `merged`, or `cancelled`. In Firehose 1.6.0 and later, `merged` means Firehose matched a merged pull request to the revision the run worked on; it counts as a successful finish, like `completed`. A run that is `paused` or `blocked` is waiting for you, for example to confirm a step. `message` says why. Open the run in the Workflows panel to continue it.

### Restart a run with the current definition

Added in Firehose 1.6.0. If you changed a workflow while a run of it is `paused` or `blocked`, you can restart that run from its first stage using the workflow as it's saved now. The run keeps its ID and worktree, and a [**Latest Sol**](/guides/workflows/#let-firehose-pick-the-newest-sol-model) step keeps the model the run already picked.

1. Read the run's current position, or *cursor*:

   ```sh
   curl -s --get "$API/workflow-runs/run-a1b2c3d4e5" --data-urlencode "cwd=$CWD" | jq '.run.cursor'
   ```

2. Read the saved workflow's `digest` and the ID of its first step. Use the run's own worktree as `CWD`:

   ```sh
   curl -s --get "$API/workflows" --data-urlencode "cwd=$CWD" \
     | jq '.workflows[] | select(.id == "wf-k3j9x2") | {digest, firstStep: .steps[0].id}'
   ```

3. Send the restart, replacing the placeholders with the values from steps 1 and 2:

   ```sh
   curl -s -X POST "$API/workflow-runs/run-a1b2c3d4e5/actions" \
     -H 'Content-Type: application/json' \
     --data-binary @- <<JSON | jq '.run.status, .error'
   {
     "cwd": "$CWD",
     "action": "restartWithDefinition",
     "definitionDigest": "<digest>",
     "stepId": "<first-step-id>",
     "expectedCursor": <cursor>
   }
   JSON
   ```

**Expected result:** the status is `active`, and the run starts again from the first stage. The workflow's first step must be turned on.

If the restart would repeat a **Push** or **Create or update PR** stage that already finished, Firehose answers `409 publication_confirmation_required`. Add `"confirmPublication": true` to send it anyway. If the workflow changed again after you read its `digest`, you get `409 definition_conflict` and the run is unchanged; read the `digest` again and retry. If the run moved on after you read its cursor, you get `409 cursor_conflict`; read the cursor again.

## Start runs automatically with a trigger

A *trigger* starts runs of one workflow without you: on a schedule, when something happens on GitHub, or when another system sends a signed webhook. The app has no screen for triggers yet, so you create them with the API.

Triggers are saved on the Firehose computer where you create them. Teammates who pull your workflow don't get your triggers.

This example starts a workflow whenever someone adds the `agent` label to an issue in the fictional repository `example-org/greeting`. Firehose checks GitHub with the signed-in `gh` every 60 seconds, so your computer doesn't need a public address.

1. Create the trigger. New triggers start turned off.

   ```sh
   curl -s -X POST "$API/workflow-triggers" \
     -H 'Content-Type: application/json' \
     --data-binary @- <<JSON | jq '.trigger | {id, name, enabled}'
   {
     "cwd": "$CWD",
     "workflowId": "wf-k3j9x2",
     "name": "Fix labeled issues",
     "kind": "github",
     "config": { "repo": "example-org/greeting", "event": { "kind": "issue-labeled", "label": "agent" } }
   }
   JSON
   ```

   **Expected result:** a trigger ID such as `wt-abc123`, with `enabled` set to `false`.

2. Turn it on, replacing `wt-abc123` with your trigger's ID:

   ```sh
   curl -s -X POST "$API/workflow-triggers/wt-abc123/enable" \
     -H 'Content-Type: application/json' -d "{\"cwd\": \"$CWD\"}" | jq '.trigger.enabled'
   ```

   It starts from GitHub's current state, so issues labeled earlier don't start runs.

3. Label an issue `agent`, wait a minute or two, then list what the trigger did:

   ```sh
   curl -s --get "$API/workflow-triggers/wt-abc123/events" --data-urlencode "cwd=$CWD" | jq '.events[0]'
   ```

   **Expected result:** an event whose `outcome` is `started`, with the `runId` of the new run. The run also appears under **Runs** in the Workflows panel.

A trigger never starts the workflow again on an issue where a run of it already finished as `completed` or `merged`, even if the issue is labeled again. A cancelled run doesn't count. By default a trigger can have one open run at a time and start at most six runs an hour; an event beyond that is recorded as `skipped_busy` or `rate_limited` instead of starting a run.

Other GitHub events you can use in `"event"`:

| `kind` | Starts a run when |
| --- | --- |
| `issue-opened` | An issue is opened. Add `"label"` to require a label. |
| `issue-labeled` | An issue gets the named `"label"`. |
| `pr-opened` | A pull request is opened as ready, or marked ready for review. The run is told about the pull request but doesn't check out its branch. |
| `pr-checks-failed` | A pull request's checks fail. |
| `comment-command` | The repository's owner, a member of the organization that owns it, or an invited collaborator comments `/firehose run <workflow name or ID>` as the first line. Members and collaborators count even when they can only read the repository. |

For a schedule, use `"kind": "schedule"` with a `config` such as `{ "schedule": { "kind": "weekdays", "time": "09:00" }, "timezone": "Europe/Warsaw" }`. To run every 15 minutes, use `{ "schedule": { "kind": "interval", "everyMinutes": 15 }, "timezone": "Europe/Warsaw" }`; intervals must be at least 15 minutes. A `daily` schedule takes a `time` like `weekdays` does, for example `{ "kind": "daily", "time": "18:30" }`. To turn a trigger off, send the same request to `.../disable` instead of `.../enable`.

## If something goes wrong

| Symptom | What to do |
| --- | --- |
| The skill's status says **Could not check whether the Firehose Agent skill is installed.** | Select **Retry**. If it keeps failing, check that Firehose is running. |
| A new session doesn't seem to know about the skill | Confirm the status says **Installed** for that agent, then start a new session. Sessions that were already running don't pick it up. |
| The agent can't connect to Firehose | Tell it the exact address you open Firehose at, such as `http://localhost:4801`. |
| `curl` reports a certificate error | Your Firehose address starts with `https`. Firehose uses a local certificate, so add `-k` to `curl` for that local address only. |
| `402` with `"error": "license"` | Firehose isn't activated. See [Activate Firehose](/getting-started/activate/). |
| `400` with `"code": "not_a_work_tree"` | `CWD` isn't inside a Git checkout. Use the project's folder on the Firehose computer. |
| `404` with `"code": "not_found"` | The workflow ID doesn't exist in that project. List the workflows again and copy the `id`. |
| `409` with `"code": "duplicate_run"` or `"claimed_elsewhere"` | That workflow is already running on that issue, here or on a teammate's computer. Check the existing run instead of starting another. |
| `409` with `"code": "driven_by_other_server"` | Another Firehose server on the same computer is running workflows for this repository. The `error` message names its process, and usually its port and folder, and says what to do. |
| `409` with `"code": "agent_unavailable"` | A step names an agent or model this computer can't start, and has no backup agent that can. Read `agentProblems` in the response, then fix the workflow or install the agent. |

## Continue

- [Automate work with Workflows](/guides/workflows/) explains steps, runs, and triggers.
- [Use Smart Review](/tools/smart-review/) shows what a review produces, so you know what to ask an agent for.
- [Understand data and access](/reference/data-and-access/) explains who can act on your workspace.
