---
source: 24e28e5ae1
title: Conectar almacenes de datos en la nube
description: "Conecte Datafor a Snowflake, Google BigQuery, Databricks, Azure SQL y Azure Synapse: qué identidad crear, qué va en cada campo, qué permisos dar, las zonas horarias y qué significa cada prueba fallida."
---

# Conectar almacenes de datos en la nube

Desde la versión 11.00, Datafor trae los controladores JDBC de **Snowflake**, **Google BigQuery**, **Databricks** y **Azure SQL / Azure Synapse**. No hay que subir nada: cree en la nube una identidad para Datafor, complete el formulario, pruebe la conexión y guárdela. Todo lo que rodea al formulario (probar, guardar, modificar, agrupar conexiones) se hace igual que con [MySQL](/documentation/Datasource/Configuring-MySQL-Data-Source/).

## Una sola identidad para todos los lectores

![Los lectores inician sesión en Datafor y no necesitan cuenta en el almacén de datos. La conexión, en el servidor de Datafor, guarda una identidad de máquina y abre conexiones salientes: Snowflake con contraseña o clave privada, BigQuery con una clave de cuenta de servicio, Databricks con un token de acceso, y Azure SQL y Synapse con una entidad de servicio de Entra ID o un inicio de sesión SQL](./images/cloud-warehouse-sign-in.svg)

Todas las consultas de una conexión se ejecutan con la identidad guardada en ella, sea quien sea quien abre el informe. De ahí salen dos consecuencias:

- **Cree una identidad dedicada y de solo lectura.** Una cuenta personal deja de funcionar cuando la persona se va, cambia la contraseña o tiene que confirmar el inicio de sesión en un teléfono. Dele permiso sobre los esquemas de los que saca informes y sobre nada más.
- **Controle en Datafor quién ve qué.** El almacén de datos no distingue a un lector de otro. Use los [permisos](/documentation/System/Access-Control-List/) para los modelos e informes, y la [seguridad de datos](/documentation/Datasource/Data-Security/) para las filas y columnas.

La conexión la abre el servidor de Datafor, así que debe estar permitido su tráfico saliente hacia el almacén de datos (puerto 443; en Azure, 1433). Si el almacén solo acepta direcciones de una lista, como hacen las políticas de red de Snowflake o el firewall de Azure SQL, añada a ella la dirección pública del servidor de Datafor, no la de su equipo.

## Snowflake

<img src="./images/connection-snowflake.png" alt="Crear conexión Snowflake: Conexión, Host account.snowflakecomputing.com, Número de puerto 443, Base de datos, Usuario, Contraseña o clave privada y Warehouse" width="620" />

| Campo | Qué indicar |
| --- | --- |
| **Host** | La dirección de la cuenta sin `https://`, por ejemplo `myorg-myaccount.snowflakecomputing.com`. |
| **Número de puerto** | `443`. |
| **Base de datos** | La base de datos cuyos esquemas quiere modelar. |
| **Usuario** | El usuario de Snowflake creado para Datafor. |
| **Contraseña o clave privada** | La contraseña o, para la autenticación con par de claves, la clave privada: pegue el texto PEM completo, con las líneas `BEGIN PRIVATE KEY` y `END PRIVATE KEY`. Debe ser una clave RSA en formato PKCS#8 y **sin** frase de contraseña. |
| **Warehouse** | El almacén virtual que ejecuta las consultas. Vacío, se usa el predeterminado del usuario; un usuario que no tenga ninguno puede iniciar sesión, pero no consultar. |

Es preferible la clave privada: a los usuarios corrientes que entran con contraseña, Snowflake les pide un segundo factor, y un servidor no puede darlo. Cree el par de claves y asigne la clave pública al usuario:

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

A las tablas que se creen después hay que darles permiso aparte, o bien usar `grant select on future tables in database sales to role datafor_reader`.

**Probar** comprueba también la base de datos y el almacén virtual, de modo que un nombre mal escrito o un permiso que falta se descubren aquí y no en el primer informe.

## Google BigQuery

<img src="./images/connection-bigquery.png" alt="Crear conexión Google BigQuery: Conexión, ID del proyecto y Clave de cuenta de servicio (JSON)" width="620" />

| Campo | Qué indicar |
| --- | --- |
| **ID del proyecto** | El ID del proyecto que ejecuta y paga las consultas, no su nombre visible ni su número. |
| **Clave de cuenta de servicio (JSON)** | El contenido completo del archivo de clave descargado de Google Cloud, desde `{` hasta `}`. |

En Google Cloud, cree una cuenta de servicio y dele dos roles:

- **BigQuery Job User** en el proyecto, para ejecutar consultas;
- **BigQuery Data Viewer** en los conjuntos de datos o en el proyecto, para leer las tablas.

Añada después una clave JSON en **Keys** y pegue el contenido del archivo en el formulario. En el modelador, los conjuntos de datos del proyecto aparecen como esquemas.

BigQuery cobra por los datos que lee cada consulta. Las tablas con particiones solo ahorran si los informes filtran por la columna de partición: ponga un filtro de fecha en las páginas basadas en tablas grandes y use el ajuste **Caducidad de la caché** del modelo para que las consultas repetidas las responda Datafor.

## Databricks

<img src="./images/connection-databricks.png" alt="Crear conexión Databricks: Conexión, Host dbc-….cloud.databricks.com, Número de puerto 443, Catalog, Token de acceso y HTTP Path" width="620" />

En Databricks, abra **SQL Warehouses**, elija el almacén y copie los valores de su pestaña **Connection details**.

| Campo | Qué indicar |
| --- | --- |
| **Host** | El valor de **Server hostname**, por ejemplo `dbc-a1b2c3d4-e5f6.cloud.databricks.com`. |
| **Número de puerto** | `443`. |
| **Catalog** | El catálogo de Unity Catalog que quiere modelar, por ejemplo `main`. El modelador muestra solo los esquemas y tablas de este catálogo; cree una conexión por catálogo. |
| **Token de acceso** | Un token de acceso personal, mejor si pertenece a una entidad de servicio. Anote su fecha de vencimiento: ese día la conexión deja de funcionar. |
| **HTTP Path** | El valor de **HTTP path** del almacén de SQL, por ejemplo `/sql/1.0/warehouses/1234567890abcdef`. |

La identidad necesita `CAN USE` en el almacén de SQL y, en el catálogo:

```sql
grant use catalog on catalog main to `datafor`;
grant use schema, select on schema main.sales to `datafor`;
```

Un almacén detenido arranca con la primera consulta. Si la prueba termina con *Sin conexión en 10 segundos*, puede ser solo que aún está arrancando; repítala al cabo de un minuto.

## Azure SQL y Azure Synapse

<img src="./images/connection-azure-sql.png" alt="Crear conexión Azure SQL: Host server.database.windows.net, Número de puerto 1433, Base de datos, Método de inicio de sesión con Microsoft Entra ID (entidad de servicio) o Inicio de sesión SQL, Id. de aplicación (cliente) y Secreto de cliente" width="620" />

| Campo | Qué indicar |
| --- | --- |
| **Host** | Azure SQL: `<server>.database.windows.net`. Synapse: `<workspace>.sql.azuresynapse.net` y, para el grupo sin servidor, `<workspace>-ondemand.sql.azuresynapse.net`. |
| **Número de puerto** | `1433`. |
| **Base de datos** | La base de datos o el grupo de SQL. |
| **Método de inicio de sesión** | **Microsoft Entra ID (entidad de servicio)** o **Inicio de sesión SQL**. |
| **Id. de aplicación (cliente)**, **Secreto de cliente** | Para Entra ID: el identificador que aparece en **Overview**, en el registro de la aplicación, y el **Value** del secreto (no su *Secret ID*). Los secretos vencen; anote la fecha. |
| **Usuario**, **Contraseña** | Para el inicio de sesión SQL. |

No basta con registrar la aplicación: también necesita un usuario en la base de datos. Conéctese a la base de datos como administrador de Entra ID y ejecute:

```sql
create user [datafor-reporting] from external provider;  -- the name of the app registration
alter role db_datareader add member [datafor-reporting];
```

Una base de datos de Azure SQL sin servidor que está en pausa tarda hasta un minuto, más o menos, en reanudarse. Datafor reintenta la conexión durante 90 segundos como máximo, así que tras un rato sin actividad el primer informe es lento y los siguientes no.

Para un SQL Server normal, aunque esté en una máquina virtual de Azure, use el mosaico **SQL Server (nativo)**.

## Zonas horarias

En Snowflake, BigQuery y Databricks, Datafor asigna a la sesión la zona horaria del servidor de Datafor, para que *hoy* y el día que corresponde a una marca de tiempo coincidan con el resto del sistema. Para usar otra zona, añada una opción en **Avanzado**:

| Base de datos | Opción | Valor, por ejemplo |
| --- | --- | --- |
| BigQuery | `QueryProperties` | `time_zone=America/New_York` |
| Databricks | `timezone` | `America/New_York` |

Antes de crear informes, compare con el almacén de datos una marca de tiempo cercana a la medianoche en la vista previa de datos de un modelo.

## Si la prueba falla

| Qué aparece | Causa habitual |
| --- | --- |
| *No se encuentra el host …* | Un error al escribir **Host**, o `https://` delante. |
| *No se puede acceder a …* o *Sin conexión en 10 segundos* | El tráfico saliente está bloqueado, o el almacén aún está arrancando. |
| *Usuario o contraseña incorrectos* | Un token, una clave o un secreto vencidos o revocados; en Snowflake, también una clave pública que no corresponde a la privada. |
| *No se encuentra la base de datos* | El nombre de la base de datos o del catálogo está mal, o la identidad no tiene derecho a usarlos; los almacenes de datos no distinguen un caso del otro. En Azure, también una aplicación sin usuario en la base de datos. |
| *Error de conexión*, con *No active warehouse* | Snowflake: el almacén virtual no existe, el rol no tiene `USAGE` sobre él, o **Warehouse** está vacío y el usuario no tiene ninguno predeterminado. |
| *Error de conexión*, con *HTTP Response code: 404* | Databricks: **HTTP Path** está mal, o el almacén de SQL está eliminado. |
| *Error de conexión*, con un mensaje sobre la dirección IP | Snowflake: una política de red no admite la dirección del servidor de Datafor. |
| La prueba termina bien, pero el modelador no muestra tablas | La identidad puede iniciar sesión, pero no tiene derechos sobre el esquema. Añada los permisos indicados más arriba. |

El texto de la propia base de datos aparece a continuación de *La base de datos devolvió:*.

## Temas relacionados

- [Bases de datos compatibles](/documentation/Datasource/Supported-Databases/)
- [Controladores JDBC](/documentation/Datasource/JDBC-Driver-Management/)
- [Crear un modelo de análisis](/documentation/Model/Creating-an-Analysis-Model/)
