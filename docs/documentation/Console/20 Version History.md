---
title: Version History
permalink: /documentation/Console/Version-History/
description: Every save of a dashboard, paginated report or analysis model keeps a version. See who changed what, compare two versions, restore one, name it so that it is kept, or save it as a copy, and what happens when two people edit the same model.
createTime: 2026/12/29 11:30:00
---

# Version History

Every time a dashboard, a paginated report or an analysis model is saved with changes, Datafor keeps a version of it. Use the version history to find out who changed what, to go back to an earlier version, or to get back something that was deleted from a page. It is part of all editions and there is nothing to turn on.

You see the version history of everything you can edit. People who can only view a report or a model do not see it.

## Open the version history

![The right end of the report editor toolbar: Share, Mobile layout, Manage parameters, View item lineage and the highlighted Version history button, then Save as, Save and Preview](./images/version-history-button.png)

| Where | How |
| --- | --- |
| Report editor | **Version history** button (clock) in the toolbar, next to **View item lineage** |
| Paginated report designer | The same button, after **Delete selection** |
| Model editor | The same button, next to the gear button |
| Content pages and **Models** | The item's **⋮** menu › **Version history**, without opening the item |

![Version history of Sales Overview over the editor: six versions grouped by day from Today to December 14, each with time, user and a summary of the change. The version named Q4 board meeting is pointed to and shows Compare, Preview, Restore and a menu with Rename and Save as a copy](./images/version-history-panel.png)

The newest version is at the top and marked **Current**: it is what readers see now. The line under the time says what that save changed. Point to it to read all of it, and point to the row for its buttons.

- Charts and other components are listed by their titles. One without a title is listed by its fields, so give charts titles and the list becomes much easier to read.
- Some entries say where the version came from instead of what changed:

| Entry | Meaning |
| --- | --- |
| **First save** | The report or model was created |
| **Content from before version history was turned on** | The item as it was before the upgrade that introduced version history. Earlier changes were not recorded. |
| **Restored from** … | Someone restored the version of that time |
| **From Git**, **Deployment rolled back** | Replaced by an update, a deployment or a rollback; see [Git integration](/documentation/Git-Integration/How-Git-Integration-Works/) |
| **Saved through a share link** | Saved by someone who opened the report with a share link |

## What a version contains

| | In the version | Not in the version |
| --- | --- | --- |
| **Dashboard** | Pages, components, filters, parameters, report calculated measures, mobile layout | The data, the model |
| **Paginated report** | Layout, header and footer, parameters, datasets with their SQL | The data, the model |
| **Analysis model** | Tables, relationships, dimensions, measures, the data source it uses, and the settings behind the gear button: **Apply data security** and **Cache expire** | The data, the data source's own connection settings and data security rules |

Permissions, share links and subscriptions belong to the item, not to a version. Restoring leaves them as they are.

Saving without having changed anything adds no version. **Refresh** in the report editor saves unsaved changes first, so it can add one. Changes you never saved are not in the history; use **Undo** for those.

## How long versions are kept

![Timeline of versions. The last 20 are all kept. Before those, the last version of each day is kept for 90 days. Everything older is removed. Named versions are always kept and do not count toward the 20](./images/version-history-retention.svg)

- The last 20 versions of each report or model always stay, however old they are.
- Of the versions before them, the last one of each day stays for 90 days. After an afternoon with 30 saves you can still go back to how the report looked yesterday.
- [Named versions](#name-a-version) stay until you remove the name.

Moving or renaming an item keeps its history, and so does deleting it and restoring it from [Trash](/documentation/Console/Quick-Tour-of-the-Console/#trash). Deleting it permanently removes the history too.

## Compare two versions

Click **Compare** in the row of a version, then choose what to compare it with:

- **With current** shows everything that has changed since that version. Use it before restoring, to see what you would lose.
- **With previous** shows what that one save changed. Use it to find out who changed a figure, and how.

![Compare, With previous: from the version of Dec 22 to the one of Dec 28, Net sales by channel changed its name and its measure from Orders to Net Sales, Store scorecard moved, and Net sales by category was removed](./images/version-history-compare.png)

Here Ben's save of December 28 switched a chart from orders to net sales, moved a table and removed a chart. Names, measures, dimensions, filters, formulas and SQL are shown before and after, with the part that differs highlighted. For other settings, such as colors, the comparison only names what changed: "Also changed: Style".

The comparison covers how a report or model is defined. A figure that differs although the definition is the same comes from the data, or from the model behind the report: look at the model's version history as well.

## Preview a version

**Preview** opens the version in a new browser tab. The line at the top says which version it is and who saved it.

![Preview of Sales Overview with the line You are viewing the version from Dec 22, 16:40, saved by alice, followed by the buttons Save as a copy and Restore, above the report as it was then](./images/version-history-preview.png)

A report preview has the old layout with **today's data and today's model**, so the figures can differ from what people saw back then. To keep the figures of a certain day, export the report as a PDF. A model version opens in the model editor, where you can look at it but not change it.

## Restore a version

1. Check the version with **Preview** or **Compare**.
2. Click **Restore**, in the list, the comparison or the preview, and confirm.

The restored content is live at once: readers get it the next time they open the report. It is added at the top of the list as a new version, "Restored from Dec 22, 16:40", and nothing is removed from the history. To undo it, restore the version below.

If the editor is open with unsaved changes, those are lost. The confirmation says so; save first if you want to be able to come back to them.

### Restoring a model

A model is used by many reports, so restoring one affects all of them immediately. When fields that exist now are missing from the version, the confirmation lists the reports and metrics that use them:

![Restore the version from Dec 15, 10:12? Some fields will no longer exist, which affects the reports and metrics that use them. This affects 1 report: Sales Overview, 3 charts](./images/version-history-restore-model.png)

- If there are such reports, [save the version as a copy](#save-a-version-as-a-copy) instead and take over only what you need.
- The settings behind the gear button are restored too. If **Apply data security** was off in that version, it is off again: check it after restoring.

### Get back a single chart

Restoring replaces the whole report, including good changes made since. To get back only one chart:

1. Choose **⋯** › **Save as a copy** for a version that still has the chart, and open the copy.
2. Select the chart and press **Ctrl+C**, open the current report and press **Ctrl+V**; see [Copy and paste](/documentation/Start/Basic-Operations-for-Report-Design/#copy-and-paste).
3. Save the report and delete the copy.

## Name a version

Name the versions you will want to find again: the figures shown to the board, the state before a redesign, the report as a customer approved it. For the current version click **Name** in its row, for others **⋯** › **Name**.

![Name the version from Dec 29, 10:20, with 2026 year-end figures typed in and the note that named versions are never cleaned up automatically and that up to 20 versions can be named](./images/version-history-name.png)

- A named version is never cleaned up. Each report or model can have 20 of them; a name has up to 50 characters.
- To change a name choose **Rename**. To remove it, clear the box and save. The version then follows the [normal rules](#how-long-versions-are-kept) again and may be cleaned up at the next save.

## Save a version as a copy

**⋯** › **Save as a copy** creates a new report or model from an old version and leaves the original alone. The suggested name is the item's name plus the version's name, for example "Sales Overview Q4 board meeting", or "Sales Overview copy" when the version has no name.

- For a report choose the folder and the name. You need permission to create content in that folder.
- A copied model goes into the same [group](/documentation/Model/Managing-Analysis-Models/#model-groups) as the original. Until you set its permissions, only you and administrators can see it.
- The copy starts its own history.

## When two people edit the same item

If someone else saved the model after you opened it, Datafor tells you before your save replaces theirs:

![Someone else changed this model: ben saved this model at Dec 29, 11:42, after you opened it. Changed: Units per Order. Buttons Cancel, Save as new model and Overwrite](./images/version-history-model-conflict.png)

| Choice | Result |
| --- | --- |
| **Cancel** | Nothing is saved and your changes stay in the editor. Use this to talk to the other person first. |
| **Save as new model** | Your version becomes a separate model; the other person's stays. |
| **Overwrite** | Your version replaces theirs. Theirs stays in the version history. |

Dashboards give a similar warning, "This report has been saved again since you opened it." Paginated reports do not: the later save wins, and the earlier one is in the version history.

## Troubleshooting

| What you see | Reason and what to do |
| --- | --- |
| No **Version history** in the menu, or the button is dimmed | You can view the item but not edit it, or it has not been saved yet. Ask the owner or an administrator for the **Edit** permission. |
| A version you remember is gone | It was [cleaned up](#how-long-versions-are-kept). Look at the last version of that day, and name the versions you want to keep. |
| "This version uses the data source "*name*", which no longer exists or which you cannot view." | An older model version refers to another data source. Ask an administrator for access, or have the data source created again under that name. |
| "The SQL in this version differs from the current one. Restoring it requires native SQL permission on the data source "*name*"." | Ask someone who has the native SQL permission on that data source to restore it. |
| A chart in the restored report shows an error | The model has changed since then and a field the chart uses is gone. Compare the model's versions, or choose another field in the chart. |
| The whole report was deleted | Restore it from [Trash](/documentation/Console/Quick-Tour-of-the-Console/#trash). Its version history comes back with it. |

## Related topics

- [Audit Log](/documentation/System/Audit-Log/): who restored a version, under **Restore report version** and **Restore model version**
- [Usage and Impact Analysis](/documentation/Lineage/Usage-and-Impact-Analysis/): which reports use a model or a field
- [How Git Integration Works](/documentation/Git-Integration/How-Git-Integration-Works/): move tested versions from development to production
