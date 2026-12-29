---
title: "Map a branch's changes with X-Ray"
description: "See which files an agent changed, how they depend on each other, and a suggested order for reviewing them."
verified: "2026-12-29"
evidence: ["ins-xray-tab", "ins-tab-visibility", "rv-xray-base-branch", "v163-tool-tabs"]
---

Get an overview of everything an agent changed on its branch before you read individual files. The **X-Ray** tab draws the changed files as cards grouped by folder, connects files that import each other, flags files that may need attention, and suggests a reading order.

X-Ray shows the result of the agent's work on the branch. It does not show what the agent is doing right now; follow that in **Chat**. Use X-Ray when a branch touches more files than you can comfortably review one diff at a time.

## Before you begin

- Use Firehose in a web browser. Other clients open the tab but show **X-Ray is available on the web client**.
- Select a session whose workspace is a Git repository with changes. X-Ray compares the branch with `origin/main`, then tries `origin/master`, `main`, and `master`, using the first one it finds. If the repository has none of these branches, the board stays empty.
- The session must be running. When a session is paused, only **Chat** and its terminal tabs are offered.

X-Ray reads your files and summarizes them; it does not run your code or tests, and it does not change anything in the repository.

## Open X-Ray

1. Select the session in the **Sessions** sidebar.
2. Select the **X-Ray** tab in the row of workspace tabs at the top of the session. On a phone, scroll the tabs sideways to find it.
3. Wait while the tab shows **Analyzing branch...**, **Routing dependencies...**, or **Rendering board...**.

**Expected result:** the header reads **X-RAY** with **Changes since** and the base it used, such as `origin/main`. Beside it are the number of **files changed**, the number of **imports** between them, and the lines added and removed.

If the branch has no changes, the tab shows **No changes detected on this branch**.

## Choose what to compare

The comparison control in the header has two options:

| Option | What it shows |
| --- | --- |
| **Working** (default) | Everything changed since the branch split from the base, including uncommitted edits and new files that Git does not track yet |
| **Committed** | Only what is recorded in the branch's commits; local edits and untracked files are left out |

Select **Refresh X-Ray**, the refresh button beside it, after the agent makes more changes. X-Ray does not redraw on its own.

## Read the board

Each changed file is a card inside a box for its folder. Select a folder heading to zoom to that folder.

- **Card colors and change maps.** Green marks added lines and red marks removed lines, placed where they occur in the file. A deleted file's name is struck through, and a renamed file shows its previous name.
- **Lines between cards.** A line means one file imports another. When you zoom out, lines between folders are combined into one connection.
- **Unchanged files.** X-Ray can add a few unchanged files that many changed files import, so you can see what the changes depend on. These cards are marked with ○ and **unchanged dependency context**, and have no number.
- **Numbers.** Each changed source file gets a number in the suggested reading order. Files that others depend on come first.

### Markers

Some cards carry a marker. Select **Filters** in the header to see how many files have each marker, then select one to spotlight those files. The other cards dim but stay on the board.

| Marker | What it suggests |
| --- | --- |
| **hub** | Many other changed files import this file, so a mistake here can spread |
| **untested** | No test on the board imports this changed source file |
| **cross-layer** | An import crosses a boundary the project usually keeps separate, such as server code importing app code |
| **orphan** | This changed source file imports nothing on the board and nothing imports it |
| **unresolved import** | X-Ray could not find the file an import points to |

Markers come from reading imports. They are prompts to look closer, not proof of a defect. For example, a file tested through another file can still show **untested**.

**Filters** also lets you hide **Tests**, **Docs**, **Config**, or **Assets** cards, and turn **Context edges** or **Cross-territory only** on or off. **Reset filters** restores the defaults. Select **Legend** for a key to the colors and **Details** for information about the comparison.

## Inspect a file

1. Select a card. An inspector opens beside the board, or at the bottom on a narrow screen.
2. Read its **Markers**, changed **Symbols** (functions, components, and other named pieces of code), **Imports** (files this file depends on), and **Importers** (files that depend on this file).
3. Select **Open diff** to see the file's changes in the **Diff** tab using the same comparison. For an unchanged context file, select **Open file** instead.
4. Select **Unpin**, press Escape, or select empty board space to close the inspector.

Selecting a line between cards shows the files at each end. Select either end to jump to that file.

## Follow the suggested review path

1. In the review path bar, select **Start review**. X-Ray selects file 1 and zooms to it.
2. Use **Next review file** and **Previous review file**, the arrow buttons, to move through the numbered files. The bar shows your position, such as **3 of 7**.
3. Open each file's diff as you go.

The position only tracks where you are in the list. X-Ray does not record which files you have reviewed.

## Move around the board

- Type in **Find file…** to jump to a file by name. Use the arrows beside the search box to move between matches.
- Drag to pan. Scroll or pinch to zoom, or use **Zoom in** and **Zoom out**.
- Select **Fit board** to see the whole branch again, and **Clear focus** to clear a selection.
- On a larger screen, use **Show overview map** to see the whole branch in a corner and select a spot to move there.
- Select **Open X-Ray full screen** for more room. Select **Close** or press Escape to return.

## Example: decide what to ask for next

**Starting state:** an agent added a `formatName` helper for the greeting example. The branch has three changed files.

1. Open **X-Ray** with **Working** selected. The header shows **3 files changed** and **2 imports**.
2. The `format-name.mjs` card is number **1** because `greeting.mjs` imports it. It has an **untested** marker.
3. Select the card. **Importers** lists `greeting.mjs`, and `greeting.test.mjs` imports only `greeting.mjs`.
4. Select **Open diff** and read the helper's changes.

**Your decision:** the helper is only exercised through the greeting tests. If you want it tested directly, go back to **Chat** and send:

```text
Add tests in format-name.test.mjs for formatName, including a spaces-only name.
Run node --test and report the results.
```

After the agent finishes, select **Refresh X-Ray**. The **untested** marker should be gone once a test imports the helper. This is an illustrative sequence; your board depends on your branch.

## If something goes wrong

- **X-Ray is available on the web client.** Open Firehose in a web browser.
- **No changes detected on this branch.** The message also says **X-Ray shows files changed since main/master**. Check the comparison. Uncommitted work appears under **Working**, not **Committed**. Check that you selected the intended session and branch. X-Ray needs a branch named `origin/main`, `origin/master`, `main`, or `master` to compare against; if the repository uses another name, such as `develop`, the board stays empty. Use [Diff](/tools/diff/) instead.
- **An error message instead of the board.** Read the message, then select **Refresh X-Ray**. You can also switch between **Working** and **Committed**.
- **A banner says some files are not shown.** Very large branches are trimmed to the first 500 changed files, keeping source files first. The banner lists the folders that were left out; review those in [Diff](/tools/diff/).
- **The X-Ray tab is missing.** The session may be paused. Reconnect it from its terminal tab or start it again.

## Continue

- [Review changes with Diff](/tools/diff/) to read the lines behind each card.
- [Use Smart Review](/tools/smart-review/) to have an agent assess the changes.
- [Look back through a conversation with Timeline](/tools/timeline/) to find what you asked for.
