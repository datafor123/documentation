---
title: AI Operations and Quotas
permalink: /documentation/AI-Agent/AI-Operations-and-Quotas/
description: Review AI Agent usage, set the optional daily question quota per user, and decide how long questions, diagnostic records and report drafts are kept.
createTime: 2026/09/01 21:50:50
---

# AI Operations and Quotas

The **Ops** panel of the AI Agent shows usage statistics and holds the daily question quota.

## 1. Open Ops

1. Click **AI Agent** in the left navigation, directly below **Home**.
2. Click **Ops** in the top toolbar. **Ops** is shown to administrators only.

The panel contains **Usage** and **Quota** tabs.

## 2. Review usage

Use **Today**, **Last 7 days**, **This month**, or **Custom** to select a period, then click **Refresh**.

<div align="left"><img src="./images/ai-ops-usage-panel.png" alt="Ops panel, Usage tab for Last 7 days: Questions, Success rate, Response time with p95, and Total tokens with input and output" width="420px" /></div>

The current summary shows:

- Questions
- Success rate
- Response time and p95
- Total input and output tokens

Use these values to identify usage growth, failed requests, latency changes, and token consumption. They are operational indicators; investigate request details and provider logs before assigning a cause to an anomaly.

For queue monitoring, worker configuration, and a repeatable capacity test, see [Managing High Concurrency](/documentation/AI-Agent/Managing-High-Concurrency/). The Response time card uses recorded run durations; measure submission-to-answer time separately when evaluating queue waiting.

## 3. Configure daily question quotas

Open **Quota**.

<div align="left"><img src="./images/ai-ops-quota-panel.png" alt="Ops panel, Quota tab: Enable daily question quota, Default quota, Exempt administrators, Overrides by role and user type with Add rule, and Save" width="420px" /></div>

Available controls are:

| Control | Purpose |
| --- | --- |
| **Enable daily question quota** | Turns per-user daily question limits on or off. Off by default. |
| **Default quota** | Sets the default questions per day per user. |
| **Exempt administrators** | Excludes administrators from the daily limit when enabled. On by default. |
| **Overrides by role and user type** | Adds more specific quota rules. |

When one user matches several rules, the largest quota wins. Click **Save** after changing quota settings.

How questions are counted:

- **The day follows the server's time zone.** The count restarts at midnight on the AI Agent server, not at midnight for each user.
- **Failed and cancelled questions are not counted.** A question counts on the day it was asked, even if it finishes after midnight.
- **Questions asked at the same moment** can each pass the check, so a user can exceed the limit by the number of questions still being submitted.

A user who has reached the limit sees:

> You have used up the question allowance for today (_quota_ per day). You can ask again after _time_. Contact your administrator if you need a higher limit.

_quota_ is the user's daily quota, and _time_ is the next midnight of the server, shown in the user's local time. The question is not started.

Daily quotas control usage over a day; they do not cap simultaneous questions or increase processing capacity. Size analysis workers separately using [Managing High Concurrency](/documentation/AI-Agent/Managing-High-Concurrency/).

## 4. Agent data retention

The AI Agent keeps a record of every question it answers: the run, with sample rows of the result, and diagnostic traces. It also keeps the report drafts made by **Report from this conversation** and by AI clients. Since 10.03 the platform administrator decides how long these are kept in **Settings › AI Agent › Platform settings**.

The page is shown only to the platform administrator: the administrator of the default tenant who manages tenants. It applies to the whole server, all tenants included; tenant administrators do not see it.

<div align="left"><img src="./images/ai-platform-settings-retention.png" alt="Settings › AI Agent › Platform settings: Data retention with Delete expired records off, Keep run records 90, Keep diagnostic records 14, Keep report drafts 30 days, the Preview impact result and Last sweep No sweep yet" width="100%" /></div>

| Setting | Default | What it does |
| --- | --- | --- |
| **Delete expired records** | Off | Turns deleting on. While it is off, nothing is deleted and the other values have no effect. |
| **Keep run records (days)** | 90 | Questions and their results older than this are deleted, with everything recorded for them. |
| **Keep diagnostic records (days)** | 14 | Diagnostic traces older than this are deleted. It cannot be longer than the run records. |
| **Keep report drafts (days)** | 30 | Drafts not written to for this long are deleted, saved or not. A report saved from a draft is in Datafor and stays. |

Periods are whole days from 1 to 3650; there is no "keep forever" other than leaving deleting off.

1. Set the periods and click **Preview impact**: *With these periods, the first sweep would delete 1647 run records, 136599 diagnostic records and 0 report drafts.* Nothing is deleted by the preview.
2. Turn on **Delete expired records** and save. When the change would delete records, Datafor asks first, with the counts: *Delete expired records?* … *They cannot be recovered.* Click **Save and delete**.
3. Within a minute, without a restart, the first sweep runs; after that it runs every hour. **Last sweep** shows the time and what it deleted, or that it failed and will be retried.

Each value shows where it comes from: **Set here**, **From .env** (the keys `AGENT_VNEXT_RETENTION_ENABLED`, `AGENT_VNEXT_RETENTION_RUN_DAYS`, `AGENT_VNEXT_RETENTION_TRACE_DAYS` and `AGENT_VNEXT_RETENTION_REPORT_DRAFT_DAYS` in `ai-agent/.env`), or no tag for the built-in default. A value set here wins over `.env`. **Revert to .env and defaults** removes the values set here at once.

- A run that a conversation still uses for follow-ups is kept until it is no longer needed.
- The audit log is not affected; it has its own retention under **Settings › Operations › Audit log**.
- A conversation in **History** whose runs were deleted may no longer show its answers.
- The sweep runs in its own process of the AI Agent, so with the default two dispatch workers the Agent runs six processes; with deleting off, the process stays idle.
