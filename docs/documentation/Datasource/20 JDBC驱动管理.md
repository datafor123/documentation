---
title: JDBC Driver Management
permalink: /documentation/Datasource/JDBC-Driver-Management/
tags: null
description: Add, update and delete the JDBC driver JAR files Datafor uses to connect to databases, under Settings › Data › Database drivers.
createTime: 2026/09/01 22:03:26
---

# JDBC Driver Management

Datafor keeps a list of JDBC drivers so that each database connection can use a driver version that matches its database server. Add a driver when a database needs a different version than the ones listed, or has none: the drivers for **KingbaseES** and **Dameng** are not included. The drivers for Snowflake, BigQuery, Databricks and Azure SQL are, since 11.00.

Only administrators can add, update or delete drivers. Other users choose from the listed drivers under **Advanced › Driver** of a connection. When a database type has no driver, its connection form says so when it opens; administrators can upload one from there with **Upload a driver**.

## 1. Open the driver list

Go to **Settings › Data › Database drivers**. The list shows:

| Column | Meaning |
| --- | --- |
| **Name** | Name of the driver entry, e.g. `mysql8`. Click it to edit the driver. |
| **Database type** | Database the driver is for, shown by its official name, e.g. **MySQL**, **PostgreSQL**, **SAP HANA**. |
| **Driver class name** | Java class of the JDBC driver, e.g. `com.mysql.cj.jdbc.Driver`. |
| **Version** | Driver version, read from the uploaded driver. |
| **JAR files** | JAR files of the driver. |
| **Actions** | **Edit** and **Delete**. |

Type in the search box above the list to filter by name, database type, driver class, version or file name. Columns can be sorted.

![Database drivers list](./images/settings-drivers.png)

## 2. Add a driver

1. Click **New driver**.
2. Fill in the dialog:

   | Field | What to enter | Notes |
   | --- | --- | --- |
   | **Name** | Unique name for the driver entry. | "The driver name already exists" if it is taken. |
   | **Database type** | Database the driver is for. | Choosing a type fills in its default **Driver class name**. |
   | **Driver class name** | Java class of the driver. | Change it if your JAR uses a different class. |
   | **JAR files** | Click **choose** and select a `.jar` file. | Repeat for each JAR the driver needs. |

3. Click **OK**. "Saved" appears and the driver is added to the list.

## 3. Update a driver

1. Click the driver's **Name**, or choose **Edit** in its **Actions** menu.
2. Change the fields, remove JAR files you no longer need, or choose new ones.
3. Click **OK**.

## 4. Delete a driver

Datafor does not check whether a connection still uses the driver. Before deleting, open each connection of that database type and check **Advanced › Driver**; switch connections that use it to another driver.

Then choose **Delete** in the driver's **Actions** menu and confirm. The driver entry and its JAR files are removed; this cannot be undone.
