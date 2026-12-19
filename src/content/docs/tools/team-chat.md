---
title: "Team Chat"
description: "Sign in with an emailed code and send short text messages to the people who have Team Chat access."
verified: "2026-12-18"
evidence: ["auto-team-chat-panel", "auto-team-chat-sign-in", "auto-team-chat-access", "team-chat-mobile", "feedback-account", "v160-release-notes", "v160b-team-chat"]
---

Use the shared Team Chat channel to coordinate with other people who have access. To contact the Firehose team about a bug or idea, [send feedback](/feedback/#send-feedback-about-firehose) instead.

## Who can reach Team Chat

Team Chat is one shared conversation. Everyone who has Team Chat access reads and writes the same messages.

- **Access comes from an administrator.** Someone who manages Team Chat accounts has to give your email address access. Activating Firehose or paying for a subscription doesn't give you access on its own.
- **Messages aren't stored on your Firehose computer.** They go through Firehose's hosted service, so teammates see them whichever computer they run Firehose on.
- **Team Chat doesn't share your computer.** It doesn't give anyone access to your sessions, files, terminal, or Firehose server. It carries only the text you type.

## Before you begin

- Have Firehose open in a browser or the app.
- Know which email address has Team Chat access. If you're not sure, ask your administrator.
- Have access to that mailbox so you can read the code.

If Team Chat says **Team features are unavailable because Firebase is not configured.**, your copy of Firehose was built without the hosted service, and Team Chat can't be used.

## Open Team Chat

1. Open the **Sessions** sidebar by selecting the speech-bubble icon at the top of the icon rail on the far left.
2. At the top of the session list, find the **Team Chat** card. It shows the newest message, or **No messages yet**. A small dot next to **Team Chat** means there are messages you haven't seen.
3. Select **Team Chat** or the message preview beneath it. On a phone (Firehose 1.6.0 and later), either opens the conversation in place of the session list.

**Expected result:** Team Chat opens. Select **Back** to return to Sessions (on a phone, your device’s Back gesture or button also returns to Sessions; on desktop, selecting a session also closes Team Chat). Opening Team Chat keeps any unsent draft in your agent session intact—reopen that session to continue typing it.

## Sign in with an email code

You can sign in directly inside Team Chat, or under **Settings** → **Account** (labeled **Team Chat** in Firehose 1.5.0). In Firehose 1.6.0 and later, **Settings** → **Account** accepts any activated Firehose account so customers can [send feedback](/feedback/#send-feedback-about-firehose), and Team Chat opens automatically if that account also has channel access.

1. In **Email address**, enter the address that has Team Chat access, such as `alex@example.com`.
2. Select **Send code**.
3. Firehose says **If this address is eligible, we sent a six-digit code to:** followed by your address. Find the email and copy the six-digit code.
4. Enter it in **Verification code** and select **Verify code**.

**Expected result:** Firehose verifies the code and opens the conversation and message box when your account has channel access. If you signed in from **Settings** → **Account**, open **Team Chat** afterward to check access.

Use the latest sign-in code before the expiration time shown on screen (codes last ten minutes). An activation code won’t work here. Signing in to Firehose and having access to the Team Chat channel are separate steps.

Firehose remembers your sign-in on that browser or device. To sign out, open **Settings** > **Account** and select **Sign out**.

In Firehose 1.6.0 and later, signing out or switching accounts clears the previous account’s Team Chat messages, draft, unread count, and Team Chat notifications from this device. The new account’s chat shows **Connecting…** until it loads.

## Send a message

1. Select the message box at the bottom of the conversation, which shows **Message team… (Enter)** (accessible label **Message team**).
2. Type your message and press Enter, or select **Send** (the **Send** button and **Sending…** state were added in Firehose 1.6.0). Wait for **Sending…** to finish.

```text
Heads up: I'm rebasing fix/blank-name onto main. Please hold merges for 10 minutes.
```

**Expected result:** your message appears at the bottom of the conversation. A word starting with `@`, such as `@sam`, is highlighted in the message.

## What your teammates see

Each message shows its author's name, the time it was sent, and the text. Your name comes from your account's display name. If your account has no display name, your email address is shown instead. Messages that one person sends within five minutes of each other are grouped under one name.

When a teammate sends a message while you're signed in and Firehose is open, you see a short notification with their name and the start of the message. If you've scrolled up in Team Chat, a **New messages** button takes you to the newest one.

## Limits

- Messages are plain text. You can't attach files, images, or sessions.
- You can't edit or delete a message after you send it. Don't post secrets, tokens, or private customer data.
- In Firehose 1.6.0 and later, Team Chat shows the newest 100 messages (Firehose 1.5.0 loaded up to 100 messages from the start of the channel). If you scroll up, new messages don’t pull you back to the bottom; select **New messages** to jump to the latest.
- There's no online or offline indicator for teammates.
- To slow down abuse, you must wait 60 seconds between code requests, and you can request up to five codes for one address in an hour. After five wrong codes, request a new one.

## If something goes wrong

| Message | What to do |
| --- | --- |
| **Enter a valid email address.** | Check the address for typos. |
| **That code is not right. Check the six digits in your email.** | Enter the code from the newest email. Requesting a new code replaces the older one. |
| **The code expired. Request a new code.** or **Code expired. Request a new one below.** | Select **Resend code**, then enter the new code. |
| **Too many wrong codes. Request a new code.** | Select **Resend code**. |
| **Too many codes requested. Wait for the countdown before trying again.** | Wait until the button shows **Resend code** or **Send code** again. |
| **Ask your administrator for Team Chat access, then request a new code.** | Confirm which email has access. Select **Change email** if needed, then request a new code. |
| **Team Chat is not enabled for …** | Check your signed-in address in **Settings** → **Account**. Team Chat is the Firehose team’s own channel (or requires administrator access); to contact Firehose, use [Submit feedback](/feedback/#send-feedback-about-firehose) instead. |
| **Couldn’t load Team Chat. Check your connection and try again.** | Check your internet connection, then select **Retry**. |
| **Couldn’t send your message. Tap Send to retry.** | Check your draft, then select **Send** to try again. |
| **This account is disabled. Contact your administrator.** | Contact your administrator. |
| **Could not connect. Check your connection and try again.** | Check your internet connection, then try again. |
| **The code email could not be sent. Request a new code.** | Wait a moment, then request a new code. Check your spam folder too. |

## Continue

- [Find your way around Firehose](/getting-started/find-your-way/) shows where the sidebar and session list are.
- [Use Firehose on mobile web](/guides/mobile/) explains how to reach Firehose from another device you own.
