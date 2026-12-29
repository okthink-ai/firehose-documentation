---
title: "Watch an iOS Simulator"
description: "Turn on the Simulator tab, mirror an iOS Simulator from the Firehose Mac, interact with your app, and share a screenshot with the agent."
verified: "2026-12-29"
evidence: ["pv-simulator-setting", "pv-simulator-requirements", "pv-simulator-mirror", "rv-simulator-visibility", "v163-tool-tabs"]
---

See and use an iOS app that an agent is building, from any browser. The **Simulator** tab mirrors an iOS Simulator running on the Mac that hosts Firehose. You can tap, scroll, and type in it, run the session’s app, and send a screenshot to the agent.

The Simulator tab is a beta feature. It may change or go away.

## Before you begin

- **A Mac server.** Firehose must run on macOS with Xcode and an iOS Simulator runtime installed. On other servers, the feature is unavailable and the tab stays hidden.
- **The supported versions exactly.** This release supports only **Xcode 26.6** (build 17F113) with the **iOS 26.5** Simulator runtime (build 23F77). Other versions are refused rather than partly working.
- **The web app.** The tab appears only in Firehose in a web browser, including a phone’s browser. The macOS and Android apps do not show it.
- **A simulator on that Mac.** At least one iOS Simulator device must exist for the iOS 26.5 runtime. You can create one in Xcode.
- **A running session and a direct connection.** The tab is hidden while a session is paused, and when you reach Firehose through the server's public address. Connect on the Mac itself or over [your tailnet](/getting-started/connect/).

## Turn on the Simulator tab

1. Open **Settings**, then go to **Beta features**.
2. Under **iOS Simulator**, turn on **Show Simulator tab**.

**Expected result:** sessions show a **Simulator** tab at the top. The setting applies to this device only. Turning it off disconnects this device’s stream.

If the switch is disabled, its description says why. **Simulator mirroring requires a macOS server.** means the connected server is not a Mac. **Simulator mirroring is disabled on this server.** means whoever runs it has turned the feature off. Your choice is kept, so the tab returns when you connect to a Mac server that supports it.

## Connect to a simulator

1. Select a session, then select the **Simulator** tab.
2. Select **Choose device**, or the device selector at the top, which says **Choose a simulator** until you pick one. Choose a device from the list. Firehose remembers this choice for the session’s folder, across browsers and restarts. Use **Refresh devices** if a new device is missing.
3. Select **Connect stream**. Firehose never connects on its own; you choose when to start the video.

**Expected result:** the device screen appears and the status turns green. If the device is stopped, the panel says **Your simulator is stopped**. Use **Run app** (below) to start it with your app, or start the simulator on the Mac.

**Disconnect** stops the video and turns off input until you select **Connect stream** again.

## Interact with the device

The mirror accepts input; it is not only a view.

- **Tap or click** to press a button.
- **Drag** or use the mouse wheel to scroll.
- **Hold for half a second**, then release, for a long press. Pinch and other multi-touch gestures are not supported.
- **Home** and **Rotate** sit below the device.
- **Keyboard** opens a text box. Focus a field in the app, type or paste into **Type or paste text**, then select **Paste into app**. **Enter**, **Backspace**, and **Hide keyboard** are there too. Text goes to the simulator’s clipboard, not the Mac’s.

Everyone viewing the same simulator shares control, and actions run in the order they arrive.

**Fullscreen** gives the device more room; **Fit to panel** returns to the conversation. **Stream settings** offers **Data saver**, which lowers the video to 600 pixels at 15 frames per second, and **Refresh mirror**. **Simulator help** summarizes these controls.

## Run the session’s app

**Run app** (**Run** in narrow panels) builds this session’s checkout, installs it on the chosen device, and launches it. While it works, the button reads **Launching…** (**Starting** in narrow panels). Save run settings first:

1. Select **App actions** (the **⋮** button beside **Run app**), then **Run settings**.
2. Choose a **Run mode**:
   - **Build native app**: enter a **Build command**, the **Built .app path**, and the **App bundle ID**. The command runs in the session’s folder. A relative path is resolved from that folder. Leave the command empty to install an app that is already built.
   - **Expo preview**: enter a **Development server command**, an **Expo launch URL** such as `exp://127.0.0.1:8092`, and `host.exp.Exponent` as the **App bundle ID**. Expo Go must already be installed on the device.
3. Select **Save settings**, then **Run app**.

For a native build, the command can use `CM_SIMULATOR_UDID`, which identifies the chosen device. For example, with a fictional `MyApp` project:

```sh
xcodebuild -workspace MyApp.xcworkspace -scheme MyApp \
  -configuration Debug -sdk iphonesimulator \
  -destination "id=$CM_SIMULATOR_UDID" -derivedDataPath build build
```

Its **Built .app path** would be `build/Build/Products/Debug-iphonesimulator/MyApp.app`.

**App actions** also has **Run log**, **Stop run**, which stops only the command Firehose started, and **Reset app…**. Reset erases only this app’s data and reinstalls it after you confirm with **Erase app data and run**. It is not available for Expo Go, because Expo Go’s data is shared with other projects.

## Share what you see with the agent

1. Select **Share with agent** (**Share** in narrow panels). The button is available once the device's video appears. It captures the current screen and your last twenty actions in this viewer.
2. Review the screenshot and actions. Typed text is left out of the action list, but text visible on screen appears in the screenshot.
3. Select **Add to draft**. The screenshot and actions are added to the message box of the session shown.
4. Review the draft and send it when ready. Closing the review without adding changes nothing.

## If something goes wrong

**The Simulator tab is missing.** Check that you are using the web app, that **Show Simulator tab** is on, and that the server is a supported Mac. The tab stays hidden on servers that do not support it, while the session is paused, and when you connect through the server's public address; connect over your tailnet instead.

**Video unavailable** with a version message, such as **Unsupported Xcode** or **The verified iOS 26.5 simulator runtime is unavailable.** The Mac does not have the exact supported versions. Select Xcode 26.6 (build 17F113) as the active Xcode with `xcode-select`, and install the iOS 26.5 Simulator runtime from Xcode. Firehose does not try other versions. After a change of Xcode, the server’s simulator video helper may need preparing again (see **The native simulator video artifact is missing** below). Then select **Retry video**.

**Simulator … is not on the verified iOS 26.5 runtime.** The chosen device uses a different iOS version. Choose or create a device on iOS 26.5.

**The native simulator video artifact is missing**, **stale**, or **incomplete.** The server’s simulator video helper has not been prepared for this Mac, or is out of date. The message includes the setup command to run on the Mac. Ask whoever maintains your Firehose server to run it, then select **Retry video**.

**Connection interrupted** or **Ready to resume?** The video stopped briefly. Input pauses so that no action lands on the wrong screen. Check the screen, then select **Resume control**. Firehose never replays an uncertain action.

**Saved simulator unavailable.** The device you chose is no longer listed on the Mac. Select **Choose device** and pick another.

## Continue

- Preview a web app instead: [Preview your app](/tools/preview/).
- Review the agent’s changes in [Diff](/tools/diff/).
- See all [workspace tools](/tools/overview/).
