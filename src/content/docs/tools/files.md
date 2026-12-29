---
title: "Read and annotate files"
description: "Open project files in the File viewer, mark sentences or lines with comments, send those comments to the agent, and save files to your device."
verified: "2026-12-29"
evidence: ["vf-file-viewer", "vf-annotations", "vf-annotation-mode", "vf-file-download", "workspace-restore", "v160-release-notes", "v160b-files", "v163-tool-tabs"]
---

Read a file from the session’s project without leaving Firehose, point at the exact text you want changed, and send your comments to the agent in one message. When a file can’t be shown, save it to your device instead.

## Before you begin

Select the session whose project contains the file. The File viewer shows that session’s working files on the Firehose server, so a file outside that project, or on your own computer, won’t open here.

An **annotation** is a comment attached to a piece of text, like a margin note. Firehose collects your annotations and sends them, with the quoted text and file location, the next time you send a message to the session.

## Open a file

Use whichever route is closest:

- **Quick Open:** press Ctrl+P (Cmd+P on a Mac). In **Jump to file, session, or project...**, type part of the file name, such as `greeting`, and choose the file. See [keyboard and navigation](/reference/keyboard-and-navigation/) for more shortcuts.
- **A link in Chat:** when an agent’s reply links to a file in the project, select the link. If the link names a line, the viewer scrolls to it.
- **Diff:** select a changed file in [Diff](/tools/diff/), then select **Code** above the file to read its contents for that comparison.
- **Other tools:** X-Ray and Smart Review can also open files they mention.

**Expected result:** the File viewer opens. On a wide screen, its header shows the file path with **Copy path**, **Reload file**, and **Close (Esc)**. On a phone, the header shows the file name and a back button labeled **Chat** (or **Diff**) to return.

In Firehose 1.6.0 and later, selecting a chat link to a specific line opens **Code** and highlights that line—even if your saved preference for Markdown files is **Rendered** (your preference for other files stays unchanged). Links to non-previewable workspace files such as PDFs open the **Download file** dialog, while links pointing outside the session workspace refuse to open (**This file link must point to a file in the session workspace.**). Try asking: “Link me to the line that trims the name in greeting.mjs.” In a browser, use **Back** to return to the Diff comparison you were reading and **Forward** to revisit the file.

## Read the file

Switch views with the tabs under the header:

| Tab | Shows | Available for |
| --- | --- | --- |
| **Code** | The file’s text with line numbers, or the picture for an image file | Every file the viewer can open |
| **Rendered** | The formatted page | Markdown (`.md`, `.mdx`), HTML (`.html`, `.htm`), and `.orchestration.yaml` files |
| **Diff** | Added and removed lines | Files opened from Diff |

The viewer shows the file as it was when it loaded. If the agent is still editing it, select **Reload file** to load the latest version.

## Annotate with your mouse or finger

You can annotate text in the File viewer and in Chat messages.

1. Select the text you want to comment on, such as one line of `greeting.mjs`.
2. Select **Annotate**, which appears above the selection. On a keyboard, you can press X instead.
3. In the comment box, type what you want, for example: “Spaces-only names should use the guest fallback.”
4. Select **Add**.

**Expected result:** a highlight marks the text, and a chip such as **1 annotation** appears above the message box. Lines with annotations are marked in the **Code** view.

Select **Cancel** instead of **Add** to drop the annotation.

## Annotate sentence by sentence (beta)

Annotation mode is a beta feature for Markdown files. It lets you select whole sentences with the keyboard, without a mouse, or with simple taps on a touch screen. It works in the web app.

### Turn on annotation mode

1. Open **Settings** (the gear icon at the bottom of the icon rail on the far left), then **Beta features**.
2. In **Sentence annotation**, turn on **Keyboard and touch annotation mode**. This affects only this device.

**Expected result:** when you open a Markdown file and select **Code** or **Rendered**, the File viewer header shows an annotation mode control. On a touch screen it is a pill labeled **Annotate**; with a mouse and keyboard it is a keyboard icon labeled **Annotation mode**.

### Use the keyboard

1. Open a Markdown file, such as `README.md`, and select **Code** or **Rendered**.
2. Select the keyboard icon, or press Alt+Shift+X. A legend appears: **Annotation mode · J/K move · Shift+J/K extend · X annotate · Esc exit**.
3. Press J or ↓ to move to the next sentence, and K or ↑ to move back.
4. Hold Shift with those keys to extend the selection over more sentences.
5. Press X to annotate the selection, type your comment, and select **Add**.
6. Press Esc to leave annotation mode.

Annotation mode starts on a sentence you can see, so you don’t lose your place.

### Use touch

1. Open a Markdown file and select **Code** or **Rendered**.
2. Tap **Annotate** in the header. A legend appears: **Annotation mode · Scroll to move · Tap to select · Drag to extend**.
3. Tap a sentence to select it, or drag across sentences to select several.
4. Select **Annotate** by the selection, type your comment, and select **Add**.
5. Tap **Annotate** in the header again to leave annotation mode.

## Send annotations to the agent

Annotations wait above the message box until you send a message to the session.

1. Select the chip, such as **2 annotations**, to review them. Use **Remove annotation** on any you no longer want, then confirm with **Remove**.
2. Type a message, for example “Please fix these and rerun the tests.” You can also send the annotations with an empty message box.
3. Send the message.

**Expected result:** the agent receives your message followed by each annotation. Each annotation includes the file path and line range, the selected text, and your comment, in a form like this illustrative example:

```text
Please fix these and rerun the tests.

---

[Annotation on greeting.mjs:3-3]
Selected: "return `Hello, ${name}!`"
Feedback: Spaces-only names should use the guest fallback.
```

If you send without typing, Firehose uses `user feedback:` in place of your message. After sending, the annotations are cleared.

To discard every annotation without sending, select the × on the chip, then **Clear all**.

## Save a file to your device

Some files can’t be shown in the viewer: archives, installers, PDFs, other binary files, text files over 1 MB, and images over 10 MB. When you open one, Firehose offers to save it instead.

1. Open the file as usual.
2. Read the dialog. It names the file and says why, for example “This file is too large to preview (2.4 MB). Would you like to save it instead?”
3. Select **Save** to download it, or **Cancel**.

**Expected result:** in the web app, your browser downloads the file. In the Android app, it goes to your Downloads folder.

In [Diff](/tools/diff/), you can also save the version of a changed file shown by the current comparison: select the download icon labeled **Download comparison snapshot** in the file’s toolbar.

### Download a file an agent offers in chat

In Firehose 1.6.0 and later, an agent can put a download button in its reply, so you can save a file it made—such as a report or a build artifact—without opening it first. Agents don’t do this on their own, so ask for it. For example:

```text
Save the summary as artifacts/report.pdf and offer it to me as a Firehose download.
```

To show the button, the agent writes a `firehose-action` code block that holds one `download` line with a path relative to the session’s working directory:

````text
```firehose-action
download artifacts/report.pdf
```
````

1. In the reply, find the card with the **Download report.pdf** button. It first reads **Checking file…**, then shows the file’s size and type.
2. Select **Download report.pdf**.

**Expected result:** in the web app, the card reads **Download started.** and your browser downloads the file. In the Android app, it reads **Saved to Downloads.** On a Mac, a save panel opens; if you cancel it, the card returns to its ready state without an error.

If the card shows an error and no button, read the message after the path:

- **This path is outside the session's working directory.** Ask the agent to copy the file into the project and offer that path.
- **Nothing to download at this path: the file is missing, is a folder or hidden file, or the session has ended.** Ask the agent to check the path. Folders and hidden files can’t be downloaded; ask for an archive or a visible copy instead.
- **The server refused this download. Reconnect and try again.** Reconnect to your Firehose server, then reopen the session.

Each block offers one file, so ask for one block per file. [Embedded chat](/guides/embedded-chat/) doesn’t offer this button.

## If something goes wrong

- **“Could not open” followed by the file path:** check that the file exists in the selected session’s project, then try again. A file deleted by the agent no longer opens.
- **The file looks out of date:** select **Reload file**.
- **No Rendered tab:** the file type has no rendered view. Use **Code**.
- **No annotation mode control:** check that **Keyboard and touch annotation mode** is on in **Beta features**, that the file ends in `.md` or `.mdx`, that you are on **Code** or **Rendered**, and that you are using the web app.
- **“Unable to save file”:** read the message with it. On Android, saving isn’t available when you connect through the server’s public address; connect over your tailnet or local network instead.
- **The agent didn’t act on an annotation:** check that the chip disappeared when you sent, then open the session’s chat to see what was sent.

For other problems, see [common problems](/troubleshooting/common-problems/).

## Continue

- [Review changes in Diff](/tools/diff/)
- [Give an agent a file or screenshot](/tools/attachments/)
- [Use your voice](/tools/voice/)
