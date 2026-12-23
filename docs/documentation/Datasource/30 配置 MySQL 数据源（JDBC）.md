---
title: Configuring MySQL Data Source
permalink: /documentation/Datasource/Configuring-MySQL-Data-Source/
tags: null
description: Create, test and save a MySQL connection, read what a failed test means, set JDBC options, TLS, time zone and pooling, and change a connection that models already use.
createTime: 2026/09/01 22:03:26
---

# Configuring MySQL Data Source

A MySQL connection stores the address, account and JDBC settings Datafor uses to read existing MySQL tables and views. Analysis models are built on the connection afterwards; saving it creates neither the MySQL database nor a model. The steps are the same for the other database types, except for the JDBC options in [Advanced settings](#advanced-settings).

## Before you connect

- **A database account** with `SELECT` on the tables and views you need, allowed to connect from the Datafor server. Use a dedicated reporting account, not `root`. It is separate from your Datafor login.
- **The address as the Datafor server sees it.** Datafor connects from its server, not from your browser, so a database tool that works on your laptop proves nothing. `localhost` and `127.0.0.1` mean the machine running Datafor, or its container when Datafor runs in one. **Host** takes a host name or IP only: no `http://` and no JDBC URL.
- **A JDBC driver** for MySQL installed on the server. If the server has none, the form says so as soon as it opens; an administrator adds one under [JDBC Driver Management](/documentation/Datasource/JDBC-Driver-Management/).

## Create the connection

1. Open **Data sources** in the left navigation. On **Database connections**, click **New connection**.
2. Under **Choose a database type**, click **MySQL**. To narrow the tiles, type part of the name in **Search database type**.

   ![Choose a database type: one tile per database, with a search box above](./images/datasource-type-picker.png)

3. Fill in the form. The example uses placeholder values; `mysql.example.com` is not a working server.

   ![Create MySQL connection form with Connection name Sales MySQL, Host mysql.example.com, Port number 3306, Database sales, Username datafor_reader, an empty Password, and the collapsed Advanced section](./images/mysql-connection-basic-en.png)

   | Field | What to enter |
   | --- | --- |
   | **Connection name** | The name models and users see, for example `Sales MySQL`. It must be unique. Once models use the connection, it can no longer be changed. |
   | **Host** | Host name or IP address of the MySQL server, reachable from the Datafor server. For TLS with host name verification, use the name in the server certificate. |
   | **Port number** | Starts at `3306`. |
   | **Database** | An existing MySQL database (schema). Not a table name. |
   | **Username** / **Password** | The MySQL account. |

4. Click **Test connection**. It tests the values in the form; you do not have to save first.
5. Click **Save**. Save tests the connection again by itself (see [When the test fails](#when-the-test-fails)).

After a successful save the page stays on the new connection and shows *Saved and connected*, with **New model** to start a model on it.

## Test results

A successful test shows **Connected** with the server's version and the time the connection took, for example *Connected · PostgreSQL 15.2 · 98 ms*.

A failed test says what is wrong, marks the field to check in red, and adds the database's own message under *Database said:*.

![Failed test of a PostgreSQL connection: Can't reach 127.0.0.1:25999. Check the port and firewall, with the database's message below and the Port number field outlined in red](./images/datasource-test-failed.png)

| Message | What to check |
| --- | --- |
| *Can’t find host mysql.example.com. Check the host name.* | The name does not resolve on the Datafor server. Check spelling and DNS, and what `localhost` means in a container. |
| *Can’t reach mysql.example.com:3306. Check the port and firewall.* | Nothing answers on that port, or a firewall blocks it. Check the port, that MySQL listens on the network, and the firewall between the Datafor server and the database. |
| *Wrong user name or password* | Also returned when MySQL does not accept the account from the Datafor server's address. Check the account and the host part of the MySQL grant with your DBA. |
| *Database not found. Check the database name.* | **Database** does not exist on that server, or the account may not see it. |
| *The server has no driver for MySQL* | No usable JDBC driver is installed for this database type. An administrator adds one in [JDBC Driver Management](/documentation/Datasource/JDBC-Driver-Management/). |
| *No connection within 10 seconds* | The server did not answer in time: usually a firewall that drops packets instead of refusing them, or a wrong address that leads nowhere. |
| *Connection failed* | Another error. *Database said:* has the database's message, for example a TLS or authentication plug-in error. |

A connection that only administrators may create (it points at the Datafor server itself, at an engine running inside Datafor, or at JNDI) is not tested for other users. They see *Only an administrator can create this connection…* instead, and the connection cannot be saved. See [Who can create a connection](/documentation/Datasource/Supported-Databases/#who-can-create-a-connection).

## When the test fails

If the automatic test during **Save** fails, nothing is saved yet. A dialog shows the reason and asks what to do:

![Can't connect to this database dialog with the reason, the database's message, the note that models and reports using it will fail until it connects, and the buttons Save anyway and Go back and fix](./images/datasource-save-failed-dialog.png)

- **Go back and fix** returns to the form with everything you entered.
- **Save anyway** saves the connection although it cannot connect, for example when the database is not reachable yet. Models and reports on it fail until it connects. The page then shows *Saved, but can’t connect yet* with the reason.

If the server refuses to save the connection, the page says *Not saved* with the reason, and the form keeps your input.

## Advanced settings

Click **Advanced** below the form. It holds the **Driver**, the JDBC **Option** rows, **Pooling** and **SQL sentence**; most connections need none of them changed.

### Driver

The JDBC driver this connection uses. A new MySQL connection starts with `mysql8`. Choose another one when the server needs it, for example an older driver for MySQL 5.5. **Manage drivers** opens [Database drivers](/documentation/Datasource/JDBC-Driver-Management/) for administrators.

### JDBC options

![Advanced section of a new MySQL connection: Driver mysql8 with the Manage drivers link, and the Option rows databaseTerm schema, useSSL false, useUnicode true and characterEncoding utf8](./images/mysql-connection-options-en.png)

Each **Option** row is a JDBC property and its value. **+ New** adds a row, the minus icon removes one. Enter one property per row, without `?` or `&`. A new MySQL connection starts with:

| Property | Starts with | Notes |
| --- | --- | --- |
| `databaseTerm` | `schema` | How Connector/J reports MySQL databases. Keep it: Datafor lists tables per schema, and other values can hide them. |
| `useSSL` | `false` | No TLS. Change it for production; see below. |
| `useUnicode`, `characterEncoding` | `true`, `utf8` | Encoding of the connection, not of the stored data. |
| `serverTimezone` | Your browser's time zone | The time zone the driver assumes for the server's date and time values. Set the zone the database actually uses. |

**TLS.** With Connector/J 8.0.13 or later, replace the `useSSL` row by `sslMode` with `VERIFY_IDENTITY`, which encrypts and checks both the certificate chain and the host name. `REQUIRED` encrypts without checking who the server is. **Host** must match the certificate, and the Java runtime of the Datafor server must trust the issuing CA; certificate files must be on the Datafor server, not on your computer. See [Connector/J TLS settings](https://dev.mysql.com/doc/connector-j/en/connector-j-reference-using-ssl.html).

**Time zone and text.** A successful test does not prove that dates and text come through right. Compare a known timestamp and a text with accents or Chinese characters in a model's data preview with the same row in MySQL. Do not put `SET NAMES` into **SQL sentence**: Connector/J does not notice a character set changed that way. See [Connector/J date and time properties](https://dev.mysql.com/doc/connector-j/en/connector-j-connp-props-datetime-types-processing.html) and [character sets](https://dev.mysql.com/doc/connector-j/en/connector-j-reference-charsets.html).

### Pooling

**Enable Connection Pooling** lets Datafor reuse database connections; it is on for new connections. Each row of the table has its own **Enable** switch: only rows switched on are saved with the connection. A row switched off shows the server default in grey, and the connection uses that default.

![Pooling with Enable Connection Pooling on and eight parameters, all switched off; the greyed values are the server defaults, such as maxActive 20, maxIdle 2, minIdle 1 and maxWait 100. Show all parameters is below the table](./images/mysql-connection-pooling-en.png)

The table lists the parameters most often changed, with a **?** that explains each; **Show all parameters** lists the rest. The defaults come from `dbcp-defaults` in `pentaho-solutions/system/pentaho.xml`. A standard installation has:

| Parameter | Default | Meaning |
| --- | --- | --- |
| `maxActive` | `20` | Most connections in use at the same time. |
| `maxIdle` / `minIdle` | `2` / `1` | Most and fewest idle connections kept open. |
| `maxWait` | `100` | Milliseconds to wait for a free connection from the pool. Not a query timeout. |
| `validationQuery` | none | A cheap query such as `select 1` to check a connection. |
| `testOnBorrow` | `true` | Check a connection before it is used. |
| `testWhileIdle` | `true` | Check idle connections in the background and drop dead ones. |
| `timeBetweenEvictionRunsMillis` | `30000` | Milliseconds between two of these background checks. |

A connection used by many people at once, such as a production reporting database, usually needs a `maxActive` above 20. Agree the number with your DBA: several connections, Datafor servers and other applications share the database's connection limit. A larger pool does not make slow queries faster. To change the defaults of all connections that do not set their own, edit `dbcp-defaults` and restart Datafor.

### SQL sentence

**SQL sentence** runs right after each connection is opened; separate several statements with semicolons. Leave it empty unless your DBA requires a session setting. It is not the place for report queries; for a reusable query over source tables, use the [Query Editor](/documentation/Model/Query-Editor/) in the modeler. An invalid statement or a missing privilege makes every query on the connection fail.

## Change a connection

Click the connection's name in the list. The page shows the form, the connection's type and **Used by** count, and on the right **Models using it**, which lists the models built on the connection: changing the host or account affects all of them.

![Connection page of foodmart-pg-tab-20260703-01 after a test: Connected, PostgreSQL 15.2, 98 ms; Connection name locked because 4 models use it; Password showing Leave blank to keep; Models using it lists four models](./images/datasource-connection-detail.png)

- **Connection name** is locked while models use the connection: *4 models use this name. Renaming would break them, so the name can’t be changed.* Models refer to the connection by name.
- **Password** stays empty and shows *Leave blank to keep*; enter a password only to change it.
- **Save** becomes available after you change something, and *Unsaved changes* appears next to the buttons. Save tests the connection first, as for a new one.

Saving a change, or deleting a connection, also closes the database connections opened with the old settings, so the new account or address counts at once.

After a password rotation or a change of host, database, driver, TLS or time zone, open a model and a report that use the connection as well.

The **⋮** menu at the top right, also in the connection list, has **Permissions**, **Data security** ([Data Security](/documentation/Datasource/Data-Security/)), **View item lineage**, **View activity** and **Delete**. Deleting lists the models, reports and metrics that would stop working before you confirm.

## Check the data

A successful test proves that Datafor can sign in. Before you hand the connection to others:

1. Click **New model** on the connection page and check that the tables and views you expect are listed. If some are missing, check the account's privileges in MySQL, `databaseTerm`, and any [Data Security](/documentation/Datasource/Data-Security/) policies.
2. Add a table and open its data preview. Compare a timestamp, a text with special characters and a number with MySQL.
3. Sign in as a user who is not an administrator and open a model on the connection. Datafor permissions do not grant privileges inside MySQL, and MySQL privileges do not grant access in Datafor.

When you ask for support, give the connection name, the time of the test, the message and *Database said:* text, the MySQL version and the driver.

Continue with [Creating an Analysis Model](/documentation/Model/Creating-an-Analysis-Model/).
