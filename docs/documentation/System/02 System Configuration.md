---
title: System Configuration
permalink: /documentation/System/System-Configuration/
description: The platform and tenant time zones, tenant-wide defaults for reports and models such as the default report theme, query and refresh limits, the first day of the week, the samples folder shown on Home, and where file data is stored.
createTime: 2026/10/09 17:30:00
---

# System Configuration

**Settings › General › System configuration** holds the time zone and tenant-wide defaults. Only administrators see it.

![System configuration in the default tenant: the Time zone section with Platform time zone set to Asia/Shanghai and its description, above the Reports settings](./images/settings-sysconfig-top.png)

## Time zone

The time zone decides, for a tenant:

- when subscriptions, alerts and paginated report subscriptions run, and what *today*, *last month* or *this year* mean in their filters and alert periods, message dates and file names;
- for IM apps, the dates of questions asked without a user time zone, silence times and the directory sync schedule;
- which day each record is counted in on the [Audit Log](/documentation/System/Audit-Log/#overview-tab) dashboards.

There are two levels. In the default tenant the row is called **Platform time zone**: it is the zone of every tenant that has not set its own. In any other tenant the row is **System time zone**, and its first option, **Same as platform (*zone*)**, keeps the tenant on the platform zone and follows it when it changes.

![A tenant's time zone falls back to the platform time zone, and that to the server's zone; the zone drives schedules, relative dates, message dates, IM and audit statistics. A Daily 08:00 subscription runs at 08:00 Shanghai in tenants that follow the platform and at 08:00 Los Angeles in a tenant set to America/Los_Angeles](./images/time-zone-resolution.svg)

| | Default tenant | Other tenants |
| --- | --- | --- |
| Row title | **Platform time zone** | **System time zone** |
| Default | **Same as server (*zone*)**: the zone of the Datafor server's operating system | **Same as platform (*zone*)** |
| Who can change it | Platform administrators (*Only platform administrators can change it.*) | Administrators of that tenant (*Only administrators of this tenant can change it.*) |
| A change affects | The platform zone and every tenant that follows it | Only this tenant |

Pick the zone your business days are counted in. Only region names such as *Asia/Shanghai*, *Europe/Berlin* or *America/New_York*, and *UTC*, are offered: they carry daylight saving rules, which a fixed offset such as UTC+08:00 does not. Type in the list to search; the search matches the text shown, so typing *Same* finds the follow option again after you picked a zone.

A time zone change is saved with the other settings on the page. After a change, the next run times of the affected tenants' subscriptions and alerts are rearranged within about 30 seconds, and their audit statistics are summarized again, which can take a while on a large log. Other tenants are not touched. A change is recorded in the audit log as **Edit system settings**.

## Settings

Some settings only seed **new** reports or models; others apply to **all** reports after they are reopened.

| Group | Setting | Default | Applies to |
| --- | --- | --- | --- |
| **Reports** | **Report default font** | System default | New reports. Independent of the interface font. |
| | **Default report theme**: Classic, Simple, Business, Teal, Warm, Muted, Dark, Tech Blue, Graphite | Classic | New reports. The theme sets the page background, palette and component styles; see [Page Settings](/documentation/Visualization/Size-Display/). |
| | **Default color scheme**: Default, Classic, Color-blind friendly, Pastel, Paired, Dark | Default | New reports |
| | **Default tooltip style**: Dark, Light | Dark | New reports |
| | **Empty data message**: **Show** and **Text** (up to 100 characters) | Show on, text empty | All reports and components without their own empty-data setting, after they are reopened. Empty text shows *No data* in each viewer's language. |
| **Modeling** | **Default measure format**: **Number** (`#,##0`, `#,##0.0`, `#,##0.00`) and **Percentage** (`0%`, `0.0%`, `#,##0.00%`) | `#,##0.00` and `#,##0.00%` | New measures, after reopening the modeler. **Number** is used for new measures and calculated measures. **Percentage** is not applied automatically: for a measure whose unit is %, set its format yourself. |
| | **Default model cache expiration** (seconds, 0 = no cache) | 0 | New models, after reopening the modeler |
| | **First day of the week**: Monday, Sunday | Monday | All reports after reopening: "this week", "last week", date pickers, calendar chart. Match the model's week definition. |
| **Queries and refresh** | **Default chart query row limit** (100–200,000 rows) | 20,000 | All reports after reopening, unless the page sets its own **Max query records** |
| | **Minimum auto-refresh interval** (1–86,400 s) | 2 | All reports, including shared and embedded ones: shorter refresh intervals run at this value |

<div align="left"><img src="./images/settings-sysconfig-report-theme.png" alt="Default report theme set to Classic, with the list Classic, Simple, Business, Teal, Warm, Muted, Dark and Tech Blue open, and Applies to new reports. Existing reports retain their own settings" width="790px" /></div>

New reports store the font, theme, color scheme and tooltip style on their first **Save** or **Save as**; changing them here later does not change those reports. Reports created before 11.00 use the **Classic** theme and look as before.

**Default chart query row limit** caps the rows a chart fetches. A chart with more data points than the limit is not drawn and asks the reader to add a filter. The limit protects the browser, not the database: the query sent to the database is the same. Before 11.00 the default was 5,000, so charts with 5,000 to 20,000 points that used to ask for a filter now draw. A report whose page sets its own **Max query records** keeps that value. The empty data message is not stored in reports: it is read when a report opens. New reports also start with the table style **Minimal**, which is not configurable here.

Query timeout and concurrency are on the [Query engine](/documentation/System/Query-Engine/) page, linked from **Queries and refresh** for administrators of the default tenant; tenant administrators cannot change them. Reports wait for a query for the engine's query timeout plus 10 seconds.

The **Auto-build knowledge index** switch, here until 10.02, is now at the top of **Settings › AI Agent › Knowledge indexes**; see [Preparing Data for AI](/documentation/AI-Agent/Preparing-Data-for-AI/).

## Home page

![Home page section: Samples folder set to /public/Samples, with its description and Using defaults](./images/settings-sysconfig-samples-folder.png)

**Samples folder** is the folder whose reports Home lists under **Sample reports**: the five most recently modified reports placed directly in it, and **View all** opens it. The default is **Public › Samples**; the picker offers only folders under **Public**, and saving checks that the folder exists. The change shows after users refresh Home. How the list and the covers are made is described in [Sample reports](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports).

The folder's permissions are yours to set: everyone who can read a report in it sees it on Home, together with its cover. Give readers read-only access so that a reader who opens a sample and saves it does not change it for everyone.

## File data

The **File data** section appears only when the platform administrator allows the tenant to store uploaded file data in its own PostgreSQL. **File data storage** then says where new file datasets are stored, the Datafor built-in database or the tenant's database, and **Change** switches it. Data in the tenant's own database is not part of Datafor backups. See [File Datasets](/documentation/Datasource/File-Dataset/).

## Working on the page

- **Search settings** filters the rows by name and description.
- Each row shows **Using defaults** or **Custom**; a changed row shows its default and **Restore default**.
- Once you change something, a bar at the bottom counts the changes (*n unsaved changes*) and offers **View changes** (each setting's old and new value), **Discard** and **Save**. Setting a value back to what it was removes it from the count. **Save** sends only the changed settings, the time zone included. Leaving the page, or closing or reloading the browser tab, with unsaved changes asks first.
- Two administrators can save at the same time without overwriting each other's settings; if both change the same setting, the later save wins. After saving, the page shows the latest values, including other administrators' changes.
- Every saved change is recorded in the [Audit Log](/documentation/System/Audit-Log/) as **Edit system settings**, with its old and new value.

Settings are stored per tenant.

Related: [Settings Overview](/documentation/System/Settings-Overview/) · [Page Settings](/documentation/Visualization/Size-Display/) · [Fonts](/documentation/Console/Fonts/)
