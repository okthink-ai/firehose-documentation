---
title: "Preview your app"
description: "Open a dev server running on the Firehose computer in the Preview tab, from any device, and recover when a page will not load."
verified: "2026-12-29"
evidence: ["pv-preview-tab", "pv-preview-proxy", "pv-preview-browser", "rv-preview-public", "v163-tool-tabs"]
---

See the app an agent is building without leaving Firehose. The **Preview** tab shows a web page beside the session. It is most useful for a dev server running on the Firehose computer, such as `localhost:3000`, and it works from your phone or another computer as well.

## Before you begin

Start the dev server on the computer running Firehose, or ask the agent to start it and report its address. Note the port, such as `3000` in `http://localhost:3000`.

When you use Firehose from another device, `localhost` still means the Firehose computer. Firehose forwards the page to you, so you do not need to open extra ports. This forwarding works on the Firehose computer itself, or from your own devices over its tailnet (see [Connect to Firehose](/getting-started/connect/#open-firehose-from-your-other-devices)).

The **Preview** tab isn't available when you reach Firehose through the server's public address. **Add URL** still appears there, but the tab doesn't. Connect over your tailnet instead.

## Open a page in the Preview tab

1. Select the session, then select **Add URL** in the row of tabs at the top of the session. **Open Web Preview** appears. **Add URL** is hidden while a session is paused.
2. Type the address, such as `localhost:3000`, and select **Open** or press Enter. You can leave off `http://` or `https://`. A bare port such as `3000` means `localhost:3000`. Local addresses get `http://`, and named sites such as `example.com` get `https://`.
3. To reuse an address from the conversation, pick it under **From this chat**. Typing a word filters that list.

**Expected result:** the **Preview** tab opens and shows the page. Its toolbar shows the address you typed.

You can also open a link from the conversation: select the **Preview in app** button next to a link in a message.

Each session has one preview. Select **Add URL** again to replace its address. The preview address is not kept when you reload Firehose.

### Use the preview toolbar

- Select the address to copy it.
- **Reload preview** loads the page again.
- **Open in new window** opens the page in a separate browser tab or window on your device.
- **Close preview** closes the tab.

## Show sites that refuse to be framed

Some sites, such as GitHub and many sign-in pages, refuse to load inside another page. The Firehose web app shows previews inside a frame, so those sites cannot appear there directly.

The **Preview browser** beta feature handles them. It runs a browser on the Firehose computer and streams its screen to you. It is off by default, and it only applies to the web app. The macOS and Android apps show every site in their own web view and do not offer it.

To turn it on for this device:

1. Open **Settings**, then go to **Beta features**.
2. Under **Preview browser**, turn on **Show any site in Preview**.

The setting warns that the feature is resource intensive. Every open preview runs a browser page on the Firehose computer and streams it to you as video. That uses its CPU and memory, and more network data than a normal preview. Close a preview when you are done with it.

With the beta on, a site that refuses framing opens in the streamed browser automatically. The toolbar adds **Back** and **Forward** buttons, and the address updates as you follow links. Click, scroll, and type in the picture as you would on a page. On a touch screen, tap to click and drag to scroll.

### Switch between the frame and the streamed browser

When the beta is on, the toolbar also has a browser button:

- **Open in Firehose’s browser** shows the current page in the streamed browser, even one the frame can show. Use it for a site that blocks framing with a script, which Firehose cannot detect.
- **Show in a frame** returns to the normal frame.

With the beta off, a site that refuses framing shows a message instead: **This site refuses to be shown inside another page.** Select **Turn on Preview browser in Settings**, or use **Open in new window**.

### Know the streamed browser’s limits

- It is a picture of a page. You cannot select or copy its text to your device, or upload or download files through it.
- Pop-ups and new tabs stay in the same view. Confirmation and prompt dialogs are cancelled, because nobody can answer them.
- It keeps its sign-ins between restarts. It runs on the Firehose computer, so a page in it can reach services on that computer. Do not open sites you do not trust in it.

## If something goes wrong

**The Preview tab doesn't appear after you select Open.** You may be connected through the server's public address, which hides the tab. Connect on the Firehose computer or over your tailnet.

**Nothing is listening on port 3000 of the machine running Firehose.** The dev server is not running, or it uses another port. Start it on the Firehose computer, check its port, then select **Reload preview**.

**Previews are only available to the owner of the machine running Firehose, on that machine or over its tailnet.** You are connected another way, such as from another device on the local network. Use **Open in new window**, or connect over the tailnet.

**This address is on the machine running Firehose, which this device cannot reach directly.** Tailnet access was turned on before previews existed. Run this command once on the Firehose computer, then reload:

```sh
firehose tailnet on
```

**The machine running Firehose has no Chrome or Chromium.** Firehose does not include a browser for the streamed view. It uses Chrome, Chromium, Edge, or Brave if installed on the Firehose computer. Install one there, then reload. Until then, use **Open in new window**.

**The browser on the machine running Firehose could not start.** Firehose adds the browser’s reason when it has one. If the reason says the browser needs system libraries that the computer does not have, it names them and tells you what to install:

- For a Chromium downloaded by Playwright on Linux, run the command it shows on the Firehose computer, then select **Reload preview**. It needs an administrator password:

  ```sh
  sudo npx playwright install-deps chromium
  ```

- For another browser, install the packages that provide the named libraries, then reload. Installing Google Chrome is another option.

**The page loads but looks blank or broken.** Select **Reload preview**. If you use the hosted web app and the site needs cookies, your browser may block them inside the frame. Try **Open in Firehose’s browser** (with the beta on) or **Open in new window**.

## Continue

- Check a change before you accept it: [Complete a browser task](/guides/project-workflow/).
- Watch an iOS app instead: [Watch an iOS Simulator](/tools/simulator/).
- Run the project’s commands yourself in the [terminal](/tools/terminal/).
