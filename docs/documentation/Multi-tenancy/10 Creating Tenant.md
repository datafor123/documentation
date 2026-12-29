---
title: Multi-tenancy
permalink: /documentation/Multi-tenancy/Multi-tenancy/
description: For the platform administrator. Create tenants with their admin password, seat and AI user limits and end date, allow a tenant to keep file data in its own PostgreSQL, reset a tenant administrator's password, repair permissions, disable and delete tenants, and know what a tenant administrator can and cannot change.
createTime: 2026/09/01 22:03:26
---

# Multi-tenancy

One Datafor server can host several tenants. Each tenant has its own users, roles, content, models, data sources and settings, and its own sign-in address `…/datafor/t/<tenant-id>`. The **default tenant** is the platform itself; the other tenants are created from a template tenant, **template0**.

This page is for the **platform administrator**: the `superadmin` account, the only one that sees **Settings › Operations › Multi-tenancy**. Upgrade packages do not create `superadmin`; create it by hand after upgrading.

## Who controls what

| Setting | Platform administrator | Tenant administrator |
| --- | --- | --- |
| Tenants, their plan, seat and AI user limits, end date | **Multi-tenancy** | — |
| Admin password of a tenant | **Reset admin password** | Changes it in **My account** |
| [Site address](/documentation/System/Site-Address/) | One value for the whole server | Not shown; the server's value is used |
| [Time zone](/documentation/System/System-Configuration/#time-zone) | **Platform time zone**, the default of every tenant | Its own **System time zone**, or **Same as platform** |
| Query engine, license, backup, JDBC drivers | Yes | Not shown |
| Where the tenant's file datasets are stored | Allows or forbids the tenant's own PostgreSQL | Chooses it under **System configuration › File data** when allowed |
| [Git integration](/documentation/Git-Integration/Connecting-to-a-Git-Repository/#tenants) | Allows the Git servers a tenant may connect to; connects the default tenant | Connects its own repository |
| Users, roles, content, data sources, embed tokens, CORS and trusted domains, AI services, subscriptions and alerts settings | For the default tenant | For its own tenant |

Settings that a tenant keeps for itself are not shared: a tenant needs its own [AI service](/documentation/AI-Agent/LLM-Configuration/) and its own embed token configurations. An embed token configuration created in the default tenant signs in to the default tenant only.

## The tenant list

![Multi-tenancy tenant list: New tenant, Search, All statuses and All plans; columns Tenant ID with the tenant name below, Status, Plan, Seats, Admin Email and Trial End Date](./images/multi-tenancy-tenant-list.png)

| Column | Shows |
| --- | --- |
| **Tenant ID** | The ID, with the tenant name below it. The copy icon copies the tenant's sign-in address. Click to open the details. |
| **Status** | **Enabled** or **Disabled** |
| **Plan** | The plan |
| **Seats** | *Creator 5 · Reader 20 · AI 2*; *Unlimited* where there is no limit |
| **Admin Email** | Email of the tenant's `admin` account |
| **Trial End Date** | The end date, or **Follows license** when the tenant has none |

**Search** finds a tenant by ID, name or admin email; **All statuses** and **All plans** filter the list. The **⋮** menu of a row has **Details**, **Enable** or **Disable**, **Reset admin password**, **Repair permissions** and **Delete** (not for template0).

## template0

Every new tenant is a copy of **template0**: its branding, data sources, models, sample reports and folders. Changes to template0 apply to tenants created afterwards, not to existing ones. template0 cannot be deleted; keep it as a template and do not give it to a customer.

What a new tenant gets from template0, as of 10.03:

- **Personal folders under `/home` are not copied.** Only shared content is. Put sample reports the tenant should have in a shared folder of template0, not in an admin's personal folder.
- **File datasets** of template0 appear in the tenant's file dataset list marked **Built-in dataset**. Models and reports can use them, but nobody in the tenant can upload files to them or replace them; to use their own data, the tenant creates a new file dataset.
- Readers and Creators of the tenant can open **paginated reports** built on template0's models, with the permissions they have on those models.

An upgrade package does not create template0. Until it exists, creating a tenant fails with *Tenant template0 does not exist,create it first*. Create it with **New tenant** and the Tenant ID `template0`; it is the only tenant that can be created without a template.

## Create a tenant

1. Click **New tenant**.
2. Fill in the fields below and click **Create**.
3. The **Tenant created** dialog shows the **Sign-in URL**, the **Account** (`admin`) and the **Password**. Click the copy icon (**Copy all**) and pass them to the tenant administrator. *The password is shown only once.*

![New tenant dialog: Tenant ID, Tenant Name, Plan, Admin Email, Admin Password with Generate, Creator Seat Limit, Reader Seat Limit, AI User Limit with the remaining AI users of the license, Enable Trial and Trial End Date](./images/multi-tenancy-create-tenant-dialog.png)

| Field | What to enter |
| --- | --- |
| **Tenant ID** | Letters, digits and underscores, starting with a letter or underscore, for example `acme` or `t_acme`. It is part of the sign-in address and cannot be changed. |
| **Tenant Name** | The display name |
| **Plan** | The plan; changeable later |
| **Admin Email** | Email of the tenant's `admin` account. Password resets by email go there. |
| **Admin Password** | Filled in with a generated 16-character password; **Generate** makes another one, or type your own. There is no default password. |
| **Creator Seat Limit**, **Reader Seat Limit** | Whole numbers of at least 1 |
| **AI User Limit** | How many users of the tenant may use the AI Agent. **0** (the default) means none. When the license limits AI users, the field is required and the hint says how many the license can still assign; otherwise leave it empty for no limit. Hidden when the license has no AI. |
| **Enable Trial**, **Trial End Date** | On by default, one month from today. Turn **Enable Trial** off for a tenant that runs as long as the platform license. |

Datafor refuses limits the license cannot cover, with the reason:

- *Sum of tenant seat quotas exceeds the license seats.* The Creator and Reader limits of all tenants together may not exceed the license.
- *Sum of tenant AI user limits exceeds the AI users in the license.*
- *Maximum number of tenants in the license exceeded.* The default tenant and template0 do not count.

## Tenant details

Click a Tenant ID, or **Details** in the row menu. The page has **Details**, **Admin** and **Activity Logs** tabs, and **Back to List**, **Disable** or **Enable**, and **Delete** at the top.

![Tenant details, Details tab: Current Plan with Change Plan; Seats with Creators, Readers and AI users as used/limit and Change Quotas; the expiration date with Change Expiration Date](./images/multi-tenancy-tenant-details.png)

### Plan, seats and AI users

**Seats** shows **Creators**, **Readers** and **AI users** as used/limit; a number above its limit is red. **Change Quotas** changes the three limits. Besides the license totals above, a limit cannot be set below what the tenant already uses, for example *AI user limit cannot be lower than the 3 AI users this tenant already has*.

Inside the tenant, the AI user limit is checked whenever an administrator turns on **Enable AI Agent** for a user or enables a disabled user who has it. At the limit, the tenant administrator sees *This tenant has reached its AI user limit. Ask the platform administrator to raise it.* Lowering a limit never takes AI away from anyone; it only blocks new grants.

### End date

**Change Expiration Date** offers **Set an end date** or **No separate end date (follows the platform license)**; removing a date asks for confirmation first. The tenant can be used through the end date. From the next day, its users can no longer view or analyze data: the license check of the tenant fails with *License has expired.* Set a later date to restore access.

### Admin password

The **Admin** tab shows the admin email (**Change Admin** changes it) and **Reset admin password**, which is also in the row menu. Use it when a tenant administrator is locked out:

1. Click **Reset admin password** and confirm with **Reset**. The current password stops working at once.
2. The **Password reset** dialog shows the sign-in address, account and a new generated password, once. Copy it and pass it on; it is not emailed.

Only the tenant's `admin` account is reset; its roles, email and open sessions are not changed. Other users of a tenant are handled by the tenant administrator on the **Users** page.

### Activity Logs

The tenant's change history: `add` (created), `enabled` and `disabled`, `plan`, `quota`, `expireDay`, `title`, `email`, `password` (admin password reset; the password itself is not logged) and `repairAcl`. **Search** filters it.

### File data storage

The rows of a tenant's [file datasets](/documentation/Datasource/File-Dataset/) are stored in Datafor's built-in database, together with those of all other tenants, and they are part of Datafor backups. A tenant that wants its uploaded data in a database of its own can keep it in its own PostgreSQL. The platform administrator allows this per tenant; the tenant administrator then sets it up.

**On the tenant details page.** The **File data storage** card has the switch **Allow this tenant to store file data in its own PostgreSQL**, off for new tenants. It is not offered for the default tenant. Once the tenant has set up its database, the card shows where its data is: *Currently stored in db.acme.example:5432 / acme_files, outside Datafor backups.*

Turning the switch off for a tenant that uses its own database asks *Stop allowing this tenant to use its own database?*. After **Turn off**, new file datasets of the tenant go to the built-in database again. Datasets already in the tenant's database stay there and keep working, and the tenant administrator can still change the account and password for that database.

**In the tenant.** The tenant administrator opens **Settings › General › System configuration**. The **File data** section has the row **File data storage** (*New file datasets are stored here.*) with the current place, **Datafor built-in database** or the tenant's database and account, and **Change**.

1. Click **Change**, choose **Our own PostgreSQL**, and enter **Host**, **Port** (5432 by default), **Database**, **User name** and **Password**. Add JDBC **Connection parameters**, such as `sslmode`, with **Add parameter**.
2. Click **Save**. Datafor first tests the database: it creates a temporary schema, creates a table in it, writes, reads, adds a column and drops everything again. The account therefore needs the right to create schemas in that database. If a step fails, nothing is saved and the dialog names the step, for example *Not saved: the “Create schema” step failed*, with the database's message below. The steps are **Connect to the database**, **Identify the database (PostgreSQL only)**, **Create schema**, **Create table**, **Write**, **Read**, **Add column** and **Remove the temporary schema**. The database that holds the Datafor repository is refused: *The Datafor repository cannot be used. Use a separate database and account.*
3. If the tenant already has file datasets, Datafor asks *Change storage?*: the existing datasets stay where they are, and their refreshes and appended files are still written there. Only new datasets go to the new place.

Each dataset in the tenant's database is a schema named after the dataset. Under the current place, each other place that still holds datasets is listed with their number, such as *db.acme.example:5432 / acme_files: 4 datasets still stored here*, and **Change account and password**. A new account or password applies to all datasets stored there, and it is tested in the same way before it is saved. The same steps bring the tenant back to the built-in database: **Change** › **Datafor built-in database**.

What the tenant takes on with its own database:

- *This data is not in Datafor backups. Back it up yourselves.* Restoring a Datafor backup does not bring this data back.
- Deleting the tenant does not delete the data in its own database; the delete dialog says so.
- Deleting a dataset drops its schema there. If the schema cannot be dropped, for example because other objects in that database depend on it, it stays and a warning names it.

## Repair permissions

Tenants created by Datafor versions before 10.02 got the permissions of template0's files pointing at the default tenant's roles. Their Readers and Creators then cannot see the template's models and connections: model lists come back empty, paginated reports on the sample connection are refused, and lineage shows no models.

Run **Repair permissions** from the row menu on each tenant created before the upgrade, and on template0:

1. Datafor first checks the tenant. *Nothing to repair.* means it is fine.
2. Otherwise it asks *Repair this tenant's permissions?* with the number of files concerned. Click **Repair**.
3. Roles of another tenant are replaced by the roles of the same name in this tenant, other tenants' users are removed from the permissions, and administrators keep full control. The result says how many files were repaired.

Only the tenant's `/etc` folder is touched (models, connections, uploads, map files); reports and home folders are not. The previous permissions are saved to `pentaho-solutions/system/tenant-acl-backup/<tenant>-<date-time>.json`. Tenants created with 10.02 get correct permissions and need no repair.

## Disable or delete a tenant

**Disable** (top of the details page, or the row menu) asks for confirmation: *Users of this tenant who are signed in will be signed out.* They are signed out on their next click, and nobody can sign in to the tenant, also not with tokens, single sign-on, LDAP or from an IM app. **Enable** restores access.

**Delete** removes the tenant with its users and content and cannot be undone. Type the Tenant ID to confirm. Disable a tenant first if you may need it again.

## Signing in to a tenant

- **Address.** `https://<site address>/datafor/t/<tenant-id>`, built from the server's [site address](/documentation/System/Site-Address/). When the session of a tenant user expires, Datafor returns them to this address, not to the platform sign-in page.
- **Forgotten password.** The **Forgot password** page belongs to the platform, so a tenant user must enter their **email address** there (*Tenant users: enter your email address.*); a user name is looked up in the default tenant only. When one email belongs to accounts in several tenants, no code is sent; the tenant administrator resets that person's password on the **Users** page instead.
- **AI clients.** Tenant users can connect claude.ai, ChatGPT or another MCP client with the same MCP address as everyone else; Datafor signs them in to their own tenant. They need **Enable AI Agent** (within the tenant's AI user limit), an AI service configured in the tenant, and personal tokens allowed, either by the tenant's own embed token configuration or by the platform's configuration with **Share with all tenants** ticked. See [Connect AI Clients](/documentation/AI-Agent/Connect-AI-Clients/).

## Upgrading tenants to 10.02

- **AI user limits start at 0.** Users who already have the AI Agent keep it, but no one else can get it, and MCP clients do not work for new users, until you set **AI User Limit** with **Change Quotas**.
- **Run Repair permissions** on every existing tenant and on template0 (see above).
- **Site addresses saved inside tenants are ignored.** Only the default tenant's value counts. Trusted domains keep their per-tenant values and now appear on the [CORS](/documentation/System/CORS/) page.
- **Embedding with a default-tenant token configuration and `?tenantId=` stops working.** Create an embed token configuration in each tenant that embeds content.
- **Time zones.** Every tenant follows the platform time zone until its administrator sets another.
