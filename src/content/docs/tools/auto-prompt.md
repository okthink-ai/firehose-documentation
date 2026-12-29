---
title: "Repeat a prompt with Auto prompt"
description: "Send the same prompt to a Claude Code or Codex session on a schedule, follow the runs, and stop them."
verified: "2026-12-29"
evidence: ["v162-auto-prompt", "v163-tools-menu"]
---

Keep an agent going on a long task without sending the next message yourself. **Auto prompt** sends the same prompt to one session again and again, at the interval and for the number of runs you choose.

Every run uses tokens, and the agent works while you may not be looking. To stop it at any time, see [Stop it](#stop-it).

## Before you begin

- Use a Claude Code or Codex session. Other agents don't offer **Auto prompt**.
- Give the agent the task first, and check that it's on the right track.
- Check what the agent may do without asking. See [Choose agent permissions](/reference/agent-permissions/).

## Start it

1. Select the session. On the prompt bar above the message box, select **tools**, then **Auto prompt**. You can also use the session row's **⋮** in the **Sessions** sidebar.
2. In **Prompt**, write what to send each time. It should make sense on every run, for example:

   ```text
   Continue with the next unchecked item in plans/greet-blank-names.md.
   Run the tests after each change. If every item is checked, say so and change nothing.
   ```

3. Set **Interval minutes**, the time between runs. It starts at 30.
4. Set **Runs**, from 1 to 96. It starts at 8.
5. **Start immediately** is checked. Uncheck it if the first run should wait for one interval.
6. Look at **Schedule**, which shows when each run happens and when the last one ends. Then select **Create**.

**Expected result:** an **auto prompt** row above the message box shows your prompt, how many runs are left, and the time of the next one.

If the agent is still busy when a run is due, the prompt waits for its turn. If Firehose wasn't running at the time, it sends one prompt when it's back. The other runs that it missed aren't made up, but they still count.

<figure class="product-capture">
  <img src="/images/ui/auto-prompt.png" width="584" height="657" loading="lazy" alt="The Auto Prompt window for hello-firehose. The prompt reads: Run the tests. If any fail, fix them and run them again. Interval minutes is 30, Runs is 8, Start immediately is checked, and a schedule lists the time of each run above the Cancel and Create buttons.">
  <figcaption>The <strong>Auto Prompt</strong> window, with the time of every run. Sample prompt.</figcaption>
</figure>

## Stop it

1. In the **auto prompt** row, select the stop button (**Stop Auto Prompt**). The session row's **⋮** has the same choice.
2. In **Stop Auto Prompt?**, select **Stop**. **Keep running** closes the window without a change.

This stops future runs only. To stop what the agent is doing right now, press Escape in the message box, too.

## Change it or run it again

Select the pencil in the **auto prompt** row. When all runs are done, the window offers **Run again**. To remove the finished row, select its close button and then **Clear status**.

## If something goes wrong

- **Auto prompt isn't in the menu:** the session uses another agent, or Firehose can't send messages to it. Start a Claude Code or Codex session.
- **The row says that it failed:** the schedule ends when a run can't be delivered. This also happens when you restart a Claude Code session, because the schedule belongs to the agent that was running. Check that the session accepts a message, then create a new schedule.
- **The agent repeats finished work:** stop it, and add to the prompt how the agent can tell that it's done.

## Continue

- [Leave and return to work](/guides/return-to-work/) for what to check when you come back.
- [Automate work with Workflows](/guides/workflows/) when the task has several different steps.
