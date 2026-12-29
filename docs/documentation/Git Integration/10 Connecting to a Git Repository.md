---
title: Connecting to a Git Repository
permalink: /documentation/Git-Integration/Connecting-to-a-Git-Repository/
description: Create an access token on GitHub or GitLab, connect a development or release environment to the repository, allow Git servers for a tenant, connect through a proxy, and solve connection errors.
createTime: 2026/12/29 10:10:00
---

# Connecting to a Git Repository

For administrators. Do this once in every environment: first in development, then in test and production. How the environments work together is described in [How Git Integration Works](/documentation/Git-Integration/How-Git-Integration-Works/).

## 1. Prepare the repository

Create a private repository on your Git platform. It can be empty. It can also hold other files already; Datafor leaves them alone.

All environments use the same repository. Do not create one per environment.

## 2. Create an access token

Datafor signs in with a token, not with your password. Create one token for development and another, read-only one for the release environments:

| Platform | Where | Development | Release |
| --- | --- | --- | --- |
| **GitHub** | **Settings › Developer settings › Personal access tokens › Fine-grained tokens** | Repository permission **Contents**: **Read and write** | **Contents**: **Read-only** |
| **GitLab** | **Settings › Access tokens** of the project, or **Access tokens** in your user settings | Scope `write_repository` | Scope `read_repository` |
| **Other** | See the documentation of the server | Read and write access to the repository over HTTPS | Read access |

What usually goes wrong here:

- **GitHub adds a permission as Read-only.** After adding **Contents**, change it to **Read and write**. A token can be edited later and does not have to be created again.
- **GitHub:** under **Repository access**, choose **Only select repositories** and pick the repository. If it belongs to an organization, choose the organization as **Resource owner**; it may have to approve the token.
- **GitLab** protects the default branch and by default lets only maintainers push to it. Give the token of a development environment the role **Maintainer**, or allow developers to push to the branch.
- **GitLab fine-grained tokens** have no such scopes. Under **Code**, select **Download** and **Push** for development, and **Download** for release.
- **Note the expiration date.** When a token expires, committing and deploying stop until an administrator enters a new one. The content in Datafor is not affected.

## 3. Connect

1. Open **Settings › Operations › Git integration**.
2. Choose what **This environment is for** and fill in the fields below.
3. Click **Connect**. Datafor signs in to the Git server, and for a development environment also checks that the token can write. A field with a problem shows the reason below it, and nothing is saved until all is well.

![Git integration settings of a development environment: Development is selected under This environment is for; Repository address, Access token (saved), Branch main, Folders to sync Retail, Models to sync Retail, Advanced settings; below, Export a deployment package and Disconnect](./images/git-connection-settings.png)

| Field | What to enter |
| --- | --- |
| **This environment is for** | **Development**: people edit here and commit.<br>**Release**: test or production, which deploys from the repository.<br>**Release without access to the repository**: a server that cannot reach the Git server and deploys [uploaded packages](/documentation/Git-Integration/Deploying-to-Release-Environments/#servers-without-access-to-the-repository). It has no other fields. |
| **Repository address** | The HTTPS address, for example `https://github.com/acme/bi-content`, without an account or token in it |
| **Access token** | The token from step 2. It is stored encrypted and never shown again. |
| **Branch** | `main` by default. In a development environment the branch must exist, unless the repository is still empty. |
| **Folders to sync** | Development only. Folders under **Public**, subfolders included. Everything under **Public** by default. |
| **Models to sync** | Development only. All models by default; choose model groups to limit them. Shown when at least one model has a group. |
| **Advanced settings › User name** | Only if the Git server requires a certain user name together with the token |
| **Advanced settings › Folder in the repository** | Only if the repository also holds other content. Datafor then reads and writes only in this folder. Enter the same folder in every environment. |
| **Advanced settings › CA certificate** | Only for a Git server with a private certificate. Paste the CA certificate in PEM format. |

Limit the folders and models before the first commit if the environment also holds content that should not go to production.

If the repository already has content that is not in this development environment, **Update from Git** opens after connecting and offers to bring it in. This is how a second development environment gets started.

## Tenants

A tenant administrator connects the tenant in the same way. Before that, the platform administrator allows the Git servers the tenant may connect to: open **Settings › Operations › Multi-tenancy**, click the tenant, and enter the server names under **Allowed Git servers**, for example `github.com`. Enter only the name, with the port if it is not 443. As long as the field is empty, the tenant cannot use Git integration.

<div align="left"><img src="./images/git-tenant-allowed-servers.png" alt="Allowed Git servers on the tenant details page, with github.com entered" width="420" /></div>

The default tenant can connect to any server.

## Connecting through a proxy

If the Datafor server reaches the internet only through a proxy, add the proxy to `CATALINA_OPTS` in the start script and restart Datafor:

```text
-Dhttps.proxyHost=proxy.example.com -Dhttps.proxyPort=8080
```

This applies to every HTTPS connection the server makes, not only to Git. Where the line is, and how to set it for the Windows service and Docker, is described in [Performance Tuning](/documentation/Best/Performance-Tuning/#memory-heap-size). An update package replaces the start script, so add the options again after an update.

## Change or remove the connection

| Change | What happens |
| --- | --- |
| **Access token** | Leave the field empty to keep the saved token. After changing the **Repository address** the token has to be entered again. |
| **Branch**, development | Refused while there are uncommitted changes. Commit them first. After the switch, **Update from Git** opens if the new branch differs. |
| **Branch**, release | Nothing is deployed yet. The next **Review and deploy** shows the differences to the new branch. **Deploy automatically** is turned off. |
| **Disconnect** | Reports and models stay as they are, and nothing changes in the repository. |

## Troubleshooting

| Message | Solution |
| --- | --- |
| *The server cannot reach this address* | The Datafor server, not your browser, connects to Git. Check the address, the firewall and the [proxy](#connecting-through-a-proxy) from the server. |
| *The access token is wrong or has expired* | Create a new token and enter it. |
| *No such repository, or the token cannot see it* | Check the spelling, and that the token was created for this repository. Git servers do not say which of the two it is. |
| *The token can read this repository but cannot write to it* | GitHub: set **Contents** to **Read and write**. GitLab: the scope `write_repository`. |
| *This address uses a certificate that is not trusted* | Paste the CA certificate under **Advanced settings**. |
| *This branch does not exist. Choose one of these* | Click one of the branches listed, or create the branch on the Git platform. |
| *The repository is still empty. Commit from the development environment first.* | A release environment needs something to deploy. Connect it after the first commit. |
| *The platform administrator has not allowed this server* | See [Tenants](#tenants). |
| *The saved access token can no longer be read* | The key file of this server, `pentaho-solutions/system/datafor-state/.keys/git.key`, is missing or was replaced, for example after moving to a new server. Enter the token again. |

## Related topics

- [Committing and Updating Content](/documentation/Git-Integration/Committing-and-Updating-Content/)
- [Deploying to Release Environments](/documentation/Git-Integration/Deploying-to-Release-Environments/)
