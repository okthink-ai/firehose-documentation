---
title: "Create a project from a description"
description: "Describe a small app, check where its files will go, and start an agent to build it."
verified: "2026-12-29"
evidence: ["guided-project", "v160-release-notes", "v163-create-project"]
---

Start from an idea and let Firehose create a Git project and launch a builder agent for it. In this example, you’ll ask an agent to build a reading list app, checking the destination folder before Firehose creates anything.

**Availability:** This option was added in Firehose 1.6.0. It isn't available in Firehose 1.5.0.

## Before you begin

- **A configured project directory.** Add at least one parent folder in [**Settings → General → Project directories**](/reference/settings/#project-directories). Firehose only creates projects inside a configured directory.
- **An unattended-capable provider.** The builder runs with unrestricted permissions so it can edit files and run commands without asking you first. Choose a configured provider that supports unrestricted permissions (such as Claude Code, Codex, Antigravity, Grok Build, Kiro CLI, or Pi Agent; OpenCode always asks before tool actions and can’t be used here). If you prefer to approve actions as you go, [start a regular session](/getting-started/first-session/) and choose your permissions instead.

## 1. Describe your app

1. Select **New session** at the top of the sidebar.
2. At the top of **Pick a project**, select **Create new project from a description**.
3. In the **Create new project** dialog, enter this request in **Project description**:

```text
Build a small web app called Reading List. Let me type a book title,
select Add book and see it in a list. Ignore blank titles.
Use plain HTML, CSS and JavaScript. Tell me how to open it locally.
```

## 2. Review the folder and start

1. Select **Review destination**. Under **Resolved project**, check the project **Name** and the full folder path on your Firehose computer.
2. To change where Firehose creates the folder, enter a full path inside a configured project directory in **Destination override (optional)**. Editing either **Project description** or **Destination override (optional)** clears the review, so select **Review destination** again before starting.
3. Under **Builder agent**, choose an available provider and model. If Firehose says **This provider cannot run unattended. Choose a provider that supports unrestricted permissions.**, switch providers or start a regular session.
4. Select **Create project and start builder**.

**Expected result:** Firehose initializes the Git repository at the resolved path, closes the dialog, and opens the new builder session.

When the builder finishes, follow its instructions to open the app. Add a book, then try adding a blank title. You should see only the book you entered. If you see an empty row, tell the agent exactly what happened, and [check the files in Diff](/tools/diff/) before keeping the changes.

## If the builder doesn’t start

Once Firehose creates the Git folder, the description, destination, and **Builder agent** controls lock so a retry reuses that exact folder instead of creating a duplicate.

- **The destination already exists.** Choose a different folder in **Destination override (optional)**, or close this dialog and open the existing project through **New session**.
- **Check builder.** Firehose is still checking whether the launch finished. Select **Check builder** after a moment to check again.
- **Retry builder.** The Git folder was created, but the builder did not start. Select **Retry builder** to start the builder in that exact folder. If the folder was moved or replaced and Firehose refuses to retry, inspect the folder on disk before opening it in a regular session so you keep any work already there.
- **Builder cannot be retried here.** Firehose could not confirm whether a builder started (or the run already finished starting) and will not retry automatically to avoid creating a duplicate builder. Check **Sessions** for the project first; if no session is running, open the created folder from **New session**.
