---
title: "Help improve these guides"
description: "Prepare a useful documentation correction or a request for a missing example."
verified: "2026-12-16"
evidence: ["editorial", "fix-feedback", "feedback-account"]
---

Help the next reader by describing a confusing instruction, a broken example, or a missing topic.

This page is about feedback on these guides. To report a problem with Firehose itself or suggest a feature, [send feedback from the app](#send-feedback-about-firehose).

## Prepare a correction

Record the page title and the step you were following. Describe the result you expected and what actually happened. If a control has a different label, include the label you see and the Firehose version, if available.

A useful report looks like this:

```text
Page: Start your first session
Step: Choose where the agent works, step 4
Expected: Find Current checkout
Observed: [the label or error I actually see]
Environment: [desktop or mobile web, browser, Firehose version if known]
Suggested correction: [the wording or extra step that would help]
```

If you need server version information, follow the [diagnostic steps](/troubleshooting/common-problems/#i-need-to-report-a-problem). If a version is unavailable, say so; the exact control label and error still help.

Remove credentials, private repository content, and personal machine names from examples before sharing them.

## Request a missing topic

Describe the task you want to finish and where you got stuck. “How do I continue an existing branch?” is easier to turn into a useful guide than “Add more advanced docs.”

Share your report through the channel where you received these docs, or give it to the person maintaining your Firehose setup. A public issue destination will be linked when this documentation repository is ready for release.

## Send feedback about Firehose

Use **Submit feedback** in Firehose to send a bug report, an idea, or another message straight to the Firehose team. This is separate from feedback on these guides.

The new **Account** sign-in, added after 1.5.0, lets you send feedback without Team Chat access. If Firehose asks you to sign in, select **Open account settings** or open **Settings** → **Account**. Enter the email you used to activate Firehose, select **Send code**, enter the six-digit code from your email, and select **Verify code**. Return to the status bar to send your feedback.

If you see **No Firehose account uses this email address**, check the address you used to activate Firehose.

1. Select **Submit feedback** in the status bar at the bottom of the window.
2. In **Send feedback**, choose a **Type**: **Bug**, **Idea**, or **Other**.
3. Write your **Message**, up to 4,000 characters. For a bug, say what happened and what you expected instead.
4. Optionally, turn on **Include app diagnostics**. Select **Preview what's sent** to see exactly what is included. Diagnostics cover the app version, the current screen, connection status, counts, and non-secret preferences. They never include messages, drafts, files, credentials, or server addresses.
5. Select **Send feedback**.

**Expected result:** **Feedback sent** appears with a **Reference ID**. Keep that ID and mention it if you follow up.

Your message, account email, and account identifier go to the Firehose team, who receive it as an issue in their private tracker. You do not get a link to that issue. Remove credentials and private repository content from your message before sending.

## Read with an agent

Use the [documentation index](/llms.txt) to find plain Markdown pages, or [read all guides as text](/llms-full.txt). These are generated from the same source as the website.

Readers and agents should treat sample prompts as examples to adapt. Follow your own task’s constraints and check results against the relevant project.
