---
title: "Add Firehose chat to a React Native app"
description: "Connect a private development screen to an existing Firehose session and check that messages reach the right agent."
verified: "2026-12-14"
evidence: ["embed-native"]
---

Give yourself a chat screen inside your development build so you can ask for changes while trying the app on a phone. If you’re working on a website, use the [web page guide](/guides/embedded-chat/) instead.

## Check what you need

- React 19 or later and React Native 0.79 or later.
- A Firehose server with embedded chat, added after 1.5.0. Open the server’s HTTPS address on your phone first. See [Connect from another device](/getting-started/connect/#open-firehose-from-your-other-devices).
- The Firehose chat package archive. It’s a file ending in `.tgz` that you get from the person building Firehose. The package isn’t published on npm.

Keep this screen out of public builds. It opens an existing agent session, including its conversation and the ability to send instructions. This example assumes your device already has access to your own server.

## Install the package

If you build Firehose yourself, run `pnpm run check:firehose-chat-package` in the Firehose source folder with dependencies installed. Look in `artifacts/firehose-chat/` for the archive.

Copy the archive into the root of your **app** project. From that folder, run the following command, using your actual filename.

```sh
npm install ./okthink-ai-firehose-chat-0.1.0.tgz
```

## Open a test conversation

1. Start a practice session in Firehose and [copy its session ID](/guides/embedded-chat/#1-find-the-conversation).
2. Save the following example as `AgentChat.tsx` in your app. Replace the example address with your server’s HTTPS address and port. Leave off the session path.

```tsx
import {
  createFirehoseHttpTransport,
  createFirehoseSessionSubscription,
  FirehoseChat,
} from '@okthink-ai/firehose-chat'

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

## Check the connection

1. Import `AgentChat` into a development screen. Render `<AgentChat sessionId="demo-42" />` in a full-height view, replacing `demo-42` with your ID.
2. Compare the recent messages on the phone with the conversation in Firehose. Ask the agent to reply with “Connected” without editing anything. Check that the message and reply appear in both places.

## When something changes

- **The phone can’t connect.** Check that the phone can reach the same server address. On the phone, `localhost` points to the phone itself. Keep credentials out of the address and source code.
- **The session has ended.** Open the intended conversation in Firehose again and replace the old session ID. If your app offers a session picker, save the conversation’s `choice.key` and use it to look up its current session ID. Ask the user to choose again if that conversation is unavailable.
- **You need sign-in or an image picker.** Your app supplies those features. The installed package’s README and `examples/sparkle/DevelopmentAgentChat.tsx` show how to connect them.
