---
title: "Add Firehose chat to a React Native app"
description: "Connect a private development screen to an existing Firehose session and check that messages reach the right agent."
verified: "2026-12-29"
evidence: ["embed-native", "v160-release-notes", "v163-embed-native"]
---

Add a native chat screen inside a React Native development build so you can ask an agent for changes while testing the app on your phone. If you’re working on a website, use the [web page guide](/guides/embedded-chat/) instead.

**Availability:** The chat package and its server routes were added in Firehose 1.6.0. This page describes Firehose 1.6.3, where the package is named `@okthink-ai/firehose-embedded-chat`. It was `@okthink-ai/firehose-chat` before. To move over, remove the old dependency, install the new file, and change the name in your imports. The package has been verified in unit/component tests and an Android consumer build; it has not yet been tested on iOS.

## Check what you need

- React 19 or later and React Native 0.79 or later (Expo SDK 53 or later resolves the packed archive without extra Metro configuration).
- A Firehose server running Firehose 1.6.0 or later. Open the server’s HTTPS address on your phone first so you know the device can reach it. See [Connect from another device](/getting-started/connect/#open-firehose-from-your-other-devices).
- The Firehose chat package archive (`.tgz`). The package isn’t published on npm; obtain the archive from the Firehose build.

Keep this screen out of public builds. It opens an existing agent session, including its conversation and the ability to send instructions with the agent’s permissions. This example assumes your device can already reach your Firehose server over your tailnet.

## 1. Install the package

If you build Firehose from source yourself, run `pnpm run check:firehose-embedded-chat-package` in the Firehose repository with dependencies installed, then find the `.tgz` archive in `artifacts/firehose-embedded-chat/`.

Copy the archive into the root of your **app** project and install it, using your actual filename:

```sh
npm install ./okthink-ai-firehose-embedded-chat-0.1.0.tgz
```

## 2. Open a test conversation

1. Start a practice session in Firehose and [copy its session ID](/guides/embedded-chat/#1-find-the-conversation).
2. Save the following component as `AgentChat.tsx` in your app. Replace the placeholder `origin` with your server’s `https://` address and port, with no path or query string. Keep `transport` and `subscribe` created once (at module scope or in `useMemo`) so the app shares one WebSocket connection instead of opening a new one on every render.

```tsx
import {
  createFirehoseHttpTransport,
  createFirehoseSessionSubscription,
  FirehoseChat,
} from '@okthink-ai/firehose-embedded-chat'

const transport = createFirehoseHttpTransport({
  origin: 'https://your-computer.your-tailnet.ts.net:4801',
})
const subscribe = createFirehoseSessionSubscription({
  origin: transport.origin,
})

export function AgentChat({ sessionId }: { sessionId: string }) {
  return (
    <FirehoseChat
      transport={transport}
      subscribe={subscribe}
      sessionId={sessionId}
      title="Reading list"
    />
  )
}
```

## 3. Check the connection

1. Import `AgentChat` into a development screen and render `<AgentChat sessionId="demo-42" />` inside a full-height container, replacing `demo-42` with your session ID.
2. Compare the recent messages on your phone with the conversation in Firehose.
3. Ask the agent: `Reply with "Connected" and leave my files unchanged.`

**Expected result:** your message and the agent’s reply appear in both your development screen and the Firehose tab.

## Limits to keep in mind

- **HTTPS required.** Non-loopback origins must use `https://` with no credentials or path. Plain `http://` is accepted only for loopback development when you pass `allowInsecureLoopback: true`.
- **Text and pictures.** Agent messages render Markdown. Tool calls and thinking blocks are hidden. When your app provides an image picker, each message can attach up to ten PNG, JPEG, or WebP images of up to 10 MB each. A phone app without a picker has no attach button.
- **No offline outbox.** Unmounting the chat drops unsent messages, and failed sends do not retry automatically.
- **One agent or a list.** The example opens one session. Pass `worktree` with the absolute path of a checkout, in place of `sessionId`, to let you switch between its agents. Save the choice as the package's `README.md` describes.

## When something changes

- **The app runs in a browser.** For React Native Web on another domain, [allow that domain in Settings](/guides/embedded-chat/#let-another-website-use-the-chat). A phone app needs no entry there.
- **The phone can’t connect.** Confirm the phone can open the same `https://` server address directly. On a phone, `localhost` points to the phone itself. Keep credentials out of the server URL and source code.
- **The session has ended.** Reopen the intended conversation in Firehose and update `sessionId`. If your app builds a session picker with `fetchFirehoseChatChoices`, save the conversation’s `choice.key` (not its `sessionId`) and pass it back as `choiceKey` to resolve the current live session ID. Ask the user to pick again if that conversation is no longer available.
- **A prompt must be answered in Firehose.** Terminal-only prompts appear as a notice in the chat; switch to Firehose itself to answer them.
- **You need authentication headers, an image picker, or host update actions.** Your host app supplies those integrations. See the installed package’s `README.md` and `examples/sparkle/DevelopmentAgentChat.tsx` (note that passing `getHeaders` requires a custom `fetch` that refuses redirects).
