---
title: "Use your voice"
description: "Dictate messages, hear agent replies read aloud, choose notification sounds, and talk to your agents with the beta voice companion."
verified: "2026-12-29"
evidence: ["vf-voice-settings", "vf-api-keys", "vf-dictation", "vf-read-aloud", "vf-notification-sounds", "vf-live-voice", "rv-voice-stt-check", "v163-voice-settings"]
---

Use Firehose hands-free or eyes-free. You can dictate a message instead of typing it, have agent replies read aloud, pick a sound for each agent so you know who finished, and, as a beta feature, call a voice companion that reports on a session and passes requests to its agent.

Each option needs something different on the Firehose server. Start with the table, then jump to the section you need.

| You want to | What it needs | Where it works |
| --- | --- | --- |
| [Dictate a message](#dictate-a-message) | A local speech-to-text server (Whisper) | Web app, in a browser that allows microphone access |
| [Hear replies read aloud](#hear-replies-read-aloud) | The local Kokoro voice server, or an ElevenLabs API key | Web app |
| [Hear a sound when an agent finishes](#choose-notification-sounds) | Nothing extra | Web app |
| [Talk to the voice companion (beta)](#talk-to-the-voice-companion-beta) | An OpenAI API key for GPT-Live, or an ElevenLabs agent | Web app and Android app |

## Before you begin

Voice settings live in **Settings** (the gear icon at the bottom of the icon rail on the far left) under **Voice & sounds**. That section has four groups, in this order: **API keys**, **Read aloud**, **Voice vocabulary**, and **Notification sounds**. The voice companion is under **Beta features** instead.

Some voice features send audio or text to an outside provider. Dictation uses a speech server on your own machine. Read aloud with Kokoro also stays on your machine; read aloud with ElevenLabs sends reply text to ElevenLabs. The GPT-Live companion uses OpenAI, and the ElevenLabs companion uses ElevenLabs.

## Add a provider API key

An API key is a secret that lets Firehose use your account with a provider. Firehose stores keys on the Firehose server, not on your device, and they take effect right away without a restart.

1. Open **Settings**, then **Voice & sounds**.
2. In **API keys**, find the provider:
   - **ElevenLabs** — reads replies aloud with ElevenLabs voices, and creates short-lived tokens for private ElevenLabs voice agents.
   - **OpenAI** — connects the GPT-Live voice companion.
   - **xAI** — starts Grok agent sessions without signing in to Grok. It is not a voice feature.
3. Paste the key, for example `<your-elevenlabs-key>`, and select **Save**.

**Expected result:** the status under the provider changes from **Not set** to **Saved · ends in** followed by the last four characters of your key.

To replace a key, paste the new one and select **Save**. To delete it, select **Remove**, then **Confirm remove** within a few seconds.

You can change keys only on the computer running Firehose, or from the owner’s own tailnet connection. From another device, you see an error saying keys can only be changed from this computer.

If the status says **Set in the server environment (locked)**, the key comes from the server’s environment file (`config.env` for an installed app) or the shell that started Firehose. That value wins over Settings. To manage the key in Settings instead, remove it from that file and restart Firehose.

## Dictate a message

Dictation records your voice in the browser, turns it into text on the Firehose server, and puts the text in the message box. You can read and edit it before sending. Dictation transcribes English.

### What dictation needs

Dictation uses Whisper, a speech-to-text program that runs on the Firehose computer. The microphone button appears only when the server reports a working speech server and your browser can record audio. The Android app does not record dictation.

If Whisper is installed on the server, start it from the footer:

1. Select the power icon in the footer, labeled **Local services**.
2. Expand **Whisper (STT)** and choose **Start Whisper (STT)**.
3. Wait for the row to read **Whisper (STT) · ready**.

Firehose checks for a speech server when the message box loads and remembers the answer for about 30 seconds. If the microphone doesn't appear, wait a moment, then switch sessions or reload the page.

If the row says **not installed**, Whisper is not set up on that computer. Whoever runs your Firehose server can install it or point the server at another Whisper-compatible server by setting `LOCAL_STT_URL` in the server’s environment file.

### Record a message

1. Select the session you want to message.
2. With the message box empty, the send button shows a microphone. Press and hold it while you speak.

   A recording bar shows a red dot, a timer, and **Slide to cancel**.
3. Release to transcribe. While the server works, the button shows an hourglass.
4. Read the inserted text, fix anything that was misheard, and send it.

To cancel while recording, slide your finger or pointer to the left. Recordings shorter than one second are discarded.

**Add to a message you already started:** once the box has text, the send button sends instead, and a separate microphone button labeled **Dictate message** appears beside it. Place your cursor where the words should go, then hold that button. The transcription goes in at your cursor rather than replacing your text. If you selected text first, the transcription replaces the selection.

**Use the keyboard:** in the web app, hold Alt+V (Option+V on a Mac) to record, and release to transcribe. This works even when the box already has text.

**Example:** with the box empty, hold the microphone and say “Add a test for names that contain only spaces.” Expect text close to what you said. Check names, file names, and punctuation before sending, because transcription is not exact.

### Teach dictation your words

Whisper can mishear names it does not know, such as project names or colleagues’ names.

1. Open **Settings**, then **Voice & sounds**.
2. In **Voice vocabulary**, type the words and phrases separated by commas, for example `Bexley, greeting.mjs, hello-firehose`.
3. Select **Save**. The button briefly reads **Saved**.

The vocabulary is stored on the server, so it applies to dictation from every device connected to it.

## Hear replies read aloud

Read aloud (also called talk-back) speaks an agent’s replies using a text-to-speech voice. It plays in the web app; in the Android app the **Read aloud** group says **Audio playback is not available in this app build**.

### Connect a voice provider

Open **Settings**, then **Voice & sounds**, and look at **Read aloud**.

If no voice provider is connected, the group explains what to do instead of showing voices. It starts with “Audio reads agent replies aloud. To turn it on, connect a voice provider.” and then gives the step that fits your installation:

- **Kokoro is installed but not running:** select **Start Kokoro**. You can also start it from **Local services** in the footer under **Kokoro (TTS)**.
- **Kokoro was installed after the server started:** restart Firehose with the command shown (`firehose restart` for an installed app), then start Kokoro.
- **No local voice server:** add an ElevenLabs key under **API keys**, as in [Add a provider API key](#add-a-provider-api-key). It works right away. The hint also shows the line to add to the server’s environment file as an alternative, which needs a restart.

Kokoro is a free voice program that runs on the Firehose computer. ElevenLabs is a paid online voice service.

### Choose a voice and speed

Once a provider works, **Read aloud** shows:

- **Provider** — **Kokoro** or **ElevenLabs**, shown only when both are available.
- **Speed** — for example **0.5x** to **2x** for Kokoro.
- **Pauses** — Kokoro only. Adjust the **Sentence** and **Comma** pauses with the − and + buttons.
- **Voice (Kokoro)** or **Voice (ElevenLabs)** — select a voice name to use it. Point at a voice and select the speaker icon to hear a preview. ElevenLabs voices come from your ElevenLabs account; use the refresh icon to reload the list.

Choosing a voice also turns read aloud on.

### Turn read aloud on or off

On the prompt bar, select **tools**, then **Talk-back**. Choose **On** or **Off**, or a speed. While read aloud is on, the entry reads **Talk-back · on**.

With read aloud on, Firehose speaks new agent replies in the session you are viewing once the agent finishes its turn. It does not read older messages, and it skips very short replies and replies that are mostly code.

To hear one specific reply, use the **Speak message** button among that message’s controls. Select it again, or the waveform button labeled **Stop speaking** on the prompt bar, to stop.

**Talk-back** and read aloud are hidden while the voice companion is turned on, so the two don’t talk over each other.

## Choose notification sounds

Firehose plays a short sound when an agent finishes a turn, with a different sound for each kind of agent. If you are looking at another session, a notice also appears in the app. If Firehose is in the background, your browser can show a system notification.

1. Open **Settings**, then **Voice & sounds**.
2. In **Notification sounds**, find the agent, such as **Claude** or **Codex**. **Other** covers any agent without its own row.
3. Choose a sound from its list, for example **FamilyMart Chime**, **Rising Arpeggio**, or **Ping**. Choose **Off**, or use the speaker button on the row, to silence that agent.
4. Select ▶ to preview the sound.

To silence every agent at once, turn on **Mute all sounds**. Each agent keeps its own choice for later.

The **Tell me when an agent is waiting** switch controls the notice and sound for a Claude Code session that needs your answer. This switch applies to this device only.

In Firehose 1.6.3 and later, your sound choices and **Mute all sounds** are saved on the Firehose server, so they apply to every device connected to it. If you see **The server did not confirm the sound change, so it may not be saved.**, check your connection and make the change again.

Notification sounds play in the web app; the Android app shows **Audio playback is not available in this app build** here.

## Talk to the voice companion (beta)

The voice companion is a beta feature. It may change or go away. During a call you can ask how a session is going, and ask the companion to pass instructions or questions to the session’s coding agent.

Requests you direct at the coding agent during a call are sent to it **without a confirmation step**. Speak as carefully as you would type.

Voice calls work in the web app and the Android app.

### Turn on the companion

1. If you will use GPT-Live, first save an **OpenAI** key under **Settings** > **Voice & sounds** > **API keys**.
2. Open **Settings**, then **Beta features**.
3. In **Live voice**, turn on **Voice companion**. This affects only this device.
4. Under **Provider**, choose **GPT-Live 1** or **ElevenLabs**.

For **GPT-Live 1**, you can also choose:

- **Voice** — the companion’s speaking voice. Marin is the default.
- **Handoff model** — **Luna — faster and lower cost** (the default) or **Terra — more capable**. This model adds API usage only when the companion hands work to the agent.

For **ElevenLabs**, see [Use an ElevenLabs voice agent](#use-an-elevenlabs-voice-agent).

Provider, voice, and model changes apply when the next call starts.

If the section shows **Unavailable: Voice needs an OpenAI API key. Add one in Settings → Voice & sounds → API keys.**, add the key and try again.

### Make a call

1. Select a session.
2. On the prompt bar, select **talk** (the headset icon). With GPT-Live, a **Who do you want to call?** window opens.
3. Under **Agent / session**, check the selected session or search for another one.
4. Under **Companion voice**, pick a voice. In the web app, **Play sample** plays a short preview made with the server’s OpenAI key.
5. Under **Waiting music**, pick a track if you like. It plays softly while the call connects or while the companion waits for your agent, and stops when anyone speaks.
6. Select **Call**. Your browser or phone asks for microphone access only now.

**Expected result:** a call bar shows the status, such as **Connecting to GPT-Live 1…**, then **Listening** or **Speaking**, along with the call time.

During the call, use the call bar to **Mute microphone**, **Show captions**, or **End voice call**. If a call fails, the bar shows the reason with **Try the call again** and **Dismiss**.

**Example:** say “What is the greeting session working on?” to hear a summary. Then say “Tell the agent to add a test for spaces-only names.” The companion passes that instruction to the agent without asking you to confirm. Check the session’s chat afterward to see what was sent.

### Use an ElevenLabs voice agent

With **ElevenLabs** as the provider, Firehose connects to a voice agent you create in your ElevenLabs account.

1. In ElevenLabs, set up the agent with three client tools named `send_to_coding_agent`, `ask_coding_agent`, and `read_session_context`. Settings links to **Open the ElevenLabs setup guide** for their exact settings.
2. In **Live voice**, paste the agent’s ID into **ElevenLabs agent ID**. It looks like `agent_…`.
3. Under **Agent access**, choose **Public agent** or **Private agent**. A public agent needs no API key. A private agent uses the **ElevenLabs** key saved under **API keys**; Firehose turns it into a short-lived token, and the key never reaches your device.

## If something goes wrong

- **No microphone button:** the server has no working speech server, or you are in the Android app. Check **Local services** > **Whisper (STT)** in the footer. If you just started Whisper, wait a moment, then switch sessions or reload the page.
- **A message under the box says “Whisper server is stopped. Start it from the footer power menu before dictating.”:** the speech server stopped after the page loaded. Start **Whisper (STT)** from **Local services**, then record again.
- **The browser never asks for the microphone, or recording fails:** allow microphone access for the Firehose page in your browser’s site settings, then try again.
- **No voices under Read aloud:** follow the setup steps shown in the group, or add an ElevenLabs key. If you started Kokoro by hand, close and reopen **Settings** so Firehose checks again.
- **Talk-back is missing from tools:** turn off **Voice companion** in **Beta features**, or connect a voice provider.
- **Key won’t save:** read the message under the key. Change keys on the Firehose computer, or remove a locked key from the server’s environment file first.
- **No sound at all in a browser:** browsers often block audio until you click or tap the page once. Interact with Firehose, then try a preview.

For other problems, see [common problems](/troubleshooting/common-problems/).

## Continue

- [Talk with an agent in Chat](/tools/chat/)
- [Read and annotate files](/tools/files/)
- [Settings reference](/reference/settings/)
