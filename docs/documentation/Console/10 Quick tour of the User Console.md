---
title: "Quick Tour of the Console"
permalink: /documentation/Console/Quick-Tour-of-the-Console/
description: What is on Home, where its sample reports and their covers come from, and what each area of the left navigation is for.
createTime: 2026/09/01 22:03:26
---

# Quick Tour of the Console

The console is where you find reports, ask the AI Agent, and manage data, models and the server. What you see depends on your permissions.

![Console Home: the navigation with Home, AI Agent and the Content, Data and System groups, the shortcuts Create report, Connect data, Create model and Ask AI, Recent work with name, location, last opened, favorite and open-in-new-tab buttons, and the first Sample reports covers](./images/console-home.png)

## Home

- Shortcuts: **Create report**, **Connect data**, **Create model**, and **Ask AI** when AI is enabled for you.
- **Recent work**: the last 8 reports and analysis models you opened, with their path; **View all** lists more.
- **Sample reports**: reports to look at or copy from; see below.

A report created from Home is saved in **Personal** unless you choose another folder. See [Create Your First Analysis Report](/documentation/Start/Create-Your-First-Analysis-Report/).

### Sample reports

**Sample reports** lists up to five reports from a *samples folder*, by default **Public › Samples**. **View all** opens the folder.

![Which list Home shows: saved branding cards first, then the samples folder, then the samples of an upgraded installation, otherwise nothing; and each card's cover: an uploaded cover, else an automatic screenshot of a dashboard, else a placeholder](./images/home-sample-reports.svg)

- Only reports placed directly in the folder are listed (dashboards, paginated reports and `.prpt` reports, not subfolders), newest **Last modified** first. To move a report to the front, open it and save it again, or copy a new report into the folder. Each user sees only the reports they can read.
- Administrators choose the folder in [System Configuration](/documentation/System/System-Configuration/#home-page). It must be under **Public**. A new installation sets **Public › Samples** to read-only for signed-in users and full control for administrators; a folder you pick keeps the permissions you give it.
- **Covers.** A dashboard's cover is a screenshot that Datafor takes in the background the first time Home needs it, and again after the report is modified; until it exists, a placeholder is shown and replaced about 15 seconds later. Paginated and `.prpt` reports show a placeholder unless an administrator uploads a cover. Automatic screenshots need the render service that is installed with the AI Agent.
- **Set cover.** In the samples folder, an administrator (including a tenant administrator) can open a report's **⋮** menu › **Set cover** and choose a PNG or JPG of up to 2 MB, 640 × 400 recommended. The image fills the card and is cropped from the center. An uploaded cover wins over the screenshot and is kept when the report changes. In the same dialog, **Restore automatic screenshot** (dashboards) previews the background screenshot and replaces the upload when you save; **Remove cover** (other reports) goes back to the placeholder when you save. If the screenshot cannot be taken, the uploaded cover is kept.

![Set cover dialog for Larkwood - Sales Overview: the current automatic screenshot, Choose image, the size and format hint, Cancel and Save](./images/set-cover-dialog.png)

On an installation upgraded from before 10.02 there is no samples folder, so Home keeps showing the samples it showed before, without **View all**. To switch, [import the 10.02 sample package](/documentation/Setup/Importing-the-Sample-Reports/), which creates **Public › Samples**, or create a folder under Public, put reports in it and choose it as the samples folder. If [Branding](/documentation/Console/Branding/#cards-saved-in-an-earlier-version) has saved report cards, Home shows the cards until they are moved to the samples folder.

## Left navigation

| Item | Use it to |
| --- | --- |
| **Home** | Start a task or resume recent work |
| **AI Agent** | Ask questions about your data in plain language. Shown when AI is enabled; users without AI permission see *Please contact your administrator to enable AI for this user*. See [AI Agent](/documentation/AI-Agent/AI-Chat/). |
| **Content › Personal**, **Public** | Your own folders and the shared folders you may open. **New** creates a folder, a dashboard **Report** or a [Paginated Report](/documentation/Paginated-Reports/Understanding-Paginated-Reports/); it is offered only in folders you can write to. |
| **Content › Favorites**, **Recent** | Items you starred, items you opened recently |
| **Content › Trash** | Items you deleted, to restore or remove for good. See [Trash](#trash). |
| **Data › Data sources** | Database connections and uploaded files |
| **Data › Models** | Analysis models: fields, relationships, measures |
| **Data › Metrics library** | Agreed definitions of business metrics. See [Metrics Library](/documentation/Metrics-Library/Metrics-Library/). |
| **System › Tools** | Parameters, data dictionary, GeoJSON maps and other tools |
| **System › Users** | Users, roles and their permissions |
| **System › Portal** | A site for people who only read reports: navigation, style, sign-in page. See [Data Portal](/documentation/Console/Data-Portal/). |
| **System › Settings** | Server administration. See [Settings Overview](/documentation/System/Settings-Overview/). |

There is no Lineage entry in the navigation. To see what a report, model or data source uses and what uses it, open its actions menu › **View item lineage**; administrators find broken references and unused models under **Settings › Operations › Lineage check**. See [Understanding Lineage](/documentation/Lineage/Understanding-Lineage/).

The button at the left of the top bar hides and shows the navigation. While you edit a report or a model, the navigation is hidden to give the editor the width; the same button brings it back for the moment, and the next editor opens without it again. The search box at the top finds reports, models and folders by name. **?** at the top right opens help, and the avatar opens [My Account](/documentation/Console/My-Account/).

## Find a report

Open a folder and click a report to view it; click **Edit** in the report to change it. Use the breadcrumb to go up and the search box at the top to find a report, model or folder by name. When several items share a name, check the path. The browser tab shows the name of the open report, so several reports in several tabs can be told apart.

![Folder list with three reports ticked; the icons Delete, Download, Copy and Move appear next to New and Upload](./images/content-batch-toolbar.png)

In a folder list, ticking rows offers actions for all of them: **Delete**, **Download** and, when only files are ticked, **Copy** and **Move**. Choose the target folder and click **Save**.

- **Copy** gives a copy a new name when the target already has a file with that name. If some files cannot be copied, the message lists them.
- **Move** moves all files or none: if the target already has a file with one of the names, the names are listed and nothing is moved.
- Copies keep the locked permissions of the original; the person who copies gets **Full control** of the copy.

Files other than reports, for example an uploaded PDF, are listed too; click the name to download one. The search filters the list as you type. A new search term clears the ticks, so a bulk delete or download never touches rows you can no longer see; a search without hits says *No results match “…”*. **Personal** has no **Modified by** column, because only you can change the files there; **Public** and other shared folders show who saved each file last. A copied file lists the person who made the copy, not the author of the original.

Deleting a report needs the **Delete** or **Full control** permission on it; **Edit** alone is not enough. See [Permission Evaluation Overview](/documentation/System/Permission-Evaluation-Overview/).

## Trash

**Delete** in a folder or on the **Models** list moves the item to **Content › Trash**: folders, reports, paginated reports, analysis models and other files. The last deleted item is listed first.

![Trash with five deleted items; the actions menu of the first report shows Delete permanently and Restore](./images/trash-actions.png)

| To | Do this |
| --- | --- |
| Get an item back | Point to the row, click **⋮** and choose **Restore**. It returns to the folder it came from. Restoring a folder brings back its contents. |
| Remove one item for good | Click **⋮** and choose **Delete permanently**, type `DELETE` and confirm. |
| Remove several | Tick the rows and click **Delete** in the toolbar. |
| Empty Trash | With nothing ticked, click **Delete all** in the toolbar. |

- **You see only what you deleted yourself.** If a colleague deleted your report from a shared folder, it is in the colleague's Trash and only they see it there. The [audit log](/documentation/System/Audit-Log/) tells an administrator who deleted it.
- **A name that is taken stops the restore**: *A file or folder named "Sales" already exists in the original location. Move it elsewhere or delete it first, then restore again.*
- **Deleted items break what uses them.** Reports stop working while their model is in Trash and work again once it is restored.
- A permanent deletion cannot be undone; only a [backup](/documentation/System/backup/) brings the item back.
