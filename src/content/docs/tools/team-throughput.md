---
title: "Team Throughput"
description: "Choose a GitHub organization, read eight weeks of issue and pull request activity, and investigate a busy week."
verified: "2026-12-16"
evidence: ["throughput-beta"]
---

Use **Team Throughput** to see which issues your organization opened, which pull requests reached review, and which ones merged. You can narrow the view to one repository and check the individual events behind a weekly count.

## Open the dashboard

This beta is off by default and was added after Firehose 1.5.0. Open Firehose on the computer that runs it or over your [tailnet](/getting-started/connect/#turn-on-tailnet-access). The dashboard is private to the server owner.

Firehose uses the GitHub CLI (`gh`) account on that computer. The account must be an **owner of the GitHub organization**. Admin access to a repository alone doesn't qualify.

1. Open **Settings** → **Beta features** and turn on **Show Team Throughput** on this device.
2. Close Settings and select **Team Throughput** in the sidebar.
3. Under **GitHub organization**, choose an organization. Firehose remembers the choice for this account on this device.
4. Check the coverage note above the results. If the connection sees only public repositories, the totals exclude private work.

## Read the weekly counts

The chart shows eight weeks, including the current week so far. Select **Table** to compare exact numbers. Each week runs from Monday through Sunday.

| Metric | What counts |
| --- | --- |
| **Issues filed** | Issues opened during the week |
| **PRs ready for review or approved** | Pull requests marked ready for review or approved at least once that week, excluding those merged in the same week |
| **PRs merged** | Pull requests merged that week |

Suppose a teammate marks a pull request ready on Tuesday and two reviewers approve it on Thursday. That adds **one** to the review count. If it merges on Friday, it moves from the review count to the merge count for that week. If it merges the following Monday, the first week keeps its review and the next week gains a merge.

## Trace a count to individual changes

1. Select a repository to focus the chart, calendar, agenda, and open pull requests. If **Filter repositories** appears, type part of the name to find the row, then select it.
2. Choose a date on the calendar to see that day's events. Select **Week** to see the full week in the agenda. The agenda can show several events for a pull request counted just once in the chart.
3. Select **All repositories** to return to the organization totals.

## If something is missing

- **No organization listed?** Check which account is signed in to GitHub on the Firehose computer. Confirm ownership and authorize single sign-on if your organization requires it. Choose **Recheck list**, or **Try again** if the list is empty.
- **Recent changes missing?** Select the refresh icon (**Refresh from GitHub**) to update the selected organization's activity. Check the coverage note again before comparing totals.
- **No beta switch?** Check the [Firehose version](/guides/update/) and make sure you're using the computer itself or your tailnet. The public server address hides these settings.
