---
title: "Team Throughput"
description: "Choose a GitHub organization, read eight weeks of issue and pull request activity, and investigate a busy week."
verified: "2026-12-29"
evidence: ["throughput-beta", "v160-release-notes", "v163-tool-tabs"]
---

Use **Team Throughput** to see which issues a GitHub organization opened, which pull requests reached review, and which ones merged over the last eight weeks. You can narrow the dashboard to one repository and inspect the individual events behind any weekly count.

:::note[Beta]
**Team Throughput** is a beta feature added in Firehose 1.6.0. It is off by default and may change or be removed in later releases.
:::

## Before you begin

- **Server or tailnet connection.** Open Firehose on the computer running it or over your [tailnet](/getting-started/connect/#turn-on-tailnet-access). Team Throughput is private to the server owner and is hidden over a public server address.
- **GitHub organization owner in `gh`.** Firehose reads GitHub using the GitHub CLI (`gh`) signed in on the Firehose computer (run `gh auth status` there to check which account is active). That account must be an **owner** of the GitHub organization; repository admins, organization members, and custom non-owner roles don’t qualify.
- **Token access for private repositories.** A classic token needs `read:org` to list organization memberships and `repo` to include private repositories. If your connection can only see public repositories—or GitHub doesn’t confirm private repository coverage—the dashboard says so above the results.

## 1. Open the dashboard

1. Open **Settings** → **Beta features** and turn on **Show Team Throughput** (this setting applies to this device only).
2. Close Settings and select **Team Throughput** (the bar-chart icon) on the icon rail at the far left.
3. Under **GitHub organization**, choose an organization. Firehose remembers your selection for this GitHub account on this device.
4. Read the coverage note above **Weekly throughput** to confirm how many repositories the connection can see and whether private repositories are included.

**Expected result:** **Weekly throughput** shows eight weeks of activity for the selected organization, followed by **Repositories**, a calendar and agenda, and open pull requests.

## 2. Read the weekly counts

**Weekly throughput** shows eight Monday–Sunday weeks, including the current week so far. Switch between **Chart** and **Table** to compare exact numbers.

| Metric | What counts |
| --- | --- |
| **Issues filed** | Issues opened during the week |
| **PRs ready for review or approved** | Pull requests marked ready for review or approved at least once that week, excluding pull requests merged in the same week |
| **PRs merged** | Pull requests merged that week |

Suppose a teammate marks a pull request ready on Tuesday and two reviewers approve it on Thursday. That adds **one** to **PRs ready for review or approved**. If it merges on Friday, it moves from the review count to **PRs merged** for that week. If it merges the following Monday, the first week keeps its review count and the next week gains a merge.

## 3. Trace a count to individual changes

1. In **Repositories**, select a repository to focus the chart, calendar, agenda, and open pull requests on that repository alone. When six or more repositories appear, type part of a name in **Filter repositories**; when more than eight appear, select **Show all *N* repositories** to expand the list.
2. Pick a date on the calendar to inspect that day’s events in the agenda, or switch the agenda between **Week** and **Day** and use the previous/next arrows. Because the agenda lists every milestone, a single pull request counted once in **Weekly throughput** can show multiple events in the agenda.
3. Select **All repositories** above the chart (or select the active repository row again) to return to organization-wide totals.

## If something is missing

- **No organizations to show, or an organization is missing.** Confirm which account `gh auth status` reports on the Firehose computer, verify that account has active owner access to the organization, and authorize single sign-on (SSO) for that connection if the organization requires it. Then select **Recheck list** (or **Try again** when the list is empty).
- **Recent changes aren’t showing.** Select the refresh icon (**Refresh from GitHub**) in the top-right header to request fresh activity for the selected organization, then recheck the coverage note.
- **Warning banner such as “Some numbers are incomplete” or “Out of date: the last refresh from GitHub failed”.** Read the banner lines before comparing totals—partial metrics or GitHub rate limits can lower counts until a full refresh succeeds.
- **No Team Throughput switch in Beta features.** Check your [Firehose version](/guides/update/) (Team Throughput was added in Firehose 1.6.0) and confirm you’re connected on the Firehose computer or over your tailnet rather than a public server address.
