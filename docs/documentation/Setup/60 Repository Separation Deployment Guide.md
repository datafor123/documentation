---
title: Repository Separation Deployment Guide
permalink: /documentation/Setup/Repository-Separation-Deployment-Guide/
description: Move Datafor's repository databases from the built-in PostgreSQL to your own PostgreSQL server with one file and one command.
createTime: 2026/09/01 22:03:26
---

# Repository Separation Deployment Guide

Datafor keeps its repository (reports, models, users, permissions, schedules, AI Agent data) in the built-in PostgreSQL server on port `25432`. This guide moves it to a PostgreSQL server you manage. You write the new connections in one file and run one command; the command creates the databases, copies the data and switches Datafor over.

> The file `repository.conf` and the command `move-repository` come with the versions after 11.00. On 11.00 and earlier, upgrade first, or follow [section 7](#_7-11-00-and-earlier-move-by-hand).

## 1. What is moved

| Database | Holds | Account in the built-in setup |
| --- | --- | --- |
| `hibernate` | User settings of the platform | `hibuser` |
| `quartz` | Schedules | `pentaho_user` |
| `jackrabbit` | Reports, models, data source connections, folders and their permissions | `jcr_user` |
| `datafor` | Users, roles, data permissions, AI Agent data | `postgres` |
| `upload` | Data that users uploaded | `upload` |

All five move together. The sample database `foodmart` is business data and stays where it is.

**Keep business data on a separate server.** Since 10.00, authors who are not administrators get `SQL_FRAGMENT_FORBIDDEN` or `SQL_EXECUTE_FORBIDDEN` when they write SQL views, conditions or expressions on a connection whose database account can reach the repository databases. Put business data on another PostgreSQL instance, or connect to it with a reporting account that has no rights on the repository databases.

## 2. Before you start

- A PostgreSQL server that the Datafor server can reach, preferably over a private network. Its major version must not be older than the built-in one; the command checks this. PostgreSQL 15 and 17 are tested.
- An administrator account on that server that may create accounts and databases. It does not have to be a superuser, so the administrator account of a cloud database works. If you cannot get one, ask your database administrator to create the five accounts and databases: encoding `UTF8`, each account owning its database.
- A time when nobody works in Datafor. It is stopped while the data is copied: allow a few minutes, more for large uploads.
- A backup ([Backup and Restore](/documentation/System/backup/)).

## 3. Move the repository

**1. Write the new connections.** In the `bi-server` folder, copy `repository.conf` to `repository-new.conf` and change all five entries. For example:

```ini
jackrabbit.url=jdbc:postgresql://db.example.com:5432/jackrabbit
jackrabbit.username=jcr_user
jackrabbit.password=your-own-password
```

- Choose strong passwords of your own. The accounts and databases do not have to exist yet.
- For `datafor`, use an account of its own, such as `datafor_owner`, instead of `postgres`.
- Values are taken literally. Do not quote or escape special characters.
- For an encrypted connection, add `?sslmode=require` to the end of each `url`.

**2. Run the command** while Datafor is running, with the operating system account that starts Datafor. On Linux:

```bash
cd /opt/bi-server
sh move-repository.sh
```

On Windows, in a Command Prompt in the `bi-server` folder:

```bat
move-repository.bat
```

If an account or a database does not exist yet, the command asks for the administrator account, creates what is missing, and forgets the password. It never changes an account or database that already exists.

The command then checks the new server. If something is wrong, it says what, and Datafor keeps running. If everything is ready, it stops Datafor, copies the five databases, compares the number of rows of every table, puts the new connections into `repository.conf`, and starts Datafor again.

**If the copy fails**, the command empties the new databases again and starts Datafor on the built-in database, as before. Correct the cause and run it once more.

The log is `bi-server/backup/move-repository-<time stamp>.log`.

## 4. Check the result

1. Sign in as an administrator. Open reports and models in the **Public** folder and check that they show data.
2. Check the AI Agent: `curl -i http://127.0.0.1:28081/ai/health` must return `200`.
3. Set up backups of the five databases with your database server's own tools. From now on Datafor backs up only the application files and the uploaded files ([Backup and Restore](/documentation/System/backup/)).

**To go back**, stop Datafor, copy `repository.conf.bak` over `repository.conf`, and start it. The built-in database still holds everything up to the move; what was changed since then stays on the new server.

The built-in database is still started by `start-server`, but it is no longer used.

## 5. Change an address or a password later

Edit `repository.conf` and restart Datafor. Datafor and the AI Agent on the same server both read it.

- An AI Agent on another server does not see this file. Set `DATABASE_URL` in its `ai-agent/.env`, for example `postgresql+asyncpg://datafor_owner:<password>@db.example.com:5432/datafor`, with special characters in the password URL-encoded (`@` as `%40`).
- If Datafor does not start after a change, look for `repository database` in `tomcat/logs/catalina.out` (Linux) or the server console (Windows). The message names the database, the address, the account and the reason. Datafor never falls back to the built-in database.
- `repository.conf` contains passwords. Restrict who can read it. You can write a password in the [obfuscated form](/documentation/Setup/Command-Line-Tools/#obfuscate-a-password-with-encr).

## 6. Upgrades

An update package never replaces `repository.conf`, so a separated repository stays connected.

The first upgrade from 11.00 or earlier creates the file from the connections the installation uses at that moment, also when you separated the repository by hand (section 7). Afterwards, delete the line `DATABASE_URL` from `ai-agent/.env` if it is there and the AI Agent runs on the same server. Then `repository.conf` is the only place left.

**If the update stops with "The repository connections of this installation do not agree"**, nothing was changed. An earlier update has put some files back to the built-in database while others still name your server, so part of the content may be in one database and part in the other. The message lists each file and its address.

1. Find out which databases hold your current data. Look at the newest reports, users and AI Agent conversations. If both servers hold content you need, contact Datafor support before you go on.
2. Write `repository.conf` in the `bi-server` folder with the connections to use, five entries as in section 3.
3. Put the update package into `bi-server/update` again, because the start script renames it after each attempt, and start Datafor.

## 7. 11.00 and earlier: move by hand

These versions have no `repository.conf`: the connections are in several files. For a new installation, start Datafor once with the built-in database so that it initializes the databases. Take a backup, keep a copy of every file you edit, and stop Datafor and the AI Agent. The steps need a superuser account on the new server.

### 7.1 Dump the built-in databases

Start only the built-in database and dump the five databases with the tools that come with it. On Linux, as `biadmin`:

```bash
cd /opt/bi-server
pgsql/bin/pg_ctl -D pgsql/data start
for db in hibernate quartz jackrabbit datafor upload; do
  pgsql/bin/pg_dump -h 127.0.0.1 -p 25432 -U postgres -Fc -f $db.dump $db
done
pgsql/bin/pg_ctl -D pgsql/data stop
```

On Windows, in a Command Prompt in the `bi-server` folder:

```bat
postgresql\bin\pg_ctl.exe -D postgresql\data start
for %d in (hibernate quartz jackrabbit datafor upload) do postgresql\bin\pg_dump.exe -h 127.0.0.1 -p 25432 -U postgres -Fc -f %d.dump %d
postgresql\bin\pg_ctl.exe -D postgresql\data stop
```

### 7.2 Create the accounts and databases on your server

Connect with `psql` as a superuser, for example `psql -h <database_host> -p <port> -U postgres -d postgres`, and run the following with strong passwords of your own:

```sql
CREATE USER hibuser PASSWORD '<password-1>';
CREATE USER pentaho_user PASSWORD '<password-2>';
CREATE USER jcr_user PASSWORD '<password-3>';
CREATE USER upload PASSWORD '<password-4>';
CREATE USER datafor_owner PASSWORD '<password-5>';

CREATE DATABASE hibernate OWNER hibuser ENCODING 'UTF8';
CREATE DATABASE quartz OWNER pentaho_user ENCODING 'UTF8';
CREATE DATABASE jackrabbit OWNER jcr_user ENCODING 'UTF8';
CREATE DATABASE upload OWNER upload ENCODING 'UTF8';
CREATE DATABASE datafor OWNER datafor_owner ENCODING 'UTF8';
```

The built-in setup uses the superuser `postgres` for the `datafor` database. The example gives it its own owner, `datafor_owner`; Datafor and the AI Agent create and change their own tables in this database, so the account must own it.

Do not run the scripts in `bi-server/data/postgresql/` against a server that already holds Datafor data: each of them starts with `drop database if exists`.

### 7.3 Restore the dumps

The dumps are now in the `bi-server` folder. In that folder, restore each one into its database, owned by the account from 7.2:

```bash
pg_restore -h <database_host> -p <port> -U postgres -d hibernate  --no-owner --role=hibuser       hibernate.dump
pg_restore -h <database_host> -p <port> -U postgres -d quartz     --no-owner --role=pentaho_user  quartz.dump
pg_restore -h <database_host> -p <port> -U postgres -d jackrabbit --no-owner --role=jcr_user      jackrabbit.dump
pg_restore -h <database_host> -p <port> -U postgres -d upload     --no-owner --role=upload        upload.dump
pg_restore -h <database_host> -p <port> -U postgres -d datafor    --no-owner --role=datafor_owner datafor.dump
```

### 7.4 Point Datafor and the AI Agent to the new server

In every file below, replace `localhost:25432` or `127.0.0.1:25432` with `<database_host>:<port>` and set the account and password from 7.2. All paths are relative to `bi-server`.

![After the five databases are copied with pg_dump and pg_restore, server.xml points jdbc/Hibernate, jdbc/Quartz, jdbc/jackrabbit, jdbc/datafor_modeler_auth and jdbc/datafor_repository to hibernate, quartz, jackrabbit, datafor and upload; postgresql.hibernate.cfg.xml points to hibernate, the Jackrabbit repository.xml and workspace.xml files to jackrabbit, and applicationContext-spring-security-jdbc.properties and DATABASE_URL in ai-agent/.env to datafor](./images/repository-separation-config-map.svg)

| File | What to change |
| --- | --- |
| `tomcat/conf/server.xml` | In `<Context path="/datafor" …>`, the `url`, `username` and `password` of the five `<Resource>` entries: `jdbc/Hibernate`, `jdbc/Quartz`, `jdbc/jackrabbit`, `jdbc/datafor_modeler_auth` (database `datafor`) and `jdbc/datafor_repository` (database `upload`). Keep the `?stringtype=unspecified` suffix of the last two URLs. |
| `pentaho-solutions/system/applicationContext-spring-security-jdbc.properties` | `datasource.url`, `datasource.username`, `datasource.password` (database `datafor`). |
| `pentaho-solutions/system/hibernate/postgresql.hibernate.cfg.xml` | `connection.url`, `connection.username`, `connection.password` (database `hibernate`). |
| `pentaho-solutions/system/jackrabbit/repository.xml` | The six `jdbc:postgresql://localhost:25432/jackrabbit` URLs and the `jcr_user` password next to each. |
| `pentaho-solutions/system/jackrabbit/repository/workspaces/default/workspace.xml` and `…/workspaces/security/workspace.xml` | The same Jackrabbit URL and password, twice in each file. These files are created from `repository.xml` at the first start, so they exist in any installation that has run. |
| `ai-agent/.env` | `DATABASE_URL=postgresql+asyncpg://datafor_owner:<password-5>@<database_host>:<port>/datafor`. Without this line the AI Agent keeps using the built-in database (`postgresql+asyncpg://postgres:postgres@127.0.0.1:25432/datafor`). URL-encode special characters in the password, for example `@` as `%40`. |

The built-in database is still started by `start-server`. It is no longer used, but keep it until you have verified the new setup.

> **Important**: An update to 11.00 or earlier replaces `tomcat/conf/server.xml`, `pentaho-solutions/system/jackrabbit/repository.xml` and the other files above, so Datafor connects to the built-in database again, partly or completely. `repository.xml` is replaced without a copy in the backup folder: keep your own copy of it. After such an update, stop Datafor before anyone signs in, put your settings back into the new files, and start it again.

### 7.5 Clear the caches and start

In the `bi-server` folder:

- **Windows:** double-click `clear.bat`. It also deletes `pentaho-solutions\system\jackrabbit\repository`, so the workspace files are created again from `repository.xml` and the first start takes longer while the search index is rebuilt.
- **Linux:**

  ```shell
  cd /opt/bi-server
  sh clear.sh
  ```

Start Datafor and check the result as in section 4.

## Appendix: PostgreSQL parameters

| Parameter | Recommended value | Note |
| --- | --- | --- |
| `max_connections` | 200 or more | Datafor opens 10 connections to each of the five databases at start and may open up to 200 to each; the AI Agent and other applications need connections too. |
| `shared_buffers` | 25% of the server's RAM | Database cache. |
| `work_mem` | 4MB–64MB | Memory per sort or hash operation. |
| `wal_level` | `replica` | Needed for replication and point-in-time recovery. |
