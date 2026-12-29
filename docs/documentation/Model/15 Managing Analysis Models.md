---
title: Managing Analysis Models
permalink: /documentation/Model/Managing-Analysis-Models/
description: Group, upload, download, copy, rename, repoint, share and delete analysis models from the Models list, and the permission each action needs.
createTime: 2026/10/10 10:00:00
---

# Managing Analysis Models

Open **Data > Models**. The list shows each model's **Name**, **ID**, **Data source**, **Last modified**, **Modified by**, **Created** and **Created by**. An error icon in the **Data source** column means the model's connection has a problem; hover over it for the reason.

- **New** creates a model (see [Creating an Analysis Model](/documentation/Model/Creating-an-Analysis-Model/)).
- **Upload** imports models from a ZIP file created by **Download**.
- Select one or more models to **Download** them as one ZIP file, **Delete** them together, or **Move to group**.
- Each model's actions menu, next to its name, has the actions in the next section. It shows only the actions your permissions on that model allow.

Once at least one model is in a group, the list is divided into sections, one per group plus **Ungrouped**; see [Model groups](#model-groups).

## Model actions

| Action | What it does | You need |
| --- | --- | --- |
| **New report** | Opens a new report on this model. | Permission to create reports. Without a valid license Datafor shows "License is invalid, expired, or exceeds license limits". |
| **Rename** | Opens **Edit**, where you change the **Model name**. The model ID stays the same. | Edit |
| **Move to group** | Puts the model in a group, another group, or back to **Ungrouped**. See [Model groups](#model-groups). | Edit |
| **Open in a new window** | Opens the model in the modeler in a new browser tab. | Read |
| **Delete** | Moves the model to Trash after you confirm. See [Deleting a model](#deleting-a-model). | Delete or Full control |
| **Create copy** | Opens **Save as** with the name `<name>_copy_<time stamp>`. Enter the **Analysis model name**; the **Analysis model ID** is taken from it, and **Modify** lets you enter a different ID. The copy keeps the data source and the group, and gives only you Full control. | Permission to create content, and Read on the data source |
| **Download** | Downloads the model as a ZIP file, which **Upload** can import here or on another server. | Read |
| **Change datasource** | Opens **Edit connection**, where you choose another **Data source** for the model. The dialog lists the reports that use the model. | Delete or Full control on the model, and Read on the new data source |
| **Permissions** | Opens **Access setting**, where you grant users and roles **Read**, **Edit**, **Delete** or **Full control**. See [Access Control List](/documentation/System/Access-Control-List/). | Full control |
| **Copy permissions to...** | Copies this model's permissions to the models you tick in the **Copy** column. | Full control |
| **View item lineage** | Shows the model, its data source and the reports that use it. See [Viewing an Item's Lineage](/documentation/Lineage/Viewing-an-Items-Lineage/). | Read |
| **Version history** | Lists the saved versions of the model, to compare, restore, name or copy one. See [Version History](/documentation/Console/Version-History/). | Edit |
| **Prep data for AI** | Builds or updates the model's knowledge index in the background and opens **Settings › AI Agent › Knowledge indexes**. See [Preparing Data for AI](/documentation/AI-Agent/Preparing-Data-for-AI/). | Administrator |

**Apply data security** and **Cache expire** are set in the modeler, with the gear button in the toolbar: see [Data security and cache settings](/documentation/Model/Creating-an-Analysis-Model/#_6-data-security-and-cache-settings).

## Model groups

Groups divide a long Models list into sections, for example one per department or subject area. A group is only a label on the model: it carries no permissions and does not change the model's ID, its data source or the reports that use it. A model is in at most one group. A group exists as long as a model is in it, so there is no separate step to create or delete one.

### Put models in a group

1. Tick the models and click **Move to group** in the toolbar, or choose **Move to group** in one model's actions menu.
2. Under **Move N model(s) to:**, choose an existing group, **Ungrouped**, or type a name in **New group name**.
3. Click **Move**.

<div align="left"><img src="./images/model-groups-move-dialog.png" alt="Move to group dialog: Move 1 model(s) to: with the options Ungrouped and a new group name Docs Examples typed in, and the Cancel and Move buttons" width="420px" /></div>

- A group name can be up to 30 characters and cannot contain `/`. A name that differs from an existing group only in upper and lower case joins that group under its existing spelling.
- You need Edit on each model. Models you cannot edit stay where they are, and the result says how many: "N model(s) were not moved because you cannot edit them."
- When all the ticked models are already in one group, that group is preselected.

### Work with the grouped list

- Groups are sorted by name, with **Ungrouped** last. Each header shows the group name and its number of models, for example **Docs Examples (1)**. Click the header to collapse or expand the group; this browser remembers which groups you collapsed. The header stays at the top of the list while you scroll through its models.
- The search box also matches group names: type a group name to list all its models. While you search, every group is expanded.
- Sorting by a column sorts the models inside each group.
- Collapsing a group clears the ticks on its models, so actions never apply to models you cannot see.

### Rename a group or ungroup it

Administrators see **⋯** (**Group actions**) next to each group header, with:

- **Rename group**: enter the new **Group name**. Renaming to the name of another group merges the two groups.
- **Ungroup**: after the confirmation "The N model(s) in “*group*” will move to Ungrouped. The models, their permissions and the reports that use them are not affected.", the models move to **Ungrouped** and the group disappears.

<div align="left"><img src="./images/model-groups-group-actions.png" alt="Models list filtered by Docs Examples: the group header Docs Examples (1) with its Group actions menu open, showing Rename group and Ungroup, above the model Docs Query Editor Example" width="100%" /></div>

Only administrators can rename or ungroup, because both change every model in the group, including models that other users cannot edit.

### Groups in other places

- **Create copy** puts the copy in the same group as the original.
- **Download** stores each model's group in the ZIP file. **Upload** puts a new model into the group from the file, using the existing spelling if a group of that name already exists. A model that replaces an existing one keeps the group it has on this server.
- In the model permissions of a user or role under **Users**, models are listed under the same groups. Ticking a group row ticks every model in it that you may change, once: models added to the group later do not receive the permission.

## Deleting a model

**Delete** moves the model to Trash; you can delete one model from its actions menu, several from the list, or from **Models no report uses** in the [lineage check](/documentation/Lineage/Lineage-Check/). Reports that use the model stop working until the model is restored or the reports are pointed at another model.

1. **Datafor checks what depends on the model.** The confirmation lists the reports, paginated reports and metrics that use it, so you can see what will break. See [Usage and Impact Analysis](/documentation/Lineage/Usage-and-Impact-Analysis/).
2. **Reports you cannot see block the delete.** If a report that you have no access to, for example one in another user's **Personal** folder, still uses the model, Datafor does not delete it and shows **This model cannot be deleted**: "Reports you do not have access to still use *model*, so it cannot be deleted. Contact an administrator." When you select several models, the message names the ones that were blocked.
3. **Administrators see every report**, so the check never blocks them; the confirmation lists all affected reports instead.

The rule exists because Trash lists only the items you deleted yourself: the owner of a hidden report could not restore the model, and nobody would see that the report broke. An administrator can either delete the model after reviewing the full list, or ask the report owners to move their reports first.

If a model was deleted by mistake, restore it from **Trash** with the account that deleted it. To find the reports that still point at a deleted model, use **Reports with problems** in the [lineage check](/documentation/Lineage/Lineage-Check/), which names the deleted model of each report.

## Upload and download

**Download** creates one ZIP file for the selected models. It contains each model with its data source binding and its data security and cache settings.

To upload, click **Upload**, choose the ZIP file with **Please select upload file**, and click **Save**.

- You need permission to upload content; otherwise the upload fails with "User is not authorized to perform this operation".
- A model whose ID already exists is replaced and keeps its current permissions.
- Each model keeps the data source name stored in the file. If the connection has another name on this server, use **Change datasource** afterwards.
- New models join the group stored in the file; replaced models keep their current group. See [Groups in other places](#groups-in-other-places).
- A model in the file that has **Apply data security** turned off is refused with "Connection MANAGE permission is required to disable data policies" unless you may manage that data source.
- Since 10.03 a model in which one table carries several dimensions is refused, and the message lists the table and its dimensions. The modeler never builds such a model; it comes from hand-written or generated model XML. Before 10.03 only the last of those dimensions was linked to the measures: the others listed their members but showed empty measures, without an error. Give each dimension its own table, or the same table added again under another alias, and upload again.
- Check the uploaded models' permissions with **Permissions**.

## Permission rules since 10.00

- **Read on the data source.** Saving a new model, copying one, and changing a model's data source need Read on that data source. Without it Datafor refuses with "Connection READ permission is required: *data source*". Administrators are exempt.
- **Delete needs Delete.** Edit permission alone no longer lets you delete a model. When a model cannot be deleted, the error names it, for example `Delete Denied: <model ID>`, and the model stays in the list.
- **Models created through the API.** A model created through the API without permissions in the request is visible only to the user who created it, with Full control. It no longer inherits the permissions of the models folder.
- **Granting a model is not enough on its own.** After you save permissions, **Permissions saved** lists the users and roles that also need Read on the model's data source: "The following users and roles also need Read permission on these data sources, or they won't be able to use the models you granted". Grant it in the **Data sources** list.
- **Knowledge index.** While **Auto-build knowledge index** is on (**Settings › AI Agent › Knowledge indexes**) and AI is enabled, Datafor builds or updates a model's knowledge index in the background when the model is saved, copied or uploaded.
- **The model ID is permanent.** It is set on the first save ("This ID cannot be changed after saving"). **Rename** and **Create copy** cannot change it; a copy gets its own ID.

## Related topics

- [Analysis Model Overview](/documentation/Model/Analysis-Model-Overview/)
- [Creating an Analysis Model](/documentation/Model/Creating-an-Analysis-Model/)
- [Access Control List](/documentation/System/Access-Control-List/)
- [Data Security](/documentation/Datasource/Data-Security/)
