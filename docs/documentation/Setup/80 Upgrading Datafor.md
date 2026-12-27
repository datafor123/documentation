---
title: Upgrading Datafor
permalink: /documentation/Setup/Upgrading-Datafor/
description: Back up, apply an update package, reapply the settings it overwrites, finish the steps of each release you skip, and check the result.
createTime: 2026/10/10 10:00:00
---

# Upgrading Datafor

An existing installation is upgraded in place with an update package, a `.jar` file such as `datafor-updater.jar`. The package replaces program files and some configuration files, so plan the upgrade as a short maintenance window: back up, apply the package, put your own settings back, then check.

## 1. Before you upgrade

1. **Read the upgrade notes** of the release, for example [11.00 Upgrade notes](/release/11.00/#upgrade-notes). They list behavior changes and steps that apply only to that release.
2. **Create a backup** with **Content and settings** selected and download it to another computer (see [Backup and Restore](/documentation/System/backup/)). If the repository runs on your own PostgreSQL server ([Repository Separation](/documentation/Setup/Repository-Separation-Deployment-Guide/)), back up those databases with your own tools as well.
3. **Copy two AI Agent files** to a safe place: `bi-server/ai-agent/instance-secrets.env` and `bi-server/ai-agent/.env`. No Datafor backup contains them. `instance-secrets.env` holds the key that encrypts the LLM API keys stored in the database; without it a restored system cannot read them. `.env` holds your AI Agent settings, such as `DATABASE_URL`, the `MCP_*` keys and `AI_AGENT_DISPATCH_WORKERS`.
4. **Write down what you changed in the files the package replaces** (section 3): the Java heap in the start script, ports and other settings in `server.xml`, and any other file under `pentaho-solutions/system` you edited by hand.
5. **If the repository runs on your own PostgreSQL server and you upgrade to 11.00 or earlier**, also copy the files with its connections, listed in [Repository Separation](/documentation/Setup/Repository-Separation-Deployment-Guide/#_7-4-point-datafor-and-the-ai-agent-to-the-new-server). The package replaces them. Later versions keep the connections in `repository.conf`, which no package replaces.
6. **Have all components of the update package.** Install them together: several features need matching browser and server parts, and an older engine does not work with a newer plugin.

## 2. Apply the update package

Datafor applies update packages when it starts: `start-server` runs every `.jar` file in `bi-server/update` before it starts the server, then renames the file with a time stamp (for example `datafor-updater_20260918171548`) so that it is not applied again.

**Linux** (installation in `/opt/bi-server`):

1. As `root`, install the libraries and fonts of the render service. The update package installs the render service from 10.02 on, and the Chromium it uses needs them from the system. Without them the upgrade completes, but the render service stops right after it starts and subscriptions go out with the report link only; without a CJK font, Chinese and Japanese text renders as boxes. Skip this step if `curl http://127.0.0.1:38082/health` already answers `"ok":true`.

   ```bash
   # RHEL / Rocky / AlmaLinux / openEuler
   yum install -y alsa-lib at-spi2-atk atk at-spi2-core cairo cups-libs dbus-libs libdrm mesa-libgbm \
     glib2 nspr nss pango libX11 libxcb libXcomposite libXdamage libXext libXfixes libxkbcommon libXrandr \
     google-noto-sans-cjk-ttc-fonts liberation-fonts
   ```

   ```bash
   # Debian 12 / Ubuntu 22.04 (on Ubuntu 24.04 several packages end in t64)
   apt-get install -y libasound2 libatk-bridge2.0-0 libatk1.0-0 libatspi2.0-0 libcairo2 \
     libcups2 libdbus-1-3 libdrm2 libgbm1 libglib2.0-0 libnspr4 libnss3 libpango-1.0-0 \
     libx11-6 libxcb1 libxcomposite1 libxdamage1 libxext6 libxfixes3 libxkbcommon0 libxrandr2 \
     fonts-noto-cjk fonts-liberation
   ```

2. Copy the package into `/opt/bi-server/update` and give it to `biadmin`: `chown biadmin:biadmin /opt/bi-server/update/datafor-updater.jar`.
3. Switch to `biadmin` with `su - biadmin`. Stop Datafor, which also stops the AI Agent:

   ```bash
   cd /opt/bi-server && ./stop-server.sh
   ```

4. Start Datafor with `./start-server.sh` in `/opt/bi-server`. It applies the package, then starts the database, the AI Agent and the web server.

**Windows:**

1. Copy the package into `bi-server\update`.
2. Run `stop-server.bat`.
3. Run `start-server.bat`. It applies the package, then starts the database, the AI Agent and the web server.

To apply the package without starting the server, run `update.bat` in `bi-server`. It stops at the first package that fails and prints `Update failed, keeping "…\update" for inspection.`

**Docker:** pulling a newer image does not update an existing installation, because the installation lives in the volume. Copy the package into the container and restart it:

```shell
docker cp datafor-updater.jar datafor-ee:/opt/bi-server/update/
docker exec -u root datafor-ee chown biadmin:biadmin /opt/bi-server/update/datafor-updater.jar
docker exec datafor-ee /opt/bi-server/stop-server.sh
docker restart datafor-ee
```

See [Deploying Datafor Using Docker](/documentation/Setup/Deploying-Datafor-Using-Docker/) for the container itself.

**If the update stops with "The repository connections of this installation do not agree"**, nothing was changed and the old version starts again. Follow [Repository Separation, Upgrades](/documentation/Setup/Repository-Separation-Deployment-Guide/#_6-upgrades).

## 3. Reapply your own settings

The package replaces files in full; it does not merge your changes into them. Among them are the scripts `start-server.*`, `set-env.*`, `import-export.*` and `encr.*`, `tomcat/conf/server.xml`, `tomcat/webapps/datafor/WEB-INF/web.xml`, everything in `tomcat/webapps/datafor/WEB-INF/classes/` (including `log4j2.xml`), and files under `pentaho-solutions/system` such as `pentaho.xml`, `applicationContext-spring-security*.xml`, and the plugin folders with their `settings.xml` files and `datafor/mondrian.properties`. Check every file you changed by hand.

The replaced files are kept in `bi-server/update/backup<time stamp>/`, in the same folder structure as in `bi-server`. `change-list.md` in that folder lists the configuration files whose content changed. On Linux, `start-server.sh` and `stop-server.sh` are replaced without a copy in that folder: keep your own copy if you changed them.

| What you may have changed | File | After the upgrade |
| --- | --- | --- |
| Java heap (`-Xms`/`-Xmx` in `CATALINA_OPTS`) | `start-server.sh` or `start-server.bat` | Set the values again. |
| Repository connections | After 11.00: `repository.conf`. Up to 11.00: `tomcat/conf/server.xml` and [other files](/documentation/Setup/Repository-Separation-Deployment-Guide/#_7-4-point-datafor-and-the-ai-agent-to-the-new-server) | `repository.conf`: nothing, the package does not contain it. Upgrading to 11.00 or earlier: put your connections back into the new files before anyone signs in; otherwise Datafor uses the built-in database again. |
| Ports, `RemoteIpValve` | `tomcat/conf/server.xml` | Copy your `<Connector>` and `<Valve>` settings into the new file. Without this, a [proxy setup](/documentation/Setup/Deploying-Datafor-Behind-Nginx/) loses its forwarded-header handling. |
| Connection pool defaults, engine properties | `pentaho-solutions/system/pentaho.xml`, `pentaho-solutions/system/datafor/mondrian.properties` | Set your values again. |
| AI Agent shared secret, AI Agent on another server | `-Ddatafor.agent.secret` in `CATALINA_OPTS` in `start-server.sh` or `start-server.bat` | Add the option again, or move the value to the `DATAFOR_AGENT_SECRET` environment variable, which updates do not touch. A co-located AI Agent needs nothing: Datafor reads the value from `ai-agent/instance-secrets.env`. Since 10.01 `<agent-secret>` in the modeler's `settings.xml` is ignored ([AI Agent Shared Secret](/documentation/AI-Agent/Agent-Shared-Secret/#_7-upgrading-from-10-00)). |
| AI Agent settings | `ai-agent/.env` | Since 10.03 the package does not contain `.env` and never replaces yours; it updates only the template `ai-agent/.env.example`. Before 10.03 the package could change `.env` (it then appeared in `change-list.md`): compare it with your copy and restore your settings. |

Stop Datafor, copy your values into the new files rather than copying the old files back (a new file can contain new entries), and start Datafor again.

## 4. Steps for 11.00

When you upgrade to 11.00, also do the following. If you come from an earlier version, do the steps for 10.03 (section 5), 10.02 (section 6), 10.01 (section 7) and 10.00 (section 8) as well. The full list of changes is in the [11.00 Upgrade notes](/release/11.00/#upgrade-notes).

- **Install all plugins from 11.00 together.** The Datafor plugin, the modeler plugin (`datafor-modeler`) and the paginated report plugin (`datafor-pagereport`) must all be from 11.00. A plugin from an earlier version next to 11.00 ones is not supported; install every component of the update package in one go.
- **Server log.** The main log is now `tomcat/logs/datafor.log`, with one file per day named `datafor.log.yyyy-MM-dd`. The name comes from `WEB-INF/classes/log4j2.xml`, which the package replaces. Point monitoring, log collection and cleanup jobs that read `pentaho.log` at the new name. Old `pentaho.log` files are left where they are; delete them when you no longer need them.
- **Replaced files.** `tomcat/conf/server.xml`, `pentaho-solutions/system/applicationContext-spring-security.xml`, `tomcat/webapps/datafor/WEB-INF/web.xml`, `tomcat/webapps/datafor/WEB-INF/classes/log4j2.xml` and the `import-export`, `encr` and `set-env` scripts are replaced. If you changed any of them, copy your changes from the backup folder into the new files (section 3). A `log4j2.xml` of your own that still writes `pentaho.log` would bring the old name back.
- **Old portal.** An upgraded server keeps the old user console: `/datafor/Home` still opens it. After signing in, users land on the Datafor console. New installations do not contain the old portal, and `/Home` opens the console there.
- **Totals behind joins.** Measures on the other side of a one-to-many or many-to-many relationship were multiplied before and are now counted once, and averages of whole-number columns on SQL Server and Redshift keep their decimals. Compare the reports whose numbers are checked against other systems.
- **Median.** It is no longer offered on SQL Server, Doris, Vertica and Hive. Choose another aggregation in reports that use it there.
- **Cloud connections.** Run **Test connection** on existing Snowflake, BigQuery, Databricks and Azure SQL connections; Datafor now has its own drivers for them.
- **Lineage.** The **Data › Lineage** page is gone. Administrators find reports with broken references and unused models under **Settings › Operations › Lineage check**, and everyone opens **View item lineage** from the actions menu of a report, model or data source. See [Lineage Check](/documentation/Lineage/Lineage-Check/).
- **AI model for Semantic Binding.** The business questionnaire and AI-drafted calculated measures run on the **Semantic Binding** stage. Upgrading keeps your assignments: in **AI Agent › LLM › Assignments**, set **Semantic Binding** to a stronger reasoning profile, for example the one **Workflow Routing** uses, and click **Save**.
- **AI Agent on Windows.** The AI Agent's start scripts changed; if you edited them, copy your changes into the new ones. Folders named `_MEI*` that older versions left in the Windows TEMP folder can be deleted.

## 5. Steps for 10.03

When you upgrade to 10.03, also do the following. If you come from an earlier version, do the steps for 10.02 (section 6), 10.01 (section 7) and 10.00 (section 8) as well. The full list of changes is in the [10.03 Upgrade notes](/release/10.03/#upgrade-notes).

- **Platform patch jar.** The update package backs up and removes `WEB-INF/lib/datafor-pba-patch.jar`, `soap-2.3.jar` and `tomcat/lib/hsqldb-2.3.2.jar`, and installs new `pentaho-platform-*` jars. If you copy files by hand instead, delete `datafor-pba-patch.jar` yourself: left in place, it conflicts with the new jars.
- **Start scripts.** `start-server.sh`, `start-server.bat` and `service.bat` are replaced; they now write a GC log to `tomcat/logs/gc.log` (5 files of 20 MB) and a heap dump (`tomcat/logs/java_pid*.hprof`) on the first out-of-memory error. If you changed these scripts, for example the memory options or `-Ddatafor.agent.secret`, copy your changes into the new files instead of restoring the old ones (section 3).
- **Your own `applicationContext-spring-security.xml`.** Delete the two anonymous rules whose pattern contains `(require)(-js)?(-cfg)?.js` and restart. They let any address that ends in `/require.js` skip the sign-in check. The file in the package no longer has them.
- **Your own integrations.** `/plugin/datafor/api/core/getSysteminfo`, `core/server/*` and `core/auth/*` need a signed-in user, and queries are served only at `/plugin/datafor/api/cube/query`. Scripts that called them anonymously or used another query address get 401 or 404; sign them in (for example with a [JWT](/documentation/System/JWT/)) and use the query address above.
- **Paginated reports.** Install the Datafor plugin and the paginated report plugin (`datafor-pagereport`) from 10.03 together: share links of paginated reports need both.
- **Drill-throughs.** Conditions that have no mapping are now passed to the target's field of the same name. If a target report should not be narrowed by such a condition, change the drill-through settings in the report that readers click: in 11.00, select the field under **Pass filters** and clear its boxes; in 10.03, choose **Do not pass** for it. See [Drill through](/documentation/Analysis/Drill-through/).
- **Reports on previous-period measures.** Top N, sorting and condition filters on *last year* and *year on year* measures returned wrong results before. Compare the reports whose numbers are checked against other systems.
- **Tenants created before 10.03** got copies of template0's personal folders under `/home`. If a user of such a tenant cannot open their home folder, recent items or favorites, a tenant administrator deletes that user's folder under `/home` and the user signs in again. See [template0](/documentation/Multi-tenancy/Multi-tenancy/#template0).
- **Model files you keep outside Datafor.** A model in which one table carries several dimensions is refused on upload. Fix it before you upload it again; see [Upload and download](/documentation/Model/Managing-Analysis-Models/#upload-and-download).
- **AI Agent configuration.** The package no longer contains `ai-agent/.env`, so your file stays as it is. Every setting has a built-in default, and settings new in 10.03 need no line in `.env`. The package adds `ai-agent/.env.example`, a commented template of the common settings; a new installation creates `.env` from it on the first start. The lines that older packages wrote into `.env` (`ENV`, `AGENT_VNEXT_WORKER_BROKER_URL`, `AGENT_VNEXT_PUBLIC_URL` and the three MCP lines) equal the defaults and can stay.
- **Linux.** The render service needs glibc 2.17 or later. The MCP server now listens on port 38081 by default, also on installations upgraded from the 10.02 Linux package, whose `.env` lacked `MCP_SERVER_MODE=http`.
- **Site address.** Set **Settings › Access & Integration › Site address** to the address users open. Report links from the AI Agent and AI clients, and the MCP sign-in confirmation, now use it; without it they fall back to `DATAFOR_PUBLIC_URL` or `DATAFOR_URL`, often `127.0.0.1`. See [Site Address](/documentation/System/Site-Address/).
- **AI Agent data retention.** Run records, diagnostic records and report drafts are still kept indefinitely after the upgrade. To delete old ones, the platform administrator turns on **Delete expired records** in **Settings › AI Agent › Platform settings**; see [Agent data retention](/documentation/AI-Agent/AI-Operations-and-Quotas/#_4-agent-data-retention). Retention values you had in `ai-agent/.env` keep working and are shown as **From .env**.
- **AI clients.** `generate_sample_questions` is removed and `compose_report` and `describe_report` are added. Claude Desktop users turn the Datafor extension off and on once; see [After upgrading](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading).

## 6. Steps for 10.02

When you upgrade to 10.02, also do the following. If you come from an earlier version, do the steps for 10.01 (section 7) and 10.00 (section 8) as well. The full list of changes is in the [10.02 Upgrade notes](/release/10.02/#upgrade-notes).

- **Install the new plugins with the others.** Subscriptions and alerts (`datafor-notify`) and IM platforms (`datafor-im`) are new; the audit log (`datafor-audit`) is rebuilt. Paginated report subscriptions send nothing without `datafor-notify`.
- **Render service.** If the AI Agent you upgrade has no render service yet, copy the `ai-agent-render` program, its start scripts, `render-runtime-*.properties` and the whole `browsers` folder from the new package. Without them, subscriptions go out without screenshots and PDF. On Linux, install its libraries and fonts before you apply the package (step 1 of the Linux steps in section 2).
- **Your own `applicationContext-spring-security.xml`.** If you maintain it yourself, replace `wecomFilter` with `imFilter` and add the three anonymous rules listed in the [upgrade notes](/release/10.02/#upgrade-notes); otherwise Datafor does not start.
- **WeCom.** The old WeCom integration is removed and its settings are not carried over. Register the WeCom app again under **Settings › Notifications › IM platforms** and set its home page to the address shown there. See [IM Platforms](/documentation/System/IM-Platforms/).
- **Audit log.** Where audit settings were never saved, auditing is on after the upgrade, with 180 days of retention. Check **Settings › Operations › Audit log**. See [Audit Log](/documentation/System/Audit-Log/).
- **Time zone.** Set **Platform time zone** in **Settings › General › System configuration** of the default tenant if the server's zone is not your business zone. Subscription and alert schedules, including those of existing paginated report subscriptions, use it. Tenants in other zones can set their own **System time zone** on the same page.
- **Tenants.** On **Settings › Operations › Multi-tenancy**, run **Repair permissions** on every existing tenant and on template0, and set each tenant's **AI User Limit** with **Change Quotas** (it starts at 0, so nobody new can get the AI Agent). Embedding into a tenant needs an embed token configuration in that tenant; a default-tenant configuration with `?tenantId=` no longer signs in there. See [Upgrading tenants to 10.02](/documentation/Multi-tenancy/Multi-tenancy/#upgrading-tenants-to-10-02).
- **Personal tokens** stop working after 90 days without use, counted from the last use already recorded. Users whose AI clients stop connecting create a new token or click **Allow** again. See [Connect AI Clients](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading).
- **File datasets.** Seeing the uploads, original files and table previews of a file dataset now needs **Edit** on it. Give Edit to the people who maintain a dataset's files; Read still lets people build models and reports on it.
- **Mapbox maps.** Click **Clear geocoding cache** on the Mapbox card under **Settings › Data › Maps**. See [GIS Map Settings](/documentation/Visualization/GIS-Map-Settings/#geocoding-and-its-cache).
- **Cookies.** Set `session-expired-dialog` to `false` in `pentaho-solutions/system/pentaho.xml` so that the `session-expiry` and `server-time` cookies are no longer sent.
- **Branding.** If you use branding, open **Settings › General › Branding**: settings still on the old version's defaults are marked, and **Review and update** moves them to the current look and to the brand color. Fill in **Product name**, **Documentation address** and **Support email** if they should not say Datafor. In a multi-tenant installation, tenants without branding of their own now show the default tenant's; see [Branding › Tenants](/documentation/Console/Branding/#tenants).
- **Home sample reports.** Home keeps the samples it showed before. To get the 10.02 samples, import the sample package: see [Importing the Sample Reports](/documentation/Setup/Importing-the-Sample-Reports/). To list your own reports instead, create a folder under **Public** with read-only access for readers and choose it in **Settings › General › System configuration › Home page**; dashboard covers need the render service. See [Sample reports](/documentation/Console/Quick-Tour-of-the-Console/#sample-reports).

## 7. Steps for 10.01

When you upgrade to 10.01, also do the following. If you come from a version before 10.00, do the steps for 10.00 (section 8) as well. The full list of changes is in the [10.01 Upgrade notes](/release/10.01/#upgrade-notes).

- **Install the modeler plugin and the AI Agent together.** 10.01 moves the AI Agent shared secret out of the modeler's `settings.xml`, and a 10.00 modeler with a 10.01 AI Agent (or the other way round) loses it.
- **AI Agent on another server.** If you set `<agent-secret>` in `settings.xml` by hand, 10.01 ignores it: set the same value as the `DATAFOR_AGENT_SECRET` environment variable of the Datafor server and restart Datafor. A co-located AI Agent needs nothing. See [Upgrading from 10.00](/documentation/AI-Agent/Agent-Shared-Secret/#_7-upgrading-from-10-00).
- **Rebuild lineage data.** Sign in as an administrator and run **Rebuild lineage data** once, so that reports saved before the upgrade appear in usage lists and in the impact lists of delete and change confirmations. In 11.00 it is under **Settings › Operations › Lineage check › More (⋯)**. See [Rebuild lineage data](/documentation/Lineage/Lineage-Check/#rebuild-lineage-data).
- **Paginated reports** are a separate plugin (`datafor-pagereport`). Install it with the other components if you want **New › Paginated report**.
- **Reports with relative component filters.** A filter with **Include reference time** now covers exactly N units, one day less than before. Open the reports whose numbers are checked against other systems and compare. See [Relative component filters](/documentation/Analysis/Relative-Date-Filtering/#relative-component-filters).
- **Date components with fixed default dates** that were saved in another time zone open on the author's dates now. Save such a report once to store the dates in the new format.
- **List filters on a time field that defaulted to Last** now default to **Latest period**: the most recent period that has data, no longer the last member of the date table. Check reports that relied on the old behavior to show a future month.
- **Action buttons bound to a model field** keep working as **Data button (legacy)**. Nothing to do; see [Action button](/documentation/Visualization/Action-Button/#data-button-legacy) if you want to convert them.

## 8. Steps for 10.00

When you upgrade to 10.00, also do the following. The full list of changes is in the [10.00 Upgrade notes](/release/10.00/#upgrade-notes).

- **AI Agent shared secret.** Datafor gives LLM API keys to the AI Agent only when both use the same secret. With the packaged layout the AI Agent's launcher creates it and Datafor reads it from `ai-agent/instance-secrets.env`. If the AI Agent runs on another server, give Datafor the same value. See [AI Agent Shared Secret](/documentation/AI-Agent/Agent-Shared-Secret/).
- **Model Resolution stage.** Open **AI Agent › LLM › Assignments**. The new stage runs on the **Workflow Routing** profile until it has its own assignment; click **Save** to record it, or choose another profile first. If **Workflow Routing** is unassigned too, assign both. See [LLM Configuration](/documentation/AI-Agent/LLM-Configuration/).
- **Knowledge indexes.** Indexes are now built in the background when a model is saved, copied or imported. If you schedule index builds yourself, turn off **Auto-build knowledge index** at the top of **Settings › AI Agent › Knowledge indexes**. Let each model's index build or sync once (save the model, run **Prep data for AI**, or wait for its schedule) so that members of numeric-keyed fields are recognized. See [Preparing Data for AI](/documentation/AI-Agent/Preparing-Data-for-AI/).
- **Metric bindings.** Run **Compare all** again on the **Metric bindings** tab of each model that has bindings. Verdicts stored under the old rules stay until then, and users see them as notes in answers. See [Model Diagnostics](/documentation/Model/Model-Diagnostics/).
- **AI clients.** Users of Claude Desktop uninstall the old extension and install the new [datafor.mcpb](/downloads/datafor.mcpb) (also in `bi-server/ai-agent/claude-extension/`), which takes only a personal token. Clients that were set up with user name and password headers stop working unless `MCP_PASSWORD_SESSION_AUTH_ENABLED=true` is set; enable personal tokens and let users create one under **My account › Personal tokens**. See [Connect AI Clients](/documentation/AI-Agent/Connect-AI-Clients/#_8-7-after-upgrading).
- **Aggregation tables** are off by default. If your models use them, turn on **UseAggregates** and **ReadAggregates** in **Settings › Data › Query engine** (see [Use Aggregation Tables](/documentation/Model/Use-Aggregation-Tables/)).
- **Permissions.** Deleting content needs **Delete** or **Full control**, and publishing a model or changing its data source needs Read on the data source. Check that users you disabled are still disabled. See [Managing Analysis Models](/documentation/Model/Managing-Analysis-Models/).
- **Conversations.** A follow-up in a conversation started before the upgrade may not continue a hierarchy from the earlier turn; start **New Chat**.

## 9. Check the upgrade

1. Check the output of the update (`tomcat/logs/catalina.out` on Linux, the server console on Windows) and the server log `tomcat/logs/datafor.log` (`pentaho.log` before 11.00) for errors during the update and start.
2. Sign in as an administrator. Open a few reports and models and check that they show data. If your content is missing and only the sample content appears, Datafor is connected to the built-in database: check the repository connections (section 3).
3. Run `curl -i http://127.0.0.1:28081/ai/health` on the server. `HTTP/1.1 200` means the AI Agent is ready; a `503` body names the cause. Run `curl http://127.0.0.1:38082/health` for the render service; it answers `"ok":true`. Then send yourself a test of a dashboard subscription (**Subscribe › Send me a test**) and check that it has a screenshot.
4. Open **AI Agent › LLM** and check that **Assignments** shows **16/16 assigned**.
5. If **Dashboard Review**, **Model Brief** or **Question Suggestions** has no assignment of its own, try that feature as a user who is not an administrator. A model error there points to the shared secret.
6. Behind Nginx, ask a question in the AI Agent and check that the progress title moves through several stages ([Deploying Datafor Behind Nginx](/documentation/Setup/Deploying-Datafor-Behind-Nginx/#_4-enable-and-verify-the-nginx-configuration)).
7. Open **Settings › AI Agent › Knowledge indexes** and check that the builds succeed.
8. Create a new backup.
