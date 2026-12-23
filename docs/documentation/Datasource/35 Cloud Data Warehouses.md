---
title: Connecting to Cloud Data Warehouses
permalink: /documentation/Datasource/Cloud-Data-Warehouses/
description: "Connect Datafor to Snowflake, Google BigQuery, Databricks, Azure SQL and Azure Synapse: which identity to create, what each field needs, the grants to give, time zones, and what failed tests mean."
createTime: 2026/12/22 22:00:00
---

# Connecting to Cloud Data Warehouses

Since 11.00, Datafor ships the JDBC drivers for **Snowflake**, **Google BigQuery**, **Databricks** and **Azure SQL / Azure Synapse**. There is nothing to upload: create an identity for Datafor in the cloud, fill in the form, test and save. The steps around the form (test, save, change, pooling) are the same as for [MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/).

## One identity for all readers

![Report readers sign in to Datafor and need no account in the warehouse. The connection on the Datafor server holds one machine identity and opens outbound connections: Snowflake with a password or private key, BigQuery with a service account key, Databricks with an access token, Azure SQL and Synapse with an Entra ID service principal or a SQL login](./images/cloud-warehouse-sign-in.svg)

Every query of a connection runs as the identity stored in it, whoever opens the report. Two consequences:

- **Create a dedicated, read-only identity.** A personal account stops working when the person leaves, changes the password or must confirm a sign-in on a phone. Grant it the schemas you report on and nothing else.
- **Control in Datafor who sees what.** The warehouse cannot tell readers apart. Use [permissions](/documentation/System/Access-Control-List/) for models and reports and [Data Security](/documentation/Datasource/Data-Security/) for rows and columns.

The Datafor server opens the connection, so its outgoing traffic to the warehouse must be allowed (port 443, for Azure 1433). If the warehouse accepts only listed addresses, such as a Snowflake network policy or the Azure SQL firewall, add the public address of the Datafor server, not your own.

## Snowflake

<img src="./images/connection-snowflake.png" alt="Create Snowflake connection: Connection name, Host account.snowflakecomputing.com, Port number 443, Database, Username, Password or private key, Warehouse" width="620" />

| Field | What to enter |
| --- | --- |
| **Host** | The account address without `https://`, for example `myorg-myaccount.snowflakecomputing.com`. |
| **Port number** | `443`. |
| **Database** | The database whose schemas you want to model. |
| **Username** | The Snowflake user for Datafor. |
| **Password or private key** | The password, or the private key for key-pair authentication: paste the whole PEM text, including the `BEGIN PRIVATE KEY` and `END PRIVATE KEY` lines. The key must be an RSA key in PKCS#8 format **without** a passphrase. |
| **Warehouse** | The virtual warehouse that runs the queries. Empty uses the user's default warehouse; a user without one can sign in but not query. |

Prefer a private key: Snowflake asks for a second factor on password sign-ins of ordinary users, which a server cannot give. Create the key pair and assign the public key to the user:

```bash
openssl genrsa 2048 | openssl pkcs8 -topk8 -inform PEM -out datafor_key.p8 -nocrypt
openssl rsa -in datafor_key.p8 -pubout -out datafor_key.pub
```

```sql
create role datafor_reader;
grant usage on warehouse reporting_wh to role datafor_reader;
grant usage on database sales to role datafor_reader;
grant usage on all schemas in database sales to role datafor_reader;
grant select on all tables in database sales to role datafor_reader;
grant select on all views in database sales to role datafor_reader;

create user datafor type = service default_role = datafor_reader
  default_warehouse = reporting_wh rsa_public_key = '<contents of datafor_key.pub without the BEGIN and END lines>';
grant role datafor_reader to user datafor;
```

Tables created later need their own grant, or `grant select on future tables in database sales to role datafor_reader`.

**Test connection** also checks the database and the warehouse, so a misspelled name or a missing grant is reported here and not first in a report.

## Google BigQuery

<img src="./images/connection-bigquery.png" alt="Create Google BigQuery connection: Connection name, Project ID and Service account key (JSON)" width="620" />

| Field | What to enter |
| --- | --- |
| **Project ID** | The ID of the project that runs and pays for the queries, not its display name or number. |
| **Service account key (JSON)** | The whole content of the key file downloaded from Google Cloud, from `{` to `}`. |

In Google Cloud, create a service account and give it two roles:

- **BigQuery Job User** on the project, to run queries;
- **BigQuery Data Viewer** on the datasets or the project, to read tables.

Then add a JSON key under **Keys** and paste the file's content into the form. The datasets of the project appear as schemas in the modeler.

BigQuery charges by the data a query reads. Partitioned tables only pay off when reports filter on the partition column, so put a date filter on pages built on large tables, and use a model's **Cache expire** setting to answer repeated queries from Datafor.

## Databricks

<img src="./images/connection-databricks.png" alt="Create Databricks connection: Connection name, Host dbc-….cloud.databricks.com, Port number 443, Catalog, Access token, HTTP Path" width="620" />

In Databricks, open **SQL Warehouses**, choose the warehouse and copy the values from its **Connection details** tab.

| Field | What to enter |
| --- | --- |
| **Host** | **Server hostname**, for example `dbc-a1b2c3d4-e5f6.cloud.databricks.com`. |
| **Port number** | `443`. |
| **Catalog** | The Unity Catalog catalog to model, for example `main`. The modeler lists the schemas and tables of this catalog only; create one connection per catalog. |
| **Access token** | A personal access token, better one that belongs to a service principal. Note its expiry date: the connection stops working on that day. |
| **HTTP Path** | **HTTP path** of the SQL warehouse, for example `/sql/1.0/warehouses/1234567890abcdef`. |

The identity needs `CAN USE` on the SQL warehouse and, in the catalog:

```sql
grant use catalog on catalog main to `datafor`;
grant use schema, select on schema main.sales to `datafor`;
```

A stopped warehouse starts with the first query. A test that ends with *No connection within 10 seconds* may only mean that it is still starting; test again after a minute.

## Azure SQL and Azure Synapse

<img src="./images/connection-azure-sql.png" alt="Create Azure SQL connection: Host server.database.windows.net, Port number 1433, Database, Sign-in method Microsoft Entra ID (service principal) or SQL login, Application (client) ID and Client secret" width="620" />

| Field | What to enter |
| --- | --- |
| **Host** | Azure SQL: `<server>.database.windows.net`. Synapse: `<workspace>.sql.azuresynapse.net`, for the serverless pool `<workspace>-ondemand.sql.azuresynapse.net`. |
| **Port number** | `1433`. |
| **Database** | The database or SQL pool. |
| **Sign-in method** | **Microsoft Entra ID (service principal)** or **SQL login**. |
| **Application (client) ID**, **Client secret** | For Entra ID: the ID from the app registration's **Overview** and the secret's **Value** (not its *Secret ID*). Secrets expire; note the date. |
| **Username**, **Password** | For SQL login. |

Registering the application is not enough; it also needs a user in the database. Connect to the database as an Entra ID administrator and run:

```sql
create user [datafor-reporting] from external provider;  -- the name of the app registration
alter role db_datareader add member [datafor-reporting];
```

A serverless Azure SQL database that has paused itself needs up to a minute or so to resume. Datafor retries for up to 90 seconds, so the first report after a quiet period is slow and the next ones are not.

An ordinary SQL Server, also one on a virtual machine in Azure, uses the **SQL Server (Native)** tile.

## Time zones

On Snowflake, BigQuery and Databricks, Datafor sets the session to the time zone of the Datafor server, so *today* and the day a timestamp falls on match the rest of the system. To use another zone, add an option under **Advanced**:

| Database | Option | Value, for example |
| --- | --- | --- |
| BigQuery | `QueryProperties` | `time_zone=America/New_York` |
| Databricks | `timezone` | `America/New_York` |

Check one timestamp close to midnight in a model's data preview against the warehouse before you build reports on it.

## When the test fails

| What you see | Usual cause |
| --- | --- |
| *Can't find host …* | A typing error in **Host**, or `https://` in front of it. |
| *Can't reach …* or *No connection within 10 seconds* | Outgoing traffic is blocked, or the warehouse is still starting. |
| *Wrong user name or password* | An expired or revoked token, key or secret; for Snowflake also a public key that does not belong to the private key. |
| *Database not found* | A wrong database or catalog name, or an identity without the right to use it; the warehouses do not tell the two apart. On Azure also an application that has no user in the database. |
| *Connection failed*, with *No active warehouse* | Snowflake: the warehouse does not exist, the role has no `USAGE` on it, or **Warehouse** is empty and the user has no default warehouse. |
| *Connection failed*, with *HTTP Response code: 404* | Databricks: **HTTP Path** is wrong or the SQL warehouse was deleted. |
| *Connection failed*, with a message about the IP address | Snowflake: a network policy does not allow the address of the Datafor server. |
| The test succeeds, but the modeler lists no tables | The identity can sign in but has no rights on the schema. Add the grants above. |

The database's own text follows under *Database said:*.

## Related topics

- [Supported Databases](/documentation/Datasource/Supported-Databases/)
- [JDBC Driver Management](/documentation/Datasource/JDBC-Driver-Management/)
- [Creating an Analysis Model](/documentation/Model/Creating-an-Analysis-Model/)
