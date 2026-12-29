---
title: "Add Firehose chat to a web page"
description: "Open an existing agent conversation beside your local web app, send a test message, and request a change to a specific element."
verified: "2026-12-29"
evidence: ["embed-web", "v160-release-notes", "v160b-embedded-chat", "v163-embed-widget", "v163-embed-domains"]
---

Keep your local web app open while you ask the agent working on it for changes. A small chat button opens the same conversation you see in Firehose, and optional page annotations let you point at a specific element—such as a button in your reading list—and ask the agent to update it.

**Availability:** Embedded chat was added in Firehose 1.6.0. This page describes Firehose 1.6.3. For a React Native app, see [Add Firehose chat to a React Native app](/guides/embedded-chat-native/).

## Before you begin

- A local development page you control and can edit (for an app with a shared layout, edit that layout once).
- A [running Firehose session](/getting-started/first-session/) for the project.
- Your Firehose server address from the browser tab where Firehose is open (`http://localhost:4801` on a standard local install, or `https://...` if you enabled HTTPS or connect over your tailnet).

Keep the widget on a private development page only. Anyone who can use the connected chat can read conversation history and send instructions to the agent with its existing permissions. Leave the snippet out of public builds.

## 1. Find the conversation

1. Open the session in Firehose in your browser. Check its project and branch, then read the last reply so you’ll recognize it.
2. Look at the address bar. In `http://localhost:4801/session/demo-42` (or `https://localhost:4801/session/demo-42` with HTTPS), the session ID is `demo-42`. Copy just the part immediately after `/session/`, stopping at the next slash or question mark.
3. Keep the Firehose tab open so you can confirm your first message arrives in the right session.

## 2. Add the chat button

If you prefer to have the agent edit the page, give it the snippet below with your session ID and ask: “Add this chat widget to my local reading list page. Only load it in development. Show me how to open the page and check that the widget is absent from the public build.” Review its edits in [Diff](/tools/diff/).

To add it yourself, paste this snippet just before the closing `</body>` tag on your local page. Replace `YOUR_SESSION_ID` with the ID you copied, and replace `http://localhost:4801` with the exact address you use to open Firehose if it differs (for example, an `https://` address or a custom port):

```html
<script
  src="http://localhost:4801/api/embed/chat-widget.js"
  data-session-id="YOUR_SESSION_ID"
  data-title="Reading list"
  defer
></script>
```

Keep `/api/embed/chat-widget.js` at the end of `src`. If you open your local app from a phone, remember that `localhost` on a phone refers to the phone itself; use your server’s reachable HTTPS address instead.

Save the file and reload your app.

**Expected result:** a floating chat button appears in the lower-right corner. You can set `data-title` to any short name; `data-session-id` determines which conversation opens.

## 3. Check the connection

1. Select the chat button and compare the recent messages with your open Firehose tab. If they don’t match, stop and check `data-session-id`.
2. Type `Reply with "Reading list connected." Leave my files unchanged.` and select **Send**.
3. Confirm that your message appears once in the Firehose tab and that the reply appears in both places.

Select **Close chat** (or select the floating button again) to hide the panel. Your session keeps running in Firehose.

To dock the conversation along the right edge instead of floating, add `data-layout="sidebar"` to the script tag. Add `data-initially-open="true"` to open it when the page loads. In sidebar layout, select the **×** button in the upper-right corner to close the panel. In Firehose 1.6.3 and later, you can also drag the sidebar's left edge to change its width. Double-click the edge to reset it.

## Try the new chat page

Firehose 1.6.3 includes a second, newer chat page. To use it, add `data-chat="next"` to the same `<script>` tag and reload. It uses the same session ID and keeps your unsent annotations.

It adds these:

- The header shows the conversation's topic, with the agent's model and effort.
- You can highlight text in a message, press **X** or select **Annotate**, and write a note about it.
- A message can carry up to ten pictures. You can paste them or pick files, and **Draw** on one before you send it.

The new page doesn't take screenshots that come with a page annotation.

## Ask for a change on the page

To point directly at an element or text passage on your page, add `data-page-annotations="true"` to the same `<script>` tag and reload.

1. Hold **Alt** (Windows or Linux) or **Option** (Mac) and move the pointer over the element you want to change. Check the outline around it. While holding the key, press **↑** or **↓** to move the outline to a parent or child element, or select text first to capture a specific passage.
2. Click while holding **Alt** or **Option**. In the **Note** field, enter something such as: `Change Add to Add book so readers know what this button does.`
3. Select **Add to draft**, or press **Ctrl+Enter** (**Cmd+Enter** on Mac). Select **Discard** to drop the note. The note is added to your chat draft and the chat panel opens. You can annotate more elements or remove a note from the draft before sending.
4. Review your draft, then select **Send**. Check the updated page and [review the edits in Diff](/tools/diff/).

In Firehose 1.6.3 and later, you can also press **A** outside a text field to keep selecting without holding a key. Press **A** again or **Escape** to stop. On a touch screen, select **Annotations** in the lower-left corner, then **Select on page**, and tap the element.

Each annotation includes the selected text, or the visible text of the element. The editor shows it under **Sent to the agent with your note**. Avoid annotating private information.

## If you get stuck

| What you see | What to do |
| --- | --- |
| No chat button | Open the `src` URL directly in the same browser. If you see a certificate warning or sign-in screen, accept or connect to Firehose first. If it returns a missing page (`404`), check the server address, scheme (`http://` vs `https://`), and whether your Firehose build includes embedded chat. |
| The session ended or a different conversation opens | Reopen the intended session in Firehose, copy its current session ID from the address bar, update `data-session-id`, and reload. Waking or restarting Claude Code creates a new session ID. |
| The agent is still replying | Check **Send after current reply** when available so your follow-up queues until the current reply finishes. |
| A question or approval appears | Read it carefully before choosing—an approval takes effect on the first press. If the card shows **Waiting for you in Firehose**, answer it in the Firehose tab instead. |
| **Not sent** | Fix the cause and select **Retry**, or select **Dismiss** to unblock later messages (an earlier failed send holds newer messages behind it). If you’re unsure whether a message arrived, check the Firehose tab before retrying. |
| **Waiting to send…**, **Sending…**, or **Queuing…** | Wait. Messages go out one at a time, in the order you sent them. **Queued** means the message will reach the agent after its current reply. |
| **Blocked by an earlier send.** | An earlier message failed or couldn’t be confirmed. Resolve that message first, or select **Dismiss** on this one to drop it. |
| **Checking delivery…** | Wait. The message may have arrived, so the chat looks for it and doesn't send it again. Later messages wait up to 30 seconds. |
| **Message delivery could not be confirmed.** | Check the session in Firehose before you send the message again. This row offers only **Dismiss**, not **Retry**, so you don’t send it twice. |
| **Dismiss to resume sending waiting messages.** | Select **Dismiss** on that message to let the messages behind it send. |

## Let another website use the chat

The script above needs no extra setting. A website that connects to your Firehose directly, such as one built with the [chat package](/guides/embedded-chat-native/), has to be allowed first. In Firehose 1.6.3 and later:

1. Open **Settings → Connection** and find **Allow these domains to embed chat**.
2. Enter a domain such as `notes.example.com`, or paste a page's address.
3. Select **Add domain**. It works right away. To take access away, select **Remove** beside the domain.

An address needs HTTPS unless it is on this computer (`localhost`), and `*` doesn't work. You can add up to 50. Only you can see or change the list, on the Firehose computer or from your own device over Tailscale.

**Add only websites you trust.** When you open one of them on your own devices, it can read every conversation and send messages to your agents, which can run commands.

To remove embedded chat, delete the `<script>` tag and reload the page. To stop the agent too, [close the session in Firehose](/guides/finish-a-task/).
