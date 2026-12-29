---
title: "Keyboard shortcuts and navigation"
sidebar:
  label: "Move around quickly"
description: "Jump to sessions, projects, and files with Quick Open, pick slash commands, switch sessions on a phone, and use Firehose's keyboard shortcuts."
verified: "2026-12-29"
evidence: ["ops-quick-open", "ops-command-palette", "ops-mobile-switcher", "ops-shortcuts", "rv-keys-quickopen-review", "session-search-phone", "v160-release-notes", "v163-reference-search-sheet", "v163-reference-shortcuts"]
---

Find a session, project, or file without scrolling the sidebar, insert a slash command without typing its full name, and switch sessions on a phone in two taps. This page also lists Firehose's keyboard shortcuts in one table.

This page describes Firehose 1.6.3.

## Before you begin

The keyboard shortcuts work when you use Firehose in a web browser on a computer. On a Mac, use the Command key where this page says Control. For the shortcuts in the **Everywhere** table, Firehose accepts either key.

Some shortcuts, such as Control+P, are also browser shortcuts. Firehose uses them instead of the browser while its page has focus.

In Firehose 1.6.3 and later, Quick Open and the session switcher on a phone are one sheet, called **Search sessions**. See [Switch sessions on a phone](#switch-sessions-on-a-phone).

## Jump with Quick Open

Quick Open is a search box for sessions, projects, and files.

1. Press Control+P, or Command+P on a Mac. These steps are for a wide screen. On a phone, use the [**Search sessions** sheet](#switch-sessions-on-a-phone).
2. A search box opens with the hint `Jump to file, session, or project...`. Before you type, it lists your sessions, most recently used first.
3. Type part of a name, such as `checkout`. Results can include:
   - **Sessions** that are running. Selecting one opens it.
   - **Idle sessions**, marked `(idle)` after the project name. Selecting one restores the session.
   - **Projects**, with a count of their sessions. Selecting one opens the project's first running session. A project with only idle sessions shows a count such as `2 idle sessions`; selecting it doesn't open anything, so choose one of its idle sessions instead.
   - **Files** in the selected session's workspace. Selecting one opens it in the file viewer.
4. Use the Up and Down arrow keys to move, then press Enter to open the highlighted result. You can also select a result with the mouse.

**Expected result:** Quick Open closes and Firehose shows the session or file you chose. Press Escape, or Control+P again, to close Quick Open without choosing.

If you see `No active agent sessions`, nothing is running yet; start one with **New session**. `No recent sessions. Type to search all sessions.` means you have sessions but none were used recently; type part of a name to find one. `No results for` followed by your text means nothing matched. Try fewer letters.

Files come from the session that is selected when you open Quick Open. To find a file in another workspace, open one of its sessions first.

## Insert a slash command

Slash commands and skills are shortcuts your agent understands, such as a command saved in your project. The message box shows `Type / for commands...` when it is empty.

1. Select the message box and type `/`. A list of the session's commands and skills opens above it. Each entry is labeled with its kind, such as command or skill, and where it comes from.
2. Keep typing to narrow the list, for example `/rev`.
3. Use the Up and Down arrow keys to highlight an entry.
4. Press Tab to put the highlighted command in the message box so you can add to it. Or press Enter to send the highlighted command right away.

Typing a space after the command closes the list. Pressing Escape while the list is open clears the message box, so copy any text you want to keep first.

The list comes from the agent tool and the project of the selected session, so different sessions can show different commands.

## Switch sessions on a phone

On a phone, one sheet switches sessions and searches for everything else:

1. Open the sheet in any of these ways:
   - In an open session, tap the session's name or icon in the header at the top of the screen. Its label for screen readers is **Switch sessions**.
   - On the session list, tap the search icon.
   - In an open session, open the **⋮** menu in the header and select **Quick Open**.
2. The **Search sessions** sheet opens with the keyboard ready. Choose **Sessions** for a flat list or **Projects** to group sessions by project.
3. To find something, type in **Search sessions...**. In the **Sessions** view, matching sessions come first, and idle sessions, projects, and files follow them.
4. Tap the result you want.

**Expected result:** the sheet closes and what you tapped opens. To close it without choosing, use its close button or drag its title down. On Android, Back hides the keyboard first and closes the sheet on the next press. If the sheet shows a warning that the list could not load, check your connection and select **Retry**.

## Keyboard shortcuts

### Everywhere

| Action | Windows and Linux | Mac |
| --- | --- | --- |
| Open or close Quick Open | Control+P | Command+P |
| Search the conversation (`Search messages...`) | Control+F | Command+F |
| Open or close the terminal drawer | Control+backtick (`` ` ``) | Command+backtick |
| Stop the agent's current turn | Escape | Escape |

Escape stops the agent only when the selected session is working and no menu, dialog, or search box is open to take the Escape first.

### In the message box

| Action | Windows and Linux | Mac |
| --- | --- | --- |
| Send | Enter | Return |
| New line | Shift+Enter | Shift+Return |
| Queue a follow-up while the agent works | Alt+Enter | Option+Return or Command+Return |
| Show messages you sent before | Up arrow with the cursor at the start | Up arrow with the cursor at the start |
| Choose from the slash-command list | Up, Down, then Tab or Enter | Up, Down, then Tab or Return |

Queueing works only while **Queue after current turn** is available beside the send button; see [Chat](/tools/chat/). In the list of earlier messages, use Up and Down to move, Enter to put the message back in the box, and Escape to close the list.

### In conversation search

| Action | Key |
| --- | --- |
| Next match | Enter |
| Previous match | Shift+Enter |
| Close search | Escape |

### In Smart Review

These keys work on a computer when the review list has focus and you are not typing in a field. F, X, E, R, and I choose an action for the selected finding, the same as the buttons described in [Smart Review](/tools/smart-review/), and then move to the next finding. Pressing the same key again clears the choice and stays on that finding. While the selected finding is queued or being worked on, none of these keys do anything.

| Action | Key |
| --- | --- |
| Next finding | J or Down arrow |
| Previous finding | K or Up arrow |
| **Fix** | F |
| **Won't fix** | X |
| **Explain** | E |
| **Refine** | R |
| **Issue** | I |
| **Add comment** or **Cancel comment** | D |

### In the Diff file list

| Action | Key |
| --- | --- |
| Search changed files | / |
| Move through files | Up and Down arrows |
| Open the highlighted file | Enter |
| Clear the search, close it, or clear your selection | Escape |

For file viewer and annotation keys, see [Files](/tools/files/).

## If something goes wrong

- **A shortcut does nothing on a phone or tablet.** These shortcuts need a hardware keyboard in a web browser. Use the [**Search sessions** sheet](#switch-sessions-on-a-phone) instead.
- **Escape cleared the message box.** Escape clears the box while the slash-command list is open. Retype the text, or press Up arrow in the empty box to recover a message you already sent.

## Continue

- [Find your way around Firehose](/getting-started/find-your-way/)
- [Chat with an agent](/tools/chat/)
- [Run a check in the terminal](/tools/terminal/)
