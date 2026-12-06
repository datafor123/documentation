---
title: Managing Analysis Models
permalink: /documentation/Model/Managing-Analysis-Models/
description: Upload, download, copy, rename, repoint, share and delete analysis models from the Models list, and the permission each action needs.
createTime: 2026/10/10 10:00:00
---

# Managing Analysis Models

Open **Data > Models**. The list shows each model's **Name**, **ID**, **Data source**, **Last modified**, **Modified by**, **Created** and **Created by**. An error icon in the **Datasource** column means the model's connection has a problem; hover over it for the reason.

- **New** creates a model (see [Creating an Analysis Model](/documentation/Model/Creating-an-Analysis-Model/)).
- **Upload** imports models from a ZIP file created by **Download**.
- Select one or more models to **Download** them as one ZIP file or **Delete** them together.
- Each model's actions menu, next to its name, has the actions in the next section. It shows only the actions your permissions on that model allow.

## Model actions

| Action | What it does | You need |
| --- | --- | --- |
| **New report** | Opens a new report on this model. | Permission to create reports. Without a valid license Datafor shows "License is invalid, expired, or exceeds license limits". |
| **Rename** | Opens **Edit**, where you change the **Model name**. The model ID stays the same. | Edit |
| **Open in a new window** | Opens the model in the modeler in a new browser tab. | Read |
| **Delete** | Moves the model to Trash after you confirm. See [Deleting a model](#deleting-a-model). | Delete or Full control |
| **Create copy** | Opens **Save as** with the name `<name>_copy_<time stamp>`. Enter the **Analysis model name**; the **Analysis model ID** is taken from it, and **Modify** lets you enter a different ID. The copy keeps the data source and gives only you Full control. | Permission to create content, and Read on the data source |
| **Download** | Downloads the model as a ZIP file, which **Upload** can import here or on another server. | Read |
| **Change datasource** | Opens **Edit connection**, where you choose another **Data source** for the model. The dialog lists the reports that use the model. | Delete or Full control on the model, and Read on the new data source |
| **Permissions** | Opens **Access setting**, where you grant users and roles **Read**, **Edit**, **Delete** or **Full control**. See [Access Control List](/documentation/System/Access-Control-List/). | Full control |
| **Copy permissions to...** | Copies this model's permissions to the models you tick in the **Copy** column. | Full control |
| **View item lineage** | Shows the model, its data source and the reports that use it. See [Viewing an Item's Lineage](/documentation/Lineage/Viewing-an-Items-Lineage/). | Read |
| **Prep data for AI** | Builds or updates the model's knowledge index in the background and opens **Settings › AI Agent › Knowledge indexes**. See [Preparing Data for AI](/documentation/AI-Agent/Preparing-Data-for-AI/). | Administrator |

**Apply data security** and **Cache expire** are set in the modeler, with the gear button in the toolbar: see [Data security and cache settings](/documentation/Model/Creating-an-Analysis-Model/#_6-data-security-and-cache-settings).

## Deleting a model

**Delete** moves the model to Trash; you can delete one model from its actions menu, several from the list, or a model selected on the [Lineage page](/documentation/Lineage/Lineage-Page/). Reports that use the model stop working until the model is restored or the reports are pointed at another model.

1. **Datafor checks what depends on the model.** The confirmation lists the reports, paginated reports and metrics that use it, so you can see what will break. See [Usage and Impact Analysis](/documentation/Lineage/Usage-and-Impact-Analysis/).
2. **Reports you cannot see block the delete.** If a report that you have no access to, for example one in another user's **Personal** folder, still uses the model, Datafor does not delete it and shows **This model cannot be deleted**: "Reports you do not have access to still use *model*, so it cannot be deleted. Contact an administrator." When you select several models, the message names the ones that were blocked.
3. **Administrators see every report**, so the check never blocks them; the confirmation lists all affected reports instead.

The rule exists because Trash lists only the items you deleted yourself: the owner of a hidden report could not restore the model, and nobody would see that the report broke. An administrator can either delete the model after reviewing the full list, or ask the report owners to move their reports first.

If a model was deleted by mistake, restore it from **Trash** with the account that deleted it. To find the reports that still point at a deleted model, use **Reports on deleted models** on the [Lineage page](/documentation/Lineage/Lineage-Page/).

## Upload and download

**Download** creates one ZIP file for the selected models. It contains each model with its data source binding and its data security and cache settings.

To upload, click **Upload**, choose the ZIP file with **Please select upload file**, and click **Save**.

- You need permission to upload content; otherwise the upload fails with "User is not authorized to perform this operation".
- A model whose ID already exists is replaced and keeps its current permissions.
- Each model keeps the data source name stored in the file. If the connection has another name on this server, use **Change datasource** afterwards.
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
