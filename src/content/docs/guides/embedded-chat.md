---
title: "Add Firehose chat to a web page"
description: "Open an existing agent conversation beside your local web app, send a test message, and request a change to a specific element."
verified: "2026-12-14"
evidence: ["embed-web"]
---

Keep your app open while you ask the agent working on it for a change. A small chat button opens the same conversation you see in Firehose. For example, you can point at a button in your reading list and ask the agent to make its label clearer.

**Availability:** You need a Firehose build with embedded chat, added after 1.5.0. For a native app, see [Add chat to a React Native app](/guides/embedded-chat-native/).

## Before you begin

Use a local development page you control and a [running session](/getting-started/first-session/) for the project. You’ll need to edit the page’s HTML. If your app uses a shared layout, edit that layout once.

Keep the widget on a private page. Anyone who can use the connected chat can read conversation history and send instructions to the agent with its existing permissions. Leave the snippet out of public builds.

## 1. Find the conversation

1. Open the session in Firehose in your browser. Check its project and branch, then read the last reply so you’ll recognize it.
2. Look at the address bar. In `http://localhost:4801/session/demo-42`, the session ID is `demo-42`. Copy just the part immediately after `/session/`, stopping at the next slash or question mark.
3. Keep the Firehose tab open so you can check your first message.

## 2. Add the chat button

If you prefer to have the agent edit the page, give it the snippet below with your session ID and ask “Add this chat widget to my local reading list page. Only load it in development. Show me how to open the page and check that the widget is absent from the public build.” Check its edits in [Diff](/tools/diff/).

To add it yourself, paste this snippet just before the closing `</body>` tag on your local page. Replace `YOUR_SESSION_ID` with the ID you copied.

```html
<script
  src="http://localhost:4801/api/embed/chat-widget.js"
  data-session-id="YOUR_SESSION_ID"
  data-title="Reading list"
  defer
></script>
```

Use the same address you use to open your Firehose server. If you connect over HTTPS or from another device, replace `http://localhost:4801` with that server’s full address, keeping `/api/embed/chat-widget.js`. On a phone, `localhost` means the phone itself.

Save the file and reload your app. Look for the chat button in the lower-right corner. You can change `data-title` to any short name. The session ID determines which conversation opens.

## 3. Check the connection

1. Select the chat button and compare the recent messages with the Firehose tab. If they differ, stop and check the session ID.
2. Type “Reply with ‘Reading list connected.’ Leave my files unchanged.” Select **Send**.
3. Check that your message appears once in the original Firehose conversation and that the reply appears in both places.

Select **Close chat** to hide the panel. Your session keeps running.

To dock the conversation on the right, add `data-layout="sidebar"` to the script tag. Add `data-initially-open="true"` if you want it open when the page loads. Use the **×** in the upper-right corner to close the sidebar.

## Ask for a change on the page

To point out exactly what you mean, add `data-page-annotations="true"` to the same script tag and reload.

1. Hold Alt on Windows or Linux, or Option on a Mac. Move the pointer over the button you want to change. Check which part of the page gets outlined.
2. Click while holding the key. Enter a note such as “Change Add to Add book so readers know what this button does.”
3. Select **Request change**. The note appears in your draft. You can add another note or remove one before sending.
4. Review the draft, then select **Send**. Check the result in your app and [review the edits in Diff](/tools/diff/).

An annotation includes the page path and details about the selected element. Avoid selecting private information.

## If you get stuck

| What you see | What to do |
| --- | --- |
| No chat button | Open the script address from `src` in the same browser. If you see a sign-in screen, connect to Firehose first. If the address returns a missing page, check the server address and whether the build includes embedded chat. |
| The session ended or a different conversation opens | Reopen the intended session in Firehose. Copy its current ID, update the snippet and reload. Waking or restarting Claude Code can change the ID. |
| The agent is still replying | Choose **Send after current reply** when available if your follow-up can wait. |
| A question or approval appears | Read it before choosing. An approval takes effect on the first press. If you see **Waiting for you in Firehose**, answer in the original tab. |
| **Not sent** | Correct the problem and select **Retry**, or **Dismiss** to let later messages proceed. If delivery is uncertain, check the original conversation before sending again. |

To remove embedded chat, delete the script tag and reload the page. To stop the agent as well, [close the session in Firehose](/guides/finish-a-task/).
