---
title: Committing and Updating Content
permalink: /documentation/Git-Integration/Committing-and-Updating-Content/
description: Commit changed reports and models from a development environment, understand the checks, bring in the changes of others, and decide which version to use when both sides changed.
createTime: 2026/12/29 10:20:00
---

# Committing and Updating Content

For administrators and creators in a development environment. The buttons described here appear in **Public** and **Models** once an administrator has [connected the repository](/documentation/Git-Integration/Connecting-to-a-Git-Repository/).

## See what has changed

![Public folder Retail with the buttons Update 3 and Commit 4 above the list, and an orange dot next to three reports](./images/git-content-list.png)

- An **orange dot** marks a report or model with changes that are not in the repository yet.
- **Commit** and its number: items you can commit, from all folders and models, not only the ones in the list.
- **Update** and its number: items that others have changed in the repository. Datafor checks the repository every 5 minutes and each time you open **Update**.

A button without anything to do is not shown.

## Commit

1. Click **Commit** in **Public** or **Models**. Both open the same panel.
2. Check the selection. Your own changes are selected at first. Changes made by others are listed with their name; select them only if they are finished.
3. Click the arrow of a row to see what changed, with the values before and after.
4. Edit the description if necessary. It is filled in with the names of the selected items. Say why, for example "Rank 15 products for the spring review": this line is what the administrator sees when deploying.
5. Click **Commit**. The items go to the repository as one commit.

![Commit to Git panel: a notice that one item was also changed in the repository, with Choose; Retail Sales, Store Profile and Sales Overview selected; Sales Overview expanded with the changes to its components; the description and the button Commit 4](./images/git-commit-panel.png)

Commit things that belong together at once. When you select a report that needs a changed model or links to a new report, Datafor selects those as well.

Moving, renaming and deleting are changes too. The panel shows a moved item with "Was at …" and a deleted one as **Deleted**. Until they are committed, the repository still has the old state.

### When Datafor stops a commit

| Message | What to do |
| --- | --- |
| *Also changed in the repository … Choose which version to use first* | Click **Choose** and decide, see [below](#when-both-sides-changed). The other items can be committed right away. |
| *The repository would be missing something these reports use* | Select the model named in the list as well. If the model no longer exists, or lacks a field, correct the report first. |
| *These reports in the repository use fields that will no longer exist* | You removed or renamed a field that other reports use. Correct those reports and commit them together with the model. **Commit anyway** leaves them broken wherever this commit is deployed. |
| *The Git server refused the push. The branch may be protected.* | The branch rules on the Git platform do not let the token push. An administrator has to allow it, or change **Branch** to one that takes direct commits. |

## Update from the repository

Click **Update** to bring in what others have committed. The panel lists every item with its changes; **Update** at the bottom applies them. The update continues if you close the panel. If something fails, everything is put back as it was.

The content that was replaced stays in the [version history](/documentation/Console/Version-History/) of each report and model.

### When both sides changed

An item that was changed here and in the repository since the last common state is at the top of the panel, with the person and time of each change. Nothing is overwritten until you choose:

![Update from Git panel: Business Review was changed here by admin and in the repository by Ben Ortiz, with Use the one here, Use the one in the repository and Keep both, which is selected; below, two changes from the repository and the button Update 3](./images/git-update-panel.png)

| Choice | Result | Choose it when |
| --- | --- | --- |
| **Use the one here** | This environment stays as it is. Your next commit replaces the version in the repository. | The other change is outdated |
| **Use the one in the repository** | The version here is replaced. It remains in the version history. | Your change is no longer needed |
| **Keep both** | The version in the repository takes the place, and yours is kept as a copy, for example "Business Review copy" | Both changes matter. Transfer yours from the copy, then delete it. |

Click the arrow of the row first to see what differs. You can also leave an item undecided and update the rest.

## Working with pull requests

If production deploys from a different branch than development commits to, merge with a pull request on the Git platform. The files are text, so reviewers can see what changed.

When the Git platform reports a merge conflict in a report or model file, take the whole file from one side. Do not merge individual lines: Datafor cannot read a file that is no longer complete, and the deployment stops with "These files in the repository cannot be read".

## Related topics

- [How Git Integration Works](/documentation/Git-Integration/How-Git-Integration-Works/)
- [Deploying to Release Environments](/documentation/Git-Integration/Deploying-to-Release-Environments/)
