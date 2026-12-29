---
title: How Git Integration Works
permalink: /documentation/Git-Integration/How-Git-Integration-Works/
description: How reports and models travel from a development environment through a Git repository to test and production, what the repository contains, what each environment keeps for itself, and who can do what.
createTime: 2026/12/29 10:00:00
---

# How Git Integration Works

Git integration keeps reports and analysis models as files in a Git repository of your own. A development environment commits to the repository; test and production deploy from it. Everything is done in the Datafor console, and nobody has to export, import or type Git commands.

![A development environment commits reports and models to a Git repository and updates from it. A release environment deploys from the repository; one without Git access deploys an uploaded package. The repository contains reports and models, never business data, data source passwords, users or permissions. Each environment reads its own database](./images/git-environments-flow.svg)

An environment is one Datafor server, or one tenant of a [multi-tenant](/documentation/Multi-tenancy/Multi-tenancy/) server.

## Requirements

- Datafor Enterprise or Embedded edition, with a license that includes Git integration. Without it, **Git integration** is missing from **Settings › Operations**.
- A repository on GitHub, GitLab or another Git server that is reachable over HTTPS and accepts an access token. SSH addresses are not supported.

## Save, commit, deploy

These are three separate steps, and the first one never triggers the others:

![Five saves create versions 1 to 5 in the development environment. Clicking Commit after versions 3 and 5 creates two commits in the repository. Production deploys the second commit and gets version 5](./images/git-save-commit-deploy.svg)

| | Save | Commit | Deploy |
| --- | --- | --- | --- |
| **Where** | The editor | **Public** or **Models** in a development environment | **Settings › Operations › Git integration** in a release environment |
| **What happens** | The change is live in this environment, and the version history gets a new version | The current state of the items you select goes to the repository as one commit | The reports and models of a commit replace the ones in this environment |
| **Covers** | One report or model | As many as belong together | Everything in the repository |
| **To go back** | Restore a version from the [version history](/documentation/Console/Version-History/) | Commit again | **Roll back to before this** in the deployment history |

Save as often as you like and commit when a piece of work is finished. The repository gets what is there when you commit, not the versions in between.

## What is in the repository

| In the repository | Not in the repository | What to do in the other environments |
| --- | --- | --- |
| Dashboards and paginated reports under **Public**, with their pictures | Reports in personal folders | Move them to **Public** first |
| Analysis models, with their data preparation steps | Data sources and their passwords | Create the data source there, then [map it](/documentation/Git-Integration/Deploying-to-Release-Environments/#map-the-data-sources) |
| | The rows of file datasets | Upload the same files there |
| | Users, roles, access permissions, data security | Set them there once; later deployments leave them alone |
| | Subscriptions and alerts | Create them there; later deployments leave them alone |
| | Dictionaries, system parameters, the Metrics Library | Create them there under the same names |

Models and reports are text files, so a commit can be read, compared and reviewed on the Git platform:

```text
README.md
datafor.json                         format of the files
content/public/Retail/
  Sales Overview.datafor.json        a dashboard
  Business Review.datafor.json
  Business Review.datafor.assets/    its pictures
  Store Statement.pagereport.json    a paginated report
models/Retail Sales/
  schema.xml                         tables, dimensions, measures
  model.json                         data source name, group
  layout.json                        positions on the canvas
  prep/orders.json                   data preparation of a table
```

## Who can do what

| Action | Who |
| --- | --- |
| Connect a repository, map data sources, deploy, roll back, export a package | Administrators. In a tenant, the tenant's administrators |
| Commit a changed report or model | Administrators and creators who can edit it |
| Commit a deleted report | Administrators and creators who can edit the folder it was in |
| Commit a deleted model | The person who deleted it, and administrators |
| Update from the repository | Administrators and creators, for the items and folders they can edit |

Commits carry the name and email address the person has in Datafor, so the history on the Git platform shows who changed what.

## Choose a setup

**One branch** is enough for most teams: development commits to `main`, test deploys `main` automatically, and an administrator deploys the same commits to production after testing.

**Two branches** add a review before production. Development and test work with `develop`; production deploys `main`, which changes only through a pull request on the Git platform:

![Two development environments commit to the branch develop. Test deploys develop automatically. A pull request is reviewed and merges develop into main. Production deploys main after Review and deploy](./images/git-branch-workflow.svg)

Every environment has its own connection and its own **Branch** setting, so moving from one setup to the other later only means changing that field.

## Next steps

1. [Connect to a Git repository](/documentation/Git-Integration/Connecting-to-a-Git-Repository/)
2. [Commit and update content](/documentation/Git-Integration/Committing-and-Updating-Content/)
3. [Deploy to release environments](/documentation/Git-Integration/Deploying-to-Release-Environments/)
