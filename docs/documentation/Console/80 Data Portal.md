---
title: Data Portal
permalink: /documentation/Console/Data-Portal/
tags:
  - Portal
  - Navigation
description: Give people who only read reports their own site - build its navigation from reports in Public, choose a style, set up the sign-in page, enable it, and find out why someone does not see a report.
createTime: 2026/12/29 01:20:00
---

# Data Portal

The portal is a site for people who only read reports. They see topics such as Sales or Finance with the reports under them, and nothing of the console: no folders, data sources or models. You decide what is in it under **System › Portal**.

![Portal with the topics Sales, Stores and Finance and the link Help Desk in the top bar, the reports of Sales on the left, and two open report tabs with a favorite button and Full screen](./images/portal-style-topics-on-top.png)

## Portal and console

![Where users land while the portal is enabled: a Reader on a computer always lands in the portal, from the portal or the console address; Creators and administrators land in the portal or the console depending on the address; anyone on a phone gets the phone interface, whose Public tab shows the portal navigation](./images/portal-where-users-land.svg)

- The portal address is your server address followed by `/datafor/portal`, for a tenant `/datafor/t/<tenant-id>/portal`. The settings page shows it next to the title, with a copy button.
- While the portal is disabled, its address opens the console. Only a signed-in administrator can open the portal then, to check it before enabling it.
- Share links and embedded reports work as before, with or without the portal.

## How the navigation relates to Public

![The portal navigation points at reports in Public: Sales Overview and Sales by store both point at Larkwood - Sales Overview, Store Network points at Larkwood - Store Network, a draft that was not added is not in the portal, and the link Help Desk points at a web address](./images/portal-navigation-and-public.svg)

Reports stay where they are. The navigation only points at them, so:

- A new report in Public does not show up in the portal until you add it. Drafts can stay in Public.
- Editing a report changes it in the portal at once. Renaming or moving it does not break the navigation; a report without a display name of its own appears under its new name.
- Removing a report from the portal does not delete it.
- Reports in **Personal** cannot be added. Move or copy them to Public first.

## Build the portal

You need an administrator account. Keep the reports in Public, preferably in a folder per audience, so that you can grant permissions on the folder instead of on each report.

![Portal settings: the portal address after the title, the Enable the portal switch, Open the portal and Save; the navigation with topics, groups, reports and links on the left; portal style, first page, portal name, sign-in text and background on the right](./images/portal-settings.png)

### 1. Add topics, reports and links

1. Click **Add topic**, enter a name and choose an icon.
2. In the topic, click **Add reports**. Choose a folder on the left, tick the reports and click **Add**. Ticks are kept while you change folders or search, so one round can collect reports from several folders. **In the portal** shows where a report already is.
3. For a topic with many reports, click **Add group** and add the reports to the groups.
4. Drag the handle at the left of a row to change the order or to move a report to another topic or group.

![Add reports to Stores: folders of Public on the left; on the right the reports with type, date modified and their place in the portal; two reports ticked, one marked Already here](./images/portal-add-reports.png)

The buttons of a topic or group that already has content appear when you point at its row. The **⋮** menu renames or removes an item. Removing a topic or group removes everything in it from the portal.

Report names in Public often carry prefixes or versions. **⋮ › Change display name** gives the report a short name for this place in the portal; the file name stays.

**Add link** puts another website into the navigation, at the top level or inside a topic, for example a help desk or a data entry form.

![Add link dialog with Name, Address, Open in with The portal and A new window, and the icons, the last cell being the upload](./images/portal-add-link.png)

- **A new window** works for every website. **The portal** opens it as a tab like a report; choose it only for sites that allow it, and test it, because many websites refuse to be shown inside another page and leave the tab blank.
- Datafor does not check permissions for links. Everyone who can sign in sees them, so do not put a secret into the address.

### 2. Choose a style

| Style | Layout | Suits |
| --- | --- | --- |
| **Topics on top** | Topics in the top bar, the reports of the topic on the left (picture at the top of this page) | A handful of topics with several reports each |
| **Sidebar** | Topics and reports in one list on the left, which can be hidden | Many topics, or long topic names |
| **Drop-down menus** | Topics in the top bar, reports in a menu below | Wide reports: nothing takes width from the report |

![Sidebar style: topics, groups and reports in one tree on the left, the report on the right](./images/portal-style-sidebar.png)

![Drop-down menus style: the menu of Sales is open below the top bar and shows the groups Overview and Statements side by side](./images/portal-style-drop-down.png)

The style applies to everyone. You can change it at any time without touching the navigation.

**Open first after sign-in** is **Home** unless you choose a report. Choose one when most people come for the same report. Users who may not view it get Home.

### 3. Name and sign-in page

**Portal name** appears next to the logo, on the sign-in page and as the browser tab title of Home; with a report open, the browser tab shows the report name. The portal has its own sign-in page with the name, a short text and a background image.

![Portal sign-in page: the portal name and text on the brand color at the left, the logo and the sign-in form at the right](./images/portal-sign-in.png)

- The logo, brand color, interface font and copyright text come from [Branding](/documentation/Console/Branding/). So do **Remember me**, **Forgot password** and **Single sign-on**: the portal shows the ones that are turned on there.
- The background image is covered with a tint of the brand color so that the text stays readable. A photo without text in it works best.
- **View the sign-in page** shows the result without signing you out. Save first.

### 4. Check, then enable

1. Click **Save**. Changes on this page, including the switch, count only after saving. If a colleague saved in the meantime, your save is refused so that nothing is overwritten; refresh the page and make your changes again.
2. Click **Open the portal** to check names, order and links. As an administrator you see every report, so this does not test permissions.
3. Turn on **Enable the portal** and click **Save**.
4. Sign in as a Reader from each audience, in a private window: are all expected reports there, does each show data, and is nothing there that should not be?
5. Copy the portal address and send it out. Bookmarks to the console keep working; Readers are taken to the portal.

Enable the portal outside busy hours the first time: from that moment Readers no longer get the console. Turning the switch off brings the console back for them, and the settings are kept.

Later changes reach users the next time they open or refresh the portal.

## Who sees which report

The portal has no permissions of its own. It uses those of the reports and the data:

![A report shows data when three conditions hold: it is in the navigation, otherwise nobody finds it in the portal; the user has Read on the report, otherwise it is left out for this user and empty groups and topics disappear; the user has Read on the analysis models it uses and their data sources, otherwise the report opens with a message instead of the data. Row and column rules still apply](./images/portal-report-visibility.svg)

1. In **Public**, open the **⋮** menu of the folder or report › **Permissions** and grant **Read** to the role of the audience. See [Access Control List](/documentation/System/Access-Control-List/).
2. If **Permissions saved** then lists models or data sources, the role cannot read them yet. Grant **Read** on them under **Models** and **Data sources**.

Two people can therefore see different portals under the same address: the sales role gets Sales and Stores, the finance role only Finance. Rows and columns inside a report are limited with [Data Security](/documentation/Datasource/Data-Security/).

Leaving a report out of the navigation is not a permission. A user who has **Read** can still open it through a link from another report or a share link.

## Using the portal

![Portal home: Recent with name, place in the portal and time, and My favorites with filled hearts](./images/portal-home.png)

- **Home** lists the last 10 reports you opened and your favorites, as far as they are in the portal. The heart at the top right of a report adds it to the favorites.
- **Tabs.** Each report opens in a tab. When you come back to a tab, filters and scroll position are as you left them. Up to 10 tabs can be open. Refreshing the browser closes them.
- **Search reports** finds reports and links by their name in the portal, by topic and by group.
- **Full screen** hides everything but the report. **Esc** ends it.
- **Export, subscribe, share** and other actions are in the toolbar of the report, as in the console and with the same permissions. **Edit** is missing on purpose: Creators change reports in the console, through **Open the console** in the account menu.
- **AI Agent** appears if AI is enabled and you may use it.
- If the session expires, sign in again on the same page; the report you were reading opens again.

### On a phone

The address and account are the same. The tabs are **Recent**, **Favorites**, **Public** and, for Creators and administrators, **Personal**. **Public** shows the portal navigation instead of the folders. Links open in a new browser tab. The portal style applies to computers only.

![Phone: the portal sign-in page, the Public tab with the topics Sales, Stores and Finance and the link Help Desk, and the topic Sales with its groups and a link](./images/portal-phone.png)

## Single sign-on

When OAuth 2.0, SAML 2.0 or CAS is enabled under [Single Sign-On](/documentation/System/Single-Sign-On/), the portal sign-in page offers **Sign in with single sign-on**, and users return to the portal afterwards. Whether they see the page at all depends on the path rules:

| **Paths that require single sign-on** | Opening the portal address |
| --- | --- |
| Empty | Goes straight to the identity provider. Users already signed in there get the portal without a prompt. |
| Filled, without the portal address (or the portal address is under **Paths that skip single sign-on**) | Shows the portal sign-in page with the button and the password form. |

**Logout** ends on the portal sign-in page in both cases, so that the next person at the computer is not signed in with the previous account by accident.

## Tenants

Each [tenant](/documentation/Multi-tenancy/Multi-tenancy/) has its own portal: its administrator builds the navigation, chooses the style and enables it. Settings are not inherited from the default tenant. The logo and colors follow the tenant's branding, or the platform's if the tenant has none.

## Troubleshooting

| Problem | Likely cause | What to do |
| --- | --- | --- |
| A user does not see a report that administrators see | No **Read** on the report or its folder | Grant it in Public. The user refreshes the portal. |
| *There are no reports you can view here* | No **Read** on any report in the navigation | As above. New users often lack the business role that carries the grants. |
| The report opens with a message about the analysis model instead of data | No **Read** on the model or its data source | Grant it under **Models** and **Data sources**. |
| The report opens, but tables are empty | Row access rules of Data Security leave no rows for this user, or a filter does | Check the filters, then the [row access rules](/documentation/Datasource/Data-Security/). |
| A link opens a blank tab | The website cannot be shown inside another page | **⋮ › Edit link**, choose **A new window**. |
| **Report deleted** in the settings | The file is in the Trash or was deleted for good. Users no longer see the entry. | Restore the file, or remove the entry. |
| **Open the portal** is grayed out | Unsaved changes | Click **Save**. |
| The portal address opens the console | The portal is disabled, or this is the address of another tenant | Compare with the address on the settings page of that tenant. |
| A Reader still gets the console | The page was open before you enabled the portal | Refresh the page. |

## Limits

| Item | Limit |
| --- | --- |
| Levels | 3: topic, group, report or link. The top level holds topics and links. |
| Reports | Dashboards and paginated reports in Public |
| Entries in the navigation | 2000 |
| Name, text on the sign-in page | 100 and 200 characters |
| Link address | 2000 characters, starting with `http://` or `https://` |
| Icon (topics and links at the top level) | SVG or PNG, up to 200 KB, SVG without scripts |
| Background image | PNG, JPEG or WebP, up to 5 MB |

Saving the portal settings is recorded in the [audit log](/documentation/System/Audit-Log/).
