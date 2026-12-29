---
title: Deploying to Release Environments
permalink: /documentation/Git-Integration/Deploying-to-Release-Environments/
description: Map data sources, review and deploy a commit to test or production, deploy automatically, roll back, and deploy to servers that cannot reach the Git repository.
createTime: 2026/12/29 10:30:00
---

# Deploying to Release Environments

For administrators of test and production. Before you start, [connect the environment](/documentation/Git-Integration/Connecting-to-a-Git-Repository/) as **Release** and create the data sources it needs. Everything below is in **Settings › Operations › Git integration**.

## Map the data sources

Models in the repository name the data source of the development environment. The mapping says which data source takes its place here:

![The model Retail Sales is stored once with the data source retail_dev and the schema sales_dev. Development uses the same names, test maps them to retail_test and sales_test, production to retail_prod and sales](./images/git-data-source-mapping.svg)

Under **Data source mapping**, choose a data source for each one listed. If the tables are in a schema with a different name here, enter it on the line below; leave it empty if the name is the same. Each choice is saved at once.

- A data source with the same name as in development needs no mapping. Names that say what the data is, such as `retail`, save this step in every environment.
- Paginated reports that read a data source directly, without a model, are not mapped. They need a data source with the same name.
- A schema name written inside a SQL view is not replaced. The preview points it out. Leave the schema out of the SQL if the environments use different ones.

## Review and deploy

![Release environment: New commits 4 with number, description, author and time of each, Review and deploy, the switch Deploy automatically, and Data source mapping with retail_dev mapped to retail_prod and the schema sales_dev to sales](./images/git-release-settings.png)

1. Click **Review and deploy**. The latest commit is selected. To deploy an earlier one, or a tag, choose it under **Deploy**.
2. Read the notices at the top and the list of changes. The arrow of a row shows what will change in this environment.
3. Click **Deploy**. If any item fails, everything is put back as it was.
4. After the first deployment, give people access: new reports take over the permissions of their folder, and a new model is visible only to you until you [share it](/documentation/Model/Managing-Analysis-Models/).

![Review and deploy panel: the commit to deploy; a notice that Store Network links to a report that will not exist here; six items marked Changed or New, one of them with the notice that it was changed here since the last deployment; the button Deploy 6](./images/git-deploy-preview.png)

### What a deployment changes

| Content in this environment | Result |
| --- | --- |
| Deployed before | Updated in place. Its address, access permissions and subscriptions stay. |
| Deployed before and changed here since | Overwritten. The preview says so. Your version stays in the [version history](/documentation/Console/Version-History/). |
| Removed from the repository | Moved to **Trash** |
| Never came from the repository | Left alone |
| Has the same name and folder as a new item | Overwritten, unless you click **Keep mine** in the preview |

Deployed items have a small Git icon in **Public** and **Models**. They can be edited here, for an urgent correction for example, but the change does not go back to the repository and the next deployment overwrites it. Make the same change in development.

### Notices in the preview

These have to be solved before **Deploy** becomes available:

| Notice | Solution |
| --- | --- |
| *These data sources have no match here yet* | Click **Choose** and complete the [mapping](#map-the-data-sources). |
| *These data sources do not exist here* | Create them with the same names. Paginated reports use them directly. |
| *These reports use models that will not exist here* | Commit the model in development. Check that **Models to sync** there includes its group. |
| *These file datasets are missing tables* | Upload the same files to a file dataset here. |
| *Other reports are already in these places* | Move or rename the reports that are here. |
| *These files in the repository cannot be read* | Correct the files on the Git platform, usually after a merge by hand. |
| *The content in the repository was written by a newer version of Datafor* | Upgrade this environment first. |

The others do not stop you, but look at them first: the reports named may show an error or have a link that leads nowhere. They are about missing fields, missing link targets, dictionaries or system parameters that do not exist here, schema names in SQL, and reports of this environment that use something about to be removed.

## Deploy automatically

With **Deploy automatically** on, Datafor looks for new commits every 5 minutes and deploys them. It suits test environments. For production, decide whether every commit to the branch is ready for readers.

It stops at a commit and leaves the decision to you when the preview has a notice other than a schema name in SQL, or when the deployment would overwrite something that was changed here. The reason is shown in this section; **Review and deploy** continues from there. A commit that failed is not tried again.

Rolling back, deploying an earlier commit, and changing the repository or branch turn the switch off, so that it does not undo your decision five minutes later.

## Roll back

![Deployment history with time, operation, person and result; the two deployments have Roll back to before this, the rollback does not](./images/git-deployment-history.png)

**Deployment history** lists the last 20 deployments and rollbacks. Click **Roll back to before this** next to a deployment: everything deployed since then, that deployment included, goes back to how it was.

- Changes made here to those items afterwards are undone too. They stay in the version history.
- Items added by the deployments move to **Trash**.
- Data, permissions and content that did not come from the repository are not touched.

To go back in the repository as well, correct the content in development and commit it. Otherwise the next deployment brings the problem back.

## Servers without access to the repository

A server that cannot reach the Git server gets the content as a file:

1. In an environment that is connected, click **Export a deployment package** below the settings, choose a commit and click **Export**.
2. Take the ZIP file to the other server. There, choose **Release without access to the repository** under **This environment is for** and click **Save**.
3. Click **Upload package**, then map the data sources and continue with **Review and deploy** as usual.

The preview, the notices and the rollback are the same. A package can be up to 256 MB and always contains the whole content of the commit, so no package has to be applied before another one.

## Records

Commits, updates, deployments, rollbacks, exports and changes to the settings are recorded in the [audit log](/documentation/System/Audit-Log/) under **System**.

## Related topics

- [How Git Integration Works](/documentation/Git-Integration/How-Git-Integration-Works/)
- [Committing and Updating Content](/documentation/Git-Integration/Committing-and-Updating-Content/)
