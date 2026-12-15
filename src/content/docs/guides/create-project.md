---
title: "Create a project from a description"
description: "Describe a small app, check where its files will go, and start an agent to build it."
verified: "2026-12-14"
evidence: ["guided-project"]
---

Start with an idea and let Firehose create a Git project for it. In this example, you’ll ask an agent to build a reading list. You can check the folder before Firehose creates anything.

This option was added after Firehose 1.5.0. The builder works unattended and can edit files and run commands without asking you first. If you prefer to approve actions as you go, [start a regular session](/getting-started/first-session/) and choose your permissions.

## Describe your app

1. Select **New session** (**+**) above **Sessions**.
2. Under **Pick a project**, choose **Create new project from a description**.
3. In **Project description**, try this request.

```text
Build a small web app called Reading List. Let me type a book title,
select Add book and see it in a list. Ignore blank titles.
Use plain HTML, CSS and JavaScript. Tell me how to open it locally.
```

## Review the folder and start

1. Select **Review destination**. Under **Resolved project**, check the name and full folder path on your Firehose computer.
2. To change the location, enter the full path to a new folder inside a [configured project directory](/reference/settings/) in **Destination override**. Select **Review destination** again after any edit.
3. Under **Builder agent**, choose an available agent and model. If the agent can’t run unattended, choose another provider or start a regular session.
4. Select **Create project and start builder**. Firehose creates the Git project and starts the agent there.

When the agent finishes, follow its instructions to open the app. Add a book, then try adding a blank title. You should see only the book you entered. If you see an empty row, tell the agent exactly what happened. [Check the files in Diff](/tools/diff/) before keeping the changes.

## If the builder doesn’t start

- **The destination already exists.** Choose a new folder or open the existing project through **New session**.
- **Check builder** checks whether the launch finished. Use it if you’re unsure whether the agent started.
- **Retry builder** reuses the folder Firehose already created. If the folder has moved or changed and Firehose refuses to retry, inspect it before opening it in a regular session. Keep any work you find there.
